import InvalidPasswordError from '../errors/invalidPassword.error';

export default class Password {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(password: string) {
    if (!this.isValid(password)) throw new InvalidPasswordError();

    this.value = password;
  }

  private isValid(password: string): boolean {
    const regex =
      /^(?=[^a-z]*[a-z])(?=[^A-Z]*[A-Z])(?=[^\d]*[\d])(?=[^!@#$%&*()_=+]*[!@#$%&*()_=+])/g;

    return (
      regex.test(password) && password.length >= 6 && password.length <= 12
    );
  }
}
