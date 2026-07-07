import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { LOCALES, UI, type Locale } from '../../lib/i18n';
import { getPostsByLocale, postUrl } from '../../lib/posts';

export function getStaticPaths() {
  return LOCALES.map((locale) => ({ params: { locale } }));
}

export const GET: APIRoute = async ({ params, site }) => {
  const locale = params.locale as Locale;
  const posts = await getPostsByLocale(locale);
  const t = UI[locale];

  return rss({
    title: t.blogTitle,
    description: t.blogDescription,
    site: site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postUrl(post),
    })),
    customData: `<language>${locale}</language>`,
  });
};
