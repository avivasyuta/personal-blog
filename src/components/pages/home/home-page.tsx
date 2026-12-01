import type { Metadata } from 'next';
import {
  GreetingSection,
  AboutSection,
  SkillsSection,
  ExperienceSection,
  ProjectsSection,
  ContactsSection,
} from '@/src/components/layout/sections';
import { localizedAlternates, type Locale } from '@/src/i18n/locales';

export function homeMetadata(locale: Locale): Metadata {
  return { alternates: localizedAlternates(locale, '/') };
}

// About and Skills sit on tinted bands, so the sections alternate and each reads as its own
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <main className="flex flex-col items-center justify-between">
      <GreetingSection locale={locale} />

      <ProjectsSection locale={locale} />

      <div className="section-band w-full">
        <AboutSection locale={locale} />
      </div>

      <ExperienceSection locale={locale} />

      <div className="section-band w-full">
        <SkillsSection locale={locale} />
      </div>

      <ContactsSection locale={locale} />
    </main>
  );
}
