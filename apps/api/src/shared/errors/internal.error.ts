export default class InternalError extends Error {
  constructor(cause: unknown) {
    super(String(cause), { cause });
    this.name = 'InternalError';
  }
}
