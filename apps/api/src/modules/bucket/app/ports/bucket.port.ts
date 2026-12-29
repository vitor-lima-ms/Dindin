import User from '../../../user/domain/entities/user.entity.js';

export interface IBucketPort {
  deleteUserProfilePhoto(user: User): Promise<void>;
  getUserProfilePhoto(user: User): Promise<User | null>;
  saveUserProfilePhoto(user: User, base64: string): Promise<void>;
}

export const BUCKET_PORT = Symbol('BUCKET_PORT');
