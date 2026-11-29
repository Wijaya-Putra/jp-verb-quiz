/// <reference types="vitest/config" />
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // words.json/rules.json (~2MB combined) dwarf the actual app code and change far less
        // often - splitting them into their own chunk lets a returning visitor's browser reuse
        // the cached data chunk across app updates instead of re-downloading it every deploy.
        manualChunks(id) {
          const path = id.replace(/\\/g, '/')
          // sentences.json loads on demand (Fill-in-the-Blank mode), so it keeps a chunk of its own.
          if (path.includes('/src/data/') && !path.endsWith('/sentences.json')) return 'data'
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
})
