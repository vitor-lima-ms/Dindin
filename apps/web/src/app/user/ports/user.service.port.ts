import User from '@/domain/user/entities/user.entity';

export interface IUserServicePort {
  createUser(input: User): Promise<User>;
  verifyEmail(input: User): Promise<void>;
}
