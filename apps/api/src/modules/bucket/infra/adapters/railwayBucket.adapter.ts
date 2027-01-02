import { detectContentType } from '@nestjs/storage';
import type { IBucketPort } from '../../app/ports/bucket.port.js';
import { Injectable } from '@nestjs/common';
import { StorageDisk } from '@nestjs/storage';
import User from '../../../user/domain/entities/user.entity.js';

@Injectable()
export default class RailwayBucketAdapter implements IBucketPort {
  private readonly USERS_PROFILE_PHOTOS_FOLDER = 'users-profiles-photos/';
  constructor(private readonly storageDisk: StorageDisk) {}

  public async deleteUserProfilePhoto(user: User): Promise<void> {
    await this.storageDisk.delete(
      `${this.USERS_PROFILE_PHOTOS_FOLDER}${user.getId().getValue()}`,
    );
  }

  public async findAllUsersProfilePhotos(): Promise<User[]> {
    const refTime = Date.now();

    const allUsersProfilesPhotos = this.storageDisk.listAll({
      prefix: `${this.USERS_PROFILE_PHOTOS_FOLDER}`,
    });

    const allUsersProfilesPhotosKeys: string[] = [];
    for await (const userProfilePhoto of allUsersProfilesPhotos) {
      if (refTime - userProfilePhoto.lastModified.getTime() > 300_000) // 5 minutos
        allUsersProfilesPhotosKeys.push(
          userProfilePhoto.key.replace(this.USERS_PROFILE_PHOTOS_FOLDER, ''),
        );
    }

    return User.fromFindAllUsersProfilePhotos(allUsersProfilesPhotosKeys);
  }

  public async getUserProfilePhoto(user: User): Promise<User | null> {
    const key = `${this.USERS_PROFILE_PHOTOS_FOLDER}${user.getId().getValue()}`;

    const exists = await this.storageDisk.exists(key);
    if (!exists) return null;

    const profilePhotoUrl = await this.storageDisk.signedUrl(
      `${this.USERS_PROFILE_PHOTOS_FOLDER}${user.getId().getValue()}`,
      { expiresIn: '1d' },
    );

    return User.fromGetProfilePhoto(profilePhotoUrl);
  }

  public async saveUserProfilePhoto(user: User, base64: string): Promise<void> {
    const key = `${this.USERS_PROFILE_PHOTOS_FOLDER}${user.getId().getValue()}`;
    const contentType = detectContentType(Buffer.from(base64, 'base64'));

    await this.storageDisk.put(`${key}`, Buffer.from(base64, 'base64'), {
      contentType,
    });
  }
}
