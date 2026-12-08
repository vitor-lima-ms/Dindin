export default class VerificationTokenDiffersError extends Error {
  constructor() {
    super();
    this.name = 'VerificationTokenDiffersError';
  }
}
