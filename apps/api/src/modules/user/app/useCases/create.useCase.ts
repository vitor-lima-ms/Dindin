import EmailVerification from '../../../mailer/domain/entities/emailVerification.entity.js';
import { Inject } from '@nestjs/common';
import { Transform } from 'class-transformer';
import User from '../../domain/entities/user.entity.js';
import {
  IMailerServicePort,
  MAILER_SERVICE,
} from '../../../mailer/app/ports/mailer.service.port.js';
import { IsEmail, Length, Matches } from 'class-validator';
import {
  IUserRepositoryPort,
  USER_REPOSITORY,
} from '../ports/user.repository.port.js';

export class CreateUserInputDTO {
  @IsEmail()
  public email: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @Length(2)
  public firstName: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @Length(2)
  public lastName: string;

  @Length(6, 12)
  @Matches(
    /^(?=[^a-z]*[a-z])(?=[^A-Z]*[A-Z])(?=[^\d]*[\d])(?=[^!@#$%&*()_=+]*[!@#$%&*()_=+])/g,
  )
  public password: string;
}
export class CreateUserOutputDTO {
  constructor(
    public readonly createdAt: Date,
    public readonly email: string,
    public readonly firstName: string,
    public readonly id: string,
    public readonly lastName: string,
    public readonly updatedAt: Date,
  ) {}
}

export class CreateUserUC {
  constructor(
    @Inject(MAILER_SERVICE)
    private readonly mailerService: IMailerServicePort,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepositoryPort,
  ) {}

  public async execute(dto: CreateUserInputDTO): Promise<CreateUserOutputDTO> {
    const userEntity = new User(
      dto.email,
      dto.firstName,
      dto.lastName,
      dto.password,
    );

    await this.userRepository.assertsUniqueEmail(userEntity);

    const createdUser = await this.userRepository.create(userEntity);

    await this.mailerService.sendEmailConfirmationMail(
      new EmailVerification(
        createdUser.id,
        undefined,
        createdUser.verificationToken,
      ),
      userEntity,
    );

    return new CreateUserOutputDTO(
      createdUser.createdAt,
      createdUser.email,
      createdUser.firstName,
      createdUser.id,
      createdUser.lastName,
      createdUser.updatedAt,
    );
  }
}
