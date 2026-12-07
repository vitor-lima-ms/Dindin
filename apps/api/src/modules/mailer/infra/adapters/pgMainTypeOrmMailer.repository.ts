import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { IMailerRepositoryPort } from '../../app/ports/mailer.repository.port.js';
import { Injectable } from '@nestjs/common';
import InternalError from '../../../../shared/errors/internal.error.js';
import PGMainTypeOrmProvider from '../../../database/typeorm/postgres/main/pgMainTypeOrm.provider.js';
import { QueryFailedError } from 'typeorm';

@Injectable()
export default class PGMainTypeOrmMailerRepository implements IMailerRepositoryPort {
  constructor(private readonly pgMainTypeOrmProvider: PGMainTypeOrmProvider) {}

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
      qb.from('email_verification', 'ev');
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
