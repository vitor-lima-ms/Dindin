import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { Inject } from '@nestjs/common';
import { IsUUID } from 'class-validator';
import { IMailerRepositoryPort, MAILER_REPOSITORY } from '../ports/mailer.repository.port.js';

export class FindEmailVerificationByUserIdInputDTO {
  @IsUUID(7)
  public userId: string;

  constructor(userId: string) {
    this.userId = userId;
  }
}
class FindEmailVerificationByUserIdOutputDTO {
  constructor(
    public readonly createdAt: Date,
    public readonly userId: string,
    public readonly verifiedAt: Date | null,
    public readonly verificationToken: string,
  ) {}
}

export class FindEmailVerificationByUserIdUC {
  constructor(
    @Inject(MAILER_REPOSITORY)
    private readonly mailerRepository: IMailerRepositoryPort,
  ) {}

  public async execute(
    dto: FindEmailVerificationByUserIdInputDTO,
  ): Promise<FindEmailVerificationByUserIdOutputDTO> {
    const emailVerificationFromRepo = await this.mailerRepository.findByUserId(
      new EmailVerification(dto.userId),
    );

    return new FindEmailVerificationByUserIdOutputDTO(
      emailVerificationFromRepo.getCreatedAt(),
      emailVerificationFromRepo.getUserId().getValue(),
      emailVerificationFromRepo.getVerifiedAt(),
      emailVerificationFromRepo.getVerificationToken().getValue(),
    );
  }
}
