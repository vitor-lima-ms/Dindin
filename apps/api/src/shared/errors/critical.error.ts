export default class CriticalError extends Error {
  constructor(cause: unknown) {
    super(String(cause), { cause });
    this.name = 'CriticalError';
  }
}
