import { ProjectsPage, projectsMetadata } from '@/src/components/pages/projects';

export const metadata = projectsMetadata('en');

export default function EnglishProjectsPage() {
  return <ProjectsPage locale="en" />;
}
