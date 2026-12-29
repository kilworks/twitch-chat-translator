import { afterEach, describe, expect, it, vi } from 'vitest';
import { ecrireDansSlate } from './slateWrite';

type Point = { path: number[]; offset: number };
type Range = { anchor: Point; focus: Point };

/** As much of a Slate editor as the write uses, with the one rule of its history that matters. */
function editor(lines: string[]) {
  /** Undo batches, each the box as it was before. */
  const undos: string[][] = [['']];
  let text = [...lines];
  let pending = 0;
  const e = {
    children: lines.map((l) => ({ children: [{ text: l }] })),
    selection: null as Range | null,
    apply: vi.fn((op: { newProperties: Range }) => {
      pending++;
      e.selection = op.newProperties;
    }),
    insertText(t: string) {
      // An operation still pending makes this one part of the last batch (the typing).
      if (pending === 0) undos.push([...text]);
      const all = e.selection?.anchor.path[0] === 0 && e.selection.anchor.offset === 0 && e.selection.focus.offset === text.at(-1)!.length;
      text = all ? [t] : [...text, t];
    },
  };
  return { e, undo: () => undos.pop()!.join('\n'), box: () => text.join('\n') };
}

function mount(e: object): void {
  const el = document.createElement('div');
  el.setAttribute('data-slate-editor', 'true');
  el.dataset.ktComposer = 'b';
  Object.assign(el, { __reactFiber$x: { return: { memoizedProps: { editor: e } } } });
  document.body.append(el);
}

afterEach(() => (document.body.innerHTML = ''));

describe('the write into Twitch’s editor', () => {
  it('replaces the whole draft, every line of it', () => {
    const { e, box } = editor(['bonjour tout', 'le monde']);
    mount(e);
    expect(ecrireDansSlate('hello everyone', 'b')).toBe(true);
    expect(box()).toBe('hello everyone');
  });

  it('leaves the draft one undo away', () => {
    const { e, undo } = editor(['bonjour tout le monde']);
    mount(e);
    ecrireDansSlate('hello everyone', 'b');
    expect(undo()).toBe('bonjour tout le monde');
  });

  it('leaves a box whose mark was withdrawn, or is another write’s', () => {
    const { e, box } = editor(['bonjour']);
    mount(e);
    expect(ecrireDansSlate('hello', 'older')).toBe(false);
    expect(box()).toBe('bonjour');
  });

  it('gives up where there is no editor', () => {
    expect(ecrireDansSlate('hello', 'b')).toBe(false);
  });

  it('gives up on a box with no editor behind it, or an editor with no text', () => {
    const bare = document.body.appendChild(document.createElement('div'));
    bare.setAttribute('data-slate-editor', 'true');
    bare.dataset.ktComposer = 'b';
    expect(ecrireDansSlate('hello', 'b')).toBe(false);
    bare.remove();
    mount({ children: [], selection: null, insertText: vi.fn() });
    expect(ecrireDansSlate('hello', 'b')).toBe(false);
  });
});
