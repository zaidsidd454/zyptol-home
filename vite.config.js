import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Multi-page site served from the domain root (Vercel). Absolute asset paths keep images and
// scripts loading correctly on every route and after a browser refresh.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
