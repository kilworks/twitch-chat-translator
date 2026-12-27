// The repository is public: a tracked probe report must not hold chat text or author names.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';

const dir = mkdtempSync(path.join(tmpdir(), 'viewer-data-'));
afterAll(() => rmSync(dir, { recursive: true, force: true }));

const check = (...files: string[]) =>
  execFileSync(process.execPath, ['scripts/viewer-data.mjs', ...files], {
    encoding: 'utf8',
    stdio: 'pipe',
  });

const report = (name: string, body: unknown) => {
  const file = path.join(dir, name);
  writeFileSync(file, JSON.stringify(body));
  return file;
};

describe('tracked probe reports', () => {
  it('hold no chat content', () => {
    expect(check()).toContain(' 0 with chat content');
  });

  it.each([
    ['row text', { describe: { textSamples: ['invented_name: hello'] } }],
    ['row markup', { describe: { rowHtml: ['<li></li>'] } }],
    ['translated lines', { cells: [{ sample: ['hello'] }] }],
    ['a row label in a DOM path', { path: 'div[aria-label="invented_name: hello"] > p' }],
    ['an author in a key', { rowAttrs: { 'data-a-user=invented_name': 3 } }],
    ['a chat line in a list', { lines: ['PRIVMSG #invented :hi'] }],
    ['a row label holding a bracket', { path: 'div[aria-label="invented_name: a "] b"] > p' }],
    ['markup elsewhere', { note: '<span data-a-user="invented_name">x</span>' }],
    [
      'a login that only looks like a bot',
      { botAuthors: [{ login: 'invented_bot', known: false }] },
    ],
  ])('are refused with %s', (_, body) => {
    expect(() => check(report('bad.json', body))).toThrow(/with chat content/);
  });

  it('are not called clean by --write when it cannot strip them', () => {
    const file = path.join(dir, 'page.html');
    writeFileSync(file, '<html></html>');
    expect(() => check('--write', file)).toThrow(/cannot strip/);
  });

  it('keep their measures and established bots', () => {
    const clean = {
      path: 'div[aria-label="Chat messages"]',
      describe: { rowCount: 3 },
      botAuthors: [{ login: 'nightbot', known: true }],
    };
    expect(check(report('good.json', clean))).toContain(' 0 with chat content');
  });
});
