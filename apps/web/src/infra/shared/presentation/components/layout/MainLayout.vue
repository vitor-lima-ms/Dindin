<script lang="ts">
  import { container } from 'tsyringe';
  import { defineComponent } from 'vue';
  import type IAuthStorePort from '@/app/auth/ports/auth.store.port';
  import icons from '../../icons';

  export default defineComponent({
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
    },
    created() {
      this.open = !this.$vuetify.display.mobile;
    },
    data() {
      return { open: false };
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
      :location="$vuetify.display.mobile ? 'bottom' : undefined"
      v-model="open"
    >
      <v-list nav>
        <v-list-item
          title="Hello, World!"
          to="/verifyEmail"
        />
      </v-list>
    </v-navigation-drawer>
    <v-main>
      <v-container>
        <v-sheet> </v-sheet>
      </v-container>
    </v-main>
  </v-layout>
</template>
