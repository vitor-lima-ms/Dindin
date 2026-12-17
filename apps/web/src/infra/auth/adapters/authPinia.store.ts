import { defineStore } from 'pinia';
import type IAuthStorePort from '@/app/auth/ports/auth.store.port';
import { injectable } from 'tsyringe';

const useAuthStore = defineStore('authStore', {
  state() {
    return { authError: '', isAuthenticated: false };
  },
});

@injectable()
export default class AuthPiniaStore implements IAuthStorePort {
  private readonly useAuthStore = useAuthStore();

  public getIsAuthenticated(): boolean {
    return this.useAuthStore.isAuthenticated;
  }
  public setIsAuthenticated(value: boolean): void {
    this.useAuthStore.isAuthenticated = value;
  }

  public getAuthError(): string {
    return this.useAuthStore.authError;
  }
  public setAuthError(value: string): void {
    this.useAuthStore.authError = value;
  }
}
