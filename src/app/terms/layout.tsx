import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Plain-language terms for the tools, writing, games, and links on binmucker.com.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms of Service | Binmucker',
    description: 'Plain-language terms for the tools, writing, games, and links on binmucker.com.',
    url: 'https://www.binmucker.com/terms',
  },
  twitter: {
    card: 'summary',
    title: 'Terms of Service | Binmucker',
    description: 'Plain-language terms for the tools, writing, games, and links on binmucker.com.',
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
