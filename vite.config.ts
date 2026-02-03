/// <reference types="vitest" />
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isExtension = mode === 'extension'
  
  const input: Record<string, string> = {
    main: resolve(__dirname, 'index.html'),
  }
  
  if (isExtension) {
    input.background = resolve(__dirname, 'src/background.ts')
  }

  return {
    plugins: [vue()],
    base: isExtension ? './' : '/',
    build: {
      outDir: isExtension ? 'dist-extension' : 'dist',
      rollupOptions: {
        input,
        output: isExtension
          ? {
              entryFileNames: '[name].js',
            }
          : undefined,
      },
    },
    test: {
      environment: 'jsdom',
    },
  }
})
