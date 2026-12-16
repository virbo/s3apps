import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const envDir = path.resolve(__dirname, '../')
  const env = loadEnv(mode, envDir, '')
  const frontendPort = Number(env.FRONTEND_PORT) || 5190

  return {
    plugins: [react()],
    // Single Source of Truth: baca root .env
    envDir: '../',
    server: {
      port: frontendPort,
      host: true,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  }
})
