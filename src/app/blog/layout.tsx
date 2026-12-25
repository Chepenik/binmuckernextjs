import type { Metadata } from 'next';
import { OG_IMAGE, OG_IMAGE_URL } from '@/lib/og';

export const metadata: Metadata = {
  title: 'Daily Writing and Essays by Conor Chepenik',
  description: 'Conor Chepenik writes every day about Bitcoin, building, AI, health, and family. Read and search 1,700+ posts going back to 2020, plus longer essays.',
  alternates: { canonical: '/blog', types: { 'application/rss+xml': '/rss.xml' } },
  openGraph: {
    title: 'Daily Writing and Essays by Conor Chepenik',
    description: 'Conor Chepenik writes every day about Bitcoin, building, AI, health, and family. Read and search 1,700+ posts going back to 2020, plus longer essays.',
    url: 'https://www.binmucker.com/blog',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daily Writing and Essays by Conor Chepenik',
    description: 'Conor Chepenik writes every day about Bitcoin, building, AI, health, and family. Read and search 1,700+ posts going back to 2020, plus longer essays.',
    images: [OG_IMAGE_URL],
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
