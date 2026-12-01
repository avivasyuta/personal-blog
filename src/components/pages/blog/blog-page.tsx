import { type CSSProperties, Suspense } from 'react';
import type { Metadata } from 'next';
import { Posts } from './posts';
import { dictionaries } from '@/src/i18n/dictionaries';
import { localizedAlternates, type Locale } from '@/src/i18n/locales';
import { PageBanner } from '@/src/components/shared/page-banner';

export function blogMetadata(locale: Locale): Metadata {
  const strings = dictionaries[locale].blog;

  return {
    title: strings.metaTitle,
    description: strings.metaDescription,
    alternates: localizedAlternates(locale, '/blog'),
  };
}

export function BlogPage({ locale }: { locale: Locale }) {
  const strings = dictionaries[locale].blog;

  return (
    <>
      <PageBanner accent="#f97316">
        <div className="flex max-w-5xl flex-col gap-5">
          <span
            className="showcase-reveal w-fit rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium tracking-[0.14em] text-white/80 uppercase"
            style={{ '--i': 0 } as CSSProperties}
          >
            {strings.badge}
          </span>

          <h1
            className="showcase-reveal text-5xl font-bold tracking-tight text-white text-balance md:text-7xl"
            style={{ '--i': 1 } as CSSProperties}
          >
            {strings.title}
          </h1>

          <p
            className="showcase-reveal max-w-xl text-lg leading-relaxed text-white/75 md:text-xl"
            style={{ '--i': 2 } as CSSProperties}
          >
            {strings.intro}
          </p>
        </div>
      </PageBanner>

      <div className="mx-auto w-full max-w-7xl px-4 pb-24 md:px-8 md:pb-32">
        <Suspense>
          <Posts locale={locale} />
        </Suspense>
      </div>
    </>
  );
}
