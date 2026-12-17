import type IUserServicePort from '../ports/user.service.port';
import User from '@/domain/user/entities/user.entity';
import { inject, injectable } from 'tsyringe';

export class UserLoginInputDTO {
  constructor(
    public readonly email: string,
    public readonly password: string,
  ) {}
}
export class UserLoginOutputDTO {
  constructor(public readonly accessToken: string) {}
}

@injectable()
export class UserLoginUC {
  constructor(
    @inject('UserAxiosService')
    private readonly userService: IUserServicePort,
  ) {}

  public async execute(dto: UserLoginInputDTO): Promise<UserLoginOutputDTO> {
    const userToLogin = User.toLogin(dto.email, dto.password);
    const userFromLogin = await this.userService.login(userToLogin);

    return new UserLoginOutputDTO(userFromLogin.getAccessToken().getValue());
  }
}
