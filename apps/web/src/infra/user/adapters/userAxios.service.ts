import type { AxiosInstance } from 'axios';
import axiosService from '@/infra/shared/adapters/baseAxios.service';
import { injectable } from 'tsyringe';
import type IUserServicePort from '@/app/user/ports/user.service.port';
import User from '@/domain/user/entities/user.entity';

@injectable()
export default class UserAxiosService implements IUserServicePort {
  private readonly axios: AxiosInstance = axiosService;

  public async create(user: User): Promise<User> {
    interface IApiResponse {
      readonly createdAt: string;
      readonly email: string;
      readonly firstName: string;
      readonly id: string;
      readonly lastName: string;
      readonly updatedAt: string;
    }

    const data = (
      await this.axios.post<IApiResponse>('/user', {
        email: user.getEmail().getValue(),
        firstName: user.getFirstName().getValue(),
        lastName: user.getLastName().getValue(),
        password: user.getPassword().getValue(),
        profilePhoto: user.getProfilePhoto(),
      })
    ).data;

    return User.fromCreate(
      data.createdAt,
      data.email,
      data.firstName,
      data.id,
      data.lastName,
      data.updatedAt,
    );
  }

  public async getProfilePhoto(): Promise<User> {
    interface ApiResponse {
      readonly profilePhotoUrl: string | null;
    }

    const data = (await this.axios.get<ApiResponse>('user/profilePhoto')).data;

    return User.fromGetProfilePhoto(data.profilePhotoUrl);
  }

  public async login(user: User): Promise<User> {
    interface ApiResponse {
      readonly accessToken: string;
    }

    const data = (
      await this.axios.post<ApiResponse>('auth/login', {
        email: user.getEmail().getValue(),
        password: user.getPassword().getValue(),
      })
    ).data;

    return User.fromLogin(data.accessToken);
  }

  public async verifyEmail(user: User): Promise<void> {
    await this.axios.patch('/user/verifyEmail', {
      userId: user.getId().getValue(),
      verificationToken: user.getVerificationToken().getValue(),
    });
  }
}
