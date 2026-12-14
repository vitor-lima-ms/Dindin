import { FindExistingUserVerifiedAtUC } from '../../../user/app/useCases/findExistingUserVerifiedAt.useCase.js';
import { FindUserByEmailUC } from '../../../user/app/useCases/findByEmail.useCase.js';
import { Inject } from '@nestjs/common';
import InvalidCredentialsError from '../errors/invalidCredentials.error.js';
import User from '../../../user/domain/entities/user.entity.js';
import UserEmailNotVerifiedError from '../../../user/app/errors/userEmailNotVerified.error.js';
import UserNotFoundError from '../../../user/app/errors/userNotFound.error.js';
import { AUTH_SERVICE, IAuthServicePort } from '../ports/auth.service.port.js';
import { IsEmail, Length, Matches } from 'class-validator';

export class LoginInputDTO {
  @IsEmail()
  public email: string;

  @Length(6, 12)
  @Matches(
    /^(?=[^a-z]*[a-z])(?=[^A-Z]*[A-Z])(?=[^\d]*[\d])(?=[^!@#$%&*()_=+]*[!@#$%&*()_=+])/g,
  )
  public password: string;
}
export class LoginOutputDTO {
  constructor(public readonly accessToken: string) {}
}

export class LoginUC {
  constructor(
    @Inject(AUTH_SERVICE)
    private readonly authService: IAuthServicePort,
    private readonly findUserByEmailUC: FindUserByEmailUC,
    private readonly findExistingUserVerifiedAtUC: FindExistingUserVerifiedAtUC,
  ) {}

  public async execute(dto: LoginInputDTO): Promise<LoginOutputDTO> {
    const existingUser = await this.findUserByEmailUC.execute(
      User.toFindByEmail(dto.email),
    );
    if (!existingUser) throw new UserNotFoundError();

    const existingUserVerifiedAt =
      await this.findExistingUserVerifiedAtUC.execute(
        User.toFindVerifiedAt(existingUser.getId().getValue()),
      );
    if (!existingUserVerifiedAt.getEmailVerification().getVerifiedAt())
      throw new UserEmailNotVerifiedError();

    if (!existingUser.getPassword().compare(dto.password))
      throw new InvalidCredentialsError();

    const output = this.authService.sign(existingUser);

    return new LoginOutputDTO(output.accessToken);
  }
}
