import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { OG_IMAGE, OG_IMAGE_URL } from '@/lib/og';
import { getEpisodes } from '@/lib/podcast';
import {
  PODCAST_NAME,
  episodePath,
  episodeThumbnail,
  formatLength,
  type PodcastEpisode,
} from '@/lib/podcast-config';
import { formatDailyDate } from '@/lib/writing-config';

const description =
  'Conor Chepenik talks with founders, builders, and activists about Bitcoin, Lightning, Nostr, AI, and freedom tech. Watch every episode, with chapters.';

export const metadata: Metadata = {
  title: { absolute: `${PODCAST_NAME} | Bitcoin, AI & Freedom Tech` },
  description,
  alternates: { canonical: '/podcast' },
  openGraph: {
    title: PODCAST_NAME,
    description,
    url: 'https://www.binmucker.com/podcast',
    siteName: 'Binmucker',
    type: 'website',
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: PODCAST_NAME, description, images: [OG_IMAGE_URL] },
};

function EpisodeMeta({ episode }: { episode: PodcastEpisode }) {
  return (
    <div className="article-meta">
      <time dateTime={episode.date}>{formatDailyDate(episode.date)}</time>
      <span aria-hidden="true">&middot;</span>
      <span>{formatLength(episode.seconds)}</span>
    </div>
  );
}

export default function PodcastPage() {
  const [latest, ...rest] = getEpisodes();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'PodcastSeries',
    '@id': 'https://www.binmucker.com/podcast#series',
    name: PODCAST_NAME,
    description,
    url: 'https://www.binmucker.com/podcast',
    author: { '@id': 'https://www.binmucker.com/#person' },
    sameAs: 'https://www.youtube.com/@ConorChepenik',
    hasPart: [latest, ...rest].map((episode) => ({
      '@type': 'PodcastEpisode',
      name: `${episode.title} | ${episode.guest}`,
      url: `https://www.binmucker.com${episodePath(episode.slug)}`,
      datePublished: episode.date,
    })),
  };

  return (
    <div className="site-page">
      <Header />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />

        <div className="site-shell route-main">
          <header className="route-hero">
            <p className="route-eyebrow">Long conversations · good questions</p>
            <h1 className="route-title route-title-compact">{PODCAST_NAME}</h1>
            <p className="route-lede">
              I sit down with the people building Bitcoin, Lightning, Nostr, and open-source AI, and ask how
              they got here and what comes next.
            </p>
          </header>

          <Link href={episodePath(latest.slug)} className="podcast-latest ui-card ui-card-interactive">
            <div className="podcast-thumb">
              <Image src={episodeThumbnail(latest.youtubeId)} alt="" fill priority sizes="(max-width: 860px) 100vw, 560px" />
            </div>
            <div className="podcast-latest-copy">
              <span className="ui-chip">Latest episode</span>
              <h2>{latest.title}</h2>
              <p className="podcast-guest">with {latest.guest}</p>
              <p>{latest.summary[0]}</p>
              <EpisodeMeta episode={latest} />
              <span className="podcast-cta">Watch the episode <ArrowRight size={15} aria-hidden="true" /></span>
            </div>
          </Link>

          <section className="ui-section" aria-labelledby="episodes">
            <div className="ui-section-heading">
              <div>
                <p className="route-eyebrow">The back catalog</p>
                <h2 id="episodes">Earlier episodes</h2>
              </div>
              <p>{rest.length + 1} episodes in all</p>
            </div>
            <div className="podcast-grid">
              {rest.map((episode) => (
                <article key={episode.slug}>
                  <Link href={episodePath(episode.slug)} prefetch={false} className="podcast-card">
                    <div className="podcast-thumb">
                      <Image
                        src={episodeThumbnail(episode.youtubeId)}
                        alt=""
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 860px) 50vw, 360px"
                      />
                    </div>
                    <EpisodeMeta episode={episode} />
                    <h3>{episode.title}</h3>
                    <p className="podcast-guest">with {episode.guest}</p>
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <div className="article-footer-link">
            <a href="https://www.youtube.com/@ConorChepenik" target="_blank" rel="noopener" className="ui-button-secondary">
              Subscribe on YouTube <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
