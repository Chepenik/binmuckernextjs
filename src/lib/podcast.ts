import 'server-only';
import episodesJson from '../../content/podcast/episodes.json';
import type { PodcastEpisode } from './podcast-config';

const episodes = (episodesJson as PodcastEpisode[])
  .slice()
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

/** Every episode, newest first. */
export function getEpisodes(): PodcastEpisode[] {
  return episodes;
}

export function getEpisode(slug: string): PodcastEpisode | undefined {
  return episodes.find((episode) => episode.slug === slug);
}
