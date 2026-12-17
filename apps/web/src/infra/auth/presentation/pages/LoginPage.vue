<script lang="ts">
  import { container } from 'tsyringe';
  import { defineComponent } from 'vue';
  import FeedbackAtom from '@/infra/shared/presentation/components/atoms/FeedbackAtom.vue';
  import type IAuthStorePort from '@/app/auth/ports/auth.store.port';
  import InvalidEmailError from '@/domain/user/errors/invalidEmail.error';
  import InvalidPasswordError from '@/domain/user/errors/invalidPassword.error';
  import mountServerErrorMessage from '@/infra/shared/errors/mountServerErrorMessage.util';
  import {
    UserLoginInputDTO,
    UserLoginUC,
  } from '@/app/user/useCases/login.useCase';

  export default defineComponent({
    components: { FeedbackAtom },
    data() {
      return {
        email: '',
        error: { happened: false, message: '' },
        isLoading: false,
        password: '',
      };
    },
    methods: {
      async submit() {
        const useCase = container.resolve<UserLoginUC>(UserLoginUC);
        this.error.happened = false;
        this.error.message = '';
        this.isLoading = true;
        try {
          const output = await useCase.execute(
            new UserLoginInputDTO(this.email, this.password),
          );

          localStorage.removeItem('accessToken');
          localStorage.setItem('accessToken', output.accessToken);

          this.email = '';
          this.password = '';

          this.$router.push('/');
        } catch (error) {
          this.error.happened = true;

          if (error instanceof InvalidEmailError) {
            this.error.message = 'E-mail inválido';
          } else if (error instanceof InvalidPasswordError) {
            this.error.message = 'Senha inválida';
          } else {
            this.error.message = mountServerErrorMessage(error);
          }
        } finally {
          this.isLoading = false;
        }
      },
    },
    mounted() {
      const authStore = container.resolve<IAuthStorePort>('AuthPiniaStore');
      const authError = authStore.getAuthError();
      if (authError) {
        this.error.happened = true;
        this.error.message = authError;
      }
    },
    unmounted() {
      const authStore = container.resolve<IAuthStorePort>('AuthPiniaStore');
      authStore.setAuthError('');
      this.error.happened = false;
      this.error.message = '';
    },
  });
</script>

<template>
  <v-container>
    <v-row class="align-center justify-center">
      <v-col class="d-flex flex-grow-0">
        <v-img
          alt="Ícone do Dindin"
          aspect-ratio="16/9"
          cover
          :height="200"
          src="logo.png"
          :width="400"
        />
      </v-col>
    </v-row>
    <v-row>
      <v-col class="d-flex justify-center">
        <v-form
          :class="$vuetify.display.width < 768 ? 'w-100' : 'w-50'"
          @submit.prevent="submit"
        >
          <v-text-field
            label="E-mail"
            placeholder="hello@world.com"
            required
            v-model="email"
          />
          <v-text-field
            label="Senha"
            required
            type="password"
            v-model="password"
          />
          <v-row class="align-center justify-center">
            <v-col class="d-flex justify-start">
              <v-btn
                aria-label="Enviar formulário de login"
                :loading="isLoading"
                type="submit"
                >Enviar</v-btn
              >
            </v-col>
          </v-row>
        </v-form>
      </v-col>
    </v-row>
    <v-row class="align-center">
      <v-col class="d-flex justify-center">
        <v-btn
          aria-label="Ir para página de registro"
          @click="$router.push('/register')"
          variant="plain"
          >Não possui uma conta? Registre-se</v-btn
        >
      </v-col>
    </v-row>
  </v-container>
  <feedback-atom
    :happened="error.happened"
    :message="error.message"
    type="error"
    @update-happened="(payload) => (error.happened = payload.happened)"
  />
</template>
