export default class Email {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(email: string) {
    this.value = email;
  }

  public equals(other: Email): boolean {
    const normalizedThis = this.value.trim().toLowerCase();
    const normalizedOther = other.value.trim().toLowerCase();

    return normalizedThis === normalizedOther;
  }
}
