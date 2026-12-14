import User from '../../../user/domain/entities/user.entity.js';

export class SignOutput {
  constructor(public readonly accessToken: string) {}
}
export class VerifyOutput {
  constructor(
    public readonly email: string,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly sub: string,
  ) {}
}

export interface IAuthServicePort {
  sign(user: User): SignOutput;
  verify(token: string): VerifyOutput | null;
}

export const AUTH_SERVICE = Symbol('AUTH_SERVICE');
