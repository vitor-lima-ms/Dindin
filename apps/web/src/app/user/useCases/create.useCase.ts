import type { IUserServicePort } from '../ports/user.service.port';
import User from '@/domain/user/entities/user.entity';
import { inject, injectable } from 'tsyringe';

export class CreateUserInputDTO {
  constructor(
    public readonly email: string,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly password: string,
  ) {}
}

@injectable()
export class CreateUserUC {
  constructor(
    @inject('UserAxiosService')
    private readonly userService: IUserServicePort,
  ) {}

  public async execute(dto: CreateUserInputDTO): Promise<void> {
    const userToCreate = User.toCreate(
      dto.email,
      dto.firstName,
      dto.lastName,
      dto.password,
    );
    await this.userService.createUser(userToCreate);
  }
}
