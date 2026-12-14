import react from '@vitejs/plugin-react'
import { env } from 'node:process'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: env.REVOLTE_PREVIEW_DOMAIN
      ? [`4173-${env.REVOLTE_PREVIEW_DOMAIN}`]
      : undefined,
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
