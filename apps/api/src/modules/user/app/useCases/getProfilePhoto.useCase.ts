import { FindUserByIdUC } from './findById.useCase.js';
import { Inject } from '@nestjs/common';
import User from '../../domain/entities/user.entity.js';
import {
  BUCKET_PORT,
  IBucketPort,
} from '../../../bucket/app/ports/bucket.port.js';

export class GetUserProfilePhotoInputDTO {
  constructor(public readonly userId: string) {}
}
export class GetUserProfilePhotoOuputDTO {
  constructor(public readonly profilePhotoUrl: string | null) {}
}

export class GetUserProfilePhotoUC {
  constructor(
    @Inject(BUCKET_PORT)
    private readonly bucketAdapter: IBucketPort,
    private readonly findUserByIdUC: FindUserByIdUC,
  ) {}

  public async execute(
    dto: GetUserProfilePhotoInputDTO,
  ): Promise<GetUserProfilePhotoOuputDTO> {
    const existingUser = await this.findUserByIdUC.execute(
      User.toFindById(dto.userId),
    );
    const userFromGetProfilePhoto =
      await this.bucketAdapter.getUserProfilePhoto(existingUser);
    const profilePhotoUrl =
      userFromGetProfilePhoto ?
        userFromGetProfilePhoto.getProfilePhotoUrl().getValue()
      : null;

    return new GetUserProfilePhotoOuputDTO(profilePhotoUrl);
  }
}
