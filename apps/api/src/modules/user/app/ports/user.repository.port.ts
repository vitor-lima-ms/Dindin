import User from '../../domain/entities/user.entity.js';

export interface IUserRepositoryPort {
  assertsUniqueEmail(user: User): Promise<null>;
  create(user: User): Promise<User>;
  findById(user: User): Promise<User>;
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
