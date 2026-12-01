'use client';

import type { MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import { languageNames, localizedPath, locales, unlocalizedPath, type Locale } from '@/src/i18n/locales';
import { dictionaries } from '@/src/i18n/dictionaries';
import { cn } from '@/src/lib/utils';

type LanguageSwitcherProps = {
  locale: Locale;
  className?: string;
};

// The section the reader is in: the last one whose top has passed the upper third of the screen,
// the same line the menus use. Above the first one, at the hero, there is none
function sectionOnScreen() {
  const line = window.innerHeight / 3;
  let current: string | null = null;

  for (const section of document.querySelectorAll<HTMLElement>('main section[id]')) {
    if (section.getBoundingClientRect().top <= line) {
      current = section.id;
    }
  }

  return current;
}

// A small segmented control that opens the same page in the other language, at the section on screen.
// The address hash isn't used for that: it keeps the last menu item clicked, not where the reader is
export function LanguageSwitcher({ locale, className }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const path = unlocalizedPath(pathname);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, option: Locale) => {
    const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    if (opensElsewhere) {
      return;
    }

    // The current language is already open, so its link doesn't reload the page
    event.preventDefault();
    if (option !== locale) {
      const section = sectionOnScreen();
      window.location.assign(`${localizedPath(option, path)}${section ? `#${section}` : ''}`);
    }
  };

  return (
    <div
      role="group"
      aria-label={dictionaries[locale].ui.language}
      className={cn('flex rounded-full border border-white/10 bg-white/5 p-0.5 text-xs font-semibold', className)}
    >
      {locales.map((option) => {
        const isCurrent = option === locale;

        return (
          <a
            key={option}
            href={localizedPath(option, path)}
            hrefLang={option}
            lang={option}
            aria-label={languageNames[option]}
            aria-current={isCurrent ? 'true' : undefined}
            onClick={(event) => handleClick(event, option)}
            className={cn(
              'flex h-7 min-w-9 items-center justify-center rounded-full px-2.5 uppercase transition-colors',
              isCurrent ? 'bg-white text-black' : 'text-text-secondary hover:text-foreground'
            )}
          >
            {option}
          </a>
        );
      })}
    </div>
  );
}
