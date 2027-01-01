import { site } from '../site.config';

// Two addresses, one build. The blog is the root of the build and is served as it is
// at blog.apj.dev. The home site is the build's /home/ folder, and a small Cloudflare
// Worker serves that folder at apj.dev. In `npm run dev` both stay on this machine.
export const homeUrl = (path = '/') => (import.meta.env.DEV ? `/home${path}` : `${site.homeUrl}${path}`);
export const blogUrl = (path = '/') => (import.meta.env.DEV ? path : `${site.blogUrl}${path}`);

// The public address of a page, from its path in the build.
export function canonical(pathname: string) {
  const home = pathname.match(/^\/home(\/.*)?$/);
  return home ? `${site.homeUrl}${home[1] ?? '/'}` : `${site.blogUrl}${pathname}`;
}
