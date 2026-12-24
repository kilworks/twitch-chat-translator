/**
 * Twitch's half of the emoji flood: its chat list and rows. `emojiFlood.test.ts` and the browser
 * harness `test/e2e/emoji-flood.mjs` are shared with the sister repository, this file is not.
 * No syntax here that Node cannot strip, the harness imports this file.
 */
import { nativeChat, nativeEmote, nativeRow } from '../content/twitchFixtures.ts';
import type { FloodLine } from './emojiFlood.ts';

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const fragment = (html: string): string => `<span class="text-fragment" data-a-target="chat-message-text">${html}</span>`;

export const PAGE_URL = 'https://www.twitch.tv/kt_test_one';
/** Twitch's own list keeps about this many lines while the reader is at the bottom. */
export const ROWS_IN_PAGE = 150;
export const LIST = '[role="log"]';
export const ROW = '.chat-line__message';
/** The element another emote extension redraws. */
export const BODY = '[data-a-target="chat-line-message-body"]';

/** The message as the site draws it: emote images, or their bare names when another extension draws them. */
export function bodyHtml(line: FloodLine): string {
  if (line.late) return fragment(esc(line.parts.map((p) => ('text' in p ? p.text : p.emote)).join(' ')));
  return line.parts.map((p) => ('text' in p ? fragment(esc(p.text)) : nativeEmote(p.emote))).join('');
}

/** The same message once BTTV has drawn its emotes: images inside Twitch's fragment, the names gone. */
export function lateBodyHtml(line: FloodLine): string {
  return fragment(
    line.parts
      .map((p) => ('text' in p ? `${esc(p.text)} ` : `<div class="bttv-tooltip-wrapper bttv-emote"><img class="chat-line__message--emote bttv-emote-image" alt="${p.emote}" src="data:,"></div>`))
      .join(''),
  );
}

export function rowHtml(line: FloodLine, _index: number): string {
  return nativeRow('', line.user).replace(fragment(''), bodyHtml(line));
}

export const chatHtml = nativeChat;

export const CSS = `.chat-room{position:fixed;top:0;right:0;bottom:0;width:340px}
.chat-room__content{display:flex;flex-direction:column;height:100%}
.chat-list--default{flex:1;min-height:0}.scrollable-area{height:100%;overflow:auto}
.chat-line__message{padding:2px 8px;overflow-wrap:break-word}
.chat-line__message-container>div,.chat-line__message-container>div>div,.chat-line__message-container>div>div>div,.chat-line__username-container,.chat-line__username-container div,.chat-line__message--emote-button,.chat-image__container{display:inline}
.chat-line__icons{display:none}img{width:24px;height:24px;vertical-align:middle}[data-a-target="chat-input"]{min-height:40px}`;

/** Twitch's list, run in the page: one row appended per message, the oldest dropped over 150. */
export function mountChat(list: HTMLElement): (html: string) => HTMLElement[] {
  const scroller = list.parentElement!;
  list.replaceChildren();
  return (html) => {
    if (!html) return [];
    const box = document.createElement('div');
    box.innerHTML = html;
    const row = box.firstElementChild as HTMLElement;
    list.append(row);
    while (list.children.length > 150) list.firstElementChild!.remove();
    scroller.scrollTop = scroller.scrollHeight;
    return [row];
  };
}
