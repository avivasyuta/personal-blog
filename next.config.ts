import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Next 16 caches optimized images for 4h by URL, so replaced files in public/ stay stale in dev
    unoptimized: process.env.NODE_ENV === 'development',
  },
  // The Booply, Mockiato and Meetbell landings moved to their own subdomains; the apps still link to the old privacy URLs
  async redirects() {
    return [
      { source: '/projects/booply', destination: 'https://booply.ivasiuta.dev', permanent: true },
      { source: '/projects/booply/privacy', destination: 'https://booply.ivasiuta.dev/privacy', permanent: true },
      { source: '/projects/mockiato', destination: 'https://mockiato.ivasiuta.dev', permanent: true },
      { source: '/ru/projects/mockiato', destination: 'https://mockiato.ivasiuta.dev/ru', permanent: true },
      { source: '/projects/meetbell', destination: 'https://meetbell.ivasiuta.dev', permanent: true },
      { source: '/projects/meetbell/privacy', destination: 'https://meetbell.ivasiuta.dev/privacy', permanent: true },
      { source: '/ru/projects/meetbell', destination: 'https://meetbell.ivasiuta.dev/ru', permanent: true },
      {
        source: '/ru/projects/meetbell/privacy',
        destination: 'https://meetbell.ivasiuta.dev/ru/privacy',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
