import type { PropsWithChildren } from 'react';
import { SiteShell, siteMetadata } from '@/src/components/layout/site-shell';

export const metadata = siteMetadata('en');

export default function EnglishLayout({ children }: PropsWithChildren) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
