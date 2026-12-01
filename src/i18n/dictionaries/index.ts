import type { Locale } from '@/src/i18n/locales';
import { en, type Dictionary } from './en';
import { ru } from './ru';

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = { en, ru };
