import { getCollection } from 'astro:content';

// The posts to publish, newest first: not a draft, and pubDate not in the
// future at build time. Every page and feed that lists or builds posts uses this.
export async function getPublishedPosts() {
  const now = Date.now();
  const posts = await getCollection(
    'blog',
    ({ data }) => !data.draft && data.pubDate.valueOf() <= now
  );
  // Same day: by name, so the order doesn't change from one build to the next.
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || (a.slug < b.slug ? -1 : 1)
  );
}
