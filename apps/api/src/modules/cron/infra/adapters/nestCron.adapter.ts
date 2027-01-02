import { Cron } from '@nestjs/schedule';
import type { ICronPort } from '../../app/ports/cron.port.js';
import {
  BUCKET_PORT,
  IBucketPort,
} from '../../../bucket/app/ports/bucket.port.js';
import { Inject, Injectable, Logger } from '@nestjs/common';
import {
  IUserRepositoryPort,
  USER_REPOSITORY,
} from '../../../user/app/ports/user.repository.port.js';

@Injectable()
export default class NestCronAdapter implements ICronPort {
  private isDeletetingOrphanPhotos = false;
  private readonly logger = new Logger(NestCronAdapter.name);

  constructor(
    @Inject(BUCKET_PORT)
    private readonly bucketAdapter: IBucketPort,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepositoryPort,
  ) {}

  @Cron('0 */15 * * * *')
  public async deleteOrphansProfilePhotos(): Promise<void> {
    if (this.isDeletetingOrphanPhotos) {
      this.logger.log(
        'Execução anterior em andamento. Execução atual não disparada',
      );
      return;
    }
    this.isDeletetingOrphanPhotos = true;
    try {
      const allUsersProfilePhotos =
        await this.bucketAdapter.findAllUsersProfilePhotos();
      const activeUsersIds = new Set(
        (await this.userRepository.findAllActiveUsersIds()).map((user) =>
          user.getId().getValue(),
        ),
      );

      for (const userProfilePhoto of allUsersProfilePhotos) {
        if (
          !activeUsersIds.has(userProfilePhoto.getProfilePhotoKey().getValue())
        )
          try {
            await this.bucketAdapter.deleteUserProfilePhoto(userProfilePhoto);
          } catch (error) {
            this.logger.error(
              `Foto ${userProfilePhoto.getProfilePhotoKey().getValue()} não apagada`,
              String(error),
            );
            continue;
          }
      }
    } catch (error) {
      this.logger.error(
        'Execução de deleteOrphansProfilePhotos interrompida',
        String(error),
      );
    } finally {
      this.isDeletetingOrphanPhotos = false;
    }
  }

  @Cron('0 */10 * * * *')
  public async deleteUnverifiedUsers(): Promise<void> {
    try {
      await this.userRepository.deleteUnverifiedUsers();
    } catch (error) {
      this.logger.error(error);
    }
  }
}
