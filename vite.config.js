import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/redhat-cheatsheet-react/',
  plugins: [react()],
})
