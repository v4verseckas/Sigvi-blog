import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Posts live in src/content/blog/{lt|pl|en}/slug.md
// The folder IS the locale. `translationKey` ties translated versions of the
// same post together for hreflang — posts do NOT need to exist in all three
// languages. A PL-only SEO post or an EN-only PR post is fine.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200), // doubles as meta description
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Same string across LT/PL/EN versions of one post, e.g. "car-rental-pricing-2026"
    translationKey: z.string(),
    cover: z.string().optional(), // path under /public, e.g. /images/covers/foo.jpg
    coverAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    author: z.string().default('Sigvi'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
