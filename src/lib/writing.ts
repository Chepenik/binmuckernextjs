import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { tagsFor } from './tags';
import { DAILY_PAGE_SIZE } from './writing-config';

// Daily posts imported by scripts/import-writing.mjs. Lists use only index.json;
// a post page additionally reads that one post's file.
const WRITING_DIR = path.join(process.cwd(), 'content', 'writing');
const ID_PATTERN = /^[A-Za-z0-9_-]+$/;

export interface DailyPostMeta {
  id: string;
  title: string;
  /** ISO 8601, UTC */
  date: string;
  tags: string[];
  excerpt: string;
  /** Whole minutes */
  readingTime: number;
  /** Folder the post is stored in */
  year: string;
}

export interface DailyPost extends DailyPostMeta {
  content: string;
  /** Where the post was first published, when that is an https URL */
  sourceUrl: string | null;
  newer: DailyPostMeta | null;
  older: DailyPostMeta | null;
}

let cachedIndex: DailyPostMeta[] | undefined;

/** Every post's metadata, newest first. */
export function getDailyIndex(): DailyPostMeta[] {
  cachedIndex ??= (
    JSON.parse(fs.readFileSync(path.join(WRITING_DIR, 'index.json'), 'utf8')) as DailyPostMeta[]
  ).map((post) => ({ ...post, tags: tagsFor(post.id, post.tags) }));
  return cachedIndex;
}

export function getDailyPageCount(): number {
  return Math.max(1, Math.ceil(getDailyIndex().length / DAILY_PAGE_SIZE));
}

/** Posts on a 1-based page, or null when there is no such page. */
export function getDailyPage(page: number): DailyPostMeta[] | null {
  if (!Number.isInteger(page) || page < 1 || page > getDailyPageCount()) return null;
  return getDailyIndex().slice((page - 1) * DAILY_PAGE_SIZE, page * DAILY_PAGE_SIZE);
}

export function getDailyPost(id: string): DailyPost | null {
  if (!ID_PATTERN.test(id)) return null;
  const index = getDailyIndex();
  const position = index.findIndex((post) => post.id === id);
  if (position === -1) return null;

  const meta = index[position];
  const file = path.join(WRITING_DIR, meta.year, `${meta.id}.json`);
  const article = JSON.parse(fs.readFileSync(file, 'utf8')) as { content: string; url?: unknown };

  return {
    ...meta,
    content: article.content,
    sourceUrl: typeof article.url === 'string' && article.url.startsWith('https://') ? article.url : null,
    newer: index[position - 1] ?? null,
    older: index[position + 1] ?? null,
  };
}
