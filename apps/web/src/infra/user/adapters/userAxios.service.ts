import type { AxiosInstance } from 'axios';
import axiosService from '@/infra/shared/adapters/baseAxios.service';
import { injectable } from 'tsyringe';
import type { IUserServicePort } from '@/app/user/ports/user.service.port';
import User from '@/domain/user/entities/user.entity';

@injectable()
export default class UserAxiosService implements IUserServicePort {
  private readonly axios: AxiosInstance = axiosService;

  public async createUser(input: User): Promise<User> {
    interface ApiResponse {
      createdAt: string;
      email: string;
      firstName: string;
      id: string;
      lastName: string;
      updatedAt: string;
    }

    const data = (
      await this.axios.post<ApiResponse>('/user', {
        email: input.getEmail().getValue(),
        firstName: input.getFirstName().getValue(),
        lastName: input.getLastName().getValue(),
        password: input.getPassword().getValue(),
      })
    ).data;

    return User.fromApiAfterCreate(
      data.createdAt,
      data.email,
      data.firstName,
      data.id,
      data.lastName,
      data.updatedAt,
    );
  }

  public async verifyEmail(input: User): Promise<void> {
    await this.axios.patch('/user/verifyEmail', {
      userId: input.getId().getValue(),
      verificationToken: input.getVerificationToken().getValue(),
    });
  }
}
