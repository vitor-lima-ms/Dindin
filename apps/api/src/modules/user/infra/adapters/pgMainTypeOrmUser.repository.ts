import { ConfigService } from '@nestjs/config';
import EmailAlreadyTakenError from '../../app/errors/emailAlreadyTaken.error.js';
import { Injectable } from '@nestjs/common';
import InternalError from '../../../../shared/errors/internal.error.js';
import { IUserRepositoryPort } from '../../app/ports/user.repository.port.js';
import PGMainTypeOrmProvider from '../../../database/typeorm/postgres/main/pgMainTypeOrm.provider.js';
import { QueryFailedError } from 'typeorm';
import User from '../../domain/entities/user.entity.js';

@Injectable()
export default class PGMainTypeOrmUserRepository implements IUserRepositoryPort {
  constructor(
    private readonly configService: ConfigService,
    private readonly pgMainTypeOrmProvider: PGMainTypeOrmProvider,
  ) {}

  public async create(user: User): Promise<User> {
    try {
      return await this.pgMainTypeOrmProvider
        .getDataSource()
        .transaction(async (manager) => {
          const qb = manager.createQueryBuilder().insert();
          qb.into('users');
          qb.values({
            email: user.getEmail().getValue(),
            first_name: user.getFirstName().getValue(),
            last_name: user.getLastName().getValue(),
            password_hash: user
              .getPassword()
              .crypt(Number(this.configService.get<string>('SALT_ROUNDS'))!), // Podemos utilizar '!' pois, na inicialização do projeto, há uma verificação das variáveis de ambiente obrigatórias, dentre as quais 'SALT_ROUNDS' está presente
          });
          qb.returning(
            'id, email, first_name, last_name, password_hash, created_at, updated_at, deleted_at',
          );
          const raw = (await qb.execute()).raw[0];

          return new User(
            raw.email,
            raw.first_name,
            raw.last_name,
            raw.password_hash,
            raw.id,
            raw.created_at,
            raw.updated_at,
            raw.deleted_at,
          );
        });
    } catch (error) {
      if (error instanceof QueryFailedError) {
        if (error.driverError?.code === '23505')
          throw new EmailAlreadyTakenError();

        throw new InternalError(error.driverError);
      }

      throw new InternalError(error);
    }
  }

  public async assertsUniqueEmail(email: string): Promise<null> {
    try {
      const qb = this.pgMainTypeOrmProvider
        .getDataSource()
        .createQueryBuilder();
      qb.select('id');
      qb.from('users', 'u');
      qb.where('lower(email) = lower(:email)', { email });
      qb.andWhere('deleted_at is NULL');
      const raw = await qb.getRawOne();

      if (!raw) return null;
      throw new EmailAlreadyTakenError();
    } catch (error) {
      if (error instanceof EmailAlreadyTakenError) throw error;

      if (error instanceof QueryFailedError)
        throw new InternalError(error.driverError);

      throw new InternalError(error);
    }
  }
}
