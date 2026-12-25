import type { Metadata } from 'next';
import { OG_IMAGE, OG_IMAGE_URL } from '@/lib/og';

export const metadata: Metadata = {
  title: 'Free Local SEO Audit for Your Business',
  description:
    'Get a free AI-powered review of your local business across search presence, reviews, content, technical SEO, and AI readiness.',
  alternates: { canonical: '/audit' },
  openGraph: {
    title: 'Free Local Business Audit | Binmucker',
    description:
      'Free AI-powered audit scoring your local business across SEO, reviews, content, and more with actionable recommendations.',
    url: 'https://www.binmucker.com/audit',
    siteName: 'Binmucker',
    type: 'website',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Local Business Audit | Binmucker',
    description:
      'Free AI-powered audit scoring your local business across SEO, reviews, content, and more.',
    images: [OG_IMAGE_URL],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Free Local SEO Audit',
  url: 'https://www.binmucker.com/audit',
  description:
    'Free AI-powered audit of a local business: Google Business Profile, website SEO, reviews, content, and AI readiness, with recommended next steps.',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@id': 'https://www.binmucker.com/#person' },
};

export default function AuditLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
