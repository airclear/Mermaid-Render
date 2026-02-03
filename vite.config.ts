/// <reference types="vitest" />
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isExtension = mode === 'extension'
  
  return {
    plugins: [vue()],
    build: {
      outDir: isExtension ? 'dist-extension' : 'dist',
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
        },
      },
    },
    test: {
      environment: 'jsdom',
    },
  }
})
