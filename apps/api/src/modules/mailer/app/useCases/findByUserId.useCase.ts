import { IMailerRepositoryPort } from '../ports/mailer.repository.port.js';
import { Inject } from '@nestjs/common';
import { IsUUID } from 'class-validator';
import { MAILER_REPOSITORY } from '../ports/mailer.repository.port.js';

export class FindEmailVerificationByUserIdInputDTO {
  @IsUUID(7)
  public userId: string;
}
export class FindEmailVerificationByUserIdOutputDTO {
  constructor(
    public readonly createdAt: string,
    public readonly verifiedAt: string | null,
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
    const emailVerification = await this.mailerRepository.findByUserId(
      dto.userId,
    );

    return new FindEmailVerificationByUserIdOutputDTO(
      emailVerification.getCreatedAt().toISOString(),
      emailVerification.getVerifiedAt()?.toISOString() || null,
      emailVerification.getVerificationToken().getValue(),
    );
  }
}
