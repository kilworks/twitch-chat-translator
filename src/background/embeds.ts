/**
 * The chats open in a frame: a player embedded in another site.
 *
 * An update cuts the script of every open page, and the worker gives it back to the tabs whose URL is
 * Twitch's. The tab of an embed has another site's URL, and looking for its frame would take one more
 * permission (webNavigation). So the frame says when it opens and closes, and the browser signs that
 * message with the tab and the document it came from. A document id is random and names no site.
 *
 * An id goes when its page closes, when it has been used, and at the start of the browser (a crash
 * says nothing on its way out).
 */
const EMBEDS_KEY = 'kt.embeds';
/** The oldest goes first. */
export const EMBEDS_MAX = 100;

type Embed = [tabId: number, documentId: string];

const isEmbed = (e: unknown): e is Embed => Array.isArray(e) && typeof e[0] === 'number' && typeof e[1] === 'string';

async function read(): Promise<Embed[]> {
  const raw: unknown = (await chrome.storage.local.get(EMBEDS_KEY))[EMBEDS_KEY];
  return Array.isArray(raw) ? raw.filter(isEmbed) : [];
}

async function drop(gone: (e: Embed) => boolean): Promise<void> {
  const known = await read();
  const left = known.filter((e) => !gone(e));
  if (left.length < known.length) await chrome.storage.local.set({ [EMBEDS_KEY]: left });
}

/** One at a time: two embeds starting together would lose one. */
let queue: Promise<unknown> = Promise.resolve();
function inTurn<T>(job: () => Promise<T>): Promise<T> {
  const run = queue.then(job);
  queue = run.catch(() => undefined);
  return run;
}

export function noteEmbed({ tab, documentId }: { tab?: { id?: number }; documentId?: string }, open: boolean): Promise<void> {
  return inTurn(async () => {
    // No documentId in Firefox, which gives every open frame its new script by itself.
    if (!documentId) return;
    if (!open) return drop((e) => e[1] === documentId);
    if (tab?.id === undefined) return;
    const others = (await read()).filter((e) => e[1] !== documentId);
    await chrome.storage.local.set({ [EMBEDS_KEY]: [...others, [tab.id, documentId]].slice(-EMBEDS_MAX) });
  });
}

/** A closing tab does not wait for its frames to say they close. */
export const forgetTab = (tabId: number): Promise<void> => inTurn(() => drop((e) => e[0] === tabId));

export const forgetEmbeds = (): Promise<void> => inTurn(() => chrome.storage.local.remove(EMBEDS_KEY));

/** Load the content script again in each embed the update cut. The new script names its page again. */
export async function reinjectEmbeds(files: string[]): Promise<void> {
  const embeds = await inTurn(async () => {
    const known = await read();
    await chrome.storage.local.remove(EMBEDS_KEY);
    return known;
  });
  await Promise.all(
    embeds.map(async ([tabId, documentId]) => {
      // A script of this version already listens there: a second one would read the same chat.
      const failed = await chrome.tabs.sendMessage(tabId, { type: 'ping' }, { documentId }).then(
        () => undefined,
        (e: unknown) => String(e),
      );
      if (failed === undefined) return noteEmbed({ tab: { id: tabId }, documentId }, true);
      // Any other refusal is a tab or a frame that is gone: forgotten, or it stays until the browser restarts.
      if (!/receiving end does not exist/i.test(failed)) return;
      // Refused when the page is gone: nothing to do for it.
      await chrome.scripting.executeScript({ target: { tabId, documentIds: [documentId] }, files }).catch(() => undefined);
    }),
  );
}
