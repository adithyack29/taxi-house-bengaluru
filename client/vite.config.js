import fs from "fs"
import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `vite preview` mirrors vercel.json: index.html is the prerendered home page, so any path without
// its own prerendered file (/book, /booking-confirmed, /admin …) gets the empty SPA shell, app.html.
const spaShellFallback = {
  name: 'spa-shell-fallback',
  configurePreviewServer(server) {
    const dist = path.resolve(__dirname, 'dist');
    server.middlewares.use((req, _res, next) => {
      const url = req.url.split(/[?#]/)[0];
      if (req.method === 'GET' && url !== '/' && !path.extname(url)
        && !fs.existsSync(path.join(dist, `${url}.html`)) && !fs.existsSync(path.join(dist, url, 'index.html'))) {
        req.url = '/app.html';
      }
      next();
    });
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), spaShellFallback],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    chunkSizeWarningLimit: 1000 // In KB
  }
})
