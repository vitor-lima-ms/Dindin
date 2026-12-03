import bcrypt from 'bcrypt';

export default class Password {
  private value: string;
  public getValue(): string {
    return this.value;
  }
  public setValue(password: string): void {
    this.value = password;
  }

  constructor(password: string) {

  }

  private isValid(password: string): boolean {
    
  }
}
