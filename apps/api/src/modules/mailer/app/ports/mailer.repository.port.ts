import EmailVerification from '../../domain/entities/emailVerification.entity.js';

export interface IMailerRepositoryPort {
  create(emailVerification: EmailVerification): Promise<EmailVerification>;
  findByUserId(userId: string): Promise<EmailVerification>;
}

export const MAILER_REPOSITORY = Symbol('MAILER_REPOSITORY');
