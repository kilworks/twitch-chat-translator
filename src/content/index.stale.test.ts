import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { defaultSettings, type Settings } from '~/shared/settings';
import { findAllRows } from './selectors';
import { nativeChat, nativeRow, seventvChat, seventvRow } from './twitchFixtures';

const row = (user: string, text: string): string => nativeRow(text, user);
const chat = (...rows: string[]): string => nativeChat(rows.join(''));
const rowsOf = (): HTMLElement[] => findAllRows(document) as HTMLElement[];
const say = (el: Element, text: string): void => {
  el.querySelector('[data-a-target="chat-message-text"], .text-token')!.textContent = text;
};
const markDeleted = (el: Element): void => {
  const placeholder = document.createElement('span');
  placeholder.setAttribute('data-a-target', 'chat-deleted-message-placeholder');
  el.querySelector('[data-a-target="chat-line-message-body"]')!.replaceWith(placeholder);
};

/** A translation never outlives the message it was made for, whether the chat is being read or not. */
let apply: (next: Settings) => void = () => undefined;
const on: Settings = { ...defaultSettings(), targetLang: 'fr' };
const off: Settings = { ...on, enabled: false };
const paused: Settings = { ...on, pausedChannels: ['aaa'] };
vi.mock('~/shared/settingsClient', () => ({
  fetchSettings: () => Promise.resolve(on),
  patchSettings: () => Promise.resolve(on),
  watchSettings: (cb: (next: Settings) => void) => {
    apply = cb;
    return () => undefined;
  },
}));
vi.mock('~/shared/messages', async (orig) => ({
  ...(await orig<object>()),
  send: (m: { type: string; payload?: { text: string } }) =>
    Promise.resolve(
      m.type === 'translate'
        ? { type: 'translate.result', payload: { ok: true, result: { translatedText: `FR ${m.payload!.text}`, detectedLang: 'es', provider: 'google' } } }
        : undefined,
    ),
}));

const wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
const first = (): HTMLElement => rowsOf()[0]!;
const translation = (el: Element = first()): string | undefined => el.querySelector('.kt-translation [dir]')?.textContent ?? undefined;
const HOLA = 'hola amigos como estan todos';
const FR_HOLA = `FR ${HOLA}`;

/** The chat with its first line translated. */
async function open(html = chat(row('ana', HOLA), row('eve', 'buenas noches a todos'))): Promise<void> {
  document.body.innerHTML = html;
  await import('./index');
  await vi.waitFor(() => expect(translation()).toBe(FR_HOLA));
}

beforeEach(() => {
  vi.resetModules();
  vi.stubGlobal('chrome', {
    runtime: { id: 'kt', onMessage: { addListener: () => undefined }, getURL: (p: string) => p, sendMessage: () => Promise.resolve(undefined) },
  });
  history.replaceState(null, '', '/aaa');
});
afterEach(async () => {
  // Let the route poll see the copy is gone before the environment is torn down.
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  await wait(600);
});

for (const [state, settings] of [['switched off', off], ['paused on the channel', paused]] as const) {
  it(`${state}: a deleted line loses its translation`, async () => {
    await open();
    apply(settings);
    markDeleted(first());
    await wait(20);
    expect(translation()).toBeUndefined();
    expect(translation(rowsOf()[1])).toBe('FR buenas noches a todos');
  });

  it(`${state}: a row given another message loses the translation of the first, and is read once back on`, async () => {
    await open();
    apply(settings);
    say(first(), 'que partida tan buena');
    await wait(20);
    expect(translation()).toBeUndefined();
    apply(on);
    await vi.waitFor(() => expect(translation()).toBe('FR que partida tan buena'));
  });

  it(`${state}: a row drawn again with the same words keeps its translation`, async () => {
    await open();
    apply(settings);
    say(first(), HOLA);
    await wait(20);
    expect(translation()).toBe(FR_HOLA);
  });
}

it('switched off in a hidden tab: a line deleted just before loses its translation', async () => {
  await open();
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
  document.dispatchEvent(new Event('visibilitychange'));
  markDeleted(first());
  await wait(20);
  apply(off);
  expect(translation()).toBeUndefined();
});

it('switched off: a line deleted at the very moment loses its translation', async () => {
  await open();
  markDeleted(first());
  apply(off);
  expect(translation()).toBeUndefined();
});

it('on: a row given a message that is not translated loses the translation of the first', async () => {
  await open();
  say(first(), '!drop');
  await wait(20);
  expect(translation()).toBeUndefined();
});

it('on: a row given a lone emote loses the translation of the message before', async () => {
  await open();
  say(first(), '');
  await wait(20);
  expect(translation()).toBeUndefined();
});

it('on: a row given its first message back is translated as that one', async () => {
  await open();
  say(first(), '!drop');
  await wait(20);
  say(first(), HOLA);
  await wait(20);
  expect(translation()).toBe(FR_HOLA);
});

it('on: a row drawn again with the same words keeps the translation it had', async () => {
  await open();
  const before = first().querySelector('.kt-translation');
  say(first(), HOLA);
  await wait(20);
  expect(first().querySelector('.kt-translation')).toBe(before);
});

it('keeps the words and the translation of a line deleted in a hidden tab, when asked to', async () => {
  await open();
  apply({ ...on, keepDeleted: true });
  await wait(20);
  const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
  document.dispatchEvent(new Event('visibilitychange'));
  markDeleted(first());
  await wait(20);
  hidden.mockReturnValue(false);
  document.dispatchEvent(new Event('visibilitychange'));
  await wait(20);
  expect(first().querySelector('.kt-kept-text')?.textContent).toBe(HOLA);
  expect(first().querySelector('.kt-kept-tr')?.textContent).toBe(FR_HOLA);
  expect(translation()).toBeUndefined();
});

// 7TV leaves the words where they are and only adds a class.
for (const [state, settings] of [['switched off', off], ['paused on the channel', paused]] as const) {
  it(`${state}: a line 7TV marks deleted loses its translation`, async () => {
    await open(seventvChat(seventvRow(HOLA, 'ana', 'id-1') + seventvRow('buenas noches a todos', 'eve', 'id-2')));
    apply(settings);
    first().querySelector('.seventv-user-message')!.classList.add('deleted');
    await wait(20);
    expect(translation()).toBeUndefined();
    expect(translation(rowsOf()[1])).toBe('FR buenas noches a todos');
  });

  it(`${state}: so does one 7TV drew again in a new node before`, async () => {
    await open(seventvChat(seventvRow(HOLA, 'ana', 'id-1')));
    apply(settings);
    const old = first().querySelector('.seventv-user-message')!;
    const again = old.cloneNode(true) as Element;
    const ours = old.querySelector('.kt-translation');
    if (ours) again.querySelector('.kt-translation')!.replaceWith(ours);
    old.replaceWith(again);
    await wait(20);
    expect(translation()).toBe(FR_HOLA);
    again.classList.add('deleted');
    await wait(20);
    expect(translation()).toBeUndefined();
  });
}
