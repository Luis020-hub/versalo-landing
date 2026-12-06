import { defineConfig } from 'astro/config';

// Troque pela URL final do seu deploy (ex.: https://versalo-luis.netlify.app)
export default defineConfig({
  site: process.env.SITE_URL || 'https://versalo-landing.netlify.app',
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
