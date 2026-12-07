export interface IMailerServicePort {
  sendEmailConfirmationMail(
    userId: string,
    verificationToken: string,
    to: string,
  ): Promise<void>;
}

export const MAILER_SERVICE = Symbol('MAILER_SERVICE');
