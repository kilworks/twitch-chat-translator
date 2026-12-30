import { expect, it, vi } from 'vitest';

const { sendMock } = vi.hoisted(() => ({ sendMock: vi.fn() }));
vi.mock('~/shared/messages', () => ({ send: sendMock }));

import { TranslationPipeline } from './pipeline';
import { defaultSettings } from '~/shared/settings';

// A clip loops and Twitch rebuilds its whole list each time (RECON: 0/20 markers kept), so
// the same lines come back; skipping them as repeats left 42 of 45 clip lines untranslated
// (e2e clip, 2026-10-23).
it.each([
  ['vod-message', true],
  ['chat-line__message', false],
])('a line repeated by its author in a %s row is asked again: %s', async (className, again) => {
  sendMock.mockResolvedValue({ type: 'translate.result', payload: { ok: false, error: { code: 'x', message: 'x' } } });
  const pipeline = new TranslationPipeline({ ...defaultSettings(), enabled: true, targetLang: 'fr', pauseWhenHidden: false });
  const line = async (id: string) => {
    const rowElement = document.createElement('div');
    rowElement.className = className;
    const injectionTarget = rowElement.appendChild(document.createElement('div'));
    const words = injectionTarget.appendChild(document.createElement('span'));
    words.setAttribute('data-a-target', 'chat-message-text');
    words.textContent = 'これはテストメッセージです';
    document.body.append(rowElement);
    await pipeline.onDomMessage({ rowElement, injectionTarget, id, text: 'これはテストメッセージです', channel: 'chan', username: 'ana', isBot: false });
  };
  await line('a');
  sendMock.mockClear();
  await line('b');
  expect(sendMock.mock.calls.some((c) => c[0]?.type === 'translate')).toBe(again);
});

// A moderator removes the line, its author says it again: the first one no longer shows a translation.
it('a line repeated after its first copy was deleted is asked again', async () => {
  sendMock.mockResolvedValue({ type: 'translate.result', payload: { ok: false, error: { code: 'x', message: 'x' } } });
  const pipeline = new TranslationPipeline({ ...defaultSettings(), enabled: true, targetLang: 'fr', pauseWhenHidden: false });
  const line = async (id: string) => {
    const rowElement = document.body.appendChild(document.createElement('div'));
    rowElement.className = 'chat-line__message';
    const injectionTarget = rowElement.appendChild(document.createElement('div'));
    const words = injectionTarget.appendChild(document.createElement('span'));
    words.setAttribute('data-a-target', 'chat-message-text');
    words.textContent = 'これはテストメッセージです';
    await pipeline.onDomMessage({ rowElement, injectionTarget, id, text: 'これはテストメッセージです', channel: 'chan', username: 'eve', isBot: false });
    return rowElement;
  };
  (await line('a')).classList.add('chat-line__message--deleted');
  sendMock.mockClear();
  await line('b');
  expect(sendMock.mock.calls.some((c) => c[0]?.type === 'translate')).toBe(true);
});

// 7TV keeps the words of a deleted line on screen: the answer still on its way must not come back to them.
it('a line deleted while its answer is on the way gets no translation, its words still on screen', async () => {
  let answer: (v: unknown) => void = () => undefined;
  sendMock.mockReturnValue(new Promise((resolve) => { answer = resolve; }));
  const pipeline = new TranslationPipeline({ ...defaultSettings(), enabled: true, targetLang: 'fr', pauseWhenHidden: false });
  const panel = document.createElement('div');
  panel.className = 'chat-room__content';
  const rowElement = panel.appendChild(document.createElement('div'));
  rowElement.className = 'chat-line__message';
  const injectionTarget = rowElement.appendChild(document.createElement('div'));
  const words = injectionTarget.appendChild(document.createElement('span'));
  words.setAttribute('data-a-target', 'chat-message-text');
  words.textContent = 'これはテストメッセージです';
  document.body.replaceChildren(panel);
  await pipeline.onDomMessage({ rowElement, injectionTarget, id: 'd', text: 'これはテストメッセージです', channel: 'chan', username: 'mia', isBot: false });
  rowElement.classList.add('chat-line__message--deleted');
  answer({ type: 'translate.result', payload: { ok: true, result: { translatedText: 'ceci est un message', detectedLang: 'ja', provider: 'google', cached: false } } });
  await new Promise((r) => setTimeout(r, 0));
  await new Promise((r) => setTimeout(r, 0));
  expect(rowElement.querySelector('.kt-translation')).toBeNull();
});
