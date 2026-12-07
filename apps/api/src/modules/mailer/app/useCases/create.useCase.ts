import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { IMailerRepositoryPort } from '../ports/mailer.repository.port.js';
import { Inject } from '@nestjs/common';
import { IsUUID } from 'class-validator';
import { MAILER_REPOSITORY } from '../ports/mailer.repository.port.js';

export class CreateEmailVerificationInputDTO {
  @IsUUID(7)
  public userId: string;
}
export class CreateEmailVerificationOutptDTO {
  constructor(
    public readonly userId: string,
    public readonly verificationToken: string,
  ) {}
}

export class CreateEmailVerificationUC {
  constructor(
    @Inject(MAILER_REPOSITORY)
    private readonly mailerRepository: IMailerRepositoryPort,
  ) {}

  public async execute(
    dto: CreateEmailVerificationInputDTO,
  ): Promise<CreateEmailVerificationOutptDTO> {
    const emailVerification = new EmailVerification(dto.userId);
    const createdEmailVerification =
      await this.mailerRepository.create(emailVerification);

    return new CreateEmailVerificationOutptDTO(
      createdEmailVerification.getUserId().getValue(),
      createdEmailVerification.getVerificationToken().getValue(),
    );
  }
}
