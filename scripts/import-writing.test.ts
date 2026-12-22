import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { importWriting, makeExcerpt, parseCreatedAt } from './import-writing.mjs';

const article = (id: string, extra = {}) =>
  JSON.stringify({ id, title: `Day ${id}`, createdAt: '2023-05-17 01:13:26', tags: ['t'], url: '', content: 'Hello there', ...extra }, null, 2);

describe('importWriting', () => {
  let root: string;
  let from: string;
  let out: string;
  const read = (name: string) => fs.readFileSync(path.join(out, name), 'utf8');

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'writing-'));
    from = path.join(root, 'from');
    out = path.join(root, 'out');
    fs.mkdirSync(from);
    fs.writeFileSync(path.join(from, 'a1.json'), article('a1'));
    fs.writeFileSync(path.join(from, 'b2.json'), article('b2', { createdAt: '2024-01-02T00:00:00Z' }));
    fs.writeFileSync(path.join(from, 'sample.json'), article('sample'));
  });
  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  it('copies bytes unchanged and writes the index and manifest', () => {
    expect(importWriting({ from: [from], out })).toMatchObject({ added: 2, excluded: 1, total: 2 });
    expect(read('2023/a1.json')).toBe(article('a1'));
    expect(JSON.parse(read('index.json')).map((e: { id: string }) => e.id)).toEqual(['b2', 'a1']);
    expect(JSON.parse(read('manifest.json')).articles.a1).toBe(createHash('sha256').update(article('a1')).digest('hex'));
  });

  it('is idempotent and never deletes posts missing from the source', () => {
    importWriting({ from: [from], out });
    const before = [read('index.json'), read('manifest.json')];
    fs.rmSync(path.join(from, 'a1.json'));
    expect(importWriting({ from: [from], out })).toMatchObject({ added: 0, unchanged: 1, total: 2 });
    expect([read('index.json'), read('manifest.json')]).toEqual(before);
  });

  it('keeps a differing post unless update is set', () => {
    importWriting({ from: [from], out });
    // Even a changed year must not create a second copy.
    const changed = article('a1', { content: 'Edited', createdAt: '2022-01-01T00:00:00Z' });
    fs.writeFileSync(path.join(from, 'a1.json'), changed);
    expect(importWriting({ from: [from], out }).conflicts).toEqual(['a1']);
    expect(read('2023/a1.json')).toBe(article('a1'));
    expect(importWriting({ from: [from], out, update: true })).toMatchObject({ updated: 1, total: 2 });
    expect(read('2023/a1.json')).toBe(changed);
  });

  it('reports invalid records without storing them', () => {
    fs.writeFileSync(path.join(from, 'bad.json'), article('../evil'));
    fs.writeFileSync(path.join(from, 'broken.json'), '{');
    const result = importWriting({ from: [from], out });
    expect(result.invalid).toHaveLength(2);
    expect(result.total).toBe(2);
  });

  it('refuses a missing source directory before writing', () => {
    expect(() => importWriting({ from: [from, path.join(root, 'typo')], out })).toThrow('Not a directory');
    expect(fs.existsSync(out)).toBe(false);
  });
});

it('reads timestamps without a zone as UTC', () => {
  expect(parseCreatedAt('2023-05-17 01:13:26')?.toISOString()).toBe('2023-05-17T01:13:26.000Z');
  expect(parseCreatedAt('nonsense')).toBeNull();
});

it('makes plain-text excerpts of at most 160 characters', () => {
  const content = '# Day 1\n\n![[https://x.com/a](https://x.com/a)](https://miro.medium.com/a.jpg)\n\n**Bold** [link](https://x.com) snake_case https://a.b/c end';
  expect(makeExcerpt(content, 'Day 1')).toBe('Bold link snake_case end');
  expect(makeExcerpt('word '.repeat(100), 't').length).toBeLessThanOrEqual(160);
});
