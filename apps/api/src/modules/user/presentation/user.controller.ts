import CriticalError from '../../../shared/errors/critical.error.js';
import EmailAlreadyTakenError from '../app/errors/emailAlreadyTaken.error.js';
import {
  BadRequestException,
  Body,
  Controller,
  InternalServerErrorException,
  Post,
} from '@nestjs/common';
import {
  CreateUserInputDTO,
  CreateUserOutputDTO,
  CreateUserUC,
} from '../app/useCases/create.useCase.js';

@Controller('user')
export default class UserController {
  constructor(private readonly createUserUC: CreateUserUC) {}

  @Post()
  public async create(
    @Body() dto: CreateUserInputDTO,
  ): Promise<CreateUserOutputDTO> {
    try {
      return await this.createUserUC.execute(dto);
    } catch (error) {
      if (error instanceof EmailAlreadyTakenError)
        throw new BadRequestException('Erro ao criar o usuário');

      if (error instanceof CriticalError)
        throw new InternalServerErrorException(undefined, { cause: error });

      throw new InternalServerErrorException();
    }
  }
}
