import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchChannelGame, fetchChannelLangIso, fetchRoomId, readClientId } from './twitchApi';
import { getLastLang, setLastLang } from '../background/memo';
import { channelFromPath } from './platform';

const CLIENT_ID = 'abcdefghijklmnopqrstuvwxyz0123';

const gqlUser = (language: string | null, id = '1') => ({
  data: { user: { id, broadcastSettings: { language } } },
});

const mockFetch = (body: unknown, status = 200): void => {
  globalThis.fetch = vi.fn(async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;
};

beforeEach(() => {
  // The page's bootstrap script, as Twitch serves it: the id is read, never hard-coded.
  document.head.innerHTML = `<script>window.__boot={}; clientId="${CLIENT_ID}"; x=1</script>`;
});

describe('channelFromPath', () => {
  it('returns the login for a channel URL and its sub-pages', () => {
    expect(channelFromPath('/somechannel')).toBe('somechannel');
    expect(channelFromPath('/somechannel/clip/SomeClipSlug')).toBe('somechannel');
    expect(channelFromPath('/SomeChannel')).toBe('somechannel');
  });

  it('reads popout, embed and moderator routes', () => {
    expect(channelFromPath('/popout/somechannel/chat')).toBe('somechannel');
    expect(channelFromPath('/embed/somechannel/chat')).toBe('somechannel');
    expect(channelFromPath('/moderator/somechannel')).toBe('somechannel');
    expect(channelFromPath('/u/somechannel/stream-manager')).toBe('somechannel');
  });

  it('reads the pop-outs of the stream manager and the mod view', () => {
    expect(channelFromPath('/popout/u/SomeChannel/stream-manager/chat')).toBe('somechannel');
    expect(channelFromPath('/popout/moderator/somechannel/chat')).toBe('somechannel');
    // Still a channel's own pop-out, whatever the channel is called.
    expect(channelFromPath('/popout/moderator/chat')).toBe('moderator');
  });

  it('keys a VOD by its id', () => {
    expect(channelFromPath('/videos/123456')).toBe('videos/123456');
  });

  it('returns undefined for reserved routes', () => {
    for (const p of ['/', '/directory', '/directory/all', '/settings/profile', '/search', '/subscriptions'])
      expect(channelFromPath(p)).toBeUndefined();
  });
});

describe('readClientId', () => {
  it('reads the id from the inline bootstrap script', () => {
    expect(readClientId()).toBe(CLIENT_ID);
  });

  it('returns undefined when the page carries none', () => {
    document.head.innerHTML = '<script>var a = 1;</script>';
    expect(readClientId()).toBeUndefined();
  });
});

describe('fetchChannelLangIso', () => {
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('extracts and normalizes the broadcast language GQL sends in capitals', async () => {
    mockFetch(gqlUser('ES'));
    expect(await fetchChannelLangIso('kt-test-es')).toBe('es');
  });

  it('takes a bare Portuguese for Brazilian, and leaves Portugal its own', async () => {
    mockFetch(gqlUser('PT'));
    expect(await fetchChannelLangIso('kt-test-pt')).toBe('pt-br');
    mockFetch(gqlUser('PT-PT'));
    expect(await fetchChannelLangIso('kt-test-ptpt')).toBe('pt');
  });

  it('sends the page Client-Id and the login', async () => {
    const spy = vi.fn(async () => new Response(JSON.stringify(gqlUser('FR')), { status: 200 }));
    globalThis.fetch = spy as unknown as typeof fetch;
    await fetchChannelLangIso('kt-test-headers');
    const [url, init] = spy.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://gql.twitch.tv/gql');
    expect((init.headers as Record<string, string>)['Client-Id']).toBe(CLIENT_ID);
    expect(JSON.parse(init.body as string).variables).toEqual({ l: 'kt-test-headers' });
  });

  it('asks for a VOD by its id and reads the owner', async () => {
    const spy = vi.fn(
      async () =>
        new Response(JSON.stringify({ data: { video: { owner: { id: '5', broadcastSettings: { language: 'JA' } } } } }), {
          status: 200,
        }),
    );
    globalThis.fetch = spy as unknown as typeof fetch;
    expect(await fetchChannelLangIso('videos/777')).toBe('ja');
    const [, init] = spy.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(init.body as string).variables).toEqual({ v: '777' });
  });

  it('never answers a language no engine translates to, and does not ask again for it', async () => {
    const spy = vi.fn(async () => new Response(JSON.stringify(gqlUser('OTHER')), { status: 200 }));
    globalThis.fetch = spy as unknown as typeof fetch;
    expect(await fetchChannelLangIso('kt-test-other')).toBeUndefined();
    expect(await fetchChannelLangIso('kt-test-other')).toBeUndefined();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('returns undefined when the channel has no language', async () => {
    mockFetch(gqlUser(null));
    expect(await fetchChannelLangIso('kt-test-none')).toBeUndefined();
  });

  it('tolerates a refusal without throwing', async () => {
    mockFetch('', 403);
    await expect(fetchChannelLangIso('kt-test-403')).resolves.toBeUndefined();
  });

  it('asks the interface nothing when neither the page nor the home page carries a Client-Id', async () => {
    document.head.innerHTML = '';
    const spy = vi.fn(async (_url: string) => new Response('<html></html>'));
    globalThis.fetch = spy as unknown as typeof fetch;
    vi.resetModules();
    const fresh = await import('./twitchApi');
    await expect(fresh.fetchChannelLangIso('kt-test-noid')).resolves.toBeUndefined();
    // Not downloaded again at each retry.
    await expect(fresh.fetchChannelLangIso('kt-test-noid')).resolves.toBeUndefined();
    expect(spy.mock.calls.map(([url]) => url)).toEqual([`${location.origin}/`]);
  });

  // The popout and the embedded chat carry no Client-Id: on a Japanese channel the preview offered English.
  it('reads the Client-Id from the home page of the site when this page has none', async () => {
    document.head.innerHTML = '';
    const spy = vi.fn(async (url: string, _init?: RequestInit) =>
      new Response(url === `${location.origin}/` ? `<html><script>var clientId="${CLIENT_ID}"</script></html>` : JSON.stringify(gqlUser('JA')), { status: 200 }));
    globalThis.fetch = spy as unknown as typeof fetch;
    expect(await fetchChannelLangIso('kt-test-popout')).toBe('ja');
    expect(await fetchChannelLangIso('kt-test-popout2')).toBe('ja');
    expect(spy.mock.calls.map(([url]) => url)).toEqual([`${location.origin}/`, 'https://gql.twitch.tv/gql', 'https://gql.twitch.tv/gql']);
    // Without the reader's session, nor the address of this page, which names the channel.
    expect(spy.mock.calls[0]![1]).toEqual({ credentials: 'omit', referrerPolicy: 'no-referrer' });
    expect((spy.mock.calls[1]![1]!.headers as Record<string, string>)['Client-Id']).toBe(CLIENT_ID);
  });
});

describe('channel metadata requests', () => {
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.unstubAllGlobals();
  });

  it('reads the room id', async () => {
    mockFetch(gqlUser('EN', '4242'));
    expect(await fetchRoomId('kt-test-room')).toBe('4242');
  });

  it('coalesces concurrent lookups into a single request', async () => {
    const spy = vi.fn(async () => new Response(JSON.stringify(gqlUser('JA', '7')), { status: 200 }));
    globalThis.fetch = spy as unknown as typeof fetch;
    const [lang, id] = await Promise.all([fetchChannelLangIso('kt-test-coalesce'), fetchRoomId('kt-test-coalesce')]);
    expect(lang).toBe('ja');
    expect(id).toBe('7');
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('serves a known language from cache instead of refetching', async () => {
    const spy = vi.fn(async () => new Response(JSON.stringify(gqlUser('DE')), { status: 200 }));
    globalThis.fetch = spy as unknown as typeof fetch;
    expect(await fetchChannelLangIso('kt-test-cached')).toBe('de');
    expect(await fetchChannelLangIso('kt-test-cached')).toBe('de');
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('falls back to the last language seen for the channel', async () => {
    const stored: Record<string, unknown> = {};
    // The content script has no storage: the worker's memo keeps the language.
    vi.stubGlobal('chrome', {
      storage: {
        local: {
          get: (k: string | string[]) => Promise.resolve(Object.fromEntries([k].flat().map((key) => [key, stored[key]]))),
          set: (obj: Record<string, unknown>) => {
            Object.assign(stored, obj);
            return Promise.resolve();
          },
        },
      },
      runtime: {
        lastError: undefined,
        sendMessage: (m: { type: string; slug: string; lang?: string }, cb: (r: unknown) => void) => {
          void (async () => {
            if (m.type === 'lastlang.get') cb({ type: 'lastlang', lang: await getLastLang(m.slug) });
            else if (await setLastLang(m.slug, m.lang)) cb({ type: 'ack' });
          })();
        },
      },
    });
    mockFetch(gqlUser('JA'));
    expect(await fetchChannelLangIso('kt-test-persist')).toBe('ja');
    await vi.waitFor(() => expect(stored['kt.lastlang.v2']).toBeDefined());
    expect(stored['kt.lastlang.v2']).toContainEqual(['kt-test-persist', 'ja']);

    mockFetch('', 500);
    expect(await fetchChannelLangIso('kt-test-persist-later')).toBeUndefined();
    // A key written by an earlier build is still read.
    stored['kt.lastlang.kt-test-persist-later'] = 'ja';
    expect(await fetchChannelLangIso('kt-test-persist-later')).toBe('ja');

    // Portugal stays Portugal in a page opened later, when Twitch does not answer; the bare
    // `pt` of an earlier build, stored for any Portuguese channel, is read as Brazilian.
    mockFetch(gqlUser('PT-PT'));
    expect(await fetchChannelLangIso('kt-test-lisbon')).toBe('pt');
    await vi.waitFor(() => expect(JSON.stringify(stored['kt.lastlang.v2'])).toContain('kt-test-lisbon'));
    vi.resetModules();
    const later = await import('./twitchApi');
    mockFetch('', 500);
    expect(await later.fetchChannelLangIso('kt-test-lisbon')).toBe('pt');
    stored['kt.lastlang.kt-test-old-pt'] = 'pt';
    expect(await later.fetchChannelLangIso('kt-test-old-pt')).toBe('pt-br');
  });
});

describe('fetchChannelGame', () => {
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('names the game of the live broadcast, and nothing offline', async () => {
    mockFetch({ data: { user: { id: '9', broadcastSettings: { language: 'en' }, stream: { game: { displayName: 'Among Us' } } } } });
    expect(await fetchChannelGame('kt_test_game')).toBe('Among Us');
    mockFetch({ data: { user: { id: '10', broadcastSettings: { language: 'en' }, stream: null } } });
    expect(await fetchChannelGame('kt_test_game_off')).toBeUndefined();
  });

  it("names the video's game on a VOD, never the live one", async () => {
    mockFetch({ data: { video: { game: { displayName: 'Rust' }, owner: { id: '11', broadcastSettings: { language: 'en' }, stream: { game: { displayName: 'Among Us' } } } } } });
    expect(await fetchChannelGame('videos/kt-test-1')).toBe('Rust');
    const body = vi.mocked(globalThis.fetch).mock.calls[0]?.[1]?.body as string;
    expect(body).toContain('video(id:$v){game{displayName}');
    expect(body).not.toContain('stream');
    mockFetch({ data: { video: { game: null, owner: { id: '12', broadcastSettings: { language: 'en' }, stream: { game: { displayName: 'Among Us' } } } } } });
    expect(await fetchChannelGame('videos/kt-test-2')).toBeUndefined();
  });

  it('keeps the last game through an answer with errors or without the channel', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
      const live = { data: { user: { id: '13', broadcastSettings: { language: 'en' }, stream: { game: { displayName: 'Among Us' } } } } };
      mockFetch(live);
      expect(await fetchChannelGame('kt_test_game_keep')).toBe('Among Us');
      for (const answer of [{ errors: [{ message: 'service timeout' }] }, { data: { user: null } }, { data: null }]) {
        vi.setSystemTime(Date.now() + 6 * 60_000);
        mockFetch(answer);
        expect(await fetchChannelGame('kt_test_game_keep'), JSON.stringify(answer)).toBe('Among Us');
      }
      vi.setSystemTime(Date.now() + 6 * 60_000);
      mockFetch({ data: { user: { id: '13', broadcastSettings: { language: 'en' }, stream: null } } });
      expect(await fetchChannelGame('kt_test_game_keep')).toBeUndefined();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('a home page that answers with an error', () => {
  it('is asked again, not remembered as a page with no Client-Id', async () => {
    document.head.innerHTML = '';
    let home = 503;
    globalThis.fetch = vi.fn(async (url: string) =>
      url === `${location.origin}/`
        ? new Response(home === 200 ? `<script>var clientId="${CLIENT_ID}"</script>` : 'Service Unavailable', { status: home })
        : new Response(JSON.stringify(gqlUser('JA')), { status: 200 })) as unknown as typeof fetch;
    vi.resetModules();
    const fresh = await import('./twitchApi');
    await expect(fresh.fetchChannelLangIso('kt-test-503')).resolves.toBeUndefined();
    home = 200;
    await expect(fresh.fetchChannelLangIso('kt-test-503-again')).resolves.toBe('ja');
  });
});
