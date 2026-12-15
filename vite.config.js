import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base '/' works on Vercel, where /editorial is its own address.
// For a copy that must work from any folder, build with:  BASE=./ npm run build
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE ?? '/',
})
