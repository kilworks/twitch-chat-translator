/** What a page hands the worker to remember, and what the worker hands back from a damaged record. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getHint, getLastLang, setHint, setLastLang } from './memo';

let store: Record<string, unknown>;

beforeEach(() => {
  store = {};
  vi.stubGlobal('chrome', {
    storage: {
      local: {
        get: async (keys: string | string[]) => Object.fromEntries([keys].flat().filter((k) => k in store).map((k) => [k, store[k]])),
        set: async (o: Record<string, unknown>) => void Object.assign(store, o),
      },
    },
  });
});
afterEach(() => vi.unstubAllGlobals());

describe('the hint counter', () => {
  it('takes true or a whole number from 0 to 99, nothing else', async () => {
    for (const bad of [-1, 100, 1.5, '3', false, null, {}]) expect(await setHint(bad), JSON.stringify(bad)).toBe(false);
    expect(store).toEqual({});
    for (const good of [0, 99, true]) {
      expect(await setHint(good)).toBe(true);
      expect(await getHint()).toBe(good);
    }
  });

  it('gives nothing back from a record that is neither', async () => {
    for (const bad of ['3', 1.5, false, {}]) {
      store = { 'kt.composeInsertHintDone': bad };
      expect(await getHint(), JSON.stringify(bad)).toBeUndefined();
    }
  });
});

describe('the last language of a channel', () => {
  it('takes a known language under a channel name, nothing else', async () => {
    for (const [slug, lang] of [['a b', 'fr'], ['x'.repeat(41), 'fr'], ['abcd', 'zz'], ['abcd', 'f'], [7, 'fr'], ['abcd', 7]] as const)
      expect(await setLastLang(slug, lang), `${slug} ${lang}`).toBe(false);
    expect(store).toEqual({});
    expect(await setLastLang('abcd', 'fr')).toBe(true);
    expect(await setLastLang('videos/123', 'pt-br')).toBe(true);
    expect([await getLastLang('abcd'), await getLastLang('videos/123'), await getLastLang('a b'), await getLastLang(7)]).toEqual(['fr', 'pt-br', undefined, undefined]);
  });
});
