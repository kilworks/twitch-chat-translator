# Product principles

What Twitch Chat Translator is for, so that a choice can be made without asking. Measurements and sources are in the [README](../README.md).

## Who it is for

Someone watching a Twitch stream whose chat is not in their language. They installed one thing, they did not read a manual, and they are looking at the video. They want to follow the chat, and sometimes to answer in the channel's language.

## What wins when two things conflict

1. **The reader never loses a message.** Leaving a line untranslated that the reader wanted costs more than translating one too many. In doubt, translate.
2. **The site keeps working.** The chat still scrolls, the message box stays reachable, nothing jumps. A missing translation is a smaller fault than a broken chat.
3. **Nothing to set up.** No account, no key, no server of ours. The default settings suit most readers; an option exists only when two groups of readers need opposite things.
4. **Private by default.** A chat line goes to the translation service without its author's name. The channel is named to Twitch and to three emote services, to read its language, game and emotes. Statistics stay off until the reader says yes. Everything that leaves the browser is listed in [PRIVACY.md](../PRIVACY.md), and that list is a promise.
5. **Light.** It runs beside a live video. A speed gain counts once the old and the new build have been measured side by side on a live chat.

## What it refuses

An account, a server that sees messages, ads, selling or profiling, automatic posting in the chat, and any wording that promises more than was measured.

## Decide alone, or ask

Decide alone: how it is built, tests, refactoring, performance, bug fixes that restore the documented behavior, wording of errors.

Ask first: a new permission, a new address the extension talks to, a changed default, a removed feature, anything a reader would notice as a different product.
