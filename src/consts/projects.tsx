import Image from 'next/image';
import { Project } from '@/src/types';
import { type Locale, type Localized } from '@/src/i18n/locales';
import { PhoneScreenshot } from '@/src/components/shared/phone-screenshot';

type ProjectText = Pick<Project, 'description' | 'tagline' | 'platform'>;

// Alt texts of the screenshots in the previews
const altTexts: Localized<Record<string, string>> = {
  en: {
    booplyMedications: 'Booply medications for today',
    booplyMeals: 'Booply meals for today',
    booplyHome: 'Booply Home screen',
    mockiatoMocks: 'Mockiato mocks list',
    meetbellReminder: 'Meetbell full-screen reminder with a countdown to the meeting and a button to join the call',
  },
  ru: {
    booplyMedications: 'Лекарства на сегодня в Booply',
    booplyMeals: 'Кормления на сегодня в Booply',
    booplyHome: 'Главный экран Booply',
    mockiatoMocks: 'Список моков в Mockiato',
    meetbellReminder:
      'Полноэкранное напоминание Meetbell с обратным отсчетом до встречи и кнопкой подключения к звонку',
  },
};

const texts: Localized<Record<string, ProjectText>> = {
  en: {
    Booply: {
      description:
        'A free iOS app for a dog’s or cat’s health and daily care: medications on a schedule, meals, vet visits with lab results and documents, and vaccinations with due dates.',
      tagline: 'Medications, meals and vet visits of your dog or cat in one app.',
      platform: 'iOS app',
    },
    Mockiato: {
      description:
        'An open source Chrome extension for intercepting requests, creating real-time mocks, and auto-inserting headers for web development and API testing.',
      tagline: 'Intercept requests, mock responses and add headers right in Chrome.',
      platform: 'Chrome extension',
    },
    Meetbell: {
      description:
        'A macOS menu bar app that keeps your upcoming meetings in sight and shows a full-screen reminder when it is time to join, so you never miss a call again.',
      tagline: 'Full-screen meeting reminders from your Mac menu bar.',
      platform: 'macOS app',
    },
  },
  ru: {
    Booply: {
      description:
        'Бесплатное iOS-приложение для здоровья и ежедневного ухода за собакой или кошкой: лекарства по расписанию, кормления, визиты к ветеринару с анализами и документами и прививки со сроками.',
      tagline: 'Лекарства, кормления и визиты к ветеринару вашей собаки или кошки в одном приложении.',
      platform: 'Приложение для iOS',
    },
    Mockiato: {
      description:
        'Расширение Chrome с открытым кодом, которое перехватывает запросы, подменяет ответы в реальном времени и автоматически добавляет заголовки для веб-разработки и тестирования API.',
      tagline: 'Перехватывайте запросы, подменяйте ответы и добавляйте заголовки прямо в Chrome.',
      platform: 'Расширение Chrome',
    },
    Meetbell: {
      description:
        'Приложение в строке меню macOS, которое держит ближайшие встречи на виду и показывает полноэкранное напоминание, когда пора подключаться. Больше ни одного пропущенного звонка.',
      tagline: 'Полноэкранные напоминания о встречах из строки меню Mac.',
      platform: 'Приложение для macOS',
    },
  },
};

// The projects' sites have their own language switch, so the Russian page links straight to their Russian versions
const booplyLinks: Localized<string> = {
  en: 'https://booply.ivasiuta.dev',
  ru: 'https://booply.ivasiuta.dev/ru',
};

const mockiatoLinks: Localized<string> = {
  en: 'https://mockiato.ivasiuta.dev',
  ru: 'https://mockiato.ivasiuta.dev/ru',
};

const meetbellLinks: Localized<string> = {
  en: 'https://meetbell.ivasiuta.dev',
  ru: 'https://meetbell.ivasiuta.dev/ru',
};

export function getProjects(locale: Locale): Project[] {
  const alt = altTexts[locale];

  return [
    {
      name: 'Booply',
      ...texts[locale].Booply,
      link: booplyLinks[locale],
      logoPath: '/booply/booply.png',
      accent: '#f0957f',
      // A fan of three phones; the middle one shows Home, the ones behind it today's doses and meals
      preview: (
        <div className="relative aspect-[4/5] w-[min(100%,34rem)] lg:w-[min(100%,34rem,calc((100svh-21rem)*0.8))]">
          <PhoneScreenshot
            src="/booply/screens/medications-today.png"
            alt={alt.booplyMedications}
            className="absolute top-10 left-0 w-[46%] -rotate-[8deg] rounded-[1.9rem] border-[5px] opacity-90"
          />
          <PhoneScreenshot
            src="/booply/screens/feeding-today.png"
            alt={alt.booplyMeals}
            className="absolute top-10 right-0 w-[46%] rotate-[8deg] rounded-[1.9rem] border-[5px] opacity-90"
          />
          <PhoneScreenshot
            src="/booply/screens/home.png"
            alt={alt.booplyHome}
            className="absolute left-1/2 top-0 w-[56%] -translate-x-1/2 rounded-[2.2rem] border-[6px]"
          />
        </div>
      ),
    },
    {
      name: 'Mockiato',
      ...texts[locale].Mockiato,
      link: mockiatoLinks[locale],
      logoPath: '/mockiato/mockiato.svg',
      accent: '#2f8cf0',
      preview: (
        <Image
          src="/mockiato/gallery/mocks-list.png"
          width={1071}
          height={694}
          alt={alt.mockiatoMocks}
          className="h-auto w-full rounded-xl border border-white/15 shadow-2xl"
        />
      ),
      // The left part, the sidebar and the mocks list, runs off the card's right and bottom edges
      cardPreviewClassName: 'max-md:justify-start max-md:*:w-[180%] max-md:*:max-w-none max-md:*:shrink-0',
    },
    {
      name: 'Meetbell',
      ...texts[locale].Meetbell,
      link: meetbellLinks[locale],
      logoPath: '/meetbell/meetbell.png',
      accent: '#1fc27a',
      // A real screenshot of the full-screen reminder covering the Mac's screen. It carries fine noise that keeps
      // the dark gradient from banding, so it is served as is: Next's re-encoding would wipe the noise out
      preview: (
        <Image
          src="/meetbell/reminder.webp"
          width={1600}
          height={1039}
          unoptimized
          alt={alt.meetbellReminder}
          className="h-auto w-full rounded-xl border border-white/15 shadow-2xl"
        />
      ),
      // The middle of the screen with the reminder: the edges run off the card's sides and bottom
      cardPreviewClassName: 'max-md:*:w-[160%] max-md:*:max-w-none max-md:*:shrink-0',
    },
  ];
}
