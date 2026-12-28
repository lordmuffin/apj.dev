import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://blog.apj.dev',
  redirects: {
    '/blog': '/writing/'
  },
  integrations: [sitemap({ filter: (page) => !page.includes('/contact/sent') })],
  build: {
    format: 'directory'
  }
});
