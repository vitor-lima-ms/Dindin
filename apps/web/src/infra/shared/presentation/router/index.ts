import { container } from 'tsyringe';
import type { IAuthServicePort } from '@/app/auth/ports/auth.service.port.ts';
import type IAuthStorePort from '@/app/auth/ports/auth.store.port.ts';
import type IUserStorePort from '@/app/user/ports/user.store.port.ts';
import LoginPage from '../../../auth/presentation/pages/LoginPage.vue';
import MainLayout from '../components/layout/MainLayout.vue';
import mountServerErrorMessage from '../../errors/mountServerErrorMessage.util.ts';
import RegisterUserPage from '@/infra/user/presentation/pages/RegisterUserPage.vue';
import UnauthorizedError from '../../errors/unauthorized.error.ts';
import User from '@/domain/user/entities/user.entity.ts';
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
  const authStore = container.resolve<IAuthStorePort>('AuthPiniaStore');

  if (!localStorage.getItem('accessToken') && !to.meta.public) {
    authStore.setIsAuthenticated(false);
    authStore.setAuthError('Usuário não autenticado');

    return { path: '/login' };
  }
  if (!localStorage.getItem('accessToken') && to.meta.public) return true;

  if (authStore.getIsAuthenticated()) {
    if (to.path === '/login') return { path: '/' };

    return true;
  }

  const authService = container.resolve<IAuthServicePort>('AuthAxiosService');
  const userStore = container.resolve<IUserStorePort>('UserPiniaStore');
  if (localStorage.getItem('accessToken') && to.path !== '/login') {
    if (to.meta.public) return true;

    try {
      const verifyAuthStatusOutput = await authService.verifyAuthStatus();
      userStore.setAsCurrent(
        User.toSetAsCurrent(
          verifyAuthStatusOutput.id,
          verifyAuthStatusOutput.email,
          verifyAuthStatusOutput.firstName,
          verifyAuthStatusOutput.lastName,
        ),
      );
      authStore.setIsAuthenticated(true);

      return true;
    } catch (error) {
      localStorage.removeItem('accessToken');

      if (error instanceof UnauthorizedError) {
        authStore.setIsAuthenticated(false);
        authStore.setAuthError('Erro de autenticação');

        return { path: '/login' };
      }

      authStore.setIsAuthenticated(false);
      authStore.setAuthError(mountServerErrorMessage(error));

      return { path: '/login' };
    }
  }
  if (!localStorage.getItem('accessToken') && to.path !== '/login') {
    if (to.meta.public) return true;

    authStore.setIsAuthenticated(false);
    authStore.setAuthError('Usuário não autenticado');

    return { path: '/login' };
  }
  if (localStorage.getItem('accessToken') && to.path === '/login') {
    try {
      const verifyAuthStatusOutput = await authService.verifyAuthStatus();
      userStore.setAsCurrent(
        User.toSetAsCurrent(
          verifyAuthStatusOutput.id,
          verifyAuthStatusOutput.email,
          verifyAuthStatusOutput.firstName,
          verifyAuthStatusOutput.lastName,
        ),
      );
      authStore.setIsAuthenticated(true);

      return { path: '/' };
    } catch (error) {
      localStorage.removeItem('accessToken');

      if (error instanceof UnauthorizedError) {
        return true;
      }

      authStore.setIsAuthenticated(false);
      authStore.setAuthError(mountServerErrorMessage(error));

      return true;
    }
  }
  if (!localStorage.getItem('accessToken') && to.path === '/login') return true;
});

export default router;
