import User from '../../domain/entities/user.entity.js';

export class CreateUserOutputDTO {
  constructor(
    public readonly createdAt: string,
    public readonly email: string,
    public readonly firstName: string,
    public readonly id: string,
    public readonly lastName: string,
    public readonly updatedAt: string,
    public readonly verificationToken: string,
  ) {}
}

export interface IUserRepositoryPort {
  create(user: User): Promise<CreateUserOutputDTO>;
  assertsUniqueEmail(email: string): Promise<null>;
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
