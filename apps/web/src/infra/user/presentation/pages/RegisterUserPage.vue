<script lang="ts">
import { container } from 'tsyringe';
import { defineComponent } from 'vue';
import ErrorFeedbackAtom from '@/infra/shared/presentation/components/atoms/ErrorFeedbackAtom.vue';
import InvalidEmailError from '@/domain/user/errors/invalidEmail.error';
import InvalidNameError from '@/domain/user/errors/invalidName.error';
import InvalidPasswordError from '@/domain/user/errors/invalidPassword.error';
import mountServerErrorMessage from '@/infra/shared/errors/mountServerErrorMessage.util';
import SuccessFeedbackAtom from '@/infra/shared/presentation/components/atoms/SuccessFeedbackAtom.vue';
import {
  CreateUserDTO,
  CreateUserUC,
} from '@/app/user/useCases/create.useCase';

export default defineComponent({
  components: { ErrorFeedbackAtom, SuccessFeedbackAtom },
  data() {
    return {
      email: '',
      error: { happened: false, message: '' },
      firstName: '',
      isLoading: false,
      lastName: '',
      password: '',
      success: { happened: false, message: '' },
    };
  },
  methods: {
    async submit() {
      const useCase = container.resolve<CreateUserUC>('CreateUserUC');
      this.error.happened = false;
      this.error.message = '';
      this.success.happened = false;
      this.success.message = '';
      this.isLoading = true;
      try {
        await useCase.execute(
          new CreateUserDTO(
            this.email,
            this.firstName,
            this.lastName,
            this.password,
          ),
        );

        this.success.happened = true;
        this.success.message =
          'Usuário registrado com sucesso! Verifique o e-mail cadastrado para mais instruções';

        this.email = '';
        this.firstName = '';
        this.lastName = '';
        this.password = '';
      } catch (error) {
        this.error.happened = true;

        if (error instanceof InvalidEmailError) {
          this.error.message = 'E-mail inválido';
        } else if (error instanceof InvalidNameError) {
          this.error.message = 'Nome ou sobrenome inválido';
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
});
</script>

<template>
  <v-form @submit.prevent="submit">
    <v-text-field
      label="Nome"
      placeholder="Pelo menos 2 letras"
      required
      v-model="firstName"
    />
    <v-text-field
      label="Sobrenome"
      placeholder="Pelo menos 2 letras"
      required
      v-model="lastName"
    />
    <v-text-field
      label="E-mail"
      placeholder="hello@world.com"
      required
      v-model="email"
    />
    <v-text-field label="Senha" required type="password" v-model="password" />
    <v-btn :loading="isLoading" type="submit">Enviar</v-btn>
  </v-form>
  <error-feedback-atom
    :happened="error.happened"
    :message="error.message"
    @update-happened="(payload) => (error.happened = payload.happened)"
  />
  <success-feedback-atom
    :happened="success.happened"
    :message="success.message"
    @update-happened="(payload) => (success.happened = payload.happened)"
  />
</template>
