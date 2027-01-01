import rss from '@astrojs/rss';
import { getPublishedPosts } from '../lib/posts';
import { site } from '../site.config';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: `${site.name} — Blog`,
    description: site.tagline,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.pubDate,
      description: p.data.description ?? '',
      link: `/${p.slug}/`,
      // The id feed readers know a post by. Keep the old form, or every post shows up
      // as new again. The address still works: src/pages/[...old].astro.
      customData: `<guid isPermaLink="false">${site.blogUrl}/writing/${p.slug}/</guid>`
    }))
  });
}
