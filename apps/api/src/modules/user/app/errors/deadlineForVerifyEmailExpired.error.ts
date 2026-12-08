export default class DeadlineForVerifyEmailExpiredError extends Error {
  constructor() {
    super();
    this.name = 'DeadlineForVerifyEmailExpiredError';
  }
}
