import type IUserServicePort from '../ports/user.service.port';
import { inject, injectable } from 'tsyringe';

export class GetUserProfilePhotoOuputDTO {
  constructor(public readonly profilePhotoUrl: string | null) {}
}

@injectable()
export class GetUserProfilePhotoUC {
  constructor(
    @inject('UserAxiosService')
    private readonly userService: IUserServicePort,
  ) {}

  public async execute(): Promise<GetUserProfilePhotoOuputDTO> {
    const userFromGetProfilePhoto = await this.userService.getProfilePhoto();

    return new GetUserProfilePhotoOuputDTO(userFromGetProfilePhoto.getProfilePhoto())
  }
}
