/**
 * Ce que l'extension coute a une page Twitch pendant un chat rapide.
 *
 * Les autres portes disent si une ligne est traduite. Aucune ne disait a quel
 * prix pour la page : temps de script, recalculs de style, mises en page
 * forcees, tas JavaScript. Ce harnais rejoue un chat soutenu sur la fixture
 * hors ligne, deux fois, sans puis avec l'extension, et lit les compteurs du
 * moteur de rendu par CDP (`Performance.getMetrics`). Le script de contenu vit
 * dans le meme processus de rendu que la page, donc la difference entre les
 * deux passes est ce que l'extension ajoute.
 *
 * Le chat imite celui de Twitch : une rangee neuve par message (`nativeRow`, la
 * fixture des portes), les plus anciennes retirees au-dela
 * d'une fenetre, et un compteur hors du chat mis a jour quatre fois par seconde
 * comme le reste d'une page vivante (lecteur video, spectateurs).
 *
 *   node test/e2e/charge-chat.mjs [--debit 20] [--duree 30] [--page 1000]
 *                                 [--echantillon 60] [--sans-temoin] [--json]
 *
 * Ce n'est pas une porte : les chiffres dependent de la machine. Il sert a
 * comparer deux builds sur la meme machine.
 */
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

import { chromium } from './playwright.mjs';
import { CHANNEL_ONE, nativeRow, routeTwitch, twitchPage } from './twitch-dom.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const EXT = process.env.KT_EXT ?? path.resolve(HERE, '../../dist');
const arg = (nom, def) => {
  const i = process.argv.indexOf(nom);
  return i > 0 ? Number(process.argv[i + 1]) : def;
};
const DEBIT = arg('--debit', 20);
const DUREE = arg('--duree', 30);
const JSON_SEUL = process.argv.includes('--json');
const SANS_TEMOIN = process.argv.includes('--sans-temoin');
/** `--echantillon 60` : une ligne par minute, pour voir si le cout derive sur un long stream. */
const ECHANTILLON = arg('--echantillon', 0);
/** `--page 1000` : autant de blocs hors du chat, pour approcher la taille d'une vraie page Twitch. */
const PAGE = arg('--page', 0);

if (!fs.existsSync(path.join(EXT, 'manifest.json'))) {
  console.error('dist/manifest.json absent. Lancer `npm run build` avant.');
  process.exit(2);
}

const FIXTURE = twitchPage('', {
  after: `<div id="player"><span id="viewers">0</span></div>
<script>
  const LIGNES = [
    'hola amigo que tal', 'que buen stream hoy', 'bonjour tout le monde', 'trop fort le mec',
    'wie geht es dir heute', 'das war ein krasser move', 'ciao a tutti ragazzi', 'che giocata incredibile',
    'olá pessoal tudo bem', 'que jogada absurda mano', 'привет всем как дела', 'это было очень круто',
    'merhaba arkadaşlar nasılsınız', 'bu oyun çok iyi', 'こんにちは皆さん', '今のプレイすごい',
    'lol', 'KEKW', 'gg', 'W', 'hello chat how are we doing', 'this stream is fire',
  ];
  const FENETRE = 80;
  let n = 0;
  const RANGEE = ${JSON.stringify(nativeRow('@@TEXTE@@', '@@NOM@@'))};
  function ajouter() {
    const cible = document.querySelector('[data-test-selector="chat-scrollable-area__message-container"]');
    const i = n++;
    const base = LIGNES[i % LIGNES.length];
    // Un message sur trois est unique, le reste revient : un chat repete beaucoup.
    const texte = i % 3 === 0 ? base + ' ' + i : base;
    cible.insertAdjacentHTML('beforeend', RANGEE.replaceAll('@@TEXTE@@', texte).replaceAll('@@NOM@@', 'viewer_' + (i % 50)));
    while (cible.children.length > FENETRE) cible.firstElementChild.remove();
    cible.scrollTop = cible.scrollHeight;
  }
  // Le reste d'une page Twitch : barre laterale, lecteur, recommandations. Des
  // milliers de noeuds hors du chat, que des regles CSS trop larges paient aussi.
  window.__remplir = (n) => {
    const hote = document.createElement('div');
    hote.id = 'remplissage';
    for (let i = 0; i < n; i++) {
      const d = document.createElement('div');
      d.className = 'card';
      d.innerHTML = '<div><span>chaine ' + i + '</span><div><span>titre</span></div></div>';
      hote.appendChild(d);
    }
    document.body.prepend(hote);
  };
  window.__lancer = (debit, duree) => new Promise((fin) => {
    const t = setInterval(ajouter, 1000 / debit);
    const v = setInterval(() => { document.getElementById('viewers').textContent = String(Math.random()).slice(2, 7); }, 250);
    setTimeout(() => { clearInterval(t); clearInterval(v); fin(n); }, duree * 1000);
  });
</script>`,
});

const CLES = [
  'ScriptDuration',
  'TaskDuration',
  'RecalcStyleCount',
  'RecalcStyleDuration',
  'LayoutCount',
  'LayoutDuration',
  'JSHeapUsedSize',
  'Nodes',
  'JSEventListeners',
];

async function passe(avecExtension) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'kct-charge-'));
  const args = ['--no-first-run', '--no-default-browser-check', '--window-position=-2400,-2400'];
  if (avecExtension) args.push(`--disable-extensions-except=${EXT}`, `--load-extension=${EXT}`);
  const ctx = await chromium.launchPersistentContext(profile, {
    headless: false,
    viewport: { width: 1200, height: 800 },
    args,
  });
  let appels = 0;
  await ctx.route('**://translate.googleapis.com/**', async (route) => {
    appels++;
    const req = route.request();
    // Une ligne seule part en GET, un groupe en POST, avec une autre forme de reponse.
    const body = req.method() === 'POST'
      ? new URLSearchParams(req.postData() ?? '').getAll('q').map((l) => [`TR:${l}`, 'es'])
      : [[[`TR:${new URL(req.url()).searchParams.get('q') ?? ''}`, '', null, null, 10]], null, 'es'];
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });
  await ctx.route('**://api.github.com/**', (r) =>
    r.fulfill({ status: 200, contentType: 'application/json', body: '{"tag_name":"v0.0.1"}' }),
  );
  await routeTwitch(ctx, { page: () => FIXTURE, langIso: 'es' });

  const page = ctx.pages()[0] ?? (await ctx.newPage());
  await page.goto(`https://www.twitch.tv/${CHANNEL_ONE}`, { waitUntil: 'domcontentloaded' });
  if (avecExtension) {
    await page.waitForSelector('#kt-inject-style', { state: 'attached', timeout: 15000 });
  }
  if (PAGE) await page.evaluate((n) => window.__remplir(n), PAGE);
  // Une rangee pour que l'observateur s'accroche, puis le calme.
  await page.evaluate(() => window.__lancer(10, 0.5));
  await page.waitForTimeout(2500);

  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Performance.enable');
  await cdp.send('HeapProfiler.collectGarbage');
  const avant = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
  const tranches = [];
  const lancer = page.evaluate(([d, s]) => window.__lancer(d, s), [DEBIT, DUREE]);
  if (ECHANTILLON) {
    let prec = avant;
    for (let t = ECHANTILLON; t <= DUREE; t += ECHANTILLON) {
      await page.waitForTimeout(ECHANTILLON * 1000);
      await cdp.send('HeapProfiler.collectGarbage');
      const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]));
      tranches.push({
        t,
        scriptMsParS: Math.round(((m.ScriptDuration - prec.ScriptDuration) * 1000) / ECHANTILLON),
        tacheMsParS: Math.round(((m.TaskDuration - prec.TaskDuration) * 1000) / ECHANTILLON),
        layoutsParS: Math.round((m.LayoutCount - prec.LayoutCount) / ECHANTILLON),
        tasMB: +(m.JSHeapUsedSize / 1048576).toFixed(2),
        noeuds: m.Nodes,
        ecouteurs: m.JSEventListeners,
      });
      if (!JSON_SEUL) console.log(JSON.stringify(tranches.at(-1)));
      prec = m;
    }
  }
  const messages = await lancer;
  await page.waitForTimeout(1500);
  await cdp.send('HeapProfiler.collectGarbage');
  const apres = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
  const traduites = await page.evaluate(() => document.querySelectorAll('.kt-translation, .kt-translation-inline, .kt-translation-replace').length);
  await ctx.close();
  fs.rmSync(profile, { recursive: true, force: true });

  const delta = {};
  for (const k of CLES) delta[k] = k === 'JSHeapUsedSize' || k === 'Nodes' || k === 'JSEventListeners' ? apres[k] : apres[k] - avant[k];
  return { messages, appels, traduites, ...delta, tranches };
}

const temoin = SANS_TEMOIN ? null : await passe(false);
const ext = await passe(true);

const fmt = (k, v) =>
  k.endsWith('Duration') ? `${(v * 1000).toFixed(0)} ms` : k === 'JSHeapUsedSize' ? `${(v / 1048576).toFixed(2)} MB` : String(Math.round(v));
if (JSON_SEUL) {
  console.log(JSON.stringify({ debit: DEBIT, duree: DUREE, temoin, ext }));
} else {
  console.log(`chat ${DEBIT} msg/s pendant ${DUREE} s, ${ext.messages} messages, ${ext.traduites} traductions visibles, ${ext.appels} appels moteur`);
  console.log(`${'compteur'.padEnd(22)}${'sans ext'.padStart(12)}${'avec ext'.padStart(12)}${'surcout'.padStart(12)}`);
  for (const k of CLES) {
    const a = temoin?.[k] ?? 0;
    const b = ext[k];
    console.log(`${k.padEnd(22)}${(temoin ? fmt(k, a) : '-').padStart(12)}${fmt(k, b).padStart(12)}${(temoin ? fmt(k, b - a) : '-').padStart(12)}`);
  }
}
