import { ConfigService } from '@nestjs/config';
import EmailAlreadyTakenError from '../../app/errors/emailAlreadyTaken.error.js';
import { Injectable } from '@nestjs/common';
import InternalError from '../../../../shared/errors/internal.error.js';
import { IUserRepositoryPort } from '../../app/ports/user.repository.port.js';
import PGMainTypeOrmProvider from '../../../database/typeorm/postgres/main/pgMainTypeOrm.provider.js';
import { QueryFailedError } from 'typeorm';
import User from '../../domain/entities/user.entity.js';
import UserAlreadyHasVerificationTokenError from '../../app/errors/userAlreadyHasVerificationToken.error.js';
import UserNotFoundError from '../../app/errors/userNotFound.error.js';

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
          const userQb = manager.createQueryBuilder().insert();
          userQb.into('users');
          userQb.values({
            email: user.getEmail().getValue(),
            first_name: user.getFirstName().getValue(),
            id: user.getId().getValue(),
            last_name: user.getLastName().getValue(),
            password_hash: user
              .getPassword()
              .crypt(Number(this.configService.get<string>('SALT_ROUNDS'))!), // Podemos utilizar '!' pois, na inicialização do projeto, há uma verificação das variáveis de ambiente obrigatórias, dentre as quais 'SALT_ROUNDS' está presente
          });
          userQb.returning(
            'id, email, first_name, last_name, created_at, updated_at',
          );
          const rawUser = (await userQb.execute()).raw[0];

          const emailVerificationQb = manager.createQueryBuilder().insert();
          emailVerificationQb.into('email_verification');
          emailVerificationQb.values({ user_id: rawUser.id });
          emailVerificationQb.returning('verification_token');
          const rawEmailVerification = (await emailVerificationQb.execute())
            .raw[0];

          return User.fromCreate(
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

  public async deleteUnverifiedUsers(): Promise<void> {
    try {
      return await this.pgMainTypeOrmProvider
        .getDataSource()
        .transaction(async (manager) => {
          interface ISelectQbOutput {
            user_id: string;
          }
          const emailVerificationDeleteQb = manager
            .createQueryBuilder()
            .delete();
          emailVerificationDeleteQb.from('email_verification');
          emailVerificationDeleteQb.where(
            "created_at < now() - interval '1 day'",
          );
          emailVerificationDeleteQb.andWhere('verified_at IS NULL');
          emailVerificationDeleteQb.returning('user_id');
          const deletedUserIds = (
            (await emailVerificationDeleteQb.execute()).raw as ISelectQbOutput[]
          ).map((value) => value.user_id);
          if (!deletedUserIds.length) return;

          const userDeleteQb = manager.createQueryBuilder().update('users');
          userDeleteQb.set({ deleted_at: new Date() });
          userDeleteQb.where('id in (:...deletedUserIds)', { deletedUserIds });
          await userDeleteQb.execute();
        });
    } catch (error) {
      if (error instanceof QueryFailedError)
        throw new InternalError(error.driverError);

      throw new InternalError(error);
    }
  }

  public async findAllActiveUsersIds(): Promise<User[]> {
    try {
      const qb = this.pgMainTypeOrmProvider
        .getDataSource()
        .createQueryBuilder();
      qb.select('id');
      qb.from('users', 'u');
      qb.where('deleted_at IS NULL');
      const raw = await qb.getRawMany();

      return User.fromFindAllActiveUsersIds(raw);
    } catch (error) {
      if (error instanceof QueryFailedError)
        throw new InternalError(error.driverError);

      throw new InternalError(error);
    }
  }

  public async findByEmail(user: User): Promise<User | null> {
    try {
      const qb = this.pgMainTypeOrmProvider
        .getDataSource()
        .createQueryBuilder();
      qb.select(['id', 'email']);
      qb.addSelect('first_name', 'firstName');
      qb.addSelect('last_name', 'lastName');
      qb.addSelect('password_hash', 'passwordHash');
      qb.from('users', 'u');
      qb.where('lower(email) = lower(:email)', {
        email: user.getEmail().getValue(),
      });
      qb.andWhere('deleted_at is NULL');
      const raw = await qb.getRawOne();
      if (!raw) return null;

      return User.fromFindByEmail(
        raw.id,
        raw.email,
        raw.firstName,
        raw.lastName,
        raw.passwordHash,
      );
    } catch (error) {
      if (error instanceof QueryFailedError)
        throw new InternalError(error.driverError);

      throw new InternalError(error);
    }
  }

  public async findById(user: User): Promise<User> {
    try {
      const qb = this.pgMainTypeOrmProvider
        .getDataSource()
        .createQueryBuilder();
      qb.select(['id', 'email']);
      qb.addSelect('first_name', 'firstName');
      qb.addSelect('last_name', 'lastName');
      qb.addSelect('password_hash', 'passwordHash');
      qb.from('users', 'u');
      qb.where('id = :id', { id: user.getId().getValue() });
      qb.andWhere('deleted_at is NULL');
      const raw = await qb.getRawOne();
      if (!raw) throw new UserNotFoundError();

      return User.fromFindById(
        raw.id,
        raw.email,
        raw.firstName,
        raw.lastName,
        raw.passwordHash,
      );
    } catch (error) {
      if (error instanceof UserNotFoundError) throw error;

      if (error instanceof QueryFailedError)
        throw new InternalError(error.driverError);

      throw new InternalError(error);
    }
  }

  public async findExistingUserVerifiedAt(user: User): Promise<User> {
    try {
      const qb = this.pgMainTypeOrmProvider
        .getDataSource()
        .createQueryBuilder();
      qb.select('verified_at', 'verifiedAt');
      qb.from('users', 'u');
      qb.innerJoin('email_verification', 'ev', 'u.id = ev.user_id');
      qb.where('ev.user_id = :userId', { userId: user.getId().getValue() });
      qb.andWhere('u.deleted_at is NULL');
      const raw = await qb.getRawOne();

      return User.fromFindVerifiedAt(raw.verifiedAt);
    } catch (error) {
      if (error instanceof QueryFailedError)
        throw new InternalError(error.driverError);

      throw new InternalError(error);
    }
  }
}
