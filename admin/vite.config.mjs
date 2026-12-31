import { defineConfig } from 'vite';

// Bundles the CMS into public/admin/cms so the admin page loads nothing from a CDN.
export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: false,
  build: {
    outDir: '../public/admin/cms',
    emptyOutDir: true,
    chunkSizeWarningLimit: 5000,
    rollupOptions: { input: 'admin/main.js', output: { entryFileNames: 'main.js' } },
  },
});
