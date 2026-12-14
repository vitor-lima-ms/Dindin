import bcrypt from 'bcrypt';

export default class Password {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(password: string) {
    this.value = password;
  }

  public crypt(saltRounds: number): string {
    return bcrypt.hashSync(this.value, saltRounds);
  }

  public compare(other: string): boolean {
    return bcrypt.compareSync(other, this.value);
  }
}
