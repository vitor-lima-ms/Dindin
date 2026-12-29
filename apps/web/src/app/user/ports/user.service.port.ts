import User from '@/domain/user/entities/user.entity';

export default interface IUserServicePort {
  create(user: User): Promise<User>;
  getProfilePhoto(): Promise<User>
  login(user: User): Promise<User>;
  verifyEmail(user: User): Promise<void>;
}
