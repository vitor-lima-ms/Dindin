import { defineStore } from 'pinia';
import { injectable } from 'tsyringe';
import type IUserStorePort from '@/app/user/ports/user.store.port';
import User from '@/domain/user/entities/user.entity';

const useUserStore = defineStore('userStore', {
  state() {
    return { email: '', firstName: '', id: '', lastName: '' };
  },
});

@injectable()
export default class UserPiniaStore implements IUserStorePort {
  private readonly userStore = useUserStore();

  public getCurrent(): User {
    return User.fromGetCurrent(
      this.userStore.id,
      this.userStore.email,
      this.userStore.firstName,
      this.userStore.lastName,
    );
  }
  public setAsCurrent(user: User): void {
    this.userStore.email = user.getEmail().getValue();
    this.userStore.firstName = user.getFirstName().getValue();
    this.userStore.id = user.getId().getValue();
    this.userStore.lastName = user.getLastName().getValue();
  }
}
