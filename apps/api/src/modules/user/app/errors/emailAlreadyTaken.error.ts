export default class EmailAlreadyTakenError extends Error {
  constructor() {
    super();
    this.name = 'EmailAlreadyTakenError';
  }
}
