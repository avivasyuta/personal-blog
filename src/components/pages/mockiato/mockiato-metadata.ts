import type { Metadata } from 'next';
import { dictionaries } from '@/src/i18n/dictionaries';
import { localizedAlternates, type Locale } from '@/src/i18n/locales';

// Apart from the page itself, which is a client component and can't export metadata
export function mockiatoMetadata(locale: Locale): Metadata {
  return {
    title: 'Mockiato',
    description: dictionaries[locale].mockiato.metaDescription,
    alternates: localizedAlternates(locale, '/projects/mockiato'),
  };
}
