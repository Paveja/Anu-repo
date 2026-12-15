import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: process.env.REVOLTE_PREVIEW_DOMAIN
      ? [`4173-${process.env.REVOLTE_PREVIEW_DOMAIN}`]
      : [],
  },
})
