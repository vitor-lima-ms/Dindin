import { ConfigService } from '@nestjs/config';
import { CreateUserOutputDTO } from '../../app/ports/user.repository.port.js';
import EmailAlreadyTakenError from '../../app/errors/emailAlreadyTaken.error.js';
import EmailVerification from '../../../mailer/domain/entities/emailVerification.entity.js';
import { IMailerRepositoryPort } from '../../../mailer/app/ports/mailer.repository.port.js';
import InternalError from '../../../../shared/errors/internal.error.js';
import { IUserRepositoryPort } from '../../app/ports/user.repository.port.js';
import { MAILER_REPOSITORY } from '../../../mailer/app/ports/mailer.repository.port.js';
import PGMainTypeOrmProvider from '../../../database/typeorm/postgres/main/pgMainTypeOrm.provider.js';
import { QueryFailedError } from 'typeorm';
import User from '../../domain/entities/user.entity.js';
import UserAlreadyHasVerificationToken from '../../../mailer/app/errors/userAlreadyHasVerificationToken.error.js';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export default class PGMainTypeOrmUserRepository implements IUserRepositoryPort {
  constructor(
    private readonly configService: ConfigService,
    @Inject(MAILER_REPOSITORY)
    private readonly mailerRepository: IMailerRepositoryPort,
    private readonly pgMainTypeOrmProvider: PGMainTypeOrmProvider,
  ) {}

  public async create(user: User): Promise<CreateUserOutputDTO> {
    try {
      return await this.pgMainTypeOrmProvider
        .getDataSource()
        .transaction(async (manager) => {
          const userQb = manager.createQueryBuilder().insert();
          userQb.into('users');
          userQb.values({
            email: user.getEmail().getValue(),
            first_name: user.getFirstName().getValue(),
            last_name: user.getLastName().getValue(),
            password_hash: user
              .getPassword()
              .crypt(Number(this.configService.get<string>('SALT_ROUNDS'))!), // Podemos utilizar '!' pois, na inicialização do projeto, há uma verificação das variáveis de ambiente obrigatórias, dentre as quais 'SALT_ROUNDS' está presente
          });
          userQb.returning(
            'id, email, first_name, last_name, password_hash, created_at, updated_at, deleted_at',
          );
          const rawUser = (await userQb.execute()).raw[0];

          const emailVerification = new EmailVerification(rawUser.id);
          const rawEmailVerification =
            await this.mailerRepository.create(emailVerification);

          return new CreateUserOutputDTO(
            rawUser.created_at,
            rawUser.email,
            rawUser.first_name,
            rawUser.id,
            rawUser.last_name,
            rawUser.updated_at,
            rawEmailVerification.getVerificationToken().getValue(),
          );
        });
    } catch (error) {
      if (error instanceof QueryFailedError) {
        if (error.driverError?.code === '23505')
          throw new EmailAlreadyTakenError();

        throw new InternalError(error.driverError);
      }

      if (error instanceof UserAlreadyHasVerificationToken) throw error;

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
