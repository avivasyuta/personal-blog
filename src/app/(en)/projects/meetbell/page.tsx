import { MeetbellPage, meetbellMetadata } from '@/src/components/pages/meetbell';

export const metadata = meetbellMetadata('en');

export default function EnglishMeetbellPage() {
  return <MeetbellPage locale="en" />;
}
