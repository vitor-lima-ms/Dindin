import Id from '../valueObjects/id.vo.js';
import UserId from '../valueObjects/userId.vo.js';
import VerificationToken from '../valueObjects/verificationToken.vo.js';

export default class EmailVerification {
  private readonly id: Id;
  public getId(): Id {
    return this.id;
  }

  private readonly userId: UserId;
  public getUserId(): UserId {
    return this.userId;
  }

  private readonly verificationToken: VerificationToken;
  public getVerificationToken(): VerificationToken {
    return this.verificationToken;
  }

  private readonly createdAt: Date;
  public getCreatedAt(): Date {
    return this.createdAt;
  }

  private verifiedAt: Date | null;
  public getVerifiedAt(): Date | null {
    return this.verifiedAt;
  }
  public setVerifiedAt(): void {
    this.verifiedAt = new Date();
  }

  constructor(
    userId: string,
    id?: string,
    verificationToken?: string,
    createdAt?: Date,
    verifiedAt?: Date,
  ) {
    this.userId = new UserId(userId);
    this.id = new Id(id);
    this.verificationToken = new VerificationToken(verificationToken);
    this.createdAt = createdAt || new Date();
    this.verifiedAt = verifiedAt || null;
  }

  public canValidate(): boolean {
    const fifteenMinInMilisecs = 15 * 60 * 1000;
    const now = new Date().getTime();

    return now - this.createdAt.getTime() <= fifteenMinInMilisecs;
  }

  public equals(other: EmailVerification): boolean {
    return (
      this.verificationToken.getValue() === other.verificationToken.getValue()
    );
  }
}
