import type { CSSProperties, ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FaApple } from 'react-icons/fa';
import { FiBarChart2, FiLock, FiServer, FiUserX } from 'react-icons/fi';
import {
  MeetbellCalendars,
  MeetbellDemo,
  MeetbellJoin,
  MeetbellMenuBarSettings,
  MeetbellNotificationSettings,
} from '@/src/components/shared/meetbell-preview';
import { supportEmail } from '@/src/consts/contacts';
import { EmailButton } from '@/src/components/shared/email-button';
import { getProject } from '@/src/consts/projects';
import { ProjectFooterMark, ProjectHero } from '@/src/components/shared/project-hero';
import { dictionaries } from '@/src/i18n/dictionaries';
import { localizedAlternates, localizedPath, type Locale } from '@/src/i18n/locales';

export function meetbellMetadata(locale: Locale): Metadata {
  return {
    title: 'Meetbell',
    description: dictionaries[locale].meetbell.metaDescription,
    alternates: localizedAlternates(locale, '/projects/meetbell'),
  };
}

const accent = '#1fc27a';

const appStoreUrl = 'https://apps.apple.com/app/apple-store/id6828103784?pt=129636210&ct=Landing&mt=8';

const privacyPoints = [
  { key: 'accounts', icon: <FiUserX size={14} /> },
  { key: 'analytics', icon: <FiBarChart2 size={14} /> },
  { key: 'servers', icon: <FiServer size={14} /> },
] as const;

const callServices = ['Zoom', 'Google Meet', 'Microsoft Teams'];

// The previews on the feature cards, in the same order as their texts in the dictionary
const featureFragments: ReactNode[] = [
  <MeetbellJoin key="join" />,
  <MeetbellCalendars key="calendars" />,
  <MeetbellMenuBarSettings key="menu-bar" />,
  <MeetbellNotificationSettings key="notifications" />,
];

export function MeetbellPage({ locale }: { locale: Locale }) {
  const strings = dictionaries[locale].meetbell;
  const features = strings.features.map((feature, index) => ({
    title: feature.title,
    description: feature.description(callServices.join(', ')),
    fragment: featureFragments[index],
  }));

  return (
    <>
      <ProjectHero
        name="Meetbell"
        platform={strings.platform}
        accent={accent}
        logoPath="/meetbell/meetbell.png"
        logoAlt={strings.logoAlt}
        tagline={strings.tagline}
        description={strings.description}
        facts={strings.facts}
        preview={getProject('Meetbell', locale).preview}
        actions={
          <a
            href={appStoreUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-black py-1.5 pr-5 pl-3.5 text-white transition-all duration-300 hover:border-white/60 hover:bg-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <FaApple size={30} />

            <span className="flex flex-col items-start text-left leading-none">
              <span className="text-[11px] font-medium">{strings.downloadOnThe}</span>
              <span className="text-[22px] font-semibold tracking-tight">Mac App Store</span>
            </span>
          </a>
        }
      />

      <div
        className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-4 pt-8 pb-16 md:gap-32 md:px-8 md:pb-24"
        style={{ '--accent': accent } as CSSProperties}
      >
        <section className="flex flex-col gap-4">
          <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight">{strings.tryIt}</h2>

          <p className="mx-auto max-w-xl text-center text-pretty text-text-secondary leading-relaxed">
            {strings.tryItDescription}
          </p>

          <div className="mt-10 md:mt-14">
            <MeetbellDemo />
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{strings.setUp}</h2>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="accent-surface flex flex-col gap-8 overflow-hidden rounded-3xl p-6 md:p-8"
              >
                <div
                  aria-hidden
                  className="flex items-center justify-center md:min-h-68"
                >
                  {feature.fragment}
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-lg md:text-xl font-semibold text-foreground">{feature.title}</h3>

                  <p className="text-text-secondary leading-relaxed">{feature.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{strings.howItWorks}</h2>

          <ol className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {strings.steps.map((step, index) => (
              <li
                key={step.title}
                className="relative flex flex-col gap-3 border-t border-white/10 pt-8"
              >
                <span
                  className="absolute -top-4 left-0 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold text-black"
                  style={{ backgroundColor: accent }}
                >
                  {index + 1}
                </span>

                <h3 className="font-semibold text-foreground">{step.title}</h3>

                <p className="text-sm text-text-secondary leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-3xl border border-[color-mix(in_srgb,var(--accent)_18%,transparent)] bg-[radial-gradient(70%_60%_at_50%_0%,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_70%)] px-6 py-14 text-center md:py-20">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--accent)_15%,transparent)] text-(--accent) ring-1 ring-[color-mix(in_srgb,var(--accent)_35%,transparent)]">
            <FiLock size={28} />
          </span>

          <div className="flex flex-col items-center gap-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{strings.privacyTitle}</h2>

            <p className="max-w-xl text-lg text-text-secondary leading-relaxed">{strings.privacyDescription}</p>
          </div>

          <ul className="flex flex-wrap justify-center gap-2">
            {privacyPoints.map(({ key, icon }) => (
              <li
                key={key}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-foreground"
              >
                <span className="text-(--accent)">{icon}</span>
                {strings.privacyPoints[key]}
              </li>
            ))}
          </ul>

          <Link
            href={localizedPath(locale, '/projects/meetbell/privacy')}
            className="w-fit text-sm font-medium underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
          >
            {strings.readPrivacy}
          </Link>
        </section>

        <section className="accent-surface relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div className="flex flex-col gap-2">
              <h2 className="text-xl md:text-2xl font-bold tracking-tight">{strings.feedbackTitle}</h2>

              <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-xl">
                {strings.feedbackDescription}
              </p>
            </div>

            <EmailButton
              email={supportEmail}
              subject="Meetbell"
            />
          </div>
        </section>

        <ProjectFooterMark name="Meetbell" />
      </div>
    </>
  );
}
