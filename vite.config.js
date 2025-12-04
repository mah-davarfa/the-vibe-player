
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/the-vibe-player/',   // <-- repo name here
  // Optional: send build to docs/ so you can use Pages “Deploy from branch”
  build: { outDir: 'docs' }
})