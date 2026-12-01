import Image from 'next/image';
import { dictionaries } from '@/src/i18n/dictionaries';
import type { Locale } from '@/src/i18n/locales';
import { SectionHeading } from './section-heading';

const stats = [
  {
    value: '10+',
    key: 'experience',
  },
  {
    value: '11+',
    key: 'technologies',
  },
  {
    value: '∞',
    key: 'coffee',
  },
] as const;

export function AboutSection({ locale }: { locale: Locale }) {
  const strings = dictionaries[locale].home.about;

  return (
    <section
      id="about"
      className="w-full py-14 md:py-28"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 md:gap-12 md:px-8">
        <div className="flex w-full flex-col justify-between gap-12 md:flex-row">
          <div className="flex justify-center md:order-first md:justify-end">
            <div className="relative aspect-[4/5] w-full md:aspect-auto md:h-auto md:min-h-115 md:w-95 lg:w-110">
              <Image
                src="/photos/avatar.jpg"
                alt={strings.photoAlt}
                fill
                className="rounded-3xl object-cover -scale-x-100"
              />
            </div>
          </div>

          <div className="flex max-w-xl flex-col justify-center gap-6">
            <SectionHeading
              label={strings.label}
              title={strings.title}
            />

            <div className="flex flex-col gap-4 text-text-secondary text-base leading-relaxed">
              {strings.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {stats.map((stat) => (
                <div
                  key={stat.key}
                  className="flex flex-col gap-1"
                >
                  <dt className="order-last text-sm text-text-secondary">{strings.stats[stat.key]}</dt>
                  <dd className="text-gradient-accent text-4xl font-bold tracking-tight md:text-5xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
