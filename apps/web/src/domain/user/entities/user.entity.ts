import AccessingUndefinedPropertyError from '@/domain/shared/errors/accessingUndefineProperty.error.js';
import AccessToken from '../valueObjects/accessToken.vo.js';
import Email from '../valueObjects/email.vo.js';
import Id from '../valueObjects/id.vo.js';
import Name from '../valueObjects/name.vo.js';
import Password from '../valueObjects/password.vo.js';
import ProfilePhoto from '../valueObjects/profilePhoto.vo.js';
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

  private accessToken!: AccessToken;
  public getAccessToken(): AccessToken {
    if (!this.accessToken) throw new AccessingUndefinedPropertyError();

    return this.accessToken;
  }

  private profilePhoto!: string | null;
  public getProfilePhoto(): string | null {
    if (this.profilePhoto === undefined) throw new AccessingUndefinedPropertyError();

    return this.profilePhoto;
  }

  private constructor() {}

  public static fromCreate(
    createdAt: string,
    email: string,
    firstName: string,
    id: string,
    lastName: string,
    updatedAt: string,
  ): User {
    const userCreate = new User();
    userCreate.createdAt = new Date(createdAt);
    userCreate.email = new Email(email);
    userCreate.firstName = new Name(firstName);
    userCreate.id = new Id(id);
    userCreate.lastName = new Name(lastName);
    userCreate.updatedAt = new Date(updatedAt);

    return userCreate;
  }

  public static fromGetCurrent(
    id: string,
    email: string,
    firstName: string,
    lastName: string,
  ): User {
    const userFromGetCurrent = new User();
    userFromGetCurrent.id = new Id(id);
    userFromGetCurrent.email = new Email(email);
    userFromGetCurrent.firstName = new Name(firstName);
    userFromGetCurrent.lastName = new Name(lastName);

    return userFromGetCurrent;
  }

  public static fromGetProfilePhoto(profilePhotoUrl: string | null): User {
    const userFromGetProfilePhoto = new User();
    userFromGetProfilePhoto.profilePhoto = new ProfilePhoto(profilePhotoUrl).getUrl();

    return userFromGetProfilePhoto;
  }

  public static fromLogin(accessToken: string): User {
    const userFromLogin = new User();
    userFromLogin.accessToken = new AccessToken(accessToken);

    return userFromLogin;
  }

  public static async toCreate(
    email: string,
    firstName: string,
    lastName: string,
    password: string,
    profilePhoto: File,
  ): Promise<User> {
    const userToCreate = new User();
    userToCreate.email = new Email(email);
    userToCreate.firstName = new Name(firstName);
    userToCreate.lastName = new Name(lastName);
    userToCreate.password = new Password(password);
    userToCreate.profilePhoto = await new ProfilePhoto(profilePhoto).toBase64();

    return userToCreate;
  }

  public static toLogin(email: string, password: string): User {
    const userToLogin = new User();
    userToLogin.email = new Email(email);
    userToLogin.password = new Password(password);

    return userToLogin;
  }

  public static toSetAsCurrent(
    id: string,
    email: string,
    firstName: string,
    lastName: string,
  ): User {
    const userToSetAsCurrent = new User();
    userToSetAsCurrent.id = new Id(id);
    userToSetAsCurrent.email = new Email(email);
    userToSetAsCurrent.firstName = new Name(firstName);
    userToSetAsCurrent.lastName = new Name(lastName);

    return userToSetAsCurrent;
  }

  public static toVerifyEmail(id: string, verificationToken: string): User {
    const userToVerifyEmail = new User();
    userToVerifyEmail.id = new Id(id);
    userToVerifyEmail.verificationToken = new VerificationToken(
      verificationToken,
    );

    return userToVerifyEmail;
  }
}
