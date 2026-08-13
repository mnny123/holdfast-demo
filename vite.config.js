import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // BASE_PATH lets the GitHub Pages workflow build for a subpath
  // (e.g. /holdfast-demo/) while local dev stays at /
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
})
