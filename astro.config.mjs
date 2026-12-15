import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dtb-tech-blog.pages.dev',
  integrations: [sitemap()]
});
