import type {
  CacheStats,
  ProviderStatus,
  TranslationOutcome,
  TranslationRequest,
  UsageStats,
} from './types';
import type { ChannelPause } from './channelLang';
import type { Settings } from './settings';
import type { UpdateStatus } from './version';
import type { UsageCounts, UsageEnv } from './usage';
import type { LidPrediction } from './lid/model';

/** One line the pipeline made up its mind about. Kept in memory only, never stored. */
export interface Decision {
  at: number;
  text: string;
  /** "translated", or the same reason the line carries in its tooltip. */
  outcome: string;
}

export type RuntimeMessage =
  | { type: 'translate'; payload: TranslationRequest }
  | { type: 'settings.get' }
  | { type: 'settings.set'; payload: Partial<Settings>; pause?: ChannelPause }
  | { type: 'settings.reset' }
  | { type: 'stats.get' }
  | { type: 'stats.reset' }
  | { type: 'providers.status' }
  | { type: 'cache.clear' }
  | { type: 'cache.stats' }
  | { type: 'open.options' }
  | { type: 'stats.local'; payload: { lang: string; chars: number } }
  | { type: 'deepl.usage' }
  | { type: 'update.status'; force?: boolean }
  | { type: 'debug.decisions' }
  /** Write a translation into the Slate composer, see background/slateWrite. */
  | { type: 'compose.write'; text: string; box: string }
  /** Opt-in usage counts from a page, about once a minute (shared/usage.ts). */
  | { type: 'usage.add'; counts: UsageCounts; env?: UsageEnv }
  /** The chat catalogue for one locale, kept out of the page script. */
  | { type: 'i18n.chat'; locale: string }
  /** Emote names of a channel (7TV, BTTV, FFZ, channel and global), see background/emotes. */
  | { type: 'emotes.get'; roomId?: string }
  /** Content scripts cannot read storage (restrictStorageAccess): these two memories go through the worker. */
  | { type: 'lastlang.get'; slug: string }
  | { type: 'lastlang.set'; slug: string; lang: string }
  | { type: 'hint.get' }
  | { type: 'hint.set'; value: number | boolean }
  /** On-device language classification in the service worker (public/lid/st3all-lin.bin). */
  | { type: 'lid.detect'; text: string }
  /** A table of public/spelling, asked by the first line that needs it (content/nativeSpelling.ts). */
  | { type: 'spelling.table'; lang: string }
  /** From a chat in a frame of another page, when it opens and closes (background/embeds.ts). */
  | { type: 'embed'; open: boolean }
  | { type: 'ping' };

export type RuntimeResponse =
  | { type: 'translate.result'; payload: TranslationOutcome }
  | { type: 'emotes'; names: string[] }
  | { type: 'settings'; payload: Settings }
  | { type: 'stats'; payload: UsageStats }
  | { type: 'cache.stats'; payload: CacheStats }
  | { type: 'providers'; payload: ProviderStatus[] }
  | { type: 'deepl.usage'; payload: { configured: boolean; count: number; limit: number } }
  | { type: 'update.info'; payload: UpdateStatus }
  | { type: 'debug.decisions'; payload: Decision[] }
  | { type: 'i18n.chat'; payload?: Record<string, string> }
  | { type: 'lastlang'; lang?: string }
  | { type: 'hint'; value?: number | boolean }
  | { type: 'lid.result'; payload?: LidPrediction }
  | { type: 'spelling.table'; payload?: string }
  | { type: 'ack' }
  | { type: 'error'; payload: { message: string } };

export function send(msg: RuntimeMessage): Promise<RuntimeResponse> {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(msg, (res: RuntimeResponse | undefined) => {
      const err = chrome.runtime.lastError;
      if (err) {
        reject(new Error(err.message));
        return;
      }
      if (!res) {
        reject(new Error('No response'));
        return;
      }
      resolve(res);
    });
  });
}

type HandlerResult = RuntimeResponse | void;

export function onMessage(
  handler: (
    msg: RuntimeMessage,
    sender: chrome.runtime.MessageSender,
  ) => Promise<HandlerResult> | HandlerResult,
): void {
  chrome.runtime.onMessage.addListener((msg: RuntimeMessage, sender, sendResponse) => {
    const result = handler(msg, sender);
    if (result instanceof Promise) {
      result
        .then((r) => {
          if (r) sendResponse(r);
        })
        .catch((err: unknown) =>
          sendResponse({
            type: 'error',
            payload: { message: err instanceof Error ? err.message : String(err) },
          } satisfies RuntimeResponse),
        );
      return true;
    }
    if (result) sendResponse(result);
    return false;
  });
}
