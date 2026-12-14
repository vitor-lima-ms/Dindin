<script lang="ts">
import { defineComponent } from 'vue';
import FeedbackAtom from '../components/atoms/FeedbackAtom.vue';

export default defineComponent({
  components: { FeedbackAtom },
  data() {
    return {
      email: '',
      error: { happened: false, message: '' },
      isLoading: false,
      password: '',
      success: { happened: false, message: '' },
    };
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
    <v-row class="align-center justify-center">
      <v-col class="d-flex justify-center">
        <v-form
          class="d-flex flex-column"
          :class="$vuetify.display.width < 768 ? 'w-100' : 'w-50'"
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
                aria-label="Enviar formulário"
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
        <v-btn @click="$router.push('/register')" variant="plain"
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
  <feedback-atom
    :happened="success.happened"
    :message="success.message"
    type="success"
    @update-happened="(payload) => (success.happened = payload.happened)"
  />
</template>
