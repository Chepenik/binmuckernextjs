// The daily posts are published on both chepsblog.com and binmucker.com. Search
// engines should index one copy: this base (plus "/<id>") is the one they are told
// to use. To make binmucker.com the original, change it to
// 'https://www.binmucker.com/blog/daily'; the sitemap follows automatically.
export const DAILY_CANONICAL_BASE: string = 'https://chepsblog.com/article';

export const DAILY_PAGE_SIZE = 20;

export function dailyPath(id: string): string {
  return `/blog/daily/${id}`;
}

/** Page 1 of the archive is /blog itself. */
export function dailyListPath(page: number): string {
  return page <= 1 ? '/blog' : `/blog/daily/page/${page}`;
}

export function dailyCanonicalUrl(id: string, base: string = DAILY_CANONICAL_BASE): string {
  return `${base}/${id}`;
}

export function isCanonicalOnBinmucker(base: string = DAILY_CANONICAL_BASE): boolean {
  return /^(www\.)?binmucker\.com$/.test(new URL(base).hostname);
}

// Conor posts in the evening US Eastern time, which is already the next day in UTC.
// Formatting in his time zone matches the date he signs each post with.
const dateFormat = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'America/New_York',
});

export function formatDailyDate(iso: string): string {
  return dateFormat.format(new Date(iso));
}
