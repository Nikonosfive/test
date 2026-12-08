import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 公開URL: https://site.tadr-tech.info/test/
const site = 'https://site.tadr-tech.info';
const base = '/test';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  integrations: [sitemap()],
});
