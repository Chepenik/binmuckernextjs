'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { DailyPostRow, type DailyPostRowProps } from './DailyPostRow';

interface SearchEntry extends DailyPostRowProps {
  tags: string[];
  haystack: string;
}

const MAX_RESULTS = 40;

async function fetchIndex(): Promise<SearchEntry[]> {
  const response = await fetch('/blog/search-index.json');
  if (!response.ok) throw new Error(`Search index returned ${response.status}`);
  const posts = (await response.json()) as Omit<SearchEntry, 'haystack'>[];
  return posts.map((post) => ({
    ...post,
    haystack: `${post.title} ${post.tags.join(' ')} ${post.excerpt}`.toLowerCase(),
  }));
}

/** Shows search results in place of its children while there is a query. */
export function WritingSearch({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const requested = useRef(false);

  const loadIndex = () => {
    if (requested.current) return;
    requested.current = true;
    setFailed(false);
    fetchIndex().then(setEntries, () => {
      requested.current = false; // the next focus or keystroke tries again
      setFailed(true);
    });
  };

  const words = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const matches = useMemo(
    () => (words.length && entries ? entries.filter((e) => words.every((word) => e.haystack.includes(word))) : []),
    [entries, words],
  );

  let status = '';
  if (words.length) {
    if (failed) status = 'Search could not load. Type again to retry.';
    else if (!entries) status = 'Loading the archive…';
    else if (matches.length > MAX_RESULTS) status = `${matches.length} matches, newest ${MAX_RESULTS} shown`;
    else status = `${matches.length} ${matches.length === 1 ? 'match' : 'matches'}`;
  }

  return (
    <>
      <div className="ui-card daily-search">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onFocus={loadIndex}
          onChange={(event) => {
            loadIndex();
            setQuery(event.target.value);
          }}
          placeholder="Search titles, topics, and opening lines"
          aria-label="Search daily writing"
        />
        {query && (
          <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>
        )}
      </div>
      <p className="daily-search-status" role="status">{status}</p>

      {words.length === 0 ? children : matches.length > 0 && (
        <div className="ui-card daily-list">
          {matches.slice(0, MAX_RESULTS).map(({ id, title, date, excerpt, readingTime }) => (
            <DailyPostRow key={id} id={id} title={title} date={date} excerpt={excerpt} readingTime={readingTime} />
          ))}
        </div>
      )}
    </>
  );
}
