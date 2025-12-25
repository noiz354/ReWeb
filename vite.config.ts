// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
 plugins: [react()],
  build: {
    target: 'esnext', // Crucial for WASM and modern JS features
  },
  optimizeDeps: {
    // Prevents Vite from trying to pre-bundle the WASM-related files
    exclude: ['@/generated/shared.mjs']
  }
})