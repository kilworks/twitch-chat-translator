import { afterEach, describe, expect, it } from 'vitest';
import { linkMark } from '~/shared/links';
import { mentionsOf, parseChatContent, setChannelEmotes } from './emoteParser';

describe('realText (what we actually translate)', () => {
  it('drops emote-only messages to empty realText', () => {
    expect(parseChatContent('[emote:1:KEKW] [emote:2:PepeLaugh]').realText).toBe('');
  });
  it('drops url-only messages to empty realText', () => {
    expect(parseChatContent('https://discord.gg/foo').realText).toBe('');
  });
  it('drops a bare link whole, subdomains included', () => {
    for (const url of ['clips.twitch.tv/abc', 'open.spotify.com/track/1', 'm.youtube.com/watch?v=1', 'a.b.example.com'])
      expect(parseChatContent(url).realText).toBe('');
    expect(parseChatContent('mira clips.twitch.tv/abc que risa').realText).toBe('mira que risa');
    expect(parseChatContent('ver shop.acme.gg/abc ya').realText).toBe('ver ya');
    // Dots between words are not a link.
    expect(parseChatContent('hola.amigo.me gusta').realText).toBe('hola. gusta');
    expect(parseChatContent('bien.hecho.gg').realText).toBe('bien.');
    expect(parseChatContent('ok.so what... e.g. this').realText).toBe('ok.so what... e.g. this');
  });
  it('drops mention-only messages to empty realText', () => {
    expect(parseChatContent('@joao').realText).toBe('');
  });
  it('keeps the real words, removing emotes/mentions/urls', () => {
    const r = parseChatContent('@joao vamos [emote:1:KEKW] https://x.io agora');
    expect(r.realText).toBe('vamos  agora'.replace(/\s+/g, ' ').trim());
  });
});

describe('parseChatContent', () => {
  it('returns plain text untouched when there are no markers', () => {
    const r = parseChatContent('hello world');
    expect(r.plain).toBe('hello world');
    expect(r.realText).toBe('hello world');
    expect(r.tokens).toEqual([{ kind: 'text', value: 'hello world' }]);
  });

  it('extracts an emote token and replaces it with a readable placeholder', () => {
    const r = parseChatContent('hi [emote:123:Kappa] there');
    expect(r.tokens).toHaveLength(3);
    const emote = r.tokens[1];
    expect(emote).toEqual({ kind: 'emote', id: '123', name: 'Kappa' });
    expect(r.plain).toBe('hi :Kappa: there');
  });

  it('extracts mention with leading whitespace preserved', () => {
    const r = parseChatContent('yo @adin nice');
    const mention = r.tokens.find((t) => t.kind === 'mention');
    expect(mention).toEqual({ kind: 'mention', user: 'adin' });
    expect(r.plain).toContain('@adin');
  });

  it('extracts URLs without breaking adjacent text', () => {
    const r = parseChatContent('check https://kick.com/foo now');
    const url = r.tokens.find((t) => t.kind === 'url');
    expect(url).toEqual({ kind: 'url', href: 'https://kick.com/foo' });
    expect(r.plain).toBe('check [link] now');
  });

  it('does not double-match overlapping URLs and mentions', () => {
    const r = parseChatContent('see https://kick.com/@adin x');
    const url = r.tokens.find((t) => t.kind === 'url');
    expect(url?.kind).toBe('url');
    // the @adin inside the URL must not be extracted as a mention
    const mention = r.tokens.find((t) => t.kind === 'mention');
    expect(mention).toBeUndefined();
  });

  it('strips multiple emotes correctly', () => {
    const r = parseChatContent('[emote:1:A] [emote:2:B] text');
    const emotes = r.tokens.filter((t) => t.kind === 'emote');
    expect(emotes).toHaveLength(2);
    expect(r.plain).toBe(':A: :B: text');
  });
});

describe('the inline emote-name stripper leaves ordinary words alone', () => {
  // Measured over 11583 words of the store listings: the previous rules
  // destroyed 30 distinct ordinary words before anything was translated, and
  // the reader saw a translation of a sentence they had not written. Nothing
  // pinned those rules, so all ten tests above passed either way.
  const intacts = [
    // Turkish forms the negative aorist with -mez. An `ez` alternative in the
    // suffix list deleted a whole grammatical class, in the second most read of
    // the localised listings.
    'bu is gerekmez ama yine de deneyelim',
    'o gelmez ve bize haber göndermez',
    // Spanish and Czech pay the same price for `ez`.
    'no me lo puedo creer otra vez lo mismo',
    'bez problemu, uvidime se zitra',
    // A lowercase word of thirteen characters or more is ordinary in Spanish,
    // Portuguese, Turkish, German and Finnish. The rule that deleted those
    // caught exactly one emote name, which the suffix rule catches too.
    'que configuracion usas para el raton',
    'esto es completamente diferente amigo',
    'obrigado pelo armazenamento gratuito',
    // lul, kek, jam, hug, love, wave and dab end ordinary words. Measured on the
    // 30000 most frequent words of 37 languages, the open suffix rule deleted 309
    // of them, 23 in every 10000 words of Romanian text.
    'felul in care joaca copilul e incredibil',
    'erkek arkadasi geldi mi',
    'a gyerekek is nezik',
    'espero que vejam o jogo e sejam felizes',
    'jutri se ne strinjam s tabo',
    'mes ejam majas',
    'that thug stole the microwave and a glove',
    'Ta kardab oma isa',
  ];

  for (const phrase of intacts) {
    it(`keeps every word of ${JSON.stringify(phrase.slice(0, 28))}`, () => {
      expect(parseChatContent(phrase).realText).toBe(phrase);
    });
  }

  it('still strips emote names mixed into a sentence', () => {
    expect(parseChatContent('hola pepeLaugh que tal la partida').realText).toBe(
      'hola que tal la partida',
    );
    expect(parseChatContent('eso fue OMEGALUL de verdad').realText).toBe('eso fue de verdad');
    expect(parseChatContent('mira namedarumajankiss2 ahora').realText).toBe('mira ahora');
    for (const name of ['CATJAM', 'catjam', 'peepohug', 'peepoLove', 'ezclap', 'omegalul', 'pepejam', 'dogjam']) {
      expect(parseChatContent(`hola ${name} amigo`).realText).toBe('hola amigo');
    }
  });
});

// Toute la phrase tenait parfois dans le nom propre : "LeBron is the best player
// ever" arrivait au lecteur sans LeBron. Les deux listes sont celles des bancs du
// 2026-10-16 (scratchpad classify-mixedcase / classify-heldout).
describe('names and brands survive, 7TV emote names do not', () => {
  it('keeps brand and person names', () => {
    for (const w of ['iPhone', 'eBay', 'YouTube', 'TikTok', 'PlayStation', 'PayPal', 'LeBron', 'McDonald', 'iPad', 'DeVito', 'GitHub', 'ChatGPT']) {
      expect(parseChatContent(`I saw ${w} today`).realText).toBe(`I saw ${w} today`);
    }
  });

  it('keeps a real name typed with a lowercase start', () => {
    const names = ['macOS', 'watchOS', 'youTube', 'tikTok', 'whatsApp', 'openAI', 'chatGPT', 'appleTV', 'csGO', 'gtaV', 'gtaRP', 'dayZ', 'leBron', 'javaScript', 'zuschauerInnen', 'moderatorInnen', 'gamingPCs', 'youTubers', 'liverpoolFC', 'characterAI'];
    const lost = names.filter((w) => parseChatContent(`I saw ${w} today`).realText !== `I saw ${w} today`);
    expect(lost).toEqual([]);
    expect(parseChatContent("macOS's update, youTube!").realText).toBe("macOS's update, youTube!");
  });

  it('keeps the words of a sentence shouted whole', () => {
    for (const line of ['ERKEK ARKADASI GELDI MI', 'ESPERO QUE SEJAM FELIZES', 'WHO PUT IT IN THE MICROWAVE', 'FELUL IN CARE JOACA']) {
      expect(parseChatContent(line).realText).toBe(line);
    }
    expect(parseChatContent('that was RATJAM for real').realText).toBe('that was for real');
    expect(parseChatContent('THAT WAS OMEGALUL AND CATJAM').realText).toBe('THAT WAS AND');
    for (const [line, words] of [
      ['RATJAM', ''],
      ['RATJAM RATJAM RATJAM', ''],
      ['GG RATJAM', 'GG'],
      ['진짜 웃기다 RATJAM', '진짜 웃기다'],
      ['今日は楽しい RATJAM', '今日は楽しい'],
      ['هذا مضحك جدا RATJAM', 'هذا مضحك جدا'],
    ] as const) {
      expect(parseChatContent(line).realText).toBe(words);
    }
  });

  it('reads the capitals of a sentence without the emotes around it', () => {
    for (const [line, words] of [
      ['WHO PUT IT IN THE MICROWAVE pepeLaugh', 'WHO PUT IT IN THE MICROWAVE'],
      ['ERKEK ARKADASI GELDI catJam', 'ERKEK ARKADASI GELDI'],
      ['ERKEK ARKADASI GELDI catjam', 'ERKEK ARKADASI GELDI'],
      ['BRO THE MICROWAVE', 'BRO THE MICROWAVE'],
      // The same word over again is no sentence.
      ['YEP YEP BOBLUL', 'YEP YEP'],
      ['CLAP CLAP KKONALUL', 'CLAP CLAP'],
      ['YEP CLAP KKONALUL', 'YEP CLAP'],
      ['BASED NOPE KKONALUL', 'BASED NOPE'],
      ['GIVE ME A BEARHUG PLEASE', 'GIVE ME A BEARHUG PLEASE'],
    ] as const) {
      expect(parseChatContent(line).realText).toBe(words);
    }
  });

  it('does not take chat shorthand for a sentence, and removes a known emote from one', () => {
    for (const [line, words] of [
      ['GG WP RATJAM', 'GG WP'],
      ['LETS GO RATJAM', 'LETS GO'],
      ['LETS GO SOMEJAM', 'LETS GO'],
      ['OMG LOL SOMEJAM', 'OMG LOL'],
      ['WHO IS THIS RATJAM', 'WHO IS THIS'],
      ['ERKEK ARKADASI GELDI MEGALUL', 'ERKEK ARKADASI GELDI'],
    ] as const) {
      expect(parseChatContent(line).realText).toBe(words);
    }
  });

  it('still removes an emote name that ends like a product or holds one', () => {
    for (const w of ['peepoTV', 'catTV', 'monkaOS', 'youTubeJam', 'dayZed', 'wavePC', 'kekTV', 'omegaPC', 'pogOS']) {
      expect(parseChatContent(`so funny ${w} really`).realText).toBe('so funny really');
    }
  });

  it('removes emote names typed as text', () => {
    for (const w of ['pepeLaugh', 'catJam', 'monkaS', 'peepoHappy', 'widepeepoHappy', 'modCheck', 'peepoClap', 'PogChamp', 'PepeHands', 'FeelsBadMan', 'BibleThump']) {
      expect(parseChatContent(`so funny ${w} really`).realText).toBe('so funny really');
    }
  });
});

describe('a mention in the script of the viewer', () => {
  it('stays out of the engine and comes back whole', () => {
    for (const [said, words, names] of [
      ['@하늘별 안녕하세요', '안녕하세요', ['@하늘별']],
      ['ありがとう @さくら', 'ありがとう', ['@さくら']],
      ['@小明, 你好 @bob', ', 你好', ['@小明', '@bob']],
    ] as const) {
      expect(parseChatContent(said).realText).toBe(words);
      const { mentions, links } = parseChatContent(said);
      expect([...mentions, ...links]).toEqual(names);
    }
  });

  it('is not guessed when the whole line is one run of letters', () => {
    expect(parseChatContent('@小明你好').realText).toBe('@小明你好');
    expect(parseChatContent('@bobさん').realText).toBe('さん');
    expect(parseChatContent('@小明你好!').realText).toBe('@小明你好!');
    expect(parseChatContent('@bobありがとう！').realText).toBe('ありがとう！');
  });

  it('ends a Latin name where the Latin ends, and keeps the words glued to it', () => {
    expect(parseChatContent('@bobこれ見て すごい').realText).toBe('これ見て すごい');
    expect(mentionsOf('@bob안녕 뭐해')).toEqual(['@bob']);
  });
});

// "noOOOO way he missed" reached a French reader as "la façon dont il a raté".
describe('a word shouted at its end is no emote', () => {
  it('stays in the line', () => {
    for (const t of ['letsGOOOO', 'noOOOO way he missed', 'vamosSSS equipo']) expect(parseChatContent(t).realText).toBe(t);
  });

  it('leaves emotes and laughter out as before', () => {
    for (const w of ['monkaS', 'monkaSSS', 'catJAM', 'peepoHAPPYYY', 'letsGO', 'kekWWW', 'lulWWW', 'sadgeEEE', 'xdDDDD', 'hahaHAAAA', 'hehEEE', 'hihiHIII', 'rsrsRSSS', 'widePEEPOOOO', 'ratJAMMM', 'abCCCdE']) {
      expect(parseChatContent(`so funny ${w} really`).realText).toBe('so funny really');
    }
  });
});

describe('mentionsOf', () => {
  it('returns each @mention that leads the line once, as typed', () => {
    expect(mentionsOf('@Bob @alice, merci @carl et @bob')).toEqual(['@Bob', '@alice']);
    expect(parseChatContent('@Bob @alice, merci @carl et @bob').links).toEqual(['@carl', '@bob']);
    expect(mentionsOf('mail me at a@b.com')).toEqual([]);
    expect(mentionsOf('hi @mysite.com/drop come')).toEqual([]);
    expect(mentionsOf('hi @mysite come')).toEqual([]);
    expect(mentionsOf('no mention here')).toEqual([]);
  });

  it('finds a name behind any sign, or a word of a script without spaces', () => {
    for (const [line, said] of [['yo @a1/@b1 come', 'yo / come'], ['thanks (@bob) for the raid', 'thanks ( ) for the raid'], ['"@bob" said hi', '" " said hi'], ['みんな@bobをフォローして', 'みんな をフォローして']] as const) {
      expect(parseChatContent(line).realText).toBe(said);
    }
    expect(parseChatContent('write to página@bob now').realText).toBe('write to página@bob now');
  });
});


describe('with the channel emote list loaded', () => {
  afterEach(() => setChannelEmotes([]));

  it('removes exactly the names of the list, case kept', () => {
    setChannelEmotes(['KEKW', 'catJAM', 'Okayge']);
    expect(parseChatContent('KEKW that was so funny catJAM').realText).toBe('that was so funny');
    // Not an emote of this channel: a real word stays even when it is shaped like one.
    expect(parseChatContent('kekw iPhone LeBron').realText).toBe('kekw iPhone LeBron');
  });

  // Channels name emotes after words: "NO" lost turns a shouted sentence around.
  it('keeps the words of a sentence shouted in capitals', () => {
    setChannelEmotes(['NO', 'WAIT', 'KEKW', 'KEKL', 'OMEGADANCE', 'RIPBOZO', 'OMEGALUL', 'AYAYA', 'catJAM', 'Life']);
    for (const [line, words] of [
      ['NO WAIT THIS IS NOT FAIR', 'NO WAIT THIS IS NOT FAIR'],
      ['NO STOP', 'NO STOP'],
      ['NO WAIT THIS IS NOT FAIR catJAM KEKW', 'NO WAIT THIS IS NOT FAIR'],
      ['OMEGALUL HE LOST AGAIN', 'HE LOST AGAIN'],
      ['KEKL HE LOST AGAIN OMEGADANCE', 'HE LOST AGAIN'],
      ['RIPBOZO HE LOST AGAIN', 'HE LOST AGAIN'],
      // No list of emotes is ever whole: only a plain word is kept.
      ['AYAYA HE LOST AGAIN', 'HE LOST AGAIN'],
      // One acronym is no shouted sentence.
      ['NO LCK 안녕하세요', 'LCK 안녕하세요'],
      // Emotes alone, or around a cheer, stay emotes.
      ['NO WAIT NO', ''],
      ['NO NO KEKW', ''],
      ['WAIT GG', 'GG'],
      ['NO you did not', 'you did not'],
      ['NO 안녕하세요', '안녕하세요'],
    ] as const) {
      expect(parseChatContent(line).realText).toBe(words);
    }
  });

  // A channel with emotes named "work" and "sleep": "I had to the next morning and went to on like 2 hours of".
  it('keeps a small word that stands inside the sentence, and still removes the emotes around it', () => {
    setChannelEmotes(['NO', 'work', 'sleep', 'fox', 'xdd', 'buh', 'clap', 'KEKW', 'catJAM']);
    for (const [line, words] of [
      ['I had to work the next morning and went to work on like 2 hours of sleep', 'I had to work the next morning and went to work on like 2 hours of sleep'],
      ['the other day at work over and over', 'the other day at work over and over'],
      ['yeah i didnt really sleep either', 'yeah i didnt really sleep either'],
      ['i associate that song with fox bc of that KEKW', 'i associate that song with fox bc of that'],
      ['im at work xdd', 'im at work'],
      // Alone, held, or in a row, it is the emote.
      ['I made it in time xdd', 'I made it in time'],
      ['buh he lost again', 'he lost again'],
      ['he lost again clap clap clap', 'he lost again'],
      ['he lost clap clap so good', 'he lost so good'],
      ['he lost! buh so good', 'he lost! so good'],
      ['sleep', ''],
      ['work xdd', ''],
      // A name that is no word goes wherever it stands, and a comma ends the sentence like a full stop.
      ['he lost buh so good', 'he lost so good'],
      ['he died xdd that was funny', 'he died that was funny'],
      ['he lost, clap so good', 'he lost, so good'],
      ['what are you looking at xdd', 'what are you looking at'],
      ['this is what i came for clap clap clap', 'this is what i came for'],
      // A shouted line is judged without its emotes.
      ['NO WAIT THIS IS buh NOT FAIR', 'NO WAIT THIS IS NOT FAIR'],
      ['NO WAIT THIS IS clap NOT FAIR', 'NO WAIT THIS IS NOT FAIR'],
      // Capitals inside a name are no word.
      ['he is catJAM dancing', 'he is dancing'],
    ] as const) {
      expect(parseChatContent(line).realText, line).toBe(words);
    }
    // A link is no word of the sentence: the engine reads what the filters read.
    expect(parseChatContent('look at this clip clap https://example.com/a').linked).not.toContain('clap');
  });

  describe('a small word at an end of the line', () => {
    const NAMES = ['NO', 'work', 'sleep', 'fox', 'xdd', 'buh', 'clap', 'KEKW', 'catJAM'];

    it.each([
      ['sleep well', 'sleep well'],
      ['i need sleep', 'i need sleep'],
      ['work is so hard today', 'work is so hard today'],
      ['he has no work', 'he has no work'],
      ['did it work', 'did it work'],
      ['is it too work', 'is it too work'],
      ['sleep 8 hours', 'sleep 8 hours'],
      ['오늘 work 때문에', '오늘 work 때문에'],
      ['let him sleep', 'let him sleep'],
      ['good night, sleep well', 'good night, sleep well'],
      ['im so tired. sleep well everyone', 'im so tired. sleep well everyone'],
      ['i need... sleep', 'i need... sleep'],
      ['look at mr. fox', 'look at mr. fox'],
      ['eat, play, sleep', 'eat, play, sleep'],
      ['i cant work or sleep', 'i cant work or sleep'],
      ["j'ai trop de work", "j'ai trop de work"],
      // The emotes around it go, the word stays.
      ['i need sleep KEKW', 'i need sleep'],
      ['catJAM sleep well xdd', 'sleep well'],
      ['i need sleep buh', 'i need sleep'],
      ['i need sleep clap clap', 'i need sleep'],
      // A gesture stays beside a word that calls for it.
      ['clap for him', 'clap for him'],
      ['lets all clap', 'lets all clap'],
      ['let him clap', 'let him clap'],
      ['go sleep', 'go sleep'],
      ['pls work', 'pls work'],
      // Without its NO, the line said the opposite.
      ['NO work today', 'NO work today'],
      ['i have NO KEKW sleep', 'i have NO sleep'],
      // Repeated is side by side as typed: an emote, an emoji, a name or a link between the two makes them two words.
      ['im at work KEKW work sucks', 'im at work work sucks'],
      ['off to sleep 😂 sleep well', 'off to sleep 😂 sleep well'],
      ['going to work @bob work is hard', 'going to work work is hard'],
      ['going to work https://example.com/a work is hard', 'going to work work is hard'],
      ['i am going to sleep sleep sleep', 'i am going to sleep'],
      ['i need sleep lol', 'i need sleep lol'],
      ['we can clap', 'we can clap'],
      ['@bob we can clap', 'we can clap'],
      ['KEKW let everybody clap', 'let everybody clap'],
      ['can you clap', 'can you clap'],
      // It reads both ways: in doubt the word stays.
      ['he made me clap', 'he made me clap'],
      ['can you please clap', 'can you please clap'],
      ['we should all clap', 'we should all clap'],
      ['why did he clap', 'why did he clap'],
      ['then we can clap', 'then we can clap'],
      ['오늘 work ㅋㅋ', '오늘 work ㅋㅋ'],
      ['i love work Cheer100 work is hard', 'i love work work is hard'],
      ['clap if you agree', 'clap if you agree'],
      ['clap along with us', 'clap along with us'],
    ])('keeps it as part of the sentence: %s', (line, words) => {
      setChannelEmotes(NAMES);
      expect(parseChatContent(line).realText).toBe(words);
    });

    it.each([
      ['sleep', ''],
      ['sleep KEKW', ''],
      ['sleep work', ''],
      ['sleep 😂', '😂'],
      ['sleep sleep sleep', ''],
      ['i am so tired sleep sleep', 'i am so tired'],
      ['sleep sleep i am so tired', 'i am so tired'],
      // Spammed in turn with another emote, with no word behind.
      ['i am so tired sleep KEKW sleep', 'i am so tired'],
      ['today we work clap', 'today we work'],
      ['he lost again sleep', 'he lost again'],
      ['he lost again fox sleep', 'he lost again'],
      ['he lost again sleep KEKW', 'he lost again'],
      ['that was so funny fox', 'that was so funny'],
      ['he lost! sleep', 'he lost!'],
      ['i am done for today. sleep', 'i am done for today.'],
      ['he won clap', 'he won'],
      ['thank you clap', 'thank you'],
      ['well done everyone clap', 'well done everyone'],
      ['he lost again 😂 sleep', 'he lost again 😂'],
      ['he won！ sleep', 'he won！'],
      ['lol sleep', 'lol'],
      ['hahaha sleep', 'hahaha'],
      ['GG sleep', 'GG'],
      // A laugh or a cheer behind it makes no sentence of it.
      ['he lost! sleep lol', 'he lost! lol'],
      ['he lost! sleep gg', 'he lost! gg'],
      ['nice to see you clap', 'nice to see you'],
      ['yes we can clap', 'yes we can'],
      ['he just did clap', 'he just did'],
      ['what can you do clap', 'what can you do'],
      ['clap the best streamer ever', 'the best streamer ever'],
      ['clap my favorite streamer', 'my favorite streamer'],
      ['clap me when i win', 'me when i win'],
      ['clap he won', 'he won'],
      ['clap it was great', 'it was great'],
      ['안녕하세요 sleep', '안녕하세요'],
    ])('still removes the emote: %s', (line, words) => {
      setChannelEmotes(NAMES);
      expect(parseChatContent(line).realText).toBe(words);
    });

    it('reads the same beside a link or a kept name', () => {
      setChannelEmotes(NAMES);
      expect(parseChatContent('going to work @bob work is hard').linked).toBe(`going to work ${linkMark(0)} work is hard`);
      expect(parseChatContent('i need sleep[emote:1:Kappa]sleep well @bob').linked).toBe(`i need sleep sleep well ${linkMark(0)}`);
      expect(parseChatContent('i need sleep https://example.com/a').linked).toMatch(/^i need sleep /);
      for (const line of ['he lost again https://example.com/a sleep', 'he lost! @bob sleep', 'well played @bob! sleep', 'did you see https://example.com/a? sleep']) expect(parseChatContent(line).linked, line).not.toContain('sleep');
      expect(parseChatContent('https://example.com/a sleep').linked).not.toContain('sleep');
      const keep = (text: string, links: readonly string[]) => ({ text: text.replace('mario', linkMark(links.length)), links: [...links, 'mario'] });
      expect(parseChatContent('mario sleep', keep).linked).toBe(`${linkMark(0)} sleep`);
    });
  });

  it('no longer guesses once the list is known', () => {
    setChannelEmotes(['KEKW']);
    // pepeLaugh is caught by the name heuristic, which is only the fallback now.
    expect(parseChatContent('hola pepeLaugh amigos').realText).toBe('hola pepeLaugh amigos');
    setChannelEmotes([]);
    expect(parseChatContent('hola pepeLaugh amigos').realText).toBe('hola amigos');
  });

  it('keeps cheermotes out', () => {
    setChannelEmotes(['KEKW']);
    expect(parseChatContent('Cheer100 bonne chance Kappa500').realText).toBe('bonne chance');
    // A word that only starts like a prefix is not a cheer.
    expect(parseChatContent('Partytime 2024').realText).toBe('Partytime 2024');
  });
});

describe('an emote name held at its end', () => {
  it('is still an emote, and a word is still a word', () => {
    for (const emote of ['kekwWWW', 'copiumMMM', 'sadKEKWWW', 'hopiumMMM', 'plonkKKK']) expect(parseChatContent(`so funny ${emote} really`).realText, emote).toBe('so funny really');
    for (const word of ['letsGOOOO', 'nopePPP', 'basedDDD', 'whatTTT']) expect(parseChatContent(`so funny ${word} really`).realText, word).toBe(`so funny ${word} really`);
  });
  it('leaves the end of a site name with its @', () => {
    expect(parseChatContent('hola @stream.tv que tal').realText).toBe('hola que tal');
  });
});

describe('a shouted emote name in a line of small letters', () => {
  it('is taken out', () => {
    expect(parseChatContent('what a play XQCLOVE').realText).toBe('what a play');
  });
});

// "cyberpunk2077 is so good" went out as "is so good": from thirteen characters, a digit made it an emote.
describe('a game typed with its number is no emote', () => {
  it.each(['cyberpunk2077', 'counterstrike2', 'residentevil4', 'battlefield2042', 'finalfantasy14', 'eurovision2026', 'playStation5', 'csGO2', 'eaFC26'])('keeps %s', (name) => {
    expect(parseChatContent(`have you played ${name} yet`).realText).toBe(`have you played ${name} yet`);
  });

  it('still removes an emote with a number', () => {
    for (const name of ['peepohappy2024', 'dogejammies2023', 'widepeepohappy2', 'monkagiga2023', 'peepoHappy2024', 'catJam2', 'abcdefghijk12']) {
      expect(parseChatContent(`so funny ${name} really`).realText, name).toBe('so funny really');
    }
  });
});

// "ÇokGüzel bir oyun" went out as "Ç üzel bir oyun": an accented letter was taken for the edge of the word.
describe('a word with an accent is not cut at it', () => {
  it.each(['ÇokGüzel bir oyun', 'el señorIto que tal', 'das ist überhype oder', 'la águilasdelnorte12 gana'])('keeps "%s" whole', (line) => {
    expect(parseChatContent(line).realText).toBe(line);
  });

  it('still removes an emote beside an accented word, or glued to another script', () => {
    expect(parseChatContent('é catJam à').realText).toBe('é à');
    expect(parseChatContent('진짜catJam 웃겨').realText).toBe('진짜 웃겨');
  });
});

describe('a localised name that opens with Latin letters or ends at a wide mark', () => {
  it('leaves whole, since no login is two characters long', () => {
    expect(parseChatContent('@dj하늘별 안녕하세요').mentions).toEqual(['@dj하늘별']);
    expect(parseChatContent('@01太郎 こんにちは').mentions).toEqual(['@01太郎']);
    expect(parseChatContent('@dj하늘별').realText).toBe('');
  });
  it('ends at a full-width mark', () => {
    expect(parseChatContent('@小明，你好 朋友').mentions).toEqual(['@小明']);
    expect(parseChatContent('@하늘별！ 안녕').mentions).toEqual(['@하늘별']);
  });
});
