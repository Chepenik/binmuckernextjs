import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import { prepareDailyMarkdown } from '@/lib/writing-markdown';

// Server component: posts reach the browser as HTML, with no Markdown parser.
// react-markdown shows raw HTML as text and drops unsafe URL schemes.
const components: Components = {
  // The page title is the only h1.
  h1: ({ children }) => <h2>{children}</h2>,
  a: ({ href, title, children }) => {
    const external = href?.startsWith('http');
    return (
      <a href={href} title={title} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
        {children}
      </a>
    );
  },
  img: ({ src, alt }) => (
    // Hotlinked from Medium on purpose; next/image would proxy and bill every one.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt ?? ''} loading="lazy" decoding="async" />
  ),
};

export function DailyPostContent({ content, title }: { content: string; title: string }) {
  return (
    <div className="article-body">
      <ReactMarkdown components={components}>{prepareDailyMarkdown(content, title)}</ReactMarkdown>
    </div>
  );
}
