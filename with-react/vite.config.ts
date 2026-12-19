import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3001, // Чтобы не конфликтовать с прошлой частью
  },
  test: {
  globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.ts',
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});