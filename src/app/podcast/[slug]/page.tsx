import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { KeepExploring } from '@/app/components/KeepExploring';
import { getEpisode, getEpisodes } from '@/lib/podcast';
import {
  PODCAST_NAME,
  episodePath,
  episodeThumbnail,
  formatLength,
  isoDuration,
  youtubeUrl,
} from '@/lib/podcast-config';
import { formatDailyDate } from '@/lib/writing-config';
import { EpisodePlayer } from './EpisodePlayer';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getEpisodes().map(({ slug }) => ({ slug }));
}

/** Cut at a word so search results do not end mid-word. */
function shorten(text: string, max = 155): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '')}…`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const episode = getEpisode((await params).slug);
  if (!episode) return {};

  const title = `${episode.guest}: ${episode.title}`;
  const description = shorten(episode.summary.join(' '));
  const path = episodePath(episode.slug);
  const image = { url: episodeThumbnail(episode.youtubeId), width: 1280, height: 720 };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `https://www.binmucker.com${path}`,
      siteName: 'Binmucker',
      type: 'article',
      publishedTime: episode.date,
      authors: ['Conor Chepenik'],
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export default async function EpisodePage({ params }: PageProps) {
  const episode = getEpisode((await params).slug);
  if (!episode) notFound();

  const episodes = getEpisodes();
  const position = episodes.indexOf(episode);
  const newer = episodes[position - 1];
  const older = episodes[position + 1];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'VideoObject',
        name: `${episode.title} | ${episode.guest}`,
        description: episode.summary.join('\n\n'),
        thumbnailUrl: episodeThumbnail(episode.youtubeId),
        uploadDate: episode.date,
        duration: isoDuration(episode.seconds),
        embedUrl: `https://www.youtube.com/embed/${episode.youtubeId}`,
        url: `https://www.binmucker.com${episodePath(episode.slug)}`,
        author: { '@id': 'https://www.binmucker.com/#person' },
        publisher: { '@id': 'https://www.binmucker.com/#person' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.binmucker.com/' },
          { '@type': 'ListItem', position: 2, name: 'Podcast', item: 'https://www.binmucker.com/podcast' },
          { '@type': 'ListItem', position: 3, name: episode.guest },
        ],
      },
    ],
  };

  return (
    <div className="site-page">
      <Header />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />

        <div className="site-shell route-main route-main-narrow">
          <Link href="/podcast" className="ui-back-link">&larr; All episodes</Link>

          <article>
            <header className="episode-header">
              <p className="route-eyebrow">{PODCAST_NAME}</p>
              <h1 className="episode-title">{episode.title}</h1>
              <p className="episode-guest">with {episode.guest}</p>
              <div className="article-meta">
                <time dateTime={episode.date}>{formatDailyDate(episode.date)}</time>
                <span aria-hidden="true">&middot;</span>
                <span>{formatLength(episode.seconds)}</span>
                <span aria-hidden="true">&middot;</span>
                <a href={youtubeUrl(episode.youtubeId)} target="_blank" rel="noopener">
                  Watch on YouTube <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </header>

            <EpisodePlayer youtubeId={episode.youtubeId} title={episode.title} chapters={episode.chapters} />

            <div className="article-body episode-body">
              <h2>About this conversation</h2>
              {episode.summary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </article>

          <nav className="daily-adjacent" aria-label="More episodes">
            {older && (
              <Link href={episodePath(older.slug)} rel="prev">
                <small>&larr; Previous episode</small>
                <span>{older.guest}</span>
              </Link>
            )}
            {newer && (
              <Link href={episodePath(newer.slug)} rel="next" className="daily-adjacent-next">
                <small>Next episode &rarr;</small>
                <span>{newer.guest}</span>
              </Link>
            )}
          </nav>

          <KeepExploring from="podcast" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
