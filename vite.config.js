import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured for GitHub Pages deployment.
// Using './' makes built asset paths relative so the site works on any repository subpath.
// If deploying to a known repo URL with client-side routing, change this to '/<repo-name>/'.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
