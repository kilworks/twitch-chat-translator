import { afterEach, describe, expect, it } from 'vitest';
import { KeptWords } from './keptWords';
import { extractMessageText, extractUsername } from './selectors';
import { nativeChat, nativeRow } from './twitchFixtures';

const mount = (html: string): Element => {
  document.body.innerHTML = html;
  return document.querySelector('.chat-line__message')!;
};

afterEach(() => {
  document.body.innerHTML = '';
});

describe('a name read from a real chat row', () => {
  it('is kept when typed with its capitals, though the row gives it in small letters', () => {
    const k = new KeptWords();
    for (const [name, body] of [['BobTheBuilder', 'hello chat'], ['3rd', 'hi'], ['100k', 'yo']] as const) {
      k.noteAuthor('chat', extractUsername(mount(nativeChat(nativeRow(body, name))))!);
    }
    const line = extractMessageText(mount(nativeChat(nativeRow('gg BobTheBuilder, the 3rd time, 100k views', 'ana'))));
    expect(k.keep('chat', line, []).links).toEqual(['BobTheBuilder']);
  });
});
