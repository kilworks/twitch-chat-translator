/**
 * Probe reports under .agent/RECON are tracked in a public repository: they hold measures,
 * never what somebody wrote in a chat nor who wrote it.
 *
 *   node scripts/viewer-data.mjs            fails on a tracked report that holds either
 *   node scripts/viewer-data.mjs --write    strips them from the tracked reports
 *   node scripts/viewer-data.mjs FILE...    checks those files instead
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

/** Fields the probes filled with chat rows, their text or their translation. */
const TEXT_KEYS = new Set(['rowHtml', 'textSamples', 'sampleText', 'sample']);
/** Markup of a chat row naming its author, or a raw IRC line, under any other key. */
const AUTHOR = /data-a-user=|data-user=|chat-author__display-name|chat-line__username|PRIVMSG #/;

/** In a key only the attribute with its value names someone: class names are measures. */
const AUTHOR_KEY = /data-a-user=|data-user=/;

/** A DOM path quotes the aria-label of each ancestor; on a row that label is its text. */
// It ends at the `"]` the next step of the path follows: a message may hold `"]` itself.
const ROW_LABEL = /\[aria-label="(?!Chat messages")[\s\S]*?"\](?=$|\.|\[| > )/g;

/** Removes chat content from a parsed report and returns where it was found. */
export function strip(node, path = '', found = []) {
  if (Array.isArray(node)) {
    for (let i = node.length - 1; i >= 0; i--) {
      if (typeof node[i] === 'string' && AUTHOR.test(node[i])) {
        found.push(`${path}[${i}]`);
        node.splice(i, 1);
      } else strip(node[i], `${path}[${i}]`, found);
    }
  } else if (node && typeof node === 'object') {
    for (const [key, value] of Object.entries(node)) {
      const at = `${path}.${key}`;
      if (
        TEXT_KEYS.has(key) ||
        AUTHOR_KEY.test(key) ||
        (typeof value === 'string' && AUTHOR.test(value))
      ) {
        found.push(at);
        delete node[key];
      } else if (typeof value === 'string' && value.search(ROW_LABEL) >= 0) {
        found.push(at);
        node[key] = value.replace(ROW_LABEL, '');
      } else if (key === 'botAuthors' && value.some((a) => !a.known)) {
        // Only an established bot is named: any other login ending in "bot" is a person.
        found.push(at);
        node[key] = value.filter((a) => a.known);
      } else strip(value, at, found);
    }
  }
  return found;
}

const args = process.argv.slice(2);
const write = args.includes('--write');
const named = args.filter((a) => a !== '--write');
const files = named.length
  ? named
  : execFileSync('git', ['ls-files', '-z', '.agent/RECON'], { encoding: 'utf8' })
      .split('\0')
      .filter(Boolean);
if (!files.length) {
  console.error('no report to read: a check that read nothing must not pass');
  process.exit(1);
}

let bad = 0;
let unfixable = 0;
for (const file of files) {
  if (/\.(png|jpe?g)$/.test(file)) continue;
  const text = readFileSync(file, 'utf8');
  if (!file.endsWith('.json')) {
    if (file.endsWith('.html') || AUTHOR.test(text)) {
      unfixable++;
      console.error(`${file}: a page capture or a chat line, --write cannot strip it`);
    }
    continue;
  }
  const report = JSON.parse(text.replace(/^﻿/, ''));
  const found = strip(report);
  if (!found.length) continue;
  bad++;
  if (write)
    writeFileSync(file, JSON.stringify(report, null, 1) + (text.endsWith('\n') ? '\n' : ''));
  else console.error(`${file}: ${found.length} field(s) with chat content, first ${found[0]}`);
}
const hits = write ? bad : bad + unfixable;
console.log(`${files.length} files read, ${hits} ${write ? 'cleaned' : 'with chat content'}`);
process.exit(unfixable || (bad && !write) ? 1 : 0);
