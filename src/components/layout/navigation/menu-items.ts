import type { Dictionary } from '@/src/i18n/dictionaries';

type MenuItem = {
  key: keyof Dictionary['ui']['nav'];
  link: string;
};

// Links without the language prefix; each menu adds the prefix of the page it is on
export const menuItems: MenuItem[] = [
  {
    key: 'about',
    link: '/',
  },
  {
    key: 'projects',
    link: '/projects',
  },
  {
    key: 'blog',
    link: '/blog',
  },
];
