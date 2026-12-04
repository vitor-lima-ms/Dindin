import { BadRequestException } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { IUserRepositoryPort } from '../ports/user.repository.port.js';
import User from '../../domain/entities/user.entity.js';
import { USER_REPOSITORY } from '../ports/user.repository.port.js';
import { IsEmail, Length, Matches } from 'class-validator';

export class CreateUserInputDTO {
  @IsEmail()
  email: string;

  @Length(2)
  firstName: string;

  @Length(2)
  lastName: string;

  @Length(6, 12)
  @Matches(
    /^(?=[^a-z]*[a-z])(?=[^A-Z]*[A-Z])(?=[^\d]*[\d])(?=[^!@#$%&*()_=+]*[!@#$%&*()_=+])/g,
  )
  password: string;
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
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) throw new BadRequestException('Erro ao criar o usuário');
    
    const user = new User(dto.email, dto.firstName, dto.lastName, dto.password);
    const savedUser = await this.userRepository.save(user);

    return new CreateUserOutputDTO(
      savedUser.getCreatedAt().toISOString(),
      savedUser.getEmail().getValue(),
      savedUser.getFirstName().getValue(),
      savedUser.getId().getValue(),
      savedUser.getLastName().getValue(),
      savedUser.getUpdatedAt().toISOString(),
    );
  }
}
