import { ProjectsPage, projectsMetadata } from '@/src/components/pages/projects';

export const metadata = projectsMetadata('ru');

export default function RussianProjectsPage() {
  return <ProjectsPage locale="ru" />;
}
