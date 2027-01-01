import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './', // GitHub Pages serves the site from /gymkind/
  plugins: [react()],
})
