'use client';

import { useEffect, useState } from 'react';
import type { Heading } from '@/src/lib/headings';

// How far below the top of the window a heading counts as reached: past the sticky header, with a little slack
const ACTIVE_OFFSET = 120;

type TableOfContentsProps = {
  headings: Heading[];
  // "On this page" in the page's language
  label: string;
};

export function TableOfContents({ headings, label }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const elements = headings
        .map((heading) => document.getElementById(heading.id))
        .filter((element) => element !== null);

      // At the very bottom the last sections can be too short to ever reach the top, so the last one wins
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (isAtBottom && elements.length > 0) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      const passed = elements.filter((element) => element.getBoundingClientRect().top <= ACTIVE_OFFSET);
      setActiveId(passed.length > 0 ? passed[passed.length - 1].id : null);
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // The browser may restore the scroll position on reload without firing a scroll event
    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [headings]);

  return (
    <nav
      aria-label={label}
      className="sticky top-24 flex flex-col gap-3"
    >
      <p className="text-xs font-medium tracking-[0.14em] text-text-tertiary uppercase">{label}</p>

      <ul className="flex flex-col border-l border-white/10">
        {headings.map((heading) => {
          const isActive = heading.id === activeId;

          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`-ml-px block border-l py-1.5 pl-4 text-sm transition-colors hover:border-(--accent) hover:text-foreground ${
                  isActive ? 'border-(--accent) text-foreground' : 'border-transparent text-text-secondary'
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
