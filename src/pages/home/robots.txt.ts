import { site } from '../../site.config';

export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${site.homeUrl}/sitemap.xml\n`);
