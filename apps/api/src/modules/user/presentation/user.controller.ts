import DeadlineForVerifyEmailExpiredError from '../app/errors/deadlineForVerifyEmailExpired.error.js';
import EmailAlreadyTakenError from '../app/errors/emailAlreadyTaken.error.js';
import { IsPublic } from '../../auth/infra/isPublic.decorator.js';
import MailerServiceError from '../../mailer/app/errors/mailerService.error.js';
import { Request } from 'express';
import SuccessMessageOutputDTO from '../../../shared/dtos/successMessageOutput.dto.js';
import UserAlreadyHasVerificationTokenError from '../app/errors/userAlreadyHasVerificationToken.error.js';
import UserAlreadyVerifiedEmailError from '../app/errors/userAlreadyVerifiedEmail.error.js';
import UserNotFoundError from '../app/errors/userNotFound.error.js';
import VerificationTokenDiffersError from '../app/errors/verificationTokenDiffers.error.js';
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  Patch,
  Post,
  Req,
} from '@nestjs/common';
import {
  CreateUserInputDTO,
  CreateUserOutputDTO,
  CreateUserUC,
} from '../app/useCases/create.useCase.js';
import {
  GetUserProfilePhotoInputDTO,
  GetUserProfilePhotoOuputDTO,
  GetUserProfilePhotoUC,
} from '../app/useCases/getProfilePhoto.useCase.js';
import {
  VerifyUserEmailInputDTO,
  VerifyUserEmailUC,
} from '../app/useCases/verifyEmail.useCase.js';

class MeOutput {
  constructor(
    public readonly email: string,
    public readonly firstName: string,
    public readonly id: string,
    public readonly lastName: string,
  ) {}
}

@Controller('user')
export default class UserController {
  private readonly logger = new Logger(UserController.name);

  constructor(
    private readonly createUserUC: CreateUserUC,
    private readonly getUserProfilePhotoUC: GetUserProfilePhotoUC,
    private readonly verifyUserEmailUC: VerifyUserEmailUC,
  ) {}

  @IsPublic(true)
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

      if (error instanceof UserAlreadyHasVerificationTokenError)
        throw new BadRequestException(genericMessage);

      if (error instanceof MailerServiceError)
        throw new InternalServerErrorException(undefined, { cause: error });

      throw new InternalServerErrorException(undefined, { cause: error });
    }
  }

  @Get('profilePhoto')
  public async getProfilePhoto(
    @Req() req: Request,
  ): Promise<GetUserProfilePhotoOuputDTO> {
    try {
      return await this.getUserProfilePhotoUC.execute(new GetUserProfilePhotoInputDTO(req.user.id));
    } catch (error) {
      this.logger.error(error);

      if (error instanceof UserNotFoundError)
        throw new NotFoundException('Usuário não encontrado');

      throw new InternalServerErrorException(undefined, { cause: error });
    }
  }

  @Get('me')
  public me(@Req() req: Request): MeOutput {
    return new MeOutput(
      req.user.email,
      req.user.firstName,
      req.user.id,
      req.user.lastName,
    );
  }

  @IsPublic(true)
  @Patch('/verifyEmail')
  public async verifyEmail(
    @Body() dto: VerifyUserEmailInputDTO,
  ): Promise<SuccessMessageOutputDTO> {
    try {
      return await this.verifyUserEmailUC.execute(dto);
    } catch (error) {
      this.logger.error(error);

      if (error instanceof UserAlreadyVerifiedEmailError)
        throw new BadRequestException('O usuário já verificou o e-mail');

      if (error instanceof VerificationTokenDiffersError)
        throw new BadRequestException('Erro ao verificar o e-mail');

      if (error instanceof UserNotFoundError)
        throw new NotFoundException('Usuário não encontrado');

      if (error instanceof MailerServiceError)
        throw new InternalServerErrorException(undefined, { cause: error });

      if (error instanceof DeadlineForVerifyEmailExpiredError)
        throw new BadRequestException(
          'Prazo para verificação expirado. Um novo token foi enviado para o e-mail cadastrado',
        );

      throw new InternalServerErrorException(undefined, { cause: error });
    }
  }
}
