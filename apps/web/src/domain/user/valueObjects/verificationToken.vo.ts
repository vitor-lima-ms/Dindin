import InvalidUuidError from '../errors/invalidUuid.error';
import { validate } from 'uuid';

export default class VerificationToken {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(verificationToken: string) {
    if (!this.isValid(verificationToken)) throw new InvalidUuidError();

    this.value = verificationToken;
  }

  private isValid(verificationToken: string): boolean {
    return validate(verificationToken);
  }
}
