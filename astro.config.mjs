import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Left out of the blog's sitemap: the home site (/home/, it has its own) and old
// addresses that only send people on (src/pages/[...old].astro).
const notBlog = /^\/(home|writing|blog|about|connect|contact)(\/|$)/;

export default defineConfig({
  site: 'https://blog.apj.dev',
  integrations: [sitemap({ filter: (page) => !notBlog.test(new URL(page).pathname) })],
  build: {
    format: 'directory'
  }
});
