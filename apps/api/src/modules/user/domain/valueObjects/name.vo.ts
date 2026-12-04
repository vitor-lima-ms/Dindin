export default class Name {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(name: string) {
    this.value = name;
  }
}
