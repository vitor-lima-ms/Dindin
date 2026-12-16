import InvalidUuidError from '../errors/invalidUuid.error';
import { validate } from 'uuid';

export default class Id {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(id: string) {
    if (!this.isValid(id)) throw new InvalidUuidError();

    this.value = id;
  }

  private isValid(id: string): boolean {
    return validate(id);
  }
}
