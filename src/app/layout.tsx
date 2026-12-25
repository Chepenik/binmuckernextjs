import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { OG_IMAGE, OG_IMAGE_URL } from '@/lib/og';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0A0A0F',
};

export const metadata: Metadata = {
  title: {
    default: 'Conor Chepenik | Useful Things for a More Sovereign Life',
    template: '%s | Binmucker',
  },
  description:
    'The home base of Conor Chepenik: builder, daily writer, and podcast host. Watch the Bitcoin and AI podcast, read the daily posts, and try the tools and games.',
  authors: [{ name: 'Conor Chepenik', url: 'https://www.binmucker.com' }],
  creator: 'Conor Chepenik',
  metadataBase: new URL('https://www.binmucker.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Conor Chepenik | Useful Things for a More Sovereign Life',
    description:
      'A Bitcoin and AI podcast, daily writing, useful tools, and games by Conor Chepenik.',
    url: 'https://www.binmucker.com',
    siteName: 'Binmucker',
    images: [OG_IMAGE],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Conor Chepenik | Useful Things for a More Sovereign Life',
    description:
      'A Bitcoin and AI podcast, daily writing, useful tools, and games by Conor Chepenik.',
    creator: '@ConorChepenik',
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    // Google shows icons of 48px and up in results; favicon.ico is only 16px.
    icon: [
      { url: '/favicon.ico', sizes: '16x16' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  other: {
    'llms-txt': 'https://www.binmucker.com/llms.txt',
  },
};

// Who and what this site is, on every page. Tools describe themselves on their own pages.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.binmucker.com/#website',
      name: 'Binmucker',
      alternateName: ['Conor Chepenik', 'binmucker.com'],
      url: 'https://www.binmucker.com',
      description:
        'The personal internet home base of Conor Chepenik: a podcast, daily writing, free tools, Bitcoin and Lightning projects, and games.',
      author: { '@id': 'https://www.binmucker.com/#person' },
      publisher: { '@id': 'https://www.binmucker.com/#person' },
    },
    {
      '@type': 'Person',
      '@id': 'https://www.binmucker.com/#person',
      name: 'Conor Chepenik',
      alternateName: ['Conor Jay Chepenik', 'Chep'],
      url: 'https://www.binmucker.com',
      mainEntityOfPage: 'https://www.binmucker.com/about',
      email: 'mailto:binmucker@proton.me',
      description:
        'Builder, daily writer, and host of The Conor Chepenik Podcast. Makes useful software, Bitcoin and Lightning projects, and browser games.',
      jobTitle: 'Builder',
      worksFor: { '@id': 'https://www.binmucker.com/#organization' },
      knowsAbout: ['Bitcoin', 'Lightning Network', 'Nostr', 'Artificial intelligence', 'Web Development', 'Local SEO'],
      sameAs: [
        'https://www.linkedin.com/in/conorchepenik/',
        'https://x.com/ConorChepenik',
        'https://github.com/Chepenik',
        'https://www.youtube.com/@ConorChepenik',
        'https://medium.com/@chepenikconor',
        'https://chepsblog.com',
        'https://primal.net/p/npub16syt2k5uky4pxycfttxrxmwwzht2t3008f2q68kw4almjl4guu9qea8t7y',
        'https://ko-fi.com/chepenik',
      ],
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.binmucker.com/#organization',
      name: 'Binmucker LLC',
      url: 'https://www.binmucker.com',
      logo: 'https://www.binmucker.com/icon-512.png',
      email: 'mailto:binmucker@proton.me',
      founder: { '@id': 'https://www.binmucker.com/#person' },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-cyber-black min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
