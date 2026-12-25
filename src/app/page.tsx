import React from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeHero } from '@/app/components/HomeHero';
import { getEpisodes } from '@/lib/podcast';
import { getDailyIndex } from '@/lib/writing';

// The things Conor made. Referral links stay out of structured data.
const projects = [
  { name: 'The Conor Chepenik Podcast', url: 'https://www.binmucker.com/podcast' },
  { name: 'Daily writing', url: 'https://www.binmucker.com/blog' },
  { name: 'RyRacer', url: 'https://ryracer.com' },
  { name: 'Fortune Sats', url: 'https://fortunesats.com' },
  { name: 'GuitarGui', url: 'https://guitargui.com' },
  { name: 'Bitcoin Coloring Book', url: 'https://bitcoincoloring.com' },
  { name: 'Free Local SEO Audit', url: 'https://www.binmucker.com/audit' },
  { name: 'Breathe Better', url: 'https://www.binmucker.com/breathe' },
  { name: 'Space Invaders', url: 'https://www.binmucker.com/space-invaders' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Projects by Conor Chepenik',
  itemListElement: projects.map((project, i) => ({ '@type': 'ListItem', position: i + 1, ...project })),
};

export default function Page() {
  const episode = getEpisodes()[0];
  const post = getDailyIndex()[0];

  return (
    <div className="home-page min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <HomeHero
          latestEpisode={{ slug: episode.slug, youtubeId: episode.youtubeId, title: episode.title, guest: episode.guest }}
          latestPost={{ id: post.id, title: post.title, excerpt: post.excerpt }}
        />
      </main>
      <Footer />
    </div>
  );
}
