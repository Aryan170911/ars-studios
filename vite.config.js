import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

const page = (name) => fileURLToPath(new URL(`./${name}.html`, import.meta.url));

// ARS Studios — production site (Vite + React + Tailwind + GSAP + Lenis)
// Multi-page: one HTML entry per route, all sharing src/main.jsx (which
// branches on <body data-page>). Relative base keeps GH Pages subpaths working.
export default defineConfig({
  plugins: [react()],
  // Relative base so the build works on any host, including the
  // GitHub Pages project subpath (aryan170911.github.io/ars-studios/).
  base: './',
  build: {
    // Keep the bundle lean for Indian 4G connections (plan.md §6.4)
    target: 'es2019',
    cssMinify: true,
    rollupOptions: {
      input: {
        main: page('index'),
        services: page('services'),
        work: page('work'),
        pricing: page('pricing'),
        faq: page('faq'),
      },
      output: {
        manualChunks: {
          motion: ['gsap', 'lenis'],
        },
      },
    },
  },
});
