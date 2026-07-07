import { getCollection, type CollectionEntry } from 'astro:content';
import { LOCALES, type Locale } from './i18n';

export type Post = CollectionEntry<'blog'>;

// Entry ids look like "lt/kaip-issinuomoti-automobili" — folder is the locale.
export function postLocale(post: Post): Locale {
  const seg = post.id.split('/')[0] as Locale;
  if (!LOCALES.includes(seg)) {
    throw new Error(
      `Post "${post.id}" is not inside a locale folder (expected lt/, pl/ or en/).`
    );
  }
  return seg;
}

export function postSlug(post: Post): string {
  return post.id.split('/').slice(1).join('/');
}

export function postUrl(post: Post): string {
  // import.meta.env.BASE_URL is "/blog/" per astro.config
  return `${import.meta.env.BASE_URL}${postLocale(post)}/${postSlug(post)}/`;
}

export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPostsByLocale(locale: Locale): Promise<Post[]> {
  const posts = await getPublishedPosts();
  return posts.filter((p) => postLocale(p) === locale);
}

// All language versions of one post (including the post itself), for hreflang
// and the "also available in" switcher. Ordered lt, pl, en for stable output.
export async function getTranslations(post: Post): Promise<Post[]> {
  const posts = await getPublishedPosts();
  const siblings = posts.filter(
    (p) => p.data.translationKey === post.data.translationKey
  );
  return siblings.sort(
    (a, b) => LOCALES.indexOf(postLocale(a)) - LOCALES.indexOf(postLocale(b))
  );
}

export function readingTimeMinutes(body: string | undefined): number {
  if (!body) return 1;
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
