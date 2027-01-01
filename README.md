# apj.dev and blog.apj.dev

Personal site and résumé at `https://apj.dev`, blog at `https://blog.apj.dev`. One Astro static site, one build, published to GitHub Pages by every push to `main`.

## Stack

- **Astro 5** — static output, content collections for blog, MDX-ready
- **Inter + JetBrains Mono** via Google Fonts
- **nginx 1.27 alpine** — runtime container
- **Traefik** — TLS + routing on the homelab proxy network
- RSS feed at `/rss.xml`, sitemap at `/sitemap-index.xml`

## Edit content

| What | Where |
|---|---|
| Name, role, intro, stats, experience, skills, certs, socials | `src/site.config.ts` |
| Blog posts (served at `blog.apj.dev/<name>/`) | `src/content/blog/*.md` (frontmatter: `title`, `description`, `pubDate`, `tags`, `draft`) |
| Start here page | `src/pages/start.astro` |
| Home page | `src/pages/home/index.astro` |
| About page prose | `src/pages/home/about.astro` |
| Colors / type / layout | `src/styles/global.css` (CSS variables at the top) |

The whole site reads from `src/site.config.ts` — change a job title there and it updates the home page, about page, and OG tags at once.

A post is published only if `draft` is not `true` and its `pubDate` is not in the future at build time. A date without a time means midnight UTC. A future-dated post does not appear on its own: the site has to be rebuilt on or after that date.

## Local dev

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output to ./dist
npm run preview  # serve ./dist locally
```

## Deploy to homelab

Assumes a Traefik instance already running on an external Docker network called `proxy`, with a `letsencrypt` cert resolver. Adjust labels in `docker-compose.yml` if your reverse proxy is different (Caddy, Nginx Proxy Manager, etc.).

```bash
# on the homelab host
git clone <this-repo> andrewjackson-site
cd andrewjackson-site

# first deploy
docker compose up -d --build

# update after a content change
git pull
docker compose up -d --build
```

### Rebuild on push (optional)

A git hook or a tiny CI runner (Gitea Actions, Drone, GitHub Actions self-hosted runner) can wrap the two-line update above. Easiest first pass: a `cron` job on the host that pulls + rebuilds every 15 minutes.

### LXC instead of Docker?

Run the build in any LXC with Node 22 installed, then either:
- serve `./dist` from a system nginx (`/etc/nginx/sites-enabled/andrewjackson.conf` — copy the `nginx.conf` from this repo as a starting point), or
- run the same Dockerfile inside the LXC if you have Docker there.

## Contact form

The form on the home page posts to `contactForm` in `src/site.config.ts`, a small Cloudflare Worker that emails each message. The Worker is in the homelab-gitops repo (`opentofu-cloud/blog-contact`, `docs/blog-contact.md`). It sends people back to `apj.dev/contact/sent/`, so keep that page.

## Domain

| Address | Pages | Served by |
|---|---|---|
| `https://blog.apj.dev` | everything in `src/pages/` | GitHub Pages (the custom domain in the repo's Pages settings) |
| `https://apj.dev` | `src/pages/home/`, without the `/home` | a small Cloudflare Worker that shows `blog.apj.dev/home/` at `apj.dev` (homelab-gitops, `opentofu-cloud/blog-contact/worker/home.js`) |

Both addresses are set in `src/site.config.ts` (`homeUrl`, `blogUrl`); the blog's is also in `astro.config.mjs` (`site:`) and `public/robots.txt`. Link between pages with `homeUrl()` and `blogUrl()` from `src/lib/urls.ts`, so links work on both addresses and in `npm run dev`, where the home site is at `http://localhost:4321/home/`.

Old addresses (`/writing/...`, `/about/`, `/connect/`, `/contact/sent/` on the blog) send people on: `src/pages/[...old].astro`. Shared links point at them, so keep them. The feed stays at `/rss.xml`, and posts keep their old ids there so that feed readers don't show them as new.

The Traefik `Host(...)` rule in `docker-compose.yml` still names `andrewjackson.dev`, and the Docker deploy serves the blog with the home site under `/home/`; change both before using it.

## What's intentionally simple

- No JS framework on the page — Astro ships zero JS by default and that's kept. The contact form is plain HTML.
- No CMS. Posts are markdown files in git. Add MDX later if you want React/Vue islands.
- Analytics is Cloudflare Web Analytics: one small script, no cookies. It loads only when `analyticsToken` in `src/site.config.ts` is set.
