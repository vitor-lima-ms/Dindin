import { Inject } from '@nestjs/common';
import { IUserRepositoryPort } from '../ports/user.repository.port.js';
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
export class CreateUserOutputDTO {
  constructor(
    public readonly createdAt: string,
    public readonly email: string,
    public readonly firstName: string,
    public readonly id: string,
    public readonly lastName: string,
    public readonly updatedAt: string,
  ) {}
}

export class CreateUserUC {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepositoryPort,
  ) {}

  public async execute(dto: CreateUserInputDTO): Promise<CreateUserOutputDTO> {
    await this.userRepository.assertsUniqueEmail(dto.email);

    const user = new User(dto.email, dto.firstName, dto.lastName, dto.password);
    const createdUser = await this.userRepository.create(user);

    return new CreateUserOutputDTO(
      createdUser.getCreatedAt().toISOString(),
      createdUser.getEmail().getValue(),
      createdUser.getFirstName().getValue(),
      createdUser.getId().getValue(),
      createdUser.getLastName().getValue(),
      createdUser.getUpdatedAt().toISOString(),
    );
  }
}
