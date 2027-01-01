/* eslint-disable @typescript-eslint/no-unused-vars, prefer-const -- the mock header is the one of the suite it was taken from */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { defaultSettings, type Settings } from '~/shared/settings';

/**
 * What the content script does with a tab nobody is looking at, a copy that was
 * replaced, and a page with no chat on it. Same harness as index.relais.test.ts.
 */

const recues: string[] = [];
let nom = '';
let enPause: string[] = [];
/** The pipeline asks for a line read again unchanged: the emote it was hidden for is gone. */
let aRelire = false;
let over: Partial<Settings> = {};
const asked: string[] = [];
let annoncer: (s: Settings) => void = () => undefined;
const reglages = (): Settings => ({ ...defaultSettings(), enabled: true, pausedChannels: enPause, ...over });

vi.mock('~/shared/settingsClient', () => ({
  fetchSettings: () => Promise.resolve(reglages()),
  patchSettings: () => Promise.resolve(defaultSettings()),
  watchSettings: (cb: (s: Settings) => void) => {
    annoncer = cb;
    return () => undefined;
  },
}));
vi.mock('~/content/twitchApi', async (orig) => ({
  ...(await orig<object>()),
  fetchRoomId: () => Promise.resolve('1'),
  fetchChannelGame: () => Promise.resolve(undefined),
  fetchChannelLangIso: (slug: string) => {
    asked.push(slug);
    return Promise.resolve(undefined);
  },
}));
vi.mock('~/content/pipeline', () => ({
  TranslationPipeline: class {
    private readonly copie = nom;
    setChannelLang(): void {}
    setChannelGame(): void {}
    updateSettings(): void {}
    resetLangBlocked(): void {}
    reapplyBlocked(): void {}
    onWordlessRow(): boolean {
      return aRelire;
    }
    dispose(): void {}
    recentDecisions(): unknown[] {
      return [];
    }
    onDomMessage(m: { text: string }): Promise<void> {
      recues.push(`${this.copie}:${m.text}`);
      return Promise.resolve();
    }
  },
}));


describe('the chat page', () => {
  it('the writing preview switched on by itself attaches the channel', async () => {
    over = { enabled: false, composeEnabled: false };
    vi.stubGlobal('chrome', { runtime: { id: 'kt', onMessage: { addListener: () => undefined }, getURL: (p: string) => p } });
    history.replaceState(null, '', '/kt_pa8');
    document.body.innerHTML = '<div class="chat-scrollable-area__message-container"></div>';
    await import('~/content/index');
    await new Promise((r) => setTimeout(r, 50));
    expect(asked).toEqual([]);
    over = { enabled: false, composeEnabled: true };
    annoncer(reglages());
    await new Promise((r) => setTimeout(r, 50));
    expect(asked).toContain('kt_pa8');
  });
});
