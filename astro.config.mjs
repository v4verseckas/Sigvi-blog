import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// site + base are set so that ALL generated URLs (canonical, hreflang,
// sitemap, RSS) point at https://sigvi.com/blog/... even though the app
// itself is deployed on Vercel/Netlify and reverse-proxied via Cloudflare.
export default defineConfig({
  site: 'https://sigvi.com',
  base: '/blog',
  // Emit files into dist/blog so the static host serves them at /blog/*,
  // matching the proxy path 1:1 (deploy `dist` as the output directory).
  outDir: './dist/blog',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // hreflang alternates are emitted per-page in <head>; the sitemap
      // just needs every localized URL present, which it gets by default.
    }),
  ],
});
