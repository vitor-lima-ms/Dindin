import { defineConfig } from 'vite';
import ViteFonts from 'unplugin-fonts/vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';
import { fileURLToPath, URL } from 'node:url';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    ViteFonts({
      fontsource: {
        families: [
          {
            name: 'Poppins',
            styles: ['italic', 'normal'],
            weights: [100, 300, 400, 500, 700, 900],
          },
        ],
      },
    }),
    vue(),
    vueDevTools(),
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
