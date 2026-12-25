import type { Metadata } from 'next';
import { OG_IMAGE, OG_IMAGE_URL } from '@/lib/og';

export const metadata: Metadata = {
  title: 'Play Space Invaders Free in Your Browser',
  description:
    'Play Space Invaders in your browser on Binmucker. A retro arcade game with 5 levels, power-ups, combos, boss fights, and endless mode by Conor Chepenik.',
  alternates: {
    canonical: '/space-invaders',
  },
  openGraph: {
    title: 'Space Invaders Game | Binmucker',
    description:
      'Play Space Invaders in your browser. Retro arcade fun with power-ups, combos, and boss fights.',
    url: 'https://www.binmucker.com/space-invaders',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Space Invaders Game | Binmucker',
    description:
      'Play Space Invaders in your browser. Retro arcade fun with power-ups, combos, and boss fights.',
    images: [OG_IMAGE_URL],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: 'Space Invaders',
  url: 'https://www.binmucker.com/space-invaders',
  description: 'Free browser-based retro arcade game with 5 levels, power-ups, boss fights, and endless mode.',
  genre: 'Arcade',
  gamePlatform: 'Web Browser',
  playMode: 'SinglePlayer',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@id': 'https://www.binmucker.com/#person' },
};

export default function SpaceInvadersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
