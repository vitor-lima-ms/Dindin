import AuthPiniaStore from '@/infra/auth/adapters/authPinia.store';
import { container } from 'tsyringe';
import type IAuthStorePort from '@/app/auth/ports/auth.store.port';
import type IUserStorePort from '@/app/user/ports/user.store.port';
import UserPiniaStore from '@/infra/user/adapters/userPinia.store';

container.registerSingleton<IAuthStorePort>('AuthPiniaStore', AuthPiniaStore);
container.registerSingleton<IUserStorePort>('UserPiniaStore', UserPiniaStore);
