import { randomUUIDv7 } from 'node:crypto';

export default class Id {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(id?: string) {
    this.value = id || randomUUIDv7();
  }
}
