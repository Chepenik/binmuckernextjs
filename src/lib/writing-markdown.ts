const comparable = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

/**
 * Presentation-only clean-up of the Medium export; stored files are never changed.
 * - Drops a leading "# Title" line, since the page already has the title as its h1.
 * - The export writes link previews as ![before [text](link) after](image), which Markdown
 *   reads as an image and loses the link. Turn them into a linked image.
 */
export function prepareDailyMarkdown(content: string, title: string): string {
  return content
    .replace(/^\s*#\s+(.+)\n?/, (line, heading: string) =>
      comparable(heading) === comparable(title) ? '' : line)
    .replace(
      /!\[([^[\]\n]*)\[([^\]\n]*)\]\(([^)\s]+)\)([^\]\n]*)\]\((https?:\/\/[^)\s]+)\)/g,
      (_, before: string, text: string, link: string, after: string, image: string) => {
        const caption = `${before}${after}`.replace(/[*_]/g, '').replace(/^[\s:]+|[\s:]+$/g, '');
        return `[![${text}](${image})](${link})${caption ? `\n\n${caption}` : ''}`;
      },
    );
}

/** First Medium-hosted image, for social cards. */
export function firstImageUrl(content: string): string | null {
  return /\]\((https:\/\/(?:miro\.medium\.com|cdn-images-1\.medium\.com)\/[^)\s]+)\)/.exec(content)?.[1] ?? null;
}
