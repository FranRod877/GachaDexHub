import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://franrod877.github.io/GachaDexHub/
export default defineConfig({
  site: 'https://franrod877.github.io',
  base: '/GachaDexHub',

  // Built-in Astro i18n routing.
  // defaultLocale 'es' is served without a prefix: /GachaDexHub/
  // 'en' is served at: /GachaDexHub/en/
  // This keeps existing Spanish URLs unchanged.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    // React islands: only for components that require client-side interactivity
    react(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  // Static output for GitHub Pages
  output: 'static',
});
