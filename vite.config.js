import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Keep the independent static page in the repository root intact.
  root: 'src',
  publicDir: '../public',
  base: './',
  plugins: [react()],
  build: {
    outDir: '../build',
    emptyOutDir: true,
  },
});
