export default class UserAlreadyVerifiedEmailError extends Error {
  constructor() {
    super();
    this.name = 'UserAlreadyVerifiedEmailError';
  }
}
