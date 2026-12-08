import EmailVerification from '../../domain/entities/emailVerification.entity.js';

export interface IMailerRepositoryPort {
  findByUserId(
    emailVerification: EmailVerification,
  ): Promise<EmailVerification>;
  generateNewVerificationToken(
    emailVerification: EmailVerification,
  ): Promise<EmailVerification>;
  setVerifiedAt(emailVerification: EmailVerification): Promise<void>;
}

export const MAILER_REPOSITORY = Symbol('MAILER_REPOSITORY');
