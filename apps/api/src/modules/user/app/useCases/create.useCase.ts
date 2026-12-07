import { CreateUserOutputDTO } from '../ports/user.repository.port.js';
import { IMailerServicePort } from '../../../mailer/app/ports/mailer.service.port.js';
import { Inject } from '@nestjs/common';
import { IUserRepositoryPort } from '../ports/user.repository.port.js';
import { MAILER_SERVICE } from '../../../mailer/app/ports/mailer.service.port.js';
import User from '../../domain/entities/user.entity.js';
import { USER_REPOSITORY } from '../ports/user.repository.port.js';
import { IsEmail, Length, Matches } from 'class-validator';

export class CreateUserInputDTO {
  @IsEmail()
  public email: string;

  @Length(2)
  public firstName: string;

  @Length(2)
  public lastName: string;

  @Length(6, 12)
  @Matches(
    /^(?=[^a-z]*[a-z])(?=[^A-Z]*[A-Z])(?=[^\d]*[\d])(?=[^!@#$%&*()_=+]*[!@#$%&*()_=+])/g,
  )
  public password: string;
}

export class CreateUserUC {
  constructor(
    @Inject(MAILER_SERVICE)
    private readonly mailerService: IMailerServicePort,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepositoryPort,
  ) {}

  public async execute(dto: CreateUserInputDTO): Promise<CreateUserOutputDTO> {
    await this.userRepository.assertsUniqueEmail(dto.email);

    const user = new User(dto.email, dto.firstName, dto.lastName, dto.password);
    const createdUser = await this.userRepository.create(user);

    await this.mailerService.sendEmailConfirmationMail(
      createdUser.id,
      createdUser.verificationToken,
      createdUser.email,
    );

    return createdUser;
  }
}
