import Link from 'next/link';
import { ArrowUpRight, Gamepad2, Mic, PenLine, UserRound, type LucideIcon } from 'lucide-react';
import { getEpisodes } from '@/lib/podcast';
import { episodePath } from '@/lib/podcast-config';
import { getDailyIndex } from '@/lib/writing';
import { dailyPath } from '@/lib/writing-config';

interface Suggestion {
  icon: LucideIcon;
  label: string;
  title: string;
  href: string;
}

/** Where to go after finishing a post or an episode. */
export function KeepExploring({ from }: { from: 'writing' | 'podcast' }) {
  const episode = getEpisodes()[0];
  const post = getDailyIndex()[0];

  const suggestions: Suggestion[] = [
    from === 'writing'
      ? { icon: Mic, label: `Latest podcast, with ${episode.guest}`, title: episode.title, href: episodePath(episode.slug) }
      : { icon: PenLine, label: 'Latest daily post', title: `${post.title}: ${post.excerpt}`, href: dailyPath(post.id) },
    { icon: Gamepad2, label: 'Play something I built', title: 'RyRacer, a 3D combat racer in your browser', href: 'https://ryracer.com' },
    { icon: UserRound, label: 'New here?', title: 'Meet Conor and see what else he makes', href: '/about' },
  ];

  return (
    <section className="keep-exploring" aria-labelledby="keep-exploring-title">
      <h2 id="keep-exploring-title">Keep exploring</h2>
      <div className="ui-card">
        {suggestions.map(({ icon: Icon, label, title, href }) => {
          const content = (
            <>
              <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
              <span>
                <small>{label}</small>
                <strong>{title}</strong>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </>
          );
          return href.startsWith('http') ? (
            <a key={href} href={href} target="_blank" rel="noopener">{content}</a>
          ) : (
            <Link key={href} href={href} prefetch={false}>{content}</Link>
          );
        })}
      </div>
    </section>
  );
}
