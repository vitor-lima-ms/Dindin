import bcrypt from 'bcrypt';

export default class Password {
  private value: string;
  public getValue(): string {
    return this.value;
  }
  public setValue(password: string): void {
    this.value = password;
  }

  constructor(password: string) {
    this.value = password;
  }

  public crypt(saltRounds: number): string {
    return bcrypt.hashSync(this.value, saltRounds);
  }

  public compare(other: Password): boolean {
    return bcrypt.compareSync(other.value, this.value);
  }
}
