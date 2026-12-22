import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { getDailyIndex } from '@/lib/writing';
import { dailyCanonicalUrl, isCanonicalOnBinmucker } from '@/lib/writing-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.binmucker.com';

  const blogPosts = getAllPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // A sitemap should list canonical URLs only, so daily posts wait until theirs is here.
  const dailyPosts = isCanonicalOnBinmucker()
    ? getDailyIndex().map((post) => ({
        url: dailyCanonicalUrl(post.id),
        lastModified: new Date(post.date),
        changeFrequency: 'yearly' as const,
        priority: 0.5,
      }))
    : [];

  return [
    {
      url: baseUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/audit`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/stack`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/space-invaders`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/breathe`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/breathe/practice`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...blogPosts,
    ...dailyPosts,
  ];
}
