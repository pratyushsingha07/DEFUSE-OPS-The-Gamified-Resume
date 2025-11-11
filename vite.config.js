import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/DEFUSE-OPS-The-Gamified-Resume/', // 👈 must match your repo name
})
