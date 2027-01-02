import AccessingUndefinedPropertyError from '../../../../shared/errors/accessingUndefineProperty.error.js';
import Email from '../valueObjects/email.vo.js';
import EmailVerification from '../../../mailer/domain/entities/emailVerification.entity.js';
import Id from '../valueObjects/id.vo.js';
import Name from '../valueObjects/name.vo.js';
import Password from '../valueObjects/password.vo.js';
import ProfilePhotoKey from '../valueObjects/profilePhotoKey.vo.js';
import ProfilePhotoUrl from '../valueObjects/profilePhotoUrl.vo.js';

export default class User {
  private id: Id;
  public getId(): Id {
    if (!this.id) throw new AccessingUndefinedPropertyError();

    return this.id;
  }

  private email: Email;
  public getEmail(): Email {
    if (!this.email) throw new AccessingUndefinedPropertyError();

    return this.email;
  }
  public setEmail(email: string): void {
    this.email = new Email(email);
    this.updatedAt = new Date();
  }

  private firstName: Name;
  public getFirstName(): Name {
    if (!this.firstName) throw new AccessingUndefinedPropertyError();

    return this.firstName;
  }
  public setFirstName(firstName: string): void {
    this.firstName = new Name(firstName);
  }

  private lastName: Name;
  public getLastName(): Name {
    if (!this.lastName) throw new AccessingUndefinedPropertyError();

    return this.lastName;
  }
  public setLastName(lastName: string): void {
    this.lastName = new Name(lastName);
  }

  private password: Password;
  public getPassword(): Password {
    if (!this.password) throw new AccessingUndefinedPropertyError();

    return this.password;
  }
  public setPassword(password: string): void {
    this.password = new Password(password);
  }

  private createdAt: Date;
  public getCreatedAt(): Date {
    if (!this.createdAt) throw new AccessingUndefinedPropertyError();

    return this.createdAt;
  }

  private updatedAt: Date;
  public getUpdatedAt(): Date {
    if (!this.updatedAt) throw new AccessingUndefinedPropertyError();

    return this.updatedAt;
  }

  private deletedAt: Date | null;
  public setDeleteAt(): void {
    this.deletedAt = new Date();
  }

  private emailVerification: EmailVerification;
  public getEmailVerification(): EmailVerification {
    if (!this.emailVerification) throw new AccessingUndefinedPropertyError();

    return this.emailVerification;
  }

  private profilePhotoUrl: ProfilePhotoUrl;
  public getProfilePhotoUrl(): ProfilePhotoUrl {
    if (!this.profilePhotoUrl) throw new AccessingUndefinedPropertyError();

    return this.profilePhotoUrl;
  }

  private profilePhotoKey: ProfilePhotoKey;
  public getProfilePhotoKey(): ProfilePhotoKey {
    if (!this.profilePhotoKey) throw new AccessingUndefinedPropertyError();

    return this.profilePhotoKey;
  }

  private constructor() {}

  public static fromCreate(
    createdAt: Date,
    email: string,
    firstName: string,
    id: string,
    lastName: string,
    updatedAt: Date,
    verificationToken: string,
  ): User {
    const userFromCreate = new User();
    userFromCreate.createdAt = createdAt;
    userFromCreate.email = new Email(email);
    userFromCreate.firstName = new Name(firstName);
    userFromCreate.id = new Id(id);
    userFromCreate.lastName = new Name(lastName);
    userFromCreate.updatedAt = updatedAt;
    userFromCreate.emailVerification =
      EmailVerification.toUserCreate(verificationToken);

    return userFromCreate;
  }

  public static fromFindAllActiveUsersIds(ids: { id: string }[]): User[] {
    return ids.map((value) => {
      const user = new User();
      user.id = new Id(value.id);
      return user;
    });
  }

  public static fromFindAllUsersProfilePhotos(keys: string[]): User[] {
    return keys.map((key) => {
      const user = new User();
      user.id = new Id(key);
      user.profilePhotoKey = new ProfilePhotoKey(key);
      return user;
    });
  }

  public static fromFindByEmail(
    id: string,
    email: string,
    firstName: string,
    lastName: string,
    passwordHash: string,
  ): User {
    const userFromFindByEmail = new User();
    userFromFindByEmail.id = new Id(id);
    userFromFindByEmail.email = new Email(email);
    userFromFindByEmail.firstName = new Name(firstName);
    userFromFindByEmail.lastName = new Name(lastName);
    userFromFindByEmail.password = new Password(passwordHash);

    return userFromFindByEmail;
  }

  public static fromFindById(
    id: string,
    email: string,
    firstName: string,
    lastName: string,
    passwordHash: string,
  ): User {
    const userFromFindById = new User();
    userFromFindById.id = new Id(id);
    userFromFindById.email = new Email(email);
    userFromFindById.firstName = new Name(firstName);
    userFromFindById.lastName = new Name(lastName);
    userFromFindById.password = new Password(passwordHash);

    return userFromFindById;
  }

  public static fromFindVerifiedAt(verifiedAt: Date | null): User {
    const userFromFindVerifiedAt = new User();
    userFromFindVerifiedAt.emailVerification =
      EmailVerification.toFindUserVerifiedAt(verifiedAt);

    return userFromFindVerifiedAt;
  }

  public static fromGetProfilePhoto(profilePhotoUrl: string): User {
    const userFromGetProfilePhoto = new User();
    userFromGetProfilePhoto.profilePhotoUrl = new ProfilePhotoUrl(
      profilePhotoUrl,
    );

    return userFromGetProfilePhoto;
  }

  public static toCreate(
    email: string,
    firstName: string,
    lastName: string,
    password: string,
  ): User {
    const userToCreate = new User();
    userToCreate.id = new Id();
    userToCreate.email = new Email(email);
    userToCreate.firstName = new Name(firstName);
    userToCreate.lastName = new Name(lastName);
    userToCreate.password = new Password(password);

    return userToCreate;
  }

  public static toFindByEmail(email: string): User {
    const userToFindByEmail = new User();
    userToFindByEmail.email = new Email(email);

    return userToFindByEmail;
  }

  public static toFindById(id: string): User {
    const userToFindById = new User();
    userToFindById.id = new Id(id);

    return userToFindById;
  }

  public static toFindVerifiedAt(id: string): User {
    const userToFindVerifiedAt = new User();
    userToFindVerifiedAt.id = new Id(id);

    return userToFindVerifiedAt;
  }
}
