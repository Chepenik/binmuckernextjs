import { Metadata } from 'next';
import { OG_IMAGE, OG_IMAGE_URL } from '@/lib/og';

export const metadata: Metadata = {
  title: 'Breathe Better: Free Guided Breathing Exercises',
  description: 'Five free guided breathing patterns for focus, calm, sleep, and recovery. Runs in your browser with no account.',
  alternates: { canonical: '/breathe' },
  openGraph: {
    title: 'Breathe Better | Binmucker',
    description: 'Free breathing exercises to help you find calm, focus, and balance.',
    url: 'https://www.binmucker.com/breathe',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Breathe Better | Binmucker',
    description: 'Free breathing exercises to help you find calm, focus, and balance.',
    images: [OG_IMAGE_URL],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Breathe Better',
  url: 'https://www.binmucker.com/breathe',
  description: 'Free breathing exercise app with five guided patterns. No accounts or payments.',
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@id': 'https://www.binmucker.com/#person' },
};

export default function BreatheLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
