import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Next 16 caches optimized images for 4h by URL, so replaced files in public/ stay stale in dev
    unoptimized: process.env.NODE_ENV === 'development',
  },
  // The Booply landing moved to its own subdomain; the app still links to the old privacy URL
  async redirects() {
    return [
      { source: '/projects/booply', destination: 'https://booply.ivasiuta.dev', permanent: true },
      { source: '/projects/booply/privacy', destination: 'https://booply.ivasiuta.dev/privacy', permanent: true },
    ];
  },
};

export default nextConfig;
