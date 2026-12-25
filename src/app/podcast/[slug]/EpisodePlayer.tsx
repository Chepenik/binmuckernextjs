'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { episodeThumbnail, youtubeUrl, type PodcastChapter } from '@/lib/podcast-config';

interface EpisodePlayerProps {
  youtubeId: string;
  title: string;
  chapters: PodcastChapter[];
}

function clock(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = String(seconds % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}

/** Nothing loads from YouTube's player until someone presses play or picks a chapter. */
export function EpisodePlayer({ youtubeId, title, chapters }: EpisodePlayerProps) {
  const [start, setStart] = useState<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  function playFrom(seconds: number) {
    setStart(seconds);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    frameRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  }

  return (
    <>
      <div ref={frameRef} className="episode-frame">
        {start === null ? (
          <button type="button" onClick={() => setStart(0)} aria-label={`Play: ${title}`}>
            <Image src={episodeThumbnail(youtubeId)} alt="" fill priority sizes="(max-width: 800px) 100vw, 760px" />
            <span className="episode-play" aria-hidden="true"><Play size={26} fill="currentColor" /></span>
          </button>
        ) : (
          <iframe
            key={start}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&start=${start}`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        )}
      </div>

      {chapters.length > 0 && (
        <details className="episode-chapters ui-card">
          <summary>
            Jump to a chapter <span>{chapters.length}</span>
          </summary>
          <ol>
            {chapters.map((chapter) => (
              <li key={chapter.start}>
                <a
                  href={youtubeUrl(youtubeId, chapter.start)}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                    event.preventDefault();
                    playFrom(chapter.start);
                  }}
                >
                  <time>{clock(chapter.start)}</time>
                  <span>{chapter.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </details>
      )}
    </>
  );
}
