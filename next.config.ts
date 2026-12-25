import type { NextConfig } from 'next';

// Baseline security headers. No CSP yet: the site loads third-party images
// and analytics, so a CSP needs its own rollout and testing.
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // The site uses none of these device APIs.
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.nostr.build',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        pathname: '/vi/**',
      },
      {
        protocol: 'https',
        hostname: '**.microlink.io',
      },
      {
        protocol: 'https',
        hostname: 'iad.microlink.io',
      },
    ],
  },
  // Posts outside the prerendered set are read from disk on their first visit.
  outputFileTracingIncludes: {
    '/blog/daily/*': ['./content/writing/**/*.json'],
  },
  async redirects() {
    return [
      { source: '/blog/daily', destination: '/blog', permanent: true },
      { source: '/blog/daily/page/1', destination: '/blog', permanent: true },
      // Not permanent: a real projects page may live here one day.
      { source: '/projects', destination: '/#directory', permanent: false },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
