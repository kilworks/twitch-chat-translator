import { isSupportedLang, langOfTag, tagOfLang } from '~/shared/languages';
import { send } from '~/shared/messages';

/**
 * The channel's broadcast language and room id, from Twitch's GQL endpoint.
 *
 * `broadcastSettings.language` answered on 20/20 drawn channels (RECON/lang), queried with
 * the Client-Id the page itself sends. That id is read from the page at runtime, never
 * written here: the page's inline bootstrap script carries it, or the site's home page for the
 * popout and the embedded chat, which have none. GQL with a page Client-Id is
 * an undocumented interface, so every failure returns what is known and never throws; the
 * chat-based detection stays the fallback.
 */

const GQL = 'https://gql.twitch.tv/gql';

const CLIENT_ID_RE = /clientId\s*[=:]\s*["']([a-z0-9]{20,40})["']/i;

/** The Client-Id the Twitch page uses, from its inline scripts. */
export function readClientId(root: ParentNode = document): string | undefined {
  for (const s of root.querySelectorAll('script:not([src])')) {
    const m = CLIENT_ID_RE.exec(s.textContent ?? '');
    if (m) return m[1];
  }
  return undefined;
}

let homeClientId: string | undefined;

/** Same site, so no permission, and with neither the reader's session nor this page's address. Kept for the life of the page, even when there is none. */
async function clientIdFromHome(): Promise<string | undefined> {
  if (homeClientId === undefined) {
    const res = await fetch(`${location.origin}/`, { credentials: 'omit', referrerPolicy: 'no-referrer' });
    // An error page says nothing of the Client-Id: ask again next time.
    if (!res.ok) return undefined;
    homeClientId = CLIENT_ID_RE.exec(await res.text())?.[1] ?? '';
  }
  return homeClientId || undefined;
}

export interface ChannelMeta {
  /** Twitch user id of the channel: the room id the emote providers key their sets by. */
  roomId?: string;
  /** The channel's broadcast language as a supported ISO-2 code. */
  langIso?: string;
  /** The game of the live broadcast, or of the video on a VOD, as Twitch names it. */
  game?: string;
}

interface CachedMeta extends ChannelMeta {
  at: number;
}

interface UserNode {
  id?: string;
  broadcastSettings?: { language?: string | null } | null;
  stream?: { game?: { displayName?: string | null } | null } | null;
}
interface GqlResponse {
  data?: { user?: UserNode | null; video?: { game?: { displayName?: string | null } | null; owner?: UserNode | null } | null } | null;
  errors?: unknown[];
}

// The language is a setting the streamer can change; re-ask after this long.
const META_TTL_MS = 5 * 60_000;
const metaCache = new Map<string, CachedMeta>();
// Rapid route changes ask for the same channel twice; one request answers both.
const inflight = new Map<string, Promise<ChannelMeta>>();

// Last language seen per channel, so an answer that fails later still has one. Kept by the
// worker: a content script has no storage of its own to keep it in.

function queryFor(slug: string): { query: string; variables: Record<string, string> } {
  const fields = 'id broadcastSettings{language}';
  // On a VOD, the game is the video's: the owner's live stream may be playing another one.
  if (slug.startsWith('videos/'))
    return { query: `query($v:ID!){video(id:$v){game{displayName} owner{${fields}}}}`, variables: { v: slug.slice(7) } };
  return { query: `query($l:String!){user(login:$l){${fields} stream{game{displayName}}}}`, variables: { l: slug } };
}

async function fetchChannelMeta(slug: string): Promise<ChannelMeta> {
  const cached = metaCache.get(slug);
  if (cached && Date.now() - cached.at < META_TTL_MS && cached.roomId) return cached;
  const pending = inflight.get(slug);
  if (pending) return pending;

  const request = (async (): Promise<ChannelMeta> => {
    try {
      const clientId = readClientId() ?? (await clientIdFromHome());
      if (!clientId) return cached ?? {};
      const res = await fetch(GQL, {
        method: 'POST',
        headers: { 'Client-Id': clientId, 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(queryFor(slug)),
      });
      if (!res.ok) return cached ?? {};
      const data = (await res.json()) as GqlResponse;
      const video = data.data?.video;
      const user = data.data?.user ?? video?.owner ?? undefined;
      // Only a real answer about the channel says it plays nothing: an error, or no channel, keeps the last game.
      const answered = Boolean(user) && !data.errors?.length;
      const game = video ? video.game?.displayName : user?.stream?.game?.displayName;
      const rawLang = user?.broadcastSettings?.language;
      const lang = rawLang ? langOfTag(rawLang) : undefined;
      const meta: CachedMeta = {
        roomId: user?.id ?? cached?.roomId,
        // Twitch also says OTHER and ASL: no engine translates to those, the last real one serves.
        langIso: lang && isSupportedLang(lang) ? lang : cached?.langIso,
        game: answered ? game || undefined : cached?.game,
        at: Date.now(),
      };
      metaCache.set(slug, meta);
      if (meta.langIso) {
        try {
          void send({ type: 'lastlang.set', slug, lang: tagOfLang(meta.langIso) }).catch(() => undefined);
        } catch {
          /* no extension context (e.g. unit tests): non-fatal */
        }
      }
      return meta;
    } catch {
      return cached ?? {};
    } finally {
      inflight.delete(slug);
    }
  })();
  inflight.set(slug, request);
  return request;
}

export async function fetchRoomId(slug: string): Promise<string | undefined> {
  return (await fetchChannelMeta(slug)).roomId;
}

/**
 * The channel's chat language (ISO-2): the broadcast language, else the last one seen for
 * this channel (persisted), so compose keeps targeting it when GQL does not answer.
 */
export async function fetchChannelLangIso(slug: string): Promise<string | undefined> {
  const live = (await fetchChannelMeta(slug)).langIso;
  if (live) return live;
  try {
    const res = await send({ type: 'lastlang.get', slug });
    // Older versions stored a bare `pt` for every Portuguese channel.
    const last = res.type === 'lastlang' && res.lang ? langOfTag(res.lang) : undefined;
    return last && isSupportedLang(last) ? last : undefined;
  } catch {
    return undefined;
  }
}

/** The game of the live broadcast, whose name its chat keeps as typed; nothing when offline or unknown. */
export async function fetchChannelGame(slug: string): Promise<string | undefined> {
  return (await fetchChannelMeta(slug)).game;
}
