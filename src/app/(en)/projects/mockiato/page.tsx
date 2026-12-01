import { MockiatoPage, mockiatoMetadata } from '@/src/components/pages/mockiato';

export const metadata = mockiatoMetadata('en');

export default function EnglishMockiatoPage() {
  return <MockiatoPage locale="en" />;
}
