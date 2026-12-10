export class SetCurrentUserInputClass {
  constructor(
    public readonly id: string,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly createdAt: string,
    public readonly updatedAt: string,
  ) {}
}

export interface IUserStorePort {
  setCurrentUser(input: SetCurrentUserInputClass): Promise<void>;
}
