import User from '@/domain/user/entities/user.entity';

export default interface IUserServicePort {
  create(input: User): Promise<User>;
  login(input: User): Promise<User>;
  verifyEmail(input: User): Promise<void>;
}
