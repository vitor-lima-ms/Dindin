export default class Id {
  private readonly value: string;
  public getValue(): string {
    return this.value;
  }

  constructor(id: string) {
    this.value = id;
  }
}
