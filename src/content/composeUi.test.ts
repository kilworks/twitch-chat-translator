import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { toastSpy, sendSpy } = vi.hoisted(() => ({ toastSpy: vi.fn(), sendSpy: vi.fn() }));
vi.mock('./injector', () => ({ showToast: toastSpy }));
vi.mock('~/shared/messages', () => ({ send: sendSpy }));

import { insertIntoComposer, isComposePreviewVisible, isSuggestionOpen, mountComposePreview, readComposerText, unmountComposePreview, updateComposePreview } from './composeUi';
import { ecrireDansSlate } from '~/background/slateWrite';

const writeText = vi.fn(() => Promise.resolve());

beforeEach(() => {
  toastSpy.mockReset();
  sendSpy.mockReset();
  // No editor reachable in the page world unless a test says otherwise.
  sendSpy.mockResolvedValue({ type: 'error', payload: { message: 'no editor' } });
  writeText.mockReset();
  writeText.mockResolvedValue(undefined);
  vi.stubGlobal('navigator', { ...globalThis.navigator, clipboard: { writeText } });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  document.body.innerHTML = '';
});

describe('a mention in the preview', () => {
  it('is set apart from the Arabic or Hebrew words after it', () => {
    const box = document.body.appendChild(document.createElement('textarea'));
    mountComposePreview(box, 'ar', { onInsert: () => undefined });
    updateComposePreview({ kind: 'ready', text: '@viewer_23 مرحبا', provider: 'google' });
    const words = document.querySelector('.kt-compose-text');
    expect(words?.querySelector('bdi')?.textContent).toBe('@viewer_23');
    expect(words?.textContent).toBe('@viewer_23 مرحبا');
    unmountComposePreview();
  });
});

describe('a press on the preview', () => {
  /** How many times pressing the shown preview so inserted it, and whether the box kept the focus. */
  const press = (init: MouseEventInit): { inserted: number; focusKept: boolean } => {
    const onInsert = vi.fn();
    mountComposePreview(document.body.appendChild(document.createElement('textarea')), 'en', { onInsert });
    updateComposePreview({ kind: 'ready', text: 'hello', provider: 'google' });
    const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true, ...init });
    document.querySelector('.kt-compose-text')!.dispatchEvent(event);
    unmountComposePreview();
    return { inserted: onInsert.mock.calls.length, focusKept: event.defaultPrevented };
  };

  it('inserts with the left button', () => {
    expect(press({ button: 0 })).toEqual({ inserted: 1, focusKept: true });
  });

  it.each([
    ['middle', 1],
    ['right', 2],
  ])('leaves the message alone with the %s button', (_, button) => {
    expect(press({ button })).toEqual({ inserted: 0, focusKept: true });
  });

  it('takes Ctrl and a click for the right button on a Mac, where it opens the menu', () => {
    expect(press({ button: 0, ctrlKey: true }).inserted).toBe(1);
    vi.stubGlobal('navigator', { platform: 'MacIntel' });
    expect(press({ button: 0, ctrlKey: true }).inserted).toBe(0);
    expect(press({ button: 0 }).inserted).toBe(1);
  });
});

describe('readComposerText', () => {
  it('reads a textarea value', () => {
    const el = document.createElement('textarea');
    el.value = 'bonjour';
    expect(readComposerText(el)).toBe('bonjour');
  });

  it('reads an input value', () => {
    const el = document.createElement('input');
    el.value = 'hola';
    expect(readComposerText(el)).toBe('hola');
  });

  it('reads a contenteditable as text', () => {
    const el = document.createElement('div');
    el.setAttribute('contenteditable', 'true');
    el.textContent = 'こんにちは';
    expect(readComposerText(el)).toBe('こんにちは');
  });

  // RECON/<config>/compose: an empty Slate block holds a zero-width no-break space.
  it('reads an empty Slate editor as empty', () => {
    const el = document.createElement('div');
    el.innerHTML =
      '<div data-slate-node="element"><span data-slate-node="text"><span data-slate-leaf="true"><span data-slate-zero-width="n" data-slate-length="0">\uFEFF<br></span></span></span></div>';
    expect(readComposerText(el).trim()).toBe('');
  });

  it('spells an emote drawn in the box as its name, one line per Slate block', () => {
    const el = document.createElement('div');
    el.innerHTML =
      '<div data-slate-node="element"><span data-slate-node="text">hola </span><img alt="Kappa"><span data-slate-node="text"> amigos</span></div>' +
      '<div data-slate-node="element"><span data-slate-node="text">dos</span></div>';
    expect(readComposerText(el)).toBe('hola Kappa amigos\ndos');
  });

  it('returns empty string for an empty composer', () => {
    expect(readComposerText(document.createElement('div'))).toBe('');
  });
});

describe('insertIntoComposer', () => {
  it('copies without touching the composer in copy mode', () => {
    const el = document.createElement('textarea');
    el.value = 'salut';
    insertIntoComposer(el, 'hi', 'copy');

    expect(writeText).toHaveBeenCalledWith('hi');
    expect(el.value).toBe('salut');
    expect(toastSpy).toHaveBeenCalled();
  });

  // Kick's native textarea layouts: the value has to go through the prototype
  // setter or React's value tracker never sees the change.
  it('replaces a textarea value and fires input so the page notices', () => {
    const el = document.createElement('textarea');
    el.value = 'bonjour';
    document.body.appendChild(el);
    const seen = vi.fn();
    el.addEventListener('input', seen);

    insertIntoComposer(el, 'hello', 'insert');

    expect(el.value).toBe('hello');
    expect(seen).toHaveBeenCalled();
    expect(writeText).not.toHaveBeenCalled();
  });

  // A rich contenteditable that ignores the synthetic insert is exactly what the
  // clipboard fallback exists for: the translation must not be silently lost.
  it('falls back to the clipboard when the editor ignores the insert', async () => {
    vi.useFakeTimers();
    const el = document.createElement('div');
    el.setAttribute('contenteditable', 'true');
    el.textContent = 'bonjour';
    document.body.appendChild(el);

    insertIntoComposer(el, 'hello', 'insert');
    expect(writeText).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(200);
    expect(writeText).toHaveBeenCalledWith('hello');
    expect(toastSpy).toHaveBeenCalled();
  });

  // The "did it apply?" probe compares before and after, which cannot distinguish
  // success from failure when the translation equals what was typed. Guessing wrong
  // here overwrites the user's clipboard, so it must not guess.
  it('leaves the clipboard alone when the translation matches what was typed', () => {
    vi.useFakeTimers();
    const el = document.createElement('div');
    el.setAttribute('contenteditable', 'true');
    el.textContent = 'ok';
    document.body.appendChild(el);
    el.addEventListener('beforeinput', (e) => {
      el.textContent = (e as InputEvent).data ?? '';
    });

    insertIntoComposer(el, 'ok', 'insert');
    vi.advanceTimersByTime(200);

    expect(writeText).not.toHaveBeenCalled();
  });

  it('falls back to a DOM replace when no editor answers in the page world', async () => {
    vi.useFakeTimers();
    const el = document.createElement('div');
    el.setAttribute('contenteditable', 'true');
    el.textContent = 'bonjour';
    document.body.appendChild(el);
    // Stand in for the editor honouring the synthetic beforeinput.
    el.addEventListener('beforeinput', (e) => {
      el.textContent = (e as InputEvent).data ?? '';
    });

    insertIntoComposer(el, 'hello', 'insert');
    await vi.advanceTimersByTimeAsync(200);

    expect(sendSpy).toHaveBeenCalledWith({ type: 'compose.write', text: 'hello', box: expect.any(String) });
    expect(el.textContent).toBe('hello');
    expect(writeText).not.toHaveBeenCalled();
  });

  // Slate written through its own API (background/slateWrite): no DOM event on top,
  // which would write the words a second time.
  it('does not take a slow write for a failed one, nor touch the clipboard', async () => {
    vi.useFakeTimers();
    const el = document.createElement('div');
    el.setAttribute('contenteditable', 'true');
    el.textContent = 'bonjour';
    document.body.appendChild(el);
    sendSpy.mockImplementation(
      () =>
        new Promise((ok) =>
          setTimeout(() => {
            el.textContent = 'hello';
            ok({ type: 'ack' });
          }, 440),
        ),
    );

    void insertIntoComposer(el, 'hello', 'insert');
    await vi.advanceTimersByTimeAsync(1_000);

    expect(el.textContent).toBe('hello');
    expect(writeText).not.toHaveBeenCalled();
  });

  it('copies the translation when the write is never answered', async () => {
    vi.useFakeTimers();
    const el = document.createElement('div');
    el.setAttribute('contenteditable', 'true');
    el.textContent = 'bonjour';
    document.body.appendChild(el);
    sendSpy.mockImplementation(() => new Promise(() => undefined));

    void insertIntoComposer(el, 'hello', 'insert');
    await vi.advanceTimersByTimeAsync(3_100);

    expect(writeText).toHaveBeenCalledExactlyOnceWith('hello');
  });

  it('leaves the box to the editor when the page-world write answers', async () => {
    vi.useFakeTimers();
    const el = document.createElement('div');
    el.setAttribute('contenteditable', 'true');
    el.textContent = 'bonjour';
    document.body.appendChild(el);
    const dom = vi.fn();
    el.addEventListener('beforeinput', dom);
    sendSpy.mockImplementation(async () => {
      el.textContent = 'hello';
      return { type: 'ack' };
    });

    insertIntoComposer(el, 'hello', 'insert');
    await vi.advanceTimersByTimeAsync(200);

    expect(dom).not.toHaveBeenCalled();
    expect(el.textContent).toBe('hello');
    expect(writeText).not.toHaveBeenCalled();
  });
});

// RECON/k01: signed in, Twitch opens `.autocomplete-match-list` for `:emote` and `@mention`.
// Tab then belongs to that list, and the preview must not cover it.
describe('isSuggestionOpen', () => {
  const open = (cls: string, height: number) => {
    const el = document.createElement('div');
    el.className = cls;
    vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({ height } as DOMRect);
    document.body.appendChild(el);
  };

  it("sees Twitch's own completion list when it has a box", () => {
    open('InjectLayout-sc-1i43xsx-0 autocomplete-match-list hMZHFO', 252);
    expect(isSuggestionOpen()).toBe(true);
  });

  it('ignores a list collapsed to nothing, and the page without one', () => {
    expect(isSuggestionOpen()).toBe(false);
    open('autocomplete-match-list', 0);
    expect(isSuggestionOpen()).toBe(false);
  });

  // Read on twitch.tv, 2026-12-28: behind "@name" nobody here has, the list stays up and says so.
  it('does not take a list with no match for an open one', () => {
    open('autocomplete-match-list', 20);
    const list = document.querySelector('.autocomplete-match-list')!;
    list.innerHTML = '<div class="scrollable-area"><span>No matches.</span></div>';
    expect(isSuggestionOpen()).toBe(false);
    list.innerHTML = '<div class="scrollable-area"><button data-a-target="@someone">someone</button></div>';
    expect(isSuggestionOpen()).toBe(true);
  });

  it("sees 7TV's popup too", () => {
    open('floating-container', 120);
    expect(isSuggestionOpen()).toBe(true);
  });
});

// Read as gone while it was refreshed, Tab left the message box and Escape was the site's.
describe('isComposePreviewVisible', () => {
  it('counts a translation being refreshed, not a first one still on its way', () => {
    const composer = document.createElement('textarea');
    document.body.append(composer);
    mountComposePreview(composer, 'en', { onInsert: () => undefined });
    updateComposePreview({ kind: 'loading' });
    expect(isComposePreviewVisible()).toBe(false);
    updateComposePreview({ kind: 'ready', text: 'hello', provider: 'google' });
    updateComposePreview({ kind: 'loading' });
    expect(isComposePreviewVisible()).toBe(true);
    updateComposePreview({ kind: 'hidden' });
    expect(isComposePreviewVisible()).toBe(false);
    unmountComposePreview();
  });
});

/** Twitch's box, and a worker that answers when told to. */
function slowBox() {
  const el = document.createElement('div');
  el.setAttribute('contenteditable', 'true');
  el.setAttribute('data-slate-editor', 'true');
  el.textContent = 'bonjour';
  document.body.append(el);
  let draw = (): void => undefined;
  const editor = { children: [{ children: [{ text: 'bonjour' }] }], selection: null, insertText: (t: string) => void (draw = () => void (el.textContent = t)) };
  Object.assign(el, { __reactFiber$x: { memoizedProps: { editor } } });
  let settle = (_r: unknown): void => undefined;
  let result = false;
  sendSpy.mockImplementation(() => new Promise((ok) => (settle = ok)));
  return {
    el,
    /** The page script runs: the editor has the words at once, the box once drawn. */
    land: () => {
      const m = sendSpy.mock.lastCall![0] as { text: string; box: string };
      result = ecrireDansSlate(m.text, m.box);
      return () => draw();
    },
    answer: () => settle({ type: result ? 'ack' : 'error' }),
    sendFails: () => settle({ type: 'error' }),
  };
}

// A worker asleep or busy answers late, and the page script then wrote whatever the box held by that time.
describe('a write that is slow to land', () => {
  let el: HTMLElement;
  let land: () => () => void;
  let answer: () => void;
  let sendFails: () => void;
  let typed: string;
  beforeEach(() => {
    vi.useFakeTimers();
    ({ el, land, answer, sendFails } = slowBox());
    typed = readComposerText(el);
  });

  it('gives up past the wait: the translation is copied once, and the late write touches nothing', async () => {
    insertIntoComposer(el, 'hello', 'insert');
    await vi.advanceTimersByTimeAsync(3_100);
    expect(writeText).toHaveBeenCalledExactlyOnceWith('hello');
    land()();
    answer();
    await vi.advanceTimersByTimeAsync(300);
    expect(readComposerText(el)).toBe(typed);
    expect(writeText).toHaveBeenCalledTimes(1);
  });

  it('never replaces what was typed since, nor copies over the clipboard for it', async () => {
    insertIntoComposer(el, 'hello', 'insert');
    await vi.advanceTimersByTimeAsync(500);
    el.append(' y mas');
    const now = readComposerText(el);
    await vi.advanceTimersByTimeAsync(0);
    land()();
    answer();
    await vi.advanceTimersByTimeAsync(4_000);
    expect(readComposerText(el)).toBe(now);
    expect(writeText).not.toHaveBeenCalled();
  });

  it('does not write by the other way either once the text changed and the worker fails', async () => {
    insertIntoComposer(el, 'hello', 'insert');
    el.append(' y mas');
    const now = readComposerText(el);
    el.addEventListener('beforeinput', (e) => (el.textContent = (e as InputEvent).data));
    sendFails();
    await vi.advanceTimersByTimeAsync(4_000);
    expect(readComposerText(el)).toBe(now);
  });

  it('copies nothing when it landed just before the wait ended', async () => {
    insertIntoComposer(el, 'hello', 'insert');
    await vi.advanceTimersByTimeAsync(2_990);
    // The editor holds the words, a busy page draws them late.
    const draw = land();
    answer();
    await vi.advanceTimersByTimeAsync(400);
    draw();
    await vi.advanceTimersByTimeAsync(500);
    expect(readComposerText(el)).toContain('hello');
    expect(writeText).not.toHaveBeenCalled();
  });

  it('is over as soon as the text changed: what sends is not held for nothing', async () => {
    const over = vi.fn();
    void insertIntoComposer(el, 'hello', 'insert')!.done.then(over);
    await vi.advanceTimersByTimeAsync(200);
    expect(over).not.toHaveBeenCalled();
    el.append(' y mas');
    await vi.advanceTimersByTimeAsync(0);
    expect(over).toHaveBeenCalled();
  });

  it('copies nothing for a box the reader left with its channel', async () => {
    insertIntoComposer(el, 'hello', 'insert');
    el.remove();
    await vi.advanceTimersByTimeAsync(3_100);
    expect(writeText).not.toHaveBeenCalled();
  });

  it('is over once the other way has written, not after the look at the clipboard', async () => {
    el.addEventListener('beforeinput', (e) => (el.textContent = (e as InputEvent).data));
    const over = vi.fn();
    void insertIntoComposer(el, 'hello', 'insert')!.done.then(over);
    sendFails();
    await vi.advanceTimersByTimeAsync(20);
    expect(el.textContent).toBe('hello');
    expect(over).toHaveBeenCalled();
  });

  it('lets a write that lands in time through', async () => {
    insertIntoComposer(el, 'hello', 'insert');
    await vi.advanceTimersByTimeAsync(2_000);
    land()();
    answer();
    await vi.advanceTimersByTimeAsync(3_000);
    expect(readComposerText(el)).toContain('hello');
    expect(writeText).not.toHaveBeenCalled();
  });
});
