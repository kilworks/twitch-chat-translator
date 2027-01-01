import { describe, expect, it, vi } from 'vitest';
import { getLastLang, setLastLang, LASTLANG_MAX } from '~/background/memo';
describe('the last language of a channel', () => {
  it('a channel forgotten does not come back in the language of an earlier build', async () => {
    const store: Record<string, unknown> = { 'kt.lastlang.alice': 'ja' };
    vi.stubGlobal('chrome', { storage: { local: { get: async (k: string | string[]) => Object.fromEntries([k].flat().filter((x) => x in store).map((x) => [x, structuredClone(store[x])])), set: async (o: object) => void Object.assign(store, structuredClone(o)), remove: async (k: string) => void delete store[k] } } });
    await setLastLang('alice', 'en');
    for (let i = 0; i < LASTLANG_MAX; i++) await setLastLang('chan_' + i, 'fr');
    expect(await getLastLang('alice')).toBeUndefined();
  });
});
