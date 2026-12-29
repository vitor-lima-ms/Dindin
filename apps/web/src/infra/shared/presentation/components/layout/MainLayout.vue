<script lang="ts">
  import { container } from 'tsyringe';
  import { defineComponent } from 'vue';
  import FeedbackAtom from '../atoms/FeedbackAtom.vue';
  import { GetUserProfilePhotoUC } from '@/app/user/useCases/getProfilePhoto.useCase';
  import type IAuthStorePort from '@/app/auth/ports/auth.store.port';
  import icons from '../../icons';
  import type IUserStorePort from '@/app/user/ports/user.store.port';
  import mountServerErrorMessage from '@/infra/shared/errors/mountServerErrorMessage.util';

  export default defineComponent({
    components: { FeedbackAtom },
    computed: {
      icons() {
        return icons;
      },
      toggleMenuIcon() {
        if (this.$vuetify.display.mobile) {
          if (this.open) return icons.mdiArrowDown;
          return icons.mdiArrowUp;
        }
        if (this.open) return icons.mdiArrowLeft;
        return icons.mdiArrowRight;
      },
      userInfo() {
        const userStore = container.resolve<IUserStorePort>('UserPiniaStore');
        return {
          email: userStore.getCurrent().getEmail().getValue(),
          firstName: userStore.getCurrent().getFirstName().getValue(),
          id: userStore.getCurrent().getId().getValue(),
          lastName: userStore.getCurrent().getLastName().getValue(),
        };
      },
    },
    created() {
      this.open = !this.$vuetify.display.mobile;
    },
    data() {
      return {
        error: { happened: false, message: '' },
        isLoading: false,
        open: false,
        userProfilePhoto: null as string | null,
      };
    },
    methods: {
      logout() {
        localStorage.removeItem('accessToken');

        const authStore = container.resolve<IAuthStorePort>('AuthPiniaStore');
        authStore.setIsAuthenticated(false);

        this.$router.push('/login');
      },
      toggleMenu() {
        this.open = !this.open;
      },
      async toggleTheme() {
        await this.$vuetify.theme.toggle();
        try {
          localStorage.setItem(
            'theme',
            this.$vuetify.theme.current.dark ? 'dark' : 'light',
          );
        } catch {
          // Persistir o tema é opcional: storage cheio ou bloqueado não deve travar a tela
        }
      },
    },
    async mounted() {
      const useCase = container.resolve<GetUserProfilePhotoUC>(
        'GetUserProfilePhotoUC',
      );
      this.error.happened = false;
      this.error.message = '';
      this.isLoading = true;
      try {
        const output = await useCase.execute();

        this.userProfilePhoto = output.profilePhotoUrl;
      } catch (error) {
        this.error.happened = true;
        this.error.message = mountServerErrorMessage(error);
      } finally {
        this.isLoading = false;
      }
    },
  });
</script>

<template>
  <v-layout>
    <v-app-bar class="h-auto">
      <v-row class="align-center px-2">
        <v-col>
          <v-row class="align-center">
            <v-col class="d-flex flex-grow-0"
              ><v-img
                alt="Ícone do Dindin"
                aspect-ratio="1/1"
                src="logo.png"
                :width="60"
            /></v-col>
            <v-col
              ><v-btn
                :aria-label="
                  open ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
                "
                @click="toggleMenu"
                :icon="toggleMenuIcon"
                v-if="$vuetify.display.mobile"
            /></v-col>
          </v-row>
        </v-col>
        <v-col>
          <v-row class="align-center justify-end">
            <v-col class="d-flex flex-grow-0">
              <v-btn
                aria-label="Sair"
                @click="logout"
                :icon="icons.mdiLogout"
              />
            </v-col>
            <v-col class="d-flex flex-grow-0">
              <v-btn
                aria-label="Alternar tema"
                @click="toggleTheme"
                :icon="
                  $vuetify.theme.current.dark ?
                    icons.mdiWhiteBalanceSunny
                  : icons.mdiMoonWaningCrescent
                "
              />
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-app-bar>
    <v-navigation-drawer
      :expand-on-hover="!$vuetify.display.mobile"
      :location="$vuetify.display.mobile ? 'bottom' : undefined"
      :permanent="!$vuetify.display.mobile"
      :rail="!$vuetify.display.mobile"
      v-model="open"
    >
      <v-list nav>
        <v-list-item
          :prepend-icon="icons.mdiAccount"
          :subtitle="userInfo.email"
          :title="`Olá, ${userInfo.firstName} ${userInfo.lastName}!`"
          v-if="isLoading || !userProfilePhoto"
        />
        <v-list-item
          :prepend-avatar="userProfilePhoto"
          :subtitle="userInfo.email"
          :title="`Olá, ${userInfo.firstName} ${userInfo.lastName}!`"
          v-else
        />
        <v-divider />
        <v-list-item
          base-color="primary"
          prepend-gap="15"
          :prepend-icon="icons.mdiHome"
          title="Hello, World!"
        />
      </v-list>
    </v-navigation-drawer>
    <v-main>
      <v-container>
        <v-sheet> </v-sheet>
      </v-container>
      <feedback-atom
        :happened="error.happened"
        :message="error.message"
        type="error"
        @update-happened="(payload) => (error.happened = payload.happened)"
      />
    </v-main>
  </v-layout>
</template>
