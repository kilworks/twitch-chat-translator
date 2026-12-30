<div align="center">

<img src="public/icons/icon128.png" alt="Twitch Chat Translator icon" width="96" height="96">

# Twitch Chat Translator

**Read any Twitch chat in your own language, and reply in the channel's.**<br>
Free, no account. 43 languages, on Chrome, Brave, Edge and Firefox.

[![Add to Chrome, Brave or Edge](https://img.shields.io/badge/Add_to-Chrome%2C_Brave%2C_Edge-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Add to Firefox](https://img.shields.io/badge/Add_to-Firefox-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![Join the Discord](https://img.shields.io/badge/Join_the-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/xM2C33PkmR)

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/cbfmiinjkceibkpdodaegnmpbeiempib?label=Chrome%20Web%20Store&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Chrome users](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkilworks%2Ftwitch-chat-translator%2Fstats%2Fusers.json&label=users&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Firefox Add-on](https://img.shields.io/amo/v/twitch-chat-translator-pkkls?label=Firefox%20Add-on&color=9146ff)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![CI](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/kilworks/twitch-chat-translator/badge)](https://scorecard.dev/viewer/?uri=github.com/kilworks/twitch-chat-translator)
[![MITNC-1.0](https://img.shields.io/badge/license-MITNC--1.0-blue.svg)](LICENSE)

<img src="screenshots/demo.gif" alt="Spanish chat messages arrive one by one, each with its English translation underneath; then an English reply is typed, a Spanish preview appears above the chat box, and Tab swaps it in" width="380">

[<img src="https://i.ytimg.com/vi/cA_bUAInkwI/maxresdefault.jpg" alt="Watch the Twitch Chat Translator video" width="380">](https://www.youtube.com/watch?v=cA_bUAInkwI)

[Ask a question on Discord](https://discord.gg/xM2C33PkmR) &nbsp;·&nbsp; Watching Kick too? Get [Kick Chat Translator](https://github.com/kilworks/kick-chat-translator)

<details>
<summary>Read this page in another language (42 translations)</summary>
<br>

[Français](docs/readme/README.fr.md) · [Español](docs/readme/README.es.md) · [Português (Portugal)](docs/readme/README.pt-PT.md) · [Português (Brasil)](docs/readme/README.pt-BR.md) · [Deutsch](docs/readme/README.de.md) · [Italiano](docs/readme/README.it.md) · [Nederlands](docs/readme/README.nl.md) · [Polski](docs/readme/README.pl.md) · [Svenska](docs/readme/README.sv.md) · [Čeština](docs/readme/README.cs.md) · [Slovenčina](docs/readme/README.sk.md) · [Română](docs/readme/README.ro.md) · [Русский](docs/readme/README.ru.md) · [Українська](docs/readme/README.uk.md) · [Türkçe](docs/readme/README.tr.md) · [العربية](docs/readme/README.ar.md) · [עברית](docs/readme/README.he.md) · [日本語](docs/readme/README.ja.md) · [한국어](docs/readme/README.ko.md) · [简体中文](docs/readme/README.zh-CN.md) · [繁體中文](docs/readme/README.zh-TW.md) · [ไทย](docs/readme/README.th.md) · [Tiếng Việt](docs/readme/README.vi.md) · [Bahasa Indonesia](docs/readme/README.id.md) · [हिन्दी](docs/readme/README.hi.md) · [Suomi](docs/readme/README.fi.md) · [Norsk](docs/readme/README.no.md) · [Dansk](docs/readme/README.da.md) · [Ελληνικά](docs/readme/README.el.md) · [Magyar](docs/readme/README.hu.md) · [Български](docs/readme/README.bg.md) · [Català](docs/readme/README.ca.md) · [Slovenščina](docs/readme/README.sl.md) · [Eesti](docs/readme/README.et.md) · [Lietuvių](docs/readme/README.lt.md) · [Latviešu](docs/readme/README.lv.md) · [فارسی](docs/readme/README.fa.md) · [বাংলা](docs/readme/README.bn.md) · [தமிழ்](docs/readme/README.ta.md) · [Bahasa Melayu](docs/readme/README.ms.md) · [Filipino](docs/readme/README.tl.md) · [粵語](docs/readme/README.yue.md)

</details>

</div>

## What it does

Each message in a Twitch chat gets its translation underneath, in your browser's language: live streams, popout and embedded chat, moderator view, stream manager, replays and clips. When you write, a preview above the chat box shows your message in the channel's language, and **Tab** puts it in the box.

It works as soon as it is installed, with or without 7TV, BetterTTV and FrankerFaceZ. Google Translate does the work by default, without a key; you can put another service first, or on Chrome and Edge 138 or later let the browser translate on your device.

The extension talks to no server of its own: the text of the messages goes from your browser to the translation service, without the names of the people who wrote them. Usage statistics are off unless you turn them on. Once you remove it, a page hosted by GitHub asks why, and you can close it without answering. An answer goes to my server, which does not keep your IP address; GitHub logs the visits to its pages. The details are in [PRIVACY.md](PRIVACY.md).

| Chat, translated as it scrolls | The toolbar popup |
|---|---|
| <img src="screenshots/chat.png" alt="Twitch chat where each Spanish message carries an English translation underneath, with the extension's status bar above the list" width="380"> | <img src="screenshots/popup.png" alt="The extension popup with target language, display style, the compose preview setting and the provider chain" width="380"> |

| What you type, before you send it | Pick a language, or let it pick |
|---|---|
| <img src="screenshots/compose.png" alt="The compose box holding an English message, with a preview above it showing the Spanish version that will be sent" width="380"> | <img src="screenshots/languages.png" alt="A searchable grid of language flags and names, with the channel's own language first" width="380"> |

*These pictures and the animation above come from the extension itself, running in a made-up chat room with invented names.*

## Install

- **Chrome, Brave, Edge** (111 or later): [Chrome Web Store](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
- **Firefox** (128 or later): [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)

The stores keep it up to date. To install it by hand instead, download `twitch-chat-translator-*-chromium.zip` or `*-firefox.zip` from the [latest release](https://github.com/kilworks/twitch-chat-translator/releases/latest) and unzip it:

- **Chrome, Brave, Edge:** open `chrome://extensions`, turn on Developer mode, click **Load unpacked** and pick the unzipped folder.
- **Firefox:** open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on** and pick `manifest.json`. Firefox removes temporary add-ons when it restarts.

Turn the store copy off while you use an unpacked one, or each line is translated twice. An unpacked copy does not update itself: it looks at GitHub at most once every 6 hours and shows a badge on its icon when there is a new version.

## How to use it

1. **Open a stream** on `www.twitch.tv`, `m.twitch.tv` or `dashboard.twitch.tv`. A purple bar at the top of the chat shows that the extension is running.
2. **Read.** Translations appear under the messages, in your browser's language.
3. **Reply.** Type in your own language. The preview above the chat box is in the channel's language, which the extension reads from Twitch. Press **Tab** or **Ctrl/Cmd+Enter**, or click the preview, to put it in the box, then send it yourself. Emotes, links and `@names` stay as you typed them.

You can change both languages at any time. The reading language is remembered per channel, for up to 50 channels.

With 7TV or BetterTTV, **Tab** completes an emote first and only inserts the translation when there was nothing to complete. **Ctrl/Cmd+Enter** and a click always insert the translation.

Seen a wrong translation? Point at the line and press the flag. The extension copies a report and you paste it on Discord; it sends nothing itself.

## Features

- **Four display styles:** below the message (the default), on the same line, instead of the original, or only when you point at the line. The last one sends nothing until you do.
- **Every Twitch chat:** live stream, popout, embedded player, moderator view, stream manager, replays and clips.
- **Emotes stay whole, even without 7TV, BTTV or FFZ installed.** The extension asks `7tv.io`, `api.betterttv.net` and `api.frankerfacez.com` for the channel's emote names, and keeps them out of the text sent for translation, in the messages you read and in the ones you write. You can add your own replacements for names the services get wrong.
- **Per channel:** pause one channel from the chat bar and leave the others running. When translation is off everywhere, the same button turns it back on, except on the other channels you paused. You can also choose to have a channel translated only after you switch it on in the bar.
- **No reload:** changing channel or updating the extension leaves your open tabs translating.
- **Slang:** "tysm for the sub" is read as "thank you so much for the subscription" before it is translated. **Translate slang** (on by default, in the popup and in **Filters**) covers every language with a slang table; off, messages are translated as typed.
- **Filters:** skip the usual Twitch bots (`StreamElements`, `Fossabot`, `Moobot`, `Streamlabs`, `Nightbot`), mute people or channels, hide the messages of blocked users (off by default), hide lines holding a word you chose, leave alone the languages you already read, or translate only the languages you list. A mark on the chat bar tells you when that list held back 3 of the last 10 lines.
- **Moderation:** when a moderator deletes a message or removes someone, the translation goes too. If you would rather keep such lines, turn on **Keep messages deleted by a moderator** in **Display** (off by default): the line stays readable, marked **Deleted**, with its original words and its translation. Only lines read while the page was open are kept, as text, without links or emotes, and a cleared chat keeps nothing. Checked on live chats on 2026-12-24: 34 real deletions in 7 minutes, each kept once.
- **Theme:** the extension follows Twitch's dark or light theme.

## Settings

Click the gear on the chat bar, or right-click the toolbar icon and open Options. Changes apply at once, there is nothing to save.

| Tab | What you find there |
|---|---|
| **Display** | Target reading language, display style (`below`, `inline`, `replace`, `hover`), show original text & source-language flag badge, keep messages deleted by a moderator (off by default), text size, line spacing, typeface, density, 4 accent colours, chat theme (auto/dark/light), compose preview toggle, click action, the key that inserts the translation, and automatic vs start-on-demand channel mode. |
| **Providers** | The order of the translation services, which you drag to change, with the state of each, mode (`cloud first` [default], `on-device first`, `on-device only`), local-only DeepL API key, optional local MyMemory contact email (`5,000 -> 50,000` words/day), and optional self-hosted `https://` Lingva URL. |
| **Filters** | Slang switch, bot skip toggle, languages you already read, muted users and a switch to hide their messages, channel allow/block lists (excluded channels show `"Not translated here"` across live, popout, mod view, and VODs), blocked words, source-language allowlist tick chips, and replacement glossary. |
| **Advanced** | IndexedDB cache size (`15,000` default) and TTL (`72 h`), concurrent request cap, per-channel request budget, and JSON backup/restore (without the DeepL key, MyMemory email, Lingva URL, or your choice on usage statistics; paused channels and per-channel languages are in the file). |
| **Activity** | Live counters (messages translated, cache hits, provider split, languages seen in chat) and **"Read decisions"**, which says why each of the last 50 lines was translated or skipped. |
| **About** | Installed version, how a message is translated, opt-in anonymous statistics switch, and links to the public research repositories. |

Shortcuts and the bar: `Alt+Shift+T` toggles chat translation (deliberately avoiding `Alt+T`, which is Twitch's theater mode); `Alt+W` toggles compose preview. Action-bar language button below the message box picks your writing language; the top bar picks your reading language.

## The 43 languages

| Script | Languages (chat and interface) | How variants and scripts are told apart |
|---|---|---|
| **Latin (27)** | English (`en`), French (`fr`), Spanish (`es`), Portuguese (`pt-PT`), Portuguese Brazil (`pt-BR`), German (`de`), Italian (`it`), Dutch (`nl`), Polish (`pl`), Swedish (`sv`), Czech (`cs`), Slovak (`sk`), Romanian (`ro`), Turkish (`tr`), Vietnamese (`vi`), Indonesian (`id`), Finnish (`fi`), Norwegian (`no`), Danish (`da`), Hungarian (`hu`), Catalan (`ca`), Slovenian (`sl`), Estonian (`et`), Lithuanian (`lt`), Latvian (`lv`), Malay (`ms`), Filipino (`tl`) | `pt-BR` and `pt-PT` are two languages here; text typed without accents is part of the training data. |
| **CJK / Han (4)** | Japanese (`ja`), Chinese Simplified (`zh-CN`), Chinese Traditional (`zh-TW`), Cantonese (`yue`) | `506` Trad + `592` Simp + `151` JP-only OpenCC tables, Bopomofo (`U+3105..U+312F`), then the rest of the chat (see [section 4](#4-chinese-characters-simplified-traditional-japanese-and-cantonese)). |
| **Cyrillic (3)** | Russian (`ru`), Ukrainian (`uk`), Bulgarian (`bg`) | Letters only one of them uses (`і, ї, є, ґ` for `uk`; `ъ` vowel + copula for `bg`); Mongolian Cyrillic (`ө, ү`) is not taken for Russian. |
| **Arabic / RTL (3)** | Arabic (`ar`), Hebrew (`he`), Persian (`fa`) | Right-to-left layout everywhere, Persian letter split (`پ چ ژ گ ک ی`) after Urdu fence, Arabizi `[3579]` detection. |
| **Other Non-Latin (6)** | Korean (`ko`), Thai (`th`), Hindi (`hi`), Greek (`el`), Bengali (`bn`), Tamil (`ta`) | Bare Korean jamo handled; Hindi and Bengali typed in Latin letters are part of the training data; `ko/th/el/he` achieve 100% accuracy in short-text probes. |

## Questions and problems

**Messages aren't being translated.**
Open the popup first: if the browser no longer gives the extension access to Twitch (Firefox add-on manager, Chrome site access set to "on click"), it says so and **Allow access** asks the browser for it again.

Open **Options -> Activity** and click **"Read decisions"**: it lists the last 50 lines with the exact reason each was translated or skipped. Most skips are intentional (same-user repeats, bot commands, lines too short, emoji/laughter only, or already in your reading language). If Activity is completely empty, the extension is not seeing the chat: open an [issue](https://github.com/kilworks/twitch-chat-translator/issues).

**What does a blocked word catch?**
The whole word, in any case: `rat` does not hide `congrats`. A letter held three times or more still counts (`fiiish`). From four letters on, so do digits and signs used as letters (`f1sh`, `c@sino`), accents you did not type and digits stuck to the end (`casino777`), as long as one real letter is left. Capitals (`SCHEISSE` for `scheiße`) and bold or wide letters count as the plain ones. End a word with `*` to catch everything that starts the same: `viewbot*` hides `viewbots` and `viewbotting`. Several stars are taken as typed: `bit**` does not hide `bits`. In a name after `@`, only the exact word counts: `king` does not hide `@king99`. A comma separates two words: `fish, spam` hides both, and so does `bet365,1xbet`; an emoji can be one of them (`fish, 🐟`). The comma inside a number stays in it: `10,000 viewers` and `odds 2,5` are one entry each. The name of an emote hides the messages that use it, in any case: `kekw` hides those with KEKW.

**A line in a language I did not allow was sent to the translation service.**
When the extension cannot tell a line's language by itself, it asks the service instead of dropping the line. If the service answers with a language outside your allowlist, the line is left as it is.

**A line in a language I already read was still translated.**
The extension leaves a line before translating it only when it is sure of the language, and otherwise follows the translation service's answer. With **on-device only**, no service answers, so a line whose language is only guessed is still translated.

**The chat bar says "Not translated here".**
Your channel lists exclude the current channel. The popup has a shortcut button directly to **Filters** to update them.

**A small filter mark appeared in the chat bar.**
Your source-language allowlist held back at least `3` of the last `10` lines. The popup links directly to that list.

**The purple bar disappeared.**
Refresh the page. If it recurs, open an [issue](https://github.com/kilworks/twitch-chat-translator/issues) with the surface (live, popout, embed, mod view, VOD) and whether you run 7TV, BTTV, or FFZ.

**How do I get better translations on European languages?**
Add your own [DeepL API key](https://www.deepl.com/pro-api) (DeepL lists its plans and their allowances there) in **Options -> Providers**. Your key stays on your device in `storage.local`, and keeps its place in your provider order for the target languages where DeepL does better than the free services; for the others it is asked last.

**Does it work with 7TV, BTTV, FFZ, VODs, and clips?**
Yes, with any combination of them or none at all. Their emote names are protected automatically, Tab defers to 7TV/BTTV emote completion, and VODs/clips are translated like live chat.

**Which display style should I use, and can I change the UI language?**
**Below the message** is the most tested one; the other three work too. The extension follows your browser's language and switches to any of the 43 languages from the top of Options.

**It broke after a Twitch update.**
Twitch changes its chat page from time to time. Open an [issue](https://github.com/kilworks/twitch-chat-translator/issues) or post it in the [Chat Translator Discord](https://discord.gg/xM2C33PkmR) so it can be fixed.

**Where can I ask a question?**
On the [Chat Translator Discord](https://discord.gg/xM2C33PkmR), which also has release notes and the usage figures.

**Is this affiliated with Twitch?**
No. It is an independent, source-available project (MITNC-1.0 license), not affiliated with Twitch.

---

## How it works, and what was measured

The rest of this page is for people who want to check the work or build on it: how languages are recognised, which translation service did best, what the extension costs in time and memory, and what was tried and dropped. The failures are listed too.

The research has its own repositories: [twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request), [kick-chat-translator-request](https://github.com/kilworks/kick-chat-translator-request), [kick-translator-research](https://github.com/kilworks/kick-translator-research) and [kct-detection-langue](https://github.com/kilworks/kct-detection-langue). If a figure looks wrong or a line fails for you, open an [issue](https://github.com/kilworks/twitch-chat-translator/issues).

1. [Overview and main results](#1-overview-and-main-results)
2. [Datasets and studies](#2-datasets-and-studies)
3. [Recognising the language: from `franc-min` to `st3all-lin`](#3-recognising-the-language-from-franc-min-to-st3all-lin)
4. [Chinese characters: Simplified, Traditional, Japanese and Cantonese](#4-chinese-characters-simplified-traditional-japanese-and-cantonese)
5. [Translation services compared](#5-translation-services-compared)
6. [How people write in chat: short lines, laughter, slang and emotes](#6-how-people-write-in-chat-short-lines-laughter-slang-and-emotes)
7. [Speed, memory and the Twitch chat pages](#7-speed-memory-and-the-twitch-chat-pages)
8. [Bundle size, releases and the sister extensions](#8-bundle-size-releases-and-the-sister-extensions)
9. [Privacy and security](#9-privacy-and-security)
10. [Tests](#10-tests)
11. [Users and usage statistics](#11-users-and-usage-statistics)
12. [What was tried and dropped, and bugs the tests caught](#12-what-was-tried-and-dropped-and-bugs-the-tests-caught)
13. [Build, repository map, open questions and license](#13-build-repository-map-open-questions-and-license)

## 1. Overview and main results

### What makes chat hard to translate

1. **Twitch has many chats.** The same channel can be read on 7 kinds of page, with 4 different page structures: Twitch's own (with or without BTTV and FFZ), 7TV's replacement, the list used by replays, and the lines laid over a clip. Emote extensions already use **Tab**, and Twitch already uses **Alt+T**.
2. **Emote names look like words.** Google mangles 44% of the emote names left in the text. And when 7TV, BTTV or FFZ answers with an error, that must not be read as "this channel has no emotes".
3. **Messages are short and messy.** In an 8.5-hour stream (`804` distinct messages, measured on Kick), the median message was 15 characters long, 67% were in capitals and 28% were a single word.
4. **Translation services misname languages.** Left to guess, Google called `148` of `150` short Traditional Chinese sentences English. Believing it hid `318` of `1,091` test lines from English readers. A line hidden by mistake is the worst error here: the cost model counts it as `10`, and an uncertain line left to the service as `0.5`.
5. **Everything runs in the browser.** With no server, the rules and the language model have to fit in the extension and stay fast.

### What happens to a message

The extension shares files, byte for byte, with [Kick Chat Translator](https://github.com/kilworks/kick-chat-translator). What is specific to Twitch lives in `src/content/selectors.ts`, `src/content/twitchApi.ts`, `src/content/compose.ts`, `src/content/platform/` and `src/shared/bots.ts`.

1. **On arrival in a channel**, it asks `gql.twitch.tv` for the broadcast language, the room number and the current game, and the three emote services for the emote names. If one of them answers with an error, the last known names stay in use, and that service is not asked again for at least a minute.
2. **Rules in the page** (`content.js`, `393.0 KB` in `v1.7.0`) settle what is certain: alphabets, tables of Chinese characters, written laughter, keyboard smash. They also set emotes, links and names aside.
3. **A small language model** in the service worker (`public/lid/st3all-lin.bin`, `3.01 MB`) names the language when the rules cannot, in `0.013 ms` for a median line. Below `0.90` confidence it says nothing and the browser's own detector is asked.
4. **The translation services** are tried in the order you set: Google, DeepL with your own key, MyMemory, or a Lingva server of your own. Chrome's built-in translator takes over when they fail, or goes first if you ask for it.
5. **The page gets the result.** Lines wait `40` to `300 ms`, longer on a faster chat, so that several travel in one request, and the answer goes in the cache. If a moderator deletes the message, the translation goes with it.

### Main results

| Subject | Before (`v1.0.0` / KCT `v3.6.2`) | After (`v1.4.1`) | Measured Gain | Verification Scope | Price |
|---|---|---|---|---|---|
| **Language Identification (`st3all-lin`)** | `franc-min` + rules | `3.01 MB` int8 linear in SW (`0.90` gate) + `i18n` fallback | `test2` cost **-58.0%** Brave (`0.626 -> 0.263`), **-48.6%** Chrome (`0.494 -> 0.254`), **-43.3%** Firefox (`0.472 -> 0.268`); Tatoeba raw errors **-92%** (`497 -> 39`); `46,935` Twitch lines confident wrong **375 -> 313** | `test2` (`5,248` lines, `1,020` channels, 95% CIs) + `46,935` labelled Twitch lines | Extension zip grows to `~3.9 MB`; `ms -> id` (`40/120`) remains hardest pair; per-channel LID adaptation deferred due to `7.17%` long-channel drift |
| **Han-Script & Cantonese Disambiguation** | `45` Trad / `45` Simp hand tables, no verdict guard | `506` Trad / `592` Simp / `151` JP-only OpenCC tables + stream prior + Yue counter | TCT `design` EN-reader deletions **318 -> 0** (`-15.81` paired cost); Mainland recall **+44.6 pp** (`37.8 -> 82.4%`); Taiwan **+18.5 pp** (`59.3 -> 77.8%`); Yue skips **36.7% -> 0.1%** | TCT `design` (`3,581` lines, `1,091` verdicts), `~340k` Han lines, `83` Twitch channels, `100 x 300` Yue streams | `+3.8 KB` gzip (`+213 B` guard, `+3,275 B` lists, `+539 B` A2b, `+351 B` TCT prior); Cantonese read as `zh-tw` rose `25.1% -> 36.6%`; prior resets when message channel changes |
| **Twitch Multi-Surface & Emote Shield** | `v1.0.0` (`42/45` clip lines skipped; 429 cleared emote sets) | 7 surfaces (`all_frames: true`), 3 DOM shapes, stale-cache 7TV/BTTV/FFZ resilience, Slate Tab priority, mod-delete sync | Clip replay coverage **6.7% -> 100%** (`3/45 -> 45/45`); emote sets survive `429`/`5xx` (`1 min` retry, `20 s` timeout); `0` theater-mode conflict (`Alt+Shift+T`) | `twitch-dom`, `twitch-compose`, `twitch-live`, `translate-seventv`, `scripts/dom-drift.ts` | Queries `gql.twitch.tv` and `7tv.io`/`BTTV`/`FFZ` with channel room ID even in on-device mode (documented in `PRIVACY.md`) |
| **Translation Engine Cascade** | `local-first` default, `lingva.lunar.icu` | `cloud-first` default (Google -> DeepL -> MyMemory -> custom Lingva) + on-device fallback | MQM error penalty **0.90** (Google) vs **1.38** (Chrome Translator) vs **2.34** (MyMemory) vs **2.82** (Gemini Nano); unnecessary retries **598 -> 310 (-48%)** | Blind MQM judges (`454` to `686` outputs, kappa `0.73 to 0.81`); `2,900` real lines | Cloud latency (`450 to 1,618 ms`) exceeds on-device (`22 ms` p50, `n=8`); DeepL remains unmeasured in MQM (no key) |
| **Bundle Weight & Fast-Chat Overhead** | `1,010.7 KB` `popup.js` (`v1.0.0`), `269.9 KB` `content.js` (`v1.3.0`), immediate `"..."` | `162.9 KB` `popup.js` (lazy 1-locale), `161.0 KB` `content.js` in `v1.4.1` (`306.8 KB` in `v1.6.0`, `393.0 KB` in `v1.7.0` with the slang tables), delayed `"..."`, `40 ms` coalescer | `popup.js` **-84.0%**; `content.js` **-40.4%** in `v1.4.1`; wait flashes at `25` msg/s **780 -> 145/min (-81.4%)**, tasks **-30%**, layouts **-60%**; row cost **0.2 ms p50** (`55x` frame headroom) | `audit-poids`, `row-cost.mjs`, `cold-start.mjs`, `probe-long-session.mjs` (`1,200` msgs) | First LID call incurs a one-time `37 ms` decode in SW (`+15 MB` SW heap) |
| **Security & Privacy Surface** | MyMemory email in `storage.sync` (`v1.4.0`), synced DeepL key risk | `storage.local` secrets, Chromium `TRUSTED_CONTEXTS`, `16`-type SW allowlist (in the current version), `0` WAR, signed provenance | **0** untrusted `innerHTML` sinks; **0** prod `npm audit` advisories; **2/2** byte-identical zips; export strips secrets and GA4 choice | `probe-key-storage`, `probe-render-sinks`, `probe-archive`, OpenSSF Scorecard | Firefox lacks `TRUSTED_CONTEXTS` (isolation enforced by SW allowlist); manual store uploads (no store keys in CI) |

### Limits of these figures

Version `1.7.0` is dated 2026-12-30. On 2026-12-19 the two stores counted `208` users together (`+48` in 7 days), and the people who share statistics had `47.6k` lines translated in 7 days. Six limits apply to the figures on this page:

1. **Stratified vs natural language mix.** The primary multilingual chat benchmarks (`2,000` + `963` + `5,248` lines) are stratified by declared stream language (`>= 30`/language where available). They measure per-language accuracy and error cost, not natural global Twitch traffic proportions.
2. **Model-only judges and annotators.** MQM translation penalties and chat-language gold labels come from pairs of independent blind LLM judges/annotators (kappa `0.95 to 0.96` on language, `0.73 to 0.81` on MQM), not paid native human annotators. Declared Twitch/Kick channel language metadata itself disagreed with annotators on **11.0%** of Japanese and **4.5%** of Chinese Han-only lines.
3. **Unmeasured DeepL MQM and Gecko E2E.** DeepL was never MQM-scored (no API key in the bench runner). The automated Playwright gates run on Chromium; Firefox (`37%` of TCT's active opt-in users) is verified through `web-ext`, manifest parity checks, and manual testing rather than full Playwright Gecko E2E.
4. **Confounded on-device latency ratio.** The `22 ms` vs `1,618 ms` live latency comparison (`n=8` `en->fr` on-device vs `n=200` all pairs cloud, measured on the shared core) is confounded by pair and sample size (`p95 = 210 ms` on `n=8` is effectively the max).
5. **QWERTY keyboard-smash assumption.** Row-adjacency smash detection assumes QWERTY and has not been audited against AZERTY, QWERTZ, Turkish F, Dvorak, or mobile touch keyboards.
6. **Deferred per-channel LID adaptation.** Causal per-channel adaptation lowered `test2` Brave cost further (`0.261 -> 0.188`), but remains unshipped after a `313,989`-line / `2,050`-channel audit proved monotonic long-channel drift (`0.09% -> 7.17%` past `1,000` sure lines).

### How the measurements are made

All measurements follow five rules, shared with [twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request), [kick-translator-research](https://github.com/kilworks/kick-translator-research), and `docs/han-detection.md`:

- **Criteria fixed before reading the test data.** Thresholds, gzip ceilings (`<= +4,000 B` for Han tables), speed ratios (`<= 1.10x` median, `<= 1.25x` p95), and zero-deletion-increase constraints are committed before evaluating `test2` or `ds4`.
- **Test data kept apart.** `test2` (`5,248` lines) was captured strictly after the `2026-11-22 21:00 UTC` training cutoff; `design` (`3,608` lines) and `frais` (`3,655` lines) are SHA-256 pinned; training pipelines raise `LeakError` on any text overlap.
- **Channel-clustered paired bootstrap CIs (`1,000` draws).** Messages inside a single channel are correlated, so confidence intervals resample whole channels. A candidate ships only if its entire 95% CI lies below `0`.
- **Every check must be seen failing.** Every offline browser gate and benchmark runner must first fail on a broken witness (e.g. `st2tw-b16` vs weaker `base-b16` gives CI `[+0.0170, +0.0469]`; removing the fallback chain leaves `620` unit tests green and turns `translate-repli` red).
- **Nothing left out.** Rejected paths (15 neural MLPs, Pass A2, Gemini Nano, Arabizi pre-conversion, narrow 5-char Han removal) and documented prices (Cantonese read as `zh-tw` rising `25.1% -> 36.6%`) are published alongside wins.

## 2. Datasets and studies

The data behind the choices, with the repository that holds each study:

| # | Study / Dataset | Public Source Repo | Scope and sample size | Main result | What came of it |
|---|---|---|---|---|---|
| 01 | **Live Spanish 8.5 h Session** | `kick-translator-research` (`14.1`) | `804` unique messages, 1 live channel, `8.5 h` | Median **15 chars**, **61%** `<20` chars, **67%** ALL CAPS, **28%** single word; `213/234` skips = same-user repeats | Established core chat-brevity and repeat constraints |
| 02 | **PR #37 Noise & ReDoS Audit** | `kick-translator-research` (`E 4.121, 4.126`) | `15,155` live lines (`31` langs) + `16,060` distinct lines | **7.1%** zero-content noise chars; caught **18-minute ReDoS** on a 73-`K` line (fixed & verified on `12,093,235` strings) | Shipped noise stripper + ReDoS-proof laughter regex |
| 03 | **Multilingual Chat Bench #1 (`dev`/`heldout`)** | `kick-translator-research` & `kct-detection-langue` | `14,728` raw -> `2,000` stratified (`1,007` dev / `993` heldout, `711` / `700` agreed); 2 blind annotators (**kappa 0.960**) | Code-switched **4.6%** (`91/2,000`); confident wrong **0.4%** (`3/700`); raw `franc` wrong **116/700** -> Chrome `i18n` **15**, Firefox **26** | Anchored LID cost function, calibration, and `i18n` fallback |
| 04 | **Scarcer-Languages Chat Bench #2** | `kick-translator-research` (`E 4.126`) | `963` lines (`921` agreed, `580` in-43, `95` out-of-43; **kappa 0.950**) | Confident **246** right / **331** silent / **3 (0.5%)** wrong vs raw **93** wrong | Confirmed low-resource precision floor |
| 05 | **Tatoeba 42-Language Matrix** | `kct-detection-langue` (`docs/data.json`) | `5,040` sentences (`42` langs x `120`) | `master` **82.34%** (`4,150/5,040`, `497` raw errors) -> `st3all-lin` **98.21%** (**39** raw errors, **-92%**) | Pinned regression benchmark in Vitest suite |
| 06 | **Unlabeled Twitch + Kick Corpus (E9)** | `kct-detection-langue` (`journal.md`) | `1.7M+` raw lines (`740,386` Twitch anonymous IRC + `249,859` Kick at snapshot, `45` langs) | Twitch-only `st-twitch-b16` cut dev cost to **0.2752** (proving cross-platform generalization); combined `lid-st3all` = `4,098,036` train rows | Trained shipped `st3all-lin.bin` (`3.01 MB`) |
| 07 | **Post-Cutoff Held-Out LID Verdict (`test2`)** | `kick-chat-translator` (`docs/language-identification.md`) | `5,974` lines collected after `2026-11-22 21:00 UTC` -> **5,248** agreed lines, **1,020** channels, `30` langs | Shipped SW cost: Brave **0.6261 -> 0.2629 (-58.0%)**, Chrome **0.4941 -> 0.2538 (-48.6%)**, Firefox **0.4723 -> 0.2680 (-43.3%)** | Shipped in TCT `v1.4.0` & KCT `v3.9.0` (`content.js` **-40.4%**) |
| 08 | **15-Run Neural MLP Sweep (`LID2`)** | `kct-detection-langue` + InstaBox | `15` training runs (`d32/64`, `h128/256`, `lr 0.0005..0.03`) across 3 waves | Best MLP `st3all-lr003-d32-h128` lost on `test2`: plain **+0.0219** worse (`0.2871 vs 0.2652`), adapted CI `[-0.0049, +0.0181]` | **Rejected**; linear `st3all-lin` kept |
| 09 | **Long-Channel LID Drift Audit** | `kct-detection-langue` (`REVUE.md` §8) | `313,989` unlabeled lines across `2,050` channels | Contradiction vs plain model rises **0.09% -> 1.76% -> 3.65% -> 5.20% -> 7.17%** past `1,000` sure lines | **Deferred** per-channel LID adaptation despite `0.188` bench score |
| 10 | **Google `sl=auto` & Forced-`sl` Probes** | `twitch-chat-translator-request` (`summary.txt`, `summary2.txt`) | `780` short sentences (2-7 chars) + `354` paired `single`/`multi`/`forced` requests | Unmarked Trad ZH -> **98.7%** `en` (`148/150`), marked -> **100%** `en` (`60/60`), Yue -> **66.7%** `en` (`40/60`); batch == single `354/354` | Proved M1 silent-deletion root cause (`318 -> 0` TCT drops) |
| 11 | **TCT Han-Script Case 001 & OpenCC Lists** | `twitch-chat-translator` (`docs/han-detection.md`) & `*-request` | TCT `design` (`3,581` lines, `1,091` verdicts), `frais` (`3,655` Twitch lines), `~340,000` Han lines, `ds3`/`ds4` | TCT `design` EN drops **318 -> 0** (`-15.81` paired cost, `+213 B` gzip); `506/592/151` tables: TW **+18.5 pp**, CN **+44.6 pp**, JP->JP **+16.8 pp**, JP leak **1.13% -> 0.73%** | Shipped in TCT `v1.2.0` (`+351 B` TCT stream prior); Passes A1, A2, B rejected |
| 12 | **Twitch Channel Stream Prior & Yue Counter** | `twitch-chat-translator` (`docs/han-detection.md`) | `83` Twitch channels (`47,578` Han lines) + `31` Twitch ZH units (`109,916` lines) + `100 x 300` Yue streams | Prior **95.6-99.7%** present, **100%** accurate (`0.014 us/line`); `yue <= 0.4%` in all `31` Mandarin Twitch units; Yue skips **36.7% -> 0.1%** | Shipped in TCT `v1.2.0` |
| 13 | **Twitch 46,935-Line Rule Parity Audit** | `twitch-chat-translator` (`CHANGELOG.md` `v1.3.0`) | `46,935` labelled lines + `2,900` retry lines + `170` CAPS lines | Confident wrong answers **375 -> 313 (-16.5%)**; unnecessary retries **598 -> 310 (-48.2%)**; CAPS **104 vs 32** | Shipped in TCT `v1.3.0` |
| 14 | **Multi-Engine MQM Quality Evaluations** | `kick-translator-research` (`13.2`, `E 4.122..4.126`) | Google (`686`), MyMemory (`685`), Chrome Translator (`454`), Gemini Nano (`154` hard); 2 blind judges (kappa `0.73-0.81`) | Penalty/line: Google **0.90/1.30** < Chrome **1.38** < MyMemory **2.34** < Gemini Nano **2.82**; wrong auto-SL **6.75 -> 0.87** | Flipped default to `cloud-first` (`v1.2.0`); rejected Gemini Nano |
| 15 | **OpenSubtitles Exclusivity Audit** | `kick-translator-research` (`E 4.123, 4.127`) | `1,329` rule claims across `42` languages (`316` flagged, kappa `0.626`) | Only `3/6` proposed removals passed frozen held-out bar (`niy, dat, miks`: wrong `11 -> 7`) | Tightened rule table without regressions |
| 16 | **7TV / BTTV / FFZ Emote Census** | `twitch-chat-translator` (`docs/STREAM-LEXICON.md`) | `359` live channels (`119` with 7TV sets), **21,135** emotes; global sets: 7TV `45`, BTTV `65`, FFZ `23` | `4,930` emotes on `>=3` channels, `1,145` on `>=10`; unstripped emotes mangled **44%** by Google; placeholder `[n]` survives **99/100** | Informed `twitchApi.ts` emote shield and placeholder restoration |
| 17 | **Runtime, Heap, Eviction & Privacy Probes** | `kick-translator-research` (`appendix/D-scripts`, `32` probes) | `600`-row DOM cost, `1,200`-msg GC heap, `5`-run cold start & worker eviction, `8` URL shapes | Row **0.2 ms p50**, cold **278 ms**, eviction **+35 ms (0/5 lost)**, heap decay **0.09**; caught `6/8` URL gap and `storage.sync` secret leaks | All security & runtime fixes shipped (`v1.1.2`, `v1.4.1`) |
| 18 | **Live Opt-In GA4 & Store Telemetry** | `origin/stats` (`stats.png`, `users.json`) | `588` total store users (`208` TCT `+48/wk` + `380` KCT), `300.0k` opt-in lines/7d (`2026-12-19`) | TCT `47.6k` lines/7d (Google **78%**, Cache **19%**, Other **3%**); browsers: Chrome **40%**, Firefox **37%**, Brave **13%**, Edge **10%** | Validates cache ROI and first-class Firefox parity |

## 3. Recognising the language: from `franc-min` to `st3all-lin`

![On-Device Language Identification Frontier: st3all-lin vs franc-min and 15-Run Neural MLP Sweep](figures/fig1_lid_browser_frontier.png)
*Figure 1: (a) Held-out `test2` asymmetric error cost (`5,248` agreed lines, `1,020` channels) across Brave, Chrome, and Firefox: shipped `st3all-lin` cuts error cost by 58.0%, 48.6%, and 43.3% respectively. (b) Model-size vs plain dev cost frontier across linear iterations, `fastText lid.176.ftz`, the Hinglish-poisoned `st-kick-b16` run, and all 13 rejected neural MLPs from the 15-run InstaBox sweep.*

### 3.1 Why `franc-min` was replaced

`franc-min` ships trigram profiles for only **4 scripts** (Latin, Cyrillic, Arabic, Devanagari; `66` profiles total) while mapping `16 of 20` scripts straight to a single language. On live chat (`61%` under 20 characters), it failed in three compounding ways:

- **High error floor:** **24%** raw error on Tatoeba (`29%` on short lines), **17%** wrong (`121/711`) on real dev chat, and **1,068** raw wrong answers on `test2` (Brave path).
- **Heavy page-script tax:** `franc-min` accounted for `174,824 B` inside `content.js`, pushing the injected bundle to `269,928 B` on every Twitch tab and iframe embed.
- **Silent non-English drops:** on a 663-pair silent-drop audit, **11 of 663 (1.7%)** pairs were falsely suppressed as "already in your language", all 11 on non-English targets (`fr 4`, `pt 3`, `de 2`, `es 1`, `id 1`). Trimming unmapped languages from `franc-min` freed `0` bytes and turned silences (`11 -> 1`) into wrong answers (`13 -> 17`).

### 3.2 What an error costs (fixed before training)

Macro-F1 treats a harmless silence identically to deleting a message the viewer wanted to read. `tools/lid/cost.py` evaluates every candidate across **9 simulated readers** (8 default target languages `fr, es, pt, de, en, ru, tr, ar` with `ignoreEnglish` enabled, plus 1 French reader with a `{en, es, pt}` source allowlist) using fixed weights:

| Outcome | Weight | Operational Consequence |
|---|---:|---|
| Message wrongly deleted (same-language skip, `ignoreEnglish`, or allowlist drop) | **10.0** | Viewer never sees a translation they expected (hard constraint: **0** rise allowed per reader/browser) |
| Wrong source language (`sl`) forced on cloud engine | **5.0** | Corrupts translation output (e.g. MQM jumps `1.02 -> 6.75` on wrong `sl`) |
| Wrong language flag badge shown (no deletion) | **1.0** | Minor UI noise |
| Out-of-allowlist line kept (allowlist reader only) | **1.0** | Extra unwanted translation |
| Silence (`undefined`, cloud auto-detects or returns unchanged) | **0.5** | Safe fallback; cloud handles it |

### 3.3 The model file (`public/lid/st3all-lin.bin`)

The model is a hashed multinomial logistic regression model trained with lazy Adam (`lr = 0.2`, `epochs = 2`, batch size `8,192`, label smoothing `0.1`, pure NumPy) on **`4,098,036`** training rows (`2,299,821` augmented Tatoeba sentences with NFD accent-stripping and synthetic Hindi/Bengali romanization, plus `~359,643` pseudo-labelled Twitch & Kick lines repeated `5x`, capped at `30,000`/language, with strict `LeakError` exclusion of dev, held-out, and Tatoeba bench texts). Training on Twitch anonymous IRC alone (`st-twitch-b16`, `740k` raw pool, zero channel overlap with Kick dev) cut dev cost from `0.3058` to `0.2752`, proving cross-platform generalization.

**Feature extraction (`src/shared/lid/model.ts`):**
`NFKC -> lowercase -> URLs to ' u ' -> digits [0-9] to '0' -> runs of 3+ identical chars to 2 -> collapse whitespace -> truncate at 256 Unicode codepoints -> pad spaces -> extract all character 1-to-4-grams + whole words prefixed with "w:" -> FNV-1a 32-bit hash & 65535`.

**Exact binary layout (`3,014,974` bytes, byte-identical to KCT via `sister.txt`):**

```text
Offset       Size (bytes)  Field
--------------------------------------------------------------------------
0x00000000             4   Magic ASCII 'LID1'
0x00000004             4   uint32 LE buckets = 65,536 (2^16, validated power of 2)
0x00000008             4   uint32 LE classes = 42
0x0000000C             4   float32 LE temperature = 0.533974 (fitted by NLL on even dev)
0x00000010           130   42 length-prefixed UTF-8 ISO class labels
0x00000092           168   float32 LE bias[42]
0x0000013A       262,144   float32 LE scale[65,536]  (per-bucket max(|W[b]|) / 127)
0x0004013A     2,752,512   int8 weight[65,536 * 42]  (zero-copy Int8Array view)
0x002E013A             4   uint32 LE FNV-1a 32-bit checksum (0x3e61590f)
--------------------------------------------------------------------------
Total          3,014,974   bytes (3.01 MB raw binary, zero base64, zero WAR)
```

- **Lazy SW loading (`src/background/lid.ts`):** loaded once on the first `lid.detect` IPC message via `fetch(chrome.runtime.getURL('lid/st3all-lin.bin'))` (`37 ms` decode, `+15 MB` SW heap). Any magic, bounds, or checksum mismatch fails open to `undefined`.
- **Speed:** **0.013 ms p50**, **0.044 ms p95**, **0.088 ms p99** per line (Node 22; `~0.03 ms` average vs `0.3 ms` p95 spec bar).
- **Bundle cut (`v1.4.0`):** removing `franc-min` and its 70-line ISO-639-3 map shrank `dist/assets/content.js` from **`269,928 B` to `160,989 B` (`-40.4%`)**, saving `~109 KB` on every Twitch tab and embed iframe.

### 3.4 The 14 models compared (Tatoeba, Dev, and `test2`)

| Model | Arch / Raw Size | Train Rows | Tatoeba (5,040) | Dev Acc (711) | ECE Odd (Raw -> Cal) | Dev Plain (3-Path) | `test2` Plain (Brave / Chrome / FF) | `test2` Adapted (Brave / Chrome / FF) |
|---|---|---:|---:|---:|---|---:|---|---|
| `master` (`franc-min`) | Rules + trigram | - | 82.34% | - (121 wrong) | - | 0.4647 | 0.6261 / 0.4941 / 0.4723 | - |
| `fastText lid.176.ftz` (ref) | Quantized WASM (917 KB) | External | - | 79.5% | - | 0.3900 | - (CC BY-SA, rejected) | - |
| `base-b14` (E1) | Linear `2^14` (~754 KB) | 1,913,279 | 97.48% | 84.53% | 0.193 -> 0.035 | - | - | - |
| `base-b15` (E3, public demo) | Linear `2^15` (1.51 MB) | 1,913,279 | 97.90% | 85.09% | 0.207 -> 0.032 | 0.3425 | 0.459 / 0.472 / 0.472 *(det 0.5, no sl)* | - |
| `base-b16` (E1b) | Linear `2^16` (3.01 MB) | 1,913,279 | 98.15% | 85.23% | 0.205 -> 0.017 | 0.3257 | 0.3637 / 0.3641 / 0.3724 | 0.2209 / 0.2184 / 0.2273 |
| `acc-b15` (E8a) | Linear `2^15` (1.51 MB) | 2,237,422 | 98.10% | 84.25% | 0.178 -> 0.028 | 0.3380 | - | - |
| `accrom-b16` (E8) | Linear `2^16` (3.01 MB) | 2,299,821 | 98.17% | 87.76% | 0.205 -> 0.022 | 0.3058 | - | - |
| `st-kick-b16` (E9b, Kick only) | Linear `2^16` (3.01 MB) | 2,366,076 | 98.41% | 88.75% | 0.191 -> 0.027 | 0.3310 *(regressed)* | - *(Hinglish `en-IN` noise)* | - |
| `st1-b16` (E9a, Kick+Twitch) | Linear `2^16` (3.01 MB) | 2,443,616 | 98.06% | 89.31% | 0.199 -> 0.029 | 0.2841 | - | - |
| `st-twitch-b16` (E9b, Twitch) | Linear `2^16` (3.01 MB) | 2,513,026 | 98.45% | 89.17% | 0.194 -> 0.016 | 0.2752 | - *(zero Kick overlap)* | - |
| `st2tw-b16` (Wave 1 ref) | Linear `2^16` (3.01 MB) | 3,833,466 | 98.00% | 90.30% | 0.180 -> 0.030 | 0.2605 | 0.2789 / 0.2778 / 0.2958 | 0.1867 / 0.1855 / 0.1994 |
| `nn-b16-d32-h128` (E7) | MLP d32 h128 (2.40 MB) | 1,913,279 | 98.29% | 83.26% | 0.119 -> 0.042 | 0.4100 | - *(overconfident, rejected)* | - |
| `st3all-lr003-d32-h128` (best MLP) | MLP d32 h128 (2.40 MB) | 4,098,036 | 96.98% | 90.30% | 0.159 -> 0.024 | 0.2287 | 0.2835 / 0.2806 / 0.2970 *(lost +0.022)* | 0.1966 / 0.1934 / 0.2025 *(CI crosses 0)* |
| **`st3all-lin` (SHIPPED SW + guards)** | **Linear `2^16` (3.01 MB)** | **4,098,036** | **98.21% (-92% err)** | **90.72%** | **0.170 -> 0.035** | **0.2108** | **0.2629 / 0.2538 / 0.2680** | **0.1878 / 0.1873 / 0.1970** *(deferred)* |

Exact 95% channel-clustered bootstrap CIs of shipped `st3all-lin` vs legacy `franc-min` on `test2` (`5,248` lines, `1,020` channels; full report in [kick-chat-translator/docs/language-identification.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/language-identification.md)):
- **Brave (`none`):** `0.6261 -> 0.2629` (**-58.0%**, CI `[-0.3986, -0.3263]`; raw wrong answers **`1,068 -> 155`**, `-85.5%`).
- **Chrome:** `0.4941 -> 0.2538` (**-48.6%**, CI `[-0.2727, -0.2086]`; wrong deletions **`749 -> 323`**, `-56.9%`).
- **Firefox:** `0.4723 -> 0.2680` (**-43.3%**, CI `[-0.2303, -0.1788]`; wrong deletions **`555 -> 307`**, `-44.7%`).

![Tatoeba 42-Language Accuracy Jump and Temperature-Scaled Reliability Calibration](figures/fig2_lid_tatoeba_and_calibration.png)
*Figure 2: (a) Paired accuracy jump across the 18 hardest languages on Tatoeba (`5,040` sentences, `120`/language) from `kct-detection-langue/docs/data.json`: Indonesian and Slovak each jump +53 pp (`41.7% -> 95.0%`), Finnish +48 pp (`51.7% -> 100.0%`), while Malay -> Indonesian (`40/120`) remains the hardest pair. (b) Temperature-scaled calibration on real chat (`dev`, `711` lines): in the shipped `p >= 0.90` bin (`n = 460`), mean predicted confidence (`97.7%`) matches observed accuracy (`97.2%`) within 0.5 pp. Inset: dev cost vs threshold `det`, showing why keeping `sl` enabled is essential on Firefox.*

### 3.5 The 6 steps of detection (`src/content/langDetect.ts`)

1. **`detectByLookup(trimmed)` (zero IPC):** deterministic exclusive scripts, diacritics, and validated short words. Never overridden by the model or browser API.
2. **`detectPreModel(trimmed)` (zero IPC):** romanized RU/EL/JA markers, whole lines of Japanese syllables, Arabizi (`[3579]`), Arabic chat greetings, a laugh beside a single word, and `PENCHANTS` (feeds `detectLanguage`, keeps `confidentLanguage` silent). The classifier then reads the line without the laughter that marks a language; a laugh names the line only when the classifier is not sure.
3. **`estHinglish(trimmed)` (zero IPC):** returns `undefined` rather than mislabeling Hinglish as English or Hindi.
4. **`shouldSkipLid(trimmed)` (zero IPC):** fences off Mongolian Cyrillic (`[өү]` or `MOTS_MONGOLS`), lines with `< 2` non-mark letters, and Han-only lines (`^\p{Script=Han}+$`, handled by section 4's OpenCC tables + stream prior).
5. **`st3all-lin` in the service worker (`lid.detect` IPC, 512-entry case-folded `LID_MEMO` + in-flight dedup):** accepts verdicts only at `p >= 0.90` for both `LID_DET_THRESHOLD` and `LID_SL_THRESHOLD`. One word in plain Latin letters stays unnamed, English guesses apart: its guess only spares a request when it matches both the channel and the reader. On a channel in the reader's language, such a word that the service calls English is left as typed unless the model also says English at `p >= 0.50` (`unlikeEnglish`).
6. **`chrome.i18n.detectLanguage` fallback (`detectLanguageWithBrowser`, 512-entry `BROWSER_MEMO`):** runs only when `confidentLanguage` is still `undefined` (Chrome/Firefox; absent on Brave). A reliable browser verdict wins; otherwise a guess stands only if the browser's top choice agrees.

## 4. Chinese characters: Simplified, Traditional, Japanese and Cantonese

![Solving Han-Script Ambiguity: OpenCC Tables, Stream Prior, and Cantonese Counter](figures/fig3_han_script_and_prior.png)
*Figure 3: (a) Held-out accuracy on `~340k` Han-only lines (`docs/han-detection.md`): replacing hand-picked `45/45` lists with data-driven `506` Traditional, `592` Simplified, and `151` Japan-only characters lifts Mainland recall +44.6 pp, Taiwan +18.5 pp, and Japan +16.8 pp while lowering the Japanese-as-Chinese leak `1.13% -> 0.73%` (at the documented orange price of Cantonese read as Traditional rising `25.1% -> 36.6%`). (b) Hidden lines on `design` (`3,608` lines, `3,140` stored verdicts): English-reader deletions collapse `35.5% -> 0.5%` and Chinese-reader deletions on Japanese rooms drop to `0.0%`. (c) Cantonese stream counter on `100 x 300`-line held-out simulated streams: skipped Cantonese lines drop `36.7% -> 0.1%` with `0%` false activation on Taiwan and Mainland controls.*

### 4.1 What went wrong, from Twitch user requests (Case 001 and Case 002)

The entire Han-script research line started as **Case 001** in [twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request) after Twitch viewers reported Chinese and Japanese Han-only messages silently disappearing or getting translated as the wrong language. Auditing `3,215,059` raw chat lines (`237` files, including `14,253` Twitch `zh`, `9,347` Twitch `ja`, `259` Twitch `ko`, `21,592` Twitch unknown) and `frais` (`276` Twitch-only files, `3,655` distinct lines) showed these causes:

- **M1 (Engine verdict gate):** Google Translate (`sl=auto`) returned `detected = en` on **98.7%** of unmarked Traditional Chinese (`148/150`) and **66.7%** of unmarked Cantonese (`40/60`), causing the post-request guard to silently delete **318 of 1,091** scored TCT `design` lines (`306` ZH, `12` JA) for English readers.
- **M2 (Han-only silence):** **66.4%** of Chinese lines (`6,847/10,315`) contain only Han characters vs **2.0%** of Japanese lines (`989/48,954`, of which `61.5%` are `<= 2` chars). Under legacy 45-char tables, **59.7%** of Chinese lines and **98.7%** of Han-only Japanese lines went undecided.
- **M3 (Over-wide kana range `U+3040..U+30FF`):** `@mentions` containing kana misclassified **27 of 11,280 (0.24%)** non-Japanese lines (all 27 on Twitch) as sure `ja`, and katakana middle-dot punctuation (`U+30FB`) inside kaomoji `(・∀・)` triggered `confidentLanguage = ja`.
- **M4 (Unihan leaks in legacy hand-picked tables):** auditing Unicode UCD 18.0.0 (`103,352` Han codepoints) showed the old 45-char Traditional list included **1** Japanese jōyō kanji (`開`) and **17** jinmeiyō kanji, while the 34-char Simplified list included **2** jōyō kanji (`声`, `湾`).
- **M5 (Bopomofo absent):** Zhuyin (`U+3105..U+312F`, `U+31A0..U+31BF`) appears in **0.79%** of distinct Chinese lines (`80` lines) and went unrecognized.
- **M6 (Allowlist drops):** a `['zh']` source allowlist dropped **52.9%** (`5,860/11,080`) of Chinese chat lines because Traditional lines were tagged `zh-tw` or `undefined`.
- **M7 (Browser API ceilings):** `chrome.i18n.detectLanguage` (CLD3) marks every string under **50 UTF-8 bytes** (`< 17` Han chars) unreliable and collapses all Han variants to `zh`. Web `LanguageDetector` is `undefined` in Brave and `unavailable` in Chrome 158 and Edge 158.

### 4.2 Checking the first change (`docs/han-detection.md`), and the OpenCC tables

Running TCT's own `parseChatContent` pipeline on `design` (`3,581` scored lines after dropping `27` lines `< 2` chars, `1,091` stored verdicts) proved the verdict guard + mention/mark fix before porting the full OpenCC lists (`506` Traditional + `592` Simplified + `151` Pass A2b Japan-only, replacing failed Pass A2's `175` chars):

| TCT Measurement (`docs/han-detection.md`) | Baseline (`master` pre-PR #26) | Shipped Candidate | Exact Delta / 95% CI |
|---|---|---|---|
| TCT `design` EN-reader wrong deletions (`W`) | `318` (`306` ZH, `12` JA) | **0** | **-318** (paired cost **-15.81**, CI `[-22.10, -9.82]`) |
| TCT `design` JA-reader deletions on ZH / wrong hints `S` | `9` / `7` | **6** / **4** | paired JA cost **-0.218**, CI `[-0.515, -0.003]` |
| TCT `design` speed & `content.js` gzip (`PR #26`) | `12.3 us` med / `97,254 B` | `12.6 us` (`1.02x`) / `97,467 B` | `+213 B` gzip (`p95 35.1 -> 36.6 us`, `1.04x`) |
| Held-out Taiwan (`1,889`) -> `zh-tw` (`PR #28`) | `59.3%` | **77.8%** | **+18.5 pp** (wrong script `0% -> 0.16%`) |
| Held-out Mainland (`4,505`) -> `zh` (`PR #28`) | `37.8%` | **82.4%** | **+44.6 pp** (wrong script `0.27% -> 0.47%`) |
| Held-out HK Written (`3,907`) -> `zh-tw` (`PR #28`) | `18.8%` | **34.8%** | **+16.0 pp** (`yue` unchanged `40.3%`) |
| Held-out Japan (`16,209`) -> ZH leak (`PR #28`) | `1.13%` | **0.73%** | **-0.40 pp** |
| Fresh `ds4` Japan (`29,301`, `>20` chars) -> `ja` (A2b) | `0.0%` | **16.77%** | **+16.77 pp** (`0.01%` TW, `0.00%` CN/Yue leak) |
| Real Twitch declared-ZH chat (`33,852` lines) -> silent | `62.9%` | **46.3%** | **-16.6 pp** (`0.1%` named `ja` by A2b) |
| TCT Tatoeba `confidentLanguage` / Trad-as-Simp | `3,731` right / `15` wrong | **3,770** right / **4** wrong | **+39** right, **-73%** Trad-as-Simp errors |

*The price:* adding Traditional markers raised Cantonese lines classified as `zh-tw` from `25.1%` to `36.6%` (`yue` stayed flat at `52.0%`), which is why the Cantonese stream counter was engineered next.

### 4.3 Using the rest of the chat: stream prior and Cantonese counter (`src/content/streamPrior.ts`)

Because Twitch declares only a single Chinese broadcast code (`zh`: all `109,916` collected Twitch Chinese lines declared `zh`, zero `zh-hk`) and `42%` of Han-only Japanese lines are undecidable in isolation, `streamPrior.ts` tracks an in-memory exponential decay over confident answers (`half-life = 200`, `min = 30`, `>= 60%` share; never stored or sent; `0.014 us/line`; `+351 B` gzip in TCT, resetting automatically whenever the incoming message's `channel` changes):

- **Twitch channel replay (`83` channels with `>= 200` lines):** present for **99.7%** of `4,773` unanswered Han-only Japanese lines and **95.6%** of `42,805` Chinese lines, with **100.0%** family accuracy.
- **Hidden lines on `design` (`3,608` lines, `3,140` stored verdicts):** English reader on ZH room `537 (35.5%) -> 8 (0.5%)`; Chinese reader on JA room `39 (2.01%) -> 0 (0.0%)`; Japanese reader on ZH room `14 (0.93%) -> 6 (0.40%)`.
- **Chinese words on a Japanese channel (`src/content/chineseWords.ts`):** a Han-only line that holds a word Japanese does not write (`加油`, `恭喜`, `你好`) is asked as Chinese there. The list hits **0** of `249,030` Japanese Tatoeba sentences and names **31%** (`2,744/8,976`) of the short Chinese ones the character tables leave unnamed.
- **Cantonese stream counter:** across all **31** Twitch Chinese channels with `>= 50` Han-only lines, `yue` share stayed `<= 0.4%` in every Mandarin room vs `~55%` in written Cantonese. At `threshold = 0.25` (`min = 30`), simulated held-out streams (`100 x 300` lines/origin) cut Cantonese skips for Traditional Chinese readers from **36.7% -> 0.1%** (HK written `33.1% -> 0.1%`, 50/50 mixed `52.7% -> 4.5%`) with **0%** false triggers on Taiwan (`69.7%` unchanged) and Mainland (`82.0%` unchanged).

## 5. Translation services compared

![Engine Quality (MQM) and Google Auto-Detect Failure Audit](figures/fig4_google_verdict_and_mqm.png)
*Figure 4: (a) Blind MQM weighted error penalty per line (`25` critical / `5` major / `1` minor; kappa `0.73 to 0.81`) across 5 engines: Google beats Chrome's built-in on-device Translator (`0.90 vs 1.38`), MyMemory (`2.34`), and Gemini Nano (`2.45 vs 2.82`), while wrong Google auto-detect spikes penalty to `6.75` (repaired to `0.87` with forced `sl`). (b) Controlled Google `sl=auto` audit (`780` short sentences + `50` kanji-only Japanese): 100% of marked and 98.7% of unmarked Traditional Chinese return `en`.*

### 5.1 Order, quotas, timeouts and recovery

Four cloud engines plus Chromium's built-in on-device translator are chained in user-configurable order. Single calls time out at **8 seconds**, coalesced batches at **12 seconds**, and page waits at **20 seconds**. A refused key, DeepL's spent quota or MyMemory's spent daily allowance rests that provider for **5 minutes**. On `429` limits, exponential backoff (`min(10_000, 1500 * 2**(cf - 1))`, floor `6 req/min/provider` or `24 req/min` across 4) hands lines immediately to the next engine and retries the primary order after **60 seconds** (other errors back off up to `60 s`):

| Provider | Key / Config | Quota & Cost | What was measured |
|---|---|---|---|
| **Google Translate** | None (default) | Free, no account | Default primary engine (`cloud-first` since `v1.2.0`). Lowest MQM penalty (`0.90` matched / `1.30` baseline); batch endpoint identical to single on `354/354` paired requests. |
| **DeepL** | Your own API key (`storage.local` only) | Set by your DeepL plan | Optional upgrade for European language pairs; `deeplSmartRouting` keeps DeepL in its place in your order for the target languages where it outperforms free engines, and moves it last for the others. Never synced or exported. |
| **MyMemory** | Optional local contact email | `5,000` words/day anonymous -> **`50,000` words/day** with email | Free fallback (`2.34` MQM penalty, `29.3%` serious; Polish hardest at `3.75`). Same-language refusal bug (`137/399` French lines) fixed in `v1.3.0`. |
| **Lingva** | Self-hosted `https://` URL (off by default) | Depends on host | Public instances `lingva.ml` and `lingva.lunar.icu` were removed (`v1.1.2`, `v1.4.0`) after HTTP 500s and undisclosed traffic exposure. |
| **Chrome Built-in Translator** | Chrome / Edge `138+` (1-click model download per pair) | Zero network, zero quota | Fastest (`22 ms` p50 live, `n=8`, vs `1,618 ms` cloud), fully offline, but scored worse than Google on all 6 tested languages (`1.38 vs 0.90`). Ships as automatic fallback under `cloud-first`, or primary under `on-device first` / `on-device only`. Absent on Firefox. |

### 5.2 Blind quality scores (MQM, `kick-translator-research`, kappa 0.73 to 0.81)

Two independent blind judges scored outputs across 6 source languages (`en, ja, th, fi, tr, pl`) x 4 target languages (`en, fr, es, pt-br`) using simplified MQM weights (`25` critical, `5` major, `1` minor):

| Engine / Experiment | Outputs Scored | Mean Penalty / Line | Serious Error % | Finding |
|---|---:|---:|---:|---|
| **Google (matched vs Chrome)** | `454` | **0.90** | **12.4%** | Beat Chrome Translator on every single source language (widest gap on Japanese: `0.68 vs 1.78`). |
| **Chrome Translator (on-device)** | `454` | **1.38** | **19.8%** | On `100` hard lines under the same judges: `1.87 vs 1.02` Google. Drove the flip to `cloud-first`. |
| **Google (full 6x4 baseline)** | `686` | **1.30** | **15.2%** | Finnish hardest (`2.03 to 2.73`). On `34/686` outputs where Google auto-detected the wrong language, penalty jumped to **6.75** vs `1.02`. |
| **MyMemory (+91 Polish)** | `685` | **2.34** | **29.3%** | Pre-cap `594` outputs scored `2.12` (`27.2%` serious); the `91` Polish lines scored `3.75` (`43.4%` serious). |
| **Google (hard 154 vs Gemini Nano)** | `154` | **2.45** | **23.1%** | Baseline on the hardest 22% of chat lines. |
| **Gemini Nano (Prompt API, rejected)** | `154` | **2.82** | **31.2%** | `43` better vs `71` worse; `452 ms` p50 / `1,229 ms` p95; traded slang wins (`3.5 vs 8`) for mistranslations (`74.5 vs 46`) and register errors (`19 vs 2`). **Not shipped.** |
| **Forced `sl` on hintless Google lines** | `268` (`31` changed) | **10.74 -> 0.87** | - | `24` better, `6` equal, `1` worse when true source language was supplied. |
| **R1b unchanged-output retry (`>=2` words)** | `577` (`23` fires, `13` changed) | **8.38 -> 2.85** | - | `10` better, `2` worse (`1.0` & `0.5` pts), `1` equal; paired with `v1.3.0` retry guard that cut unnecessary translations `598 -> 310` on `2,900` lines. |

## 6. How people write in chat: short lines, laughter, slang and emotes

![Live Chat Linguistic Reality and Adversarial Filter Fixes](figures/fig8_chat_linguistics_and_filters.png)
*Figure 8: (a) Structural pathologies measured on real streaming chat (`804`-message session, `15,155`-line noise audit, `2,000`-line multilingual bench, `10,315` Chinese lines). (b) Error, leak, and false-positive collapse across six adversarial filter and detector probes.*

### 6.1 Written laughter, and a line that froze the tab for 18 minutes

Streaming chat writes laughter in **45 attested forms across 9 writing systems** (`jajaja`, `kkkk`, `ｗｗｗ`, `ㅋㅋㅋ`, `5555`, `ххаха`, `哈哈`, `هههه`), of which **22** reliably mark a language (`555` and `2333` beside Thai or Chinese only, elsewhere they are amounts). Adding the laughter lexicon lifted usable source detection on mixed messages (`"jajaja que bueno eso"`) from **1/10 -> 10/10** (`3/10` usable before, of which `2` were wrong: `es -> pt`, `pt -> fr`). Tree-shaking its provenance notes (`LAUGHTER_NOTES`) saved **2,147 bytes** (`235,134 -> 232,987 B`), enforced continuously by the `poids-notes` gate.

- **Hostname trap:** half-width `www` caused **3 of 4** real URLs to be tagged Japanese; demoted to noise-only while full-width `ｗｗｗ` kept the `ja` mark.
- **ReDoS bug caught by a live chat line (`16,060`-line scan):** `k{2,}(?:[a-jl-z]?k{2,})*` stalled a browser tab for **18 minutes** on a single 73-`K` message with an invisible trailing tag character (`3,047 ms` at 42 letters, `> 12 s` at 73, `~1.6x/char`). The rewritten non-backtracking regex was proven identical on all **12,093,235** strings up to length 9 over a 6-letter alphabet, with `1,548` hostile fuzz strings finishing in `< 100 ms`.

### 6.2 Languages typed in Latin letters

| System | Design & Cost | Measured Result | Traps, and what was done |
|---|---|---|---|
| **Romanized RU / EL / JA** | `32` exclusive markers (`>= 5` letters, `617 B`) | **0/5 -> 5/5** sentences (`0/20` traps) | Verified `0` real Slavic-in-Latin sentences across `595` RU + `41` UK + `17` BG live lines; pre-conversion abandoned. |
| **Romaji (Japanese in Latin)** | Syllable parser, plus one sure word (`32` that only Japanese writes, or a verb ending) among known Japanese words, or two sure or shared words where two words in three are known, then kana to Google with `sl=ja`; kana that come back untranslated give the line as typed (`src/shared/romaji.ts`) | Measured 2026-12-24 on the first version, which took any line with one sure word, and not measured again: Tatoeba and chat lines romanised by a tool, plus `60` written for this: named Japanese **139/205** (`9` before), handed back untranslated **135/139 -> 1/139** | `0` false positives on `10,715` lines in other languages (2026-12-25); short traps (`na boku`, `wa doe je`, `arigato amigo`, `one more desu`) are tests. Kana carry no kanji, so homophones go wrong: about `10` of the `49` chat lines sent (one reader, 2026-12-24). |
| **Arabizi (Arabic in Latin)** | Narrow digit set `[3579]` (`227 B`) | **12/12** Arabizi, **0/29** esports traps (`c9, g2, d4, k9, s1mple`) | Gaming English probe (`ak47, cloud9, ps5, gta5, mp5, top5, bf3, rx7, l33t`) tripped **10/16** -> forbidding word-final digits cut FP **10/16 -> 1/16** (`l33t` only) at `10/10` control recall. Pre-converting Arabizi to Arabic script was **rejected** after MQM mistranslations spiked **1 -> 23** on 30 Moroccan outputs. |
| **Shlyokavitsa (Bulgarian Latin)** | 2-weak-marker conjunction (`>= 5`-letter floor) | **3/4** held-out (`0/187` dev FP; paradigm-only scored `0/4` held-out) | Neighbour probe (`sk, pl, sr/hr, cs, en` with `dobre, sme, sam, sega`) tripped **14/14**; documented trade-off (requiring 3 markers drops FP `14 -> 2` but cuts recall `9/10 -> 4/10`). |

### 6.3 Keyboard smash, emotes, capitals and short expressions

- **Keyboard smash evolution:** a vowel-absence rule was rejected for deleting Czech syllabic-sonorant words (`krk, prst, smrt, vlk`). A pure same-QWERTY-row ratio (`0.7`) hit **77 of 3,438** shipped UI words (`Traduire, Pourquoi, porque, primeiro`) and **62 of 27,297** Tatoeba words. Combining low vowel ratio + repeated group OR adjacent key walk kept **17/17** attested smashes and **0/68** real words.
- **Emote stripper repair (`emoteParser.ts`):** auditing `12,061` tokens caught two destructive regex rules (`>= 13`-char lowercase deleting `communications, completamente` and `-ez` deleting `13` French verbs and inverting Turkish negatives `içmez -> iç`). Removing both cut destroyed words **30 -> 13**, with CamelCase brands (`iPhone, PlayStation`) protected via allowlist. On Twitch, live emote sets from 7TV, BTTV, and FFZ complement this parser directly.
- **Slang of other languages:** about `110` expressions in 12 languages (`oh la vache`, `que onda`, `tkt`, `ないす`) are said plainly when they are the whole line, and `18` also inside a sentence of a known language: each compared before and after on Google by one reader, not by judges on real chat. Another `50` or so were dropped because an ordinary message says the same words (`la vache`, `foda`). Since then, Japanese, Korean, Chinese, Vietnamese, Thai and Indonesian have a table of their own (`src/content/asianSlang.ts`): `主播` was read as "anchor", `방종` as "self-indulgence". On `242` lines it changes, `161` of them real, two blind readings of one model both found the whole line right for `34` before and `166` after; no native speaker has checked it ([sources, licences and open questions](docs/chat-abbreviations.md)).
- **Names and the game kept as typed (`keptWords.ts`):** the name of someone who already wrote in this chat, typed without its `@`, and the name of the game being played travel as placeholders and come back as typed. Only when they cannot be a word: a name with a digit, an underscore or an inner capital (`Bob_99`, `xQc`, not `LMAO`, nor digits read as letters: `gr8`, `7abibi`; `Shadow7` with its owner's capital is a name), a game with a digit or a sign in any case (`Counter-Strike 2`), otherwise typed with its capitals (`Among Us`, not `a traitor among us`; `I love Rust`, not `the rust`). Typed small, a title that is no sentence is kept too (`path of exile`, `call of duty` on `Call of Duty: Warzone`, not `among us` nor `risk of rain`), unless only two words of a longer title are left (`football manager` on `Football Manager 2024`). A name of two words typed in small letters is kept too (`bluemoon` for `BlueMoon`), unless it has the shape of an everyday word: a half that makes many of them (`wildcard`, `honeycomb`) or the ending of a verb, an adverb or a noun (`matchmaking`, `hopefully`, `kindness`; `darkking` and `lionking` are still names). Of `7,928` English words of film subtitles made of two halves of four letters or more, `5,159` passed for such a name before those shapes and `1,995` still do. A one-word game is never kept in a line of capitals or where other nouns have theirs (German). Anything else is translated. The game is asked again every five minutes while translation is on and the tab is shown. On a replay the game is the video's.
- **Placeholder survival (`100` dev lines):** Google preserved `[n]` **99/100**, `{n}` **98/100**, `⟦n⟧` **98/100**, `__n__` **97/100**, `#n` **95/100**, private-use **67/100**. MyMemory preserved `[n]` **93/100** and split `⟦n⟧` brackets on **34/100** lines (`61/100` raw), repaired by bracket reassembly verified on `95` real outputs.
- **Short expressions, abbreviations & ALL CAPS:** a `90`-entry override table repairs **26/90** non-Latin transliteration failures (`bonjour -> ja`) at `0 ms`. English abbreviation expansion (`ngl`, `idc`) cut raw leaks **952/1,386 -> 0**. Some fifty more (`idgaf`, `tysm`, `brb`) followed, and a line made only of them is read as English: alone, `wdym` came back as "fumée", read as Polish. About forty English slang expressions that Google takes word for word (`he is cooked`, `no cap`) are said plainly first (`he is doomed`, `seriously`); those that also have an ordinary meaning in a chat (`he fell off`) are left alone. A second pass, from the short forms and slang that `382,648` different lines of English channels hold, added `58` more abbreviations, the words of a live stream (`sub`, `gifted`, `raid`) and slang in full words (`bet`, `yapping`, `crash out`), each read only where the rest of the line settles its sense. Of `220` rewritten lines drawn at random, `637` translations into French, Spanish and German, two blind judges both found the whole line right in **89** before and **426** after. A third pass took the lines those judges refused: a small `w` read as "win" where it is the key or "with" (`638` real lines, `52` left), `hard af`, `lock in`, `ik`. On `130` new lines, `390` translations, both judges found the whole line right in **127** before and **263** after. Existing projects and corpora were read first; [none was copied, and why](docs/chat-abbreviations.md#what-exists-already). Of `44` non-English shorthand candidates, `2` (`slk`, `pqp` in Portuguese: MQM `10.50 -> 0.72`) survived. Since then, some fifty words of Portuguese, French, Dutch, Turkish and Romanian chat (`vcs`, `mtn`, `gwn`, `knk`, `nush`) are written in full too, in lines surely in that language: `269` test lines better, `50` worse, for the five languages as a whole ([sources, and the words left out](docs/chat-abbreviations.md)). Lowercasing ALL CAPS shouts (`>= 2` words, `v1.3.0`) scored **104 better vs 32 worse** across `170` lines in 6 languages. Then, from what `460,194` different Twitch lines write, some `140` more in Spanish, Portuguese, German, Russian and Polish (`wey`, `mlk`, `nd`, `скок`, `beka`), and a few in Turkish: of `412` rewritten lines drawn at random, in English and French, two blind judges both found the whole line right in **73** before and **208** after, and both preferred the line as it was in `7`. Arabic gained nothing: there was too little Arabic chat to measure on. Lowercasing ALL CAPS shouts (`>= 2` words, `v1.3.0`) scored **104 better vs 32 worse** across `170` lines in 6 languages.

![Multi-Axis Empirical Scorecard: Per-Language Detection and Shipped Architecture Gains](figures/fig10_per_language_gain_matrix.png)
*Figure 10: (a) Exact per-language scorecard across the top 16 real-chat languages (`dev`, `711` lines, `accrom-b16` adapted) alongside Tatoeba (`5,040` sentences): blue = stronger accuracy / larger gain / lower silence, red = harder residual (Hindi `61.9%` dev silence is almost entirely romanized Hinglish). (b) Consolidated impact matrix of the six largest shipped engineering breakthroughs in Twitch Chat Translator.*

## 7. Speed, memory and the Twitch chat pages

![Runtime Performance Envelope: Latency Anatomy, Heap Stability, and Placeholder Survival](figures/fig5_latency_heap_and_coalescer.png)
*Figure 5: (a) End-to-end and subsystem latency anatomy on a log scale: LID inference (`0.013 ms`) and per-row DOM work (`0.2 ms`) sit orders of magnitude below the `16.7 ms` 60 Hz frame budget, while the `40 ms` coalescer accounts for nearly all of the `44 ms` offline e2e latency. (b) `1,200`-message heap slope after forced GC (`probe-long-session.mjs`): the extension's slope collapses 11x (`0.582 -> 0.051 KB/msg`, decay ratio `0.09`), plateauing at `2,464-2,484 KB` vs `3,522 KB` for a leaking control. (c) Emote/token placeholder survival across Google and MyMemory.*

### 7.1 Main figures

| Metric | Instrument / Protocol | Measured | Budget / Ceiling |
|---|---|---|---|
| **LID inference (`st3all-lin`)** | `model.ts` (`1,007` dev lines x 5, Node 22) | **0.013 ms p50**, **0.044 ms p95**, **0.088 ms p99** | `< 0.3 ms` p95 |
| **Per-row DOM cost** | `row-cost.mjs` (`600` rows, DOM cap `60`, forced layout) | **0.2 ms p50**, **0.3 ms p95**, **0.4 ms max** (flat across all 4 quarters) | `16.7 ms` (60 Hz; **55x** headroom, `~5,000` rows/s) |
| **Warm offline e2e latency** | `metrics-offline.mjs` (`n = 26`, local fake engine) | **44 ms p50**, **45 ms p95**, **82 ms max** (`41 ms` coalescer wait = `~3-4 ms` code) | - |
| **Coalescer `40 ms` window** | Burst-of-3 ablation (`24` translations) | Removing `40 ms` saves `44 ms` on sparse chat but jumps calls **6 -> 15 (2.5x)** | Kept (`40 ms`) |
| **Fast-chat `"..."` delay (`25` msg/s)** | Side-by-side runs (`20` & `25` msg/s, `v1.1.1`) | Placeholders **780 -> 145/min (-81.4%)**, extension tasks **-30%**, layouts **-60%** | Tuned further to `1 s` in `v1.4.2` |
| **Cold-start first paint** | `cold-start.mjs` (fresh profile, `5` runs) | **278 ms p50** (`269-300 ms`) vs **47 ms** warm control (`+231 ms` one-time boot) | `< 1,000 ms` |
| **MV3 service-worker eviction** | `worker-eviction.mjs` (CDP `Target.closeTarget`, `5` runs) | **81 ms** post-eviction vs **46 ms** warm (**+35 ms** wake), **0/5** messages lost | `< 250 ms`, `0` lost |
| **Startup race (`document_idle`)** | `probe-startup-race.mjs` (`19` msgs, `8` before `41 ms` mark) | **0/19** messages lost | `0` lost |
| **Long-session GC heap** | `probe-long-session.mjs` (`1,200` msgs, CDP `getHeapUsage`) | Slope **0.582 -> 0.051 KB/msg** (decay `0.09`), plateaus at msg `750` (`2,464-2,484 KB`) vs leak `3,522 KB` (`0.63`) | Bounded plateau |
| **Compose rate limiter** | `compose-calls.mjs` (`320 ms` debounce, `30/min` cap) | `< 10` wpm: gate binds (`23`/min at 6 wpm); `10-40` wpm: flat `30/min`; `> 40` wpm: debounce collapses to `6-11`/min | `<= 30` req/min |

### 7.2 Twitch's chat pages, emote services and the 6 sister extensions

![Twitch Measured Reductions and 6-Extension Sister Family Matrix](figures/fig6_twitch_surfaces_and_resilience.png)
*Figure 6: (a) Six largest measured reductions shipped in Twitch Chat Translator (`v1.0.0` to `v1.4.1`): `popup.js` `-84.0%`, wait-indicator flashes `-81.4%`, fast-chat layout recalcs `-60.0%`, unnecessary channel-language retries `-48.2%`, `content.js` `-40.4%`, and confident wrong answers on `46,935` labelled Twitch lines `-16.5%` (`375 -> 313`). (b) Capability matrix across all 6 public `kilworks` Chat Translator extensions sharing the `sister.txt` core.*

Five things are specific to Twitch:

1. **7 Surfaces & 4 DOM Contracts (`manifest.config.ts`, `src/content/selectors.ts`):** `content_scripts` matches `www.twitch.tv/*`, `m.twitch.tv/*`, and `dashboard.twitch.tv/*` with `all_frames: true` so embedded player chats (which run inside a `www.twitch.tv` iframe in `8/8` tested embed cells) attach identically to top-level pages. Selectors cover (i) Twitch native + BTTV/FFZ lists, (ii) 7TV's replacement virtual renderer (including 7TV redraw rescue in `v1.0.2`), (iii) the lines laid over a clip, and (iv) VOD replay lists (fixing a `v1.0.0` bug where `42 of 45` clip replay lines were skipped on replay loops).
2. **Third-Party Emote Shield & `429`/`5xx` Resilience (`src/content/twitchApi.ts`, `v1.4.1`):** Twitch channels mix global and per-channel sets across **7TV** (`45` global), **BetterTTV** (`65` global), and **FrankerFaceZ** (`23` global). TCT resolves the channel's numeric room ID via `gql.twitch.tv` (never sending user Twitch login cookies) and loads the three emote sets. When an upstream emote service returns `429` or `5xx`, `v1.4.1` keeps the last known emote names active instead of caching "empty" for minutes, does not ask that service again for at least **1 minute**, and aborts unresponsive calls after **20 seconds**.
3. **Slate Composer & 7TV/BTTV Tab Coexistence (`src/content/compose.ts`):** Twitch uses a Slate rich-text editor where emotes appear as structured tokens. TCT preserves spaces between adjacent emotes (`v1.4.1`), handles channels tagged `"Other"` or sign language without generating invalid target codes, and checks whether 7TV or BTTV autocomplete consumed `Tab` before swapping in the translated draft (`Ctrl/Cmd+Enter` and click always insert).
4. **Moderation-Aware Cleanup & Shortcut Hygiene:** when a moderator deletes a message, times out, or bans a chatter, Twitch replaces the message text in place; TCT clears its injected translation node simultaneously. The toggle shortcut is `Alt+Shift+T` (never `Alt+T`, which triggers Twitch's theater mode).
5. **Automated DOM Drift Monitoring (`scripts/dom-drift.ts`):** verifies Twitch selector contracts against captured fixtures alongside `test/e2e/twitch-compose.mjs` and `twitch-live.mjs`.

## 8. Bundle size, releases and the sister extensions

![Bundle Weight Trajectory and Sister Parity Growth (TCT v1.0.0 to v1.4.1)](figures/fig7_bundle_and_engineering_evolution.png)
*Figure 7: (a) Two structural cuts shrank `popup.js` from `1,010.7 KB -> 162.9 KB` (`-84.0%`, `v1.1.2` lazy 1-locale load) and `content.js` from `269.9 KB -> 161.0 KB` (`-40.4%`, `v1.4.0` `st3all-lin` in SW). (b) Unit test files grew from `90` (`v1.0.0`) to `143` (`2,550+` passing tests at `v1.4.1`). (c) `sister.txt` convergence locked `325` byte-identical paths across KCT and TCT, verified on every PR by `.github/workflows/sister.yml`.*

### 8.1 The 6 sister extensions (`sister.txt`)

**Byte-identical files** listed in [sister.txt](sister.txt) (`pipeline.ts`, `filters.ts`, `langDetect.ts`, `streamPrior.ts`, `public/lid/st3all-lin.bin`, the 43 `src/content/i18n/*` chat tables, provider clients, parts of the options UI) are synced across the family via `node scripts/sister.mjs copy <dir>` and checked on every PR by `.github/workflows/sister.yml`:

| Public Repository (`kilworks/...`) | Platform | Version | Store Status | Platform-Specific Architecture |
|---|---|---|---|---|
| **[twitch-chat-translator](https://github.com/kilworks/twitch-chat-translator)** *(this repo)* | Twitch (`www`/`m`/`dashboard.twitch.tv`) | **1.7.0** | [CWS](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib) & [AMO](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/) | 7 surfaces (`all_frames: true`); `gql.twitch.tv` + `7tv.io`/`BTTV`/`FFZ` APIs w/ 429 cache fallback; mod deletion sync; Tab defers to 7TV/BTTV; `Alt+Shift+T`; Firefox `>= 128`; opt-in GA4. |
| **[kick-chat-translator](https://github.com/kilworks/kick-chat-translator)** | Kick (`kick.com`) | **3.12.0** | [CWS](https://chromewebstore.google.com/detail/kick-chat-translator/nkkjmbkmacbdkboijmnhjnblcaiclhni) & [AMO](https://addons.mozilla.org/firefox/addon/kick-chat-translator/) | Live & VOD replays; TanStack Virtual `keepAtBottom` + `2 s` guard; 7TV emotes; `Alt+T` / `Alt+W`; `all_frames: false`; Firefox `>= 128`; opt-in GA4. |
| **[douyin-chat-translator](https://github.com/kilworks/douyin-chat-translator)** | Douyin (`live.douyin.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/douyin-chat-translator-by/djahhidpfdeeppcjcpmmbkjhfdkhjmia) & [AMO](https://addons.mozilla.org/firefox/addon/douyin-chat-translator/) | Virtual list (`~20` rows); avoids hashed classes; skips gift/follow notices; fixed Chinese room lang; `followBottom.ts`; no telemetry; Firefox `>= 128`. |
| **[bilibili-chat-translator](https://github.com/kilworks/bilibili-chat-translator)** | Bilibili (`live.bilibili.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/bilibili-chat-translator/eafomclgcpopmplgmhkhfbdljffolmnf) & [AMO](https://addons.mozilla.org/firefox/addon/bilibili-chat-translator/) | Plain `#chat-items` list (`300`-row cap); skips `.gift-item`/`.chat-emoticon`; fixed Chinese room lang; `followBottom.ts`; no telemetry; Firefox `>= 128`. |
| **[soop-chat-translator](https://github.com/kilworks/soop-chat-translator)** | SOOP (`play.sooplive.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/soop-chat-translator-by-k/gadeogiimembkjpkgdbnnokgcabfcohc) & [AMO](https://addons.mozilla.org/firefox/addon/soop-chat-translator/) | `#chat_area` (`200`-row cap); Korean default room lang; `followBottom.ts` counters `>60 px` cutoff; ignores SOOP native translator; no telemetry; Firefox `>= 128`. |
| **[youtube-chat-translator](https://github.com/kilworks/youtube-chat-translator)** | YouTube (`youtube.com/live_chat*`) | **1.0.0** | Manual zip release | Polymer light DOM (`yt-live-chat-text-message-renderer` & Super Chats); `#chatframe` + popout (`all_frames: true`); `followBottom.ts`; no telemetry; Firefox `>= 128`. |

### 8.2 Releases (`v1.0.0` to `v1.7.0`: more than 1,210 commits, 16 releases)

| Version (Date) | Main changes and measured gains |
|---|---|
| **1.7.0** (`2026-12-30`) | Chat slang and abbreviations said plainly before the translation in `13` languages, with a switch (two blind judges, translations fully right: English `75 -> 339` of `495`, Japanese, Korean, Chinese, Vietnamese, Thai and Indonesian `34 -> 166` of `242`, Spanish, Portuguese, German, Russian, Polish and Turkish `73 -> 208` of `412`); in a simulated chat at `10` lines a second no line refused (`145` to `178` in 4 min before) and about `465` lines translated a minute (`385` before); refused lines asked again after an outage, none dropped while it lasts; on a channel in your own language, a word taken for English stays as typed (of `2,252` common words in `16` languages, shown with a false translation: `219 -> 65`); the bar says when the chat is in your language and when no service answers; Enter waits for the translation being written; daily cache clean-up no longer holds lines (`2.5` to `3.0 s -> 0.54 s`); a page asks why after removal; the statistics question waits for the third day; the chat over a clip is read again, and a replay shows the translation under its message. |
| **1.6.0** (`2026-12-28`) | Greek and Bulgarian typed in Latin letters, Hungarian and Czech typed without accents, written as spelled before the engine reads them (prototype, `473` real lines, two blind judges: `265` better, `43` worse); some `50` chat abbreviations in Portuguese, French, Dutch, Turkish and Romanian; Korean initials and Japanese chat slang; a shouted `nooo` no longer negates its sentence; links, names and FACEIT kept whole in the writing preview; the popup says when Twitch access was removed; the translation of a deleted message goes with it while paused; Firefox `>= 128`. |
| **1.5.1** (`2026-12-25`) | On a channel whose emotes are named after words (`sleep`, `work`), the word stays at the start and at the end of a sentence too; a chatter's name in two words no longer blocks the ordinary word: `honeycomb`, `matchmaking` (compound words still mistaken for a name: `5,159` to `1,995` of `7,928`); names ending with a digit (`Shadow7`) and the game beside them kept as typed. |
| **1.5.0** (`2026-12-25`) | Report a wrong translation from the chat (flag, then Discord); filters for languages already read, blocked users' messages and messages deleted by a moderator; blocked words found in disguise (`f1sh`), on both sides of a comma and as emotes; names, games, links and `@names` kept as typed in their place; about `110` slang expressions in `12` languages; `196` of `225` lines ending in a foreign laugh read right (`161` before); romaji sent to Google in kana. |
| **1.4.2** (`2026-12-22`) | The shared ceiling (`800` lines/min by default) is charged after each channel's own budget, so refused lines of one chat no longer starve the others; repeated lines in flight are free again; Google rests `1.5 s` to `10 s` when it refuses lines asked one by one; `1,000 ms` `"..."` delay; popup says "Not started on this channel" under manual start. |
| **1.4.1** (`2026-12-17`) | Moved MyMemory contact email out of `storage.sync` to device-only `storage.local`; withheld Lingva URL from Twitch pages; export drops GA4 choice; 7TV/BTTV/FFZ `429`/`5xx` keeps cached emotes (`1 min` retry, `20 s` timeout); composer fixes (adjacent emotes, `"Other"`/sign-language channel fallback, channel switch, detached overlays); midnight idle GA4 flush. |
| **1.4.0** (`2026-12-12`) | Shipped **`st3all-lin`** (`3.01 MB` int8, FNV-1a) in SW replacing `franc-min`: `test2` cost **-58% Brave / -49% Chrome / -43% Firefox**, `content.js` **269,928 -> 160,989 B (-40.4%)**; case-folded LID cache; MyMemory contact email (`5,000 -> 50,000` words/day); removed dead `lingva.lunar.icu` & unused `deeplBudgetPct`. |
| **1.3.0** (`2026-12-03`) | Shared `sister.txt` engine parity (`320` files); on `46,935` labelled Twitch lines, confident wrong answers fell **375 -> 313 (-16.5%)**; ALL CAPS lowercasing (**104 vs 32**); per-channel request budget; channel-language retry (**598 -> 310**); MyMemory same-lang fix (`137/399`); bot-command filter; **Node 26, Tailwind 4, Preact 11, TypeScript 7** (`12/14` pixel-identical captures; Chrome `>= 111`, Firefox `121`). |
| **1.2.0** (`2026-11-26`) | Start-on-demand mode; full Han-script overhaul (TCT `design` EN deletions **318 -> 0**, `506/592/151` OpenCC lists, stream prior `+351 B` gzip, Cantonese counter); `cloud-first` default; Chromium `TRUSTED_CONTEXTS` storage isolation; numeric room ID only for emote APIs; About research tab. |
| **1.1.2** (`2026-11-23`) | Security & weight pass: lazy 1-locale popup load (`popup.js` **1,010,695 -> 162,850 B, -84.0%**), device-only DeepL key, `10`-type SW allowlist + `6` writable settings, whole-word blocked keywords, stale Tab guard, signed provenance & `npm audit` `0` (`zod 4.6.7`). |
| **1.1.1** (`2026-11-22`) | `250 ms` `"..."` delay: at `25` msg/s, placeholders **780 -> 145/min (-81.4%)**, tasks **-30%**, layouts **-60%**; `8 s / 12 s / 20 s` timeouts. |
| **1.1.0** (`2026-11-21`) | Options redesign (switches, swatches, tick chips); popup `552 px` in English (0 scrollbars in all 43 UI langs); `"Not translated here"` across popout/mod/VODs; allowlist filter badge; native language names (`Deutsch`, `日本語`). |
| **1.0.2 to 1.0.4** (`2026-11-02..08`) | Clip replay fix (**42/45** skipped clip lines restored from cache); 7TV redraw rescue; Twitch Anti-Ban proxy bar rescue; dedicated GA4 property; Discord invite & CWS ID fixes. |
| **1.0.0** (`2026-10-22`) | Initial Twitch port from KCT `3.3.0`: native + BTTV/FFZ, 7TV, and VOD/clip DOM contracts across 7 surfaces; Slate composer with 7TV/BTTV Tab priority; Twitch GQL broadcast language + 7TV/BTTV/FFZ emote shield; moderation-aware cleanup; `Alt+Shift+T`; Twitch bots list. |

Full commit-level history: [CHANGELOG.md](CHANGELOG.md) and [Releases](https://github.com/kilworks/twitch-chat-translator/releases).

## 9. Privacy and security

The full texts are [PRIVACY.md](PRIVACY.md) and [SECURITY.md](SECURITY.md).

### 9.1 What the extension contacts

| Destination Host | When Called | Data Sent | Never Sent |
|---|---|---|---|
| `translate.googleapis.com` | Cloud translation (default) | Sanitized message text & compose drafts (emotes, URLs, `@mentions` stripped) + optional `sl`/`tl` | Usernames, channel names, Twitch cookies, API keys |
| `api-free.deepl.com` / `api.deepl.com` | Only if user adds a DeepL key | Sanitized text + user's DeepL API key | Other provider keys, history |
| `api.mymemory.translated.net` | Fallback when primary fails/stalls (`8 s`) | Sanitized text + optional user contact email (`storage.local`) | Usernames, channels, DeepL key |
| User's custom `https://` Lingva host | Only if explicitly configured (off by default) | Sanitized text | Keys, emails, channels |
| `gql.twitch.tv` | On entering a Twitch channel/VOD, then every 5 min in a visible tab while the language or room ID is missing (all engine modes), and every 5 min in a visible tab while translation is on (current game) | Channel login or VOD ID + public page Client-Id (to read broadcast language, numeric room ID and current game) | User Twitch login, messages, drafts |
| `www.twitch.tv`, or the Twitch host the chat is on (home page) | In a popout or embedded chat, whose page carries no Client-Id, before the request above | Nothing: the page is read without the session, for its public Client-Id | User Twitch login, channel, messages, drafts |
| `7tv.io`, `api.betterttv.net`, `api.frankerfacez.com` | On entering a channel (all engine modes, cached in memory) | Channel numeric Twitch room ID (to protect emote names) | User identity, messages, drafts |
| `www.google-analytics.com` | **Opt-in only** (off by default; Firefox `< 140` never sends) | Once/day 2 aggregate count events (version, browser, UI/target lang, 7TV/BTTV/FFZ & on-device presence, engine/cache/error/skip counts, median/p95 latency, random install ID) | Message text, drafts, usernames, channels, keys |
| `api.github.com` | **Manual zip installs only** (store builds never call it; max once per `6 h`) | Read-only latest release tag check (no host permission needed) | Any user identifier |

*In `on-device only` mode (Chrome/Edge `138+`), incoming chat text leaves the browser to none of the translation providers above, with three exceptions that still go to the cloud engines: drafts in the compose preview, a line you translate again with its button, and a few lines the device hands back untranslated; `gql.twitch.tv` and the three emote services are still queried for channel language, current game and emote names.*

### 9.2 Keys, page safety and builds

- **Storage scoping:** preferences live in `storage.sync`; **DeepL API key** and **MyMemory contact email** live strictly in device-only `storage.local` (migrated automatically out of sync in `v1.4.1`), never synced across machines. Daily counters and the last `200` watched channels' broadcast languages stay local-only.
- **Export / Import redaction:** exporting settings strips DeepL key, MyMemory email, custom Lingva address, and GA4 consent; importing never overwrites any of them. Channel lists, paused channels and per-channel languages are in the file, and the options page says so.
- **Content-script firewall:** on Chrome/Brave/Edge, `chrome.storage` access level is locked to `TRUSTED_CONTEXTS`, blocking `twitch.tv` page scripts from reading extension storage. Twitch tabs talk to the service worker through a strict allowlist of **16 message types** and **6 writable settings**, and never receive the DeepL key, MyMemory email, or custom Lingva URL.
- **Zero `web_accessible_resources`:** `scripts/bundle-content.ts` produces a single self-contained content script with all 22 stylesheet `url()` icons inlined as `data:` SVGs (`0` `getURL` references, `0` dynamic imports).
- **XSS & bidi isolation:** `probe-render-sinks.mjs` verifies **0** untrusted `innerHTML` sinks (all chat and provider strings mount as text nodes; sole `innerHTML` writes static internal SVG icons). Translated rows and compose previews carry `dir="auto"` (`unicode-bidi: isolate`).
- **Deterministic builds & provenance:** `scripts/pack.ts` pins ZIP timestamps (`1980-01-01`) and ordering so the same git tag yields **byte-identical Chromium and Firefox archives** across machines. Release zips carry GitHub build provenance attestations (`gh attestation verify <zip> -R kilworks/twitch-chat-translator`). Store uploads are manual (this repository holds zero store credentials). Runtime dependencies are locked to `3` packages (`idb-keyval`, `preact`, `zod`) with **0** `npm audit --omit=dev` advisories, `allowScripts` restricted solely to `esbuild@0.28.2`, Dependabot, and OpenSSF Scorecard.

## 10. Tests

### 10.1 The 50 browser gates (`test/e2e/run-gates.mjs`)

Unit tests alone missed real browser failures (a truncated fallback cascade passed `620` unit tests; a disabled SPA navigation rescan and a non-rendering cache hit each passed `621` unit tests). Every PR runs `typecheck + lint + test`, `build (chrome + firefox)` and the browser gates, the gates split over **5 parallel machines** (`run-gates.mjs --shard k/n`) and judged under one check, `browser gates (Playwright, headless)`:

- **Core functional gates (21):** `extension-load`, `manual-start`, `slang-switch` (the slang switch, moved in the popup and the options), `site-access` (site access removed, then restored), `uninstall-page` (the question asked once removed), `translate-offline`, `translate-repli` (fallback cascade), `translate-recyclage` (virtualized row reuse), `translate-navigation` (SPA remount), `nav-monde` (per-channel pause isolation), `mise-a-jour` & `mise-a-jour-firefox` (live upgrade without tab reload, a chat embedded in another site included), `translate-survol` (zero pre-hover calls), `translate-reglages` (live bar updates), `translate-seventv`, `translate-cache`, `emoji-flood`, `translate-maj`, `translate-compose`, `translate-esquive` (composer popup dodge), `translate-override` (90-entry table).
- **UI, layout, RTL, and accessibility gates (20):** `options-typing` (a word typed just before the tab closes, a DeepL key typed fast), `snapshot`, `names`, `chip-live`, `chat-live`, `flag-surfaces`, `options-reflow` (options at 200% and 400% zoom), `measure-popup` (verifies `<= 600 px` height, 0 scrollbars, nothing sticking out of its card and no control under 24 px across **all 43 UI locales x 22 states**; `552 px` in English), `emote-survival`, `bar-live`, `compose-live`, `rtl-live`, `rtl-surfaces`, `reduced-motion`, `long-content`, `da-surfaces`, `boundaries`, `bar-panel-live`, `bar-widths` (WCAG 2.5.8 `>= 24x24` across 10 widths), `first-day` (no blank line under a translation, and the bar's words whole during an outage, in 12 languages).
- **Static, asset, and store-compliance gates (9):** `captures-readme` (regenerates and asserts all 4 README shots), `audit-strings`, `audit-da`, `audit-rtl`, `audit-surfaces-rtl`, `audit-selecteurs`, `audit-poids` (`2%` bundle-weight regression guard), `poids-notes` (proves prose tables stay tree-shaken), `audit-fiche` (validates Chrome/AMO field limits across all 42 store locales).
- **Twitch-specific harnesses:** `test/e2e/twitch-dom.mjs` (row fixtures for other gates), `test/e2e/twitch-compose.mjs`, `test/e2e/twitch-live.mjs`, `scripts/dom-drift.ts`, and `scripts/dom-drift-selftest.mjs`.

`node test/e2e/verify-live.mjs` runs the built extension on a real live chat, signed out and posting nothing, then switches it off and on, reloads, changes channel and refuses the engines; [.claude/skills/verify](.claude/skills/verify/SKILL.md) says how to read it.

### 10.2 Usage snapshot of 2026-12-19

![Live Production Telemetry Snapshot (2026-12-19): Store Totals, Cache Absorption, and Browsers](figures/fig9_production_telemetry_and_ecosystem.png)
*Figure 9: Snapshot of production telemetry on 2026-12-19 (`origin/stats`): 588 combined store users (`208` TCT `+48/wk`, `380` KCT `+16/wk`) translating `300.0k` opt-in chat lines/week (`47.6k` TCT: `78%` Google, `19%` Cache, `3%` Other). Browser split on TCT is `40%` Chrome, `37%` Firefox, `13%` Brave, `10%` Edge, confirming Firefox accounts for over a third of active users.*

The chart redrawn every day is in [section 11](#11-users-and-usage-statistics).

## 11. Users and usage statistics

![Twitch Chat Translator Store-User Growth and Live GA4 Opt-In Locales](figures/fig0_global_reach_and_ga4.png)
*Figure 0: Left: 28-day daily combined store-user growth from `store_history.csv` (`2026-11-23` to `2026-12-20`: TCT `88 -> 208`, `+136%`; KCT `279 -> 380`, `+36%`). Right: live 28-day opt-in GA4 interface locales (`2026-11-23` to `2026-12-20`, `K >= 3`, shares only).*

This chart is redrawn every day. The totals count every store install; the breakdowns only count people who turned the anonymous statistics on, and groups under 3 people go into `Other`.

![Usage stats of Kick Chat Translator and Twitch Chat Translator](https://raw.githubusercontent.com/kilworks/twitch-chat-translator/stats/stats.png)

| What | Figure | Date and source | Note |
|---|---|---|---|
| **Store users (both stores)** | **208** (`193` Chrome + `15` Firefox ADU; `+136%` / `+120` users in 4 weeks from `88`) | `2026-12-20` (`origin/stats:users.json` + AMO API) | Counts every Chrome and Firefox install (`users.json` badge tracks Chrome only). |
| **Interface languages, 28 days** | `en-US 33.3%`, `fr 13.3%`, `ko 10.0%`, `Other 43.3%` | `2026-11-23`..`2026-12-20` (GA4 property `561930909`) | Opt-in only (off by default); shares `%` only; `K_ANON = 3` folds `<3` users into `Other`. |
| **Country in the statistics** | `(not set)` by design | All dates (`2026-11-02`..`2026-12-20`) | Events use GA4 Measurement Protocol without `user_location`, so GA4 does not record IP country. |
| **Chrome Web Store country export** | Not yet attached for TCT | CWS Developer Dashboard | Chrome Web Store per-region CSV has not been exported for TCT yet; live adoption is tracked by daily store totals and GA4 UI locales above. |
| **Community & daily `#stats`** | [Join the Discord](https://discord.gg/xM2C33PkmR) · [`#open-problems`](https://discord.gg/jXSfz4sp9c) | Live daily & weekly telemetry posts | Ask questions, report Twitch surface/emote breaks, or inspect daily public stats in `#stats`. |

## 12. What was tried and dropped, and bugs the tests caught

Kept here so that nobody has to try them again.

### Dead ends (17 Rejected Paths)

1. **15-run neural network sweep (`LID2` MLPs, 3 waves on InstaBox):** `st3all-lr003-d32-h128` (`2.40 MB`) beat linear slightly on even dev (`0.1513 vs 0.1562` adapted), then **lost on held-out `test2`** (`+0.0219` worse plain `0.2871 vs 0.2652`; adapted CI `[-0.0049, +0.0181]` failed to beat linear). Wider MLPs (`d64/h256`, up to `4.57 MB`) overfitted after epoch 1-2.
2. **Lighter 81 KB statistical LID swap (`franc-min` challenger):** despite cutting `93,703 B` (`40%`) and winning aggregate accuracy (`18 vs 11`), expanding the bench from `30` to `34` lines flipped non-English-as-English silent drops from `0 vs 1` to **5 vs 1** (`guten abend, tebrikler, velmi dobre -> en`).
3. **Official `fastText lid.176.ftz`:** scored `79.5%` (`565/711`) and `0.390` dev cost (vs `st3all-lin` `90.7%` / `0.211`), required WASM, and carried an incompatible CC BY-SA 3.0 license.
4. **Per-channel causal LID adaptation (deferred):** cut `test2` Brave cost `0.261 -> 0.188`, but a `313,989`-line / `2,050`-channel audit proved monotonic long-channel drift (`0.09% -> 7.17%` contradiction rate past `1,000` sure lines).
5. **Kick-only self-training (`st-kick-b16`):** degraded dev plain cost `0.306 -> 0.331` because Kick's `'English (India)'` tag mixed Hinglish into `en` (`112/381` rows). Twitch-only (`st-twitch-b16`) improved to `0.2752` cleanly.
6. **Global chat priors via Saerens EM (E5):** unstable on rare classes (estimated Tamil at `9%` from `598` train sentences) and leaked dev channel distribution.
7. **Gemini Nano (Prompt API) on hard chat lines:** scored **2.82 vs Google 2.45** (`31.2% vs 23.1%` serious errors, `43` better vs `71` worse, `1,229 ms` p95).
8. **Han function-character step (Case 001 Change 2):** broke Taiwan vs Mainland separation, spiking Taiwan lines read as Simplified from `1.4% -> 22.7%` (subtitles) and `0.2% -> 11.7%` (forums). Reverted on 2026-11-26.
9. **Narrow 5-char Han removal (`開, 萬, 声, 湾, 嬲`):** cut Japanese leak (`94.1% -> 1.5%` on `987` matching lines) at an unacceptable Chinese recall drop (`-1.1` to `-2.8 pp` TW, `-0.4` to `-1.4 pp` CN vs `<= 0.3 pp` cap).
10. **Han Passes A1, A2, and B:** A1 (`149` bigrams) missed `+3 pp` recall bar and `+725 B` cap; A2 (`175` JP chars) breached `0.02 pp` ZH->JA leak (`0.07` TW, `0.03` Yue); Pass B (`9` calibrated logistic models up to `11.4 KB`) still had `5.9%` error at `0.995` confidence.
11. **OpenCC Taiwan/Mainland vocabulary lists (`753` / `796` terms):** too sparse and noisy for chat (`3.6%` TW vs `3.7%` CN hits on Mainland Common Voice).
12. **Reverse Han sure-hint veto on ZH rooms:** only caught `28/74 (37.8%)` vs `>= 90%` required (`41` had no prior yet) and was not shipped.
13. **Arabizi pre-conversion to Arabic script:** lowered MQM `22.38 -> 18.97` only as a grid artifact while spiking hallucinated mistranslations **1 -> 23** out of `30` outputs.
14. **Raising `SHORT_TEXT_MAX` from `20` to `30`:** doubled pre-call kills (`3 -> 6`) and jumped wrong single-half `sl=` (`0 -> 4`) on 8 code-switched lines (`franc` veto rescued `0/8`).
15. **Removing the `40 ms` coalescer window:** saved `44 ms` on sparse chat at the price of **2.5x** more provider requests (`6 -> 15`) on bursts of 3.
16. **Trimming unmapped languages from `franc-min`:** freed `0` bytes and inflated wrong answers (`13 -> 17`; 42-target decisive losses `43 -> 50`).
17. **Vowel-absence & single-axis keyboard-smash rules:** vowel-absence deleted Czech words (`krk, prst, smrt, vlk`); adjacency-only missed `10/10` out-of-order mashes; `< 34%` vowel floor left `27` FPs.

### Bugs the tests and probes caught (13 Incidents)

1. **18-minute catastrophic backtracking ReDoS** in `k{2,}(?:[a-jl-z]?k{2,})*` on a live 73-`K` chat line (`16,060`-line scan; fixed and verified on `12,093,235` strings).
2. **Clip replay cache-skip bug (`v1.0.2`):** `42 of 45` clip replay lines were skipped on replay loops until fixed to serve from cache.
3. **Emote service `429`/`5xx` empty-cache bug (`v1.4.1`):** a transient rate limit from 7TV, BTTV, or FFZ was cached as "no emotes" for minutes; fixed to preserve last known names, retry after `1 min`, and give up at `20 s`.
4. **MyMemory email synced in `v1.4.0` (`v1.4.1`):** moved to device-only `storage.local` beside the DeepL key with one-time migration; Twitch pages also stopped receiving custom Lingva URLs.
5. **4th `storage.sync` DeepL key leak (`background/index.ts:39`):** auto-promoting DeepL wrote the full settings object to `storage.sync` despite `withoutKey()` guarding the other 3 sites (`probe-key-storage.mjs`).
6. **Dead `MutationObserver` unit-test double hiding recycled-row bug:** `8` recycled rows got `0` translations while `620` unit tests stayed green (`translate-recyclage` gate exposed it).
7. **Fallback-chain truncation & non-rendering cache hit:** both left `620-621` unit tests green and tripped only the offline browser gates (`translate-repli`, `translate-cache`).
8. **SPA navigation isolated-world gap:** disabling container rescan left `621` unit tests green and failed only `translate-navigation`.
9. **Batch coalescer inheriting `sl=` from item 0:** sent `sl=ja` on a mixed Japanese + Arabic batch.
10. **Constant-key bundler folding in `poids-notes`:** static key lookup hid `1,754 B` of prose from the witness until rewritten with a dynamic key.
11. **Scheme-less URL leak (`probe-link-guards.mjs`):** `6 of 8` URL shapes (`www.example.com/secret`, `bit.ly/...`) reached providers verbatim until scheme-less domain stripping landed.
12. **`bar-widths.mjs` `0x0` invisible-control bypass & `emoteParser` `-ez` / `>= 13`-char rules:** hiding buttons bypassed WCAG `24x24` checks; emote stripper deleted French verbs and inverted Turkish negatives across `10/10` passing unit tests.
13. **Silent `i18n-check.mjs` & `E2` bench bugs:** `i18n-check` reported `150` missing keys on complete `155`-key files; initial E2 `-20%` LID figure ran with no model loaded (guard now aborts on missing model).

## 13. Build, repository map, open questions and license

### Build, test and package (`Node >= 24`, CI runs `Node 26`)

```bash
git clone https://github.com/kilworks/twitch-chat-translator.git
cd twitch-chat-translator
npm ci
npm run release:check    # typecheck (TS 7 native), eslint (--max-warnings 0), 5,400+ vitest tests, build
npm run build:firefox    # Firefox MV3 build into dist/
npm run package:all      # deterministic chromium & firefox zips in release/
npm run dev              # local HMR dev build
```

Verify release build provenance against GitHub Actions:

```bash
gh attestation verify release/twitch-chat-translator-*-chromium.zip -R kilworks/twitch-chat-translator
```

### Run the 50 browser gates, the Twitch harnesses and take the screenshots

Playwright (`1.66.1`) is kept outside `package.json` on purpose; point `UX_KIT` at a directory whose `node_modules` contains Playwright (or run `npm i -D playwright`):

```bash
node test/e2e/run-gates.mjs --headless                  # all 50 offline gates, pooled across CPU cores
node test/e2e/run-gates.mjs --headless --jobs 8         # lower memory footprint on constrained machines
node test/e2e/twitch-compose.mjs                        # Slate composer & Tab emote priority
node scripts/dom-drift-selftest.mjs                     # DOM drift detector self-test
node test/e2e/store-shots-fixture.mjs --lang=ja         # store screenshots in one listing language
node test/e2e/store-shots-fixture.mjs --gif             # English store shots, 4 README PNGs, and demo.gif
```

### Redraw the 11 figures

Requires Python 3, `matplotlib`, and `numpy`. Reads [figures/data.json](figures/data.json):

```bash
python figures/make_figures.py                  # regenerate all 11 PNGs (fig0 to fig10, 150 DPI)
python figures/make_figures.py --only fig0 fig6 # regenerate a subset
```

### Copy the shared files to the sister repository

```bash
node scripts/sister.mjs copy ../kick-chat-translator
```

### Repository map

- `src/content/`: injected chat pipeline (`pipeline.ts`, `observer.ts`, `twitchApi.ts`, `selectors.ts`, `compose.ts`, `composeUi.ts`, `langDetect.ts`, `streamPrior.ts`, `filters.ts`, `kept.ts` (deleted lines kept on request), `keptWords.ts` (names and the game kept as typed), `emoteParser.ts`, `i18n/` 43 locales).
- `src/background/`: MV3 service worker (`index.ts`, `lid.ts`, `translator/` Google/DeepL/MyMemory/Lingva + coalescer, IndexedDB cache, `usage.ts`).
- `src/shared/`: shared types, `lid/model.ts` (`LID1` int8 decoder & FNV-1a hasher), `i18n/` (43 UI locales), `tailwind.css` (Tailwind 4 theme), `bots.ts`.
- `src/popup/` & `src/options/`: Preact 11 + Tailwind 4 toolbar popup and 6-tab Options page.
- `public/lid/st3all-lin.bin`: `3,014,974`-byte int8 language-identification weights (FNV-1a verified, lazy-loaded in SW).
- `public/spelling/`: word tables that write Greek and Bulgarian typed in Latin letters, and Hungarian and Czech typed without accents, as they should be before the engine reads them (`src/content/nativeSpelling.ts`), see [native-spelling.md](docs/native-spelling.md).
- `docs/`: [PRODUCT.md](docs/PRODUCT.md) and [DESIGN.md](docs/DESIGN.md) (principles, read by [CLAUDE.md](CLAUDE.md)), [han-detection.md](docs/han-detection.md), [STREAM-LEXICON.md](docs/STREAM-LEXICON.md), [ROADMAP.md](docs/ROADMAP.md), [HANDOFF-lang-matrix.md](docs/HANDOFF-lang-matrix.md).
- `figures/`: [data.json](figures/data.json), [make_figures.py](figures/make_figures.py), and all 11 rendered figures (`fig0` to `fig10`).
- `screenshots/`: `demo.gif`, `chat.png`, `popup.png`, `compose.png`, `languages.png`.
- `test/e2e/` & `test/audits/`: `50` offline gates, Twitch DOM/compose/live harnesses, static/a11y/RTL/weight audits.
- `scripts/`: `bundle-content.ts`, `pack.ts` (deterministic zip), `sister.mjs`, `dom-drift.ts`, `i18n-add.mjs`, `stores/`, `viewer-data.mjs` (keeps chat text and author names out of the tracked probe reports), `heavy/` (long tests of settings, storage and updates, run by hand).
- `site/uninstall/`: the page that asks why the extension was removed (one for Kick and Twitch, on GitHub Pages), the nginx site that receives the answers, and `deploy.sh`.
- `store/`: `42` localized store listings, release notes, and keyword tables.
- Root metadata: [sister.txt](sister.txt) (the shared paths), [CHANGELOG.md](CHANGELOG.md), [PRIVACY.md](PRIVACY.md), [SECURITY.md](SECURITY.md), [LICENSE](LICENSE).

### Open questions

1. **Unstratified natural traffic mix:** measuring true baseline shares of short lines, code-switching, transliteration, and 1-char CJK on an unstratified multi-day capture to calibrate `SHORT_TEXT_MAX` and a script-relative brevity floor.
2. **Bounded per-channel LID adaptation:** capturing the `0.263 -> 0.188` Brave cost drop without suffering the `7.17%` long-channel drift measured past `1,000` sure lines.
3. **DeepL MQM & Gecko E2E parity:** scoring DeepL on the same blind MQM grid and automating Firefox extension loading in CI alongside Chromium (`37%` of TCT users run Firefox).
4. **Non-QWERTY keyboard-smash layouts & bidi compose rendering:** auditing AZERTY/QWERTZ/Turkish-F/mobile smash rates and visually testing bidi-override characters inside the Slate compose preview.
5. **Stream lexicon phases 1 to 3 (`docs/STREAM-LEXICON.md`):** shipping the `>= 3`-channel case-sensitive emote set (`< 20 KB`, `0` Tatoeba/brand collisions) and confident-language slang expansions.

### Community, research and sister repositories

- **[Chat Translator Discord](https://discord.gg/xM2C33PkmR):** community support, Twitch surface/emote bug reports, release announcements, daily `#stats`, and [`#open-problems`](https://discord.gg/jXSfz4sp9c).
- **[Kick Chat Translator](https://github.com/kilworks/kick-chat-translator):** sister extension for Kick chat (shared files, [docs/language-identification.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/language-identification.md), [docs/kick-chat-2026-12-perf.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/kick-chat-2026-12-perf.md)).
- **[twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request)** & **[kick-chat-translator-request](https://github.com/kilworks/kick-chat-translator-request):** public user-request research dossiers (Case 001 Han-script detection, Case 002 Taiwan vs Mainland Mandarin, Google `sl` probes).
- **[kick-translator-research](https://github.com/kilworks/kick-translator-research):** 15-chapter empirical thesis and 32 executable audit probes measuring what limits live stream chat translation.
- **[kct-detection-langue](https://github.com/kilworks/kct-detection-langue):** on-device language-identification research, `docs/data.json`, calibration curves, and interactive browser demo.
- **Sister extensions:** [douyin-chat-translator](https://github.com/kilworks/douyin-chat-translator), [bilibili-chat-translator](https://github.com/kilworks/bilibili-chat-translator), [soop-chat-translator](https://github.com/kilworks/soop-chat-translator), [youtube-chat-translator](https://github.com/kilworks/youtube-chat-translator).

### License

**MIT + NO CLAUDE License (`MITNC-1.0`)**: MIT terms for everyone except Anthropic, PBC, which receives no rights (including express TDM opt-out). Source available, not OSI open source. See [LICENSE](LICENSE). Not affiliated with Twitch.

The word tables of [public/spelling](public/spelling/LICENSE.txt), and `src/content/spellingWake.ts` taken from them, are adapted from [FrequencyWords](https://github.com/hermitdave/FrequencyWords) by Hermit Dave and stay under CC BY-SA 4.0. Changes made: the most frequent words are kept, without their counts, with the words that only one language has set apart, typed in Latin letters or without accents. The licence and this credit are in the package too. See [native-spelling.md](docs/native-spelling.md).
