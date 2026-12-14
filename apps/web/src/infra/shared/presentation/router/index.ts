import LoginPage from '../components/pages/LoginPage.vue';
import MainLayout from '../components/layout/MainLayout.vue';
import RegisterUserPage from '@/infra/user/presentation/pages/RegisterUserPage.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { component: LoginPage, path: '/login' },
    { component: RegisterUserPage, path: '/register' },
    { component: MainLayout, path: '/' },
  ],
});

export default router;
