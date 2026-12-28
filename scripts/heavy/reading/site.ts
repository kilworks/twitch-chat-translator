/** Twitch's chat as read on live pages on 2026-12-28 (live, popout, VOD replay). Not shared. */
export const NAME: string = 'twitch';
export const ORIGIN = 'https://www.twitch.tv';
export const channelPath = (slug: string): string => `/${slug}`;
export const vodPath = (_slug: string): string => `/videos/1000000000`;
export const popoutPath = (slug: string): string => `/popout/${slug}/chat`;
export const clipsPath = (slug: string): string => `/${slug}/clips`;

export const PAGE =
  '<div class="chat-room__content"><div style="overflow-y:auto"><div role="log" data-test-selector="chat-scrollable-area__message-container"></div></div></div>';
export const VOD_PAGE = '<div class="video-chat"><div class="video-chat__message-list-wrapper"><div><ul></ul></div></div></div>';
export const LIST = '[data-test-selector="chat-scrollable-area__message-container"], .video-chat__message-list-wrapper ul';

export function newRow(): HTMLElement {
  const row = document.createElement('div');
  row.className = 'chat-line__message';
  return row;
}

const el = (tag: string, cls: string, text?: string): HTMLElement => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};
const fragment = (text: string): HTMLElement => {
  const s = el('span', 'text-fragment', text);
  s.dataset.aTarget = 'chat-message-text';
  return s;
};
const author = (user: string): HTMLElement => {
  const name = el('span', 'chat-author__display-name', user);
  name.dataset.aTarget = 'chat-message-username';
  name.dataset.aUser = user;
  return name;
};

export function fillRow(row: HTMLElement, user: string, text: string): void {
  row.dataset.aUser = user;
  const box = el('div', 'chat-line__message-container');
  const who = el('div', 'chat-line__username-container');
  const name = el('span', 'chat-line__username');
  name.append(author(user));
  who.append(el('span', ''), name);
  const colon = el('span', '', ': ');
  const body = el('span', '');
  body.dataset.aTarget = 'chat-line-message-body';
  body.append(fragment(text));
  box.append(who, colon, body);
  row.replaceChildren(box);
}

const bodyOf = (row: Element): HTMLElement =>
  row.querySelector<HTMLElement>('[data-a-target="chat-line-message-body"], .video-chat__message > span:not([class*="jnPoKn"]):last-child')!;
export const textNode = (row: Element): HTMLElement => row.querySelector<HTMLElement>('[data-a-target="chat-message-text"]')!;
export const target = (row: Element): HTMLElement =>
  row.querySelector<HTMLElement>('.chat-line__message-container') ?? (row as HTMLElement);

export function emote(name: string): HTMLElement {
  const wrap = el('span', 'chat-line__message--emote-button');
  wrap.dataset.aTarget = 'emote-name';
  wrap.innerHTML = '<div><button><div><img class="chat-line__message--emote" alt=""></div></button></div>';
  wrap.querySelector('img')!.alt = name;
  return wrap;
}

export function badge(row: Element, name: string): void {
  const b = el('button', '');
  b.dataset.aTarget = 'chat-badge';
  b.innerHTML = '<img class="chat-badge" alt="">';
  b.querySelector('img')!.alt = name;
  row.querySelector('.chat-line__username-container > span')!.append(b);
}

export function link(href: string): HTMLElement {
  const a = el('a', 'link-fragment', href) as HTMLAnchorElement;
  a.href = href;
  return a;
}

/** The quoted line Twitch puts above a reply: the name and the words of another viewer. */
export function reply(row: Element, user: string, quoted: string): void {
  const head = el('div', 'reply');
  const p = el('p', '', 'Replying to ');
  p.title = quoted;
  p.append(el('span', '', `@${user}`), ': ', el('span', '', quoted));
  head.append(p);
  target(row).prepend(head);
}

/** A moderator's deletion, as Twitch redraws the line. */
export function deleteRow(row: HTMLElement): void {
  const note = el('span', 'chat-line__message--deleted-notice', 'message deleted by a moderator.');
  note.dataset.aTarget = 'chat-deleted-message-placeholder';
  bodyOf(row).replaceWith(note);
}

/** A row of the list that is nobody's message. */
export function separatorRow(): HTMLElement {
  const row = el('div', 'chat-line__status');
  row.dataset.aTarget = 'chat-welcome-message';
  row.append(el('span', '', 'Welcome to the chat room!'));
  return row;
}

/** A line of the replay chat of a video. */
export function vodRow(user: string, text: string): HTMLElement {
  const row = el('div', 'vod-message');
  const head = el('div', 'vod-message__header');
  head.innerHTML = '<button><p>0:25</p></button>';
  const wrap = el('div', '');
  const who = el('a', 'video-chat__message-author');
  who.append(author(user));
  const msg = el('div', 'video-chat__message');
  const body = el('span', '');
  body.append(fragment(text));
  msg.append(el('span', 'jnPoKn', ':'), body);
  wrap.append(who, msg);
  row.append(head, wrap);
  return row;
}

/** 7TV draws the line its own way, in place of Twitch's. */
export function sevenTv(row: HTMLElement): void {
  const user = row.dataset.aUser ?? '';
  const words = textNode(row).textContent ?? '';
  row.className = 'seventv-message';
  row.innerHTML =
    '<div class="seventv-chat-message-container"><span class="seventv-chat-user" data-user=""><span class="seventv-chat-user-username"></span></span>' +
    '<span class="seventv-chat-message-body"><span class="text-token"></span></span></div>';
  row.querySelector('[data-user]')!.setAttribute('data-user', user);
  row.querySelector('.seventv-chat-user-username')!.textContent = user;
  row.querySelector('.text-token')!.textContent = words;
}

/** More of the message after its first words: Twitch puts each piece beside the others, spaces in the words. */
export function append(row: Element, ...parts: (string | HTMLElement)[]): void {
  const body = textNode(row).parentElement!;
  body.append(...parts.map((p) => (typeof p === 'string' ? fragment(p) : p)));
}
