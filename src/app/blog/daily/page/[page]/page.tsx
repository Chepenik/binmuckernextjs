import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { DailyPosts } from '@/app/blog/components/DailyPosts';
import { OG_IMAGE } from '@/lib/og';
import { getDailyPageCount } from '@/lib/writing';
import { dailyListPath } from '@/lib/writing-config';

interface PageProps {
  params: Promise<{ page: string }>;
}

// Every valid page is built ahead of time; anything else is a 404.
// Page 1 is /blog (redirected in next.config.ts).
export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: getDailyPageCount() - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = Number((await params).page);
  const title = `Daily writing, page ${page}`;
  const description = `Page ${page} of Conor Chepenik's daily writing on Bitcoin, building, family, and health.`;
  const url = dailyListPath(page);
  return {
    title,
    description,
    alternates: { canonical: url, types: { 'application/rss+xml': '/rss.xml' } },
    openGraph: { title: `${title} | Binmucker`, description, url: `https://www.binmucker.com${url}`, images: [OG_IMAGE] },
  };
}

export default async function DailyListPage({ params }: PageProps) {
  const page = Number((await params).page);

  return (
    <div className="site-page">
      <Header />
      <main>
        <div className="site-shell route-main">
          <Link href="/blog" className="ui-back-link">&larr; Back to writing</Link>
          <h1 className="sr-only">Daily writing, page {page}</h1>
          <DailyPosts page={page} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
