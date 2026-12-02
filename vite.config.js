import { defineConfig } from 'vite';

// base relativa: funciona en local, en GitHub Pages (cualquier nombre de repositorio)
// y abriendo la carpeta dist/ desde un servidor estático.
export default defineConfig({
  base: './',
  build: { outDir: 'dist', assetsInlineLimit: 0 },
  server: { open: true },
});
