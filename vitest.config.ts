import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
    },
  },
  resolve: {
    alias: {
      '@core': new URL('src/core', import.meta.url).pathname,
      '@components': new URL('src/components', import.meta.url).pathname,
      '@schemas': new URL('src/schemas', import.meta.url).pathname,
      '@data': new URL('src/data', import.meta.url).pathname,
    },
  },
});
