import { getDailyIndex, getDailyPage, getDailyPageCount, getDailyPost } from './writing';
import { dailyCanonicalUrl, dailyListPath, formatDailyDate, isCanonicalOnBinmucker } from './writing-config';
import { firstImageUrl, prepareDailyMarkdown } from './writing-markdown';

describe('daily post loader', () => {
  const index = getDailyIndex();

  it('lists unique posts newest first, without the demo record', () => {
    expect(index.length).toBeGreaterThan(1700);
    expect(new Set(index.map((post) => post.id)).size).toBe(index.length);
    expect(index.some((post) => post.id === 'sample')).toBe(false);
    expect(index.every((post, i) => i === 0 || index[i - 1].date >= post.date)).toBe(true);
  });

  it('covers every post exactly once across pages and rejects bad pages', () => {
    const all = Array.from({ length: getDailyPageCount() }, (_, i) => getDailyPage(i + 1) ?? []).flat();
    expect(all).toEqual(index);
    for (const page of [0, -1, 1.5, NaN, getDailyPageCount() + 1]) expect(getDailyPage(page)).toBeNull();
  });

  it('loads a post with its neighbours', () => {
    const post = getDailyPost(index[1].id);
    expect(post?.content.length).toBeGreaterThan(0);
    expect(post?.newer?.id).toBe(index[0].id);
    expect(post?.older?.id).toBe(index[2].id);
    expect(getDailyPost(index[0].id)?.newer).toBeNull();
    expect(getDailyPost(index[index.length - 1].id)?.older).toBeNull();
  });

  it('returns null for unknown and unsafe ids', () => {
    for (const id of ['nope', '', '../index', 'a/b', '..%2Findex', 'index.json']) expect(getDailyPost(id)).toBeNull();
  });
});

describe('writing config', () => {
  it('derives sitemap inclusion from the canonical base', () => {
    expect(isCanonicalOnBinmucker('https://chepsblog.com/article')).toBe(false);
    expect(isCanonicalOnBinmucker('https://www.binmucker.com/blog/daily')).toBe(true);
    expect(dailyCanonicalUrl('abc', 'https://chepsblog.com/article')).toBe('https://chepsblog.com/article/abc');
  });

  it('uses /blog as page 1 and shows dates in US Eastern time', () => {
    expect(dailyListPath(1)).toBe('/blog');
    expect(dailyListPath(2)).toBe('/blog/daily/page/2');
    expect(formatDailyDate('2023-05-17T01:13:26.000Z')).toBe('May 16, 2023');
  });
});

describe('prepareDailyMarkdown', () => {
  it('drops only a leading heading that repeats the title', () => {
    expect(prepareDailyMarkdown('# **Day 24**\n\nHi', 'Day 24').trim()).toBe('Hi');
    expect(prepareDailyMarkdown('# Other\n\nHi', 'Day 24')).toBe('# Other\n\nHi');
  });

  it('turns an embedded link preview into a linked image', () => {
    const image = 'https://miro.medium.com/0*a.jpg';
    expect(prepareDailyMarkdown(`![[https://x.com/a](https://x.com/a) note](${image})`, 't'))
      .toBe(`[![https://x.com/a](${image})](https://x.com/a)\n\nnote`);
    expect(prepareDailyMarkdown(`![Photo by M: [p](https://p.com/1)](${image})`, 't'))
      .toBe(`[![p](${image})](https://p.com/1)\n\nPhoto by M`);
    expect(prepareDailyMarkdown(`![alt](${image})`, 't')).toBe(`![alt](${image})`);
    expect(firstImageUrl(`![alt](${image})`)).toBe(image);
    expect(firstImageUrl('[x](https://x.com/a)')).toBeNull();
  });
});
