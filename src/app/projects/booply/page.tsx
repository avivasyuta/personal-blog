import type { CSSProperties, ReactNode } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaApple } from 'react-icons/fa';
import { FiCheck, FiChevronDown, FiSmartphone } from 'react-icons/fi';
import {
  LuBell,
  LuSmile,
  LuCloud,
  LuDownload,
  LuGift,
  LuPawPrint,
  LuScale,
  LuSparkles,
  LuUserX,
} from 'react-icons/lu';
import { PhoneScreenshot } from '@/src/components/shared/phone-screenshot';
import { ProjectFooterMark, ProjectHero } from '@/src/components/shared/project-hero';
import { getProject } from '@/src/consts/projects';
import { supportEmail } from '@/src/consts/contacts';
import { EmailButton } from '@/src/components/shared/email-button';
import { siteUrl } from '@/src/lib/constant';
import { cn } from '@/src/lib/utils';

const title = 'Booply: Pet Health Tracker and Vet Visit Planner for iPhone';
const description =
  'Free iPhone app for dog and cat owners: medication reminders, feeding plan, stool and behavior log, vaccination and flea & tick tracker, vet visits with lab results, and the full health history for the vet.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    'pet health tracker',
    'dog health app',
    'cat health app',
    'pet medication reminder',
    'vet appointment app',
    'pet vaccination tracker',
    'flea and tick reminder',
    'dog feeding schedule',
    'pet medical records',
    'dog poop tracker',
    'dog itching log',
    'pet health history',
    'iPhone pet app',
  ],
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/projects/booply',
    images: [{ url: '/booply/screens/home.png', width: 603, height: 1311, alt: 'Booply Home screen' }],
  },
  twitter: {
    card: 'summary',
    title,
    description,
    images: ['/booply/screens/home.png'],
  },
};

const accent = '#f0957f';

const facts = ['Free, every feature included', 'For iPhone', 'English and Russian'];

const highlights = [
  'Medications',
  'Vet visits',
  'Lab results',
  'Vaccinations',
  'Flea & tick',
  'Deworming',
  'Feeding',
  'Weight',
  'Stool and vomiting',
  'Behavior',
  'Tooth brushing',
  'Full history',
];

const vetScreens = [
  { src: '/booply/screens/vet-plan.png', alt: 'Planning a vet visit in Booply: choosing the reason' },
  { src: '/booply/screens/vet-visit.png', alt: 'A past vet visit with the conclusion and a blood test attached' },
  { src: '/booply/screens/vet-document.png', alt: 'A lab result PDF opened in Booply' },
];

const vetPoints = [
  {
    title: 'Plan the visit in a few taps',
    description:
      'Pick the reason, the day and time, the clinic and what to ask the vet. A reminder comes a day or an hour before.',
  },
  {
    title: 'Keep what the vet said',
    description: 'After the visit, write down the conclusion, the vet’s name and the weight from the clinic’s scales.',
  },
  {
    title: 'Every document in one place',
    description:
      'Attach lab results, ultrasounds, X‑rays and prescriptions: take a photo, scan a paper, or add a PDF from Files.',
  },
];

const features: Array<{ title: string; description: string; bullets: string[]; screenshot: string; alt: string }> = [
  {
    title: 'Medication reminders that run on schedule',
    description:
      'Add a course once and Booply plans every dose. Mark a dose with a tap, and the week calendar shows which days went as planned.',
    bullets: [
      'Daily, every few days, on chosen weekdays or as needed',
      'Fractional doses like ½ or 1 ¼ tablets',
      'Finished courses stay in the history',
    ],
    screenshot: '/booply/screens/medications-today.png',
    alt: 'Today’s medication doses for Ricky in Booply',
  },
  {
    title: 'A feeding plan your whole family can follow',
    description:
      'Set meals at fixed times with foods and grams. Log how much your pet ate and how the appetite was, so changes in eating never go unnoticed.',
    bullets: [
      'Several foods in one meal',
      'Appetite and leftovers for every feeding',
      'A week calendar of fed and missed meals',
    ],
    screenshot: '/booply/screens/feeding-today.png',
    alt: 'Today’s meals and the daily feeding plan in Booply',
  },
  {
    title: 'Vaccinations, flea & tick and deworming on time',
    description:
      'Booply knows how long each treatment protects your pet and shows what is still valid, what is due soon and what has expired.',
    bullets: [
      'Vaccines from a catalog of real products, or typed by hand',
      'Protection tracked per disease: a combined vaccine renews all of them',
      'Reminders before protection runs out',
    ],
    screenshot: '/booply/screens/care-protection.png',
    alt: 'Parasite protection and vaccinations with due dates in Booply',
  },
  {
    title: 'Log poop and vomiting in two taps',
    description:
      'Stool changes are often the first sign something is wrong. Pick the score from pictures, mark what you noticed, and the vet gets facts instead of “it looked a bit off”.',
    bullets: [
      'Purina fecal score from 1 to 7, with a picture and a description for each',
      'Blood, mucus, worms, grass or foreign objects in the stool',
      'Vomit types with hints on when to call the vet',
      'A photo in the entry to show the vet what happened',
    ],
    screenshot: '/booply/screens/log-poop.png',
    alt: 'Logging Ricky’s stool on the Purina fecal score in Booply',
  },
  {
    title: 'Track itching, scooting and other behavior problems',
    description:
      'Allergies, anal glands and worms show up in behavior first. Log what you saw in a tap, and in a few weeks you see whether it is getting better or worse.',
    bullets: [
      'Scratching, biting the tail or rear end, scooting',
      'Eating grass, soil, trash or other things outside',
      'Several signs and a note in one entry',
    ],
    screenshot: '/booply/screens/log-behavior.png',
    alt: 'Logging scratching as a behavior entry in Booply',
  },
  {
    title: 'Your pet’s full health history',
    description:
      'Every dose, meal, stool, vomit, behavior entry, tooth brushing, treatment and vet visit is kept in one history with no time limit. When the vet asks what happened, the answer is already in your pocket.',
    bullets: [
      'Every entry from the first day in one list, grouped by date',
      'Filters by category: only meals, only stool, only medications',
      'A calendar view that lines up categories by day, so patterns like loose stool after a new food stand out',
    ],
    screenshot: '/booply/screens/history-list.png',
    alt: 'Ricky’s health history as a list of entries by date in Booply',
  },
];

// `showsBottom` lifts the phone so its bottom, where the feature is, sits inside the card instead of running off it;
// `paper` is a page of the real PDF the feature makes, shown instead of a screen
const moreFeatures: Array<{
  title: string;
  description: string;
  screenshot?: string;
  showsBottom?: boolean;
  paper?: string;
}> = [
  {
    title: 'Health report for the vet',
    description:
      'Pick the period and what to include, and get a PDF with your pet’s details, medications, preventive care and history. Send it before the visit or print it.',
    paper: '/booply/screens/report-page.png',
  },
  {
    title: 'All your pets',
    description: 'Keep track of every dog and cat in your home and switch between them in one tap.',
    screenshot: '/booply/screens/pets.png',
    showsBottom: true,
  },
  {
    title: 'Shared care',
    description:
      'Invite family or a pet sitter to care for your pet from their own iPhone. A sitter’s access ends by itself on the day you choose.',
    screenshot: '/booply/screens/sharing.png',
  },
  {
    title: 'A pet passport',
    description: 'Breed, birthday, microchip number, weight history and body measurements for choosing a harness.',
    screenshot: '/booply/screens/profile.png',
  },
];

const extras: Array<{ title: string; description: string; icon: ReactNode }> = [
  {
    title: 'Reminders',
    description: 'Notifications for doses, meals, preventive care, vet visits and birthdays.',
    icon: <LuBell size={18} />,
  },
  {
    title: 'Tooth brushing',
    description: 'Log every brushing and keep the streak going with a week view on the Home screen.',
    icon: <LuSmile size={18} />,
  },
  {
    title: 'Weight chart',
    description: 'See how your pet’s weight changes over months, with every weigh‑in kept.',
    icon: <LuScale size={18} />,
  },
  {
    title: 'Backup',
    description: 'Export all your pets to a file and restore them on a new iPhone.',
    icon: <LuDownload size={18} />,
  },
];

const freePoints = [
  { label: 'No subscription', icon: <LuGift size={14} /> },
  { label: 'No ads', icon: <LuPawPrint size={14} /> },
  { label: 'No sign-up', icon: <LuUserX size={14} /> },
];

const privacyPoints = [
  { label: 'Stored on your iPhone', icon: <FiSmartphone size={14} /> },
  { label: 'Synced through your iCloud', icon: <LuCloud size={14} /> },
  { label: 'Backup to a file you keep', icon: <LuDownload size={14} /> },
];

const faq = [
  {
    question: 'Is Booply free?',
    answer:
      'Yes. Booply is free to download and every feature is open to everyone: several pets, vet visits with documents, the PDF health report and shared care. There are no ads.',
  },
  {
    question: 'Does Booply work for cats as well as dogs?',
    answer: 'Yes. Booply is made for both dogs and cats, with breeds, vaccines and preventive care for each species.',
  },
  {
    question: 'Can I track my dog’s poop and behavior?',
    answer:
      'Yes. Log stool on the Purina fecal score with what you noticed in it, vomiting by type, and behavior such as scratching, scooting or eating things outside. Add a photo or a note if needed.',
  },
  {
    question: 'How far back does the history go?',
    answer:
      'All the way. Booply keeps every entry from the first day with no time limit, and the history calendar shows all categories side by side, day by day.',
  },
  {
    question: 'Can I keep lab results and other vet documents in Booply?',
    answer:
      'Yes. Attach photos, scanned papers or PDFs to a vet visit: blood tests, ultrasounds, X‑rays and prescriptions. All of them are also gathered in one Documents list for each pet.',
  },
  {
    question: 'Will Booply remind me about medications and vet appointments?',
    answer:
      'Yes. Booply sends notifications for planned doses and meals, for vaccinations and parasite treatments that are about to run out, and a day or an hour before a vet visit.',
  },
  {
    question: 'Can my family use Booply for the same pet?',
    answer:
      'Yes. Share a pet with family or a pet sitter through iCloud, and everyone sees and logs the same doses, meals and entries on their own iPhone.',
  },
  {
    question: 'Do I need an account?',
    answer:
      'No. There is no sign-up. Your records stay on your iPhone and sync through your own iCloud, so they are not stored on Booply’s servers.',
  },
  {
    question: 'Which devices and languages does Booply support?',
    answer: 'Booply runs on iPhone and is available in English and Russian.',
  },
];

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'Booply',
    description,
    url: `${siteUrl}/projects/booply`,
    image: `${siteUrl}/booply/booply.png`,
    screenshot: [`${siteUrl}/booply/screens/home.png`, `${siteUrl}/booply/screens/vet-visit.png`],
    operatingSystem: 'iOS',
    applicationCategory: 'HealthApplication',
    inLanguage: ['en', 'ru'],
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@type': 'Person', name: 'Aleksei Ivasiuta', url: siteUrl },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  },
];

const sectionTitle = 'text-3xl md:text-4xl font-bold tracking-tight';

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 flex flex-col gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-sm text-foreground"
        >
          <FiCheck
            size={16}
            className="mt-0.5 shrink-0"
            style={{ color: accent }}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function BooplyProjectPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <ProjectHero
        name="Booply"
        platform="iOS app for dogs and cats"
        accent={accent}
        logoPath="/booply/booply.png"
        logoAlt="Booply app icon"
        tagline="Your pet’s health, meds and vet visits in one app."
        description="Booply reminds you about every dose and meal, logs stool, vomiting and behavior in a tap, keeps vaccinations on time and stores vet visits with lab results. Everything adds up to a full health history. Free, with every feature included."
        facts={facts}
        preview={getProject('Booply').preview}
        actions={
          <div className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-black py-1.5 pr-5 pl-3.5 text-white/80">
            <FaApple size={30} />

            <span className="flex flex-col items-start text-left leading-none">
              <span className="text-[11px] font-medium">Coming soon to the</span>
              <span className="text-[22px] font-semibold tracking-tight">App Store</span>
            </span>
          </div>
        }
      />

      <div
        className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-4 pt-8 pb-16 md:gap-32 md:px-8 md:pb-24"
        style={{ '--accent': accent } as CSSProperties}
      >
        <section className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-3xl text-2xl font-semibold tracking-tight text-text-secondary md:text-3xl">
            One app instead of notes, reminders and a folder of vet papers.{' '}
            <span className="text-foreground">Everything your pet needs, logged with a tap.</span>
          </h2>

          <ul className="flex max-w-3xl flex-wrap justify-center gap-2">
            {highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-foreground"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </section>

        <section
          id="vet-visits"
          className="relative isolate flex scroll-mt-24 flex-col gap-12 overflow-hidden rounded-3xl border border-[color-mix(in_srgb,var(--accent)_28%,transparent)] bg-[radial-gradient(80%_60%_at_50%_0%,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_70%),linear-gradient(180deg,#151518_0%,#111114_100%)] px-6 pt-12 md:px-12 md:pt-16"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--accent)_40%,transparent)] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] px-3 py-1 text-xs font-semibold tracking-wider text-(--accent) uppercase">
              <LuSparkles aria-hidden />
              New
            </span>

            <h2 className={cn(sectionTitle, 'max-w-3xl md:text-5xl')}>
              Vet visits, from the appointment{' '}
              <span className="bg-linear-to-r from-(--accent) to-[#ffd3a8] bg-clip-text text-transparent">
                to the lab results
              </span>
            </h2>

            <p className="max-w-2xl text-text-secondary leading-relaxed">
              Plan the next checkup, get reminded before it, and keep the vet’s conclusion and every document from the
              visit next to your pet’s history. No more searching chats and email for last year’s blood test.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {vetPoints.map((point) => (
              <li
                key={point.title}
                className="flex flex-col gap-2 border-t border-white/10 pt-6"
              >
                <h3 className="font-semibold text-foreground">{point.title}</h3>

                <p className="text-sm text-text-secondary leading-relaxed">{point.description}</p>
              </li>
            ))}
          </ul>

          <div className="relative flex h-[22rem] items-start justify-center gap-4 overflow-hidden mask-b-from-70% sm:h-[30rem] md:h-[36rem] md:gap-8">
            {vetScreens.map((screen, index) => (
              <PhoneScreenshot
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
                className={cn('w-44 shrink-0 sm:w-56 md:w-72', index !== 1 && 'mt-10 max-sm:hidden md:mt-16')}
              />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-20 md:gap-28">
          <h2 className="sr-only">Daily care features</h2>

          {features.map((feature, index) => (
            <article
              key={feature.title}
              className={cn(
                'relative flex flex-col items-center gap-10 md:flex-row md:justify-center md:gap-16 lg:gap-24',
                index % 2 === 1 && 'md:flex-row-reverse'
              )}
            >
              <div className="relative flex max-w-xl flex-1 flex-col gap-4">
                <h3 className={sectionTitle}>{feature.title}</h3>

                <p className="text-text-secondary leading-relaxed">{feature.description}</p>

                <CheckList items={feature.bullets} />
              </div>

              <div className="relative w-full max-w-64 md:max-w-72 md:shrink-0">
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-[10%] md:inset-x-[-40%] bottom-[20%] -z-10 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_22%,transparent),transparent)]"
                />

                <div className="h-[26rem] overflow-hidden mask-b-from-60% md:h-[34rem]">
                  <PhoneScreenshot
                    src={feature.screenshot}
                    alt={feature.alt}
                    className="w-full"
                  />
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <h2 className={sectionTitle}>Ready for the vet, the family and every pet</h2>

            <p className="max-w-2xl text-text-secondary leading-relaxed">
              Booply grows with your home: one dog or three cats, one owner or a whole family with a pet sitter.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
            {moreFeatures.map((feature) => (
              <article
                key={feature.title}
                className="relative isolate flex flex-col overflow-hidden rounded-3xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_40px_-16px_rgba(0,0,0,0.8)] border-[color-mix(in_srgb,var(--accent)_28%,transparent)] bg-[radial-gradient(80%_70%_at_0%_0%,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_70%),linear-gradient(180deg,#151518_0%,#111114_100%)] sm:flex-row lg:min-h-[28rem]"
              >
                <div className="relative z-10 flex flex-col gap-3 p-6 sm:w-1/2 sm:justify-center md:p-8">
                  <h3 className="text-2xl font-bold tracking-tight text-foreground">{feature.title}</h3>

                  <p className="text-text-secondary leading-relaxed">{feature.description}</p>
                </div>

                <div
                  className={cn(
                    'relative h-[24rem] sm:h-auto sm:min-h-[26rem] sm:flex-1',
                    !feature.paper && 'overflow-hidden'
                  )}
                >
                  {feature.paper ? (
                    <Image
                      src={feature.paper}
                      width={989}
                      height={1399}
                      alt="First page of Ricky’s PDF health report made in Booply"
                      className="absolute top-8 left-1/2 w-[19rem] -translate-x-1/2 rotate-3 rounded-md bg-white shadow-[0_32px_64px_-24px_rgba(0,0,0,0.9)]"
                    />
                  ) : feature.screenshot ? (
                    <PhoneScreenshot
                      src={feature.screenshot}
                      alt={feature.title}
                      className="absolute left-1/2 w-68 -translate-x-1/2 sm:right-6 sm:left-auto sm:translate-x-0"
                      style={feature.showsBottom ? { bottom: '2rem' } : { top: '2rem' }}
                    />
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-10">
          <h2 className={sectionTitle}>And a little more</h2>

          <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
            {extras.map((extra) => (
              <li
                key={extra.title}
                className="flex flex-col gap-3 border-t border-white/10 pt-6"
              >
                <span className="flex size-9 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_15%,transparent)] text-(--accent)">
                  {extra.icon}
                </span>

                <h3 className="font-semibold text-foreground">{extra.title}</h3>

                <p className="text-sm text-text-secondary leading-relaxed">{extra.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="accent-surface relative flex flex-col items-center gap-6 overflow-hidden rounded-3xl px-6 py-14 text-center md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_70%)]"
          />

          <div className="relative flex flex-col items-center gap-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Free.{' '}
              <span className="bg-linear-to-r from-(--accent) to-[#ffd3a8] bg-clip-text text-transparent">
                Every feature, for everyone.
              </span>
            </h2>

            <p className="max-w-xl text-lg text-text-secondary leading-relaxed">
              Several pets, vet visits with documents, the PDF report and shared care are all open from the first
              launch. Nothing is locked behind a paywall.
            </p>
          </div>

          <ul className="relative flex flex-wrap justify-center gap-2">
            {freePoints.map(({ label, icon }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-foreground"
              >
                <span className="text-(--accent)">{icon}</span>
                {label}
              </li>
            ))}
          </ul>
        </section>

        <section className="relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-3xl border border-[color-mix(in_srgb,var(--accent)_18%,transparent)] bg-[radial-gradient(70%_60%_at_50%_0%,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_70%)] px-6 py-14 text-center md:py-20">
          <Image
            src="/booply/mascot-cat-happy.png"
            width={96}
            height={96}
            alt=""
            className="size-20 object-contain"
          />

          <div className="flex flex-col items-center gap-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Your pet’s records stay with you</h2>

            <p className="max-w-xl text-lg text-text-secondary leading-relaxed">
              No account and no Booply servers. Everything you log is kept on your iPhone and synced through your own
              iCloud. Export a backup file whenever you like.
            </p>
          </div>

          <ul className="flex flex-wrap justify-center gap-2">
            {privacyPoints.map(({ label, icon }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-foreground"
              >
                <span className="text-(--accent)">{icon}</span>
                {label}
              </li>
            ))}
          </ul>

          <Link
            href="/projects/booply/privacy"
            className="w-fit text-sm font-medium underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
          >
            Read the privacy policy
          </Link>
        </section>

        <section className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="flex flex-col gap-3">
            <h2 className={sectionTitle}>Questions</h2>

            <p className="text-text-secondary leading-relaxed">What people ask before they install Booply.</p>
          </div>

          <div className="flex flex-col">
            {faq.map(({ question, answer }) => (
              <details
                key={question}
                className="group border-t border-white/10 py-5 last:border-b"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  <h3>{question}</h3>

                  <FiChevronDown
                    aria-hidden
                    className="shrink-0 text-text-secondary transition-transform group-open:rotate-180"
                  />
                </summary>

                <p className="mt-3 text-text-secondary leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="accent-surface relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div className="flex flex-col gap-2">
              <h2 className="text-xl md:text-2xl font-bold tracking-tight">Questions or feedback?</h2>

              <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-xl">
                Found a bug or have an idea for Booply? Write to me, I read every message.
              </p>
            </div>

            <EmailButton
              email={supportEmail}
              subject="Booply"
            />
          </div>
        </section>

        <ProjectFooterMark name="Booply" />
      </div>
    </>
  );
}
