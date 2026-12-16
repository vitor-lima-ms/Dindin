import type { IUserServicePort } from '../ports/user.service.port';
import User from '@/domain/user/entities/user.entity';
import { inject, injectable } from 'tsyringe';

export class VerifyUserEmailInputDTO {
  constructor(
    public readonly userId: string,
    public readonly verificationToken: string,
  ) {}
}

@injectable()
export class VerifyUserEmailUC {
  constructor(
    @inject('UserAxiosService')
    private readonly userService: IUserServicePort,
  ) {}

  public async execute(dto: VerifyUserEmailInputDTO): Promise<void> {
    const userToVerifyEmail = User.toVerifyEmail(
      dto.userId,
      dto.verificationToken,
    );
    await this.userService.verifyEmail(userToVerifyEmail);
  }
}
