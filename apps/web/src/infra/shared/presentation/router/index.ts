import { container } from 'tsyringe';
import type { IAuthServicePort } from '@/app/auth/ports/auth.service.port.ts';
import type IAuthStorePort from '@/app/auth/ports/auth.store.port.ts';
import LoginPage from '../../../auth/presentation/pages/LoginPage.vue';
import MainLayout from '../components/layout/MainLayout.vue';
import RegisterUserPage from '@/infra/user/presentation/pages/RegisterUserPage.vue';
import UnauthorizedError from '../../errors/unauthorized.error.ts';
import VerifyEmailPage from '../../../user/presentation/pages/VerifyEmailPage.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { component: LoginPage, meta: { public: true }, path: '/login' },
    { component: RegisterUserPage, meta: { public: true }, path: '/register' },
    {
      component: VerifyEmailPage,
      meta: { public: true },
      path: '/verifyEmail',
    },
    { component: MainLayout, meta: { public: false }, path: '/' },
  ],
});

router.beforeEach(async (to) => {
  if (to.meta.public) return true;

  const authStore = container.resolve<IAuthStorePort>('AuthPiniaStore');
  if (!localStorage.getItem('accessToken')) {
    authStore.setIsAuthenticated(false);
    authStore.setAuthError('Token de autenticação ausente');

    return { path: '/login' };
  }
  if (authStore.getIsAuthenticated()) return true;

  const authService = container.resolve<IAuthServicePort>('AuthAxiosService');
  try {
    await authService.verifyAuthStatus();
    authStore.setIsAuthenticated(true);
    return true;
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      authStore.setAuthError('Erro de autenticação');

      return { path: '/login' };
    }

    authStore.setIsAuthenticated(false);
    authStore.setAuthError(String(error));

    return { path: '/login' };
  }
});

export default router;
