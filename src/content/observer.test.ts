import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ChatObserver } from './observer';
import { KeptLines } from './kept';
import { clipChat, clipRow, nativeChat, nativeRow, seventvChat, seventvRow } from './twitchFixtures';

interface Recorded {
  disconnected: boolean;
  target: unknown;
  targets: unknown[];
  options: unknown[];
  cb?: MutationCallback;
}

const created: Recorded[] = [];

class RecordingObserver {
  private rec: Recorded = { disconnected: false, target: undefined, targets: [], options: [] };
  // The callback used to be dropped on the floor, which meant no test could
  // deliver a mutation and the whole mutation-handling branch was unreachable
  // from here. A recycled row bug lived in it.
  constructor(cb: MutationCallback) {
    this.rec.cb = cb;
    created.push(this.rec);
  }
  observe(target: unknown, options?: unknown): void {
    // The first node observed stays the target: a list observer also watches rows.
    if (this.rec.target === undefined) this.rec.target = target;
    this.rec.targets.push(target);
    this.rec.options.push(options);
  }
  disconnect(): void {
    this.rec.disconnected = true;
  }
  takeRecords(): unknown[] {
    return [];
  }
}

beforeEach(() => {
  created.length = 0;
  vi.stubGlobal('MutationObserver', RecordingObserver);
  // An empty 7TV list first, as when 7TV has mounted and not received a line yet, then the
  // native list holding the message: only the one with rows is bound.
  document.body.innerHTML = seventvChat('') + nativeChat(nativeRow('hola amigos', 'bob'));
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

describe('a row whose contents change in place', () => {
  // Twitch never recycles a row node, but a row's text can still be replaced where it
  // stands (a deleted message). The row is then the mutation TARGET and never an added
  // node, so collecting candidates from added nodes alone walks straight past it.
  it('is delivered again', () => {
    const seen: string[] = [];
    const obs = new ChatObserver((m) => seen.push(m.text));
    obs.start();
    seen.length = 0;

    const liste = document.querySelector('[role="log"]')!;
    const row = liste.querySelector('.chat-line__message')!;
    const body = row.querySelector('[data-a-target="chat-message-text"]')!;
    body.textContent = 'otro mensaje distinto';

    const rec = created.find((r) => r.target === liste);
    expect(rec?.cb).toBeTypeOf('function');
    rec!.cb!(
      [{ type: 'childList', target: body, addedNodes: [...body.childNodes] } as unknown as MutationRecord],
      {} as MutationObserver,
    );

    expect(seen).toContain('otro mensaje distinto');
    obs.stop();
  });
});

describe('a new line', () => {
  it('is delivered when Twitch appends it, in both families', () => {
    for (const [chat, row] of [
      [nativeChat, nativeRow],
      [seventvChat, seventvRow],
    ] as const) {
      document.body.innerHTML = chat(row('premier'));
      const seen: string[] = [];
      const obs = new ChatObserver((m) => seen.push(m.text));
      obs.start();
      const liste = document.querySelector('[role="log"], main.seventv-chat-list')!;
      const holder = document.createElement('div');
      holder.innerHTML = row('deuxieme', 'ana', 'id-2');
      const added = holder.firstElementChild!;
      liste.appendChild(added);
      created.find((r) => r.target === liste)!.cb!(
        [{ type: 'childList', target: liste, addedNodes: [added] } as unknown as MutationRecord],
        {} as MutationObserver,
      );
      obs.stop();
      expect(seen).toEqual(['premier', 'deuxieme']);
    }
  });
});

// 7TV can draw a message again in a new node with the same msg-id. Its id was already seen,
// so the new node was marked and skipped: the line stayed on screen without its translation
// (e2e theater, 7tv+bttv, 1/36 lines, 2026-10-23).
describe('a 7TV line drawn again in a new node', () => {
  it('is delivered again', () => {
    document.body.innerHTML = seventvChat(seventvRow('hola', 'ana', 'id-1'));
    const seen: string[] = [];
    const obs = new ChatObserver((m) => seen.push(m.text));
    obs.start();
    const liste = document.querySelector('main.seventv-chat-list')!;
    const holder = document.createElement('div');
    holder.innerHTML = seventvRow('hola', 'ana', 'id-1');
    const again = holder.firstElementChild!;
    liste.replaceChild(again, liste.querySelector('.seventv-message')!);
    created.find((r) => r.target === liste)!.cb!(
      [{ type: 'childList', target: liste, addedNodes: [again] } as unknown as MutationRecord],
      {} as MutationObserver,
    );
    obs.stop();
    expect(seen).toEqual(['hola', 'hola']);
  });
});

describe('ChatObserver lifecycle', () => {
  it('observes once attached', () => {
    const obs = new ChatObserver(() => undefined);
    obs.start();
    expect(created.length).toBeGreaterThan(0);
    obs.stop();
  });

  // The failure this guards against is silent and total: binding to a container
  // that matches the selector but holds no messages means nothing is ever
  // translated, with no error anywhere.
  it('delivers the messages already on screen when it attaches', () => {
    const seen: string[] = [];
    const obs = new ChatObserver((m) => seen.push(m.text));
    obs.start();
    obs.stop();
    expect(seen).toEqual(['hola amigos']);
  });

  // Anything left observing document.body with subtree:true keeps running for the
  // life of the page and fires on every mutation anywhere in it.
  it('disconnects everything it started when stopped', () => {
    const obs = new ChatObserver(() => undefined);
    obs.start();
    obs.stop();

    expect(created.length).toBeGreaterThan(0);
    expect(created.filter((o) => !o.disconnected)).toEqual([]);
  });

  // reset() + start() runs on every channel switch, so anything not cleaned up
  // here accumulates one more observer per navigation.
  it('does not accumulate observers across channel switches', () => {
    const obs = new ChatObserver(() => undefined);
    obs.start();
    for (let i = 0; i < 5; i++) {
      obs.reset();
      obs.start();
    }
    const live = created.filter((o) => !o.disconnected);
    obs.stop();

    // At most the two an attached observer legitimately holds.
    expect(live.length).toBeLessThanOrEqual(2);
  });
});

// RECON native/theater, 7tv/mobile: a moderator's deletion (or a timeout, or a ban) replaces
// the body with a placeholder natively and adds a `deleted` class with 7TV. A translation
// left behind would keep the moderated words on screen in another language.
describe('a deleted message', () => {
  const fire = (liste: Element, rec: Partial<MutationRecord>) =>
    created.find((r) => r.target === liste)!.cb!([rec as MutationRecord], {} as MutationObserver);

  it('loses its translation when Twitch puts the placeholder in', () => {
    document.body.innerHTML = nativeChat(nativeRow('palabras feas', 'bob'));
    const obs = new ChatObserver(() => undefined);
    obs.start();
    const liste = document.querySelector('[role="log"]')!;
    const container = liste.querySelector('.chat-line__message-container')!;
    container.insertAdjacentHTML('beforeend', '<div class="kt-translation">ugly words</div>');
    const body = liste.querySelector('[data-a-target="chat-line-message-body"]')!;
    const placeholder = document.createElement('span');
    placeholder.setAttribute('data-a-target', 'chat-deleted-message-placeholder');
    placeholder.textContent = 'message deleted by a moderator.';
    body.replaceWith(placeholder);
    fire(liste, { type: 'childList', target: placeholder.parentElement!, addedNodes: [placeholder] as unknown as NodeList });
    obs.stop();
    expect(liste.querySelector('.kt-translation')).toBeNull();
  });

  it('loses its translation when 7TV marks the line deleted', () => {
    document.body.innerHTML = seventvChat(seventvRow('palabras feas', 'bob'));
    const obs = new ChatObserver(() => undefined);
    obs.start();
    const liste = document.querySelector('main.seventv-chat-list')!;
    liste.querySelector('.seventv-chat-message-container')!.insertAdjacentHTML('beforeend', '<div class="kt-translation">ugly words</div>');
    const msg = liste.querySelector('.seventv-user-message')!;
    msg.classList.add('deleted');
    fire(liste, { type: 'attributes', target: msg, attributeName: 'class', addedNodes: [] as unknown as NodeList });
    obs.stop();
    expect(liste.querySelector('.kt-translation')).toBeNull();
  });

  it('is never sent for translation', () => {
    document.body.innerHTML = nativeChat(
      nativeRow('x').replace(
        '<span class="text-fragment" data-a-target="chat-message-text">x</span>',
        '<span data-a-target="chat-deleted-message-placeholder">message deleted by a moderator.</span>',
      ),
    );
    const seen: string[] = [];
    const obs = new ChatObserver((m) => seen.push(m.text));
    obs.start();
    obs.stop();
    expect(seen).toEqual([]);
  });
});

// Off by default. On, Twitch's deletion (a moderator, a timeout, a ban) leaves the words and their
// translation readable in the same line, marked as deleted. Twitch marks the line where it stands.
describe('keeping a deleted message', () => {
  const fire = (liste: Element, rec: Partial<MutationRecord>) =>
    created.find((r) => r.target === liste)!.cb!([rec as MutationRecord], {} as MutationObserver);
  const translate = (m: { injectionTarget: Element; text: string }) => {
    const tr = document.createElement('div');
    tr.className = 'kt-translation';
    const words = tr.appendChild(document.createElement('span'));
    words.dir = 'auto';
    words.textContent = `EN ${m.text}`;
    m.injectionTarget.appendChild(tr);
  };
  const kept = (on: boolean) => {
    const k = new KeptLines();
    k.setEnabled(on);
    return k;
  };
  const deleteNative = (liste: Element) => {
    const body = liste.querySelector('[data-a-target="chat-line-message-body"]')!;
    const placeholder = document.createElement('span');
    placeholder.setAttribute('data-a-target', 'chat-deleted-message-placeholder');
    placeholder.textContent = 'message deleted by a moderator.';
    body.replaceWith(placeholder);
    fire(liste, { type: 'childList', target: placeholder.parentElement!, addedNodes: [placeholder] as unknown as NodeList });
  };
  const block = (root: Element) => root.querySelector<HTMLElement>('.kt-kept');

  it('keeps the words and the translation in the line Twitch put the placeholder in', () => {
    document.body.innerHTML = nativeChat(nativeRow('palabras feas', 'bob'));
    const obs = new ChatObserver(translate, () => false, kept(true));
    obs.start();
    const liste = document.querySelector('[role="log"]')!;
    deleteNative(liste);
    obs.stop();
    expect(liste.querySelector('.kt-translation')).toBeNull();
    const b = block(liste);
    expect(b?.querySelector('.kt-kept-mark')?.textContent).toBe('Deleted');
    expect(b?.querySelector('.kt-kept-text')?.textContent).toBe('palabras feas');
    expect(b?.querySelector('.kt-kept-tr')?.textContent).toBe('EN palabras feas');
    expect(liste.querySelectorAll('.kt-kept')).toHaveLength(1);
  });

  it('keeps them when 7TV marks the line deleted, once however often the class changes', () => {
    document.body.innerHTML = seventvChat(seventvRow('palabras feas', 'bob'));
    const obs = new ChatObserver(translate, () => false, kept(true));
    obs.start();
    const liste = document.querySelector('main.seventv-chat-list')!;
    const msg = liste.querySelector('.seventv-user-message')!;
    msg.classList.add('deleted');
    fire(liste, { type: 'attributes', target: msg, attributeName: 'class', addedNodes: [] as unknown as NodeList });
    fire(liste, { type: 'attributes', target: msg, attributeName: 'class', addedNodes: [] as unknown as NodeList });
    obs.stop();
    expect(liste.querySelectorAll('.kt-kept')).toHaveLength(1);
    expect(block(liste)?.querySelector('.kt-kept-text')?.textContent).toBe('palabras feas');
  });

  it('off, changes nothing: the translation goes and nothing is kept', () => {
    document.body.innerHTML = nativeChat(nativeRow('palabras feas', 'bob'));
    const obs = new ChatObserver(translate, () => false, kept(false));
    obs.start();
    const liste = document.querySelector('[role="log"]')!;
    deleteNative(liste);
    obs.stop();
    expect(liste.querySelector('.kt-translation')).toBeNull();
    expect(block(liste)).toBeNull();
  });

  it('never shows the words of one message as deleted under another', () => {
    document.body.innerHTML = seventvChat(seventvRow('palabras feas', 'bob'));
    const obs = new ChatObserver(translate, () => false, kept(true));
    obs.start();
    const liste = document.querySelector('main.seventv-chat-list')!;
    const msg = liste.querySelector('.seventv-user-message')!;
    // The same row, now with a message made of an emote only, then deleted.
    for (const el of liste.querySelectorAll('.text-token, .seventv-text-token')) el.remove();
    fire(liste, { type: 'childList', target: msg, addedNodes: [msg] as unknown as NodeList });
    msg.classList.add('deleted');
    fire(liste, { type: 'attributes', target: msg, attributeName: 'class', addedNodes: [] as unknown as NodeList });
    obs.stop();
    expect(block(liste)).toBeNull();
  });

  it('turned off, takes the kept line away', () => {
    document.body.innerHTML = nativeChat(nativeRow('palabras feas', 'bob'));
    const k = kept(true);
    const obs = new ChatObserver(translate, () => false, k);
    obs.start();
    const liste = document.querySelector('[role="log"]')!;
    deleteNative(liste);
    obs.stop();
    expect(block(liste)).not.toBeNull();
    k.setEnabled(false);
    expect(block(liste)).toBeNull();
  });
});

describe('waiting for the list', () => {
  const LISTE = nativeChat(nativeRow('hola amigos', 'bob'));
  const vivants = () => created.filter((o) => o.target && !o.disconnected);

  beforeEach(() => {
    vi.useFakeTimers();
    // A channel switch: the list is there, its rows are not yet (findChatContainer binds only a list with rows).
    document.body.innerHTML = nativeChat('');
  });
  afterEach(() => vi.useRealTimers());

  // The route poll and the container guard both call reset(). Each reset used
  // to start its own poll without stopping the pending one, and every chain
  // ended in attach(): the later attach overwrote the fields of the earlier one
  // and left its two observers connected for the life of the page.
  it('attaches once however many resets arrive meanwhile', () => {
    const obs = new ChatObserver(() => undefined);
    obs.start();
    obs.reset();
    obs.reset();
    document.body.innerHTML = LISTE;
    vi.advanceTimersByTime(2000);
    expect(vivants()).toHaveLength(2);
    obs.stop();
  });

  it('attaches nothing once stopped, even with an older poll pending', () => {
    const obs = new ChatObserver(() => undefined);
    obs.start();
    obs.reset();
    obs.stop();
    document.body.innerHTML = LISTE;
    vi.advanceTimersByTime(2000);
    expect(vivants()).toHaveLength(0);
  });
});

// P07: the list observer took every class change in the subtree, and 7TV, FFZ and BTTV
// change classes on hover, focus and animation all the time.
describe('class changes', () => {
  it('are watched on the row and the node holding the deleted mark, not across the list', () => {
    document.body.innerHTML = seventvChat(seventvRow('palabras', 'bob'));
    const obs = new ChatObserver(() => undefined);
    obs.start();
    const liste = document.querySelector('main.seventv-chat-list')!;
    const rec = created.find((r) => r.target === liste)!;
    expect(rec.options[0]).toEqual({ childList: true, subtree: true });
    const row = liste.querySelector('.seventv-message')!;
    const msg = liste.querySelector('.seventv-user-message')!;
    expect(rec.targets).toEqual([liste, row, msg]);
    expect(rec.options.slice(1).every((o) => (o as { subtree?: boolean }).subtree !== true)).toBe(true);
    obs.stop();
  });
});

// P13: with no rows the attach poll scanned the document twice a second for the life of the tab.
describe('the wait for a chat with no rows', () => {
  afterEach(() => vi.useRealTimers());

  it('backs off, and does not scan at all while the tab is hidden', async () => {
    vi.useFakeTimers();
    document.body.innerHTML = '';
    const delays: number[] = [];
    const real = globalThis.setTimeout;
    vi.spyOn(globalThis, 'setTimeout').mockImplementation(((fn: () => void, ms?: number) => {
      delays.push(ms ?? 0);
      return real(fn, ms);
    }) as typeof setTimeout);
    const obs = new ChatObserver(() => undefined);
    obs.start();
    await vi.advanceTimersByTimeAsync(5 * 60_000);
    obs.stop();
    expect(delays[0]).toBe(500);
    expect(delays).toContain(1000);
    expect(delays).toContain(5000);
    // Two minutes of 500 ms polls would have been 600 scans in five minutes.
    expect(delays.length).toBeLessThan(120);

    delays.length = 0;
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    const scan = vi.spyOn(document, 'querySelectorAll');
    const hiddenObs = new ChatObserver(() => undefined);
    hiddenObs.start();
    await vi.advanceTimersByTimeAsync(10_000);
    hiddenObs.stop();
    expect(scan).not.toHaveBeenCalled();
    Reflect.deleteProperty(document, 'hidden');
  });

  // R-05: a chat opened in a background tab never attached while pausing was off.
  it('attaches in a hidden tab when "pause when hidden" is off, and waits when it is on', async () => {
    vi.useFakeTimers();
    document.body.innerHTML = nativeChat(nativeRow('hola amigos', 'bob'));
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    const waiting = new ChatObserver(() => undefined, () => false);
    waiting.start();
    expect(created.filter((r) => !r.disconnected)).toHaveLength(0);
    waiting.stop();
    const live = new ChatObserver(() => undefined, () => true);
    live.start();
    expect(created.filter((r) => !r.disconnected).length).toBeGreaterThan(0);
    live.stop();
    Reflect.deleteProperty(document, 'hidden');
  });
});

// The hide rule keys off a stamp. If the site drops our translation node but keeps
// the host element, the stamp stayed and the original stayed at font-size 0.
describe('a translation removed by the site', () => {
  it('takes the stamp off the line, and leaves it while a translation is still there', () => {
    const obs = new ChatObserver(() => undefined);
    obs.start();
    const cb = created.find((c) => c.cb)?.cb;
    const host = document.querySelector('[data-a-target="chat-message-text"]')!;
    host.setAttribute('data-kt-tr', 'block');
    host.insertAdjacentHTML('beforeend', '<div class="kt-translation">x</div>');
    const gone = document.createElement('div');
    cb?.([{ target: host, removedNodes: [gone], addedNodes: [] } as unknown as MutationRecord], {} as MutationObserver);
    expect(host.getAttribute('data-kt-tr')).toBe('block');
    host.querySelector('.kt-translation')!.remove();
    cb?.([{ target: host, removedNodes: [gone], addedNodes: [] } as unknown as MutationRecord], {} as MutationObserver);
    expect(host.hasAttribute('data-kt-tr')).toBe(false);
    obs.stop();
  });
});

// Twitch follows a new message, not a row that grows: a translation landing on the
// last line of a slow chat stayed under the fold until someone else wrote.
describe('a list at its bottom', () => {
  let live = 0;
  let resized: () => void = () => undefined;
  class FakeResize {
    constructor(cb: ResizeObserverCallback) {
      live++;
      resized = () => cb([], this as unknown as ResizeObserver);
    }
    observe(): void {}
    disconnect(): void {
      live--;
      resized = () => undefined;
    }
  }

  /** The list as Twitch lays it out: a 600 px scroller around a list as tall as every row. */
  function attach(total: number, scrollTop: number, rounding = 0) {
    live = 0;
    vi.stubGlobal('ResizeObserver', FakeResize);
    document.body.innerHTML = `<div id="scroller" style="overflow-y: scroll"><div>${nativeChat(nativeRow('hola amigos', 'bob'))}</div></div>`;
    // The nearest box that scrolls, as on the page.
    const list = document.querySelector<HTMLElement>('.scrollable-area')!;
    list.style.overflowY = 'scroll';
    let height = total;
    let box = 600;
    let hovered = false;
    Object.defineProperty(list, 'scrollHeight', { configurable: true, get: () => height });
    Object.defineProperty(list, 'clientHeight', { get: () => box });
    // A browser never scrolls past the end; jsdom keeps whatever it is given.
    let top = scrollTop;
    const end = () => height - box - rounding;
    Object.defineProperty(list, 'scrollTop', { get: () => top, set: (v: number) => void (top = Math.min(v, end())) });
    vi.spyOn(list, 'matches').mockImplementation((sel: string) => sel === ':hover' && hovered);
    const observer = new ChatObserver(() => undefined);
    observer.start();
    resized();
    return {
      list,
      observer,
      grow: (to: number) => ((height = to), (top = Math.min(top, end())), resized()),
      enlarge: (to: number) => ((box = to), (top = Math.min(top, end())), list.dispatchEvent(new Event('scroll'))),
      arrive: () => list.querySelector('[role="log"]')!.append(document.createElement('div')),
      scroll: (to: number) => ((list.scrollTop = to), list.dispatchEvent(new Event('scroll'))),
      hover: (on: boolean) => ((hovered = on), on || list.dispatchEvent(new MouseEvent('mouseleave'))),
    };
  }

  // Nothing scrolls around the lines of a clip but the page: it must stay where the reader has it.
  it('never moves the page around a clip', () => {
    live = 0;
    vi.stubGlobal('ResizeObserver', FakeResize);
    document.body.innerHTML = `<div id="scroller" style="overflow-y: scroll">${clipChat(clipRow('hola amigos', 'bob'))}</div>`;
    const page = document.querySelector<HTMLElement>('#scroller')!;
    let height = 600;
    Object.defineProperty(page, 'scrollHeight', { get: () => height });
    Object.defineProperty(page, 'clientHeight', { get: () => 600 });
    const seen: string[] = [];
    const observer = new ChatObserver((m) => void seen.push(m.text));
    observer.start();
    expect(seen).toEqual(['hola amigos']);
    height = 2000;
    resized();
    expect(page.scrollTop).toBe(0);
    observer.stop();
  });

  it('stays there when a translation makes a row taller', () => {
    const { list, grow } = attach(5000, 4400);
    grow(5023);
    expect(list.scrollTop).toBe(4423);
    grow(5046);
    expect(list.scrollTop).toBe(4446);
  });

  it('leaves a reader who went back up where they are, however much the list grows', () => {
    const { list, grow, scroll } = attach(5000, 4400);
    scroll(4200);
    grow(5023);
    grow(6000);
    expect(list.scrollTop).toBe(4200);
    vi.useFakeTimers();
    scroll(5400);
    vi.advanceTimersByTime(100);
    grow(6023);
    expect(list.scrollTop).toBe(5423);
    vi.useRealTimers();
  });

  it('lets go at the first pixel up, whatever moved it, and at the wheel before that pixel', () => {
    const { list, grow, scroll } = attach(5000, 4400);
    scroll(4399);
    grow(5023);
    expect(list.scrollTop).toBe(4399);
    scroll(4423);
    list.dispatchEvent(new WheelEvent('wheel', { deltaY: -100 }));
    grow(5046);
    expect(list.scrollTop).toBe(4423);
  });

  it('lets go at a key that goes up, even when the site scrolled further down just before', () => {
    const { list, grow, arrive, scroll } = attach(5000, 4400);
    vi.useFakeTimers();
    // The last message came with 100 pixels, the site went to its end, the key took 40 back.
    arrive();
    grow(5100);
    scroll(4500);
    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
    scroll(4460);
    vi.advanceTimersByTime(300);
    grow(5123);
    vi.advanceTimersByTime(300);
    expect(list.scrollTop).toBe(4460);
    vi.useRealTimers();
  });

  it('lets go at Shift and Space, which goes up a page', () => {
    const { list, grow } = attach(5000, 4400);
    list.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', shiftKey: true }));
    grow(5023);
    expect(list.scrollTop).toBe(4400);
  });

  it.each(['a wheel down', 'a new message'])('follows again a reader a shorter list left at its end, after %s', (how) => {
    vi.useFakeTimers();
    const { list, grow, arrive, scroll } = attach(5000, 4400);
    scroll(4380);
    vi.advanceTimersByTime(100);
    grow(4700);
    vi.advanceTimersByTime(100);
    if (how === 'a new message') arrive();
    else list.dispatchEvent(new WheelEvent('wheel', { deltaY: 100 }));
    // One line in, one line out: the site has nothing to scroll.
    grow(4700);
    vi.advanceTimersByTime(300);
    grow(4723);
    expect(list.scrollTop).toBe(4123);
    vi.useRealTimers();
  });

  it('keeps following when a key moves nothing up', () => {
    const { list, grow } = attach(5000, 4400);
    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
    grow(5023);
    expect(list.scrollTop).toBe(4423);
  });

  it('still follows when the scroll of the last message is announced after the growth', () => {
    const { list, grow, hover } = attach(5000, 4400);
    hover(true);
    grow(5023);
    list.dispatchEvent(new Event('scroll'));
    hover(false);
    expect(list.scrollTop).toBe(4423);
  });

  it('moves nothing under the pointer, and catches up when it leaves', () => {
    const { list, grow, hover } = attach(5000, 4400);
    hover(true);
    grow(5023);
    expect(list.scrollTop).toBe(4400);
    hover(false);
    expect(list.scrollTop).toBe(4423);
  });

  it('asks for no size when the chat scrolls, only once the page is laid out', () => {
    vi.useFakeTimers();
    const { list, scroll } = attach(5000, 4400);
    const sizes = vi.spyOn(list, 'scrollHeight', 'get');
    for (let i = 0; i < 20; i++) scroll(4400);
    expect(sizes).not.toHaveBeenCalled();
    vi.advanceTimersByTime(100);
    expect(sizes).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('still follows after a line was taken out and the list got shorter', () => {
    const { list, grow } = attach(5000, 4400);
    grow(4950);
    list.dispatchEvent(new Event('scroll'));
    grow(4973);
    expect(list.scrollTop).toBe(4373);
  });

  it('does not take a line removed under the pointer for the reader going up', () => {
    const { list, grow, hover, scroll } = attach(5000, 4400);
    vi.useFakeTimers();
    hover(true);
    grow(5050);
    grow(5030);
    scroll(4380);
    vi.advanceTimersByTime(100);
    hover(false);
    expect(list.scrollTop).toBe(4430);
    vi.useRealTimers();
  });

  it('knows the bottom of a zoomed page, where the sizes do not add up', () => {
    const { list, grow, scroll } = attach(5000, 4398.6, 1.4);
    grow(5023);
    expect(list.scrollTop).toBe(4421.6);
    scroll(4420.6);
    grow(5046);
    expect(list.scrollTop).toBe(4420.6);
  });

  it('does not take a reader who went back up for one at the bottom when the list shrinks to them', () => {
    vi.useFakeTimers();
    const { list, grow, scroll } = attach(5000, 4400);
    scroll(4380);
    vi.advanceTimersByTime(100);
    // The reading language changes: every translation goes, then comes back.
    grow(4900);
    // The browser announces the move it made.
    list.dispatchEvent(new Event('scroll'));
    vi.advanceTimersByTime(100);
    grow(4900);
    grow(5000);
    expect(list.scrollTop).toBe(4300);
    // Back at the bottom on their own, they are followed again.
    scroll(4400);
    vi.advanceTimersByTime(100);
    grow(5023);
    expect(list.scrollTop).toBe(4423);
    vi.useRealTimers();
  });

  // Twitch keeps its list short by taking lines off the top, and the browser moves the scroll
  // position with them so that nothing jumps. Read as the reader going up, the newest lines
  // stayed under the fold until someone else wrote (measured 2026-12-28, up to a whole screen).
  describe('when the site takes old lines off the top', () => {
    function trimmed() {
      vi.useFakeTimers();
      const chat = attach(5000, 4400);
      const log = chat.list.querySelector('[role="log"]')!;
      /** How much was taken off above the lines still there. */
      let gone = 0;
      for (let i = 0; i < 9; i++) log.append(document.createElement('div'));
      // As a browser answers: a line that is not displayed has no height, and sits at 0.
      const lines = [...log.children] as HTMLElement[];
      const shown = (line: HTMLElement): boolean => line.isConnected && line.style.display !== 'none';
      lines.forEach((line, i) => {
        Object.defineProperty(line, 'offsetTop', { get: () => (shown(line) ? i * 500 - gone : 0) });
        Object.defineProperty(line, 'offsetHeight', { get: () => (shown(line) ? 500 : 0) });
      });
      const halfway = lines[lines.length >> 1]!;
      // The new lines, followed once they have slid in: the reader is at the end.
      chat.grow(5000);
      vi.advanceTimersByTime(300);
      chat.scroll(4400);
      vi.advanceTimersByTime(100);
      // 200 px go from the top while translations add 230 px: the list is only taller by 30.
      const trim = (): void => {
        log.firstElementChild!.remove();
        gone += 200;
        chat.grow(5030);
      };
      const later = (): void => {
        chat.grow(5053);
        vi.advanceTimersByTime(300);
      };
      return { ...chat, trim, later, halfway };
    }

    it('goes on following a reader at the end, the pointer on the chat or not', () => {
      const { list, scroll, trim, later, hover } = trimmed();
      hover(true);
      trim();
      scroll(4200);
      vi.advanceTimersByTime(100);
      later();
      hover(false);
      expect(list.scrollTop).toBe(4453);
      vi.useRealTimers();
    });

    // Selecting text past the edge, middle click scrolling, find in page: no wheel and no key says so.
    it('still lets go of a reader who goes up at the same moment by other means', () => {
      const { list, scroll, trim, later } = trimmed();
      trim();
      scroll(4100);
      vi.advanceTimersByTime(100);
      later();
      expect(list.scrollTop).toBe(4100);
      vi.useRealTimers();
    });

    // The line halfway down is only a mark: a moderator, another extension or a word just blocked can take it away.
    it.each([
      ['removed', (line: HTMLElement) => line.remove()],
      ['hidden', (line: HTMLElement) => void (line.style.display = 'none')],
    ])('tells the reader from the site when the line halfway down is %s', (_, takeAway) => {
      for (const [to, end] of [[4100, 4100], [4200, 4453]] as const) {
        const { list, scroll, trim, later, hover, halfway } = trimmed();
        hover(true);
        trim();
        takeAway(halfway);
        scroll(to);
        vi.advanceTimersByTime(100);
        later();
        hover(false);
        expect(list.scrollTop).toBe(end);
        vi.useRealTimers();
      }
    });

    // A burst, or the list drawn again: the position says nothing of the reader.
    it('goes on following when every line from halfway down is gone', () => {
      const { list, scroll, trim, later, hover } = trimmed();
      const lines = [...list.querySelector('[role="log"]')!.children];
      hover(true);
      trim();
      for (const line of lines.slice(lines.length >> 1)) line.remove();
      scroll(4200);
      vi.advanceTimersByTime(100);
      later();
      hover(false);
      expect(list.scrollTop).toBe(4453);
      vi.useRealTimers();
    });

    it('goes on following when the line halfway down was hidden all along', () => {
      const { list, scroll, trim, later, hover, halfway } = trimmed();
      halfway.style.display = 'none';
      scroll(4400);
      vi.advanceTimersByTime(100);
      hover(true);
      trim();
      scroll(4200);
      vi.advanceTimersByTime(100);
      later();
      hover(false);
      expect(list.scrollTop).toBe(4453);
      vi.useRealTimers();
    });
  });

  it('keeps following when the page is zoomed with the wheel', () => {
    const { list, grow } = attach(5000, 4400);
    // happy-dom's WheelEvent has no modifier keys.
    list.dispatchEvent(Object.assign(new WheelEvent('wheel', { deltaY: -100 }), { ctrlKey: true }));
    grow(5023);
    expect(list.scrollTop).toBe(4423);
  });

  it('lets a new message slide in, and catches up once the slide is over', () => {
    vi.useFakeTimers();
    const { list, grow, arrive, scroll } = attach(5000, 4400);
    arrive();
    grow(5040);
    expect(list.scrollTop).toBe(4400);
    vi.advanceTimersByTime(90);
    scroll(4420);
    grow(5063);
    vi.advanceTimersByTime(20);
    expect(list.scrollTop).toBe(4420);
    vi.advanceTimersByTime(200);
    expect(list.scrollTop).toBe(4463);
    vi.useRealTimers();
  });

  it('remembers across a reset that the list was at its bottom under the pointer', () => {
    const { list, observer, grow, hover } = attach(5000, 4400);
    hover(true);
    grow(5023);
    observer.reset();
    resized();
    expect(live).toBe(1);
    hover(false);
    expect(list.scrollTop).toBe(4423);
  });

  it('still follows after the chat box got taller, when a pinned message closes', () => {
    const { list, grow, enlarge } = attach(5000, 4400);
    enlarge(650);
    grow(5023);
    expect(list.scrollTop).toBe(4373);
  });

  it('does not forgive a move up because the chat box got taller without moving anyone', () => {
    vi.useFakeTimers();
    const { list, grow, enlarge, hover, scroll } = attach(5000, 4400);
    hover(true);
    grow(5060);
    enlarge(650);
    scroll(4360);
    vi.advanceTimersByTime(100);
    hover(false);
    expect(list.scrollTop).toBe(4360);
    vi.useRealTimers();
  });

  it('knows a zoomed chat box got taller, where the sizes do not add up', () => {
    const { list, grow, enlarge } = attach(5000, 4398.6, 1.4);
    enlarge(650);
    grow(5023);
    expect(list.scrollTop).toBe(4371.6);
  });

  it('still follows after a wheel up that moved nothing', () => {
    vi.useFakeTimers();
    const { list, grow } = attach(5000, 4400);
    list.dispatchEvent(new WheelEvent('wheel', { deltaY: -100 }));
    vi.advanceTimersByTime(100);
    grow(5023);
    expect(list.scrollTop).toBe(4423);
    vi.useRealTimers();
  });

  it('remembers while the tab is hidden that the list was at its bottom', () => {
    const { list, observer, grow } = attach(5000, 4400);
    observer.pause();
    grow(5023);
    observer.start();
    resized();
    expect(live).toBe(1);
    expect(list.scrollTop).toBe(4423);
  });

  it('lets go of the list on stop', () => {
    const { observer } = attach(5000, 4400);
    expect(live).toBe(1);
    observer.stop();
    expect(live).toBe(0);
  });
});

describe('a row with nothing to translate', () => {
  it('is told, with whether the line was deleted', () => {
    const native = document.querySelector('.chat-line__message')!;
    const list = native.parentElement!;
    const emote = native.cloneNode(true) as Element;
    emote.querySelector('[data-a-target="chat-message-text"]')!.remove();
    list.append(emote);
    const told: [Element, boolean][] = [];
    const obs = new ChatObserver(() => {}, () => false, undefined, (row, deleted) => void told.push([row, deleted]));
    obs.start();
    expect(told).toEqual([[emote, false]]);
    obs.stop();
  });

  it('is not told as a recycled row when the same message is read again', () => {
    const got: boolean[] = [];
    const obs = new ChatObserver((m) => void got.push(m.reused), () => false, undefined, () => true);
    obs.start();
    obs.reset();
    expect(got).toEqual([false, false]);
    obs.stop();
  });
});
