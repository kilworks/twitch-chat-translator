# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- A symbol glued behind "@john-doe" no longer leaves "-doe" in a translation report.
- "ma39oul" and "3éla" are read as Arabic again, "5mins" is not, "onegai neko_chan" is read as Japanese again, and "youtube.comｗｗｗ" is a link again.
- "yhtyy" is Finnish again, and the browser may still correct a leaning between two neighbouring languages.
- A list refused once is sent again when it is typed over, and a model another page is downloading can be joined from the bar.
- A line left behind by an update is no longer written over by the old copy, and lines refused on the channel just left are not asked again.
- A deleted line is kept beside comment nodes, a blocked viewer's row no longer receives another viewer's translation, and a recycled row is not armed with old words in hover mode.
- Writing: the preview leaves with its message box, a late failure no longer hides it, and emoji alone are not words.
- On-device engine: every language pair starts within the click, one probe a pair, and a model that cannot be made rests.
- A slow engine no longer holds back a healthy one, and a network failure of DeepL or MyMemory is said as one.
- Statistics, the cache and the update check survive a failed read, a clear during a read, and a refused check.
- Options and popup: on-device translation can be switched back on, a refused reset does not reload the page, a late answer no longer undoes a switch, and "Saved" stays its full time.
- Paused from the bar in manual start, the popup says "Paused" with "Resume".
- Language detection: favourites stay while filtering, arrows stay in the search box, decomposed accents, Han outside the first plane, one stray kana, "yayy" and casings of a line are read right.
- Chat slang is read beside composed emoji, in NFD, and in Vietnamese at the start of a line; no stray comma before a word left as typed.
- A channel named in figures is not the first one forgotten, "fil-PH" is Filipino, and stretched English words are not Russian.
- An emote list answered late by an earlier visit no longer replaces the one of this visit.
- A forgotten channel no longer comes back in the language of an earlier build.
- In a Chinese line, the word for "streamer" no longer sticks to the Latin letters or figures beside it ("主播nb").
- The end of a mentioned name with a hyphen or a symbol ("@john-doe") stayed in the public text of a translation report.
- Ordinals, times and game names with a figure ("3rd", "5min", "ps5", "ak47") no longer make a line Arabic.
- A missed space before an accented word ("salut.frère") is no longer taken for a link.
- A laugh set apart from its marks ("mdr !") is recognised, the Danish "hæ?" is no longer one, and "høho" is.
- A name with figures or an underscore no longer stops a Japanese line in Latin letters from being read.
- "D:" and "pog champ" are recognised as slang.
- "&constructor;" and "&#39abc;" in a translation are left as typed.
- A slow read of an older setting can no longer undo a newer one.
- Settings pages keep their language when another one does not load.
- A copy installed by hand no longer misses the update check that wakes the extension.
- A line no longer translated shows its own words again, instead of staying hidden.
- A chat opened in its own window asks Twitch again after an error page.
- A list of emote names that did not arrive is asked for again.
- Typing no longer scans the page for other chat extensions at each key.
- Embedded chats that are gone are forgotten at an update.
- A mentioned name opening with one or two Latin letters ("@dj하늘별"), or followed by a wide comma, is read whole.

## [1.7.0] - 2026-12-30

### Added

- English chat slang is understood, from "idgaf", "wdym", "tysm for the sub" and "g2g" to "bet", "stop yapping" and "he is crashing out". Words said in their ordinary sense stay as typed: "I bet 5 bucks", subtitles, the animal in "she milked a goat". Of 495 French, Spanish and German translations of chat lines not seen before, two blind judges found 339 fully right, against 75 before.
- So is chat slang in Japanese, Korean, Chinese, Vietnamese, Thai and Indonesian: 主播 (a streamer) came back as "anchor", 鯖 (a server) as "mackerel", and `thua r` (lost already) as "lose r". Of 242 translations read blind, 166 are now fully right, against 34 before.
- So are more slang and abbreviations in Spanish, Portuguese, German, Russian and Polish, and a few in Turkish: "wey" came back as "wow", "скок" (how much) as "jump", and the German "nd" lost the "not" of its sentence. Of 412 lines, 208 are now fully right, against 73 before.
- "Translate slang", in the popup and in Filters, turns all of this off: messages are then translated as typed. It is on at first, and takes effect at once.
- When you remove the extension, a page asks why, in 43 languages. One click answers, a text can be added, and you can close it. Opening it sends nothing about the extension.

### Changed

- The question about usage statistics waits for your third day of use. It came with the twentieth translated line, seconds after the install on a lively chat, as a card over the messages.
- The bar says "Chat in your language" when the first lines need no translation, and "Translation failed", with a grey dot, while no translation service answers. It read "Translating" in both cases.
- The interface in 42 languages was read line by line and about a thousand texts were corrected. Four of them said the opposite of the English in Hungarian, Vietnamese, Tamil and Bulgarian, among them "chat text is never encrypted".
- The switches of the popup and its "order in options" link are easier to press with a finger, at the same popup size.
- In Portuguese, Twitch is feminine, as on the site itself: "a Twitch", no longer "o Twitch".

### Fixed

- English slang is read by the words around it: "drop W to reset Q" names a key, "smurfing this game" is dominating it, "alr spoke about it" is already, "make ure" is make sure, "thats ure problem" is your problem. "mods let me chat", "smm panel", "the rnn model", "lol goated" and "heaven and hell mean nothing" no longer change meaning.
- Korean slang keeps its verb ending: 억까해 and 말넘심해 were rewritten into broken Korean.
- During a long outage, each failed try threw away one of the waiting lines, which was never asked again. Every line now keeps its place until a service answers, and one that goes on failing no longer holds up the others.
- A line no service can translate no longer passes for an outage, and no longer makes the other waiting lines wait 40 seconds.
- A draft whose command is glued to its sentence ("!tts:hola amigo", "!加油，大家") kept the first words, or all of it, out of the translation. The command now ends where its letters do.
- Options, Providers: DeepL could stay on "Paused" after its refused key or its plan was corrected, until the page was opened again.
- Options, About: a long word no longer runs out of its card in a narrow window.
- On a channel in your own language, one of its words that the service took for English was shown with a translation of it: "son" as "fils" to a French reader, "con" as "estafa" to a Spanish one. It now stays as typed, unless it does look like English.
- On such a channel, "ok", "bro", "stream", "clip", "hmm" and the chat's own abbreviations ("slt", "vlw", "nbr") alone on a line are no longer sent to the service, which gave them back unchanged or as something else.
- A long line refused while Google was down after a lost connection or an error of its own was never asked again. It is now, as after a throttle.
- Chat slang of your own language alone on a line no longer gets an invented meaning on a channel of another or unknown language: "slt" was shown to a French reader as "salope", "nd" to a Spanish one as "Dakota del Norte".
- "nossaa", "vixe", "ruckelt" and "bogoss" are translated for what they mean. Some readers got an insult.
- When the computer's clock was set back, translation could stop until the time had caught up, up to an hour for a clock one hour ahead.
- DeepL: a draft sent at the same moment as chat lines in its language keeps its polite tone.
- Writing in a language you read: a short word the engine took for a third language no longer brings a wrong preview. On a French channel, "tkt" typed by a French reader was read as Malay and offered as "indiquer". It is now left as typed. So is slang the engine took for English: "slt" (hi) came back as an insult.
- Popup: on a channel paused before "Translate a channel only after I switch it on" was chosen, "Resume" left the chat untranslated until a second press, on "Start". One press now does both, as on the bar.
- With the translation and the writing preview both off, the bar did not come back when Twitch redrew the chat, and with it went the button that turns the translation on again.
- The chat shown over a clip is translated again. Twitch moved these lines onto the video in mid-December, and none of them was read any more.
- On the chat replay of a video, the translation was drawn as one more column beside its line, which squeezed the message into a narrow strip. It now sits under the message, like on the live chat.
- On a busy chat, the newest translated lines could stay under the bottom of the chat until someone else wrote.
- In a popout or embedded chat, the language of a channel never opened before was not known, and the preview offered English on a Japanese channel. It is now read there too, and an embedded chat goes on being translated after an update of the extension.
- On a fast chat, lines were left without translation once the request budget was spent. In our simulated test, four minutes at ten lines a second, 145 to 178 lines were refused, and now none: about 465 lines are translated a minute, against 385.
- Lines left without translation while no service answered stayed that way for as long as the chat kept scrolling, and on a quiet chat until someone wrote. Each one still on screen is now asked again once a service answers, and one line tries every 40 seconds until then.
- One dropped connection to Google no longer leaves a line without its translation: the request is made once more before the next service is asked.
- MyMemory past its daily allowance is left alone for five minutes at a time, and a line too long for it no longer sets it aside for the lines that follow. A new contact email is tried at once.
- A line refused while the services rested, or because all channels together had reached the limit, no longer uses up the budget of its channel.
- Once a day, the clean-up of old translations held the new lines of the chat for up to 3 seconds, longer on a large store. They no longer wait for it.
- A line whose translation took a second or so could be asked twice on a scrolling chat, and was then counted as a cache hit in the statistics.
- Some translations, about one in fifteen in our test chats, ended with a blank line. The retry arrow and the report flag now appear just above the end of the translation when you point at the line.
- Traditional Chinese could be taken for your own language, and the line then left as already readable.
- A Chinese visitor on a Japanese channel is translated as Chinese: "加油" came back in English as "Added oil" and "恭喜" as "Kyouki", and a Japanese reader got no translation of them at all. Now "come on" and "Congratulations".
- Japanese and Korean chat: `ﾅｲｽ` handed back as `ナイス` is no longer shown as a translation, a name such as `yabai123` stays as typed inside a line of Japanese in Latin letters, and a Korean particle typed right after a link goes back to the sentence.
- Prices, ratings and censored words between brackets were taken for faces and left out: "that steak place ($$$)", "(★★★☆☆)", "he called me a (***)". The arms of faces such as "m(_ _)m" and "o(^_^)o" no longer leave a letter behind, and an English line with `(づ￣ ³￣)づ` is no longer taken for Japanese.
- A game typed in one word with its number was left out: "cyberpunk2077 is so good" was translated as "is so good". So were "counterstrike2", "residentevil4" and "playStation5".
- A word with a capital inside is no longer cut at an accented letter: "ÇokGüzel bir oyun" was sent as "Ç üzel bir oyun".
- A number with its unit, such as "x2", "1.5x", "200k" or "1080p", stays as typed. It got a translation that said the same ("1,5x") and the badge of a language nobody wrote.
- An Arabic, Persian or Hebrew translation that starts with a link reads right to left, its punctuation on the right side.
- Enter, or a click on the site's send button, while the translation was still being written into the box sent the line untranslated. Both now wait for the translation, three seconds at most. With 7TV or BetterTTV, a press right after Tab is ignored, and the next one sends the translation.
- A translation that took longer to reach the box was written there all the same, over whatever you had typed since. It is now dropped the moment you change the words, and after three seconds it is copied instead, with a notice.
- Pausing the translation right after Tab, or while a translation was being written into the box, did not stop it: your message was still replaced.
- One Ctrl+Z after a translation was inserted emptied the box, your draft gone with it.
- A slow insert was taken for a failed one, and the translation was copied over your clipboard before it landed.
- Behind a name nobody in the chat has, the Twitch list that says there is no match stayed open and the preview never came.
- A click that empties or fills the box, on a site button or in the emote picker, was not seen by the preview.
- A settings file is no longer refused whole for one value this version cannot read: that setting stays as it was. One saved before November 2026 no longer brings back the old default engine.
- A JSON file that is no settings file of ours was accepted, and put every setting back to its default. It is refused with a message; the files exported by every published version still come in.
- The options page stayed empty when the settings could not be read at first: it now asks again until they come.
- What was typed in the options just before the page closed (a list, a server address, a number) is kept, and letters typed fast in the DeepL key are no longer lost.
- Turning "Pause when the tab is hidden" off while a tab was in the background did nothing for that tab until it was shown again.
- Searching a language by its Korean name works from the first consonant. It found nothing until each syllable was whole.
- After a change of interface language, a screen reader still heard parts of the bar and of the preview in the old one, and two quick changes could leave the bar in the first.
- With translation off everywhere, the tooltip of the power button said paused channels stay paused, while the one being watched is turned back on: it now says the other ones do.
- After an update of the extension with the chat open, the bar could stay on screen with buttons that did nothing until the page was reloaded.
- On a full disk, the first start of the day stopped halfway, and old translations were no longer cleaned up.
- Korean text of the site itself was broken at its spaces only, a rule meant for our own text.
- Firefox: closing the options with a number half typed saved it. 190 on the way to 19000 in the cache size deleted most of the cache.
- Firefox: when you answered no to the browser's own question about usage statistics, the switch stayed on although nothing was shared.
- Firefox: every page, popup and chat opened left an error in the console.
- With "On-device only" chosen while lines waited to be hovered, hovering one still sent it to a cloud service.
- A line being counted at the moment you turned usage statistics off could be written to your computer again. Nothing was sent.
- When the computer's clock went back by a few minutes, a translation service that was resting for a second or two stayed out for as long.
- With 7TV, a translation could appear on a message a moderator had just deleted.

## [1.6.0] - 2026-12-28

### Added

- Chat spelling of five more languages is understood: some fifty words such as "vcs", "vdd" (Portuguese), "mtn", "jsuis" (French), "gwn", "idd" (Dutch), "knk", "geliyo" (Turkish) and "nush", "bn" (Romanian) are written in full before the translation. Only in a message surely in that language, and never in a name, a link or a command. The message on screen stays as typed.

### Changed

- Greek and Bulgarian typed in Latin letters, and Hungarian and Czech typed without accents, are translated much better: the service now gets the line as it is written ("den katalava tipota" as "δεν κατάλαβα τίποτα"). The message in the chat stays as typed, and so do names, links, emotes, commands and the name of the game. It happens only when two words of the line prove its language. In such a Greek line, the short "dn" and "mn" are written "δεν" and "μην", so that it keeps its "not".
- Such a line is also known for the language it is in: "nem értem ennek a kártyajátéknak a szabályait" was taken for French, and hidden from a French reader as already read.

### Fixed

- A browser set to Traditional Chinese with its script and region ("zh-Hant-TW") gets Traditional, not Simplified, and a language written another way in a settings file ("es-419", "pt-BR", "zh-CN") is kept instead of going back to automatic.
- The popup looked normal when the browser no longer gave the extension access to Twitch (removed in the Firefox add-on manager, or Chrome set to "on click"), and nothing was translated. It now says so, with a button that asks the browser for the access again. Once it is back, the Twitch tabs already open are translated again without a reload. With "on click", where the press on the icon opens one tab only, it says the access is temporary there. A Twitch chat embedded in another site's page still needs a reload, and the popup says so.
- An everyday Russian word on its own, such as "да", "топ", "ок" or "ясно", was taken for Bulgarian or Ukrainian: a reader who only allows Russian lost the line. It is no longer named from that word alone.
- A Japanese or Korean face such as "(*^^*)" no longer changes the language of the line it is in: "nice one ヽ(´▽`)ノ" is translated for a Japanese reader, and a face alone, a laugh with tears ("ㅋㅋㅠㅠ") or typed two ways ("wｗw") is not sent to be translated.
- The options page writes its dates and counts the way the interface language does: 11 December was "12/11" in every language, and "48,213" in a French page when the browser is in English.
- The popup no longer scrolls when a DeepL key is saved: it reached 624 px for a 600 px limit, and a "Not saved." message gets two lines.
- At 400% zoom the options page showed an engine's name as one letter, cut every language button to a letter or two, and scrolled sideways on the Activity and Advanced tabs.
- In Arabic, Hebrew and Persian, the lists in the options no longer show "!fish" as "fish!", and the report box, the notices and the questions under the bar are written right to left.
- Arrow Down from "Auto" in the bar's language list goes to the first language, not the third, and Arrow Up from any language of the first row reaches "Auto".
- A single word is no longer given a wrong language: words shared by neighbouring languages ("vamos", "mano") could be named after a third one, then hidden or sent under the wrong name. The service now names it, and nothing is asked when the word, the channel and you share one language.
- The list of the button under the message box closes when the bar's list opens, instead of staying open across it.
- A foreign word quoted in a sentence no longer names the whole line: "how do you say 사랑해 in korean please" is English, so a Korean reader sees it translated, and an English reader is not given it again. Invisible Korean fillers no longer make a French line Korean.
- A screen reader hears which interface language is chosen.
- An Arabic, Persian or Hebrew translation that starts with a Latin name ("Valorant …", "GG …") was drawn left to right, its punctuation on the wrong side. It now reads right to left when its words do.
- A message deleted or replaced while translation is off or paused no longer leaves its translation on screen, and a line that takes the place of another never keeps the old one. A deleted line kept on request keeps its words and its translation.
- Switching translation off no longer leaves "Translation failed" on a line that arrived at that very moment. It stays as typed, and is translated when translation is back on.
- The "Verbose console logs" box now decides whether debug messages are written to the console: they were written with it off as well.
- When the first read of the settings failed, the background worker ran on the factory settings until the next change, online engines included. It now reads them again.
- The counter on the bar is easier to read: it was under the 4.5 to 1 contrast text holds.
- A name typed with two "@" in a block list matches again, and "click again to confirm" no longer gives up early on a second use.
- One stored setting this version cannot read, written by a newer version on another synced device or damaged, no longer resets all the others. It stays in sync as it was until you change that setting, and a list loses only the entries that cannot be read.
- In Arabic, Hebrew and Persian, the sample chat line of the style preview showed the viewer name on the wrong side, with its sentence wrapped around it. It is now laid out left to right, as the chat is.
- More laughter is recognised and no longer sent to be translated: "sjsj", "dksjdksjd" (Turkish), "héhéhé", "mouahaha", "xptdr" (French), "muahaha", "bahahaha", "jojojo", and two kinds side by side such as "mdr xd". In Polish, "ale jaja" goes out whole instead of as "ale" ("but").
- More than 50 paused channels, as a newer version could store, all stay paused. At 50, pausing one more is refused with a message, where the oldest one used to be turned back on.
- A name in capitals beside Korean, Japanese, Chinese, Arabic or Thai words stays in capitals for the engine: "US 서버" is the US server again, and "IT 회사" an IT company.
- The bar's power button works while translation is off for every channel, and says that it turns it on for all of them. Channels you paused stay paused. In manual start it also turns on a channel you had paused before.
- The Chinese chat initials "yyds" and "yysy" were read as Finnish because of their double y: a Finnish reader did not get the line translated.
- Letters such as the Polish "ł" and the Turkish "ı" may be left unmarked like any accent: "wloski" and "fransizca" find their language in the lists, "lodz" blocks "łodz" (not the Turkish "ı", which makes another word), and a line handed back with only those marks added is no longer shown as a translation.
- When the browser refuses to save a change made on the bar, the bar shows what is really on, and no longer "Translating".
- The options page shows what another tab or device changed while it is open, and leaving a list you did not edit no longer writes its old content back.
- A list changed on another device is no longer overwritten when you come back to its field without typing, or after a save the browser refused.
- A switch in the options or the popup stays on what is really saved when the browser refuses the change several times in a row.
- A settings file that writes the language of a channel as "zh-CN", "pt-BR" or "es-419" keeps it on import, where it was dropped.
- When Google answers a whole group of lines with nothing while it still translates them one by one, as seen from Japanese to French, the lines are asked alone and Google is no longer set aside for every language.
- A MyMemory address typed with spaces around it, or a DeepL key that cannot be read, no longer stays in the browser's sync. The address is kept on this device, without the spaces.
- Two tabs that pause or resume their channels at the same moment both keep their change, and resuming from the popup no longer undoes a pause made in a tab.
- A Japanese, Korean or Chinese line that holds a name in Latin letters ending like a Portuguese word ("joaozinho") is read by its own script. It was sent as Portuguese and came back untranslated.
- More laughter is left alone instead of being sent to be translated: in Cyrillic ("пхахах", "вхахаха", "хе-хе", "ихихи", "гыгы", "лол"), in Arabic and Persian ("ههههاي", "هاهاي", "هخخخ") and in Chinese ("哈哈哈啊", "噗哈哈").
- Damaged counters no longer stop translations: what cannot be read counts from zero.
- Firefox 121 to 127 refused to install the add-on, while the store offered it to them. The minimum version announced is now Firefox 128, the first that installs it.
- The tooltip of a line left for being too short is written in the language of the chat, and no longer in English.
- A one-syllable word after an emoji is translated with its line in Korean, Japanese and Chinese: "진짜? 😂 네" lost its "yes".
- A line MyMemory reads as Traditional Chinese is badged as such, and no longer as Simplified Chinese.
- The lines of the channel you just left, still on screen, are no longer taken for those of a paused channel you open, when you change a setting or stop scrolling in the same half second. They were translated, as if said there, once you resumed it.
- A chat flooded with emoji costs less again: a message with no sign of an address is no longer searched for one.
- An address with an apostrophe or a quote in it ("https://example.com/a'b?token=abc") stays whole, and so does one without https when more of it follows wide punctuation ("x.com/a，b?token=abc"). Their end was sent to the translation service. A sentence around a site is still translated.
- In the writing preview, a name or an address right behind a laugh typed "www..." stays as typed ("www...@별빛"). It was sent to the translation service.
- Korean typed by its first consonants ("승급 ㅊㅋㅊㅋ", "다들 ㅎㅇ") is translated, where it came back as "lol" or "haha". "ㅈㅅ" is said as an apology only alone or behind a few set reasons: it is also short for suicide. About thirty Japanese and five Korean chat lines are too: "おつです", "それは草", "こんちゃ", "킹받네", also with a laugh glued behind.
- An address followed by wide punctuation and by another https glued behind a letter ("https://example.com/a，seehttps://example.com/b?token=abc") stays whole. Its end was sent to the translation service.
- In the writing preview, a Japanese laugh typed "www..." is no longer taken for an address: the sentence behind it is translated.
- A Chinese or Japanese sentence right behind an address that starts with https or www is translated: in "https://example.com/a，太好笑了", everything up to the next space was taken for the address. Wide punctuation such as "，" "。" "！" now ends it, unless the address already has a "?" or a "#", or a "/", "?", "&", "=" or "#" follows before the next space or the next https: then it stays whole, and nothing of it is sent. A title in a pair of wide brackets, such as "C（言語）", stays in the address too.
- In the writing preview, an address that starts with www is kept up to the next space, as one with https is. The one exception: words in Chinese, Japanese, Korean or another script written without spaces, glued behind a bare name in Latin letters ("www.example.comで見て"), are translated. With a path, a query, a fragment or a sign-in, nothing of it is sent.
- A link typed without https stays whole and in its place in the writing preview. "rejoins discord.gg/abcXYZ pour jouer avec nous" lost "abcXYZ", which came back at the end of the sentence. A message that is only such a link gets no preview, as with https.
- Our Japanese and Korean text says its language to the browser: Japanese keeps the Japanese shape of its characters and a screen reader its voice, and a Korean word is no longer cut in the middle at the end of a line.
- The writing preview keeps every @name and link when MyMemory answers in place of Google. "@some_user no vas a ganar hoy" came back as "⟧ you won't win today ⟦0", or without the name, and a link was glued to the next word. A name whose place is lost now goes in front, a link at the end.
- "amig@s" is a word for the writing preview too, no longer an "@s" to keep apart. "merci@Rose" still keeps the name.
- The writing preview translates a message of one Chinese or Korean character that is a word, such as "好", "对" or "네", as the chat already does. Laughter in one character ("草", "哈") is still left alone.
- Korean typed in Latin letters is translated when it is a line of its own: "annyeonghaseyo", "gamsahamnida", "daebak". Google handed it back as typed, or read "hwaiting" as "waiting".
- The question mark, comma or full stop that ends an Arabic, Urdu or Hindi sentence is no longer taken for the end of a link, in the chat and in the writing preview alike. "discord.gg/abc؟" opened a wrong address.
- FACEIT stays FACEIT in the writing preview, as in the chat. "i hate faceit so much" was sent as it was, and Portuguese made "encarar" of the name.
- A Japanese word typed in Latin letters on a line of its own ("yabai", "omedetou", "daijoubu") is translated: "yabai" came back as "thank you" and the others as typed.
- A click on the writing preview with the right or middle button no longer replaces the message you typed. Only the left button inserts the translation.
- A shouted "no" at the start of a sentence no longer turns it into its opposite. "nooo se me ha cortado el wifi" (my wifi went down) could be asked a second time as "no se me ha cortado el wifi" (it did not). The same goes for "nãooo", "nieee", "nuuu", "neiiin", "nooon" and the others. When nothing else in the line is stretched, a line the service hands back now stays untranslated.

## [1.5.1] - 2026-12-25

### Fixed

- A small word that is also the name of an emote of the channel now stays at the start and at the end of a line too: "sleep well" and "i need sleep" were sent without their "sleep". Alone, repeated, or after a sentence already complete ("he lost again sleep"), it is still removed as the emote. In doubt the word stays, so an emote may now and then be translated as text.
- Many more ordinary words are translated when someone of the chat has them for a name: with a "HoneyComb", a "MatchMaking" or a "GateKeeping" in the chat, "honeycomb", "matchmaking" and "gatekeeping" stayed in English. "bluemoon" for "BlueMoon" is still kept as a name.
- A name that ends with one digit, typed with its capital ("Shadow7"), stays as typed in the translation, as "Bob_99" does. "1v1" is always translated as a word.
- The name of the game is kept beside such a name: in "i think Kevin7 plays Rust better", "Rust" was translated.

## [1.5.0] - 2026-12-25

### Added

- Report a wrong translation from the chat: point at a translated line and press the flag. You see the exact text, say what is wrong and what it should say, then the extension copies it and opens the right Discord channel. It sends nothing itself, and mentions and links are taken out.
- Options, About: "Report a bug" copies a form with your version, browser and engine and opens Discord. "Correct the interface text" does the same for a badly translated button.
- After 200 translated lines on a page, the chat invites you once to report wrong translations. It never asks again.
- These texts are translated in all 43 languages.
- Options, Display: "Keep messages deleted by a moderator", off by default. On, a line deleted by a moderator, a timeout or a ban stays readable in the same line, marked "Deleted", with its words and its translation. A cleared chat keeps nothing. Turning it off removes every kept line.
- Options, Filters: "Languages I already read". Messages in the languages you tick stay as they are, everything else is translated.
- Options, Filters: "Hide messages from blocked users", off by default. On, their messages leave the chat, those already on screen and the deleted ones kept there included. Turning it off brings them back.

### Changed

- Options, Advanced: exported settings now hold your paused channels and the language kept for each channel, as in Kick Chat Translator. A line beside the button says that channel names are in the file. Importing a file without them keeps yours.
- Options, Filters: a comma in the blocked words separates two of them. "fish, spam" on one line hid nothing, it now hides both. A list saved before is read that way too, and the comma of a number ("10,000") is left alone.
- Options, Filters: the name of an emote in the blocked words hides the messages that use it. "KEKW" only hid messages where the name was typed as text, not those showing the picture.
- Options, Filters: a blocked word is also found when it is disguised. "fish" hides "fiiish", "f1sh" and "f!sh", "casino" hides "c@sino" and "casino777", and a star at the end takes everything that starts the same ("viewbot*"). Short words and real words around them are left alone.
- With languages picked in the allowlist, a line whose language the extension cannot tell is now translated instead of dropped. If the service finds it is in a language you did not pick, the line is left as it is.

### Fixed

- The order of the online engines can be changed in on-device only mode too: what you type and the lines you translate again still use it.
- The store pages no longer say that DeepL gets the last chat lines and the names of who wrote them: it gets the text of each message, like the other engines.
- The name of someone who already wrote in the chat, typed without its "@", and the game being played stay as typed in the translation. A game stays in small letters too: "path of exile is better than diablo" no longer talks about "le chemin de l'exil". A name or a title that is also an ordinary word or sentence ("Lucky", "among us", "football manager") is still translated.
- An @name inside a sentence stays in its place in the translation. "merci à @a et @b pour le raid" came back as "@a @b thanks to and for the raid". The translation service still never sees the name, and names that open a message stay in front.
- A link no longer comes back glued to the next link or word of the translation, "@name.tv" stays whole, and an emote name held at its end ("kekwWWW") is again left out of the sentence.
- Options, Filters: a blocked word is also found when its capitals are other letters ("scheiße" hides "SCHEISSE", the Turkish "sıkıcı" hides "SIKICI") and when it is written in bold or wide letters ("𝗖𝗮𝘀𝗶𝗻𝗼").
- The invisible character some chat add-ons put at the end of a message no longer sends "KEKW" or laughter to be translated, nor gets the same message translated twice.
- The writing preview comes back when you type again a text you had just erased.
- Lines that a word taken off the blocked list gives back are translated too.
- With translation off, resting the pointer on a line asks nothing, and the retry button no longer replaces a good translation with an error.
- The language button in the message box comes and goes with its setting, without reloading the page.
- A word shouted at its end is no longer taken for an emote, in the chat and in the writing preview: "noOOOO way he missed" lost its "noOOOO", and "letsGOOOO" was not translated at all.
- Options, Filters: every filter now applies to the messages already on screen, not only to the next ones: languages, channels, users, bots, minimum length and glossary. Taken off, it gives the translations back.
- Chat slang in French, Spanish, Portuguese, German, Italian, Turkish, Polish, Russian, Indonesian, Japanese, Korean and Arabic is translated by what it means, for about 110 expressions: "oh la vache" came back as "oh the cow", "que onda" as "what a wave", "ないす" as "Noisu". The message on screen does not change.
- The writing preview keeps the emoji, the "!" and the capitals you add. After a pause, "hola" then "hola 😂" still offered the translation of "hola", and Tab took the emoji out of your message.
- Names such as "macOS", "youTube" or "gtaRP" are no longer taken for emotes and dropped from the sentence, in the chat and in the writing preview. A sentence written all in capitals keeps its words too, such as "MICROWAVE" or the Turkish "ERKEK".
- Messages kept after a moderator deletes them: a word you block afterwards hides them too, their translation is no longer lost when the service mistakes the line for English, and changing the reading or the interface language no longer leaves the old translation or the old "Deleted" label on them (the message stays, without a translation). A line deleted while the tab was hidden is hidden too when you blocked one of its words meanwhile.
- Turning on "Keep messages deleted by a moderator" also covers the lines already on screen: one deleted afterwards is kept, instead of only those that arrived later.
- Arriving on a paused or not yet started channel takes our translations of the previous one off the lines still on screen, so they can never sit under the new channel's messages.
- Reading in Portuguese (Portugal) gives the Portuguese of Portugal with Google: "autocarro" and "casa de banho", no longer the Brazilian "ônibus" and "banheiro". Messages already translated change within three days. On a Portuguese channel, "Channel language" still writes in Brazilian, and now says so: pick Portuguese (Portugal) to write in it.
- The last lines a paused channel received are no longer translated as if they came from the next channel you open.
- English chat slang is translated by what it means: "he is cooked", "no cap", "he got clapped" or "this game is mid" came back as cooked food, a bottle cap, applause and a half. Expressions that can also be meant literally are left as they are.
- A line, or the preview of what you write, whose translation was still on its way when you changed the language no longer comes back in the old one.
- The writing preview leaves links and @names alone when they contain the name of an emote. A link came back broken and a name came back as a bare "@".
- The writing preview leaves chat commands alone: "/w name message", "/ban name" or "!command text" was translated whole, name and command included, and Tab put that in the message box. Behind "/me", or a "!command" followed by three words or more, only the sentence is translated and the command stays as you typed it. A title or a name behind "!sr", "!songrequest", "!play", "!so" or "!shoutout" is never translated, in the chat either, however long it is.
- A "!command" followed by a sentence in Japanese, Chinese or Thai is translated, in the chat and in the writing preview: these languages put no space between words, so the whole sentence counted as one word.
- Resuming a channel, or starting it by hand, also translates the lines already on the screen.
- The waiting mark "…" no longer stays on a line that was replaced by another, and a late failure no longer writes on the wrong message.
- When someone writes a message, then another, then the first one again, the first line keeps its translation after you change the reading language or the display, or scroll back up to it. It was taken for a repeat of the later one and stayed untranslated.
- A question is no longer given the translation remembered for the same words without the question mark.
- A link, even written without https ("example.com/page"), comes out of the translation exactly as it was typed, in its place in the sentence, and your glossary leaves it alone. Words with a dot that only look like a link are kept as words.
- The writing preview follows a text pasted or cut with the mouse menu. It waited for the next key: nothing showed after a paste, and the old translation stayed up after a cut.
- While the writing preview refreshes after you typed more, Tab no longer moves you out of the message box, and Escape closes the preview for good.
- Your glossary writes "$" signs exactly as you typed them.
- One blank answer from Google among others, or a slow group of messages, no longer makes the extension give up on that service. DeepL is tried again as soon as you correct its key.
- When Chrome's on-device translation stops or stalls, the next line starts it again. Every line of that language used to fail until the page was reloaded.
- Two settings changed at the same moment are both kept. A display slider is saved when you let it go.
- The numbers in the options follow what you do: engine states, the DeepL allowance of the current key, cleared cache and statistics, and a new day at midnight. The languages of the Activity tab have their names in your language.
- A report of a wrong translation takes out links without "https" and the whole name of a person you mention.
- A message written again after a moderator deleted its first copy is translated. It was taken for a repeat.
- The newest message stays in view when its translation arrives. On a slow chat the translated line slid under the edge of the chat and stayed there until someone else wrote. That includes a translation that lands while the tab is hidden, or just after a pinned message closes.
- A translation you double-click to copy no longer stays pale.
- In a translation into Arabic, Hebrew or Persian, the @name a reply starts with keeps its place at the start of the sentence, on the right, and the punctuation goes to the correct end. The name used to turn the whole sentence left to right. The same goes for the writing preview and for deleted messages you keep.
- Options say what three settings really do. "On-device only" covers the chat you read: what you type, a line you translate again, and a few lines your device hands back untranslated still go online. Saving DeepL depends on the language you translate into, not on the one of the chat. Lines clearly in your language are skipped even with "Skip messages already in target language" off.
- The invitation to report goes away with the bar.
- The counter of the bar no longer falls back to zero when the site redraws the chat.
- A message made only of emoji is never sent to be translated. Those built from several signs (a heart on fire, a flag with a symbol, a keycap digit) were taken for words: under emoji spam they used up requests meant for real sentences.
- Emoji spam and fast chats cost the page less: the language of a line is looked up once instead of three times, and a translation that comes back for a line that changed finds its place faster.
- A chat opened from the dashboard or from Mod View in its own window knows its channel.
- When Twitch does not answer as you open a channel, its language and its emote names are asked for again every five minutes. They were missing for the whole visit: "Channel language" wrote in English and emote names could be translated as words.
- Writing Japanese or Chinese with an input method: Tab, Escape and Ctrl+Enter stay with it while it is composing a word, instead of inserting or closing the preview. Korean and Vietnamese, which have no list to pick from, keep these keys for the preview. In the language lists, the Enter that confirms a word no longer picks a language.
- The README, its 42 translations and the user guide no longer promise a free DeepL key with 1,000,000 characters a month. DeepL's free plan gives 1,000,000 characters once, in total, and they do not come back.
- With the "replace" style, the browser no longer checks the whole page for a line to hide each time the chat moves: on a test chat at 20 lines a second, this work took 79 ms instead of 352 over 8 seconds.
- Options, Filters: picking one variant of a language in the allowlist takes the others too. "Portuguese (Brazil)" alone let no Portuguese message through.
- Options, Filters: an address pasted in a list of names, such as "twitch.tv/name", counts as the name. It matched nothing, and in the channel allowlist it stopped every translation.
- A small word that is also the name of an emote of the channel stays when it stands inside a sentence: "I had to work the next morning" was sent without its "work". At either end of a line it is still taken for the emote, except after a word such as "of" or "at".
- A word that is also the name of an emote of the channel stays in a sentence written in capitals: "NO WAIT THIS IS NOT FAIR" no longer loses its "NO".
- Writing in Japanese, Korean, Chinese, Hindi and the other languages with their own script: a short line such as "petit stream" is no longer spelled out by sound when you read in French, Spanish, Portuguese or Italian. Common stream phrases ("bon stream", "bonne année", "dommage", "que crack") are translated by what they mean.
- A laugh no longer decides the language of a line: "abi ne bu kkkkk" was taken for Portuguese and "no puedo mas wkwk" for Indonesian. The words are read without it.
- Japanese typed in Latin letters, such as "nani kore yabai", is translated with Google. It came back as it was, or was read as Italian or Slovenian.
- "donated 555" keeps its amount in the translation: 555 and 2333 are laughter beside Thai or Chinese only.

## [1.4.2] - 2026-12-22

### Fixed

- With "Translate a channel only after I switch it on in the bar", the popup said "Paused on this channel" about a channel you had simply not started. It now says "Not started on this channel", with a Start button, in all 43 languages.
- A single very busy chat no longer uses up the request budget shared by all the channels you have open, and a message repeated while its translation is still on the way no longer counts against its channel's budget.
- When Google's answer for a group of messages cannot be read and it starts refusing them one by one, the extension leaves it alone for a moment instead of asking again at once. The other services take over meanwhile.

### Changed

- The "…" that marks a line waiting for its translation appears after one second instead of a quarter of a second, so it no longer flashes on lines that are translated right away. In "translate on hover" mode it still comes at once, since you asked for that line.

## [1.4.1] - 2026-12-17

### Fixed

- The translation preview of a draft stays above the message box when a menu or window is open elsewhere on the page. It jumped to the top of the chat.
- **The MyMemory contact email stays on this device**, as its field says. 1.4.0 saved it with the synced settings, so it travelled to every browser signed into the same account. It is now kept beside the DeepL key, and an email already synced is moved over once.
- **Two emotes typed in a row keep the space between them** when the composer inserts a translation. They came out glued together, which is no emote at all.
- **The composer's translation comes back after a change of channel.** Leaving a page while a check for the message box was pending blocked every later check in that tab.
- **The anonymous statistics of a finished day are sent when the browser was idle at midnight.** The hourly alarm woke the worker and looked at your choice before it was read from storage, took it for a no and threw the day away.
- The language just chosen on a channel named with digits only is no longer forgotten at once when the memory is full, and one named like a built-in property no longer gets a broken reading language.
- The arrow of the lists in the options no longer sits on the text in right-to-left languages.
- Twitch pages no longer receive the address of your own Lingva server, which can hold a token.
- **A channel whose language is "Other" or sign language** no longer makes the composer translate into a language that does not exist: the last real language seen on the channel serves.
- **7TV, BTTV and FFZ emotes are kept when their service refuses or breaks down.** A 429 or a server error was remembered as "this channel has no emotes" for minutes, and their names were translated as words. The last known names stay in use and the service is asked again after a minute; one that never answers is given up after 20 seconds.
- The popup no longer shows an error when only the update check or the DeepL quota fails to answer.
- A settings export no longer carries your choice about the anonymous statistics.

## [1.4.0] - 2026-12-12

### Changed

- **Language detection runs in the background worker with a small on-device classifier.** `st3all-lin`, a linear model of quantized weights (`public/lid/st3all-lin.bin`, 3.01 MB, checked against its FNV-1a checksum before use), replaces `franc-min` in the page. It is loaded once, lazily, by the service worker; the page asks it only for lines the fast rules did not settle, and remembers each answer. `content.js` is 40 % smaller, and the measured detection cost per line went down by 43 to 58 % on Brave, Chrome and Firefox. Mongolian Cyrillic, lines written only in Han characters and lines of fewer than two letters keep their own rules. No text leaves the browser for this step.
- **MyMemory contact email.** The Providers tab has an optional contact email field for MyMemory, which raises its free limit from 5,000 to 50,000 words a day. It is sent only to MyMemory, is never exported with the settings, and Twitch pages cannot read it.
- **The public Lingva server `lingva.lunar.icu` is gone**, with its host permission. It no longer answered. Installs that still had the old default chain (Google, MyMemory, Lingva) without a server of their own move once to Google then MyMemory; a Lingva server you entered yourself is kept.
- **The unused DeepL budget setting (`deeplBudgetPct`) is removed.**

### Fixed

- Fixes shared with Kick Chat Translator: the language menu of the floating bar shows the right auto label, follows favourites changed elsewhere and no longer leaks its Escape listener; Norwegian and English use DeepL's premium list; the engine card lists the right common source languages; a channel-forced retry no longer overwrites the shared cache; a change of page during start-up no longer races; the statistics no longer collide with built-in object names; the translation memo and cache stay within their bounds.
- **A line typed twice with different capitals asks the classifier once.** Its answer is kept under the lower-case text, the way the model reads it.

## [1.3.0] - 2026-12-03

### Fixed

- **Lines typed all in capitals are translated as sentences.** Google reads capitals as titles and acronyms: "ALL U, WE BALL" came back as "TOUS VOUS", "TIKTOK LIVE" as "COchez EN DIRECT". A line of two words or more in capitals now goes to the engine in lower case, the way it would be said. Judged blind on 170 real chat lines in six languages, the lowered translation was better 104 times and worse 32. One word alone stays as typed.
- **A busy chat is no longer cut short by its own channel budget.** The per-channel budget counts requests, as its label says, but it was charged for every line, while lines leave in groups: on a fast chat 173 of 818 lines were refused (measured on Kick Chat Translator, which shares this code). A line that joins a group already on its way is now free. The overall ceiling still counts every line.
- **The anonymous statistics no longer send the same day several times.** When a busy chat woke the background worker on a new day, every line in flight read the finished day from storage on its own and sent it: eight lines, eight copies of the same day. The day is now read once and sent once.
- **The skipped-lines count no longer includes translated lines.** Every line about to be translated cleared the reason left on its row and was counted as skipped, and so was every line of a paused or hidden tab. Only a line left alone counts now.
- **Commands for a chat bot are no longer translated.** `!lurk`, `!uptime` or `!gamble all` went to the translation service and came back as noise. A command carrying a sentence (`!tts` and three words or more) is still translated, as in Kick Chat Translator.
- **"100" and "1000" no longer share a translation.** Numbers were shortened like stretched letters when a translation was looked up, so one could be shown for the other.
- **A few words in the channel's language are no longer translated as if they were another one.** Google took "ja" on a German channel for Estonian, "banida" on a Brazilian one for Hausa, and translated accordingly. Such a line is now asked again in the channel's language, or left alone when that is the language you read. On 2,900 real lines the detector could not name, from channels in the reader's own language, 598 used to get a translation and 310 do now.
- **A translation that says the same thing is not shown.** "mérité" under "merité", "DOPA-DOWN" under "DOPA DOWN", a stretched word with one letter more, or an empty answer.
- **No more "AU" badge.** A line whose language the service did not name carried the first two letters of "auto", which read as Australia. It has no badge now.
- **One refused line no longer costs the others.** When Google left a line of a group blank and then refused it alone, up to forty finished translations were thrown away and Google was put on hold. That line now goes to the next service by itself, and the chat stays with the service that was answering instead of following it there for a minute.
- **The original text comes back when Twitch or 7TV redraws a line** and drops its translation. In the replace layout the line could stay empty.
- **Twitch pages with no chat are left alone.** Home, browse and search no longer get the stylesheet or a search for the chat bar, and a hidden, paused tab stops reading the chat until you come back.
- **No error when MyMemory gets a line already in your language.** When Google is unavailable and MyMemory takes over, it answers such a line with "please select two distinct languages". That answer was taken for a failure: the line showed an error, MyMemory was put on hold, and the lines behind it fell through to errors too (137 of 399 lines on a French chat). It now means the line is already in your language, and the line is left alone.
- **Arrow keys in the language grid follow the grid you see.** Down from a lone favourite jumped to the third language of the full list, because the keys moved by index while the auto entry spans the whole width and the favourites end their own row. Up and Down now go to the row drawn below or above and keep the column you last picked with Left and Right.

### Changed

- **The anonymous statistics question shows once under the chat bar** after twenty translated lines, on Chrome and other Chromium browsers. It was asked only in the popup, which most readers never open. Same two answers of the same weight, same text; Firefox keeps asking in its own install prompt, so it never shows there.
- **The statistics say why a line was skipped.** A second daily event carries five counts: already in your language, answered unchanged by the engine, filtered (duplicates, commands, length, emoji or slang), left out by your own rules, and no on-device model. `PRIVACY.md` lists them.
- **Language detection and slang are now the same as in Kick Chat Translator.** On 46,935 labelled Twitch lines, confident wrong answers went from 375 to 313. Bare links, FACEIT placeholders and repeated phrases are taken out before a line is sent, and a line the on-device model hands back unchanged goes to the cloud.
- **Toolchain moved to Node 26, Tailwind 4, Preact 11 and TypeScript 7.** CI and the release build run Node 26, the active LTS, instead of Node 20, which is out of support. The popup and the options page draw what they drew: 12 of 14 full-page captures (every tab and the popup, dark and light) are identical to the pixel, and the other two differ by one pixel on the edge of a flag. Chrome 111 (March 2023) or later is now required, because Tailwind 4 colours use `color-mix()` and `lab()`, which older Chrome drops; Firefox stays at 121. TypeScript 7 checks the code, six times faster; ESLint keeps the TypeScript 6 API through Microsoft's `@typescript/typescript6` package until typescript-eslint supports 7.

## [1.2.0] - 2026-11-26

The audit fixes of 24 November, shared with Kick Chat Translator where the code is.

### Changed

- **Start on demand.** Port of the Kick extension option "Translate a channel only after I switch it on in the bar": every channel stays untranslated until the reader switches it on from the floating bar. The choice is kept for that tab, never written to the settings or sent. Off by default; the allowlist and the pause button work as before. While a channel waits, the bar reads "Translation paused" and the popup shows the pause card with Resume, which starts the channel in that tab.
- **Han-only lines are translated from the language of the channel instead of the service's guess.** Port of the Kick extension change: on a line written only with Han characters that no rule names, the channel's language (Japanese or Chinese, from the private in-memory count) is sent as the source. Checked on the real service: the translation changes in 75 percent of the Japanese lines the service reads as something else and in 54.5 percent of the Chinese lines it reads as Japanese, to the right reading. The channel's language is right for 93 to 100 percent of the lines checked by hand, against 17 and 87 percent for the service.
- **A Han-only line is no longer hidden because the translation service mixes Japanese and Chinese up, and a Han-only Chinese line is no longer skipped in a Japanese channel.** Port of the Kick extension change: a private in-memory count of the open channel's sure answers gives a Japanese or Chinese prior, and on a Han-only line no character rule names the service verdict skips only when it agrees with it. Replayed on 83 collected channels: the prior is present for 99.7 and 95.6 percent of those lines and right for 100 percent; Han-only Chinese lines hidden for a Japanese reader 0.8 to 0 percent, Han-only Japanese lines hidden for a Chinese reader 18.6 to 0 percent. `content.js` gzip +351 bytes. Nothing is stored or sent.
- **Traditional and Simplified Chinese are told apart far more often, fewer Japanese lines read as Chinese, and Japanese-only characters name Japanese lines.** Port of the Kick extension changes. The two lists of 45 characters become lists of 506 and 592 chosen from lines of known origin, and 151 characters only Japanese writes name a Han-only line `ja` when the lists say nothing. On the held-out split of the shared study: Taiwanese lines named Traditional 59.3 to 77.8 percent, mainland lines named Simplified 37.8 to 82.4, Han-only Japanese lines read as Chinese 1.13 to 0.73. Price: written Cantonese without a marker is named Traditional more often (25.1 to 36.6 percent).
- **Cloud first is the default engine mode**, as in Kick Chat Translator: blind
  judges scored the on-device engine worse than Google on every language it
  served. Readers who were on "On-device first", by default or by choice, are
  moved once to cloud first, so their messages now go to an online translation
  service first. They can switch back in the options and the choice then holds.
  "On-device only" is unchanged.
- **A settings file no longer changes what is yours.** Importing one cannot
  switch on the usage statistics, set the MyMemory e-mail, replace the DeepL key
  or the watched channels, and an export leaves out the e-mail, the Lingva
  server and the watched channels.
- **Only the pause button pauses the bar.** A click on its padding no longer
  does, and the pause, options and play buttons have names a screen reader reads.
- The popup says in its footer when the extension does not answer, when a save
  is refused, and that a non-Twitch tab is not translated.
- **A mostly Cantonese chat is recognised.** Port of the Kick extension change. The extension also keeps, in memory only, the share of the open channel's Chinese lines it names Cantonese. Above a quarter (after 30 Chinese answers), a Han-only line named Traditional is no longer skipped for a Chinese reader and is sent with Cantonese as its source. On labelled lines of known origin: Cantonese and Hong Kong chats are recognised every time, Taiwanese, mainland and Japanese chats never, and the lines skipped for a Traditional reader in a Cantonese chat go from 36.7 to 0.1 percent. In a chat that is half Taiwanese and half Cantonese the Taiwanese half is translated too (more requests, no line lost). Not yet seen on a real Cantonese stream.
- **The About tab explains the research.** A new card says why the language of a short line is the hard part of a chat translator and what was measured, with links to the public repositories (`docs/han-detection.md`, `kct-detection-langue`, `twitch-chat-translator-request`, `kick-translator-research`). Bulleted lists in the About tab keep to the line length of the paragraphs. Machine-drafted translations reviewed language by language in the 42 interface languages.
- **Dependencies updated**: vite 8.4.0, vitest 5, preact 10.29.8 and the other in-range updates.

### Fixed

- **Storage is closed to the scripts that run in Twitch pages** (Chrome and
  Edge): the DeepL key and the settings can no longer be read or written from
  there. The channel language and the compose hint are kept by the worker.
- **A session the translation services have banned stops hammering them.** The
  "every provider is cooling down" check never fired, and the provider that
  answered last stayed first for ever.
- The chat line says "Translation failed", not a machine code, and the reasons
  a line was left alone follow the interface language.
- Toasts show under reduced motion, and are announced with the bar's state, the
  saved confirmation and the compose preview.
- The emote providers only receive a numeric room id.
- Settings, the DeepL usage and the update check load together in the popup and
  the options page, and number fields save when you leave them.
- Lighter on fast chats: cache answers are written in one transaction per
  batch, the hide-original rules are scoped, the class-change observer watches
  only the nodes that carry the deleted mark, a line is read without climbing
  the whole page, and the worker writes its counters less often.

## [1.1.2] - 2026-11-23

The audit fixes of Kick Chat Translator 3.6.3, which shares this code.

### Fixed

- **Tab no longer inserts a stale translation.** The preview stays on screen for
  the 320 ms after a keystroke; Tab, Ctrl+Enter or the insert button pressed in
  that window replaced what had been typed since with the translation of the
  older text. The current text is now translated first and nothing is inserted.
- **Removing DeepL from the engine order sticks.** The worker put DeepL back
  first whenever a key was set.
- **Blocked keywords match whole words.** Blocking "rat" hid "congrats" and
  "pirate ship". Scripts written without spaces (Chinese, Japanese, Thai, Lao,
  Khmer, Burmese) keep the substring match at their edges.
- **The options page says when a save is refused.** Past about 540 blocked words
  the settings no longer fit in browser sync, and every later change failed
  without a word.
- **Repeated lines get the glossary once**, not "bro (brother) (brother)".
- **The remembered channel language stays in its tab.** Opening a second channel
  with a remembered language switched every other open tab to it.
- **The translation cache cleans itself.** Its database only ever grew; it is
  now pruned once a day to the lifetime and size set in Advanced.
- **No event is handled before the settings are read.** A message, shortcut or
  alarm that woke the background worker could act on the defaults.
- init ran twice on every install and update.

### Changed

- **The popup and the options page load one interface language instead of 43.**
  The popup opens with 162,850 bytes of JavaScript instead of 1,010,695 (84 %
  less).

### Security

- **The DeepL key stays on the device.** It was written into browser sync with
  the other settings, and into every settings export. Exports carry no key,
  importing a file keeps your key unless the file brings one, and a key left in
  sync by an earlier version moves to local storage on update. If you shared a
  settings file, change your DeepL key.
- **Twitch pages get only what the chat bar uses.** Each twitch.tv tab received
  the DeepL key with every settings answer and could reset the settings, clear
  the cache or change the engine order and the Lingva server. A page may now
  send ten message types, gets settings without the key, and may write six
  settings.
- **Chat text is no longer sent to lingva.ml**, which took about half of all
  Lingva requests.
- **A custom Lingva server is used over https only**, and a settings file can no
  longer change it.
- **The api.github.com host permission is gone.** The update check of copies
  installed by hand works without it.
- **Releases**: built with a read-only token, every workflow action pinned to a
  commit, and the zips carry signed build provenance. A security policy,
  Dependabot and OpenSSF Scorecard were added, and npm audit reports 0 (zod
  4.6.7).

### Removed

- The unused WebSocket warm path and the connectionMode setting.

## [1.1.1]

The fast-chat fixes of Kick Chat Translator 3.6.2, which shares this translation
code. The figures were measured there, on a synthetic chat at 20 to 25 messages
a second, against its previous version.

### Changed

- **"…" only shows on a line still waiting after a quarter of a second.** On a
  chat over its translation budget most lines got it and lost it at once, two
  layouts a line for nothing. Measured at 25 messages a second: about 145
  placeholders a minute instead of 780, and the work the extension adds to the
  page drops by 30 % (tasks) and 60 % (layouts).

### Fixed

- **A translation service that never answers no longer holds its lines.** After
  8 seconds (12 for a batch) the next service is asked; the page itself stops
  waiting after 20 seconds and offers the line's retry.
- **Long sessions on fast chats**: the chat bar no longer leaves a language panel
  and a click listener behind each time it is put back, a chat line translated
  again no longer collects hover listeners, the rate-limit hourglass keeps one
  timer instead of one per refused line, and the chat watcher no longer doubles
  its search for the chat list on a channel switch.

## [1.1.0]

### Added

- **The chat bar shows when your source language allowlist is holding lines back**: a small
  filter mark appears once 3 of the last 10 lines were left untranslated by it, and the popup
  says so under Today with a link straight to that list in Filters.
- **Both language pickers in the chat show each language's own name** (Deutsch, 日本語) under
  the name in your interface language, and their search finds either one or the ISO code.
- **The compose preview names its insert key** (Tab, or Ctrl+Enter) for your first few
  previews.

### Changed

- **The settings open on Display**, where the language and the look are. The popup's "order in
  options" link still lands on Providers.
- **Every on/off setting is a switch** that applies at once, in the settings and in the popup.
- **Font, density, chat theme and accent colour show their choices** as buttons and named
  colour swatches instead of drop-down lists, all usable from the keyboard. Display is grouped
  into Text, Colour and theme, and In the chat.
- **Two settings that were checkboxes with "(off = ...)" are now plain two-way choices**: what
  clicking the compose preview does, and which key swaps in the translation. Saved choices are
  kept.
- **Each translation engine says its state in words**: Ready, or Paused with the reason and when
  it comes back. The DeepL card appears once DeepL is in the order or a key is saved, and the key
  is hidden until you press Show key.
- **The source language allowlist is a set of tick chips**, so an empty list no longer reads as
  "nothing is translated".
- **Plainer words** on Providers, Advanced and Display, and no settings text smaller than 12px.
  On-device first is still the recommended engine mode.
- **The popup** shows one main button per state, puts the version in the footer, and fits
  without a scrollbar in every state and all 43 interface languages (552px in its usual state in
  English). Its update link is translated and Clear cache confirms it worked.
- **The composer chip keeps a solid edge in every mode**, in the dark and light chat themes.
- **The rate-limit sign in the chat bar is an hourglass icon** instead of an emoji.

### Fixed

- **Cloud first now falls back to the on-device model** when the cloud engines fail, as its
  label always said. Before, a failed cloud showed an error whatever model was ready.
- **A channel left out by your channel lists now says so**: the chat bar reads "Not translated
  here" and the popup offers a way to Filters, on a channel page, in a popout chat, in the mod
  view and on a VOD.
- **The engine settings can no longer contradict each other**: on-device only keeps on-device
  translation on, and a profile saved with both is repaired once.
- **Glossary lines written with `->` or `=>` work**, and lines the glossary cannot read are
  listed under it.
- **Switches and the selected choice in segmented controls stay visible** in Windows high
  contrast mode.
- The About tab no longer claims there is no tracking; it says anonymous counts are sent only if
  you opt in.
- The settings tab bar wraps on narrow windows instead of overlapping the Discord link, and the
  interface language button shows a flag or a globe next to "Auto".

## [1.0.4]

### Changed

- The Discord button uses a new permanent invite. The one shipped in 1.0.3 was revoked, so
  that button no longer opens the server.

## [1.0.3]

### Added

- A Discord link, the Discord mark alone, in the popup footer between Clear cache and Options,
  and at the end of the Options tab row, outside the tablist so the arrow keys still move
  between tabs only. Same server as Kick Chat Translator, with an invite of its own.
- The READMEs and the GitHub issue chooser point to the Discord server too.

### Fixed

- The Chrome Web Store id was still empty, so a store copy took itself for a zip install and
  its update notice pointed to the GitHub release instead of letting the store update it.

## [1.0.2]

1.0.1 was numbered but never reached either store; its fixes ship here.

### Fixed

- Clip replay: a clip loops and Twitch rebuilds its chat each time, and the repeated lines were
  skipped as a user repeating themselves. 42 of 45 clip lines stayed untranslated; replays now
  translate every line again, from the cache.
- A line that 7TV draws again in a new node now gets its translation back instead of staying bare.
- The floating bar is no longer thrown away when Twitch Anti-Ban replaces the chat panel's first
  child with its proxy chat.

### Changed

- The opt-in usage statistics go to a Google Analytics property of their own instead of Kick
  Chat Translator's. What is sent is unchanged.

## [1.0.0]

First release, for Twitch. The translation engine, the language detection, the cache and
the options come from Kick Chat Translator 3.3.0 by the same author; everything that reads
or writes the page was rebuilt for Twitch and measured on live channels.

### Added

- Reads Twitch chat in its three shapes: Twitch's own list (also with BTTV and FFZ), the
  7TV list, and VOD and clip replay. Popout, embed, mod view, stream manager and mobile
  included.
- Writes translations into the Twitch message box (a Slate editor) with emotes kept as
  words, so Twitch draws them on send.
- Emote names of the channel's 7TV, BTTV and FFZ sets are never translated, for viewers
  who do not have those extensions.
- The channel's broadcast language comes from Twitch itself.
- A message deleted by a moderator, a timeout or a ban loses its translation too.
- Purple look that follows Twitch's own dark or light chat theme.

### Changed

- Turn translation on or off with Alt+Shift+T: Alt+T is Twitch's theater mode.
- The language chip sits in the action bar under the message box.
- Tab inserts the translation only when 7TV or BTTV did not just complete an emote.
- Ignored bots are the ones measured on Twitch: StreamElements, Fossabot, Moobot,
  Streamlabs, Nightbot.
