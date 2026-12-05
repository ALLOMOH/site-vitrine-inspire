import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages sert le site sous /site-vitrine-inspire/ : le workflow de
  // déploiement fournit BASE_PATH. En local, le site reste à la racine.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
})
