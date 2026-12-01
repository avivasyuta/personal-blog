import type { CompanyGroup, Position } from '@/src/types';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi';
import { PositionEntry } from '@/src/components/layout/company-timeline-block';
import { formatDate } from '@/src/lib/format-date';
import { dictionaries } from '@/src/i18n/dictionaries';
import type { Locale, Localized } from '@/src/i18n/locales';
import { SectionHeading } from './section-heading';

type LocalizedPosition = Omit<Position, 'position' | 'description' | 'bullets'> & {
  position: Localized<string>;
  description?: Localized<string>;
  bullets?: Localized<string[]>;
};

type LocalizedCompanyGroup = Omit<CompanyGroup, 'companyDescription' | 'positions'> & {
  companyDescription?: Localized<string>;
  positions: LocalizedPosition[];
};

// Job titles stay in English in Russian too: that's how they are written in the industry
const engineeringManager = { en: 'Engineering Manager', ru: 'Engineering Manager' };
const seniorSoftwareEngineer = { en: 'Senior Software Engineer', ru: 'Senior Software Engineer' };

const workPlaces: LocalizedCompanyGroup[] = [
  {
    company: 'Workato',
    companyDescription: {
      en: 'Leading iPaaS platform, used by 21,000+ organizations',
      ru: 'Ведущая iPaaS-платформа, которой пользуются 21 000+ организаций.',
    },
    companyLogoPath: '/logo/workato.svg',
    companyLink: 'https://www.workato.com',
    positions: [
      {
        position: seniorSoftwareEngineer,
        startDate: '2026/04',
        description: {
          en: 'I develop a Low Code platform for building workflow apps, portals, and automation solutions.',
          ru: 'Разрабатываю Low Code платформу для создания приложений с бизнес-процессами, порталов и решений для автоматизации.',
        },
        skills: [
          'Angular',
          'Typescript',
          'RxJS',
          'MobX',
          'Vite',
          'Vitest',
          'Ruby on Rails',
          'PostgreSQL',
          'AWS Cloud',
          'Docker',
          'Kubernetes',
        ],
      },
    ],
  },
  {
    company: 'Tabby',
    companyDescription: {
      en: 'Leading buy-now-pay-later platform in the Middle East and North Africa.',
      ru: 'Ведущий сервис оплаты частями (BNPL) на Ближнем Востоке и в Северной Африке.',
    },
    companyLogoPath: '/logo/tabby.svg',
    companyLink: 'https://tabby.ai',
    positions: [
      {
        position: engineeringManager,
        startDate: '2025/08',
        endDate: '2025/12',
        description: {
          en: 'I Led a 9-person engineering team delivering Business Accounts, a fintech product enabling merchants to manage and spend BNPL earnings while unlocking new revenue streams beyond BNPL.',
          ru: 'Руководил командой из 9 инженеров, которая делала Business Accounts: финтех-продукт, позволяющий продавцам управлять выручкой от BNPL и тратить ее, а также открывающий новые источники дохода помимо BNPL.',
        },
        bullets: {
          en: [
            'Established Agile processes, improved delivery predictability',
            'Led the rollout of automated payout flows, replacing a fully manual process and automating payouts for 90% of merchants.',
          ],
          ru: [
            'Выстроил Agile-процессы и сделал поставку более предсказуемой.',
            'Руководил запуском автоматических выплат: они заменили полностью ручной процесс и охватили 90% продавцов.',
          ],
        },
        skills: [
          'React',
          'Typescript',
          'Redux',
          'Vite',
          'Vitest',
          'Go',
          'PostgreSQL',
          'Google Cloud',
          'Docker',
          'Kubernetes',
          'Microservices',
          'People Management',
        ],
      },
    ],
  },
  {
    company: 'Avito',
    companyDescription: {
      en: "The world's largest online classifieds platform with over 100+ million monthly users.",
      ru: 'Крупнейшая в мире площадка объявлений, которой пользуются более 100 млн человек в месяц.',
    },
    companyLogoPath: '/logo/avito.svg',
    companyLink: 'https://avito.ru',
    positions: [
      {
        position: engineeringManager,
        startDate: '2022/09',
        endDate: '2025/07',
        description: {
          en: 'I lead a team of 10 professionals developing a no-code platform Bricks that allows for managing site and application markup within our company without the need to write or release new code.',
          ru: 'Руководил командой из 10 специалистов, которая разрабатывала no-code платформу Bricks. Она позволяет управлять версткой сайта и приложений компании без написания и релиза нового кода.',
        },
        bullets: {
          en: [
            'I designed and prototyped a new platform from scratch, recruited a team, and led the development of critical features for the MLP, successfully launching into production. This enhancement now efficiently handles over 600,000 requests per minute on Avito, streamlining markup generation.',
            'The platform implementation reduced the Time to Market for major features from four weeks to two, a 50% reduction, and for minor features from two days to two hours, an 83% decrease.',
            'Mentored and upskilled team members, resulting in a measurable 20% increase in team competency scores, through targeted training and personalized development plans.',
          ],
          ru: [
            'С нуля спроектировал и собрал прототип новой платформы, нанял команду и руководил разработкой ключевых функций для MLP, после чего платформа успешно запустилась в продакшене. Сейчас она обрабатывает более 600 000 запросов в минуту на Авито и упрощает генерацию верстки.',
            'Внедрение платформы сократило Time to Market крупных функций с четырех недель до двух (на 50%), а небольших с двух дней до двух часов (на 83%).',
            'Менторил и развивал сотрудников с помощью точечного обучения и индивидуальных планов развития, что дало измеримый рост оценок компетенций команды на 20%.',
          ],
        },
        skills: [
          'React',
          'Typescript',
          'Redux',
          'Vite',
          'Vitest',
          'Go',
          'PostgreSQL',
          'Docker',
          'Kubernetes',
          'Microservices',
          'People Management',
        ],
      },
      {
        position: seniorSoftwareEngineer,
        startDate: '2020/06',
        endDate: '2022/09',
        description: {
          en: "I developed an advanced ad submission builder for sellers that enables customization of the ad posting process based on the ad's category, A/B testing, and various other parameters.",
          ru: 'Разрабатывал конструктор подачи объявлений для продавцов, который позволяет настраивать процесс размещения в зависимости от категории объявления, A/B-тестов и других параметров.',
        },
        bullets: {
          en: [
            'Increased the number of active listings by 20,000 and reduced customer support inquiries regarding ad formatting by 34%.',
            'Improved the application build process, cutting build times by 30%.',
            'By implementing notifications for charitable campaigns, I boosted company revenue by 2%.',
            'Introduced a client-side error tracking system, which halved the time needed to detect and fix errors.',
          ],
          ru: [
            'Увеличил число активных объявлений на 20 000 и сократил обращения в поддержку по оформлению объявлений на 34%.',
            'Улучшил сборку приложения и сократил время сборки на 30%.',
            'Внедрил уведомления о благотворительных акциях и увеличил выручку компании на 2%.',
            'Внедрил отслеживание ошибок на клиенте, что вдвое сократило время на их обнаружение и исправление.',
          ],
        },
        skills: [
          'React',
          'Typescript',
          'Redux',
          'Webpack',
          'Jest',
          'Cypress',
          'Microfrontends',
          'Go',
          'PostgreSQL',
          'Microservices',
        ],
      },
    ],
  },
  {
    company: 'PJSC MTS Bank',
    companyDescription: {
      en: 'Digital bank with 15M+ customers, part of the MTS telecommunications group.',
      ru: 'Цифровой банк с 15+ млн клиентов, входит в телекоммуникационную группу МТС.',
    },
    companyLogoPath: '/logo/mts-bank.svg',
    companyLink: 'https://www.mtsbank.ru',
    positions: [
      {
        position: { en: 'Frontend Team Lead', ru: 'Frontend Team Lead' },
        startDate: '2019/08',
        endDate: '2020/06',
        description: {
          en: 'Owned the frontend implementation of a modular form builder, translating complex financial workflows into elegant, data-driven user interactions.',
          ru: 'Отвечал за фронтенд модульного конструктора форм, превращая сложные финансовые процессы в аккуратные и понятные пользовательские сценарии.',
        },
        bullets: {
          en: [
            'Rolled out a unified design system, improving maintainability and brand consistency.',
            'Led the migration of a client-facing application from Bitrix24 to React and Next.js, resulting in a 60% improvement in page load performance.',
            'Designed and implemented CI/CD pipelines on Kubernetes to automate the build and deployment of the Next.js application.',
          ],
          ru: [
            'Внедрил единую дизайн-систему, что упростило поддержку и сделало интерфейсы единообразными.',
            'Руководил переводом клиентского приложения с Битрикс24 на React и Next.js, что ускорило загрузку страниц на 60%.',
            'Спроектировал и внедрил CI/CD на Kubernetes для автоматической сборки и деплоя Next.js-приложения.',
          ],
        },
        skills: [
          'React',
          'Typescript',
          'Redux',
          'Next.js',
          'Gatsby',
          'Styled Components',
          'Webpack',
          'Docker',
          'Kubernetes',
        ],
      },
    ],
  },
  {
    company: 'Planeta.ru',
    companyDescription: {
      en: "Russia's largest crowdfunding platform for creative and social projects.",
      ru: 'Крупнейшая в России краудфандинговая платформа для творческих и социальных проектов.',
    },
    companyLogoPath: '/logo/planeta.svg',
    companyLink: 'https://planeta.ru/',
    positions: [
      {
        position: { en: 'Full Stack Engineer', ru: 'Full Stack Engineer' },
        startDate: '2015/07',
        endDate: '2019/09',
        description: {
          en: 'Owned the frontend implementation of a modular form builder, translating complex financial workflows into elegant, data-driven user interactions.',
          ru: 'Отвечал за фронтенд модульного конструктора форм, превращая сложные финансовые процессы в аккуратные и понятные пользовательские сценарии.',
        },
        bullets: {
          en: [
            'Key contributor to Russian largest crowdfunding platform, owning full-stack feature development and platform modernization.',
            'Migrated legacy codebase from Backbone.js to Angular 4, increasing performance and maintainability.',
          ],
          ru: [
            'Один из ключевых разработчиков крупнейшей краудфандинговой платформы России: отвечал за full-stack разработку функций и модернизацию платформы.',
            'Перевел легаси-код с Backbone.js на Angular 4, что повысило производительность и упростило поддержку.',
          ],
        },
        skills: [
          'Angular',
          'JavaScript',
          'Backbone',
          'Bootstrap',
          'Less',
          'Java',
          'Kotlin',
          'Spring Framework',
          'PostgreSQL',
          'Sphinx',
        ],
      },
    ],
  },
];

// The companies with every text in the page's language
function localizedWorkPlaces(locale: Locale): CompanyGroup[] {
  return workPlaces.map((group) => ({
    ...group,
    companyDescription: group.companyDescription?.[locale],
    positions: group.positions.map((position) => ({
      ...position,
      position: position.position[locale],
      description: position.description?.[locale],
      bullets: position.bullets?.[locale],
    })),
  }));
}

// The period a company covers, from the first position's start to the last one's end
function companyPeriod(group: CompanyGroup, locale: Locale) {
  const start = group.positions[group.positions.length - 1].startDate;
  const end = group.positions[0].endDate;
  return `${formatDate(start, locale)} — ${end ? formatDate(end, locale) : dictionaries[locale].ui.present}`;
}

// One row per company, so the whole career fits on a screen; the current job starts open
export function ExperienceSection({ locale }: { locale: Locale }) {
  const strings = dictionaries[locale].home.experience;

  return (
    <section className="w-full py-14 md:py-28">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 md:gap-14 md:px-8">
        <SectionHeading
          label={strings.label}
          title={strings.title}
        />

        <ul className="border-y border-white/10">
          {localizedWorkPlaces(locale).map((group, index) => (
            <li
              key={group.company}
              className="border-white/10 not-first:border-t"
            >
              <details
                className="group/company"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 md:gap-6 md:py-6 [&::-webkit-details-marker]:hidden">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 md:size-14">
                    <Image
                      src={group.companyLogoPath}
                      alt=""
                      width={28}
                      height={28}
                      className="size-6 object-contain md:size-7"
                    />
                  </span>

                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-lg font-semibold text-foreground md:text-2xl">{group.company}</span>
                    <span className="truncate text-sm text-text-secondary">
                      {group.positions.map((position) => position.position).join(' · ')}
                    </span>
                  </span>

                  <span className="hidden shrink-0 text-sm text-text-tertiary uppercase tabular-nums sm:block">
                    {companyPeriod(group, locale)}
                  </span>

                  <FiChevronDown
                    size={20}
                    aria-hidden
                    className="shrink-0 text-text-tertiary transition-transform duration-300 group-open/company:rotate-180"
                  />
                </summary>

                <div className="flex flex-col gap-8 pb-8 md:pl-20">
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-text-tertiary uppercase sm:hidden">{companyPeriod(group, locale)}</p>
                    {group.companyDescription && (
                      <p className="text-text-secondary leading-relaxed">
                        {group.companyDescription}{' '}
                        <Link
                          href={group.companyLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-foreground underline decoration-white/30 underline-offset-4 hover:decoration-white"
                        >
                          {new URL(group.companyLink).hostname.replace(/^www\./, '')}
                          <FiArrowUpRight size={14} />
                        </Link>
                      </p>
                    )}
                  </div>

                  {group.positions.map((position) => (
                    <PositionEntry
                      key={`${position.position}_${position.startDate}`}
                      position={position}
                      isDateVisible={group.positions.length > 1}
                      locale={locale}
                    />
                  ))}
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
