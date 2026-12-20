import fs from "fs"
import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `vite preview` mirrors vercel.json: the client-only routes get the empty SPA shell (app.html),
// every other path without its own prerendered file gets 404.html with status 404.
const SPA_ROUTES = /^\/(book|booking-confirmed|explore|admin)(\/.*)?$/;
const spaShellFallback = {
  name: 'spa-shell-fallback',
  configurePreviewServer(server) {
    const dist = path.resolve(__dirname, 'dist');
    server.middlewares.use((req, res, next) => {
      const url = req.url.split(/[?#]/)[0];
      if (req.method === 'GET' && url !== '/' && !path.extname(url)
        && !fs.existsSync(path.join(dist, `${url}.html`)) && !fs.existsSync(path.join(dist, url, 'index.html'))) {
        if (SPA_ROUTES.test(url)) req.url = '/app.html';
        else {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(fs.readFileSync(path.join(dist, '404.html')));
          return;
        }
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
