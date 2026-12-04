import Email from '../valueObjects/email.vo.js';
import Id from '../valueObjects/id.vo.js';
import Name from '../valueObjects/name.vo.js';
import Password from '../valueObjects/password.vo.js';

export default class User {
  private readonly id: Id;
  public getId(): Id {
    return this.id;
  }

  private email: Email;
  public getEmail(): Email {
    return this.email;
  }
  public setEmail(email: string): void {
    this.email = new Email(email);
    this.updatedAt = new Date();
  }

  private firstName: Name;
  public getFirstName(): Name {
    return this.firstName;
  }
  public setFirstName(firstName: string): void {
    this.firstName = new Name(firstName);
  }

  private lastName: Name;
  public getLastName(): Name {
    return this.lastName;
  }
  public setLastName(lastName: string): void {
    this.lastName = new Name(lastName);
  }

  private password: Password;
  public getPassword(): Password {
    return this.password;
  }
  public setPassword(password: string): void {
    this.password = new Password(password);
  }

  private readonly createdAt: Date;
  public getCreatedAt(): Date {
    return this.createdAt;
  }

  private updatedAt: Date;
  public getUpdatedAt(): Date {
    return this.updatedAt;
  }

  private deletedAt: Date | null;
  public getDeletedAt(): Date | null {
    return this.deletedAt;
  }
  public setDeleteAt(): void {
    this.deletedAt = new Date();
  }

  constructor(
    email: string,
    firstName: string,
    lastName: string,
    password: string,
    id?: string,
    createdAt?: Date,
    updatedAt?: Date,
    deletedAt?: Date,
  ) {
    this.email = new Email(email);
    this.firstName = new Name(firstName);
    this.lastName = new Name(lastName);
    this.password = new Password(password);
    this.id = new Id(id);

    const now = new Date();
    this.createdAt = createdAt || now;
    this.updatedAt = updatedAt || now;
    this.deletedAt = deletedAt || null;
  }
}
