import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { defaultSettings } from '~/shared/settings';
import { inject, showError } from './injector';
import { pickInjectionTarget } from './selectors';
import { replayChat, vodRow } from './twitchFixtures';

/**
 * Twitch draws a replay line as a flex row: the time, then the name and the message. What we add to
 * the row was one more column of it, and the message was squeezed into a strip beside its translation.
 */
const css = readFileSync('src/content/inject.css', 'utf8').replace(/^@import.*$/m, '');

/** The row as Twitch styles it (its layout classes say `!important`), under our sheet. */
function replayLine(): HTMLElement {
  document.head.innerHTML = `<style>.vod-message, .vod-message__header { display: flex; } .vod-message { flex-wrap: nowrap !important; }</style><style>${css}</style>`;
  document.body.innerHTML = replayChat(vodRow('hola amigos'));
  return document.querySelector<HTMLElement>('.vod-message')!;
}

afterEach(() => {
  document.head.innerHTML = '';
  document.body.innerHTML = '';
});

describe('a replay line', () => {
  it.each(['below', 'inline', 'replace'] as const)(
    'puts a %s translation on a line of its own, under the message',
    (displayStyle) => {
      const row = replayLine();
      inject(
        pickInjectionTarget(row),
        {
          messageId: 'x',
          translatedText: 'salut les amis',
          detectedLang: 'es',
          provider: 'google',
          cached: false,
        },
        { ...defaultSettings(), displayStyle },
      );
      const added = row.lastElementChild!;
      expect(added.textContent).toContain('salut les amis');
      expect(getComputedStyle(row).flexWrap).toBe('wrap');
      expect(getComputedStyle(added).flexBasis).toBe('100%');
      // The message stays beside its time.
      expect(getComputedStyle(row.querySelector('.vod-message__header + div')!).flexGrow).toBe('1');
    },
  );

  it('does the same with the line that says a translation failed', () => {
    const row = replayLine();
    showError(pickInjectionTarget(row), 'Translation failed');
    expect(getComputedStyle(row).flexWrap).toBe('wrap');
  });

  it('is left as Twitch draws it until something of ours is in it', () => {
    expect(getComputedStyle(replayLine()).flexWrap).not.toBe('wrap');
  });
});
