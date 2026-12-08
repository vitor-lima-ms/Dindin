import { ConfigService } from '@nestjs/config';
import EmailAlreadyTakenError from '../../app/errors/emailAlreadyTaken.error.js';
import Id from '../../domain/valueObjects/id.vo.js';
import { Injectable } from '@nestjs/common';
import InternalError from '../../../../shared/errors/internal.error.js';
import PGMainTypeOrmProvider from '../../../database/typeorm/postgres/main/pgMainTypeOrm.provider.js';
import { QueryFailedError } from 'typeorm';
import User from '../../domain/entities/user.entity.js';
import UserAlreadyHasVerificationTokenError from '../../app/errors/userAlreadyHasVerificationToken.error.js';
import UserNotFoundError from '../../app/errors/userNotFound.error.js';
import {
  CreateUserReturnType,
  IUserRepositoryPort,
} from '../../app/ports/user.repository.port.js';

@Injectable()
export default class PGMainTypeOrmUserRepository implements IUserRepositoryPort {
  constructor(
    private readonly configService: ConfigService,
    private readonly pgMainTypeOrmProvider: PGMainTypeOrmProvider,
  ) {}

  public async assertsUniqueEmail(user: User): Promise<null> {
    try {
      const qb = this.pgMainTypeOrmProvider
        .getDataSource()
        .createQueryBuilder();
      qb.select('id');
      qb.from('users', 'u');
      qb.where('lower(email) = lower(:email)', {
        email: user.getEmail().getValue(),
      });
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

  public async create(user: User): Promise<CreateUserReturnType> {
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

          const emailVerificationQb = manager.createQueryBuilder().insert();
          emailVerificationQb.into('email_verification');
          emailVerificationQb.values({ user_id: rawUser.id });
          emailVerificationQb.returning('verification_token');
          const rawEmailVerification = (await emailVerificationQb.execute())
            .raw[0];

          return new CreateUserReturnType(
            rawUser.created_at,
            rawUser.email,
            rawUser.first_name,
            rawUser.id,
            rawUser.last_name,
            rawUser.updated_at,
            rawEmailVerification.verification_token,
          );
        });
    } catch (error) {
      if (error instanceof QueryFailedError) {
        const errorCode = error.driverError?.code;
        const errorConstraint = error.driverError?.constraint;

        if (
          errorCode === '23505'
          && errorConstraint === 'UQ_users_email_active'
        )
          throw new EmailAlreadyTakenError();

        if (
          errorCode === '23505'
          && errorConstraint === 'UQ_email_verification_user_id'
        )
          throw new UserAlreadyHasVerificationTokenError();

        throw new InternalError(error.driverError);
      }

      throw new InternalError(error);
    }
  }

  public async findById(id: Id): Promise<User> {
    try {
      const qb = this.pgMainTypeOrmProvider
        .getDataSource()
        .createQueryBuilder();
      qb.select(['id', 'email']);
      qb.addSelect('first_name', 'firstName');
      qb.addSelect('last_name', 'lastName');
      qb.addSelect('password_hash', 'password');
      qb.from('users', 'u');
      qb.where('id = :id', { id: id.getValue() });
      const raw = await qb.getRawOne();
      if (!raw) throw new UserNotFoundError();

      return new User(
        raw.email,
        raw.firstName,
        raw.lastName,
        raw.password,
        raw.id,
      );
    } catch (error) {
      if (error instanceof UserNotFoundError) throw error;

      if (error instanceof QueryFailedError)
        throw new InternalError(error.driverError);

      throw new InternalError(error);
    }
  }
}
