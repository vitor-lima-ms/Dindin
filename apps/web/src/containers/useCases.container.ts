import { container } from 'tsyringe';
import { CreateUserUC } from '@/app/user/useCases/create.useCase';

container.registerSingleton<CreateUserUC>('CreateUserUC', CreateUserUC);
