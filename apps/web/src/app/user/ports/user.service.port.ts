export class CreateUserInputClass {
  constructor(
    public readonly email: string,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly password: string,
  ) {}
}
export interface ICreateUserOutput {
  readonly email: string;
  readonly firstName: string;
  readonly id: string;
  readonly lastName: string;
  readonly updatedAt: Date;
}

export interface IUserServicePort {
  createUser(input: CreateUserInputClass): Promise<ICreateUserOutput>;
}
