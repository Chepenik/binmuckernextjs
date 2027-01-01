jest.mock('cheerio', () => ({
  load: jest.fn(),
}));

import { TextDecoder, TextEncoder } from 'util';
import * as cheerio from 'cheerio';
import { MAX_HTML_BYTES, readHtmlBody } from './scraper-html-body';
import { scrapeHtml } from './scraper-html';

const loadMock = cheerio.load as unknown as jest.Mock;

function encode(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}

function mockCheerioFromHtml(source: string) {
  const title = source.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '';
  const metaDescription = source.match(/name="description"\s+content="([^"]*)"/i)?.[1]
    ?? source.match(/content="([^"]*)"\s+name="description"/i)?.[1]
    ?? undefined;
  const h1Count = (source.match(/<h1[\s>]/gi) || []).length;

  const selection = (overrides: Record<string, unknown> = {}) => ({
    text: () => title,
    attr: (name: string) => (name === 'content' ? metaDescription : undefined),
    first() {
      return this;
    },
    each() {
      return this;
    },
    length: 0,
    ...overrides,
  });

  return (selector: string) => {
    if (selector === 'title') return selection();
    if (selector === 'meta[name="description"]') return selection();
    if (selector.startsWith('meta[property=')) return selection({ attr: () => undefined });
    if (selector === 'script[type="application/ld+json"]') return selection();
    if (selector === 'h1') return selection({ length: h1Count });
    if (selector === 'h2' || selector === 'h3') return selection({ length: 0 });
    if (selector === 'img') return selection({ length: 0 });
    if (selector === 'a[href]') return selection();
    return selection();
  };
}

function mockStreamResponse(options: {
  chunks: Uint8Array[];
  contentLength?: number | null;
  status?: number;
}) {
  const { chunks, contentLength = null, status = 200 } = options;
  let index = 0;
  const cancel = jest.fn(async () => undefined);

  const reader = {
    read: jest.fn(async () => {
      if (index >= chunks.length) {
        return { done: true as const, value: undefined };
      }
      const value = chunks[index++];
      return { done: false as const, value };
    }),
    cancel,
  };

  const headers = new Headers();
  if (contentLength != null) {
    headers.set('content-length', String(contentLength));
  }

  return {
    ok: status >= 200 && status < 300,
    status,
    headers,
    body: {
      getReader: jest.fn(() => reader),
    },
    text: async () => new TextDecoder('utf-8').decode(
      chunks.reduce((acc, chunk) => {
        const next = new Uint8Array(acc.length + chunk.length);
        next.set(acc, 0);
        next.set(chunk, acc.length);
        return next;
      }, new Uint8Array()),
    ),
    reader,
    cancel,
  };
}

describe('HTML size cap', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.clearAllMocks();
  });

  it('returns/parses the full body when under the size cap', async () => {
    const html = '<html><head><title>Under cap</title><meta name="description" content="desc"></head><body><h1>One</h1></body></html>';
    const response = mockStreamResponse({
      chunks: [encode(html)],
      contentLength: encode(html).byteLength,
    });

    await expect(readHtmlBody(response as unknown as Response, MAX_HTML_BYTES)).resolves.toBe(html);

    global.fetch = jest.fn().mockResolvedValue(
      mockStreamResponse({
        chunks: [encode(html)],
        contentLength: encode(html).byteLength,
      }),
    );
    loadMock.mockImplementation((source: string) => mockCheerioFromHtml(source));

    const result = await scrapeHtml('https://example.com/page');
    expect(result.title).toBe('Under cap');
    expect(result.metaDescription).toBe('desc');
    expect(result.headings.h1Count).toBe(1);
    expect(result.isHttps).toBe(true);
  });

  it('rejects early when Content-Length exceeds the cap', async () => {
    const response = mockStreamResponse({
      chunks: [encode('<html></html>')],
      contentLength: MAX_HTML_BYTES + 1,
    });

    await expect(readHtmlBody(response as unknown as Response, MAX_HTML_BYTES)).rejects.toThrow(
      /exceeds .* byte limit \(Content-Length/,
    );
    expect(response.body.getReader).not.toHaveBeenCalled();

    global.fetch = jest.fn().mockResolvedValue(
      mockStreamResponse({
        chunks: [encode('<html><title>Too big</title></html>')],
        contentLength: MAX_HTML_BYTES + 100,
      }),
    );

    await expect(scrapeHtml('https://example.com/huge')).rejects.toThrow(/Content-Length/);
    expect(loadMock).not.toHaveBeenCalled();
  });

  it('truncates a streamed body without Content-Length, cancels the reader, then parses', async () => {
    const maxBytes = 64;
    const response = mockStreamResponse({
      chunks: [encode('a'.repeat(40)), encode('b'.repeat(40)), encode('c'.repeat(40))],
      contentLength: null,
    });

    const truncated = await readHtmlBody(response as unknown as Response, maxBytes);
    expect(new TextEncoder().encode(truncated).byteLength).toBe(maxBytes);
    expect(truncated).toBe('a'.repeat(40) + 'b'.repeat(24));
    expect(response.cancel).toHaveBeenCalledTimes(1);

    const head = '<html><head><title>Truncated Page</title></head><body>';
    const filler = 'x'.repeat(MAX_HTML_BYTES);
    const streamResponse = mockStreamResponse({
      chunks: [encode(head), encode(filler), encode('</body></html>')],
      contentLength: null,
    });
    global.fetch = jest.fn().mockResolvedValue(streamResponse);
    loadMock.mockImplementation((source: string) => {
      expect(new TextEncoder().encode(source).byteLength).toBe(MAX_HTML_BYTES);
      return mockCheerioFromHtml(source);
    });

    const result = await scrapeHtml('https://example.com/stream');
    expect(result.title).toBe('Truncated Page');
    expect(streamResponse.cancel).toHaveBeenCalled();
    expect(loadMock).toHaveBeenCalledTimes(1);
  });
});
