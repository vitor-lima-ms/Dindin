import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { IMailerRepositoryPort } from '../../app/ports/mailer.repository.port.js';
import { Injectable } from '@nestjs/common';
import InternalError from '../../../../shared/errors/internal.error.js';
import PGMainTypeOrmProvider from '../../../database/typeorm/postgres/main/pgMainTypeOrm.provider.js';
import { QueryFailedError } from 'typeorm';
import UserNotFoundError from '../../../user/app/errors/userNotFound.error.js';

@Injectable()
export default class PGMainTypeOrmMailerRepository implements IMailerRepositoryPort {
  constructor(private readonly pgMainTypeOrmProvider: PGMainTypeOrmProvider) {}

  public async findByUserId(
    emailVerification: EmailVerification,
  ): Promise<EmailVerification> {
    try {
      const qb = this.pgMainTypeOrmProvider
        .getDataSource()
        .createQueryBuilder();
      qb.select('id');
      qb.addSelect('user_id', 'userId');
      qb.addSelect('verification_token', 'verificationToken');
      qb.addSelect('created_at', 'createdAt');
      qb.addSelect('verified_at', 'verifiedAt');
      qb.from('email_verification', 'ev');
      qb.where('user_id = :userId', {
        userId: emailVerification.getUserId().getValue(),
      });
      const raw = await qb.getRawOne();
      if (!raw) throw new UserNotFoundError();

      return new EmailVerification(
        raw.userId,
        raw.id,
        raw.verificationToken,
        raw.createdAt,
        raw.verifiedAt,
      );
    } catch (error) {
      if (error instanceof UserNotFoundError) throw error;

      if (error instanceof QueryFailedError)
        throw new InternalError(error.driverError);

      throw new InternalError(error);
    }
  }

  public async generateNewVerificationToken(
    emailVerification: EmailVerification,
  ): Promise<EmailVerification> {
    try {
      return await this.pgMainTypeOrmProvider
        .getDataSource()
        .transaction(async (manager) => {
          const qb = manager.createQueryBuilder().update('email_verification');
          qb.set({
            created_at: emailVerification.getCreatedAt(),
            verification_token: emailVerification
              .getVerificationToken()
              .getValue(),
          });
          qb.where('user_id = :userId', {
            userId: emailVerification.getUserId().getValue(),
          });
          qb.returning(
            'id, user_id, verification_token, created_at, verified_at',
          );
          const raw = (await qb.execute()).raw[0];

          return new EmailVerification(
            raw.user_id,
            raw.id,
            raw.verification_token,
            raw.created_at,
            raw.verified_at,
          );
        });
    } catch (error) {
      if (error instanceof QueryFailedError)
        throw new InternalError(error.driverError);

      throw new InternalError(error);
    }
  }

  public async setVerifiedAt(
    emailVerification: EmailVerification,
  ): Promise<void> {
    try {
      return await this.pgMainTypeOrmProvider
        .getDataSource()
        .transaction(async (manager) => {
          const qb = manager.createQueryBuilder().update('email_verification');
          qb.set({ verified_at: emailVerification.getVerifiedAt() });
          qb.where('user_id = :userId', {
            userId: emailVerification.getUserId().getValue(),
          });
          qb.andWhere('verified_at IS NULL');
          await qb.execute();
        });
    } catch (error) {
      if (error instanceof QueryFailedError)
        throw new InternalError(error.driverError);

      throw new InternalError(error);
    }
  }
}
