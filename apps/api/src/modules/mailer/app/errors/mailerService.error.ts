export default class MailerServiceError extends Error {
  constructor(error: unknown) {
    super();
    this.name = 'MailerServiceError';
    this.cause = error;
  }
}
