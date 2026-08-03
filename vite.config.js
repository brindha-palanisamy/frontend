import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/emotion': 'http://localhost:8000',
      '/motivation': 'http://localhost:8000',
      '/recommendation': 'http://localhost:8000',
      '/chat': 'http://localhost:8000',
    },
  },
})
