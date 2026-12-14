import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { Inject } from '@nestjs/common';
import User from '../../../user/domain/entities/user.entity.js';
import {
  IMailerRepositoryPort,
  MAILER_REPOSITORY,
} from '../ports/mailer.repository.port.js';

export class SetEmailVerificationVerifiedAtUC {
  constructor(
    @Inject(MAILER_REPOSITORY)
    private readonly mailerRepository: IMailerRepositoryPort,
  ) {}

  public async execute(user: User): Promise<void> {
    await this.mailerRepository.setVerifiedAt(
      EmailVerification.toSetVerifiedAt(user.getId().getValue()),
    );
  }
}
