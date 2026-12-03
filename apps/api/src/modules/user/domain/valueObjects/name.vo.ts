export default class Name {
  private value: string;
  public getValue(): string {
    return this.value;
  }
  public setValue(name: string): void {
    this.value = name;
  }

  constructor(name: string) {
    this.value = name;
  }
}
