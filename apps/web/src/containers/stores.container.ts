import AuthPiniaStore from '@/infra/auth/adapters/authPinia.store';
import { container } from 'tsyringe';
import type IAuthStorePort from '@/app/auth/ports/auth.store.port';

container.registerSingleton<IAuthStorePort>('AuthPiniaStore', AuthPiniaStore);
