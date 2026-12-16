export default class InvalidEmailError extends Error {
  constructor() {
    super();
    this.name = 'InvalidEmailError';
  }
}
