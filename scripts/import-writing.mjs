// Copies Conor's daily posts into content/writing/<year>/<id>.json, byte for byte,
// then rebuilds content/writing/index.json (list metadata) and manifest.json
// (sha256 per article, for comparing this copy with the one behind chepsblog.com).
//
//   node scripts/import-writing.mjs --from <dir> [--from <dir>] [--update]
//
// Safe to re-run. Never deletes. A stored article that differs from the source is
// reported and left alone unless --update is passed.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ID_PATTERN = /^[A-Za-z0-9_-]+$/;
const YEAR_PATTERN = /^\d{4}$/;
const EXCLUDED_IDS = new Set(['sample']); // demo record shipped with the archive viewer
const EXCERPT_LENGTH = 160;
const WORDS_PER_MINUTE = 200;

/** Timestamps without a zone ("2023-05-17 01:13:26") are UTC, like the rest of the export. */
export function parseCreatedAt(value) {
  const text = String(value ?? '').trim();
  const zoneless = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}:\d{2}(?:\.\d+)?)$/.exec(text);
  const date = new Date(zoneless ? `${zoneless[1]}T${zoneless[2]}Z` : text);
  return Number.isNaN(date.getTime()) ? null : date;
}

const comparable = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

export function makeExcerpt(content, title) {
  const text = content
    .replace(/^\s*#\s+(.+)\n?/, (line, heading) => (comparable(heading) === comparable(title) ? '' : line))
    .replace(/^```[\s\S]*?^```/gm, ' ')
    // Images whose description contains a link (embedded tweets, articles).
    .replace(/!\[[^[\]\n]*\[[^\]\n]*\]\([^)\s]+\)[^\]\n]*\]\([^)\n]*\)/g, ' ')
    // Images, plus the italic caption that repeats their description.
    .replace(/!\[([^\]]*)\]\([^)\n]*\)(?:\s*\*([^*\n]+)\*)?/g, (_, alt, caption) =>
      caption && caption.trim() !== alt.trim() ? ` ${caption}` : ' ')
    .replace(/\[([^\]]*)\]\([^)\n]*\)/g, '$1')
    .replace(/<\/?[a-z][^>\n]*>/gi, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/^\s*(?:#{1,6}|>|[-*+]|\d+\.)\s+/gm, '')
    .replace(/^\s*(?:[-*_]\s*){3,}$/gm, ' ')
    .replace(/\\([\\`*_{}[\]()#+\-.!>~|])/g, '$1')
    .replace(/[*`]+|(?<!\w)_+|_+(?!\w)/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length <= EXCERPT_LENGTH) return text;
  const cut = Array.from(text).slice(0, EXCERPT_LENGTH - 1).join('');
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.]+$/, '')}…`;
}

function parseArticle(raw) {
  const article = JSON.parse(raw);
  if (typeof article?.id !== 'string' || !ID_PATTERN.test(article.id)) throw new Error('invalid id');
  if (typeof article.title !== 'string' || !article.title.trim()) throw new Error('missing title');
  if (typeof article.content !== 'string') throw new Error('missing content');
  const created = parseCreatedAt(article.createdAt);
  if (!created) throw new Error('invalid createdAt');
  return { article, created };
}

/** id -> { year, file } for everything already stored. */
function readStore(out) {
  const store = new Map();
  if (!fs.existsSync(out)) return store;
  for (const year of fs.readdirSync(out).filter((name) => YEAR_PATTERN.test(name)).sort()) {
    for (const name of fs.readdirSync(path.join(out, year))) {
      if (!name.endsWith('.json')) continue;
      const id = name.slice(0, -5);
      if (store.has(id)) throw new Error(`Article ${id} is stored under two years`);
      store.set(id, { year, file: path.join(out, year, name) });
    }
  }
  return store;
}

function indexEntry(raw, id, year) {
  const { article, created } = parseArticle(raw);
  if (article.id !== id) throw new Error(`Stored file ${year}/${id}.json contains id ${article.id}`);
  const words = article.content.split(/\s+/).filter(Boolean).length;
  const minutes = Number(article.readingTime) || words / WORDS_PER_MINUTE;
  return {
    id,
    title: article.title.trim(),
    date: created.toISOString(),
    tags: Array.isArray(article.tags) ? article.tags.filter((tag) => typeof tag === 'string') : [],
    excerpt: makeExcerpt(article.content, article.title),
    readingTime: Math.max(1, Math.round(minutes)),
    year,
  };
}

function rebuildIndex(out) {
  const entries = [];
  const hashes = [];
  for (const [id, { year, file }] of readStore(out)) {
    const raw = fs.readFileSync(file);
    entries.push(indexEntry(raw.toString('utf8'), id, year));
    hashes.push([id, createHash('sha256').update(raw).digest('hex')]);
  }
  entries.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
  hashes.sort(([a], [b]) => (a < b ? -1 : 1));

  // One record per line keeps git diffs readable.
  fs.writeFileSync(path.join(out, 'index.json'), `[\n${entries.map((e) => JSON.stringify(e)).join(',\n')}\n]\n`);
  const lines = hashes.map(([id, hash]) => `    ${JSON.stringify(id)}: "${hash}"`).join(',\n');
  fs.writeFileSync(
    path.join(out, 'manifest.json'),
    `{\n  "algorithm": "sha256",\n  "count": ${hashes.length},\n  "articles": {\n${lines}\n  }\n}\n`,
  );
  return entries.length;
}

export function importWriting({ from, out, update = false }) {
  const result = { added: 0, unchanged: 0, updated: 0, excluded: 0, conflicts: [], invalid: [], total: 0 };
  // Check every source up front, so a typo cannot leave a half-finished import.
  for (const dir of from) {
    if (!fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory()) throw new Error(`Not a directory: ${dir}`);
  }
  fs.mkdirSync(out, { recursive: true });
  const store = readStore(out);

  for (const dir of from) {
    for (const name of fs.readdirSync(dir).filter((file) => file.endsWith('.json')).sort()) {
      const source = path.join(dir, name);
      const raw = fs.readFileSync(source);
      let parsed;
      try {
        parsed = parseArticle(raw.toString('utf8'));
      } catch (error) {
        result.invalid.push(`${source}: ${error.message}`);
        continue;
      }

      const { id } = parsed.article;
      if (EXCLUDED_IDS.has(id)) {
        result.excluded += 1;
        continue;
      }

      const stored = store.get(id);
      if (!stored) {
        const year = String(parsed.created.getUTCFullYear());
        const file = path.join(out, year, `${id}.json`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, raw, { flag: 'wx' });
        store.set(id, { year, file });
        result.added += 1;
      } else if (raw.equals(fs.readFileSync(stored.file))) {
        result.unchanged += 1;
      } else if (update) {
        fs.writeFileSync(stored.file, raw);
        result.updated += 1;
      } else {
        result.conflicts.push(id);
      }
    }
  }

  result.total = rebuildIndex(out);
  return result;
}

function main(argv) {
  const from = [];
  let update = false;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--from' && argv[i + 1]) from.push(path.resolve(argv[(i += 1)]));
    else if (argv[i] === '--update') update = true;
    else throw new Error(`Unexpected argument: ${argv[i]}`);
  }
  if (from.length === 0) throw new Error('Usage: node scripts/import-writing.mjs --from <dir> [--from <dir>] [--update]');

  const result = importWriting({ from, out: path.resolve('content/writing'), update });
  console.log(
    `added ${result.added}, updated ${result.updated}, unchanged ${result.unchanged}, ` +
    `differing (kept) ${result.conflicts.length}, excluded ${result.excluded}, invalid ${result.invalid.length}, total ${result.total}`,
  );
  if (result.conflicts.length) console.warn(`Differ from the stored copy; pass --update to replace: ${result.conflicts.join(', ')}`);
  if (result.invalid.length) {
    console.error(`Skipped:\n  ${result.invalid.join('\n  ')}`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && path.basename(process.argv[1]) === 'import-writing.mjs') {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
