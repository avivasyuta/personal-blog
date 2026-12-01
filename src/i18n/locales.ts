export const locales = ['en', 'ru'] as const;

export type Locale = (typeof locales)[number];

// A value written once per language, for data that keeps everything else in common
export type Localized<T> = Record<Locale, T>;

export const defaultLocale: Locale = 'en';

export const languageNames: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский',
};

export const openGraphLocales: Record<Locale, string> = {
  en: 'en_US',
  ru: 'ru_RU',
};

// The locale dates are written in, so a Russian page says "янв. 2024" and an English one "Jan 2024"
export const dateLocales: Record<Locale, string> = {
  en: 'en-US',
  ru: 'ru-RU',
};

// English lives at the root and every other language under its own prefix,
// so links already shared to the English pages keep working
export function localizedPath(locale: Locale, path: string) {
  if (locale === defaultLocale) {
    return path;
  }

  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

export function localeFromPathname(pathname: string): Locale {
  return locales.find((locale) => locale !== defaultLocale && pathname.split('/')[1] === locale) ?? defaultLocale;
}

// The same page without the language prefix, used to open it in another language
export function unlocalizedPath(pathname: string) {
  const locale = localeFromPathname(pathname);
  if (locale === defaultLocale) {
    return pathname;
  }

  return pathname.slice(locale.length + 1) || '/';
}

// The canonical URL of a page and its versions in the other languages, for search engines
export function localizedAlternates(locale: Locale, path: string) {
  return {
    canonical: localizedPath(locale, path),
    languages: {
      ...Object.fromEntries(locales.map((option) => [option, localizedPath(option, path)])),
      'x-default': localizedPath(defaultLocale, path),
    },
  };
}
