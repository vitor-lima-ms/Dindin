import type IUserServicePort from '../ports/user.service.port';
import User from '@/domain/user/entities/user.entity';
import { inject, injectable } from 'tsyringe';

export class CreateUserInputDTO {
  constructor(
    public readonly email: string,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly password: string,
    public readonly profilePhoto: File,
  ) {}
}

@injectable()
export class CreateUserUC {
  constructor(
    @inject('UserAxiosService')
    private readonly userService: IUserServicePort,
  ) {}

  public async execute(dto: CreateUserInputDTO): Promise<void> {
    const userToCreate = await User.toCreate(
      dto.email,
      dto.firstName,
      dto.lastName,
      dto.password,
      dto.profilePhoto,
    );
    await this.userService.create(userToCreate);
  }
}
