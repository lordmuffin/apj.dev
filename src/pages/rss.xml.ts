import rss from '@astrojs/rss';
import { getPublishedPosts } from '../lib/posts';
import { site } from '../site.config';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: `${site.name} — Writing`,
    description: site.tagline,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.pubDate,
      description: p.data.description ?? '',
      link: `/writing/${p.slug}/`
    }))
  });
}
