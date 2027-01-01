/** Cap HTML passed to cheerio to limit CPU exposure from pathological DOM trees (domutils). */
export const MAX_HTML_BYTES = 2 * 1024 * 1024; // 2 MB

/**
 * Read an HTML response body with a hard size cap.
 * - Throws when Content-Length alone exceeds the cap (reject early, no body download).
 * - Otherwise streams the body and truncates once the cap is hit (cancels the reader),
 *   then returns the truncated string for parsing. Callers tolerate partial HTML well
 *   (SEO signals live in the document head), while a hard throw on stream overflow
 *   would discard useful data; scrapeWebsite already absorbs full scrape failures.
 */
export async function readHtmlBody(
  response: Response,
  maxBytes: number = MAX_HTML_BYTES,
): Promise<string> {
  const contentLengthHeader = response.headers.get('content-length');
  if (contentLengthHeader != null) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > maxBytes) {
      throw new Error(`HTML response exceeds ${maxBytes} byte limit (Content-Length: ${contentLength})`);
    }
  }

  if (!response.body) {
    const text = await response.text();
    const bytes = new TextEncoder().encode(text);
    if (bytes.byteLength > maxBytes) {
      return new TextDecoder('utf-8').decode(bytes.subarray(0, maxBytes));
    }
    return text;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8');
  const chunks: string[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        chunks.push(decoder.decode());
        break;
      }

      if (totalBytes + value.byteLength > maxBytes) {
        const allowed = maxBytes - totalBytes;
        if (allowed > 0) {
          chunks.push(decoder.decode(value.subarray(0, allowed), { stream: false }));
        }
        await reader.cancel();
        break;
      }

      totalBytes += value.byteLength;
      chunks.push(decoder.decode(value, { stream: true }));
    }
  } catch (error) {
    try {
      await reader.cancel();
    } catch {
      // ignore cancel failures after a read error
    }
    throw error;
  }

  return chunks.join('');
}
