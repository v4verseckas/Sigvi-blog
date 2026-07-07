export const LOCALES = ['lt', 'pl', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'lt';

// x-default for hreflang: EN is the fallback for anyone outside LT/PL.
export const X_DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = {
  lt: 'Lietuvių',
  pl: 'Polski',
  en: 'English',
};

export const HTML_LANG: Record<Locale, string> = {
  lt: 'lt',
  pl: 'pl',
  en: 'en',
};

export const UI: Record<Locale, Record<string, string>> = {
  lt: {
    blogTitle: 'Sigvi tinklaraštis',
    blogDescription:
      'Patarimai apie automobilių nuomą ir dalijimąsi, naujienos ir įžvalgos iš Sigvi komandos.',
    allPosts: 'Visi įrašai',
    readMore: 'Skaityti',
    publishedOn: 'Paskelbta',
    updatedOn: 'Atnaujinta',
    backToBlog: 'Atgal į tinklaraštį',
    alsoAvailable: 'Šis įrašas taip pat prieinamas:',
    minuteRead: 'min. skaitymo',
    rss: 'RSS srautas',
  },
  pl: {
    blogTitle: 'Blog Sigvi',
    blogDescription:
      'Porady dotyczące wynajmu i współdzielenia samochodów, aktualności i analizy od zespołu Sigvi.',
    allPosts: 'Wszystkie wpisy',
    readMore: 'Czytaj',
    publishedOn: 'Opublikowano',
    updatedOn: 'Zaktualizowano',
    backToBlog: 'Powrót do bloga',
    alsoAvailable: 'Ten wpis jest dostępny również w:',
    minuteRead: 'min czytania',
    rss: 'Kanał RSS',
  },
  en: {
    blogTitle: 'Sigvi Blog',
    blogDescription:
      'Car rental and carsharing insights, company news, and market analysis from the Sigvi team.',
    allPosts: 'All posts',
    readMore: 'Read',
    publishedOn: 'Published',
    updatedOn: 'Updated',
    backToBlog: 'Back to blog',
    alsoAvailable: 'Also available in:',
    minuteRead: 'min read',
    rss: 'RSS feed',
  },
};

const DATE_LOCALE: Record<Locale, string> = {
  lt: 'lt-LT',
  pl: 'pl-PL',
  en: 'en-GB',
};

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(DATE_LOCALE[locale], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
