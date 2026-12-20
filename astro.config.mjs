import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://franrod877.github.io/GachaDexHub/
export default defineConfig({
  site: 'https://franrod877.github.io',
  base: '/GachaDexHub',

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
