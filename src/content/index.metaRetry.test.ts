import { afterEach, describe, expect, it, vi } from 'vitest';
import { CHANNEL_META_RETRY_MS } from '~/shared/constants';
import { defaultSettings } from '~/shared/settings';

/** Twitch does not answer when the page opens: no language, no room id, so no emote names either. */
vi.mock('~/shared/settingsClient', () => ({
  fetchSettings: () => Promise.resolve({ ...defaultSettings(), enabled: true }),
  patchSettings: () => Promise.resolve(defaultSettings()),
  watchSettings: () => () => undefined,
}));
let answer: { lang?: string; room?: string } = {};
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
    setChannelLang(_slug: string, lang: string | undefined): void {
      applied.push(lang);
    }
    dispose(): void {}
    updateSettings(): void {}
    resetLangBlocked(): void {}
    reapplyBlocked(): void {}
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
          done({ type: 'emotes', names: m.roomId ? ['zzwave'] : [] });
        },
      },
    });
    history.replaceState(null, '', '/kt_live');
    document.body.innerHTML = '<div class="chat-scrollable-area__message-container"></div>';
    const { parseChatContent } = await import('./emoteParser');
    const kept = (): string => parseChatContent('zzwave hello friend').realText;
    await import('./index');
    await vi.advanceTimersByTimeAsync(100);
    expect(applied).toEqual([undefined]);
    expect(kept()).toContain('zzwave');

    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
    await vi.advanceTimersByTimeAsync(CHANNEL_META_RETRY_MS);
    expect(asked, 'a hidden tab asks nothing').toHaveLength(1);
    hidden.mockReturnValue(false);

    // The language comes first, the room id is still missing.
    answer = { lang: 'ja' };
    await vi.advanceTimersByTimeAsync(CHANNEL_META_RETRY_MS);
    expect(applied).toEqual([undefined, 'ja']);

    answer = { lang: 'ja', room: '42' };
    await vi.advanceTimersByTimeAsync(CHANNEL_META_RETRY_MS);
    expect(rooms.at(-1)).toBe('42');
    expect(kept(), 'the emote name is a word no more').not.toContain('zzwave');

    await vi.advanceTimersByTimeAsync(3 * CHANNEL_META_RETRY_MS);
    expect(asked).toHaveLength(3);
  });
});
