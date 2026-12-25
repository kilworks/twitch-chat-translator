import { afterEach, describe, expect, it, vi } from 'vitest';
import { CHANNEL_META_RETRY_MS } from '~/shared/constants';
import { defaultSettings, type Settings } from '~/shared/settings';

/** The game is asked for only while translation is on here, and again as soon as it is turned on. */
let changeSettings: (s: Settings) => void = () => undefined;
vi.mock('~/shared/settingsClient', () => ({
  fetchSettings: () => Promise.resolve({ ...defaultSettings(), enabled: false }),
  patchSettings: () => Promise.resolve(defaultSettings()),
  watchSettings: (cb: (s: Settings) => void) => {
    changeSettings = cb;
    return () => undefined;
  },
}));
const game = 'Among Us';
const asked: string[] = [];
vi.mock('./twitchApi', async (orig) => ({
  ...(await orig<object>()),
  fetchChannelLangIso: () => Promise.resolve('en'),
  fetchRoomId: () => Promise.resolve('1'),
  fetchChannelGame: (slug: string) => {
    asked.push(slug);
    return Promise.resolve(game);
  },
}));
const games: (string | undefined)[] = [];
vi.mock('./pipeline', () => ({
  TranslationPipeline: class {
    setChannelGame(_slug: string, name: string | undefined): void {
      games.push(name);
    }
    setChannelLang(): void {}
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

describe('the game of a channel where translation is off', () => {
  it('is not asked, nor asked again, until translation is turned on', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('chrome', {
      runtime: {
        id: 'kt',
        onMessage: { addListener: () => undefined },
        getURL: (p: string) => p,
        sendMessage: (_m: unknown, done: (r: unknown) => void) => done({ type: 'emotes', names: [] }),
      },
    });
    history.replaceState(null, '', '/kt_game_off');
    document.body.innerHTML = '<div class="chat-scrollable-area__message-container"></div>';
    await import('./index');
    await vi.advanceTimersByTimeAsync(100);
    await vi.advanceTimersByTimeAsync(3 * CHANNEL_META_RETRY_MS);
    expect(asked, 'off: nothing asked').toEqual([]);

    changeSettings({ ...defaultSettings(), enabled: true });
    await vi.advanceTimersByTimeAsync(100);
    expect(games).toEqual(['Among Us']);

    changeSettings({ ...defaultSettings(), enabled: false });
    await vi.advanceTimersByTimeAsync(3 * CHANNEL_META_RETRY_MS);
    expect(asked, 'off again: nothing more').toHaveLength(1);
  });
});
