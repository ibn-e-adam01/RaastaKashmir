import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      manifest:{
    "name": "RaastaKashmir",
    "short_name": "RaastaKashmir",
    "description": "RaastaKashmir - Find Your Way Around Kashmir",
    "start_url": "/",
    "display": "standalone",
    "background_color": "#09090b",
    "theme_color": "#09090b",
    icons: [
  { src: "/icons/RKLogo192.jpeg", sizes: "192x192", type: "image/jpeg" },
  { src: "/icons/RKLogo512.jpeg", sizes: "512x512", type: "image/jpeg" },
  { src: "/icons/RKLogo512.jpeg", sizes: "512x512", type: "image/jpeg", purpose: "maskable" },
    ],
    },
    })],
})
