// Types and links only, safe for client components. The episodes are in podcast.ts.

export interface PodcastChapter {
  /** Seconds from the start of the video */
  start: number;
  title: string;
}

export interface PodcastEpisode {
  slug: string;
  youtubeId: string;
  title: string;
  guest: string;
  /** ISO 8601 */
  date: string;
  seconds: number;
  /** Paragraphs from Conor's own YouTube description */
  summary: string[];
  chapters: PodcastChapter[];
}

export const PODCAST_NAME = 'The Conor Chepenik Podcast';

export function episodePath(slug: string): string {
  return `/podcast/${slug}`;
}

export function episodeThumbnail(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
}

export function youtubeUrl(youtubeId: string, start = 0): string {
  return `https://www.youtube.com/watch?v=${youtubeId}${start > 0 ? `&t=${start}s` : ''}`;
}

/** 5291 -> "1 hr 28 min" */
export function formatLength(seconds: number): string {
  const minutes = Math.round(seconds / 60);
  const hours = Math.floor(minutes / 60);
  return hours > 0 ? `${hours} hr ${minutes % 60} min` : `${minutes} min`;
}

/** 5291 -> "PT1H28M11S", the form schema.org uses */
export function isoDuration(seconds: number): string {
  return `PT${Math.floor(seconds / 3600)}H${Math.floor((seconds % 3600) / 60)}M${seconds % 60}S`;
}
