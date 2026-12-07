import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { IMailerRepositoryPort } from '../../app/ports/mailer.repository.port.js';
import { Injectable } from '@nestjs/common';
import InternalError from '../../../../shared/errors/internal.error.js';
import PGMainTypeOrmProvider from '../../../database/typeorm/postgres/main/pgMainTypeOrm.provider.js';
import { QueryFailedError } from 'typeorm';
import UserAlreadyHasVerificationToken from '../../app/errors/userAlreadyHasVerificationToken.error.js';

@Injectable()
export default class PGMainTypeOrmMailerRepository implements IMailerRepositoryPort {
  constructor(private readonly pgMainTypeOrmProvider: PGMainTypeOrmProvider) {}

  public async create(
    emailVerification: EmailVerification,
  ): Promise<EmailVerification> {
    try {
      return this.pgMainTypeOrmProvider
        .getDataSource()
        .transaction(async (manager) => {
          const qb = manager.createQueryBuilder().insert();
          qb.into('email_verification');
          qb.values({
            user_id: emailVerification.getUserId().getValue(),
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
      if (error instanceof QueryFailedError) {
        if (error.driverError?.code === '23505')
          throw new UserAlreadyHasVerificationToken();

        throw new InternalError(error.driverError);
      }

      throw new InternalError(error);
    }
  }

  public async findByUserId(userId: string): Promise<EmailVerification> {
    try {
      const qb = this.pgMainTypeOrmProvider
        .getDataSource()
        .createQueryBuilder();
      qb.select('id');
      qb.addSelect('user_id', 'userId');
      qb.addSelect('verification_token', 'verificationToken');
      qb.addSelect('created_at', 'createdAt');
      qb.addSelect('verified_at', 'verifiedAt');
      qb.where('user_id = :userId', { userId });
      const raw = await qb.getRawOne();

      return new EmailVerification(
        raw.userId,
        raw.id,
        raw.verificationToken,
        raw.createdAt,
        raw.verifiedAt,
      );
    } catch (error) {
      if (error instanceof QueryFailedError)
        throw new InternalError(error.driverError);

      throw new InternalError(error);
    }
  }
}
