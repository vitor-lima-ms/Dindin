import User from '../../domain/entities/user.entity.js';

export interface IUserRepositoryPort {
  create(user: User): Promise<User>;
  deleteUnverifiedUsers(): Promise<void>;
  findAllActiveUsersIds(): Promise<User[]>;
  findByEmail(user: User): Promise<User | null>;
  findById(user: User): Promise<User>;
  findExistingUserVerifiedAt(user: User): Promise<User>;
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
