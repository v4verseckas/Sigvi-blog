/**
 * Cloudflare Worker: reverse-proxies sigvi.com/blog/* to the statically
 * hosted Astro blog (Vercel/Netlify/Cloudflare Pages).
 *
 * Setup:
 * 1. Deploy the Astro app; note its origin, e.g. sigvi-blog.vercel.app
 * 2. Set BLOG_ORIGIN below (or as a Worker environment variable).
 * 3. In the Cloudflare dashboard for sigvi.com:
 *    Workers Routes → Add route:  sigvi.com/blog*  →  this worker
 *
 * The Astro app is built with base: '/blog', so paths map 1:1 — the worker
 * only swaps the hostname. It never touches any other sigvi.com traffic,
 * so the Django app is unaffected.
 */

const BLOG_ORIGIN = 'https://sigvi-blog.vercel.app'; // ← change after deploy

export default {
  async fetch(request) {
    const url = new URL(request.url);

    // Belt-and-braces: only handle /blog paths even if the route is broader.
    if (!url.pathname.startsWith('/blog')) {
      return fetch(request);
    }

    // Normalize /blog → /blog/ with a real 301 (better than meta refresh).
    if (url.pathname === '/blog') {
      return Response.redirect(`${url.origin}/blog/`, 301);
    }

    // /blog/ root → default locale, as a proper 301 at the edge.
    if (url.pathname === '/blog/') {
      return Response.redirect(`${url.origin}/blog/lt/`, 301);
    }

    const origin = new URL(BLOG_ORIGIN);
    const upstream = new URL(url.pathname + url.search, origin);

    const response = await fetch(upstream.toString(), {
      method: request.method,
      headers: {
        // Forward minimal headers; the upstream is a public static site.
        accept: request.headers.get('accept') ?? '*/*',
        'accept-language': request.headers.get('accept-language') ?? '',
        'user-agent': request.headers.get('user-agent') ?? '',
      },
      cf: {
        // Cache static blog pages at Cloudflare's edge.
        cacheTtl: 300,
        cacheEverything: true,
      },
    });

    // If the upstream redirects (e.g. its own trailing-slash handling),
    // rewrite the Location header back to sigvi.com.
    const location = response.headers.get('location');
    if (location) {
      const rewritten = location.replace(origin.origin, url.origin);
      const headers = new Headers(response.headers);
      headers.set('location', rewritten);
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }

    return response;
  },
};
