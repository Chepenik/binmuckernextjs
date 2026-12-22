import { getAllPosts } from '@/lib/blog';
import { getDailyIndex } from '@/lib/writing';
import { dailyPath } from '@/lib/writing-config';

export const dynamic = 'force-static';

const SITE = 'https://www.binmucker.com';
const MAX_ITEMS = 50;

const escapeXml = (text: string) =>
  text
    // Characters XML 1.0 does not allow at all, even escaped.
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function GET() {
  const items = [
    ...getAllPosts().map((post) => ({
      title: post.title,
      url: `${SITE}/blog/${post.slug}`,
      date: new Date(post.date),
      description: post.description,
    })),
    ...getDailyIndex().slice(0, MAX_ITEMS).map((post) => ({
      title: post.title,
      url: `${SITE}${dailyPath(post.id)}`,
      date: new Date(post.date),
      description: post.excerpt,
    })),
  ]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, MAX_ITEMS);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Conor Chepenik on Binmucker</title>
<link>${SITE}/blog</link>
<description>Daily writing and essays on Bitcoin, building, AI, family, and health.</description>
<language>en-us</language>
<atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
${items
  .map(
    (item) => `<item>
<title>${escapeXml(item.title)}</title>
<link>${escapeXml(item.url)}</link>
<guid isPermaLink="true">${escapeXml(item.url)}</guid>
<pubDate>${item.date.toUTCString()}</pubDate>
<description>${escapeXml(item.description)}</description>
</item>`,
  )
  .join('\n')}
</channel>
</rss>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
