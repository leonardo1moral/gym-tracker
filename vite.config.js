import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Gym Tracker',
        short_name: 'GymApp',
        description: 'Mi gestor personal de entrenamientos',
        theme_color: '#0f172a',
        background_color: '#0f172a',
        display: 'standalone', // Oculta la barra de direcciones en Android
        icons: [
          {
            src: 'iconoApp192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'iconoApp512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})