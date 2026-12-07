import User from '../../domain/entities/user.entity.js';

export class CreateUserReturnType {
  constructor(
    public readonly createdAt: Date,
    public readonly email: string,
    public readonly firstName: string,
    public readonly id: string,
    public readonly lastName: string,
    public readonly updatedAt: Date,
    public readonly verificationToken: string,
  ) {}
}

export interface IUserRepositoryPort {
  assertsUniqueEmail(email: string): Promise<null>;
  create(user: User): Promise<CreateUserReturnType>;
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
