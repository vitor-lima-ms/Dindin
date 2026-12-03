export default class Email {
  private value: string;
  public getValue(): string {
    return this.value;
  }
  public setValue(email: string): void {
    this.value = email;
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
