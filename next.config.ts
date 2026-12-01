import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Next 16 caches optimized images for 4h by URL, so replaced files in public/ stay stale in dev
    unoptimized: process.env.NODE_ENV === 'development',
  },
  // The Booply and Mockiato landings moved to their own subdomains; the Booply app still links to the old privacy URL
  async redirects() {
    return [
      { source: '/projects/booply', destination: 'https://booply.ivasiuta.dev', permanent: true },
      { source: '/projects/booply/privacy', destination: 'https://booply.ivasiuta.dev/privacy', permanent: true },
      { source: '/projects/mockiato', destination: 'https://mockiato.ivasiuta.dev', permanent: true },
      { source: '/ru/projects/mockiato', destination: 'https://mockiato.ivasiuta.dev/ru', permanent: true },
    ];
  },
};

export default nextConfig;
