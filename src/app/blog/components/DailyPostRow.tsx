import Link from 'next/link';
import { dailyPath, formatDailyDate } from '@/lib/writing-config';

export interface DailyPostRowProps {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  readingTime: number;
}

export function DailyPostRow({ id, title, date, excerpt, readingTime }: DailyPostRowProps) {
  return (
    <article>
      {/* No prefetch: a list page should not download posts nobody opened. */}
      <Link href={dailyPath(id)} prefetch={false} className="daily-row">
        <div className="article-meta">
          <time dateTime={date}>{formatDailyDate(date)}</time>
          <span aria-hidden="true">·</span>
          <span>{readingTime} min read</span>
        </div>
        <h3>{title}</h3>
        <p>{excerpt}</p>
      </Link>
    </article>
  );
}
