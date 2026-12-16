export default class InvalidUuidError extends Error {
  constructor() {
    super();
    this.name = 'InvalidUuidError';
  }
}
