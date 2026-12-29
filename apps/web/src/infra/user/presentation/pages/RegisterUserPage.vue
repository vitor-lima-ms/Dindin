<script lang="ts">
  import { container } from 'tsyringe';
  import { defineComponent } from 'vue';
  import FeedbackAtom from '@/infra/shared/presentation/components/atoms/FeedbackAtom.vue';
  import InvalidEmailError from '@/domain/user/errors/invalidEmail.error';
  import InvalidNameError from '@/domain/user/errors/invalidName.error';
  import InvalidPasswordError from '@/domain/user/errors/invalidPassword.error';
  import InvalidProfilePhotoError from '@/domain/user/errors/invalidProfilePhoto.error';
  import mountServerErrorMessage from '@/infra/shared/errors/mountServerErrorMessage.util';
  import {
    CreateUserInputDTO,
    CreateUserUC,
  } from '@/app/user/useCases/create.useCase';

  export default defineComponent({
    components: { FeedbackAtom },
    data() {
      return {
        email: '',
        error: { happened: false, message: '' },
        firstName: '',
        isLoading: false,
        lastName: '',
        password: '',
        profilePhoto: undefined,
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
          if (!this.profilePhoto) {
            this.error.happened = true;
            this.error.message = 'Selecione uma foto de perfil';
            return;
          }

          await useCase.execute(
            new CreateUserInputDTO(
              this.email,
              this.firstName,
              this.lastName,
              this.password,
              this.profilePhoto,
            ),
          );

          this.success.happened = true;
          this.success.message =
            'Usuário registrado com sucesso! Verifique o e-mail cadastrado para mais instruções';

          this.email = '';
          this.firstName = '';
          this.lastName = '';
          this.password = '';
          this.profilePhoto = undefined;
        } catch (error) {
          this.error.happened = true;

          if (error instanceof InvalidEmailError) {
            this.error.message = 'E-mail inválido';
          } else if (error instanceof InvalidNameError) {
            this.error.message = 'Nome ou sobrenome inválido';
          } else if (error instanceof InvalidPasswordError) {
            this.error.message = 'Senha inválida';
          } else if (error instanceof InvalidProfilePhotoError) {
            this.error.message = error.message;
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
  <v-container>
    <v-row>
      <v-col>
        <v-btn
          aria-label="Voltar para o login"
          class="pa-0"
          @click="$router.push('/login')"
          variant="plain"
          >Voltar para o login</v-btn
        >
      </v-col>
    </v-row>
    <v-row>
      <v-col>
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
          <v-text-field
            label="Senha"
            required
            type="password"
            v-model="password"
          />
          <v-file-upload
            clearable
            density="compact"
            title="Foto de perfil"
            v-model="profilePhoto"
          />
          <v-btn
            aria-label="Enviar formulário de registro"
            :loading="isLoading"
            type="submit"
            >Enviar</v-btn
          >
        </v-form>
      </v-col>
    </v-row>
  </v-container>
  <feedback-atom
    :happened="error.happened"
    :message="error.message"
    type="error"
    @update-happened="(payload) => (error.happened = payload.happened)"
  />
  <feedback-atom
    :happened="success.happened"
    :message="success.message"
    type="success"
    @update-happened="(payload) => (success.happened = payload.happened)"
  />
</template>
