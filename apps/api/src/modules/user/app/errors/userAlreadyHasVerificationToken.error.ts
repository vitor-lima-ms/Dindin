export default class UserAlreadyHasVerificationTokenError extends Error {
  constructor() {
    super();
    this.name = 'UserAlreadyHasVerificationTokenError';
  }
}
