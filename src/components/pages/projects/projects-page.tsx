import type { Metadata } from 'next';
import { ProjectShowcase } from '@/src/components/shared/project-showcase';
import { getProjects } from '@/src/consts/projects';
import { dictionaries } from '@/src/i18n/dictionaries';
import { localizedAlternates, type Locale } from '@/src/i18n/locales';

export function projectsMetadata(locale: Locale): Metadata {
  const strings = dictionaries[locale].projects;

  return {
    title: strings.metaTitle,
    description: strings.metaDescription,
    alternates: localizedAlternates(locale, '/projects'),
  };
}

export function ProjectsPage({ locale }: { locale: Locale }) {
  return (
    <>
      <h1 className="sr-only">{dictionaries[locale].projects.heading}</h1>

      <ProjectShowcase
        projects={getProjects(locale)}
        locale={locale}
      />
    </>
  );
}
