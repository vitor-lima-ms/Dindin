import InvalidNameError from '../errors/invalidName.error';

export default class Name {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(name: string) {
    if (!this.isValid(name)) throw new InvalidNameError();

    this.value = name.trim();
  }

  private isValid(name: string): boolean {
    return name.trim().length > 1;
  }
}
