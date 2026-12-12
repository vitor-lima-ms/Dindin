import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { Inject } from '@nestjs/common';
import User from '../../../user/domain/entities/user.entity.js';
import {
  IMailerRepositoryPort,
  MAILER_REPOSITORY,
} from '../ports/mailer.repository.port.js';

export class GenerateNewEmailVerificationTokenUC {
  constructor(
    @Inject(MAILER_REPOSITORY)
    private readonly mailerRepository: IMailerRepositoryPort,
  ) {}

  public async execute(user: User): Promise<EmailVerification> {
    const emailVerification =
      await this.mailerRepository.generateNewVerificationToken(
        EmailVerification.toGenerateNewEmailVerificationToken(
          user.getId().getValue(),
        ),
      );

    return emailVerification;
  }
}
