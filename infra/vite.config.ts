import { defineConfig } from 'vite'

export default defineConfig({
  root: '.', // Корешок проекта
  build: {
    outDir: 'dist',
  },
  server: {
    port: 3000,
  },
  test: {
    globals: true, 
  }
})