<script lang="ts">
  import { container } from 'tsyringe';
  import { defineComponent } from 'vue';
  import FeedbackAtom from '@/infra/shared/presentation/components/atoms/FeedbackAtom.vue';
  import InvalidUuidError from '@/domain/user/errors/invalidUuid.error';
  import mountServerErrorMessage from '@/infra/shared/errors/mountServerErrorMessage.util';
  import {
    VerifyUserEmailInputDTO,
    VerifyUserEmailUC,
  } from '@/app/user/useCases/verifyEmail.useCase';

  export default defineComponent({
    components: { FeedbackAtom },
    data() {
      return {
        autoRedirectControl: 6,
        error: { happened: false, message: '' },
        intervalId: 0,
        isLoading: false,
        isUnmounted: false,
        success: false,
        timeoutId: 0,
        userId: '',
        verificationToken: '',
      };
    },
    methods: {
      autoRedirect() {
        if (this.isUnmounted) return;

        this.timeoutId = setTimeout(() => {
          this.intervalId = setInterval(() => {
            if (this.autoRedirectControl === 0) {
              clearInterval(this.intervalId);
              this.$router.push('/login');

              return;
            }

            this.autoRedirectControl--;
          }, 1000);
        }, 3000);
      },
      async verifyEmail() {
        const useCase =
          container.resolve<VerifyUserEmailUC>('VerifyUserEmailUC');
        this.error.happened = false;
        this.error.message = '';
        this.success = false;
        this.isLoading = true;
        try {
          await useCase.execute(
            new VerifyUserEmailInputDTO(this.userId, this.verificationToken),
          );

          this.success = true;

          this.userId = '';
          this.verificationToken = '';
        } catch (error) {
          this.success = false;
          this.error.happened = true;

          if (error instanceof InvalidUuidError) {
            this.error.message = 'userId ou verificationToken inválido';
          } else {
            this.error.message = mountServerErrorMessage(error);
          }
        } finally {
          this.isLoading = false;

          this.autoRedirect();
        }
      },
    },
    async mounted() {
      const userIdQueryParam = this.$route.query.userId;
      const verificationTokenQueryParam = this.$route.query.verificationToken;

      if (!userIdQueryParam || typeof userIdQueryParam !== 'string') {
        this.error.happened = true;
        this.error.message = 'userId não definido ou inválido';

        this.autoRedirect();

        return;
      }
      if (
        !verificationTokenQueryParam
        || typeof verificationTokenQueryParam !== 'string'
      ) {
        this.error.happened = true;
        this.error.message = 'verificationToken não definido ou inválido';

        this.autoRedirect();

        return;
      }

      this.userId = userIdQueryParam;
      this.verificationToken = verificationTokenQueryParam;

      await this.verifyEmail();
    },
    unmounted() {
      this.isUnmounted = true;

      clearInterval(this.intervalId);
      clearTimeout(this.timeoutId);
    },
  });
</script>

<template>
  <v-container class="align-center d-flex flex-column h-screen justify-center">
    <v-row class="flex-grow-0">
      <v-col
        class="d-flex justify-center"
        v-if="isLoading"
      >
        <v-loading-indicator color="primary" />
      </v-col>
      <v-col
        class="d-flex justify-center"
        v-else-if="!success"
      >
        <v-alert
          text="Erro durante a verificação"
          type="error"
        />
      </v-col>
      <v-col
        class="d-flex justify-center"
        v-else
      >
        <span>Verificação concluída com sucesso!</span>
      </v-col>
    </v-row>
    <v-row
      class="flex-column flex-grow-0"
      v-if="autoRedirectControl < 6"
    >
      <v-col
        ><span class="text-primary"
          >Voltando para a página de login...</span
        ></v-col
      >
      <v-col
        ><v-progress-linear
          color="primary"
          height="10"
          :model-value="autoRedirectControl * 20"
          rounded
          shape="wavy"
          :transition="{ duration: '1s' }"
      /></v-col>
    </v-row>
  </v-container>
  <feedback-atom
    :happened="error.happened"
    :message="error.message"
    type="error"
    @update-happened="(payload) => (error.happened = payload.happened)"
  />
</template>
