import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { Inject } from '@nestjs/common';
import User from '../../../user/domain/entities/user.entity.js';
import {
  IMailerRepositoryPort,
  MAILER_REPOSITORY,
} from '../ports/mailer.repository.port.js';

export class FindEmailVerificationByUserIdUC {
  constructor(
    @Inject(MAILER_REPOSITORY)
    private readonly mailerRepository: IMailerRepositoryPort,
  ) {}

  public async execute(user: User): Promise<EmailVerification> {
    const emailVerificationFromRepo = await this.mailerRepository.findByUserId(
      EmailVerification.toFindByUserId(user.getId().getValue()),
    );

    return emailVerificationFromRepo;
  }
}
