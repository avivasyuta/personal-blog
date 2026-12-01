import type { Location } from '@/src/types';
import type { Localized } from '@/src/i18n/locales';

export const currentLocation: Localized<Location> = {
  en: { city: 'Belgrade', country: 'Serbia' },
  ru: { city: 'Белград', country: 'Сербия' },
};

export const siteUrl = 'https://ivasiuta.dev';
