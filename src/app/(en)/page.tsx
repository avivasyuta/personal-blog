import { HomePage, homeMetadata } from '@/src/components/pages/home';

export const metadata = homeMetadata('en');

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
