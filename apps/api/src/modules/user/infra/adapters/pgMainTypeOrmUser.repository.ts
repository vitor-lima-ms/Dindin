import { ConfigService } from '@nestjs/config';
import { IUserRepositoryPort } from '../../app/ports/user.repository.port.js';
import PGMainTypeOrmProvider from '../../../database/typeorm/postgres/main/pgMainTypeOrm.provider.js';
import User from '../../domain/entities/user.entity.js';
import { Injectable, InternalServerErrorException } from '@nestjs/common';

@Injectable()
export default class PGMainTypeOrmUserRepository implements IUserRepositoryPort {
  constructor(
    private readonly configService: ConfigService,
    private readonly pgMainTypeOrmProvider: PGMainTypeOrmProvider,
  ) {}

  public async save(user: User): Promise<User> {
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
      throw new InternalServerErrorException('ERROR_ON_SAVE_USER', {
        cause: error,
      });
    }
  }

  public async findByEmail(email: string): Promise<User | null> {
    try {
      const qb = this.pgMainTypeOrmProvider
        .getDataSource()
        .createQueryBuilder();
      qb.select(['id', 'email']);
      qb.select('first_name', 'firstName');
      qb.select('last_name', 'lastName');
      qb.select('password_hash', 'passsword');
      qb.select('created_at', 'createdAt');
      qb.select('update_at', 'updatedAt');
      qb.select('deleted_at', 'deletedAt');
      qb.from('users', 'u');
      qb.where('email = :email', { email });
      const raw = await qb.getRawOne();
      if (!raw) return null;

      return new User(
        raw.email,
        raw.firstName,
        raw.lastName,
        raw.password,
        raw.id,
        raw.createdAt,
        raw.updatedAt,
        raw.deletedAt,
      );
    } catch (error) {
      throw new InternalServerErrorException('ERROR_ON_FIND_USER_BY_EMAIL', {
        cause: error,
      });
    }
  }
}
