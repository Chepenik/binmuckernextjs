import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { KeepExploring } from '@/app/components/KeepExploring';
import { OG_IMAGE, OG_IMAGE_URL } from '@/lib/og';
import { getDailyIndex, getDailyPost } from '@/lib/writing';
import { dailyCanonicalUrl, dailyPath, formatDailyDate } from '@/lib/writing-config';
import { firstImageUrl } from '@/lib/writing-markdown';
import { DailyPostContent } from './DailyPostContent';

interface PageProps {
  params: Promise<{ id: string }>;
}

const PRERENDERED_POSTS = 100;

// Older posts render on their first visit and stay cached until the next deploy,
// which is also the only time the stored posts can change.
export const dynamicParams = true;
export const revalidate = false;

export function generateStaticParams() {
  return getDailyIndex().slice(0, PRERENDERED_POSTS).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const post = getDailyPost(id);
  if (!post) return {};

  const title = `${post.title} | Binmucker`;
  const description = post.excerpt || `${post.title} by Conor Chepenik.`;
  const canonical = dailyCanonicalUrl(id);
  const image = firstImageUrl(post.content);

  return {
    title: post.title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'article',
      publishedTime: post.date,
      authors: ['Conor Chepenik'],
      tags: post.tags,
      images: image ? [{ url: image }] : [OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image ?? OG_IMAGE_URL] },
  };
}

export default async function DailyPostPage({ params }: PageProps) {
  const { id } = await params;
  const post = getDailyPost(id);
  if (!post) notFound();

  const canonical = dailyCanonicalUrl(id);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt || undefined,
    datePublished: post.date,
    author: { '@type': 'Person', name: 'Conor Chepenik', url: 'https://www.binmucker.com' },
    publisher: { '@type': 'Organization', name: 'Binmucker LLC', url: 'https://www.binmucker.com' },
    url: canonical,
    mainEntityOfPage: canonical,
    image: firstImageUrl(post.content) ?? OG_IMAGE_URL,
    keywords: post.tags,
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
          <Link href="/blog" className="ui-back-link">&larr; Back to writing</Link>

          <article>
            <header className="article-header">
              <p className="route-eyebrow">Daily writing</p>
              <h1 className="article-title">{post.title}</h1>
              <div className="article-meta">
                <time dateTime={post.date}>{formatDailyDate(post.date)}</time>
                <span aria-hidden="true">&middot;</span>
                <span>{post.readingTime} min read</span>
                {post.sourceUrl && (
                  <>
                    <span aria-hidden="true">&middot;</span>
                    <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer">First published on Medium</a>
                  </>
                )}
              </div>
              {post.tags.length > 0 && (
                <div className="blog-post-tags" aria-label="Topics">
                  {post.tags.map((tag, i) => <span key={`${tag}-${i}`} className="ui-chip">{tag}</span>)}
                </div>
              )}
            </header>

            <DailyPostContent content={post.content} title={post.title} />
          </article>

          <nav className="daily-adjacent" aria-label="More daily writing">
            {post.older && (
              <Link href={dailyPath(post.older.id)} prefetch={false} rel="prev">
                <small>&larr; Previous</small>
                <span>{post.older.title}</span>
              </Link>
            )}
            {post.newer && (
              <Link href={dailyPath(post.newer.id)} prefetch={false} rel="next" className="daily-adjacent-next">
                <small>Next &rarr;</small>
                <span>{post.newer.title}</span>
              </Link>
            )}
          </nav>

          <KeepExploring from="writing" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
