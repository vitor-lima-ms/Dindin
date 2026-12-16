import { container } from 'tsyringe';
import { CreateUserUC } from '@/app/user/useCases/create.useCase';
import { VerifyUserEmailUC } from '@/app/user/useCases/verifyEmail.useCase';

container.registerSingleton<CreateUserUC>('CreateUserUC', CreateUserUC);
container.registerSingleton<VerifyUserEmailUC>(
  'VerifyUserEmailUC',
  VerifyUserEmailUC,
);
