
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 公開先
const site = 'https://site.tadr-tech.info';
const base = '/test';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [sitemap()],
});
