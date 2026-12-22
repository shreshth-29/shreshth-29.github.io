import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// format 'file' emits writing.html etc. so relative links work on any static host and in previews.
export default defineConfig({
  site: 'https://shreshth-29.github.io',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [sitemap()],
});
