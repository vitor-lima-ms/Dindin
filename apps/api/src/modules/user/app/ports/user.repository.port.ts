import User from '../../domain/entities/user.entity.js';

export interface IUserRepositoryPort {
  save(user: User): Promise<User>;
  assertsUniqueEmail(email: string): Promise<null>;
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
