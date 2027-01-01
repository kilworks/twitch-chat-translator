import { SLANG } from '~/shared/glossary';
import { isLaughter } from '~/shared/laughter';
import { linkMark, linksIn, trimLink, withoutMarks, WIDE_STOP } from '~/shared/links';
import { SHOUTED_END } from '~/shared/normalize';
import type { TextToken } from '~/shared/types';

// Emotes drawn by Twitch, 7TV, BTTV or FFZ are images and never reach this text
// (selectors.ts reads text fragments only). What does reach it: an emote name a viewer
// without the extension sees as a word, @mentions and bare URLs. `[emote:<id>:<name>]`
// is the composer's own markup for an emote (composeLogic).
const EMOTE_RE = /\[emote:(\d+):([^\]]+)\]/g;
/** Not behind a Latin letter, a digit or an address's own signs: any other sign, or a word of a script without spaces, may touch a name. */
/** A login has three characters or more: one or two Latin ones with another script behind are a localised name, "@dj하늘별". */
const SHORT_OPENED = String.raw`[a-z0-9_]{1,2}(?![a-z0-9_])[\p{L}\p{M}\p{N}_]{1,23}(?![\p{L}\p{M}\p{N}_])`;
const BEFORE_AT = String.raw`(^|[^\p{Script=Latin}\p{M}\p{N}_+%-])@`;
const MENTION_RE = new RegExp(`${BEFORE_AT}(${SHORT_OPENED}|[a-z0-9_]{2,32})`, 'giu');
/**
 * Twitch shows Korean, Japanese and Chinese viewers under a name in their own script, and that is
 * what a mention of them reads. Only the Latin rule existed, so "@하늘별 안녕" sent the name to be
 * translated: the reader saw it as words, and a report carried them to a public post.
 */
const LOCAL_MENTION_RE = new RegExp(`${BEFORE_AT}(${SHORT_OPENED}|[a-z0-9_]{2,32}|[\\p{L}\\p{M}\\p{N}_]{2,25}(?=[\\s,.!?:${WIDE_STOP}]|$))`, 'giu');
/** A lone "@小明你好" may be a name and its sentence glued together: it still goes to the engine. */
const LONE_MENTION_RE = /^\s*@[\p{L}\p{M}\p{N}_]+[\s\p{P}\p{S}]*$/u;

function matchMentions(content: string): IterableIterator<RegExpMatchArray> {
  return content.matchAll(LONE_MENTION_RE.test(content) ? MENTION_RE : LOCAL_MENTION_RE);
}

/**
 * Real names that have the shape of an emote name once typed in chat, a lowercase stem
 * then a capital: "macOS" is written that way, "youTube" is a missed first capital.
 * Deleted, they left "I use every day" to translate. Compared without case, whole word only.
 */
const REAL_NAMES = [
  // Sites, apps and brands
  'YouTube', 'YouTuber', 'TikTok', 'TikToker', 'WhatsApp', 'FaceBook', 'FaceTime', 'SnapChat', 'LinkedIn', 'PayPal',
  'GitHub', 'GitLab', 'OnlyFans', 'SoundCloud', 'StreamElements', 'StreamLabs', 'DoorDash', 'McDonald',
  'RedBull', 'PlayStation', 'GameBoy', 'GameCube', 'GamePass', 'SteamDeck', 'AirPods', 'MacBook', 'AliExpress', 'BitCoin', 'MasterCard',
  'GeForce', 'NVidia', 'OnePlus', 'PowerPoint', 'PhotoShop', 'AfterEffects', 'DeepSeek', 'DeepMind', 'JavaScript', 'TypeScript',
  'WordPress', 'FreeBSD', 'MySQL', 'DeepL', 'FireFox', 'BlueSky', 'LibreOffice', 'OpenOffice', 'OneDrive', 'DropBox',
  // Games
  'CSGO', 'PokemonGO', 'GTAV', 'GTAVI', 'DayZ', 'WarZone', 'FortNite', 'MineCraft', 'OverWatch', 'BattleField', 'StarCraft', 'WarCraft',
  'HearthStone', 'RimWorld', 'FaceIt', 'SpeedRun', 'SpeedRunner', 'RuneScape', 'EldenRing', 'GeoGuessr', 'BeamNG', 'TrackMania',
  // Products that end with an acronym. Whole names, not "anything ending in PC": wavePC is an emote.
  'macOS', 'iPadOS', 'watchOS', 'tvOS', 'visionOS', 'webOS', 'wearOS', 'steamOS', 'chromeOS', 'hyperOS', 'harmonyOS',
  'openAI', 'metaAI', 'characterAI', 'googleAI', 'geminiAI', 'mistralAI', 'chatGPT', 'autoGPT',
  'appleTV', 'googleTV', 'androidTV', 'fireTV', 'smartTV', 'youTubeTV', 'plutoTV', 'twitchTV', 'kickTV', 'lastFM',
  'restAPI', 'twitchAPI', 'kickAPI', 'youTubeAPI', 'discordAPI', 'steamVR', 'metaVR', 'psVR', 'gtaRP', 'fiveM', 'redM', 'eaFC', 'fifaFC',
  'liverpoolFC', 'chelseaFC', 'arsenalFC', 'barcelonaFC', 'bayernFC', 'portoFC',
  'touchID', 'faceID', 'appleID', 'steamID', 'userID', 'playerID', 'discordID', 'gamingPC', 'miniPC',
  // People
  'LeBron', 'DeBruyne', 'VanDijk', 'DiCaprio', 'McGregor', 'McLaren', 'DeRozan', 'DeNiro',
];

/** The edges of a word, for the rules below: to `\b` alone, the "Ç" of "ÇokGüzel" is a space. Latin only: an emote glued to Korean is still one. */
const WORD_START = String.raw`(?<![\u00C0-\u024F\u1E00-\u1EFF])\b`;
const WORD_END = String.raw`\b(?![\u00C0-\u024F\u1E00-\u1EFF])`;

/**
 * What a lowercase stem and a capital can be besides an emote, as a pattern without the
 * `i` flag (the composer splices it into a bigger one): a name of the list, or
 * "zuschauerInnen", which is how German writes both genders.
 */
function notAnEmote(): string {
  const anyCase = (name: string): string => name.replace(/[a-z]/gi, (c) => `[${c.toLowerCase()}${c.toUpperCase()}]`);
  return String.raw`(?:(?:${REAL_NAMES.map(anyCase).join('|')})(?:s|\d+)?|[a-z]{4,}Innen)\b`;
}

/**
 * An emote name typed as a word (pepeLaugh, catJam, PogChamp): a lowercase
 * stem of two letters or more then a capital, or a PascalCase emote family.
 * Shared with the composer, which keeps these out of what the engine reads.
 * The measurement behind the shape is in stripInlineEmoteNames.
 */
export const EMOTE_NAME_RE = new RegExp(
  String.raw`${WORD_START}(?:(?=[a-z]{2,}[A-Z])(?!${notAnEmote()}|${SHOUTED_END})[a-zA-Z][a-zA-Z0-9]*|(?:Pepe|Peepo|Pepo|Pepega|Pog|Pause|Feels|Weird|Okay|Monka|Widepeepo)[A-Z][a-zA-Z0-9]*|BibleThump|ResidentSleeper|NotLikeThis|WutFace|DansGame|SeemsGood|HeyGuys|KomodoHype|CoolCat|TriHard|BabyRage)${WORD_END}`,
  'g',
);

/**
 * The emote names of the channel on screen, channel and global sets of 7TV, BTTV and FFZ
 * (background/emotes). Empty until the worker answers, and then the name heuristics below
 * are only the fallback: an exact list removes every emote and no real word.
 */
let channelEmotes: ReadonlySet<string> = new Set();
export function setChannelEmotes(names: Iterable<string>): void {
  channelEmotes = new Set(names);
}

/**
 * Cheermotes typed as text: a global prefix and an amount (Cheer100, Kappa500). Twitch draws
 * them as images natively, so this only catches a line read without that rendering.
 * The prefixes are Twitch's global cheermotes.
 */
const CHEER_RE =
  /(?<![\w])(?:Cheer|DoodleCheer|BibleThump|cheerwhal|Corgo|Scoops|uni|ShowLove|Party|SeemsGood|Pride|Kappa|FrankerZ|HeyGuys|DansGame|EleGiggle|TriHard|Kreygasm|4Head|SwiftRage|NotLikeThis|FailFish|VoHiYo|PJSalt|MrDestructoid|bday|RIPCheer|Shamrock|BitBoss|Streamlabs|Muxy|HolidayCheer|Goal|Anon|Charity)\d+(?![\w])/g;

/** Games typed in one word with their number, long enough for LONG_SLUG_RE to take them for an emote. */
const SERIES =
  'counterstrike|cyberpunk|battlefield|callofduty|eurovision|residentevil|finalfantasy|modernwarfare|assassinscreed|reddeadredemption|streetfighter|mortalkombat|forzahorizon|grandtheftauto|' +
  'metalgearsolid|footballmanager|farmingsimulator|eurotrucksimulator|kingdomhearts|dragonquest|monsterhunter|teamfortress|horizonzerodawn|darkestdungeon';

/** A small word of 13 characters or more that carries a digit: an emote's name, unless it is one of SERIES ("cyberpunk2077"). */
const LONG_SLUG_RE = new RegExp(
  String.raw`${WORD_START}(?!(?:${SERIES})\d+\b)(?=\w{13})[a-z]{3,}[a-z0-9]*\d[a-z0-9]*${WORD_END}`,
  'g',
);
const SUFFIXED_EMOTE_RE = new RegExp(String.raw`${WORD_START}\w{2,}(?:kiss|pog|clap|hype)\d*${WORD_END}`, 'gi');

export interface ParsedContent {
  /** Readable text with placeholders (`:emote:`, `[link]`, `@user`). */
  plain: string;
  /** ONLY the human words, emotes / mentions / urls removed. What detection and the filters read. */
  realText: string;
  /** realText with each of `links` kept in place as a linkMark: what goes to the engine. */
  linked: string;
  /** What travels as a place in the sentence, as typed, in the order of its marks: links, and the @names inside it. */
  links: string[];
  /** The @mentions that lead the line, as typed, each once: who it is for. They stay in front of the translation. */
  mentions: string[];
  tokens: TextToken[];
}

interface Marker {
  start: number;
  end: number;
  token: TextToken;
  plain: string;
}

/**
 * Words of the line to keep as typed (keptWords.ts), marked like links. It runs before the emote
 * names are stripped: "gg bobTheBuilder" lost the name it was meant to keep.
 */
export type KeepWords = (text: string, links: readonly string[]) => { text: string; links: string[] };

export function parseChatContent(content: string, keep?: KeepWords): ParsedContent {
  const markers: Marker[] = [];

  for (const match of content.matchAll(EMOTE_RE)) {
    if (match.index === undefined) continue;
    const id = match[1] ?? '';
    const name = match[2] ?? '';
    markers.push({
      start: match.index,
      end: match.index + match[0].length,
      token: { kind: 'emote', id, name },
      plain: ` :${name}: `,
    });
  }

  for (const match of linksIn(content)) {
    if (match.index === undefined) continue;
    const href = trimLink(match[0]);
    if (overlaps(markers, match.index, match.index + href.length)) continue;
    markers.push({
      start: match.index,
      end: match.index + href.length,
      token: { kind: 'url', href },
      plain: ' [link] ',
    });
  }

  for (const match of matchMentions(content)) {
    if (match.index === undefined) continue;
    const lead = match[1] ?? '';
    const user = match[2] ?? '';
    const absStart = match.index + lead.length;
    const absEnd = absStart + 1 + user.length; // '@' + user
    if (overlaps(markers, absStart, absEnd)) continue;
    markers.push({
      start: absStart,
      end: absEnd,
      token: { kind: 'mention', user: user.toLowerCase() },
      plain: ` @${user} `,
    });
  }

  markers.sort((a, b) => a.start - b.start);

  const tokens: TextToken[] = [];
  let cursor = 0;
  const plainParts: string[] = [];

  for (const m of markers) {
    if (m.start > cursor) {
      const slice = content.slice(cursor, m.start);
      tokens.push({ kind: 'text', value: slice });
      plainParts.push(slice);
    }
    tokens.push(m.token);
    plainParts.push(m.plain);
    cursor = m.end;
  }
  if (cursor < content.length) {
    const slice = content.slice(cursor);
    tokens.push({ kind: 'text', value: slice });
    plainParts.push(slice);
  }

  const plain = plainParts.join('').replace(/\s+/g, ' ').trim();
  const rawReal = tokens
    .filter((t): t is { kind: 'text'; value: string } => t.kind === 'text')
    .map((t) => t.value)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
  // Strip inline emote names: tokens like "namedarumajankiss2", "LUL", "KEKW",
  // "peepoClap", "pepeLaugh" that are concatenated with real text. These are typically
  // camelCase/PascalCase with digits, or ALL-CAPS 3+ letter words that aren't real
  // words. We strip them to recover the translatable text underneath.
  const links: string[] = [];
  const strip = (t: string): string => (channelEmotes.size ? stripKnownEmotes(t, links.length) : stripInlineEmoteNames(t));
  // With a list, what was typed between two words still parts them: "going to work @bob work is hard" repeats nothing.
  const parted = tokens.map((t) => (t.kind === 'text' ? t.value : ` ${PART} `)).join('');
  const realText = channelEmotes.size ? strip(parted) : strip(rawReal);
  // "merci à @a et @b pour le raid", its names taken out, went to the engine as "merci à et pour le raid".
  const first = tokens.findIndex((t) => t.kind === 'url' || (t.kind === 'text' && /[\p{L}\p{N}]/u.test(t.value)));
  const typed = markers.map((m) => content.slice(m.start, m.end));
  const mentions = new Map<string, string>();
  let marker = 0;
  const words = tokens.map((t, i): string => {
    if (t.kind === 'text') return t.value;
    const as = typed[marker++] ?? '';
    if (t.kind === 'mention' && (first < 0 || i < first)) {
      if (!mentions.has(t.user)) mentions.set(t.user, as);
      return ' ';
    }
    if (t.kind === 'emote') return channelEmotes.size ? ` ${PART} ` : ' ';
    // One entry a link, a repeat wearing the mark of the first: a second entry had no mark, and came back at the end.
    if (!links.includes(as)) links.push(as);
    // Nothing added around a mark: what touches the link touches it in the translation too.
    return linkMark(links.indexOf(as));
  });
  const joined = words.join('').replace(/\s+/g, ' ').trim();
  const kept = keep?.(joined, links);
  if (kept && kept.links.length > links.length) return { plain, realText, linked: strip(kept.text), links: kept.links, mentions: [...mentions.values()], tokens };
  return { plain, realText, linked: links.length > 0 ? strip(joined) : realText, links, mentions: [...mentions.values()], tokens };
}

/** What was typed between two words and is no longer in the line. No letter, so no word; the first sign of a mark (links.ts). Never leaves stripKnownEmotes. */
const PART = '\uE000';

/**
 * Exact: the words that are an emote of this channel, and cheermotes. Case matters.
 * Channels also name emotes after words ("NO", "WAIT"), and one word lost turns a sentence
 * around: where the rest of the line is shouted, the plainest words stay.
 * The first `linkCount` marks are links and @names, no words of the line; a mark after them is a kept name, one of its words.
 */
function stripKnownEmotes(text: string, linkCount: number): string {
  const words = text.replace(CHEER_RE, ` ${PART} `).split(/\s+/).filter(Boolean);
  const isEmote = (w: string): boolean => channelEmotes.has(w);
  const rest = words.filter((w) => !isEmote(w) && w !== PART);
  const line = rest.join(' ');
  const shouted = isShouted(line) || (!/\p{Ll}/u.test(line) && rest.some((w) => PLAIN_WORDS.has(w)));
  if (shouted) return words.filter((w) => w !== PART && (!isEmote(w) || PLAIN_WORDS.has(w))).join(' ');

  const linkMarks = Array.from({ length: linkCount }, (_, i) => linkMark(i));
  // The line as it is judged: without links, emojis, nor the emotes that can be no word. "i need sleep KEKW" ends with "sleep".
  // The sign glued to a link stays: "well played @bob! sleep".
  const bare = (w: string): string => linkMarks.reduce((left, m) => left.replaceAll(m, ''), w);
  const speaks = (w: string): boolean => /[\p{L}\p{N}.!?。！？]/u.test(bare(w));
  const judged = words.flatMap((w, i) => (speaks(w) && (!isEmote(w) || mayBeWord(w)) ? [i] : []));
  const said = judged.map((i) => bare(words[i] ?? ''));
  // Beside a laugh or a cheer alone ("lol sleep") there is no sentence.
  if (said.every((w) => isEmote(w) || !/\p{L}/u.test(w) || isCheer(w))) return line;
  const kept = new Set(judged.filter((i, at) => isEmote(words[i] ?? '') && (GESTURE.test(words[i] ?? '') ? isGestureSaid(words, i) : isWordOfSentence(said, at, isRepeated(words, i)))));
  // "NO work today" without its NO says the opposite.
  const isBeforeKept = (i: number): boolean => kept.has(words.findIndex((w, j) => j > i && speaks(w) && (!isEmote(w) || kept.has(j))));
  return words.filter((w, i) => (w !== PART && !isEmote(w)) || kept.has(i) || (/^(?:NO|NOT|NEVER)$/.test(w) && isBeforeKept(i))).join(' ');
}

const isCheer = (word: string): boolean => {
  const w = word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  return /^(?:lol+|xd+|ggwp)$/.test(w) || isLaughter(w) || (SLANG.has(w) && SHOUTS.has(w));
};

/** What always has a word after it: "2 hours of sleep", "im at work". */
const LEADS_A_WORD = /^(?:an?|the|of|to|at|for|from|with|by|my|your|his|our|their)$/i;
/** Small names that are no word though they could be read as one. A name without a vowel (xdd) is none either. */
const SMALL_EMOTE = /^(?:[^aeiouy]+|buh+|uuh|plink|plonk|bleh|ome|forsen\w*|sadge|xdding|lule|nodders|nopers|dinkdonk|(?:peepo|pepe|monka|cat(?:jam|kiss)|ratjam|wideduck)\w*)$/;

/**
 * Channels also name emotes "work", "sleep" or "fox": in small letters, that may be the word.
 * shortcut: a small emote missing from SMALL_EMOTE is sent when typed in a sentence; a word lost costs more.
 */
function mayBeWord(name: string): boolean {
  return /^[a-z]{2,}$/.test(name) && !SMALL_EMOTE.test(name);
}

/**
 * Side by side in the line as typed, or in turn with other emotes and nothing said behind ("sleep KEKW sleep").
 * "im at work KEKW work sucks" says it twice and repeats nothing.
 */
function isRepeated(words: readonly string[], i: number): boolean {
  if (words[i - 1] === words[i] || words[i + 1] === words[i]) return true;
  const isFiller = (w: string | undefined): boolean => w !== undefined && (channelEmotes.has(w) || !/[\p{L}\p{N}\uE000]/u.test(w));
  if (!words.slice(i + 1).every(isFiller)) return false;
  let from = i;
  while (isFiller(words[from - 1])) from--;
  return words.slice(from).filter((w) => w === words[i]).length > 1;
}

/** The last words of a line that says all it had to: what follows is added to it. Short on purpose. */
const CLOSES =
  /(?:\S\s+\S+\s+(?:again|lol|lmf?ao|haha(?:ha)*|tho|though)|\b(?:so|too) (?:funny|cute|sad|annoying|boring|crazy|lucky|true|cool|scary)|(?:[!?。！？]|(?<!\.|\b(?:mrs?|ms|dr|st|vs))\.)["')\]]*)$/i;

/**
 * Part of the sentence, at its ends too ("sleep well", "i need sleep"), unless it is the emote for sure:
 * alone, repeated, beside another script only, or after a sentence already complete. In doubt the word
 * stays: a sentence cut short costs more than an emote left as text.
 */
function isWordOfSentence(words: readonly string[], i: number, repeated: boolean): boolean {
  if (LEADS_A_WORD.test(words[i - 1] ?? '')) return true;
  if (repeated) return false;
  // The other emotes around it say nothing: "he lost again fox sleep".
  const before = words.slice(0, i).filter((w) => !channelEmotes.has(w));
  const after = words.slice(i + 1).filter((w) => !channelEmotes.has(w));
  const isLetters = (w: string | undefined): boolean => /\p{L}/u.test(w ?? '');
  const isLatin = (w: string): boolean => /\p{Script=Latin}/u.test(w);
  const isBetween = isLetters(before.at(-1)) && isLetters(after[0]);
  // A laugh or a cheer behind it makes no sentence of it: "he lost! sleep lol".
  if (after.some((w) => isLatin(w) && !isCheer(w)) || (isBetween && !isCheer(after[0] ?? ''))) return true;
  return (isBetween || before.some(isLatin)) && !CLOSES.test(before.join(' '));
}

/** Names of a gesture: in a chat they are the emote far more often than the word. */
const GESTURE = /^(?:clap|nod|bonk)$/;
/**
 * What calls for a gesture at the end of a line, read from its start: "let him clap", "we can clap", not
 * "thank you clap" nor "yes we can clap", which had said it all.
 */
const BEFORE_GESTURE = new RegExp(
  [
    String.raw`\b(?:lets?|let's|don'?t|can'?t|won'?t|didn'?t|doesn'?t|must|gonna|just|and|or)$`,
    String.raw`\b(?:lets?|let's|makes?|made|watch) (?:you|he|she|him|her|them|us|me|all|every(?:one|body))$`,
    String.raw`\b(?:let|if|when) \S+$`,
    String.raw`\b(?:we|they|can|will|would|should) all$`,
    String.raw`(?<!\b(?:am|is|are|was|were|so do) )\b(?:i|we|they)$`,
    String.raw`(?:^|\b(?:you|we|all|chat|every(?:one|body)) )(?:pls|please)$`,
    String.raw`^(?:all|chat|every(?:one|body)|slow|big)$`,
    String.raw`(?<!\b(?:yes|yeah|yea|yep|no|nah|nope|sure|course),? )\b(?:i|we|you|he|she|they|chat|every(?:one|body)) (?:can|will|would|should)$`,
    String.raw`(?<!\bso )\b(?:can|could|will|would|should|did|do|does) (?:you|he|she|chat|every(?:one|body))$`,
  ].join('|'),
  'i',
);
/** What goes on with a gesture that opens a line. "the", "my" or "me" start a sentence of their own. */
const AFTER_GESTURE = /^(?:for|along|with|back|once|twice|if you)(?:\s|$)/i;

/** A gesture stays between two words, or beside one that calls for it ("clap for him", "lets all clap"). */
function isGestureSaid(words: readonly string[], i: number): boolean {
  if (isRepeated(words, i)) return false;
  const before = words[i - 1] ?? '';
  const after = words[i + 1] ?? '';
  // A link or kept name travels as a mark (\uE000...): no word of the sentence.
  const isWord = (w: string): boolean => /\p{L}/u.test(w) && !w.includes(PART) && !channelEmotes.has(w);
  if (LEADS_A_WORD.test(before) || BEFORE_GESTURE.test(words.slice(0, i).filter((w) => isWord(w) || mayBeWord(w)).join(' ')) || AFTER_GESTURE.test(words.slice(i + 1).join(' '))) return true;
  return isWord(before) && !/[.!?…,;:]$/.test(before) && isWord(after);
}

/** The words a sentence stands on, for an emote named like one of them. Any other emote goes: a list of those that are no words never ends. */
const PLAIN_WORDS = new Set(
  (
    'NO YES WAIT STOP WHY WHAT WHO HOW WHEN WHERE THE THIS THAT THESE THERE HERE HE SHE IT WE YOU THEY ME MY HIS HER YOUR HIM THEM ' +
    'IS ARE WAS WERE BE NOT NEVER DO DID DONT CAN CANT WILL HAS HAVE HAD GET GOT LET GIVE TAKE COME LOOK HELP RUN PLEASE ' +
    'AND OR BUT IF SO IN ON OUT OFF UP OF TO FOR WITH FROM ALL ONE MORE NOW AGAIN GOOD BAD NON OUI SI QUE'
  ).split(' '),
);

const CAPS_EMOTE_RE = /\b[A-Z0-9]{2,}(LUL|KEK|JAM|HUG|LOVE|WAVE|DAB)\d*\b/g;

/** Emotes of that shape by their stem: never words, so removed from a shouted sentence too. */
const KNOWN_CAPS_EMOTE_RE =
  /\b(?:RAT|DUCK|FROG|PEPO|POG|KEK|LUL|SAD|DANK|GACHI|GIGA|MEGA|HYPER|EXTREME|TRIPLE|WIDE|VIBE|ALIEN|CHIPI|TOP)(?:LUL|KEK|JAM|HUG|LOVE|WAVE|DAB)\d*\b/g;

/** Chat shorthand and cheers: beside an emote they are no sentence ("GG WP", "LETS GO"). */
const SHOUTS = new Set([
  ...SLANG,
  'lets', 'go', 'goo', 'gooo', 'lfg', 'ggwp', 'gl', 'hf', 'lol', 'omg', 'omfg', 'wtf', 'wth', 'idk', 'idc', 'tbh', 'imo', 'rn', 'irl', 'smh', 'af',
  'btw', 'pls', 'plz', 'thx', 'ty', 'tysm', 'gn', 'gm', 'wb', 'brb', 'afk', 'nt', 'ns', 'mvp', 'rip', 'xd',
]);
// Slang that is also an ordinary word says there is a sentence.
for (const w of ['based', 'aware', 'unaware', 'cringe', 'nope', 'yep', 'ratio', 'clap']) SHOUTS.delete(w);

/**
 * A sentence in capitals: no lowercase letter, and two different capital words that are neither chat
 * shorthand nor maybe emotes. Capital, not only "no lowercase": Korean or Arabic has neither.
 * Read once the emotes typed with small letters are out: "THE MICROWAVE pepeLaugh" is shouted.
 */
function isShouted(text: string): boolean {
  if (/\p{Ll}/u.test(text)) return false;
  const words = withoutMarks(text).replace(CAPS_EMOTE_RE, ' ').match(/(?<!\p{L})\p{Lu}{2,}(?!\p{L})/gu) ?? [];
  const said = new Set(words.map((w) => w.toLowerCase()).filter((w) => !SHOUTS.has(w)));
  // "YEP CLAP" is two words and still only chat slang: one of them must be a word of a sentence.
  return said.size > 1 && [...said].some((w) => !SLANG.has(w));
}

/**
 * Fallback before the channel's list is known: strip words that look like emote names.
 * Patterns:
 * - camelCase/PascalCase with digits (namedarumajankiss2, peepoClap, pepeLaugh)
 * - ALL-CAPS 3+ letters that aren't common words (KEKW, LULW, OMEGALUL)
 * - Words starting with lowercase then uppercase mid-word (catJam, monkaS)
 * Preserves real text around them.
 */
function stripInlineEmoteNames(text: string): string {
  return (
    text
      // Mixed-case emote names (pepeLaugh, catJam, peepoClap3, PogChamp, FeelsBadMan).
      //
      // This was every mixed-case word, and the brands it cost were the
      // sentence: "LeBron is the best player ever" reached the reader as "est
      // le meilleur joueur de tous les temps", "let's go to McDonald's" as
      // "allons à 's". Measured on two lists written before the rule, then on
      // two fresh ones it never saw: the old rule deleted 49 of 50 and 30 of 30
      // brand and person names (iPhone, YouTube, PlayStation, PayPal, a streamer handle). This
      // one deletes none, and still removes 50 of 50 and 23 of 29 emote names.
      // 7TV names start with a lowercase stem of two letters or more (iPhone and
      // eBay have one); PascalCase ones are taken by family. Kept, an emote name
      // is mangled by Google 44% of the time (peepoJoyeux), so the six that slip
      // through cost less than every brand did.
      .replace(EMOTE_NAME_RE, ' ')
      // A long all-lowercase slug, but only when it carries a digit.
      //
      // This used to be `[a-z]{3,}[a-z0-9]{10,}`: any lowercase word of 13
      // characters or more. Measured over 11583 words of the store listings it
      // destroyed completamente, almacenamiento, armazenamento, justifications,
      // communications, certifications, creditworthiness and conditionally, and
      // it caught exactly one emote name of thirteen, namedarumajankiss2, which
      // the suffix rule below already catches. Thirteen characters is an
      // ordinary word length in Spanish, Portuguese, Turkish, German, Finnish.
      .replace(LONG_SLUG_RE, ' ')
      // Known emote suffixes (common Kick/BTTV/7TV patterns).
      //
      // `ez` and `gg` were in this list and were pure damage. Turkish forms the
      // negative aorist with -mez, so etmez, istemez, gitmez, gerekmez and
      // gondermez were all deleted before translation, and Turkish is the second
      // most read of the localised listings. Spanish vez, Czech bez and kez went
      // the same way. All nine words this rule destroyed in that corpus came
      // from those two alternatives, and dropping them costs no emote: OMEGALUL
      // is still caught by `lul`.
      //
      // The suffixes split in two. kiss, pog, clap and hype end almost no word in
      // any of the 37 languages measured below, and keep the open rule, with a
      // two-letter stem so that Swedish skiss and French apogee survive.
      .replace(SUFFIXED_EMOTE_RE, ' ')
      // lul, kek, jam, hug, love, wave and dab are ordinary word endings, and the
      // open rule deleted them before translation. Measured on the 30000 most
      // frequent words of 37 languages (wordfreq), weighted by frequency: 23
      // words in 10000 of Romanian text, the -ul article (felul, copilul, rolul,
      // nivelul), 5 in Turkish (erkek), 5 in Latvian (-jam datives), 4 in
      // Hungarian (gyerekek), 2 to 3 in Indonesian, Malay, Slovenian,
      // Lithuanian and Portuguese (sejam, vejam). They now strip only when the
      // name is shouted in capitals, the way OMEGALUL and CATJAM are typed, or
      // when the stem is one of the emote families that wear these suffixes.
      .replace(/\b(pepe|peepo|widepeepo|monka|omega|cat|dog|blob)(lul|kek|jam|hug|love|wave|dab)\w*\b/gi, ' ')
      .replace(KNOWN_CAPS_EMOTE_RE, ' ')
      // In a sentence shouted whole, capitals say nothing: "ERKEK ARKADASI GELDI" is words.
      .replace(CAPS_EMOTE_RE, (m, _suffix, _at, line: string) => (isShouted(line) ? m : ' '))
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/**
 * The @mentions that lead a line, as typed, each once. They never go to the engine
 * (realText leaves them out), and they used to never come back either: with
 * "replace" display a reply lost who it answered. The translation now leads
 * with them.
 */
export function mentionsOf(content: string): string[] {
  return parseChatContent(content).mentions;
}

function overlaps(markers: Marker[], start: number, end: number): boolean {
  for (const m of markers) {
    if (start < m.end && end > m.start) return true;
  }
  return false;
}
