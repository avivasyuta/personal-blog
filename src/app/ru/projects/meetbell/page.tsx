import { MeetbellPage, meetbellMetadata } from '@/src/components/pages/meetbell';

export const metadata = meetbellMetadata('ru');

export default function RussianMeetbellPage() {
  return <MeetbellPage locale="ru" />;
}
