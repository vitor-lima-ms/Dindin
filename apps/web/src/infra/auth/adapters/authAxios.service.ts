import type { AxiosInstance } from 'axios';
import axiosService from '@/infra/shared/adapters/baseAxios.service';
import { injectable } from 'tsyringe';
import {
  type IAuthServicePort,
  VerifyAuthStatusOutput,
} from '@/app/auth/ports/auth.service.port';

@injectable()
export default class AuthAxiosService implements IAuthServicePort {
  private readonly axios: AxiosInstance = axiosService;

  public async verifyAuthStatus(): Promise<VerifyAuthStatusOutput> {
    interface IApiResponse {
      readonly email: string;
      readonly firstName: string;
      readonly id: string;
      readonly lastName: string;
    }

    const data = (await this.axios.get<IApiResponse>('user/me')).data;

    return new VerifyAuthStatusOutput(
      data.email,
      data.firstName,
      data.id,
      data.lastName,
    );
  }
}
