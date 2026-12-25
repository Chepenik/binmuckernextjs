import type { Metadata } from 'next';
import { OG_IMAGE, OG_IMAGE_URL } from '@/lib/og';

export const metadata: Metadata = {
  title: { absolute: 'About Conor Chepenik | Builder, Writer, Podcast Host' },
  description: 'Who is Conor Chepenik? The builder and daily writer behind Binmucker, and host of The Conor Chepenik Podcast on Bitcoin, AI, and freedom tech.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Conor Chepenik',
    description: 'Builder, daily writer, and host of The Conor Chepenik Podcast.',
    url: 'https://www.binmucker.com/about',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Conor Chepenik',
    description: 'Builder, daily writer, and host of The Conor Chepenik Podcast.',
    images: [OG_IMAGE_URL],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: 'https://www.binmucker.com/about',
  name: 'About Conor Chepenik',
  mainEntity: { '@id': 'https://www.binmucker.com/#person' },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
