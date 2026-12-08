import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import User from '../../../user/domain/entities/user.entity.js';

export interface IMailerServicePort {
  sendEmailConfirmationMail(
    emailVerification: EmailVerification,
    user: User,
  ): Promise<void>;
}

export const MAILER_SERVICE = Symbol('MAILER_SERVICE');
