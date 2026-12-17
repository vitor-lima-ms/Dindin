import AuthAxiosService from '@/infra/auth/adapters/authAxios.service';
import { container } from 'tsyringe';
import { type IAuthServicePort } from '@/app/auth/ports/auth.service.port';
import type IUserServicePort from '@/app/user/ports/user.service.port';
import UserAxiosService from '@/infra/user/adapters/userAxios.service';

container.registerSingleton<IAuthServicePort>(
  'AuthAxiosService',
  AuthAxiosService,
);
container.registerSingleton<IUserServicePort>(
  'UserAxiosService',
  UserAxiosService,
);
