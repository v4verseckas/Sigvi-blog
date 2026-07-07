# Sigvi Blog

Static, three-locale (LT / PL / EN) blog built with Astro, designed to live at
**sigvi.com/blog** via a Cloudflare Worker reverse proxy — zero changes to the
Django app.

## Architecture

```
Reader → sigvi.com/blog/*  → Cloudflare Worker (workers/blog-proxy.js)
                             → sigvi-blog.vercel.app/blog/*  (this app)

sigvi.com/* (everything else) → Django, untouched
```

- URLs: `/blog/lt/...`, `/blog/pl/...`, `/blog/en/...`
- Posts are markdown files in `src/content/blog/{lt|pl|en}/`
- Translated versions of a post share a `translationKey` — hreflang tags,
  canonical URLs, JSON-LD, sitemap, and per-locale RSS are generated
  automatically
- Posts do **not** need to exist in all languages (LT-only SEO posts and
  EN-only PR posts are expected)

## Deploy (once, ~30 min)

1. **Push this repo to GitHub** and import it into Vercel (or Netlify).
   - Build command: `npm run build`
   - Output directory: `dist`
   - Note the deployment URL, e.g. `https://sigvi-blog.vercel.app`
2. **Create the Cloudflare Worker.**
   - Cloudflare dashboard → Workers & Pages → Create Worker
   - Paste `workers/blog-proxy.js`, set `BLOG_ORIGIN` to your Vercel URL
   - Deploy
3. **Route it.** On the sigvi.com zone: Workers Routes → Add route
   `sigvi.com/blog*` → your worker.
4. **Verify:** `https://sigvi.com/blog/` should 301 to `/blog/lt/`,
   and `/blog/lt/`, `/blog/pl/`, `/blog/en/` should render.

## SEO launch checklist

- [ ] Add `Sitemap: https://sigvi.com/blog/sitemap-index.xml` to the
      **root** `sigvi.com/robots.txt` (served by Django/Cloudflare) and make
      sure it doesn't `Disallow: /blog`
- [ ] Submit the sitemap in Google Search Console (sigvi.com property)
- [ ] Link to the blog from the main site footer/nav (internal links are
      what pass authority — the proxy alone isn't enough)
- [ ] Delete the three demo posts before real launch, or set `draft: true`
- [ ] Vercel origin stays crawlable but every page canonicals to sigvi.com,
      so duplicate-content risk is handled

## Publishing a post

Create a markdown file in the right locale folder:

```markdown
---
title: "Post title"
description: "Meta description, max 200 chars — write it for the SERP."
pubDate: 2026-07-10
translationKey: unique-key-shared-across-languages
tags: ["Guide"]
cover: /images/covers/my-post.jpg   # optional, put file in public/images/
coverAlt: "Description of the image"
draft: false
---

Body in markdown...
```

Rules:

- Filename = URL slug. Slugs **should differ per language**
  (`kaip-issinuomoti-automobili.md` vs `jak-wynajac-samochod.md`) — keyword
  in the slug matters for LT/PL SEO.
- `translationKey` must be identical across language versions of the same
  post, and unique otherwise.
- Commit + push → Vercel rebuilds and deploys automatically (~1 min).

## Local development

```bash
npm install
npm run dev      # http://localhost:4321/blog/
npm run build    # output in dist/blog/
```

## Later (optional)

- **CMS**: when non-technical teammates need to publish, plug Storyblok or
  DatoCMS in as a content source — the schema (title, description, locale,
  translationKey, body) maps directly. Nothing in the URL structure changes.
- **Main-site integration**: when the React rebuild ships, either keep the
  proxy or fold these routes in; URLs stay identical either way, so no
  redirects or SEO loss.
