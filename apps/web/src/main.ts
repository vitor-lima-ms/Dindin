import 'reflect-metadata';

import './containers';
import 'unfonts.css';
import 'vuetify/styles';
import App from './infra/shared/presentation/App.vue';
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { pt } from 'vuetify/locale';
import router from './infra/shared/presentation/router/index.ts';
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg';
import { createRulesPlugin, createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';

const app = createApp(App);
app.use(createPinia());
app.use(router);
const vuetify = createVuetify({
  components,
  defaults: {
    VBtn: { color: 'primary' },
    VTextField: { color: 'primary', variant: 'underlined' },
  },
  directives,
  icons: { aliases, defaultSet: 'mdi', sets: { mdi } },
  locale: { locale: 'pt', messages: { pt } },
  theme: {
    defaultTheme: localStorage.getItem('theme') === 'dark' ? 'dark' : 'light',
    themes: {
      dark: {
        colors: { primary: '#2fbf5b', secondary: '#0e3b2c' },
        dark: true,
      },
      light: {
        colors: { primary: '#0e3b2c', secondary: '#2fbf5b' },
        dark: false,
      },
    },
    transition: true,
  },
});
app.use(vuetify);
app.use(createRulesPlugin({}, vuetify.locale));

app.mount('#app');
