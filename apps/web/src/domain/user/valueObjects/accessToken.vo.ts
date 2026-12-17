export default class AccessToken {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(accessToken: string) {
    this.value = accessToken;
  }
}
