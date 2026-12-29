import DeadlineForVerifyEmailExpiredError from '../errors/deadlineForVerifyEmailExpired.error.js';
import EmailVerification from '../../../mailer/domain/entities/emailVerification.entity.js';
import { Inject } from '@nestjs/common';
import { IsUUID } from 'class-validator';
import SuccessMessageOutputDTO from '../../../../shared/dtos/successMessageOutput.dto.js';
import User from '../../domain/entities/user.entity.js';
import UserAlreadyVerifiedEmailError from '../errors/userAlreadyVerifiedEmail.error.js';
import VerificationTokenDiffersError from '../errors/verificationTokenDiffers.error.js';
import {
  IMailerRepositoryPort,
  MAILER_REPOSITORY,
} from '../../../mailer/app/ports/mailer.repository.port.js';
import {
  IMailerServicePort,
  MAILER_SERVICE,
} from '../../../mailer/app/ports/mailer.service.port.js';
import {
  IUserRepositoryPort,
  USER_REPOSITORY,
} from '../ports/user.repository.port.js';

export class VerifyUserEmailInputDTO {
  @IsUUID(7)
  public userId: string;

  @IsUUID(7)
  public verificationToken: string;
}

export class VerifyUserEmailUC {
  constructor(
    @Inject(MAILER_REPOSITORY)
    private readonly mailerRepository: IMailerRepositoryPort,
    @Inject(MAILER_SERVICE)
    private readonly mailerService: IMailerServicePort,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepositoryPort,
  ) {}

  public async execute(
    dto: VerifyUserEmailInputDTO,
  ): Promise<SuccessMessageOutputDTO> {
    const userFromRepo = await this.userRepository.findById(
      User.toFindById(dto.userId),
    );
    const emailVerificationFromRepo = await this.mailerRepository.findByUserId(
      EmailVerification.toFindByUserId(userFromRepo.getId().getValue()),
    );
    const emailVerificationFromDTO = EmailVerification.toVerifyUserEmail(
      userFromRepo,
      dto.verificationToken,
    );

    if (emailVerificationFromRepo.getVerifiedAt())
      throw new UserAlreadyVerifiedEmailError();
    if (!emailVerificationFromRepo.equals(emailVerificationFromDTO))
      throw new VerificationTokenDiffersError();
    if (!emailVerificationFromRepo.canValidate()) {
      const newEmailVerificationFromRepo =
        await this.mailerRepository.generateNewVerificationToken(
          EmailVerification.toGenerateNewEmailVerificationToken(
            userFromRepo.getId().getValue(),
          ),
        );
      await this.mailerService.sendEmailConfirmationMail(
        newEmailVerificationFromRepo,
        userFromRepo,
      );
      throw new DeadlineForVerifyEmailExpiredError();
    }

    await this.mailerRepository.setVerifiedAt(
      EmailVerification.toSetVerifiedAt(userFromRepo.getId().getValue()),
    );

    return new SuccessMessageOutputDTO('E-mail verificado com sucesso');
  }
}
