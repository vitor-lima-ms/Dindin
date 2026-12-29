import { container } from 'tsyringe';
import { CreateUserUC } from '@/app/user/useCases/create.useCase';
import { GetUserProfilePhotoUC } from '@/app/user/useCases/getProfilePhoto.useCase';
import { UserLoginUC } from '@/app/user/useCases/login.useCase';
import { VerifyUserEmailUC } from '@/app/user/useCases/verifyEmail.useCase';

container.registerSingleton<CreateUserUC>('CreateUserUC', CreateUserUC);
container.registerSingleton<GetUserProfilePhotoUC>(
  'GetUserProfilePhotoUC',
  GetUserProfilePhotoUC,
);
container.registerSingleton<UserLoginUC>('UserLoginUC', UserLoginUC);
container.registerSingleton<VerifyUserEmailUC>(
  'VerifyUserEmailUC',
  VerifyUserEmailUC,
);
