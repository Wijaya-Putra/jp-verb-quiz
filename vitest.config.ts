/// <reference types="vitest/config" />
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Tests only: Next.js builds the app. scripts/build-sentences.mjs also loads the engine through this config.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@/data', replacement: path.resolve(import.meta.dirname, './data') },
      { find: '@', replacement: path.resolve(import.meta.dirname, './src') },
    ],
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    // The first test that mounts the quiz engine conjugates every Word; under a full parallel run that alone can pass 5 s.
    testTimeout: 20_000,
  },
})
