import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { Inject } from '@nestjs/common';
import {
  IMailerRepositoryPort,
  MAILER_REPOSITORY,
} from '../ports/mailer.repository.port.js';

export class SetEmailVerificationVerifiedAtInputDTO {
  constructor(
    public readonly userId: string,
    public readonly verifiedAt: Date,
  ) {}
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
