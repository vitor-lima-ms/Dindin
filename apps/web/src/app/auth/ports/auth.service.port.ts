export class VerifyAuthStatusOutput {
  constructor(
    public readonly email: string,
    public readonly firstName: string,
    public readonly id: string,
    public readonly lastName: string,
  ) {}
}

export interface IAuthServicePort {
  verifyAuthStatus(): Promise<VerifyAuthStatusOutput>;
}
