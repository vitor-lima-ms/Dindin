import { Body, Controller, Post } from '@nestjs/common';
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
    return await this.createUserUC.execute(dto);
  }
}
