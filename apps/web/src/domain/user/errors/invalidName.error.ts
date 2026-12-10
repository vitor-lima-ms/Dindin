export default class InvalidNameError extends Error {
  constructor() {
    super();
    this.name = 'InvalidNameError';
  }
}
