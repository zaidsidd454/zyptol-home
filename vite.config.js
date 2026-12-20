import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Root-absolute base so client-side routes (/about, /products, …) resolve
// scripts, styles, and public assets from the domain root on Vercel.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
