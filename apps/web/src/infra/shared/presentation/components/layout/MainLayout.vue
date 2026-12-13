<script lang="ts">
import { defineComponent } from 'vue';
import icons from '../../icons';

export default defineComponent({
  computed: {
    icons() {
      return icons;
    },
  },
  methods: {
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
    <v-app-bar title="Dindin">
      <v-btn
        aria-label="Alternar tema"
        @click="toggleTheme"
        :icon="
          $vuetify.theme.current.dark ?
            icons.mdiMoonWaningCrescent
          : icons.mdiWhiteBalanceSunny
        "
      />
    </v-app-bar>
    <v-navigation-drawer>
      <v-list nav>
        <v-list-item title="Hello, World!" />
      </v-list>
    </v-navigation-drawer>
    <v-main>
      <v-container>
        <v-sheet> </v-sheet>
      </v-container>
    </v-main>
  </v-layout>
</template>
