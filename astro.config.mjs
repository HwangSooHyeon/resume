import { defineConfig } from 'astro/config';

// Served from https://hwangsoohyeon.github.io/resume/ (GitHub Pages project site).
export default defineConfig({
  site: 'https://hwangsoohyeon.github.io',
  base: '/resume',
  trailingSlash: 'always',
});
