import { site } from '../../site.config';

// apj.dev's own sitemap. The blog's comes from @astrojs/sitemap.
const pages = ['/', '/about/', '/connect/'];

export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages
      .map((p) => `<url><loc>${site.homeUrl}${p}</loc></url>`)
      .join('')}</urlset>\n`,
    { headers: { 'content-type': 'application/xml' } }
  );
