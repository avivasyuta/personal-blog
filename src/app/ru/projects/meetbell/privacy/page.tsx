import { MeetbellPrivacyPage, meetbellPrivacyMetadata } from '@/src/components/pages/meetbell-privacy';

export const metadata = meetbellPrivacyMetadata('ru');

export default function RussianMeetbellPrivacyPage() {
  return <MeetbellPrivacyPage locale="ru" />;
}
