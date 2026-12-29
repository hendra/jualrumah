import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
// Domain final (wajib untuk canonical, OG, sitemap)
export default defineConfig({
  site: 'https://jualrumahcimahibandung.nicholash3ndra.workers.dev',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
