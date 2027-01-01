import { afterEach, describe, expect, it, vi } from 'vitest';
import { CHANNEL_META_RETRY_MS } from '~/shared/constants';
import { defaultSettings, type Settings } from '~/shared/settings';

/** Twitch does not answer when the page opens: no language, no room id, so no emote names either. */
vi.mock('~/shared/settingsClient', () => ({
  fetchSettings: () => Promise.resolve({ ...defaultSettings(), enabled: true }),
  patchSettings: () => Promise.resolve(defaultSettings()),
  watchSettings: (cb: (s: Settings) => void) => {
    changeSettings = cb;
    return () => undefined;
  },
}));
let changeSettings: (s: Settings) => void = () => undefined;
let answer: { lang?: string; room?: string } = {};
/** How many times the worker lets the emote names go unanswered. */
let refused = 0;
const asked: string[] = [];
vi.mock('./twitchApi', async (orig) => ({
  ...(await orig<object>()),
  fetchChannelLangIso: (slug: string) => {
    asked.push(slug);
    return Promise.resolve(answer.lang);
  },
  fetchRoomId: () => Promise.resolve(answer.room),
}));
const applied: (string | undefined)[] = [];
vi.mock('./pipeline', () => ({
  TranslationPipeline: class {
    setChannelGame(): void {}
    setChannelLang(_slug: string, lang: string | undefined): void {
      applied.push(lang);
    }
    dispose(): void {}
    updateSettings(): void {}
    resetLangBlocked(): void {}
    reapplyBlocked(): void {}
    onWordlessRow(): void {}
    onDomMessage(): Promise<void> {
      return Promise.resolve();
    }
  },
}));

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('a channel opened while Twitch does not answer', () => {
  it('gets its language and its emote names later, and is not asked again after', async () => {
    vi.useFakeTimers();
    const rooms: (string | undefined)[] = [];
    vi.stubGlobal('chrome', {
      runtime: {
        id: 'kt',
        onMessage: { addListener: () => undefined },
        getURL: (p: string) => p,
        sendMessage: (m: { type: string; roomId?: string }, done: (r: unknown) => void) => {
          if (m.type !== 'emotes.get') return done({ type: 'ack' });
          rooms.push(m.roomId);
          done({ type: 'emotes', names: m.roomId ? ['Zzwave'] : [] });
        },
      },
    });
    history.replaceState(null, '', '/kt_live');
    document.body.innerHTML = '<div class="chat-scrollable-area__message-container"></div>';
    const { parseChatContent } = await import('./emoteParser');
    const kept = (): string => parseChatContent('Zzwave hello friend').realText;
    await import('./index');
    await vi.advanceTimersByTimeAsync(100);
    expect(applied).toEqual([undefined]);
    expect(kept()).toContain('Zzwave');

    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
    await vi.advanceTimersByTimeAsync(CHANNEL_META_RETRY_MS);
    expect(asked, 'a hidden tab asks nothing').toHaveLength(1);
    hidden.mockReturnValue(false);

    changeSettings({ ...defaultSettings(), enabled: false, composeEnabled: false });
    await vi.advanceTimersByTimeAsync(CHANNEL_META_RETRY_MS);
    expect(asked, 'nor does an extension switched off').toHaveLength(1);
    changeSettings({ ...defaultSettings(), enabled: true });

    // Still no answer from Twitch, but the language seen here last time is known.
    answer = { lang: 'ja' };
    await vi.advanceTimersByTimeAsync(CHANNEL_META_RETRY_MS);
    expect(applied.at(-1)).toBe('ja');
    answer = {};
    const languages = applied.length;
    const emotes = rooms.length;
    await vi.advanceTimersByTimeAsync(CHANNEL_META_RETRY_MS);
    expect(applied, 'a failure takes no language away').toHaveLength(languages);
    expect(rooms, 'the global names are not asked for again').toHaveLength(emotes);

    answer = { lang: 'ja', room: '42' };
    await vi.advanceTimersByTimeAsync(CHANNEL_META_RETRY_MS);
    expect(rooms.at(-1)).toBe('42');
    expect(kept(), 'the emote name is a word no more').not.toContain('Zzwave');

    const total = asked.length;
    await vi.advanceTimersByTimeAsync(3 * CHANNEL_META_RETRY_MS);
    expect(asked).toHaveLength(total);

    // Twitch answers, the streamer just set no language: asking again would bring nothing.
    answer = { room: '43' };
    history.replaceState(null, '', '/kt_other');
    dispatchEvent(new PopStateEvent('popstate'));
    await vi.advanceTimersByTimeAsync(3 * CHANNEL_META_RETRY_MS);
    expect(asked.filter((slug) => slug === 'kt_other')).toHaveLength(1);
  });
});

describe('an emote list the worker does not hand over', () => {
  it('is asked again', async () => {
    vi.useFakeTimers();
    vi.resetModules();
    answer = { lang: 'ja', room: '42' };
    refused = 1;
    const rooms: (string | undefined)[] = [];
    vi.stubGlobal('chrome', {
      runtime: {
        id: 'kt',
        onMessage: { addListener: () => undefined },
        getURL: (p: string) => p,
        sendMessage: (m: { type: string; roomId?: string }, done: (r: unknown) => void) => {
          if (m.type !== 'emotes.get') return done({ type: 'ack' });
          rooms.push(m.roomId);
          if (refused-- > 0) return done(undefined);
          done({ type: 'emotes', names: ['Zzwave'] });
        },
      },
    });
    history.replaceState(null, '', '/kt_emotes');
    document.body.innerHTML = '<div class="chat-scrollable-area__message-container"></div>';
    const { parseChatContent } = await import('./emoteParser');
    await import('./index');
    await vi.advanceTimersByTimeAsync(100 + CHANNEL_META_RETRY_MS);
    expect(rooms).toEqual(['42', '42']);
    expect(parseChatContent('Zzwave hello friend').realText).not.toContain('Zzwave');
  });
});

describe('a failure that arrives for the channel already left', () => {
  it('leaves the retry of the channel shown', async () => {
    vi.useFakeTimers();
    vi.resetModules();
    answer = { lang: 'ja', room: '42' };
    let failFirst = (): void => undefined;
    const rooms: (string | undefined)[] = [];
    vi.stubGlobal('chrome', {
      runtime: {
        id: 'kt',
        onMessage: { addListener: () => undefined },
        getURL: (p: string) => p,
        sendMessage: (m: { type: string; roomId?: string }, done: (r: unknown) => void) => {
          if (m.type !== 'emotes.get') return done({ type: 'ack' });
          rooms.push(m.roomId);
          if (rooms.length === 1) failFirst = () => done(undefined);
          else done(rooms.length === 2 ? undefined : { type: 'emotes', names: [] });
        },
      },
    });
    history.replaceState(null, '', '/kt_left');
    document.body.innerHTML = '<div class="chat-scrollable-area__message-container"></div>';
    await import('./index');
    await vi.advanceTimersByTimeAsync(100);
    answer = { lang: 'ja', room: '43' };
    history.replaceState(null, '', '/kt_shown');
    dispatchEvent(new PopStateEvent('popstate'));
    await vi.advanceTimersByTimeAsync(1_000);
    failFirst();
    await vi.advanceTimersByTimeAsync(CHANNEL_META_RETRY_MS);
    expect(rooms).toEqual(['42', '43', '43']);
  });
});

describe('an emote answer of an earlier visit', () => {
  it('does not take the place of the one of this visit', async () => {
    vi.useFakeTimers();
    vi.resetModules();
    answer = { lang: 'ja', room: '42' };
    let first: (() => void) | undefined;
    vi.stubGlobal('chrome', {
      runtime: {
        id: 'kt',
        onMessage: { addListener: () => undefined },
        getURL: (p: string) => p,
        sendMessage: (m: { type: string }, done: (r: unknown) => void) => {
          if (m.type !== 'emotes.get') return done({ type: 'ack' });
          if (!first) first = () => done({ type: 'emotes', names: [] });
          else done({ type: 'emotes', names: ['Zzwave'] });
        },
      },
    });
    history.replaceState(null, '', '/kt_twice');
    document.body.innerHTML = '<div class="chat-scrollable-area__message-container"></div>';
    const { parseChatContent } = await import('./emoteParser');
    await import('./index');
    await vi.advanceTimersByTimeAsync(100);
    for (const path of ['/kt_away', '/kt_twice']) {
      history.replaceState(null, '', path);
      dispatchEvent(new PopStateEvent('popstate'));
      await vi.advanceTimersByTimeAsync(1_000);
    }
    first!();
    await vi.advanceTimersByTimeAsync(10);
    expect(parseChatContent('Zzwave hello friend').realText).not.toContain('Zzwave');
  });
});
