import type { PropsWithChildren } from 'react';
import { SiteShell, siteMetadata } from '@/src/components/layout/site-shell';

export const metadata = siteMetadata('ru');

export default function RussianLayout({ children }: PropsWithChildren) {
  return <SiteShell locale="ru">{children}</SiteShell>;
}
