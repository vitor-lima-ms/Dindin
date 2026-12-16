import AccessingUndefinedPropertyError from '@/domain/shared/errors/accessingUndefineProperty.error.js';
import Email from '../valueObjects/email.vo.js';
import Id from '../valueObjects/id.vo.js';
import Name from '../valueObjects/name.vo.js';
import Password from '../valueObjects/password.vo.js';
import VerificationToken from '../valueObjects/verificationToken.vo.js';

export default class User {
  private id!: Id;
  public getId(): Id {
    if (!this.id) throw new AccessingUndefinedPropertyError();

    return this.id;
  }

  private email!: Email;
  public getEmail(): Email {
    if (!this.email) throw new AccessingUndefinedPropertyError();

    return this.email;
  }

  private firstName!: Name;
  public getFirstName(): Name {
    if (!this.firstName) throw new AccessingUndefinedPropertyError();

    return this.firstName;
  }

  private lastName!: Name;
  public getLastName(): Name {
    if (!this.lastName) throw new AccessingUndefinedPropertyError();

    return this.lastName;
  }

  private password!: Password;
  public getPassword(): Password {
    if (!this.password) throw new AccessingUndefinedPropertyError();

    return this.password;
  }

  private createdAt!: Date;
  public getCreatedAt(): Date {
    if (!this.createdAt) throw new AccessingUndefinedPropertyError();

    return this.createdAt;
  }

  private updatedAt!: Date;
  public getUpdatedAt(): Date {
    if (!this.updatedAt) throw new AccessingUndefinedPropertyError();

    return this.updatedAt;
  }

  private deletedAt!: Date | null;
  public getDeletedAt(): Date | null {
    if (this.deletedAt === undefined)
      throw new AccessingUndefinedPropertyError();

    return this.deletedAt;
  }

  private verificationToken!: VerificationToken;
  public getVerificationToken(): VerificationToken {
    if (!this.verificationToken) throw new AccessingUndefinedPropertyError();

    return this.verificationToken;
  }

  private constructor() {}

  static fromApiAfterCreate(
    createdAt: string,
    email: string,
    firstName: string,
    id: string,
    lastName: string,
    updatedAt: string,
  ): User {
    const userFromApiAfterCreate = new User();
    userFromApiAfterCreate.createdAt = new Date(createdAt);
    userFromApiAfterCreate.email = new Email(email);
    userFromApiAfterCreate.firstName = new Name(firstName);
    userFromApiAfterCreate.id = new Id(id);
    userFromApiAfterCreate.lastName = new Name(lastName);
    userFromApiAfterCreate.updatedAt = new Date(updatedAt);

    return userFromApiAfterCreate;
  }

  static toCreate(
    email: string,
    firstName: string,
    lastName: string,
    password: string,
  ): User {
    const userToCreate = new User();
    userToCreate.email = new Email(email);
    userToCreate.firstName = new Name(firstName);
    userToCreate.lastName = new Name(lastName);
    userToCreate.password = new Password(password);

    return userToCreate;
  }

  static toSetAsCurrent(
    id: string,
    email: string,
    firstName: string,
    lastName: string,
    createdAt: string,
    updatedAt: string,
  ): User {
    const userToSetAsCurrent = new User();
    userToSetAsCurrent.id = new Id(id);
    userToSetAsCurrent.email = new Email(email);
    userToSetAsCurrent.firstName = new Name(firstName);
    userToSetAsCurrent.lastName = new Name(lastName);
    userToSetAsCurrent.createdAt = new Date(createdAt);
    userToSetAsCurrent.updatedAt = new Date(updatedAt);

    return userToSetAsCurrent;
  }

  static toVerifyEmail(id: string, verificationToken: string): User {
    const userToVerifyEmail = new User();
    userToVerifyEmail.id = new Id(id);
    userToVerifyEmail.verificationToken = new VerificationToken(
      verificationToken,
    );

    return userToVerifyEmail;
  }
}
