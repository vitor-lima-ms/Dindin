import { randomUUIDv7 } from 'node:crypto';

export default class VerificationToken {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(verificationToken?: string) {
    this.value = verificationToken || randomUUIDv7();
  }

  public equals(other: VerificationToken): boolean {
    return this.value === other.value;
  }
}
