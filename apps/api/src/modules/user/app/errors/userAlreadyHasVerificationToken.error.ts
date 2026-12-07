export default class UserAlreadyHasVerificationToken extends Error {
  constructor() {
    super();
    this.name = 'UserAlreadyHasVerificationToken';
  }
}
