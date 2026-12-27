import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Browsers block module scripts in pages opened from a folder.
// A plain, deferred script lets the built index.html open with a double-click.
const openFromFolder = {
  name: 'open-from-folder',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: (html) =>
      html.replace('type="module" crossorigin', 'defer').replaceAll(' crossorigin', ''),
  },
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), openFromFolder],
  test: { environment: 'happy-dom' },
  build: { rollupOptions: { output: { format: 'iife' } } },
})
