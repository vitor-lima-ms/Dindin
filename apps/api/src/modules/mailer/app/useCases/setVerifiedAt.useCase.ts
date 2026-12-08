import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { Inject } from '@nestjs/common';
import {
  IMailerRepositoryPort,
  MAILER_REPOSITORY,
} from '../ports/mailer.repository.port.js';
import { IsDate, IsUUID } from 'class-validator';

export class SetEmailVerificationVerifiedAtInputDTO {
  @IsUUID(7)
  public userId: string;

  @IsDate()
  public verifiedAt: Date;

  constructor(userId: string, verifiedAt: Date) {
    this.userId = userId;
    this.verifiedAt = verifiedAt;
  }
}

export class SetEmailVerificationVerifiedAtUC {
  constructor(
    @Inject(MAILER_REPOSITORY)
    private readonly mailerRepository: IMailerRepositoryPort,
  ) {}

  public async execute(
    dto: SetEmailVerificationVerifiedAtInputDTO,
  ): Promise<void> {
    await this.mailerRepository.setVerifiedAt(
      new EmailVerification(
        dto.userId,
        undefined,
        undefined,
        undefined,
        dto.verifiedAt,
      ),
    );
  }
}
