import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Use /panakkazham/ for GitHub Pages, empty for local dev
  base: process.env.NODE_ENV === 'production' ? '/panakkazham/' : '/',
})
