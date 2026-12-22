import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://jualrumahcimahi.nicholash3ndra.workers.dev',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  compressHTML: true,
});
