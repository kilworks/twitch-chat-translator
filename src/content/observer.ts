import {
  buildSyntheticId,
  enclosingMessageRow,
  extractMessageText,
  extractUsername,
  findAllRows,
  findChatContainer,
  isDeletedRow,
  isShown,
  matchesMessageRow,
  pickInjectionTarget,
} from './selectors';
import { removeAllArtifacts } from './injector';
import type { KeptLines } from './kept';
import { CLIP_LIST_SELECTOR, DELETED_SELECTOR } from './platform/twitch';
import { rootLogger } from '~/shared/logger';
import { createMetrics } from '~/shared/metrics';

const log = rootLogger.child('observer');
const metrics = createMetrics('content');

export interface DomMessage {
  /** The row element (`div[data-index]`). */
  rowElement: Element;
  /** Container we should append translations into (kept INSIDE the message bubble). */
  injectionTarget: Element;
  id: string;
  text: string;
  usernameGuess: string | undefined;
  /** The row held another message before this one. */
  reused: boolean;
}

type Callback = (msg: DomMessage) => void;

const PROCESSED_MARK = 'data-kt-id';
const POLL_HIDDEN_MS = 2000;

/** The nodes inside a row that take the deleted class: 7TV's message, Twitch's own line. */
const DELETION_HOLDERS = '.seventv-user-message, .chat-line__message';

/**
 * Signe la marque de CETTE instance du script.
 *
 * Une mise a jour de l'extension laisse l'ancien script dans la page, coupe de
 * `chrome.runtime` mais toujours observateur. Son MutationObserver a ete cree
 * le premier, donc il marque chaque nouvelle ligne avant le nouveau script, qui
 * la prenait pour deja traitee : l'onglet ne traduisait plus rien. Les versions
 * deja publiees ecrivent l'id nu ; une marque prefixee par instance ne peut pas
 * leur etre egale.
 */
export const INSTANCE = Math.random().toString(36).slice(2, 8);

/** True while the row still holds the message its mark was written for. */
export function holdsMarkedMessage(row: Element): boolean {
  const id = buildSyntheticId(row, extractUsername(row) ?? '', extractMessageText(row));
  return row.getAttribute(PROCESSED_MARK) === `${INSTANCE}:${id}`;
}

/** The stamp inject() puts on a line that holds a translation: without one, nothing may hide the original. */
function dropStaleStamp(target: Node): void {
  if (!(target instanceof Element) || !target.hasAttribute('data-kt-tr')) return;
  for (const child of target.children) if (child.className.toString().startsWith('kt-translation')) return;
  target.removeAttribute('data-kt-tr');
}

/**
 * Twitch scrolls to the newest message when one arrives, never when a row grows: a translation
 * landing on the last line of a slow chat stayed under the fold until the next message (measured
 * on a live page, 2026-12-24: a line 20 px taller was never followed).
 *
 * Whether the reader is at the bottom is known from their scrolling, not guessed from sizes: any
 * move up leaves it, whatever made it. Nothing moves under a pointer resting on the chat: Twitch
 * can be paused by it, a moderator may be about to click, and "translate on hover" would start
 * the next line. The list catches up when the pointer leaves.
 */
function keepAtBottom(list: Element): (() => void) | undefined {
  // The lines of a clip scroll in nothing: the first box that does is the whole page.
  if (typeof ResizeObserver === 'undefined' || list.matches(CLIP_LIST_SELECTOR)) return undefined;
  let scroller = list.parentElement;
  while (scroller && !/auto|scroll/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement;
  if (!scroller) return undefined;
  const box = scroller;
  const gap = (): number => box.scrollHeight - box.scrollTop - box.clientHeight;
  let top = box.scrollTop;
  let height = box.scrollHeight;
  let view = box.clientHeight;
  /** How far up the end of the list came since `top` was read: a line taken out, a pinned message closed. */
  let removed = 0;
  // Two pixels of slack: on a zoomed page the end of the list is a fraction, the sizes are rounded.
  let atBottom = gap() < 2;
  /** Where a list that got shorter left a reader who had gone up: its end reached them, they did not come back. */
  let brought = -1;
  let newest = list.lastElementChild;
  let pending: ReturnType<typeof setTimeout> | undefined;
  let sliding: ReturnType<typeof setTimeout> | undefined;
  let moved = false;
  /** The lines from halfway down the list at the last look, and where each sat: what was taken off above them since. */
  let marks: (readonly [HTMLElement, number])[] = [];
  // A line not displayed (a blocked word) sits nowhere: its height says so.
  const displayed = (line: HTMLElement): boolean => line.isConnected && line.offsetHeight > 0;
  const look = (): void => {
    const lines = [...list.children] as HTMLElement[];
    marks = lines.slice(lines.length >> 1).filter(displayed).map((line) => [line, line.offsetTop]);
  };
  look();
  const measure = (): void => {
    const tall = box.scrollHeight;
    const seen = box.clientHeight;
    // A taller box moves the reader only when it reaches past the end of the list.
    removed += Math.max(0, height - tall) + Math.max(0, Math.min(seen - view, top + seen - height + 2));
    height = tall;
    view = seen;
  };
  /** Where the reader is, after they or the site scrolled. */
  const judge = (): void => {
    clearTimeout(pending);
    pending = undefined;
    measure();
    const now = box.scrollTop;
    const left = height - now - view;
    // The end coming up takes the reader with it, by that much at most: that is not them going up.
    // Nor are old lines taken off the top: the browser moves the position with the lines that stay. The
    // lines above the halfway one have had their translation long ago, so it moves up by what was taken
    // off. Gone or hidden itself, the next one still there says it; none left, the position says nothing.
    const mark = marks.find(([line]) => displayed(line));
    const trimmed = mark ? Math.max(0, mark[1] - mark[0].offsetTop) : marks.length > 0 ? Infinity : 0;
    const up = now < top - Math.max(removed, trimmed && trimmed + 1);
    // A gap without a move up is a row that grew: still at the bottom, and about to be followed.
    if (!atBottom && removed > 0 && now <= top) brought = now;
    else if (now !== top) brought = -1;
    if (left < 1 || (left < 2 && !up)) atBottom ||= now !== brought;
    else if (up) atBottom = false;
    top = now;
    removed = 0;
    look();
  };
  // Read later, not here: on a fast chat the event comes with a new row not laid out yet, and
  // asking for sizes then made a line of emoji spam cost five times more.
  const onScroll = (): void => {
    moved = true;
    pending ??= setTimeout(judge, 100);
  };
  const follow = (): void => {
    const arrived = newest !== list.lastElementChild;
    newest = list.lastElementChild;
    // Twitch adds nothing under a reader who is up: they are back at its end.
    if (arrived) brought = -1;
    if (pending !== undefined || gap() < 2) judge();
    else measure();
    if (!atBottom || gap() < 1 || sliding !== undefined || box.matches(':hover')) return;
    // A new message is the site's to scroll to, and 7TV or FFZ may slide to it: not cut short.
    if (arrived) return waitForSlide();
    box.scrollTop = height;
    top = box.scrollTop;
    removed = 0;
    look();
  };
  const waitForSlide = (): void => {
    moved = false;
    sliding = setTimeout(() => {
      sliding = undefined;
      // Told by the scroll events: reading the position here would lay the page out again.
      if (moved) waitForSlide();
      else follow();
    }, 100);
  };
  // A smooth scroll starts after its wheel or key: following in between would cancel it.
  const letGo = (): void => {
    if (box.scrollTop <= 0) return;
    atBottom = false;
    // Either can move nothing (a box inside the chat took it): no scroll event would say so.
    onScroll();
  };
  const comeBack = (): void => {
    brought = -1;
    onScroll();
  };
  const onWheel = (event: Event): void => {
    const { deltaY, ctrlKey } = event as WheelEvent;
    // With Ctrl, the wheel zooms the page.
    if (deltaY < 0 && !ctrlKey) letGo();
    // Down is asking for the end, even from there, where it moves nothing.
    if (deltaY > 0 && !ctrlKey) comeBack();
  };
  const onKey = (event: Event): void => {
    const { key, shiftKey } = event as KeyboardEvent;
    if (/^(ArrowUp|PageUp|Home)$/.test(key) || (key === ' ' && shiftKey)) letGo();
  };
  box.addEventListener('scroll', onScroll, { passive: true });
  box.addEventListener('wheel', onWheel, { passive: true });
  box.addEventListener('keydown', onKey);
  box.addEventListener('mouseleave', follow);
  // Called right after layout, so nothing is recalculated for it.
  const watcher = new ResizeObserver(follow);
  watcher.observe(list);
  return () => {
    clearTimeout(pending);
    clearTimeout(sliding);
    watcher.disconnect();
    box.removeEventListener('scroll', onScroll);
    box.removeEventListener('wheel', onWheel);
    box.removeEventListener('keydown', onKey);
    box.removeEventListener('mouseleave', follow);
  };
}

/**
 * The deleted mark is a class, on the row or on the node inside it that carries the message
 * (7TV, Twitch's own line). Those two nodes are watched for it, not the whole subtree.
 * Observing a node again with the same options changes nothing, so every pass may call this.
 */
export function watchDeletionOf(row: Element, o: MutationObserver): void {
  const opts = { attributes: true, attributeFilter: ['class'] };
  o.observe(row, opts);
  const holder = row.querySelector(DELETION_HOLDERS);
  if (holder) o.observe(holder, opts);
}

export class ChatObserver {
  private listObserver: MutationObserver | undefined;
  private containerWatcher: MutationObserver | undefined;
  /** Outlives reset(): the reader of that list has not moved. */
  private releaseBottom: (() => void) | undefined;
  private followed: Element | undefined;
  private container: Element | undefined;
  private pollHandle: ReturnType<typeof setTimeout> | undefined;
  private misses = 0;
  private cb: Callback;
  private running = false;
  /** Changes at every teardown, so a scan knows that a line it delivered took it down. */
  private attachment = 0;

  /** True while a hidden tab should still be translated: "pause when hidden" is off. */
  private attachWhenHidden: () => boolean;

  /** Deleted lines kept on screen, when the reader asked for it. */
  private kept: KeptLines | undefined;

  /** A row no message is handed on for: nothing to translate (a lone emote, a deleted line), or read again unchanged. */
  /** A row with no new words to read. True back: read it as a new message all the same. */
  private onUntold: ((row: Element, deleted: boolean) => boolean | void) | undefined;

  constructor(
    cb: Callback,
    attachWhenHidden: () => boolean = () => false,
    kept?: KeptLines,
    onUntold?: (row: Element, deleted: boolean) => boolean | void,
  ) {
    this.cb = cb;
    this.attachWhenHidden = attachWhenHidden;
    this.kept = kept;
    this.onUntold = onUntold;
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.tryAttach();
  }

  /** The tab is hidden: `start()` finds the reader of that list where they were. */
  pause(): void {
    this.running = false;
    this.detach();
  }

  stop(): void {
    this.pause();
    this.releaseBottom?.();
    this.releaseBottom = undefined;
    this.followed = undefined;
  }

  reset(): void {
    this.detach();
    if (this.running) this.tryAttach();
  }

  /** Single teardown path: the observers are dropped together or none is. */
  private detach(): void {
    this.attachment += 1;
    // A pending poll is part of what is attached: left running, it attaches a
    // second pair of observers beside the next one (two reset() calls while the
    // list is missing, measured: three pairs left connected).
    clearTimeout(this.pollHandle);
    this.pollHandle = undefined;
    this.misses = 0;
    this.listObserver?.disconnect();
    this.listObserver = undefined;
    this.containerWatcher?.disconnect();
    this.containerWatcher = undefined;
    this.container = undefined;
  }

  private tryAttach(): void {
    if (!this.running) return;
    // A tab nobody looks at does not scan the document for a chat that has no rows yet.
    // Unless the reader turned "pause when hidden" off: a chat opened in a background tab then
    // translates without waiting for the tab to be shown.
    if (document.hidden && !this.attachWhenHidden()) {
      this.pollHandle = setTimeout(() => this.tryAttach(), POLL_HIDDEN_MS);
      return;
    }
    const container = findChatContainer(document);
    if (container) {
      if (__KT_METRICS__) metrics.count('dom.attach');
      this.attach(container);
      return;
    }
    // Selector health, the early warning for a Kick redesign. Today the only
    // signal is a toast the user sees once the extension is already broken; this
    // is the same fact, an hour earlier, in a number that can be read on demand.
    if (__KT_METRICS__) metrics.count('dom.container.miss');
    // A chat that stays empty (offline, followers-only) was scanned twice a second for the life of
    // the tab: slow down, 0.5 s for the first 10 s, then 1 s, 2 s and 5 s.
    this.misses += 1;
    const delay = this.misses <= 20 ? 500 : this.misses <= 40 ? 1000 : this.misses <= 60 ? 2000 : 5000;
    this.pollHandle = setTimeout(() => this.tryAttach(), delay);
  }

  private attach(container: Element): void {
    log.debug('attached to', container.tagName, container.className);
    this.container = container;
    // Before the rows are handed over: a remembered translation is drawn at once.
    if (this.followed !== container) {
      this.releaseBottom?.();
      this.releaseBottom = keepAtBottom(container);
      this.followed = this.releaseBottom && container;
    }

    const mine = this.attachment;
    for (const row of findAllRows(container)) {
      this.process(row);
      // The line was the first of another channel: the route change stopped or replaced this scan.
      if (this.attachment !== mine) return;
    }

    // Virtual scrollers recycle DOM nodes: when a row is reused its inner content
    // is REPLACED (a childList mutation on the subtree), so childList+subtree is
    // sufficient. We deliberately do NOT watch characterData, nor attributes across the
    // subtree: on a fast chat, with 7TV, FFZ or BTTV changing classes on hover, focus and
    // animation, those fire constantly and would thrash the callback for no gain.
    this.listObserver = new MutationObserver((mutations) => {
      const candidates = new Set<Element>();
      for (const mut of mutations) {
        // A translation taken out by the site (Twitch or 7TV drawing the row again)
        // leaves the stamp that hides the original behind: take it off.
        if (mut.removedNodes?.length) dropStaleStamp(mut.target);
        for (const node of mut.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (matchesMessageRow(node)) candidates.add(node);
          else {
            for (const row of findAllRows(node)) candidates.add(row);
          }
        }
        // Upward, for the recycling case the comment above describes. Replacing
        // a row's contents makes the row the mutation TARGET and never an added
        // node, so the loop above walks past it: measured with the extension
        // loaded, eight recycled rows were left untranslated, with no reason on
        // the line and no provider call. Re-processing a row whose text has not
        // changed costs nothing, since `process` returns on the id it already
        // carries, which is what keeps our own insertions from looping.
        // 7TV marks a deleted line with a class and changes nothing else, so class
        // changes are watched too, and only the deletion mark makes a row a candidate.
        if (mut.type === 'attributes' && !(mut.target instanceof Element && mut.target.matches(DELETED_SELECTOR))) continue;
        const row = enclosingMessageRow(mut.target);
        if (row) candidates.add(row);
      }
      for (const row of candidates) {
        this.process(row);
        if (this.attachment !== mine) return;
      }
    });
    this.listObserver.observe(container, { childList: true, subtree: true });
    // The rows scanned above ran before the observer existed.
    for (const row of findAllRows(container)) this.watchDeletion(row);

    // Detect re-mount of the container (channel switch) at the document level.
    //
    // Removal is one way to lose it, hiding is the other: on a channel switch
    // Kick keeps the previous chat as a hidden copy and never removes it, so a
    // watcher that only checked `document.contains` stayed on a list that would
    // never receive another message. Checked at most twice a second, because
    // reading the layout on every mutation of a fast chat is not free.
    let lastShownCheck = 0;
    this.containerWatcher = new MutationObserver(() => {
      if (!document.contains(container)) {
        log.debug('container removed, rescanning');
        if (__KT_METRICS__) metrics.count('dom.container.remount');
        this.reset();
        return;
      }
      const now = Date.now();
      if (now - lastShownCheck < 500) return;
      lastShownCheck = now;
      if (isShown(container)) return;
      const onScreen = findChatContainer(document);
      if (onScreen && onScreen !== container && isShown(onScreen)) {
        log.debug('container hidden, moving to the one on screen');
        if (__KT_METRICS__) metrics.count('dom.container.hidden');
        this.reset();
      }
    });
    this.containerWatcher.observe(document.body, { childList: true, subtree: true });
  }

  /** Rows seen without a word (a lone emote): the message they get next is not their first. */
  private wordless = new WeakSet<Element>();

  private process(row: Element): void {
    if (__KT_METRICS__) metrics.count('dom.row.seen');
    // Deleted by a moderator, a timeout or a ban: the translation goes too, and the row is
    // never translated again.
    if (isDeletedRow(row)) {
      const target = pickInjectionTarget(row);
      // Kept, when asked, before the translation it shows is taken out. Twitch marks the line
      // where it stands (a class, or its placeholder), so the block goes into the line.
      this.kept?.keepHere(row, target, extractUsername(row));
      removeAllArtifacts(target);
      row.setAttribute(PROCESSED_MARK, `${INSTANCE}:deleted`);
      this.onUntold?.(row, true);
      return;
    }
    this.watchDeletion(row);
    const text = extractMessageText(row);
    if (!text) {
      this.wordless.add(row);
      // A row the observer matched but whose text selector returned nothing. A
      // handful is normal (system lines, emote-only rows). A ratio climbing
      // toward dom.row.seen means the message selectors stopped matching, which
      // is exactly what a Kick markup change looks like from in here.
      if (__KT_METRICS__) metrics.count('dom.row.textEmpty');
      if (this.kept?.enabled) this.kept.forget(row, pickInjectionTarget(row));
      // The translation of the words it had goes with them.
      if (row.hasAttribute(PROCESSED_MARK)) {
        removeAllArtifacts(pickInjectionTarget(row));
        row.removeAttribute(PROCESSED_MARK);
      }
      this.onUntold?.(row, false);
      return;
    }
    const username = extractUsername(row) ?? '';
    if (__KT_METRICS__ && !username) metrics.count('dom.row.noUsername');
    const id = buildSyntheticId(row, username, text);

    // If the row already carries our id mark AND it matches, we already processed it.
    const mark = `${INSTANCE}:${id}`;
    const prev = row.getAttribute(PROCESSED_MARK);
    if (prev === mark) {
      // On screen before the option was turned on: known from now on, so its deletion can keep it.
      this.kept?.rememberAgain(row, text, username);
      // Its emotes are not in the mark: one drawn after the words may be blocked. Hidden for one that
      // is gone, the same words were never translated: they go as a new message.
      if (this.onUntold?.(row, false) === true) {
        this.cb({ rowElement: row, reused: false, injectionTarget: pickInjectionTarget(row), id, text, usernameGuess: username || undefined });
      }
      return;
    }
    row.setAttribute(PROCESSED_MARK, mark);
    const target = pickInjectionTarget(row);
    this.kept?.remember(row, target, text, username);

    this.cb({
      rowElement: row,
      reused: this.wordless.delete(row) || prev !== null,
      injectionTarget: target,
      id,
      text,
      usernameGuess: username || undefined,
    });
  }

  private watchDeletion(row: Element): void {
    if (this.listObserver) watchDeletionOf(row, this.listObserver);
  }
}
