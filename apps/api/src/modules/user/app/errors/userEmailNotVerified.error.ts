export default class UserEmailNotVerifiedError extends Error {
  constructor() {
    super();
    this.name = 'UserEmailNotVerifiedError';
  }
}
