import DeadlineForVerifyEmailExpiredError from '../errors/deadlineForVerifyEmailExpired.error.js';
import EmailVerification from '../../../mailer/domain/entities/emailVerification.entity.js';
import Id from '../../domain/valueObjects/id.vo.js';
import { Inject } from '@nestjs/common';
import { IsUUID } from 'class-validator';
import SuccessMessageOutputDTO from '../../../../shared/dtos/successMessageOutput.dto.js';
import UserAlreadyVerifiedEmailError from '../errors/userAlreadyVerifiedEmail.error.js';
import VerificationTokenDiffersError from '../errors/verificationTokenDiffers.error.js';
import {
  FindEmailVerificationByUserIdInputDTO,
  FindEmailVerificationByUserIdUC,
} from '../../../mailer/app/useCases/findByUserId.useCase.js';
import {
  GenerateNewEmailVerificationTokenInputDTO,
  GenerateNewEmailVerificationTokenUC,
} from '../../../mailer/app/useCases/generateNewVerificationToken.useCase.js';
import {
  IMailerServicePort,
  MAILER_SERVICE,
} from '../../../mailer/app/ports/mailer.service.port.js';
import {
  IUserRepositoryPort,
  USER_REPOSITORY,
} from '../ports/user.repository.port.js';
import {
  SetEmailVerificationVerifiedAtInputDTO,
  SetEmailVerificationVerifiedAtUC,
} from '../../../mailer/app/useCases/setVerifiedAt.useCase.js';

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
    const userFromRepo = await this.userRepository.findById(new Id(dto.userId));
    const emailVerificationFromUC =
      await this.findEmailVerificationByUserIdUC.execute(
        new FindEmailVerificationByUserIdInputDTO(
          userFromRepo.getId().getValue(),
        ),
      );
    const emailVerificationEntityFromUC = new EmailVerification(
      emailVerificationFromUC.userId,
      undefined,
      emailVerificationFromUC.verificationToken,
      emailVerificationFromUC.createdAt,
      emailVerificationFromUC.verifiedAt ?? undefined,
    );
    const emailVerificationEntityFromDTO = new EmailVerification(
      userFromRepo.getId().getValue(),
      undefined,
      dto.verificationToken,
    );

    if (emailVerificationEntityFromUC.getVerifiedAt())
      throw new UserAlreadyVerifiedEmailError();
    if (!emailVerificationEntityFromUC.equals(emailVerificationEntityFromDTO))
      throw new VerificationTokenDiffersError();
    if (!emailVerificationEntityFromUC.canValidate()) {
      const newEmailVerificationFromUC =
        await this.generateNewEmailVerificationTokenUC.execute(
          new GenerateNewEmailVerificationTokenInputDTO(
            emailVerificationEntityFromDTO.getUserId().getValue(),
          ),
        );
      await this.mailerService.sendEmailConfirmationMail(
        new EmailVerification(
          newEmailVerificationFromUC.userId,
          undefined,
          newEmailVerificationFromUC.verificationToken,
        ),
        userFromRepo,
      );
      throw new DeadlineForVerifyEmailExpiredError();
    }
    emailVerificationEntityFromDTO.setVerifiedAt();

    await this.setEmailVerificationVerifiedAtUC.execute(
      new SetEmailVerificationVerifiedAtInputDTO(
        emailVerificationEntityFromDTO.getUserId().getValue(),
        emailVerificationEntityFromDTO.getVerifiedAt()!, // setVerifiedAt() garante que getVerifiedAt() não é null
      ),
    );

    return new SuccessMessageOutputDTO('E-mail verificado com sucesso');
  }
}
