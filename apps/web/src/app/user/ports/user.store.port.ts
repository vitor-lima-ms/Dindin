import type User from '@/domain/user/entities/user.entity';

export default interface IUserStorePort {
  getCurrent(): User;
  setAsCurrent(user: User): void;
}
