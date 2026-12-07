import EmailAlreadyTakenError from '../app/errors/emailAlreadyTaken.error.js';
import InternalError from '../../../shared/errors/internal.error.js';
import MailerServiceError from '../../mailer/app/errors/mailerService.error.js';
import UserAlreadyHasVerificationToken from '../app/errors/userAlreadyHasVerificationToken.error.js';
import {
  BadRequestException,
  Body,
  Controller,
  InternalServerErrorException,
  Logger,
  Post,
} from '@nestjs/common';
import {
  CreateUserInputDTO,
  CreateUserOutputDTO,
  CreateUserUC,
} from '../app/useCases/create.useCase.js';

@Controller('user')
export default class UserController {
  private readonly logger = new Logger(UserController.name);

  constructor(private readonly createUserUC: CreateUserUC) {}

  @Post()
  public async create(
    @Body() dto: CreateUserInputDTO,
  ): Promise<CreateUserOutputDTO> {
    try {
      return await this.createUserUC.execute(dto);
    } catch (error) {
      this.logger.error(error);

      const genericMessage = 'Erro ao criar o usuário';

      if (error instanceof EmailAlreadyTakenError)
        throw new BadRequestException(genericMessage);

      if (error instanceof UserAlreadyHasVerificationToken)
        throw new BadRequestException(genericMessage);

      if (error instanceof MailerServiceError)
        throw new InternalServerErrorException(undefined, { cause: error });

      if (error instanceof InternalError)
        throw new InternalServerErrorException(undefined, { cause: error });

      throw new InternalServerErrorException(undefined, { cause: error });
    }
  }
}
