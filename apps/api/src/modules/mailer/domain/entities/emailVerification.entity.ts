import AccessingUndefinedPropertyError from '../../../../shared/errors/accessingUndefineProperty.error.js';
import User from '../../../user/domain/entities/user.entity.js';
import UserId from '../valueObjects/userId.vo.js';
import VerificationToken from '../valueObjects/verificationToken.vo.js';

export default class EmailVerification {
  private userId: UserId;
  public getUserId(): UserId {
    if (!this.userId) throw new AccessingUndefinedPropertyError();

    return this.userId;
  }

  private verificationToken: VerificationToken;
  public getVerificationToken(): VerificationToken {
    if (!this.verificationToken) throw new AccessingUndefinedPropertyError();

    return this.verificationToken;
  }
  public setVerificationToken(verificationToken: string): void {
    this.verificationToken = new VerificationToken(verificationToken);
  }

  private createdAt: Date;
  public getCreatedAt(): Date {
    if (!this.createdAt) throw new AccessingUndefinedPropertyError();

    return this.createdAt;
  }

  private verifiedAt: Date | null;
  public getVerifiedAt(): Date | null {
    if (this.verifiedAt === undefined)
      throw new AccessingUndefinedPropertyError();

    return this.verifiedAt;
  }
  public setVerifiedAt(): void {
    this.verifiedAt = new Date();
  }

  private constructor() {}

  public static fromFindByUserId(
    userId: string,
    verificationToken: string,
    createdAt: Date,
    verifiedAt: Date | null,
  ): EmailVerification {
    const emailVerificationFromFindByUserId = new EmailVerification();
    emailVerificationFromFindByUserId.userId = new UserId(userId);
    emailVerificationFromFindByUserId.verificationToken = new VerificationToken(
      verificationToken,
    );
    emailVerificationFromFindByUserId.createdAt = createdAt;
    emailVerificationFromFindByUserId.verifiedAt = verifiedAt;

    return emailVerificationFromFindByUserId;
  }

  public static fromGenerateNewEmailVerificationToken(
    userId: string,
    verificationToken: string,
    createdAt: Date,
    verifiedAt: Date | null,
  ): EmailVerification {
    const emailVerificationFromGenerateNewEmailVerificationToken =
      new EmailVerification();
    emailVerificationFromGenerateNewEmailVerificationToken.userId = new UserId(
      userId,
    );
    emailVerificationFromGenerateNewEmailVerificationToken.verificationToken =
      new VerificationToken(verificationToken);
    emailVerificationFromGenerateNewEmailVerificationToken.createdAt =
      createdAt;
    emailVerificationFromGenerateNewEmailVerificationToken.verifiedAt =
      verifiedAt;

    return emailVerificationFromGenerateNewEmailVerificationToken;
  }

  public static toFindByUserId(userId: string): EmailVerification {
    const emailVerificationToFindByUserId = new EmailVerification();
    emailVerificationToFindByUserId.userId = new UserId(userId);

    return emailVerificationToFindByUserId;
  }

  public static toFindUserVerifiedAt(
    verifiedAt: Date | null,
  ): EmailVerification {
    const emailVerificationToFindUserVerifiedAt = new EmailVerification();
    emailVerificationToFindUserVerifiedAt.verifiedAt = verifiedAt;

    return emailVerificationToFindUserVerifiedAt;
  }

  public static toGenerateNewEmailVerificationToken(
    userId: string,
  ): EmailVerification {
    const emailVerificationToGenerateNewEmailVerificationToken =
      new EmailVerification();
    emailVerificationToGenerateNewEmailVerificationToken.createdAt = new Date();
    emailVerificationToGenerateNewEmailVerificationToken.verificationToken =
      new VerificationToken();
    emailVerificationToGenerateNewEmailVerificationToken.userId = new UserId(
      userId,
    );

    return emailVerificationToGenerateNewEmailVerificationToken;
  }

  public static toSendUserVerificationEmail(user: User): EmailVerification {
    const emailVerificationToSendUserVerificationEmail =
      new EmailVerification();
    emailVerificationToSendUserVerificationEmail.userId = new UserId(
      user.getId().getValue(),
    );
    emailVerificationToSendUserVerificationEmail.verificationToken =
      new VerificationToken(
        user.getEmailVerification().getVerificationToken().getValue(),
      );

    return emailVerificationToSendUserVerificationEmail;
  }

  public static toSetVerifiedAt(userId: string): EmailVerification {
    const emailVerificationToSetVerifiedAt = new EmailVerification();
    emailVerificationToSetVerifiedAt.userId = new UserId(userId);
    emailVerificationToSetVerifiedAt.verifiedAt = new Date();

    return emailVerificationToSetVerifiedAt;
  }

  public static toUserCreate(verificationToken: string): EmailVerification {
    const emailVerificationToUserCreate = new EmailVerification();
    emailVerificationToUserCreate.verificationToken = new VerificationToken(
      verificationToken,
    );

    return emailVerificationToUserCreate;
  }

  public static toVerifyUserEmail(
    user: User,
    verificationToken: string,
  ): EmailVerification {
    const emailVerificationToVerifyUserEmail = new EmailVerification();
    emailVerificationToVerifyUserEmail.userId = new UserId(
      user.getId().getValue(),
    );
    emailVerificationToVerifyUserEmail.verificationToken =
      new VerificationToken(verificationToken);

    return emailVerificationToVerifyUserEmail;
  }

  public canValidate(): boolean {
    const fifteenMinInMilisecs = 15 * 60 * 1000;
    const now = new Date().getTime();

    return now - this.getCreatedAt().getTime() <= fifteenMinInMilisecs;
  }

  public equals(other: EmailVerification): boolean {
    return (
      this.getVerificationToken().getValue()
      === other.getVerificationToken().getValue()
    );
  }
}
