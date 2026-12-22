import Link from 'next/link';
import { getDailyIndex, getDailyPage, getDailyPageCount } from '@/lib/writing';
import { dailyListPath } from '@/lib/writing-config';
import { DailyPostRow } from './DailyPostRow';
import { WritingSearch } from './WritingSearch';

/** First, last, and the pages around the current one; null marks a gap. */
function pageWindow(current: number, total: number): (number | null)[] {
  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);
  return pages.flatMap((page, i) => (i > 0 && page - pages[i - 1] > 1 ? [null, page] : [page]));
}

function Pagination({ page }: { page: number }) {
  const total = getDailyPageCount();
  if (total === 1) return null;

  return (
    <nav className="daily-pagination" aria-label="Daily writing pages">
      {page > 1 && <Link href={dailyListPath(page - 1)} prefetch={false} rel="prev" className="ui-button-secondary">Newer</Link>}
      <div>
        {pageWindow(page, total).map((item, i) =>
          item === null ? (
            <span key={`gap-${i}`} aria-hidden="true">…</span>
          ) : (
            <Link
              key={item}
              href={dailyListPath(item)}
              prefetch={false}
              aria-label={`Page ${item}`}
              aria-current={item === page ? 'page' : undefined}
            >
              {item}
            </Link>
          ))}
      </div>
      {page < total && <Link href={dailyListPath(page + 1)} prefetch={false} rel="next" className="ui-button-secondary">Older</Link>}
    </nav>
  );
}

export function DailyPosts({ page }: { page: number }) {
  const posts = getDailyPage(page) ?? [];

  return (
    <section aria-labelledby="daily-writing">
      <div className="ui-section-heading">
        <div>
          <p className="route-eyebrow">Every day, in public</p>
          <h2 id="daily-writing">Daily writing</h2>
        </div>
        <p>{getDailyIndex().length.toLocaleString('en-US')} posts</p>
      </div>
      <WritingSearch>
        <div className="ui-card daily-list">
          {posts.map((post) => (
            <DailyPostRow
              key={post.id}
              id={post.id}
              title={post.title}
              date={post.date}
              excerpt={post.excerpt}
              readingTime={post.readingTime}
            />
          ))}
        </div>
        <Pagination page={page} />
      </WritingSearch>
    </section>
  );
}
