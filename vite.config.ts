import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
  server: {
    proxy: {
      '/zoo-api': {
        target: 'https://api.zoo.dev',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/zoo-api/, '')
      }
    }
  }
})

