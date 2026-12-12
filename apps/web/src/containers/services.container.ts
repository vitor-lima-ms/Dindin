import { container } from 'tsyringe';
import type { IUserServicePort } from '@/app/user/ports/user.service.port';
import UserAxiosService from '@/infra/user/adapters/userAxios.service';

container.registerSingleton<IUserServicePort>(
  'UserAxiosService',
  UserAxiosService,
);
