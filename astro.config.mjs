import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
// GANTI domain final Anda di sini (wajib untuk canonical, OG, sitemap)
export default defineConfig({
  site: 'https://rumahdijualbandung.id',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  compressHTML: true,
});
