import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { getEpisodes } from '@/lib/podcast';
import { episodePath } from '@/lib/podcast-config';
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

  const episodes = getEpisodes().map((episode) => ({
    url: `${baseUrl}${episodePath(episode.slug)}`,
    lastModified: new Date(episode.date),
    changeFrequency: 'yearly' as const,
    priority: 0.7,
  }));

  // The home page and /blog both show the newest post.
  const newestPost = new Date(getDailyIndex()[0].date);

  return [
    {
      url: baseUrl,
      lastModified: newestPost,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/podcast`,
      lastModified: new Date(getEpisodes()[0].date),
      changeFrequency: 'weekly',
      priority: 0.9,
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
      lastModified: newestPost,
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
    ...episodes,
    ...blogPosts,
    ...dailyPosts,
  ];
}
