import type { PropsWithChildren } from 'react';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Header } from '@/src/components/layout/header';
import { Footer } from '@/src/components/layout/footer';
import { LanguageSwitcher } from '@/src/components/layout/language-switcher';
import { MobileNavigation } from '@/src/components/layout/navigation';
import { dictionaries } from '@/src/i18n/dictionaries';
import { openGraphLocales, type Locale } from '@/src/i18n/locales';
import { currentLocation, siteUrl } from '@/src/lib/constant';
import '@/src/app/globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin', 'cyrillic'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin', 'cyrillic'],
});

export function siteMetadata(locale: Locale): Metadata {
  const { site } = dictionaries[locale];
  const location = `${currentLocation[locale].city}, ${currentLocation[locale].country}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: site.title,
      template: site.titleTemplate,
    },
    description: site.description(location),
    // './' resolves to the current page path, so every page gets its own canonical URL
    alternates: {
      canonical: './',
    },
    manifest: '/manifest.webmanifest',
    openGraph: {
      title: site.title,
      description: site.shortDescription(location),
      type: 'website',
      locale: openGraphLocales[locale],
    },
    twitter: {
      card: 'summary_large_image',
      title: site.title,
      description: site.shortDescription(location),
    },
  };
}

// The page around every route. Each language has its own root layout that renders this,
// so `<html lang>` is right in the static HTML
export function SiteShell({ locale, children }: PropsWithChildren<{ locale: Locale }>) {
  return (
    <html lang={locale}>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-4BK8GC4X6K"
        strategy="afterInteractive"
      />

      <Script
        id="google-analytics"
        strategy="afterInteractive"
      >
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-4BK8GC4X6K');
        `}
      </Script>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-dot-pattern`}
      >
        <Header locale={locale} />

        {/* Phones have only the logo in the header, so the language switch sits in its top corner */}
        <LanguageSwitcher
          locale={locale}
          className="absolute top-4 right-4 z-40 md:hidden"
        />

        <main className="flex-1">{children}</main>

        <Footer locale={locale} />

        <MobileNavigation />

        <Analytics />

        <SpeedInsights />
      </body>
    </html>
  );
}
