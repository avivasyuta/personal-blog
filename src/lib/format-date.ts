import { dateLocales, defaultLocale, type Locale } from '@/src/i18n/locales';

export function formatDate(dateString: string, locale: Locale = defaultLocale) {
  const date = new Date(dateString);
  // Russian adds "г." after the year; the short form reads cleaner without it
  return date.toLocaleDateString(dateLocales[locale], { month: 'short', year: 'numeric' }).replace(/\s?г\.$/, '');
}

// A post's publication date, like "Aug 30, 2023" or "30 авг. 2023 г."
export function formatPostDate(dateString: string, locale: Locale = defaultLocale) {
  return new Date(dateString).toLocaleDateString(dateLocales[locale], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
