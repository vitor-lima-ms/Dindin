import RegisterUserPage from '@/infra/user/presentation/pages/RegisterUserPage.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{ component: RegisterUserPage, path: '/register' }],
});

export default router;
