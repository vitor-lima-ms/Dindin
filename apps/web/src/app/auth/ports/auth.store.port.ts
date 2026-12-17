export default interface IAuthStorePort {
  getAuthError(): string;
  setAuthError(value: string): void;
  getIsAuthenticated(): boolean;
  setIsAuthenticated(value: boolean): void;
}
