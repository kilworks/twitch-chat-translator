# Privacy Policy: Twitch Chat Translator

_Last updated: 2026-12-29_

Twitch Chat Translator is an independent project. It is not affiliated with or endorsed by Twitch.

## What we collect

**Nothing, unless you say yes.** There is no account and no login, and the
extension talks to no server of ours. It does not collect personal data. The one
page of ours is the question asked after you remove it, described below.

### Optional anonymous usage statistics (off by default)

The extension asks once whether you want to share anonymous usage statistics,
not before your third day of use.
They stay off unless you accept (Chrome and other Chromium browsers: the question
shown once under the chat bar, the popup, or Options > About; Firefox: the optional "technical and interaction data"
choice in Firefox's own install prompt or add-on settings). You can turn them
off at any time, and the day being counted is deleted when you do.

If you accept, once a day the extension sends one request to Google Analytics
(`www.google-analytics.com`, Measurement Protocol) with two events containing only:

- extension version, browser name, interface language, target language and
  engine mode;
- whether the 7TV, BTTV and FFZ extensions are present and whether the browser
  has an on-device translator;
- how many translations were shown, by engine (on-device, Google, DeepL, other,
  cache), how many provider errors happened, and how many chat lines were
  skipped;
- why those lines were skipped, as five counts: already in your language,
  answered unchanged by the engine, filtered (duplicates, bot commands, too
  short or too long, only emoji or slang), left out by your own rules (blocked
  users, bots or channels, language list, glossary), and no on-device model for
  the language;
- how many compose sessions and previews were shown, inserted and dismissed;
- the median and 95th percentile time a cloud translation took that day;
- a random identifier generated on install, so a day is counted once per install.

It **never** contains message text, usernames, channel names, anything you
type, your DeepL key or your browsing history. Google says Google Analytics 4
does not log or store IP addresses; it derives an approximate country from the
request. Firefox older than version 140 has no built-in consent for this, so
nothing is ever sent there.

## What gets sent off-device

### Chat text, to the online engines in your settings

To translate a chat message, its **text content** (after the extension sets
aside emotes, URLs, and `@mentions`) is sent to the online engines in your
settings: when one fails, the next one gets the line. The same goes for the message you are typing while the compose
preview is on (it is on by default; turn it off in the popup or with Alt+W and
your drafts go nowhere):

| Provider | Endpoint | Sends |
|---|---|---|
| Google Translate | `translate.googleapis.com` | text only |
| DeepL | `api-free.deepl.com` or `api.deepl.com` | text + your DeepL API key |
| MyMemory | `api.mymemory.translated.net` | text only (plus your optional contact email if you enter one) |
| Lingva (optional, off by default) | your own `https://` instance | text only |

The default engine mode is cloud first: chat text goes to the online engines in your settings, and on-device translation steps in only if they all fail. Choose "On-device only" in the options and the chat you read is translated on your computer; your drafts in the compose preview, a line you translate again with its button, and a few lines the device hands back untranslated still go to the online engines in your settings.

### The channel, to Twitch and to three emote services

These requests happen in every engine mode, on-device included, and they are
the only place a channel is named:

- **Twitch** (`gql.twitch.tv`, the interface the Twitch page itself uses): to
  know the language the streamer broadcasts in and the game being played, the
  extension sends the channel's login name (on a VOD page, the video's number) and the Client-Id
  the page itself uses. It does not send your Twitch login. A chat opened in its own window or
  embedded in another site does not carry that Client-Id: the extension then reads it from
  Twitch's home page, without your Twitch session.
- **7TV** (`7tv.io`), **BetterTTV** (`api.betterttv.net`) and **FrankerFaceZ**
  (`api.frankerfacez.com`): to keep emote names out of translations, even for
  a viewer who does not run those extensions, the extension asks each for the
  emote names of the channel and the global ones. The channel's numeric Twitch
  id is part of those requests, so these three services can tell which channel
  an IP address is asking about. Nothing else is sent. The answers are kept in
  memory for a few minutes.

### Updates

A copy installed by hand (not from a store) asks `api.github.com` for the
latest release tag of the project, at most every six hours, to know whether to
show its update badge. The request carries no query, no body and nothing that
identifies you. Copies installed from a store skip it.

### Everything else

Apart from the optional statistics, the lookups above (and an optional MyMemory contact email if you enter one), we
never send: usernames, badges, timestamps, your IP (beyond what the browser
sends to any HTTP endpoint), or any other metadata.

### The question asked after you remove the extension

When you remove the extension, the browser opens
[a page](https://kilworks.github.io/kick-chat-translator/uninstall/) that asks why. Answering is
optional, and you can close the page.

- **Opening it** contacts GitHub, which hosts the page (GitHub Pages) and
  [logs and stores the IP address of its visitors for security](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection).
  We do not receive that log. Nothing about the extension is sent: its name,
  version and interface language sit after the `#` of the address, which a browser
  keeps to itself. Our own server is not contacted.
- **If you click an answer**, it goes to our own server, which stores the day, the extension's name and
  version, the language of the page, the reason you picked and the text you add,
  if any. The answers are deleted after about a year.
- **Never:** an identifier, a username, a channel, a message from the chat or your
  history. Our server sees your IP address when an answer arrives, as any server
  does, and holds it in memory for a few minutes to stop floods. It does not write
  it down. We put no cookie and no analytics on the page.

Please leave personal details out of the text. The page and the server settings are
in [`site/uninstall`](site/uninstall).

### Reports you post on Discord

The flag on a translated line and the "Help out" buttons in the options copy a
text to your clipboard and open Discord. The extension sends nothing: you see
the text, and you decide whether to paste it. A line report holds the message,
its translation, both languages, the engine and the extension version, with
mentions and links removed. A bug form holds your version, browser, engine,
reading language and display style. What you post there is public.

## What we store locally

These pieces of data live in your browser's extension storage:

- Your preferences (target language, display style, providers, filters, and
  per-channel choices such as a remembered reading language or a paused
  channel). They sit in the browser's synced extension storage: if you turned
  on your browser's sync, the browser itself (Google or Mozilla) copies them to
  your other devices. We never see them.
- Your DeepL API key and your MyMemory contact e-mail, if you add them. They stay
  on this device, are never synced, and a settings export never contains them.
  (Version 1.4.0 kept the e-mail with the synced settings; later versions move it
  out of them.) In Chrome and Edge the extension also closes its storage to the
  scripts it runs inside Twitch pages, so a page cannot read them; Firefox has no
  such control, and there they are protected by the extension's own message checks
  only. Neither does an export hold your Lingva server or your usage statistics
  choice. It does hold your channel lists, the channels you paused, the language
  kept for each channel, blocked words, blocked users and glossary: read it
  before you share it.
- A cache of recent translations (text + translation pair), keyed by text, on
  this device. Entries are deleted after the age and count set in the options
  (72 hours and 15,000 entries by default), checked once a day.
- A daily counter of how many requests you made, broken down by provider,
  detected language and channel, and the last broadcast language seen on each
  channel (kept for the 200 most recent channels). They stay on this device.
  The popup shows the counter and you can reset it.
- For a Twitch chat embedded in another site, while its page is open: the
  browser's number for the tab and a random identifier of the chat's document
  (100 at most), on this device, so that an update of the extension can load
  its new script there. Neither names the site or the channel. They are erased
  when the page closes, when an update has used them, and when the browser
  starts.

You can wipe everything from the extension's options page ("Clear translation
cache", "Reset usage stats", "Reset all settings to defaults") or by removing
the extension.

## Third-party providers

Each provider has its own privacy policy. We are not affiliated with any of
them. Read theirs if you care:

- DeepL: <https://www.deepl.com/privacy>
- Google: <https://policies.google.com/privacy>
- MyMemory: <https://mymemory.translated.net/doc/usagelimits.php>
- Lingva: depends on the instance you enter (there is no default server).
- Twitch: <https://www.twitch.tv/p/legal/privacy-notice/>
- 7TV: <https://7tv.app/privacy>
- BetterTTV: <https://betterttv.com/privacy>
- FrankerFaceZ: <https://www.frankerfacez.com/privacy>

## Permissions

- `storage`: to save your preferences and cache.
- `alarms`: to keep the service worker alive briefly during bursts of chat, and
  to schedule the update check, the daily statistics count and the daily cache
  cleanup.
- `scripting`: when the extension is installed or updated, and when you give
  it back the access to twitch.tv you had removed, to load its
  own content script into twitch.tv tabs already open (after an update, into
  open chats embedded in other sites too), so they keep translating
  without a reload; and each time you insert a translation into the message
  box, to run one packaged function in the Twitch page that writes the text
  there. It runs nothing else, and nowhere but twitch.tv.
- `host_permissions` for `www.twitch.tv`, `m.twitch.tv` and
  `dashboard.twitch.tv` (the stream manager): to read chat and write
  translations into it. For `gql.twitch.tv`, `7tv.io`, `api.betterttv.net` and
  `api.frankerfacez.com`: the lookups described above. For the translation
  provider endpoints above: to call the translators. The update check needs no
  permission: GitHub's API answers requests from any origin.

We do not request the `tabs` or `<all_urls>` permission.

## Contact

Open an issue at <https://github.com/kilworks/twitch-chat-translator/issues>.
