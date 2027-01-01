/**
 * The two small things the content script remembers between page loads: the last
 * broadcast language seen per channel, and the compose hint's counter.
 *
 * They live here, in storage the worker alone can reach. Content scripts are denied
 * storage.local (see restrictStorageAccess), and every value is checked on the way in
 * because the sender is the least trusted context the extension has.
 */

import { isSupportedLang, normalizeLang } from '~/shared/languages';

const HINT_KEY = 'kt.composeInsertHintDone';
const LANGS_KEY = 'kt.lastlang.v2';
/** Channels remembered. The oldest write goes first, so the record cannot grow for ever. */
export const LASTLANG_MAX = 200;

const SLUG = /^(videos\/)?[\w-]{1,40}$/;
const LANG = /^[a-z]{2,3}(-[a-z0-9]{2,8})?$/i;

/** Pairs, not an object: a login made of digits would be moved to the front by the engine. */
type LastLangs = [slug: string, lang: string][];

/** Earlier builds stored an object under the same key: still read. */
const pairs = (raw: unknown): LastLangs =>
  (Array.isArray(raw) ? (raw as unknown[]) : Object.entries((raw ?? {}) as Record<string, unknown>)).filter(
    // What is not a pair goes: one damaged entry made every read and write throw.
    (e): e is LastLangs[number] => Array.isArray(e) && typeof e[0] === 'string' && typeof e[1] === 'string',
  );

export async function getHint(): Promise<number | boolean | undefined> {
  const v = (await chrome.storage.local.get(HINT_KEY))[HINT_KEY] as unknown;
  return v === true || (typeof v === 'number' && Number.isInteger(v)) ? v : undefined;
}

export async function setHint(value: unknown): Promise<boolean> {
  if (!(value === true || (typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 99))) return false;
  await chrome.storage.local.set({ [HINT_KEY]: value });
  return true;
}

export async function getLastLang(slug: unknown): Promise<string | undefined> {
  if (typeof slug !== 'string' || !SLUG.test(slug)) return undefined;
  // The per-channel keys of earlier builds are read as a fallback, never written again.
  const legacy = `kt.lastlang.${slug}`;
  const got = await chrome.storage.local.get([LANGS_KEY, legacy]);
  const v: unknown = pairs(got[LANGS_KEY]).find((e) => e[0] === slug)?.[1] ?? got[legacy];
  return typeof v === 'string' && LANG.test(v) ? v : undefined;
}

/** One write at a time: two tabs setting different channels used to lose one entry. */
let lastLangQueue: Promise<unknown> = Promise.resolve();

export function setLastLang(slug: unknown, lang: unknown): Promise<boolean> {
  const run = lastLangQueue.then(() => writeLastLang(slug, lang));
  lastLangQueue = run.catch(() => undefined);
  return run;
}

async function writeLastLang(slug: unknown, lang: unknown): Promise<boolean> {
  if (typeof slug !== 'string' || !SLUG.test(slug) || typeof lang !== 'string' || !LANG.test(lang) || !isSupportedLang(normalizeLang(lang))) return false;
  const entries = pairs((await chrome.storage.local.get(LANGS_KEY))[LANGS_KEY]);
  // Sent on every channel load: the same answer as the newest one held needs no write.
  const last = entries.at(-1);
  if (last?.[0] === slug && last[1] === lang) return true;
  const list: LastLangs = [...entries.filter((e) => e[0] !== slug), [slug, lang]];
  await chrome.storage.local.set({ [LANGS_KEY]: list.slice(-LASTLANG_MAX) });
  await chrome.storage.local.remove?.(`kt.lastlang.${slug}`);
  return true;
}
