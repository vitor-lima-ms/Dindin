import DeadlineForVerifyEmailExpiredError from '../errors/deadlineForVerifyEmailExpired.error.js';
import EmailVerification from '../../../mailer/domain/entities/emailVerification.entity.js';
import { FindEmailVerificationByUserIdUC } from '../../../mailer/app/useCases/findByUserId.useCase.js';
import { GenerateNewEmailVerificationTokenUC } from '../../../mailer/app/useCases/generateNewVerificationToken.useCase.js';
import { Inject } from '@nestjs/common';
import { IsUUID } from 'class-validator';
import { SetEmailVerificationVerifiedAtUC } from '../../../mailer/app/useCases/setVerifiedAt.useCase.js';
import SuccessMessageOutputDTO from '../../../../shared/dtos/successMessageOutput.dto.js';
import User from '../../domain/entities/user.entity.js';
import UserAlreadyVerifiedEmailError from '../errors/userAlreadyVerifiedEmail.error.js';
import VerificationTokenDiffersError from '../errors/verificationTokenDiffers.error.js';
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
    private readonly findEmailVerificationByUserIdUC: FindEmailVerificationByUserIdUC,
    private readonly generateNewEmailVerificationTokenUC: GenerateNewEmailVerificationTokenUC,
    @Inject(MAILER_SERVICE)
    private readonly mailerService: IMailerServicePort,
    private readonly setEmailVerificationVerifiedAtUC: SetEmailVerificationVerifiedAtUC,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepositoryPort,
  ) {}

  public async execute(
    dto: VerifyUserEmailInputDTO,
  ): Promise<SuccessMessageOutputDTO> {
    const userFromRepo = await this.userRepository.findById(
      User.toFindById(dto.userId),
    );
    const emailVerificationFromUC =
      await this.findEmailVerificationByUserIdUC.execute(userFromRepo);
    const emailVerificationFromDTO = EmailVerification.toVerifyUserEmail(
      userFromRepo,
      dto.verificationToken,
    );

    if (emailVerificationFromUC.getVerifiedAt())
      throw new UserAlreadyVerifiedEmailError();
    if (!emailVerificationFromUC.equals(emailVerificationFromDTO))
      throw new VerificationTokenDiffersError();
    if (!emailVerificationFromUC.canValidate()) {
      const newEmailVerificationFromUC =
        await this.generateNewEmailVerificationTokenUC.execute(userFromRepo);
      await this.mailerService.sendEmailConfirmationMail(
        newEmailVerificationFromUC,
        userFromRepo,
      );
      throw new DeadlineForVerifyEmailExpiredError();
    }

    await this.setEmailVerificationVerifiedAtUC.execute(userFromRepo);

    return new SuccessMessageOutputDTO('E-mail verificado com sucesso');
  }
}
