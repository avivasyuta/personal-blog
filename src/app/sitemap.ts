import type { MetadataRoute } from 'next';
import { defaultLocale, localizedPath, locales } from '@/src/i18n/locales';
import { siteUrl } from '@/src/lib/constant';
import { getPostsByFilter } from '@/src/lib/posts';

const absoluteUrl = (path: string) => `${siteUrl}${path === '/' ? '' : path}`;

// Every page in each language, with links to its versions in the others
function localizedEntries(path: string, lastModified?: Date): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(locales.map((locale) => [locale, absoluteUrl(localizedPath(locale, path))])),
    'x-default': absoluteUrl(localizedPath(defaultLocale, path)),
  };

  return locales.map((locale) => ({
    url: absoluteUrl(localizedPath(locale, path)),
    lastModified,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/projects', '/projects/meetbell', '/projects/meetbell/privacy', '/projects/mockiato', '/blog'];

  // Posts are written in English only; their Russian pages point search engines to the English ones
  const posts = getPostsByFilter({}).map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...pages.flatMap((page) => localizedEntries(page)), ...posts];
}
