import { expect, it } from 'vitest';
import { COMMON_BOTS } from './bots';

// Kick bots never post on Twitch: a viewer named like one would be silenced for nothing.
it('names the Twitch bots and none of the Kick ones', () => {
  for (const bot of ['nightbot', 'streamelements', 'moobot']) expect(COMMON_BOTS.has(bot)).toBe(true);
  for (const bot of ['botrix', 'sery_bot', 'kicklet']) expect(COMMON_BOTS.has(bot)).toBe(false);
});
