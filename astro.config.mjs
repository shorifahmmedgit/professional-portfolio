import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://shorif-ahmmed.pages.dev',
  integrations: [sitemap()],
  output: 'static',
  trailingSlash: 'never',
  compressHTML: true,
  // The Content-Security-Policy in public/_headers allows only external scripts,
  // so small scripts must never be inlined into the page.
  vite: { build: { assetsInlineLimit: 0 } },
});
