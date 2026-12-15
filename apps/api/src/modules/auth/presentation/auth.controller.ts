import InvalidCredentialsError from '../app/errors/invalidCredentials.error.js';
import { IsPublic } from '../infra/isPublic.decorator.js';
import UserEmailNotVerifiedError from '../../user/app/errors/userEmailNotVerified.error.js';
import UserNotFoundError from '../../user/app/errors/userNotFound.error.js';
import {
  BadRequestException,
  Body,
  Controller,
  InternalServerErrorException,
  Logger,
  Post,
} from '@nestjs/common';
import {
  LoginInputDTO,
  LoginOutputDTO,
  LoginUC,
} from '../app/useCases/login.useCase.js';

@Controller('auth')
export default class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(private readonly loginUC: LoginUC) {}

  @IsPublic(true)
  @Post('login')
  public async login(@Body() dto: LoginInputDTO): Promise<LoginOutputDTO> {
    try {
      return await this.loginUC.execute(dto);
    } catch (error) {
      this.logger.error(error);

      const genericMessage = 'Erro ao criar o usuário';

      if (error instanceof UserNotFoundError)
        throw new BadRequestException(genericMessage);

      if (error instanceof UserEmailNotVerifiedError)
        throw new BadRequestException(genericMessage);

      if (error instanceof InvalidCredentialsError)
        throw new BadRequestException(genericMessage);

      throw new InternalServerErrorException(undefined, { cause: error });
    }
  }
}
