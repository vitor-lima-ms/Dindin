export default class UserId {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(userId: string) {
    this.value = userId;
  }
}
