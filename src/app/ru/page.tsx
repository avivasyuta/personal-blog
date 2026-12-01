import { HomePage, homeMetadata } from '@/src/components/pages/home';

export const metadata = homeMetadata('ru');

export default function RussianHomePage() {
  return <HomePage locale="ru" />;
}
