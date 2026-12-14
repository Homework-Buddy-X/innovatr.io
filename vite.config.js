import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The deploy workflow sets BASE_PATH to "/innovatr.io/" on github.io and "/" on a custom domain.
  base: process.env.BASE_PATH || '/',
})
