/** How a chat page of this site is built, for the endurance run. Not shared: Kick and Twitch draw chat differently. */
export const ORIGIN = 'https://www.twitch.tv';
export const channelPath = (slug: string): string => `/${slug}`;

export const PAGE =
  '<div class="chat-room__content"><div style="overflow-y:auto"><div role="log" data-test-selector="chat-scrollable-area__message-container"></div></div></div>';
export const LIST = '[data-test-selector="chat-scrollable-area__message-container"]';
export const PANEL = '.chat-room__content';

export function newRow(): HTMLElement {
  const row = document.createElement('div');
  row.className = 'chat-line__message';
  return row;
}

export function fillRow(row: HTMLElement, user: string, text: string): void {
  row.innerHTML =
    '<div class="chat-line__message-container"><span data-a-target="chat-message-username"></span><span data-a-target="chat-line-message-body"><span data-a-target="chat-message-text"></span></span></div>';
  const name = row.querySelector('[data-a-target="chat-message-username"]')!;
  name.setAttribute('data-a-user', user);
  name.textContent = user;
  row.querySelector('[data-a-target="chat-message-text"]')!.textContent = text;
}

export const textNode = (row: Element): Element | null => row.querySelector('[data-a-target="chat-message-text"]');

/** A moderator's deletion, as Twitch redraws the line. */
export function deleteRow(row: HTMLElement): void {
  const body = row.querySelector('[data-a-target="chat-line-message-body"]')!;
  const note = document.createElement('span');
  note.setAttribute('data-a-target', 'chat-deleted-message-placeholder');
  note.textContent = 'message deleted by a moderator.';
  body.replaceWith(note);
}
