import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { Inject } from '@nestjs/common';
import { IsUUID } from 'class-validator';
import { IMailerRepositoryPort, MAILER_REPOSITORY } from '../ports/mailer.repository.port.js';

export class GenerateNewEmailVerificationTokenInputDTO {
  @IsUUID(7)
  public userId: string;

  constructor(userId: string) {
    this.userId = userId;
  }
}
class GenerateNewEmailVerificationTokenOutputDTO {
  constructor(
    public readonly createdAt: Date,
    public readonly userId: string,
    public readonly verifiedAt: Date | null,
    public readonly verificationToken: string,
  ) {}
}

export class GenerateNewEmailVerificationTokenUC {
  constructor(
    @Inject(MAILER_REPOSITORY)
    private readonly mailerRepository: IMailerRepositoryPort,
  ) {}

  public async execute(
    dto: GenerateNewEmailVerificationTokenInputDTO,
  ): Promise<GenerateNewEmailVerificationTokenOutputDTO> {
    const emailVerificationFromRepo =
      await this.mailerRepository.generateNewVerificationToken(
        new EmailVerification(dto.userId),
      );

    return new GenerateNewEmailVerificationTokenOutputDTO(
      emailVerificationFromRepo.getCreatedAt(),
      emailVerificationFromRepo.getUserId().getValue(),
      emailVerificationFromRepo.getVerifiedAt(),
      emailVerificationFromRepo.getVerificationToken().getValue(),
    );
  }
}
