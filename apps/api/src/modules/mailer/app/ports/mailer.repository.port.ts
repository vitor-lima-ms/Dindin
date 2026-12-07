import EmailVerification from '../../domain/entities/emailVerification.entity.js';

export interface IMailerRepositoryPort {
  findByUserId(userId: string): Promise<EmailVerification>;
}

export const MAILER_REPOSITORY = Symbol('MAILER_REPOSITORY');
