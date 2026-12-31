/** A chat embedded in another site keeps its script after an update: its tab URL is not Twitch's, so its document is remembered. */
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { EMBEDS_MAX } from './embeds';

vi.mock('./cache', () => ({
  TranslationCache: class {
    setConfig(): void {}
    async warm(): Promise<void> {}
  },
  warmTargets: () => [],
}));
vi.mock('./keepalive', () => ({ listenKeepalive: () => undefined, armKeepalive: () => undefined, installKeepalive: async () => undefined, onLastTabGone: () => undefined }));
vi.mock('./updateChecker', () => ({ installUpdateCheck: () => undefined, getUpdateStatus: async () => ({}) }));

type Fn = (...a: any[]) => unknown;
/** What outlives the worker: an update starts another one on the same storage. */
let local: Record<string, unknown>;
let injected: { target: object; files: string[] }[];
/** Documents closed since: the browser refuses them. */
let closed: string[];
/** Documents where a script of the running version listens. */
let alive: string[];
const kept = (): unknown => local['kt.embeds'];

async function startWorker() {
  const on: Record<string, Fn> = {};
  const hook = (name: string) => ({ addListener: (f: Fn) => (on[name] ??= f) });
  const area = (store: Record<string, unknown>) => ({
    get: async () => structuredClone(store),
    set: async (o: Record<string, unknown>) => void Object.assign(store, structuredClone(o)),
    remove: async (k: string) => void delete store[k],
  });
  vi.stubGlobal('chrome', {
    storage: { sync: area({}), local: area(local), onChanged: { addListener: () => undefined } },
    runtime: {
      onMessage: hook('message'),
      onInstalled: hook('installed'),
      onStartup: hook('startup'),
      getManifest: () => ({ version: '0.0.0', content_scripts: [{ matches: ['https://www.twitch.tv/*'], js: ['content.js'] }] }),
      getURL: (p = '') => `chrome-extension://id/${p}`,
    },
    alarms: { get: async () => ({}), create: async () => undefined, clear: async () => true, onAlarm: hook('alarm') },
    scripting: {
      executeScript: async (i: { target: { documentIds?: string[] }; files: string[] }) => {
        if (i.target.documentIds?.some((d) => closed.includes(d))) throw new Error('No document with id');
        injected.push(i);
        return [];
      },
    },
    tabs: {
      onRemoved: hook('removed'),
      query: async () => [],
      sendMessage: async (_tab: number, _m: object, o?: { documentId: string }) => {
        if (o && !alive.includes(o.documentId)) throw new Error('Could not establish connection. Receiving end does not exist.');
      },
    },
  });
  vi.resetModules();
  await import('./index');
  const say = (sender: object, open = true): Promise<unknown> =>
    new Promise((ok) => on.message!({ type: 'embed', open }, { url: 'https://www.twitch.tv/embed/a_channel/chat', ...sender }, ok));
  const settle = () => new Promise((r) => setTimeout(r, 30));
  const update = async () => {
    on.installed!({ reason: 'update' });
    await settle();
  };
  return { say, settle, update, on };
}

beforeEach(() => {
  local = {};
  injected = [];
  closed = [];
  alive = [];
});
afterEach(() => vi.unstubAllGlobals());

const A = { tab: { id: 7 }, frameId: 3, documentId: 'embed-a' };
const B = { tab: { id: 8 }, frameId: 4, documentId: 'embed-b' };

it('gives the new script to each embedded chat the update cut, and keeps no id once used', async () => {
  const old = await startWorker();
  // Together, and one of them twice: none is lost and none counts double.
  await Promise.all([old.say(A), old.say(B), old.say({ tab: { id: 9 }, frameId: 2, documentId: 'embed-gone' }), old.say(A)]);
  closed = ['embed-gone'];

  await (await startWorker()).update();
  expect(injected).toHaveLength(2);
  expect(injected).toEqual(
    expect.arrayContaining([
      { target: { tabId: 7, documentIds: ['embed-a'] }, files: ['content.js'] },
      { target: { tabId: 8, documentIds: ['embed-b'] }, files: ['content.js'] },
    ]),
  );
  expect(kept()).toBeUndefined();
});

it('never loads a second script where one of this version already runs', async () => {
  await (await startWorker()).say(A);
  alive = ['embed-a'];
  await (await startWorker()).update();
  expect(injected).toEqual([]);
  // Still open, and it said so once: the next update has to find it.
  expect(kept()).toEqual([[7, 'embed-a']]);
});

it('forgets an embed when its page closes, and all of them when the browser starts', async () => {
  const w = await startWorker();
  await w.say(A);
  await w.say(B);
  await w.say({ tab: { id: 8 }, frameId: 5, documentId: 'embed-c' });
  // The frame alone is taken out. Its tab may be gone by the time it says so.
  await w.say({ ...A, tab: undefined }, false);
  expect(kept()).toEqual([[8, 'embed-b'], [8, 'embed-c']]);
  await w.say(A);
  // The whole tab closes: its frames do not always get to say it.
  w.on.removed!(8);
  await w.settle();
  expect(kept()).toEqual([[7, 'embed-a']]);
  w.on.startup!();
  await w.settle();
  expect(kept()).toBeUndefined();
});

it('remembers nothing in Firefox, which names no document and gives the new script itself', async () => {
  const w = await startWorker();
  await w.say({ tab: { id: 7 }, frameId: 3 });
  expect(kept()).toBeUndefined();
  await w.update();
  expect(injected).toEqual([]);
});

it('remembers a bounded number of them, the newest', async () => {
  const w = await startWorker();
  for (let i = 0; i <= EMBEDS_MAX; i++) await w.say({ tab: { id: 1 }, frameId: 1, documentId: `d${i}` });
  const ids = (kept() as [number, string][]).map((e) => e[1]);
  expect(ids).toHaveLength(EMBEDS_MAX);
  expect([ids[0], ids.at(-1)]).toEqual(['d1', `d${EMBEDS_MAX}`]);
});

it('forgets a frame whose tab is gone, whatever the browser calls it', async () => {
  const worker = await startWorker();
  await worker.say({ tab: { id: 9 }, documentId: 'dead' });
  await worker.settle();
  chrome.tabs.sendMessage = (async () => {
    throw new Error('No tab with id: 9.');
  }) as unknown as typeof chrome.tabs.sendMessage;
  await worker.update();
  expect(kept() ?? []).toEqual([]);
});
