import { MockiatoPage, mockiatoMetadata } from '@/src/components/pages/mockiato';

export const metadata = mockiatoMetadata('ru');

export default function RussianMockiatoPage() {
  return <MockiatoPage locale="ru" />;
}
