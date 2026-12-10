import InvalidEmailError from "../errors/invalidEmail.error";

export default class Email {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(email: string) {
    if (!this.isValid(email)) throw new InvalidEmailError();

    this.value = email;
  }

  private isValid(email: string): boolean {
    return email.includes('@');
  }
}
