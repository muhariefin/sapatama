import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative base ensures seamless hosting on GitHub Pages subpaths
  // (https://<username>.github.io/<repo>/) as well as root domains.
  base: './',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
});
