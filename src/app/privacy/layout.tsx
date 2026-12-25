import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What binmucker.com collects, where it goes, and how to have it deleted. No accounts, no ads, nothing sold.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Policy | Binmucker',
    description: 'What binmucker.com collects, where it goes, and how to have it deleted. No accounts, no ads, nothing sold.',
    url: 'https://www.binmucker.com/privacy',
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy | Binmucker',
    description: 'What binmucker.com collects, where it goes, and how to have it deleted. No accounts, no ads, nothing sold.',
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
