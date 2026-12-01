'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { dictionaries } from '@/src/i18n/dictionaries';
import { localeFromPathname, localizedPath, unlocalizedPath } from '@/src/i18n/locales';
import { menuItems } from './menu-items';

export function DesktopNavigation() {
  const fullPathname = usePathname();
  const locale = localeFromPathname(fullPathname);
  const pathname = unlocalizedPath(fullPathname);
  const strings = dictionaries[locale].ui;

  return (
    <ul className="flex gap-6">
      {menuItems.map((item) => {
        const isActive = item.link === '/' ? pathname === '/' : pathname.startsWith(item.link);

        return (
          <li key={item.link}>
            <Link
              href={localizedPath(locale, item.link)}
              className={`nav-link text-sm font-medium transition-colors ${
                isActive ? 'text-foreground active' : 'text-text-secondary hover:text-foreground'
              }`}
            >
              {strings.nav[item.key]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
