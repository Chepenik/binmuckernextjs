import { getDailyIndex } from '@/lib/writing';

// Fetched by WritingSearch only once someone focuses the search field.
export const dynamic = 'force-static';

export function GET() {
  return Response.json(
    getDailyIndex().map(({ id, title, date, tags, excerpt, readingTime }) => ({ id, title, date, tags, excerpt, readingTime })),
  );
}
