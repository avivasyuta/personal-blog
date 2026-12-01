import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';
import { dictionaries } from '@/src/i18n/dictionaries';
import { localizedAlternates, localizedPath, type Locale } from '@/src/i18n/locales';
import { PrivacyBodyEn } from './privacy-body-en';
import { PrivacyBodyRu } from './privacy-body-ru';

const bodies: Record<Locale, () => React.JSX.Element> = {
  en: PrivacyBodyEn,
  ru: PrivacyBodyRu,
};

export function meetbellPrivacyMetadata(locale: Locale): Metadata {
  const strings = dictionaries[locale].meetbellPrivacy;

  return {
    title: strings.title,
    description: strings.metaDescription,
    alternates: localizedAlternates(locale, '/projects/meetbell/privacy'),
  };
}

export function MeetbellPrivacyPage({ locale }: { locale: Locale }) {
  const strings = dictionaries[locale].meetbellPrivacy;
  const Body = bodies[locale];

  return (
    <div
      className="relative isolate mx-auto flex flex-col gap-10 w-full max-w-3xl px-4 md:px-8 py-8 md:py-24"
      style={{ '--accent': '#1fc27a' } as CSSProperties}
    >
      <div
        aria-hidden
        className="page-light"
        style={{ left: '50%', right: 'auto', width: 'min(80rem, 100vw)', transform: 'translateX(-50%)' }}
      />

      <Link
        href={localizedPath(locale, '/projects/meetbell')}
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-foreground transition-colors w-fit"
      >
        <FiArrowLeft size={14} />
        {strings.back}
      </Link>

      <div className="flex flex-col gap-3">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{strings.title}</h1>

        <p className="text-sm text-text-tertiary">{strings.effectiveDate}</p>
      </div>

      <div className="prose prose-invert max-w-none prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:text-primary-hover">
        <Body />
      </div>
    </div>
  );
}
