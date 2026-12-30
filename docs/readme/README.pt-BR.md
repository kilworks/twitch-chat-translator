<div align="center">

<img src="../../public/icons/icon128.png" alt="Ícone do Twitch Chat Translator" width="96" height="96">

# Twitch Chat Translator: Arquitetura Empírica, Identificação de Idioma no Dispositivo e Tradução de Chat Multissuperfície

**Leia qualquer chat do Twitch no seu próprio idioma e responda no idioma do canal.**<br>
Gratuito, sem conta. 43 idiomas no chat e na interface, em 7 superfícies de chat do Twitch, sustentados por mais de 20 estudos empíricos, mais de 2.550 testes unitários e portões automatizados de navegador.

[![Adicionar ao Chrome, Brave ou Edge](https://img.shields.io/badge/Add_to-Chrome%2C_Brave%2C_Edge-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Adicionar ao Firefox](https://img.shields.io/badge/Add_to-Firefox-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![Entrar no Discord](https://img.shields.io/badge/Join_the-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/xM2C33PkmR)

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/cbfmiinjkceibkpdodaegnmpbeiempib?label=Chrome%20Web%20Store&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Usuários no Chrome](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkilworks%2Ftwitch-chat-translator%2Fstats%2Fusers.json&label=users&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Extensão para Firefox](https://img.shields.io/amo/v/twitch-chat-translator-pkkls?label=Firefox%20Add-on&color=9146ff)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![CI](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/kilworks/twitch-chat-translator/badge)](https://scorecard.dev/viewer/?uri=github.com/kilworks/twitch-chat-translator)
[![MITNC-1.0](https://img.shields.io/badge/license-MITNC--1.0-blue.svg)](../../LICENSE)

<img src="../../screenshots/demo.gif" alt="Mensagens de chat em espanhol chegam uma a uma, cada qual com sua tradução em inglês logo abaixo; em seguida uma resposta em inglês é digitada, uma prévia em espanhol aparece acima da caixa de chat e a tecla Tab a insere no campo" width="380">

[Entrar na comunidade do Discord](https://discord.gg/xM2C33PkmR) &nbsp;·&nbsp; Também assiste ao Kick? O [Kick Chat Translator](https://github.com/kilworks/kick-chat-translator) compartilha arquivos idênticos byte a byte com este repositório.

Conhece bem GitHub Actions, InstaBox ou Modal? [Os problemas em que meus projetos estão travados](https://discord.gg/jXSfz4sp9c) estão listados com os erros exatos, e qualquer pessoa pode responder.

<details>
<summary>Ler esta página em outro idioma (42 traduções)</summary>
<br>

[Français](README.fr.md) · [Español](README.es.md) · [Português (Portugal)](README.pt-PT.md) · [English](../../README.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Svenska](README.sv.md) · [Čeština](README.cs.md) · [Slovenčina](README.sk.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [עברית](README.he.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md) · [हिन्दी](README.hi.md) · [Suomi](README.fi.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Ελληνικά](README.el.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Català](README.ca.md) · [Slovenščina](README.sl.md) · [Eesti](README.et.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [தமிழ்](README.ta.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [粵語](README.yue.md)

</details>

</div>

**Chamada para revisão por pares, contraexemplos e replicações independentes.** Além de entregar uma extensão de navegador para uso diário no Twitch, este repositório e os repositórios públicos de pesquisa associados ([twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request), [kick-translator-research](https://github.com/kilworks/kick-translator-research), [kct-detection-langue](https://github.com/kilworks/kct-detection-langue), [kick-chat-translator](https://github.com/kilworks/kick-chat-translator)) documentam a engenharia empírica por trás da tradução de chat de transmissões ao vivo em tempo real. Cada modelo rejeitado, hipótese descartada, sonda adversarial e bug capturado por testemunhas vermelhas permanece registrado abaixo para que outros engenheiros possam auditar, replicar ou refutar estas afirmações. Abra uma [issue](https://github.com/kilworks/twitch-chat-translator/issues) com uma superfície problemática, um caso quebrado de emote ou uma contramedição, ou entre no [Discord do Chat Translator](https://discord.gg/xM2C33PkmR) para feedback ao vivo, atualizações diárias em `#stats` e [`#open-problems`](https://discord.gg/jXSfz4sp9c).

---

## Alcance Global, Google Analytics ao Vivo e Comunidade

![Crescimento de Usuários nas Lojas do Twitch Chat Translator e Idiomas Opt-In ao Vivo no GA4](../../figures/fig0_global_reach_and_ga4.png)
*Figura 0: À esquerda: crescimento diário combinado de usuários nas lojas em 28 dias a partir de `store_history.csv` (`2026-11-23` a `2026-12-20`: TCT `88 -> 208`, `+136%`; KCT `279 -> 380`, `+36%`). À direita: idiomas de interface opt-in ao vivo nos últimos 28 dias no GA4 (`2026-11-23` a `2026-12-20`, `K >= 3`, somente percentuais).*

Gráfico diário ao vivo atualizado automaticamente a partir de `origin/stats` (totais das lojas contam todas as instalações; detalhamentos vêm estritamente de usuários que aderiram à telemetria anônima de uso, com grupos abaixo de 3 usuários agrupados em `Other`):

![Estatísticas de uso do Kick Chat Translator e do Twitch Chat Translator](https://raw.githubusercontent.com/kilworks/twitch-chat-translator/stats/stats.png)

| Sinal | Valor Atual | Janela / Fonte | Nota de Privacidade e Metodologia |
|---|---|---|---|
| **Usuários ao vivo nas lojas (combinado)** | **208** (`193` Chrome + `15` ADU Firefox; `+136%` / `+120` usuários em 4 semanas a partir de `88`) | `2026-12-20` (`origin/stats:users.json` + API AMO) | Conta todas as instalações no Chrome e no Firefox (o selo `users.json` acompanha apenas o Chrome). |
| **Idiomas de UI opt-in ao vivo no GA4 (`28d`)** | `en-US 33.3%`, `fr 13.3%`, `ko 10.0%`, `Other 43.3%` | `2026-11-23`..`2026-12-20` (propriedade GA4 `561930909`) | Somente por adesão (desativado por padrão); apenas percentuais `%`; `K_ANON = 3` agrupa `<3` usuários em `Other`. |
| **País no Measurement Protocol do GA4** | `(not set)` por projeto | Todas as datas (`2026-11-02`..`2026-12-20`) | Os eventos usam o Measurement Protocol do GA4 sem `user_location`, portanto o GA4 não registra país por IP. |
| **Exportação por país da Chrome Web Store** | Ainda não anexada para o TCT | Painel de Desenvolvedor da CWS | O CSV por região da Chrome Web Store ainda não foi exportado para o TCT; a adoção ao vivo é acompanhada pelos totais diários das lojas e pelos idiomas de UI do GA4 acima. |
| **Comunidade e `#stats` diário** | [Entrar no Discord](https://discord.gg/xM2C33PkmR) · [`#open-problems`](https://discord.gg/jXSfz4sp9c) | Publicações diárias e semanais ao vivo de telemetria | Tire dúvidas, reporte quebras de superfícies ou emotes do Twitch ou acompanhe as estatísticas públicas diárias em `#stats`. |

---

## Sumário

1. [Tese Executiva, Restrições do Produto e Fronteira em Resumo](#1-tese-executiva-restrições-do-produto-e-fronteira-em-resumo)
2. [Guia do Usuário, Visão Visual, Configurações e Idiomas Suportados](#2-guia-do-usuário-visão-visual-configurações-e-idiomas-suportados)
3. [Índice Geral de Conjuntos de Dados Empíricos, Estudos e Sondas](#3-índice-geral-de-conjuntos-de-dados-empíricos-estudos-e-sondas)
4. [Identificação de Idioma no Dispositivo: De `franc-min` a `st3all-lin` (3,01 MB Int8)](#4-identificação-de-idioma-no-dispositivo-de-franc-min-a-st3all-lin-301-mb-int8)
5. [Resolvendo a Ambiguidade da Escrita Han: Simplificado, Tradicional, Japonês e Cantonês](#5-resolvendo-a-ambiguidade-da-escrita-han-simplificado-tradicional-japonês-e-cantonês)
6. [Mecanismos de Tradução, Avaliações de Qualidade MQM e Modos de Falha dos Provedores](#6-mecanismos-de-tradução-avaliações-de-qualidade-mqm-e-modos-de-falha-dos-provedores)
7. [Linguística do Chat ao Vivo: Brevidade, Transliteração, Risadas, Teclado Aleatório e Ruído de Emotes](#7-linguística-do-chat-ao-vivo-brevidade-transliteração-risadas-teclado-aleatório-e-ruído-de-emotes)
8. [Desempenho em Execução, Estabilidade de Heap e Engenharia DOM Multissuperfície do Twitch](#8-desempenho-em-execução-estabilidade-de-heap-e-engenharia-dom-multissuperfície-do-twitch)
9. [Engenharia de Pacote, Cronologia de Versões (v1.0.0 a v1.4.1) e a Família Irmã de 6 Plataformas](#9-engenharia-de-pacote-cronologia-de-versões-v100-a-v141-e-a-família-irmã-de-6-plataformas)
10. [Privacidade, Superfície de Segurança, Isolamento de Segredos e Proveniência da Cadeia de Suprimentos](#10-privacidade-superfície-de-segurança-isolamento-de-segredos-e-proveniência-da-cadeia-de-suprimentos)
11. [Engenharia de Verificação: Mais de 2.550 Testes Unitários, Portões Offline de Navegador e Telemetria de Uso Real](#11-engenharia-de-verificação-mais-de-2550-testes-unitários-portões-offline-de-navegador-e-telemetria-de-uso-real)
12. [Catálogo Completo de Hipóteses Rejeitadas, Becos sem Saída e Bugs Capturados por Testemunhas](#12-catálogo-completo-de-hipóteses-rejeitadas-becos-sem-saída-e-bugs-capturados-por-testemunhas)
13. [Perguntas Frequentes e Solução de Problemas](#13-perguntas-frequentes-e-solução-de-problemas)
14. [Guia Completo de Reprodução, Mapa do Repositório, Questões em Aberto, Pesquisas Relacionadas e Licença](#14-guia-completo-de-reprodução-mapa-do-repositório-questões-em-aberto-pesquisas-relacionadas-e-licença)

---

## 1. Tese Executiva, Restrições do Produto e Fronteira em Resumo

### O Problema Central

Traduzir o chat ao vivo do Twitch de forma limpa dentro de uma extensão de navegador é mais difícil do que traduzir páginas web comuns porque cinco restrições técnicas colidem a cada mensagem recebida:

1. **DOM fragmentado do Twitch e substitutos de chat de terceiros.** Um mesmo canal do Twitch pode ser lido em **7 superfícies** (transmissão ao vivo, janela popout, embed em iframe entre origens via `all_frames: true`, visualização de moderador, gerenciador de transmissão do criador em `dashboard.twitch.tv`, replays de VOD e replays de clipes em `www.twitch.tv` e `m.twitch.tv`) e em **3 formatos distintos de DOM de chat** (nativo do Twitch + BTTV/FFZ, renderizador substituto do 7TV e listas de replay de VOD/clipe). Extensões de emotes de terceiros também usam a tecla **Tab** para autocompletar emotes, e o Twitch reserva **Alt+T** para o modo teatro.
2. **Vocabulário de emotes de terceiros e fragilidade de APIs.** Os chats do Twitch são saturados de nomes de emotes específicos de cada canal vindos do 7TV, BetterTTV e FrankerFaceZ, que aparecem como palavras comuns ao digitar ou quando o espectador não tem essas extensões instaladas. Sem remoção prévia, o Google Translate corrompe nomes de emotes **44%** das vezes, enquanto um cache ingênuo de API trata um `429` ou `5xx` do 7TV/BTTV/FFZ como "zero emotes" por minutos caso conjuntos antigos não sejam preservados.
3. **Brevidade extrema e patologias de chat ao vivo.** Em chat ao vivo medido (`804` mensagens únicas ao longo de 8,5 horas), o comprimento mediano é de **15 caracteres**, **61%** ficam abaixo do piso de 20 caracteres do `franc-min`, **67%** são em MAIÚSCULAS e **28%** têm uma única palavra. Em `15.155` linhas ao vivo em `31` idiomas, **7,1%** dos caracteres são ruído sem conteúdo (`kkkk`, risadas gritadas, emojis colados).
4. **Custo de erro assimétrico e vereditos hostis na nuvem.** Apagar silenciosamente uma linha que o espectador queria ler custa `20x` mais do que deixar a autodetecção na nuvem lidar com uma linha incerta (`10` contra `0.5` no modelo de custo pré-registrado). Em sondas controladas (`780` frases curtas), o Google Translate (`sl=auto`) rotulou errado **98,7%** do chinês tradicional sem marca (`148/150`) e **66,7%** do cantonês sem marca (`40/60`) como inglês (`en`), descartando silenciosamente **318 de 1.091** linhas pontuadas de `design` no TCT para leitores em inglês antes de a guarda de veredito ser construída.
5. **Envelope de segurança MV3 sem servidor e sem conta.** Tudo executa dentro do navegador do usuário no Chrome, Brave, Edge (`>= 111`) e Firefox (`>= 128`), sem servidor proprietário, zero `web_accessible_resources`, isolamento estrito de segredos somente no dispositivo (`storage.local` + `TRUSTED_CONTEXTS` no Chromium), remoção de traduções sincronizada com moderação e sobrevivência a despejos do service worker MV3.

### A Arquitetura Defendida

O Twitch Chat Translator compartilha **arquivos idênticos byte a byte** (`sister.txt`) com o [Kick Chat Translator](https://github.com/kilworks/kick-chat-translator) e combina esse núcleo empiricamente comprovado a uma camada dedicada de superfícies do Twitch (`src/content/selectors.ts`, `src/content/twitchApi.ts`, `src/content/compose.ts`, `src/shared/bots.ts`):

- **Escudo de emotes e DOM multissuperfície do Twitch (`src/content/twitchApi.ts`, `selectors.ts`):** acopla-se em todas as 7 superfícies do Twitch (`all_frames: true`), consulta `gql.twitch.tv` para o idioma da transmissão, ID numérico da sala e o jogo em andamento, busca conjuntos globais e de canal em `7tv.io`, `api.betterttv.net` e `api.frankerfacez.com` (mantendo os últimos emotes conhecidos em `429`/`5xx`, tentando novamente após `1 min` e abortando chamadas travadas em `20 s`), remove traduções quando um moderador apaga/bane/suspende uma mensagem e cede `Tab` ao autocompletar do 7TV/BTTV antes de inserir uma tradução de escrita.
- **Regras determinísticas pré-modelo em `content.js` (`161,0 KB` sem compressão, queda de `-40,4%` sobre `269,9 KB`):** cercas exclusivas de sistema de escrita, tabelas Han derivadas do OpenCC (`506` tradicionais, `592` simplificados, `151` exclusivos do japonês), priores de fluxo com decaimento exponencial (`0,014 us/linha`), contador de fluxo cantonês, léxico de `45` formas de risada escrita, filtro combinado de teclado aleatório e proteção de URL/`@menção`/emotes.
- **Classificador linear no dispositivo com carregamento sob demanda no service worker (`public/lid/st3all-lin.bin`, `3,01 MB` int8, verificado via FNV-1a):** treinado em `4.098.036` linhas (`2,30M` Tatoeba aumentadas + `~360k` linhas pseudo-rotuladas do Kick e Twitch x5), rodando em **0,013 ms p50** (`0,044 ms p95`) com escalonamento escalar de temperatura (`T = 0.533974`) e portões de confiança de `0,90` antes de recorrer a `chrome.i18n.detectLanguage`.
- **Cascata de 4 provedores primeiro na nuvem com reserva no dispositivo:** Google Translate -> DeepL (chave própria opcional, somente no dispositivo) -> MyMemory (e-mail de contato local opcional elevando o limite de `5.000` para `50.000` palavras/dia) -> Lingva HTTPS próprio, além da API integrada `Translator` do Chromium como reserva (ou primária por escolha do usuário).

### Fronteira de Engenharia em Resumo em Todos os Eixos

| Subsistema | Linha de Base Inicial (`v1.0.0` / KCT `v3.6.2`) | Versão Atual (`v1.4.1`) | Ganho Medido | Escopo da Verificação | Compromisso / Preço Honesto |
|---|---|---|---|---|---|
| **Identificação de Idioma (`st3all-lin`)** | `franc-min` + regras | Linear int8 de `3,01 MB` no SW (portão `0,90`) + reserva `i18n` | Custo `test2` **-58,0%** Brave (`0.626 -> 0.263`), **-48,6%** Chrome (`0.494 -> 0.254`), **-43,3%** Firefox (`0.472 -> 0.268`); erros brutos Tatoeba **-92%** (`497 -> 39`); `46.935` linhas Twitch erros confiantes **375 -> 313** | `test2` (`5.248` linhas, `1.020` canais, ICs 95%) + `46.935` linhas Twitch rotuladas | O zip da extensão cresce para `~3,4 MB`; `ms -> id` (`40/120`) segue sendo o par mais difícil; adaptação LID por canal adiada pela deriva de `7,17%` em canais longos |
| **Desambiguação Han e Cantonês** | Tabelas manuais `45` Trad / `45` Simp, sem guarda de veredito | Tabelas OpenCC `506` Trad / `592` Simp / `151` JP-only + prior de fluxo + contador Yue | Exclusões EN em `design` do TCT **318 -> 0** (custo pareado `-15.81`); revocação China Continental **+44,6 pp** (`37,8 -> 82,4%`); Taiwan **+18,5 pp** (`59,3 -> 77,8%`); pulos Yue **36,7% -> 0,1%** | `design` TCT (`3.581` linhas, `1.091` vereditos), `~340k` linhas Han, `83` canais Twitch, `100 x 300` fluxos Yue | `+3,8 KB` gzip (`+213 B` guarda, `+3.275 B` listas, `+539 B` A2b, `+351 B` prior TCT); cantonês lido como `zh-tw` subiu `25,1% -> 36,6%`; prior reinicia quando o canal da mensagem muda |
| **Multissuperfície Twitch e Escudo de Emotes** | `v1.0.0` (`42/45` linhas de clipe puladas; 429 limpava emotes) | 7 superfícies (`all_frames: true`), 3 formatos DOM, resiliência de cache antigo 7TV/BTTV/FFZ, prioridade Tab no Slate, sincronia de exclusão mod | Cobertura de replay de clipes **6,7% -> 100%** (`3/45 -> 45/45`); emotes sobrevivem a `429`/`5xx` (nova tentativa em `1 min`, timeout `20 s`); `0` conflito com modo teatro (`Alt+Shift+T`) | `twitch-dom`, `twitch-compose`, `twitch-live`, `translate-seventv`, `scripts/dom-drift.ts` | Consulta `gql.twitch.tv` e `7tv.io`/`BTTV`/`FFZ` com ID da sala mesmo no modo somente no dispositivo (documentado em `PRIVACY.md`) |
| **Cascata de Mecanismos de Tradução** | Padrão `local-first`, `lingva.lunar.icu` | Padrão `cloud-first` (Google -> DeepL -> MyMemory -> Lingva próprio) + reserva no dispositivo | Penalidade MQM **0.90** (Google) vs **1.38** (Chrome Translator) vs **2.34** (MyMemory) vs **2.82** (Gemini Nano); retentativas desnecessárias **598 -> 310 (-48%)** | Avaliadores MQM cegos (`454` a `686` saídas, kappa `0.73 a 0.81`); `2.900` linhas reais | Latência na nuvem (`450 a 1.618 ms`) supera o dispositivo (`22 ms` p50, `n=8`); DeepL segue sem medição MQM (sem chave) |
| **Peso do Pacote e Sobrecarga de Chat Rápido** | `1.010,7 KB` `popup.js` (`v1.0.0`), `269,9 KB` `content.js` (`v1.3.0`), `"..."` imediato | `162,9 KB` `popup.js` (1 idioma sob demanda), `161,0 KB` `content.js`, `"..."` adiado, agrupador `40 ms` | `popup.js` **-84,0%**; `content.js` **-40,4%**; piscadas de espera a `25` msg/s **780 -> 145/min (-81,4%)**, tarefas **-30%**, layouts **-60%**; custo/linha **0,2 ms p50** (folga de `55x` no quadro) | `audit-poids`, `row-cost.mjs`, `cold-start.mjs`, `probe-long-session.mjs` (`1.200` msgs) | Primeira chamada LID incorre em decodificação única de `37 ms` no SW (`+15 MB` de heap no SW) |
| **Superfície de Segurança e Privacidade** | E-mail MyMemory em `storage.sync` (`v1.4.0`), risco de chave DeepL sincronizada | Segredos em `storage.local`, `TRUSTED_CONTEXTS` no Chromium, lista de `10` tipos no SW, `0` WAR, proveniência assinada | **0** coletores `innerHTML` não confiáveis; **0** alertas `npm audit` prod; **2/2** zips idênticos byte a byte; exportação remove segredos e opção GA4 | `probe-key-storage`, `probe-render-sinks`, `probe-archive`, OpenSSF Scorecard | Firefox não possui `TRUSTED_CONTEXTS` (isolamento imposto pela lista de permissão no SW); envios às lojas são manuais (sem chaves de loja no CI) |

### Estado em Produção e Ressalvas Honestas

O `Twitch Chat Translator v1.4.1` está publicado na Chrome Web Store e no Mozilla Add-ons (`208` usuários totais nas lojas em 2026-12-19, `+48` usuários em 7 dias, `47,6k` linhas de chat traduzidas em 7 dias por opt-in). Seis limites explícitos se aplicam às medições abaixo:

1. **Mistura estratificada versus tráfego natural.** Os principais benchmarks multilíngues de chat (`2.000` + `963` + `5.248` linhas) são estratificados por idioma declarado da transmissão (`>= 30`/idioma quando disponível). Eles medem acurácia e custo de erro por idioma, não as proporções naturais globais de tráfego do Twitch.
2. **Avaliadores e anotadores apenas por modelos.** Penalidades MQM de tradução e rótulos de referência de idioma vêm de pares de avaliadores/anotadores LLM cegos e independentes (kappa `0.95 a 0.96` em idioma, `0.73 a 0.81` em MQM), não de anotadores humanos nativos pagos. Os próprios metadados de idioma declarados pelos canais do Twitch/Kick discordaram dos anotadores em **11,0%** das linhas japonesas e **4,5%** das chinesas somente Han.
3. **DeepL sem medição MQM e paridade E2E no Gecko.** O DeepL nunca foi pontuado no MQM (sem chave de API no executor de benchmark). Os portões automatizados do Playwright rodam no Chromium; o Firefox (`37%` dos usuários ativos opt-in do TCT) é verificado via `web-ext`, checagens de paridade de manifesto e testes manuais, em vez de E2E completo em Playwright Gecko.
4. **Razão de latência no dispositivo confundida.** A comparação de latência ao vivo `22 ms` vs `1.618 ms` (`n=8` `en->fr` no dispositivo vs `n=200` todos os pares na nuvem, medida no núcleo compartilhado) é confundida por par e tamanho de amostra (`p95 = 210 ms` em `n=8` é efetivamente o máximo).
5. **Premissa QWERTY para teclado aleatório.** A detecção de teclado aleatório por adjacência de fileiras pressupõe QWERTY e não foi auditada em AZERTY, QWERTZ, turco F, Dvorak ou teclados sensíveis ao toque de celulares.
6. **Adaptação de LID por canal adiada.** A adaptação causal por canal reduziu ainda mais o custo `test2` no Brave (`0.261 -> 0.188`), mas segue fora de produção depois que uma auditoria em `313.989` linhas / `2.050` canais provou deriva monotônica em canais longos (`0,09% -> 7,17%` após `1.000` linhas seguras).

### Rigor Experimental e Protocolo de Medição

Todos os benchmarks e alterações seguem cinco regras pré-registradas de engenharia compartilhadas entre [twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request), [kick-translator-research](https://github.com/kilworks/kick-translator-research) e `docs/han-detection.md`:

- **Regras de decisão pré-registradas antes da leitura de teste.** Limiares, tetos de gzip (`<= +4.000 B` para tabelas Han), razões de velocidade (`<= 1.10x` mediana, `<= 1.25x` p95) e restrições de aumento zero de exclusões são comprometidos antes de avaliar `test2` ou `ds4`.
- **Isolamento temporal e por hash.** `test2` (`5.248` linhas) foi capturado estritamente após o corte de treino de `2026-11-22 21:00 UTC`; `design` (`3.608` linhas) e `frais` (`3.655` linhas) têm SHA-256 fixado; pipelines de treino lançam `LeakError` em qualquer sobreposição de texto.
- **ICs bootstrap pareados agrupados por canal (`1.000` sorteios).** Como mensagens em um mesmo canal são correlacionadas, intervalos de confiança reamostram canais inteiros. Um candidato só entra em produção se todo o seu IC de 95% ficar abaixo de `0`.
- **Testemunhas vermelhas obrigatórias.** Todo portão offline de navegador e executor de benchmark precisa falhar primeiro em uma testemunha quebrada (ex.: `st2tw-b16` vs o mais fraco `base-b16` dá IC `[+0.0170, +0.0469]`; remover a cadeia de reserva deixa `620` testes unitários verdes e torna `translate-repli` vermelho).
- **Zero execuções descartadas e preços documentados.** Caminhos rejeitados (15 MLPs neurais, Passo A2, Gemini Nano, pré-conversão arabizi, remoção estreita de 5 caracteres Han) e preços documentados (cantonês lido como `zh-tw` subindo `25,1% -> 36,6%`) são publicados ao lado dos ganhos.

---

## 2. Guia do Usuário, Visão Visual, Configurações e Idiomas Suportados

### Como Funciona

1. **Instale a extensão** pela Chrome Web Store ou pelo Mozilla Add-ons e abra qualquer transmissão do Twitch (`www.twitch.tv`, `m.twitch.tv` ou `dashboard.twitch.tv`). Uma barra de status roxa no topo do chat confirma que ela está ativa.
2. **Leia no seu idioma.** Cada mensagem recebida ganha sua tradução logo abaixo no idioma do seu navegador em transmissões ao vivo, chat popout, embeds, visualização de moderador, gerenciador de transmissão, VODs e clipes.
3. **Responda no idioma do canal.** Digite uma resposta no seu próprio idioma. Uma prévia ao vivo acima da caixa de chat mostra a tradução no idioma da transmissão do canal (lido do Twitch via `gql.twitch.tv`). Pressione **Tab**, **Ctrl/Cmd+Enter** ou clique na prévia para inseri-la na caixa.

Se você também usa **7TV** ou **BetterTTV**, **Tab** completa primeiro um emote e só insere a tradução quando o autocompletar não teve nada para completar. **Ctrl/Cmd+Enter** e o clique na prévia sempre inserem a tradução.

### Visão Visual da Interface Publicada

| O chat, traduzido conforme rola | O popup da barra de ferramentas |
|---|---|
| <img src="../../screenshots/chat.png" alt="Chat do Twitch onde cada mensagem em espanhol traz uma tradução em inglês logo abaixo, com a barra de status da extensão acima da lista" width="380"> | <img src="../../screenshots/popup.png" alt="O popup da extensão com idioma de destino, estilo de exibição, configuração da prévia ao escrever e a sequência de provedores" width="380"> |

| O que você digita, antes de enviar | Escolha um idioma ou deixe escolher por você |
|---|---|
| <img src="../../screenshots/compose.png" alt="A caixa de digitação contendo uma mensagem em inglês, com uma prévia acima mostrando a versão em espanhol que será enviada" width="380"> | <img src="../../screenshots/languages.png" alt="Uma grade pesquisável de bandeiras e nomes de idiomas, com o idioma do próprio canal em primeiro lugar" width="380"> |

*As quatro capturas de tela e o GIF do topo são gerados diretamente da compilação publicada (`node test/e2e/store-shots-fixture.mjs --gif`) em uma sala de chat sintética com apelidos inventados e traduções locais simuladas, de modo que nenhum espectador real aparece neste repositório.*

### Matriz de Recursos Principais

- **43 idiomas de ponta a ponta:** tradução do chat e toda a interface da extensão (opções, popup, barra do chat, motivos de pulo) nos 43 idiomas, incluindo layouts da direita para a esquerda (árabe, hebraico, persa) e variantes regionais separadas (`pt-BR` vs `pt-PT`, `zh-CN` vs `zh-TW`, cantonês `yue`).
- **Todas as 7 superfícies de chat do Twitch:** transmissão ao vivo, chat popout, chat de player incorporado (`all_frames: true`), visualização de moderador, gerenciador de transmissão do criador, replays de VOD e replays de clipes em `www.twitch.tv`, `m.twitch.tv` e `dashboard.twitch.tv`, com ou sem 7TV, BTTV e FFZ instalados.
- **Proteção de emotes mesmo sem 7TV/BTTV/FFZ instalados:** busca nomes de emotes globais e do canal em `7tv.io`, `api.betterttv.net` e `api.frankerfacez.com` para mantê-los intactos tanto em traduções recebidas quanto nos rascunhos de escrita.
- **Ciente da moderação:** quando um moderador apaga uma mensagem, aplica timeout ou bane um usuário, a tradução anexada é removida junto.
- **Quatro estilos de exibição:** **Abaixo** (padrão recomendado), **Na linha**, **Substituir** ou **Ao passar o mouse** (zero chamadas de rede até apontar para a linha).
- **Controles por canal sem recarregar:** pause um canal pela barra do chat sem afetar outros; o modo opcional **"Traduzir um canal só depois de ativá-lo na barra"** deixa todo canal novo sem tradução até você ativá-lo na aba; trocas de canal em SPA e atualizações da extensão mantêm abas abertas traduzindo via `chrome.scripting`.
- **Filtros granulares e visual nativo:** ignora bots padrão do Twitch (`StreamElements`, `Fossabot`, `Moobot`, `Streamlabs`, `Nightbot`), silencia usuários ou canais, oculta palavras-chave bloqueadas de palavra inteira, filtra por **Idiomas de origem permitidos** (exibindo selo de filtro quando `>= 3` das últimas `10` linhas são retidas), aplica **Glossário** de substituições e segue automaticamente o tema escuro ou claro do Twitch.
- **Navegadores:** Chrome, Brave, Edge (`>= 111`, Tailwind 4 `color-mix()` / `lab()`) e Firefox (`>= 128`: versões anteriores rejeitam a declaração de coleta de dados do manifesto).

### Referência de Configurações (6 Abas + Atalhos de Teclado)

Clique no ícone de engrenagem na barra do chat, ou clique com o botão direito no ícone da barra de ferramentas e escolha **Opções** (abre em **Exibição**; cada alternância é aplicada imediatamente):

| Aba / Superfície | Controles e Comportamento |
|---|---|
| **Exibição** | Idioma de destino da leitura, estilo de exibição (**Abaixo**, **Na linha**, **Substituir**, **Ao passar o mouse**), **Manter o texto original visível** e **Mostrar selo do idioma de origem**, **Tamanho do texto**, **Espaçamento entre linhas**, **Fonte**, **Cor de destaque**, **Tema do chat** (**Seguir o Twitch**, **Sempre escuro**, **Sempre claro**), **Prévia ao escrever**, ação ao clicar e modo automático ou **"Traduzir um canal só depois de ativá-lo na barra"**. |
| **Provedores** | Ordem de prioridade de mecanismos por arrastar e soltar com status ao vivo (pronto/em pausa) por mecanismo, estratégia (**Primeiro na nuvem, dispositivo se precisar (recomendado)** [padrão], **Primeiro no dispositivo, nuvem se precisar**, **Somente no dispositivo (nada é enviado online)**), **Chave de API** do DeepL somente local, **E-mail de contato (opcional)** local para o MyMemory (`5.000 -> 50.000` palavras/dia) e URL `https://` de **Instância do Lingva** própria opcional. |
| **Filtros** | Opção **Ignorar bots do chat**, **Usuários bloqueados**, **Canais permitidos (traduzir só neles)** e **Canais bloqueados** (canais excluídos mostram `"Não traduzido aqui"` em live, popout, mod view e VODs), **Ocultar mensagens que contenham** (palavras inteiras), seletores de **Idiomas de origem permitidos** e **Glossário** de substituições. |
| **Avançado** | **Máximo de entradas no cache** do IndexedDB (`15.000` padrão) e **Manter traduções por (horas)** (`72 h`), **Traduções simultâneas**, **Limite por canal (req/min)** e **Backup** com **Exportar configurações** / **Importar configurações** em JSON (exclui estritamente chave DeepL, e-mail do MyMemory, URL do Lingva e consentimento de estatísticas de uso; os canais pausados e o idioma de cada canal estão no arquivo). |
| **Atividade** | Contadores ao vivo (mensagens traduzidas, vindas do cache, divisão por provedor, idiomas vistos no chat) e **"Ler decisões"**, um buffer circular de 50 entradas explicando por que cada linha recente foi traduzida ou deixada como está. |
| **Sobre** | Versão instalada, visão geral de ponta a ponta da tradução, opção **Compartilhar estatísticas de uso anônimas** e links em **"A pesquisa por trás disso"** para os repositórios públicos de pesquisa. |
| **Teclado e Barra** | `Alt+Shift+T` alterna a tradução do chat (evitando deliberadamente `Alt+T`, que é o modo teatro do Twitch); `Alt+W` alterna a prévia ao escrever. O botão de idioma na barra de ação abaixo da caixa de mensagem escolhe seu idioma de escrita; a barra superior escolhe seu idioma de leitura. |

### Todos os 43 Idiomas Suportados

| Família de Escrita | Idiomas Incluídos (Chat + Interface Completa) | Tratamento Regional / de Escrita |
|---|---|---|
| **Latino (27)** | Inglês (`en`), francês (`fr`), espanhol (`es`), português (`pt-PT`), português do Brasil (`pt-BR`), alemão (`de`), italiano (`it`), holandês (`nl`), polonês (`pl`), sueco (`sv`), tcheco (`cs`), eslovaco (`sk`), romeno (`ro`), turco (`tr`), vietnamita (`vi`), indonésio (`id`), finlandês (`fi`), norueguês (`no`), dinamarquês (`da`), húngaro (`hu`), catalão (`ca`), esloveno (`sl`), estoniano (`et`), lituano (`lt`), letão (`lv`), malaio (`ms`), filipino (`tl`) | `pt-BR` e `pt-PT` mantidos distintos; variantes sem acento e romanizadas de chat treinadas no `st3all-lin`; 42 de 43 localizados nas fichas das lojas. |
| **CJK / Han (4)** | Japonês (`ja`), chinês simplificado (`zh-CN`), chinês tradicional (`zh-TW`), cantonês (`yue`) | Tabelas OpenCC `506` Trad + `592` Simp + `151` JP-only, Bopomofo (`U+3105..U+312F`), prior de fluxo com decaimento exponencial e contador de fluxo cantonês. |
| **Cirílico (3)** | Russo (`ru`), ucraniano (`uk`), búlgaro (`bg`) | Separação por letras exclusivas (`і, ї, є, ґ` para `uk`; vogal `ъ` + cópula para `bg`); cirílico mongol (`ө, ү`) explicitamente isolado do russo. |
| **Árabe / RTL (3)** | Árabe (`ar`), hebraico (`he`), persa (`fa`) | Layout RTL completo (`dir="auto"`, `unicode-bidi: isolate`), suíte de portões RTL em 43 idiomas (`audit-rtl`, `audit-surfaces-rtl`), separação de letras persas (`پ چ ژ گ ک ی`) após cerca do urdu, detecção de arabizi `[3579]`. |
| **Outras Não Latinas (6)** | Coreano (`ko`), tailandês (`th`), hindi (`hi`), grego (`el`), bengali (`bn`), tâmil (`ta`) | Jamo coreano isolado tratado; aumento sintético de hinglish e bengali em alfabeto latino no `st3all-lin`; `ko/th/el/he` atingem 100% de acurácia em sondas de texto curto. |

### Instalação (Lojas e Zip Manual de Release)

- **Recomendado (atualização automática):** [Chrome, Brave, Edge (Chrome Web Store)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib) | [Firefox (Mozilla Add-ons)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
- **Instalação manual a partir de um zip de Release do GitHub:** baixe `twitch-chat-translator-*-chromium.zip` ou `*-firefox.zip` em [Releases](https://github.com/kilworks/twitch-chat-translator/releases/latest) e extraia o arquivo.
  - **Chrome / Brave / Edge (111+):** abra `chrome://extensions`, ative o Modo do desenvolvedor, clique em **Carregar sem compactação** e selecione a pasta extraída.
  - **Firefox (128+):** abra `about:debugging#/runtime/this-firefox`, clique em **Carregar extensão temporária** e escolha `manifest.json` (o Firefox remove extensões temporárias ao reiniciar).
  - *Observação:* desative a cópia da loja ao rodar uma cópia sem compactação para não traduzir linhas duas vezes. Compilações manuais consultam o GitHub Releases no máximo uma vez a cada 6 horas para exibir um selo de atualização no ícone da barra de ferramentas.

---

## 3. Índice Geral de Conjuntos de Dados Empíricos, Estudos e Sondas

Cada regra de detecção, filtro, peso de modelo e salvaguarda DOM no Twitch Chat Translator é respaldada por dados empíricos indexados nos repositórios públicos da organização `kilworks`:

| # | Estudo / Conjunto de Dados | Repositório Público de Origem | Escopo e Tamanho Exato da Amostra | Medição Exata Principal | Veredito / Impacto Publicado |
|---|---|---|---|---|---|
| 01 | **Sessão ao Vivo em Espanhol (8,5 h)** | `kick-translator-research` (`14.1`) | `804` mensagens únicas, 1 canal ao vivo, `8,5 h` | Mediana **15 chars**, **61%** `<20` chars, **67%** MAIÚSCULAS, **28%** 1 palavra; `213/234` pulos = repetições do mesmo usuário | Definiu as restrições centrais de brevidade e repetição |
| 02 | **Auditoria de Ruído e ReDoS do PR #37** | `kick-translator-research` (`E 4.121, 4.126`) | `15.155` linhas ao vivo (`31` idiomas) + `16.060` linhas distintas | **7,1%** de caracteres sem conteúdo; capturou **ReDoS de 18 minutos** em uma linha de 73 `K`s (corrigido e verificado em `12.093.235` strings) | Entregou removedor de ruído + regex de risada imune a ReDoS |
| 03 | **Bench Multilíngue de Chat #1 (`dev`/`heldout`)** | `kick-translator-research` e `kct-detection-langue` | `14.728` brutas -> `2.000` estratificadas (`1.007` dev / `993` heldout, `711` / `700` concordantes); 2 anotadores cegos (**kappa 0.960**) | Alternância de código **4,6%** (`91/2.000`); erro confiante **0,4%** (`3/700`); `franc` bruto errou **116/700** -> Chrome `i18n` **15**, Firefox **26** | Ancorou função de custo LID, calibração e reserva `i18n` |
| 04 | **Bench de Chat #2 de Idiomas Mais Raros** | `kick-translator-research` (`E 4.126`) | `963` linhas (`921` concordantes, `580` nos-43, `95` fora-dos-43; **kappa 0.950**) | Confiante **246** acertos / **331** silêncios / **3 (0,5%)** erros contra **93** erros brutos | Confirmou piso de precisão em idiomas de poucos recursos |
| 05 | **Matriz Tatoeba de 42 Idiomas** | `kct-detection-langue` (`docs/data.json`) | `5.040` frases (`42` idiomas x `120`) | `master` **82,34%** (`4.150/5.040`, `497` erros brutos) -> `st3all-lin` **98,21%** (**39** erros brutos, **-92%**) | Benchmark de regressão fixado na suíte Vitest |
| 06 | **Corpus Não Rotulado Twitch + Kick (E9)** | `kct-detection-langue` (`journal.md`) | `1,7M+` linhas brutas (`740.386` IRC anônimo do Twitch + `249.859` Kick no instantâneo, `45` idiomas) | Só Twitch `st-twitch-b16` cortou custo dev para **0.2752** (provando generalização entre plataformas); combinado `lid-st3all` = `4.098.036` linhas de treino | Treinou o `st3all-lin.bin` publicado (`3,01 MB`) |
| 07 | **Veredito LID Pós-Corte (`test2`)** | `kick-chat-translator` (`docs/language-identification.md`) | `5.974` linhas coletadas após `2026-11-22 21:00 UTC` -> **5.248** concordantes, **1.020** canais, `30` idiomas | Custo no SW publicado: Brave **0.6261 -> 0.2629 (-58,0%)**, Chrome **0.4941 -> 0.2538 (-48,6%)**, Firefox **0.4723 -> 0.2680 (-43,3%)** | Publicado no TCT `v1.4.0` e KCT `v3.9.0` (`content.js` **-40,4%**) |
| 08 | **Varredura de 15 MLPs Neurais (`LID2`)** | `kct-detection-langue` + InstaBox | `15` treinos (`d32/64`, `h128/256`, `lr 0.0005..0.03`) em 3 ondas | Melhor MLP `st3all-lr003-d32-h128` perdeu no `test2`: simples **+0.0219** pior (`0.2871 vs 0.2652`), adaptado IC `[-0.0049, +0.0181]` | **Rejeitado**; linear `st3all-lin` mantido |
| 09 | **Auditoria de Deriva LID em Canais Longos** | `kct-detection-langue` (`REVUE.md` §8) | `313.989` linhas não rotuladas em `2.050` canais | Contradição contra modelo simples sobe **0,09% -> 1,76% -> 3,65% -> 5,20% -> 7,17%** após `1.000` linhas seguras | **Adiada** a adaptação LID por canal apesar do placar `0.188` |
| 10 | **Sondas Google `sl=auto` e `sl` Forçado** | `twitch-chat-translator-request` (`summary.txt`, `summary2.txt`) | `780` frases curtas (2-7 chars) + `354` requisições pareadas `single`/`multi`/`forced` | ZH Trad sem marca -> **98,7%** `en` (`148/150`), marcado -> **100%** `en` (`60/60`), Yue -> **66,7%** `en` (`40/60`); lote == individual `354/354` | Provou causa raiz M1 de exclusão silenciosa (`318 -> 0` quedas TCT) |
| 11 | **Caso 001 Han no TCT e Listas OpenCC** | `twitch-chat-translator` (`docs/han-detection.md`) e `*-request` | `design` TCT (`3.581` linhas, `1.091` vereditos), `frais` (`3.655` linhas Twitch), `~340.000` linhas Han, `ds3`/`ds4` | Quedas EN no `design` TCT **318 -> 0** (custo pareado `-15.81`, `+213 B` gzip); tabelas `506/592/151`: TW **+18,5 pp**, CN **+44,6 pp**, JP->JP **+16,8 pp**, vazamento JP **1,13% -> 0,73%** | Publicado no TCT `v1.2.0` (`+351 B` prior de fluxo TCT); Passos A1, A2 e B rejeitados |
| 12 | **Prior de Fluxo de Canal Twitch e Contador Yue** | `twitch-chat-translator` (`docs/han-detection.md`) | `83` canais Twitch (`47.578` linhas Han) + `31` unidades ZH Twitch (`109.916` linhas) + `100 x 300` fluxos Yue | Prior **95,6-99,7%** presente, **100%** preciso (`0,014 us/linha`); `yue <= 0,4%` em todas as `31` unidades mandarim do Twitch; pulos Yue **36,7% -> 0,1%** | Publicado no TCT `v1.2.0` |
| 13 | **Auditoria de Paridade de Regras em 46.935 Linhas do Twitch** | `twitch-chat-translator` (`CHANGELOG.md` `v1.3.0`) | `46.935` linhas rotuladas + `2.900` linhas de retentativa + `170` linhas MAIÚSCULAS | Respostas erradas confiantes **375 -> 313 (-16,5%)**; retentativas desnecessárias **598 -> 310 (-48,2%)**; MAIÚSCULAS **104 vs 32** | Publicado no TCT `v1.3.0` |
| 14 | **Avaliações de Qualidade MQM Multimotor** | `kick-translator-research` (`13.2`, `E 4.122..4.126`) | Google (`686`), MyMemory (`685`), Chrome Translator (`454`), Gemini Nano (`154` difíceis); 2 juízes cegos (kappa `0.73-0.81`) | Penalidade/linha: Google **0.90/1.30** < Chrome **1.38** < MyMemory **2.34** < Gemini Nano **2.82**; auto-SL errado **6.75 -> 0.87** | Inverteu padrão para `cloud-first` (`v1.2.0`); rejeitou Gemini Nano |
| 15 | **Auditoria de Exclusividade OpenSubtitles** | `kick-translator-research` (`E 4.123, 4.127`) | `1.329` regras em `42` idiomas (`316` sinalizadas, kappa `0.626`) | Apenas `3/6` remoções propostas passaram na barra congelada (`niy, dat, miks`: erros `11 -> 7`) | Afiou tabela de regras sem regressões |
| 16 | **Censo de Emotes 7TV / BTTV / FFZ** | `twitch-chat-translator` (`docs/STREAM-LEXICON.md`) | `359` canais ao vivo (`119` com conjuntos 7TV), **21.135** emotes; conjuntos globais: 7TV `45`, BTTV `65`, FFZ `23` | `4.930` emotes em `>=3` canais, `1.145` em `>=10`; emotes soltos corrompidos **44%** pelo Google; marcador `[n]` sobrevive **99/100** | Guiou o escudo de emotes em `twitchApi.ts` e a restauração de marcadores |
| 17 | **Sondas de Execução, Heap, Despejo e Privacidade** | `kick-translator-research` (`appendix/D-scripts`, `32` sondas) | Custo DOM `600` linhas, heap GC `1.200` msgs, início a frio e despejo de worker em `5` rodadas, `8` formatos de URL | Linha **0,2 ms p50**, frio **278 ms**, despejo **+35 ms (0/5 perdidas)**, queda de heap **0.09**; capturou brecha `6/8` em URLs e vazamentos de segredos em `storage.sync` | Todas as correções de segurança e execução publicadas (`v1.1.2`, `v1.4.1`) |
| 18 | **Telemetria GA4 Opt-In e Lojas ao Vivo** | `origin/stats` (`stats.png`, `users.json`) | `588` usuários totais nas lojas (`208` TCT `+48/sem` + `380` KCT), `300,0k` linhas opt-in/7d (`2026-12-19`) | TCT `47,6k` linhas/7d (Google **78%**, Cache **19%**, Outros **3%**); navegadores: Chrome **40%**, Firefox **37%**, Brave **13%**, Edge **10%** | Valida ROI do cache e paridade de primeira classe no Firefox |

---

## 4. Identificação de Idioma no Dispositivo: De `franc-min` a `st3all-lin` (3,01 MB Int8)

![Fronteira de Identificação de Idioma no Dispositivo: st3all-lin vs franc-min e Varredura de 15 MLPs Neurais](../../figures/fig1_lid_browser_frontier.png)
*Figura 1: (a) Custo de erro assimétrico no conjunto separado `test2` (`5.248` linhas concordantes, `1.020` canais) no Brave, Chrome e Firefox: o `st3all-lin` publicado reduz o custo de erro em 58,0%, 48,6% e 43,3%, respectivamente. (b) Fronteira de tamanho do modelo versus custo simples em dev ao longo das iterações lineares, `fastText lid.176.ftz`, a rodada `st-kick-b16` envenenada por hinglish e todos os 13 MLPs neurais rejeitados na varredura de 15 execuções na InstaBox.*

### 4.1 Por que o `franc-min` Bateu em um Muro

O `franc-min` embarca perfis de trigramas para apenas **4 sistemas de escrita** (latino, cirílico, árabe, devanágari; `66` perfis ao todo), mapeando `16 de 20` escritas diretamente para um único idioma. No chat ao vivo (`61%` abaixo de 20 caracteres), ele falhava de três formas cumulativas:

- **Piso de erro alto:** **24%** de erro bruto no Tatoeba (**29%** em linhas curtas), **17%** de erros (`121/711`) em chat real dev e **1.068** respostas erradas brutas no `test2` (caminho Brave).
- **Imposto pesado no script de página:** o `franc-min` ocupava `174.824 B` dentro de `content.js`, empurrando o pacote injetado para `269.928 B` em cada aba do Twitch e iframe incorporado.
- **Quedas silenciosas fora do inglês:** em uma auditoria de quedas silenciosas de 663 pares, **11 de 663 (1,7%)** pares foram suprimidos por engano como "já está no seu idioma", todos os 11 em destinos fora do inglês (`fr 4`, `pt 3`, `de 2`, `es 1`, `id 1`). Aparar idiomas não mapeados do `franc-min` liberou `0` bytes e transformou silêncios (`11 -> 1`) em respostas erradas (`13 -> 17`).

### 4.2 Função de Custo Assimétrico (Pré-Registrada Antes do Treino)

A métrica Macro-F1 trata um silêncio inofensivo da mesma forma que apagar uma mensagem que o espectador queria ler. `tools/lid/cost.py` avalia cada candidato em **9 leitores simulados** (8 idiomas de destino padrão `fr, es, pt, de, en, ru, tr, ar` com `ignoreEnglish` ativado, mais 1 leitor em francês com lista de idiomas permitidos `{en, es, pt}`) usando pesos fixos:

| Resultado | Peso | Consequência Operacional |
|---|---:|---|
| Mensagem apagada por engano (pulo de mesmo idioma, `ignoreEnglish` ou descarte por lista permitida) | **10.0** | O espectador nunca vê uma tradução esperada (restrição rígida: **0** aumento permitido por leitor/navegador) |
| Idioma de origem (`sl`) errado forçado no motor na nuvem | **5.0** | Corrompe a tradução (ex.: MQM salta `1.02 -> 6.75` com `sl` errado) |
| Selo de bandeira de idioma errado exibido (sem exclusão) | **1.0** | Ruído visual menor na interface |
| Linha fora da lista de permitidos mantida (somente leitor com lista) | **1.0** | Tradução extra indesejada |
| Silêncio (`undefined`, nuvem autodetecta ou devolve igual) | **0.5** | Reserva segura; a nuvem resolve |

### 4.3 Arquitetura Binária `LID1` (`public/lid/st3all-lin.bin`)

A arquitetura vencedora é uma regressão logística multinomial com hashing treinada com Adam preguiçoso (`lr = 0.2`, `epochs = 2`, tamanho de lote `8.192`, suavização de rótulos `0.1`, NumPy puro) sobre **`4.098.036`** linhas de treino (`2.299.821` frases aumentadas do Tatoeba com remoção de acentos NFD e romanização sintética de hindi/bengali, mais `~359.643` linhas pseudo-rotuladas do Twitch e Kick repetidas `5x`, limitadas a `30.000`/idioma, com exclusão estrita via `LeakError` de textos de dev, teste separado e benchmark Tatoeba). Em destaque, treinar apenas no IRC anônimo do Twitch (`st-twitch-b16`, pool bruto de `740k`, zero sobreposição de canais com o dev do Kick) reduziu o custo dev de `0.3058` para `0.2752`, provando generalização entre plataformas.

**Extração de características (`src/shared/lid/model.ts`):**
`NFKC -> minúsculas -> URLs para ' u ' -> dígitos [0-9] para '0' -> sequências de 3+ caracteres idênticos para 2 -> colapsar espaços -> truncar em 256 codepoints Unicode -> preencher com espaços -> extrair todos os 1-a-4-gramas de caracteres + palavras inteiras com prefixo "w:" -> hash FNV-1a 32-bit & 65535`.

**Layout binário exato (`3.014.974` bytes, idêntico byte a byte ao KCT via `sister.txt`):**

```text
Offset       Size (bytes)  Field
--------------------------------------------------------------------------
0x00000000             4   Magic ASCII 'LID1'
0x00000004             4   uint32 LE buckets = 65,536 (2^16, potência de 2 validada)
0x00000008             4   uint32 LE classes = 42
0x0000000C             4   float32 LE temperature = 0.533974 (ajustada por NLL no dev par)
0x00000010           130   42 rótulos ISO de classe UTF-8 com prefixo de tamanho
0x00000092           168   float32 LE bias[42]
0x0000013A       262,144   float32 LE scale[65,536]  (por bucket max(|W[b]|) / 127)
0x0004013A     2,752,512   int8 weight[65,536 * 42]  (visão Int8Array sem cópia)
0x002E013A             4   uint32 LE checksum FNV-1a 32-bit (0x3e61590f)
--------------------------------------------------------------------------
Total          3,014,974   bytes (3,01 MB binário bruto, zero base64, zero WAR)
```

- **Carregamento sob demanda no SW (`src/background/lid.ts`):** carregado uma vez na primeira mensagem IPC `lid.detect` via `fetch(chrome.runtime.getURL('lid/st3all-lin.bin'))` (`37 ms` de decodificação, `+15 MB` de heap no SW). Qualquer divergência de cabeçalho mágico, limites ou checksum falha de forma aberta para `undefined`.
- **Velocidade:** **0,013 ms p50**, **0,044 ms p95**, **0,088 ms p99** por linha (Node 22; `~0,03 ms` em média contra meta de `0,3 ms` p95).
- **Corte de pacote (`v1.4.0`):** remover o `franc-min` e seu mapa ISO-639-3 de 70 linhas reduziu `dist/assets/content.js` de **`269.928 B` para `160.989 B` (`-40,4%`)**, economizando `~109 KB` em cada aba do Twitch e iframe incorporado.

### 4.4 Progressão Completa dos 14 Modelos de Benchmark (Tatoeba, Dev e `test2`)

| Modelo | Arq / Tamanho Bruto | Linhas de Treino | Tatoeba (5.040) | Acur. Dev (711) | ECE Ímpar (Bruto -> Cal) | Dev Simples (3 Caminhos) | `test2` Simples (Brave / Chrome / FF) | `test2` Adaptado (Brave / Chrome / FF) |
|---|---|---:|---:|---:|---|---:|---|---|
| `master` (`franc-min`) | Regras + trigramas | - | 82,34% | - (121 erros) | - | 0.4647 | 0.6261 / 0.4941 / 0.4723 | - |
| `fastText lid.176.ftz` (ref) | WASM quantizado (917 KB) | Externo | - | 79,5% | - | 0.3900 | - (CC BY-SA, rejeitado) | - |
| `base-b14` (E1) | Linear `2^14` (~754 KB) | 1.913.279 | 97,48% | 84,53% | 0.193 -> 0.035 | - | - | - |
| `base-b15` (E3, demo público) | Linear `2^15` (1,51 MB) | 1.913.279 | 97,90% | 85,09% | 0.207 -> 0.032 | 0.3425 | 0.459 / 0.472 / 0.472 *(det 0.5, sem sl)* | - |
| `base-b16` (E1b) | Linear `2^16` (3,01 MB) | 1.913.279 | 98,15% | 85,23% | 0.205 -> 0.017 | 0.3257 | 0.3637 / 0.3641 / 0.3724 | 0.2209 / 0.2184 / 0.2273 |
| `acc-b15` (E8a) | Linear `2^15` (1,51 MB) | 2.237.422 | 98,10% | 84,25% | 0.178 -> 0.028 | 0.3380 | - | - |
| `accrom-b16` (E8) | Linear `2^16` (3,01 MB) | 2.299.821 | 98,17% | 87,76% | 0.205 -> 0.022 | 0.3058 | - | - |
| `st-kick-b16` (E9b, só Kick) | Linear `2^16` (3,01 MB) | 2.366.076 | 98,41% | 88,75% | 0.191 -> 0.027 | 0.3310 *(regrediu)* | - *(ruído hinglish `en-IN`)* | - |
| `st1-b16` (E9a, Kick+Twitch) | Linear `2^16` (3,01 MB) | 2.443.616 | 98,06% | 89,31% | 0.199 -> 0.029 | 0.2841 | - | - |
| `st-twitch-b16` (E9b, Twitch) | Linear `2^16` (3,01 MB) | 2.513.026 | 98,45% | 89,17% | 0.194 -> 0.016 | 0.2752 | - *(zero sobreposição Kick)* | - |
| `st2tw-b16` (ref Onda 1) | Linear `2^16` (3,01 MB) | 3.833.466 | 98,00% | 90,30% | 0.180 -> 0.030 | 0.2605 | 0.2789 / 0.2778 / 0.2958 | 0.1867 / 0.1855 / 0.1994 |
| `nn-b16-d32-h128` (E7) | MLP d32 h128 (2,40 MB) | 1.913.279 | 98,29% | 83,26% | 0.119 -> 0.042 | 0.4100 | - *(superconfiante, rejeitado)* | - |
| `st3all-lr003-d32-h128` (melhor MLP) | MLP d32 h128 (2,40 MB) | 4.098.036 | 96,98% | 90,30% | 0.159 -> 0.024 | 0.2287 | 0.2835 / 0.2806 / 0.2970 *(perdeu +0.022)* | 0.1966 / 0.1934 / 0.2025 *(IC cruza 0)* |
| **`st3all-lin` (PUBLICADO SW + guardas)** | **Linear `2^16` (3,01 MB)** | **4.098.036** | **98,21% (-92% err)** | **90,72%** | **0.170 -> 0.035** | **0.2108** | **0.2629 / 0.2538 / 0.2680** | **0.1878 / 0.1873 / 0.1970** *(adiado)* |

ICs bootstrap exatos de 95% agrupados por canal do `st3all-lin` publicado contra o `franc-min` legado em `test2` (`5.248` linhas, `1.020` canais; relatório completo em [kick-chat-translator/docs/language-identification.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/language-identification.md)):
- **Brave (`none`):** `0.6261 -> 0.2629` (**-58,0%**, IC `[-0.3986, -0.3263]`; respostas erradas brutas **`1.068 -> 155`**, `-85,5%`).
- **Chrome:** `0.4941 -> 0.2538` (**-48,6%**, IC `[-0.2727, -0.2086]`; exclusões erradas **`749 -> 323`**, `-56,9%`).
- **Firefox:** `0.4723 -> 0.2680` (**-43,3%**, IC `[-0.2303, -0.1788]`; exclusões erradas **`555 -> 307`**, `-44,7%`).

![Salto de Acurácia em 42 Idiomas no Tatoeba e Calibração de Confiabilidade com Temperatura](../../figures/fig2_lid_tatoeba_and_calibration.png)
*Figura 2: (a) Salto pareado de acurácia nos 18 idiomas mais difíceis do Tatoeba (`5.040` frases, `120`/idioma) a partir de `kct-detection-langue/docs/data.json`: indonésio e eslovaco sobem +53 pp cada (`41,7% -> 95,0%`), finlandês +48 pp (`51,7% -> 100,0%`), enquanto malaio -> indonésio (`40/120`) segue como o par mais difícil. (b) Calibração com escalonamento de temperatura em chat real (`dev`, `711` linhas): na faixa publicada `p >= 0.90` (`n = 460`), a confiança média prevista (`97,7%`) coincide com a acurácia observada (`97,2%`) com diferença de 0,5 pp. Detalhe interno: custo em dev versus limiar `det`, mostrando por que manter `sl` ativado é essencial no Firefox.*

### 4.5 A Cascata de Detecção em 6 Etapas (`src/content/langDetect.ts`)

1. **`detectByLookup(trimmed)` (zero IPC):** sistemas de escrita exclusivos determinísticos, diacríticos e palavras curtas validadas. Nunca sobrescrito pelo modelo nem pela API do navegador.
2. **`detectPreModel(trimmed)` (zero IPC):** marcadores romanizados RU/EL/JA, arabizi (`[3579]`), cumprimentos de chat em árabe, risadas curtas e `PENCHANTS` (alimenta `detectLanguage`, mantém `confidentLanguage` silencioso).
3. **`estHinglish(trimmed)` (zero IPC):** retorna `undefined` em vez de rotular hinglish erroneamente como inglês ou hindi.
4. **`shouldSkipLid(trimmed)` (zero IPC):** isola o cirílico mongol (`[өү]` ou `MOTS_MONGOLS`), linhas com `< 2` letras não diacríticas e linhas compostas apenas de Han (`^\p{Script=Han}+$`, tratadas pelas tabelas OpenCC + prior de fluxo da Seção 5).
5. **`st3all-lin` no service worker (IPC `lid.detect`, cache `LID_MEMO` de 512 entradas sem distinção de maiúsculas + deduplicação em voo):** aceita vereditos apenas em `p >= 0.90` tanto para `LID_DET_THRESHOLD` quanto para `LID_SL_THRESHOLD`.
6. **Reserva `chrome.i18n.detectLanguage` (`detectLanguageWithBrowser`, `BROWSER_MEMO` de 512 entradas):** executa apenas quando `confidentLanguage` ainda é `undefined` (Chrome/Firefox; ausente no Brave). Um veredito confiável do navegador vence; caso contrário, um palpite só prevalece se a primeira escolha do navegador concordar.

---

## 5. Resolvendo a Ambiguidade da Escrita Han: Simplificado, Tradicional, Japonês e Cantonês

![Resolvendo a Ambiguidade da Escrita Han: Tabelas OpenCC, Prior de Fluxo e Contador Cantonês](../../figures/fig3_han_script_and_prior.png)
*Figura 3: (a) Acurácia em teste separado sobre `~340k` linhas somente em Han (`docs/han-detection.md`): substituir listas manuais `45/45` por `506` tradicionais, `592` simplificados e `151` caracteres exclusivos do japonês derivados de dados eleva a revocação da China Continental em +44,6 pp, de Taiwan em +18,5 pp e do Japão em +16,8 pp, enquanto reduz o vazamento de japonês como chinês de `1,13% -> 0,73%` (ao preço documentado em laranja de linhas em cantonês lidas como tradicional subindo `25,1% -> 36,6%`). (b) Linhas ocultas em `design` (`3.608` linhas, `3.140` vereditos salvos): exclusões para leitores em inglês caem `35,5% -> 0,5%` e exclusões para leitores em chinês em salas japonesas caem para `0,0%`. (c) Contador de fluxo cantonês em `100 x 300` linhas simuladas separadas: linhas cantonesas puladas caem `36,7% -> 0,1%` com `0%` de ativação falsa nos controles de Taiwan e China Continental.*

### 5.1 Anatomia de Causa Raiz Originada de Pedidos de Usuários do Twitch (Caso 001 e Caso 002)

Toda a linha de pesquisa sobre escrita Han começou como **Caso 001** em [twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request) depois que espectadores do Twitch relataram mensagens chinesas e japonesas contendo apenas caracteres Han desaparecendo silenciosamente ou sendo traduzidas no idioma errado. A auditoria de `3.215.059` linhas brutas de chat (`237` arquivos, incluindo `14.253` Twitch `zh`, `9.347` Twitch `ja`, `259` Twitch `ko`, `21.592` Twitch desconhecido) e `frais` (`276` arquivos somente Twitch, `3.655` linhas distintas) expôs nove mecanismos:

- **M1 (Portão de veredito do motor):** o Google Translate (`sl=auto`) devolvia `detected = en` em **98,7%** do chinês tradicional sem marca (`148/150`) e **66,7%** do cantonês sem marca (`40/60`), fazendo a guarda pós-requisição apagar silenciosamente **318 de 1.091** linhas pontuadas de `design` no TCT (`306` ZH, `12` JA) para leitores em inglês.
- **M2 (Silêncio em linhas somente Han):** **66,4%** das linhas chinesas (`6.847/10.315`) contêm apenas caracteres Han contra **2,0%** das linhas japonesas (`989/48.954`, das quais `61,5%` têm `<= 2` chars). Nas tabelas legadas de 45 caracteres, **59,7%** das linhas chinesas e **98,7%** das japonesas somente Han ficavam indefinidas.
- **M3 (Faixa kana ampla demais `U+3040..U+30FF`):** `@menções` contendo kana classificaram errado **27 de 11.280 (0,24%)** linhas não japonesas (todas as 27 no Twitch) como `ja` seguro, e o ponto médio katakana (`U+30FB`) dentro de kaomojis `(・∀・)` disparava `confidentLanguage = ja`.
- **M4 (Vazamentos Unihan nas listas manuais legadas):** auditar o Unicode UCD 18.0.0 (`103.352` codepoints Han) mostrou que a antiga lista tradicional de 45 caracteres incluía **1** kanji jōyō japonês (`開`) e **17** kanji jinmeiyō, enquanto a lista simplificada de 34 caracteres incluía **2** kanji jōyō (`声`, `湾`).
- **M5 (Bopomofo ausente):** o Zhuyin (`U+3105..U+312F`, `U+31A0..U+31BF`) aparece em **0,79%** das linhas chinesas distintas (`80` linhas) e não era reconhecido.
- **M6 (Descartes por lista de permitidos):** uma lista de origem permitida `['zh']` descartava **52,9%** (`5.860/11.080`) das linhas chinesas do chat porque linhas tradicionais eram rotuladas `zh-tw` ou `undefined`.
- **M7 (Tetos das APIs de navegador):** `chrome.i18n.detectLanguage` (CLD3) marca qualquer string abaixo de **50 bytes UTF-8** (`< 17` caracteres Han) como não confiável e colapsa todas as variantes Han em `zh`. A API Web `LanguageDetector` é `undefined` no Brave e `unavailable` no Chrome 158 e Edge 158.

### 5.2 Verificação da Primeira Mudança no TCT (`docs/han-detection.md`) e Tabelas OpenCC Derivadas de Dados

Executar o próprio pipeline `parseChatContent` do TCT em `design` (`3.581` linhas pontuadas após descartar `27` linhas com `< 2` chars, `1.091` vereditos salvos) comprovou a guarda de veredito e a correção de menções/marcas antes de portar as listas OpenCC completas (`506` tradicionais + `592` simplificados + `151` Passo A2b exclusivos do japonês, substituindo os `175` caracteres do Passo A2 rejeitado):

| Medição TCT (`docs/han-detection.md`) | Linha de Base (`master` pré-PR #26) | Candidato Publicado | Delta Exato / IC 95% |
|---|---|---|---|
| Exclusões erradas de leitores EN no `design` TCT (`W`) | `318` (`306` ZH, `12` JA) | **0** | **-318** (custo pareado **-15.81**, IC `[-22.10, -9.82]`) |
| Exclusões de leitores JA em ZH / pistas erradas `S` no `design` TCT | `9` / `7` | **6** / **4** | custo pareado JA **-0.218**, IC `[-0.515, -0.003]` |
| Velocidade `design` TCT e gzip `content.js` (`PR #26`) | `12,3 us` med / `97.254 B` | `12,6 us` (`1.02x`) / `97.467 B` | `+213 B` gzip (`p95 35.1 -> 36.6 us`, `1.04x`) |
| Teste separado Taiwan (`1.889`) -> `zh-tw` (`PR #28`) | `59,3%` | **77,8%** | **+18,5 pp** (escrita errada `0% -> 0,16%`) |
| Teste separado China Continental (`4.505`) -> `zh` (`PR #28`) | `37,8%` | **82,4%** | **+44,6 pp** (escrita errada `0,27% -> 0,47%`) |
| Teste separado HK Escrito (`3.907`) -> `zh-tw` (`PR #28`) | `18,8%` | **34,8%** | **+16,0 pp** (`yue` inalterado `40,3%`) |
| Teste separado Japão (`16.209`) -> vazamento ZH (`PR #28`) | `1,13%` | **0,73%** | **-0,40 pp** |
| Novo `ds4` Japão (`29.301`, `>20` chars) -> `ja` (A2b) | `0,0%` | **16,77%** | **+16,77 pp** (`0,01%` TW, `0,00%` vazamento CN/Yue) |
| Chat real Twitch declarado ZH (`33.852` linhas) -> silêncio | `62,9%` | **46,3%** | **-16,6 pp** (`0,1%` rotuladas `ja` pelo A2b) |
| Tatoeba TCT `confidentLanguage` / Trad-como-Simp | `3.731` certos / `15` erros | **3.770** certos / **4** erros | **+39** certos, **-73%** erros Trad-como-Simp |

*Preço honesto documentado:* expandir marcadores tradicionais elevou linhas cantonesas classificadas como `zh-tw` de `25,1%` para `36,6%` (`yue` permaneceu estável em `52,0%`), razão pela qual o contador de fluxo cantonês foi projetado em seguida.

### 5.3 Prior de Fluxo de Canal do Twitch e Contador de Fluxo Cantonês (`src/content/streamPrior.ts`)

Como o Twitch declara apenas um único código de transmissão chinesa (`zh`: todas as `109.916` linhas chinesas coletadas do Twitch declararam `zh`, zero `zh-hk`) e `42%` das linhas japonesas somente Han são indecidíveis isoladamente, `streamPrior.ts` acompanha em memória um decaimento exponencial sobre respostas confiantes (`meia-vida = 200`, `mín = 30`, `>= 60%` de participação; nunca salvo nem enviado; `0,014 us/linha`; `+351 B` gzip no TCT, reiniciando automaticamente sempre que o `channel` da mensagem recebida muda):

- **Reprodução de canais do Twitch (`83` canais com `>= 200` linhas):** presente para **99,7%** das `4.773` linhas japonesas somente Han sem resposta e **95,6%** das `42.805` linhas chinesas, com **100,0%** de acurácia de família.
- **Linhas ocultas em `design` (`3.608` linhas, `3.140` vereditos salvos):** leitor em inglês em sala ZH `537 (35,5%) -> 8 (0,5%)`; leitor em chinês em sala JA `39 (2,01%) -> 0 (0,0%)`; leitor em japonês em sala ZH `14 (0,93%) -> 6 (0,40%)`.
- **Contador de fluxo cantonês:** em todos os **31** canais chineses do Twitch com `>= 50` linhas somente Han, a proporção `yue` ficou em `<= 0,4%` em toda sala de mandarim contra `~55%` em cantonês escrito. Com `limiar = 0.25` (`mín = 30`), fluxos simulados separados (`100 x 300` linhas/origem) cortaram os pulos de cantonês para leitores de chinês tradicional de **36,7% -> 0,1%** (HK escrito `33,1% -> 0,1%`, misto 50/50 `52,7% -> 4,5%`) com **0%** de falsos disparos em Taiwan (`69,7%` inalterado) e China Continental (`82,0%` inalterado).

---

## 6. Mecanismos de Tradução, Avaliações de Qualidade MQM e Modos de Falha dos Provedores

![Qualidade dos Motores (MQM) e Auditoria de Falhas na Autodetecção do Google](../../figures/fig4_google_verdict_and_mqm.png)
*Figura 4: (a) Penalidade ponderada MQM cega por linha (`25` crítico / `5` grave / `1` leve; kappa `0.73 a 0.81`) em 5 motores: o Google supera o Translator integrado no dispositivo do Chrome (`0.90 vs 1.38`), o MyMemory (`2.34`) e o Gemini Nano (`2.45 vs 2.82`), enquanto a autodetecção errada do Google dispara a penalidade para `6.75` (corrigida para `0.87` com `sl` forçado). (b) Auditoria controlada de `sl=auto` do Google (`780` frases curtas + `50` japonesas só em kanji): 100% do chinês tradicional marcado e 98,7% do não marcado retornam `en`.*

### 6.1 Cascata de Provedores, Cotas, Tempos Limite e Recuperação

Quatro motores na nuvem mais o tradutor integrado no dispositivo do Chromium são encadeados em ordem configurável pelo usuário. Chamadas simples expiram em **8 segundos**, lotes agrupados em **12 segundos** e esperas da página em **20 segundos**. Em erros ou limites `429`, o recuo exponencial (`min(10_000, 1500 * 2**(cf - 1))`, piso de `6 req/min/provedor` ou `24 req/min` nos 4) entrega as linhas imediatamente ao próximo motor e volta a tentar a ordem principal após **60 segundos**:

| Provedor | Chave / Configuração | Cota e Custo | Comportamento Medido e Papel |
|---|---|---|---|
| **Google Translate** | Nenhuma (padrão) | Gratuito, sem conta | Motor primário padrão (`cloud-first` desde `v1.2.0`). Menor penalidade MQM (`0.90` pareado / `1.30` base); endpoint em lote idêntico ao individual em `354/354` requisições pareadas. |
| **DeepL** | Chave de API própria (somente `storage.local`) | Conforme o seu plano DeepL | Melhoria opcional para pares europeus; `deeplSmartRouting` (**Guardar o DeepL para idiomas europeus**) gasta a cota do DeepL apenas nos pares em que ele supera os motores gratuitos. Nunca sincronizada nem exportada. |
| **MyMemory** | **E-mail de contato (opcional)** local | `5.000` palavras/dia anônimo -> **`50.000` palavras/dia** com e-mail | Reserva gratuita (`2.34` de penalidade MQM, `29,3%` graves; polonês mais difícil em `3.75`). Bug de recusa de mesmo idioma (`137/399` linhas francesas) corrigido na `v1.3.0`. |
| **Lingva** | URL `https://` própria (desativado por padrão) | Depende do servidor | As instâncias públicas `lingva.ml` e `lingva.lunar.icu` foram removidas (`v1.1.2`, `v1.4.0`) após erros HTTP 500 e exposição de tráfego sem aviso. |
| **Tradutor Integrado do Chrome** | Chrome / Edge `138+` (download de 1 clique por par) | Zero rede, zero cota | Mais rápido (`22 ms` p50 ao vivo, `n=8`, contra `1.618 ms` na nuvem), totalmente offline, mas pontuou pior que o Google nos 6 idiomas testados (`1.38 vs 0.90`). Atua como reserva automática em **Primeiro na nuvem, dispositivo se precisar (recomendado)**, ou como primário em **Primeiro no dispositivo, nuvem se precisar** / **Somente no dispositivo (nada é enviado online)**. Ausente no Firefox. |

### 6.2 Avaliações Cegas MQM (`kick-translator-research`, Kappa 0.73 a 0.81)

Dois avaliadores cegos independentes pontuaram saídas em 6 idiomas de origem (`en, ja, th, fi, tr, pl`) x 4 idiomas de destino (`en, fr, es, pt-br`) usando pesos MQM simplificados (`25` crítico, `5` grave, `1` leve):

| Mecanismo / Experimento | Saídas Avaliadas | Penalidade Média / Linha | % de Erros Graves | Achado Decisivo |
|---|---:|---:|---:|---|
| **Google (pareado vs Chrome)** | `454` | **0.90** | **12,4%** | Venceu o Chrome Translator em todos os idiomas de origem (maior diferença no japonês: `0.68 vs 1.78`). |
| **Chrome Translator (no dispositivo)** | `454` | **1.38** | **19,8%** | Em `100` linhas difíceis sob os mesmos juízes: `1.87 vs 1.02` do Google. Motivou a virada para `cloud-first`. |
| **Google (linha de base 6x4 completa)** | `686` | **1.30** | **15,2%** | Finlandês mais difícil (`2.03 a 2.73`). Nas `34/686` saídas em que o Google autodetectou o idioma errado, a penalidade saltou para **6.75** contra `1.02`. |
| **MyMemory (+91 polonês)** | `685` | **2.34** | **29,3%** | Antes do teto, `594` saídas pontuaram `2.12` (`27,2%` graves); as `91` linhas polonesas pontuaram `3.75` (`43,4%` graves). |
| **Google (`154` difíceis vs Gemini Nano)** | `154` | **2.45** | **23,1%** | Linha de base nos 22% de linhas mais difíceis do chat. |
| **Gemini Nano (Prompt API, rejeitado)** | `154` | **2.82** | **31,2%** | `43` melhores vs `71` piores; `452 ms` p50 / `1.229 ms` p95; trocou acertos em gírias (`3.5 vs 8`) por erros de tradução (`74.5 vs 46`) e erros de registro (`19 vs 2`). **Não publicado.** |
| **`sl` forçado em linhas Google sem pista** | `268` (`31` mudaram) | **10.74 -> 0.87** | - | `24` melhores, `6` iguais, `1` pior quando o idioma real de origem foi informado. |
| **Retentativa R1b de saída inalterada (`>=2` palavras)** | `577` (`23` disparos, `13` mudaram) | **8.38 -> 2.85** | - | `10` melhores, `2` piores (`1.0` e `0.5` pts), `1` igual; combinado com a guarda da `v1.3.0` que cortou traduções desnecessárias `598 -> 310` em `2.900` linhas. |

---

## 7. Linguística do Chat ao Vivo: Brevidade, Transliteração, Risadas, Teclado Aleatório e Ruído de Emotes

![Realidade Linguística do Chat ao Vivo e Correções Adversariais de Filtros](../../figures/fig8_chat_linguistics_and_filters.png)
*Figura 8: (a) Patologias estruturais medidas em chat real de transmissões (sessão de `804` mensagens, auditoria de ruído de `15.155` linhas, benchmark multilíngue de `2.000` linhas, `10.315` linhas chinesas). (b) Colapso de erros, vazamentos e falsos positivos em seis sondas adversariais de filtros e detectores.*

### 7.1 Risada Escrita e o Incidente de ReDoS de 18 Minutos

O chat de transmissões escreve risadas em **45 formas atestadas em 9 sistemas de escrita** (`jajaja`, `kkkk`, `ｗｗｗ`, `ㅋㅋㅋ`, `5555`, `ххаха`, `哈哈`, `هههه`), das quais **22** marcam um idioma com confiabilidade. Adicionar o léxico de risadas elevou a detecção utilizável em mensagens mistas (`"jajaja que bueno eso"`) de **1/10 -> 10/10** (`3/10` utilizáveis antes, sendo `2` erradas: `es -> pt`, `pt -> fr`). Eliminar suas notas de proveniência (`LAUGHTER_NOTES`) no tree-shaking economizou **2.147 bytes** (`235.134 -> 232.987 B`), fiscalizado continuamente pelo portão `poids-notes`.

- **Armadilha de hostname:** `www` em meia-largura fazia **3 de 4** URLs reais serem marcadas como japonês; foi rebaixado a somente-ruído enquanto `ｗｗｗ` em largura total manteve a marca `ja`.
- **Bug de ReDoS capturado por uma linha ao vivo (varredura de `16.060` linhas):** `k{2,}(?:[a-jl-z]?k{2,})*` travou uma aba de navegador por **18 minutos** em uma única mensagem com 73 letras `K` e um caractere de marcação invisível no fim (`3.047 ms` com 42 letras, `> 12 s` com 73, `~1,6x/char`). A regex reescrita sem backtracking foi provada idêntica em todas as **12.093.235** strings até comprimento 9 sobre um alfabeto de 6 letras, com `1.548` strings hostis de fuzzing concluindo em `< 100 ms`.

### 7.2 Transliteração: Arabizi, Shlyokavitsa e Escritas Romanizadas

| Sistema | Projeto e Custo | Resultado Medido | Armadilha Adversarial e Resolução |
|---|---|---|---|
| **RU / EL / JA Romanizado** | `32` marcadores exclusivos (`>= 5` letras, `617 B`) | **0/5 -> 5/5** frases (`0/20` armadilhas) | Verificadas `0` frases reais eslavas em latim em `595` RU + `41` UK + `17` BG linhas ao vivo; pré-conversão abandonada. |
| **Arabizi (Árabe em Latim)** | Conjunto restrito de dígitos `[3579]` (`227 B`) | **12/12** arabizi, **0/29** armadilhas de esports (`c9, g2, d4, k9, s1mple`) | Sonda de inglês gamer (`ak47, cloud9, ps5, gta5, mp5, top5, bf3, rx7, l33t`) disparou **10/16** -> proibir dígitos no fim de palavra cortou FP **10/16 -> 1/16** (só `l33t`) mantendo `10/10` de revocação. Pré-converter arabizi para escrita árabe foi **rejeitado** após erros de tradução MQM saltarem **1 -> 23** em 30 saídas marroquinas. |
| **Shlyokavitsa (Búlgaro em Latim)** | Conjunção de 2 marcadores fracos (piso `>= 5` letras) | **3/4** em teste separado (`0/187` FP em dev; só paradigma fez `0/4`) | Sonda de idiomas vizinhos (`sk, pl, sr/hr, cs, en` com `dobre, sme, sam, sega`) disparou **14/14**; compromisso documentado (exigir 3 marcadores cai FP `14 -> 2` mas derruba revocação `9/10 -> 4/10`). |

### 7.3 Teclado Aleatório, Proteção de Emotes, MAIÚSCULAS e Expressões Curtas

- **Evolução do filtro de teclado aleatório:** uma regra de ausência de vogais foi rejeitada por apagar palavras tchecas com sonorantes silábicas (`krk, prst, smrt, vlk`). Uma razão pura de mesma fileira QWERTY (`0.7`) atingiu **77 de 3.438** palavras publicadas da interface (`Traduire, Pourquoi, porque, primeiro`) e **62 de 27.297** palavras do Tatoeba. Combinar baixa proporção de vogais + grupo repetido OU caminhada em teclas adjacentes reteve **17/17** batidas atestadas e **0/68** palavras reais.
- **Reparo do removedor de emotes (`emoteParser.ts`):** auditar `12.061` tokens pegou duas regras regex destrutivas (minúsculas `>= 13` chars apagando `communications, completamente` e `-ez` apagando `13` verbos franceses e invertendo negativos turcos `içmez -> iç`). Remover ambas cortou palavras destruídas **30 -> 13**, com marcas em CamelCase (`iPhone, PlayStation`) protegidas por lista de permissão. No Twitch, conjuntos de emotes ao vivo do 7TV, BTTV e FFZ complementam este analisador diretamente.
- **Sobrevivência de marcadores (`100` linhas dev):** o Google preservou `[n]` **99/100**, `{n}` **98/100**, `⟦n⟧` **98/100**, `__n__` **97/100**, `#n` **95/100**, uso privado **67/100**. O MyMemory preservou `[n]` **93/100** e separou colchetes `⟦n⟧` em **34/100** linhas (`61/100` bruto), reparado pela remontagem de colchetes verificada em `95` saídas reais.
- **Expressões curtas, abreviações e MAIÚSCULAS:** uma tabela de substituição de `90` entradas corrige **26/90** falhas de transliteração não latina (`bonjour -> ja`) em `0 ms`. A expansão de abreviações em inglês (`ngl`, `idc`) cortou vazamentos brutos **952/1.386 -> 0**. De `44` candidatas a gírias curtas fora do inglês, `2` (`slk`, `pqp` em português: MQM `10.50 -> 0.72`) sobreviveram. Converter gritos em MAIÚSCULAS (`>= 2` palavras, `v1.3.0`) para minúsculas pontuou **104 melhores contra 32 piores** em `170` linhas de 6 idiomas.

![Placar Empírico Multieixo: Detecção por Idioma e Ganhos da Arquitetura Publicada](../../figures/fig10_per_language_gain_matrix.png)
*Figura 10: (a) Placar exato por idioma nos 16 principais idiomas de chat real (`dev`, `711` linhas, `accrom-b16` adaptado) ao lado do Tatoeba (`5.040` frases): azul = maior acurácia / maior ganho / menor silêncio, vermelho = resíduo mais difícil (o silêncio de `61,9%` em hindi no dev é quase todo hinglish romanizado). (b) Matriz consolidada de impacto dos seis maiores avanços de engenharia publicados no Twitch Chat Translator.*

---

## 8. Desempenho em Execução, Estabilidade de Heap e Engenharia DOM Multissuperfície do Twitch

![Envelope de Desempenho em Execução: Anatomia de Latência, Estabilidade de Heap e Sobrevivência de Marcadores](../../figures/fig5_latency_heap_and_coalescer.png)
*Figura 5: (a) Anatomia de latência ponta a ponta e por subsistema em escala logarítmica: a inferência LID (`0,013 ms`) e o trabalho DOM por linha (`0,2 ms`) ficam ordens de grandeza abaixo do orçamento de quadro de `16,7 ms` a 60 Hz, enquanto o agrupador de `40 ms` responde por quase toda a latência offline e2e de `44 ms`. (b) Inclinação de heap em `1.200` mensagens após GC forçado (`probe-long-session.mjs`): a inclinação da extensão cai 11x (`0.582 -> 0.051 KB/msg`, razão de decaimento `0.09`), estabilizando em `2.464-2.484 KB` contra `3.522 KB` de um controle com vazamento. (c) Sobrevivência de marcadores de emotes/tokens no Google e MyMemory.*

### 8.1 Envelope Central de Execução (32 Sondas Executáveis)

| Métrica | Instrumento / Protocolo | Valor Exato Medido | Orçamento / Teto |
|---|---|---|---|
| **Inferência LID (`st3all-lin`)** | `model.ts` (`1.007` linhas dev x 5, Node 22) | **0,013 ms p50**, **0,044 ms p95**, **0,088 ms p99** | `< 0,3 ms` p95 |
| **Custo DOM por linha** | `row-cost.mjs` (`600` linhas, teto DOM `60`, layout forçado) | **0,2 ms p50**, **0,3 ms p95**, **0,4 ms máx** (estável nos 4 quartis) | `16,7 ms` (60 Hz; folga de **55x**, `~5.000` linhas/s) |
| **Latência e2e offline a quente** | `metrics-offline.mjs` (`n = 26`, motor local simulado) | **44 ms p50**, **45 ms p95**, **82 ms máx** (`41 ms` de espera do agrupador = `~3-4 ms` de código) | - |
| **Janela de agrupamento `40 ms`** | Ablação em rajadas de 3 (`24` traduções) | Remover `40 ms` economiza `44 ms` em chat esparso, mas sobe chamadas **6 -> 15 (2,5x)** | Mantida (`40 ms`) |
| **Atraso `"..."` em chat rápido (`25` msg/s)** | Execuções lado a lado (`20` e `25` msg/s, `v1.1.1`) | Marcadores **780 -> 145/min (-81,4%)**, tarefas da extensão **-30%**, layouts **-60%** | Ajustado ainda para `1 s` na `master` |
| **Primeira pintura a frio** | `cold-start.mjs` (perfil novo, `5` rodadas) | **278 ms p50** (`269-300 ms`) contra **47 ms** a quente (`+231 ms` de partida única) | `< 1.000 ms` |
| **Despejo do service worker MV3** | `worker-eviction.mjs` (CDP `Target.closeTarget`, `5` rodadas) | **81 ms** pós-despejo contra **46 ms** a quente (**+35 ms** de despertar), **0/5** mensagens perdidas | `< 250 ms`, `0` perdidas |
| **Corrida de inicialização (`document_idle`)** | `probe-startup-race.mjs` (`19` msgs, `8` antes da marca de `41 ms`) | **0/19** mensagens perdidas | `0` perdidas |
| **Heap GC em sessão longa** | `probe-long-session.mjs` (`1.200` msgs, CDP `getHeapUsage`) | Inclinação **0.582 -> 0.051 KB/msg** (decaimento `0.09`), platô na msg `750` (`2.464-2.484 KB`) vs vazamento `3.522 KB` (`0.63`) | Platô limitado |
| **Limitador de taxa da escrita** | `compose-calls.mjs` (debounce `320 ms`, teto `30/min`) | `< 10` ppm: portão atua (`23`/min a 6 ppm); `10-40` ppm: platô `30/min`; `> 40` ppm: debounce reduz para `6-11`/min | `<= 30` req/min |

### 8.2 DOM Multissuperfície do Twitch, Resiliência de API de Emotes e Matriz de 6 Plataformas

![Reduções Medidas no Twitch e Matriz da Família Irmã de 6 Extensões](../../figures/fig6_twitch_surfaces_and_resilience.png)
*Figura 6: (a) Seis maiores reduções medidas entregues no Twitch Chat Translator (`v1.0.0` a `v1.4.1`): `popup.js` `-84,0%`, piscadas do indicador de espera `-81,4%`, recálculos de layout em chat rápido `-60,0%`, retentativas desnecessárias de idioma de canal `-48,2%`, `content.js` `-40,4%` e respostas erradas confiantes em `46.935` linhas rotuladas do Twitch `-16,5%` (`375 -> 313`). (b) Matriz de capacidades em todas as 6 extensões públicas Chat Translator da `kilworks` que compartilham o núcleo `sister.txt`.*

A superfície de chat do Twitch exige cinco mecanismos específicos de plataforma que não existem no Kick:

1. **7 Superfícies e 3 Contratos DOM (`manifest.config.ts`, `src/content/selectors.ts`):** `content_scripts` cobre `www.twitch.tv/*`, `m.twitch.tv/*` e `dashboard.twitch.tv/*` com `all_frames: true` para que chats de players incorporados (que rodam dentro de um iframe `www.twitch.tv` em `8/8` células de embed testadas) se acoplam de forma idêntica a páginas de nível superior. Os seletores cobrem (i) listas nativas do Twitch + BTTV/FFZ, (ii) renderizador virtual substituto do 7TV (incluindo resgate de redesenho do 7TV na `v1.0.2`) e (iii) listas de replay de VOD/clipe (corrigindo um bug da `v1.0.0` em que `42 de 45` linhas de replay de clipes eram puladas em loops de replay).
2. **Escudo de Emotes de Terceiros e Resiliência a `429`/`5xx` (`src/content/twitchApi.ts`, `v1.4.1`):** canais do Twitch combinam conjuntos globais e por canal do **7TV** (`45` globais), **BetterTTV** (`65` globais) e **FrankerFaceZ** (`23` globais). O TCT resolve o ID numérico da sala do canal via `gql.twitch.tv` (nunca enviando cookies de login do Twitch do usuário) e carrega os três conjuntos de emotes. Quando um serviço externo de emotes retorna `429` ou `5xx`, a `v1.4.1` mantém ativos os últimos nomes conhecidos em vez de gravar "vazio" no cache por minutos, tenta novamente após **1 minuto** e cancela chamadas sem resposta após **20 segundos**.
3. **Compositor Slate e Coexistência de Tab com 7TV/BTTV (`src/content/compose.ts`):** o Twitch usa um editor rich-text Slate onde emotes aparecem como tokens estruturados. O TCT preserva espaços entre emotes adjacentes (`v1.4.1`), trata canais marcados como `"Other"` ou língua de sinais sem gerar códigos de destino inválidos e verifica se o autocompletar do 7TV ou BTTV consumiu `Tab` antes de inserir o rascunho traduzido (`Ctrl/Cmd+Enter` e clique sempre inserem).
4. **Limpeza Ciente de Moderação e Higiene de Atalhos:** quando um moderador apaga uma mensagem, aplica timeout ou bane um participante, o Twitch substitui o texto da mensagem no local; o TCT remove seu nó de tradução injetado ao mesmo tempo. O atalho de alternância é `Alt+Shift+T` (nunca `Alt+T`, que aciona o modo teatro do Twitch).
5. **Monitoramento Automatizado de Deriva DOM (`scripts/dom-drift.ts`):** verifica os contratos de seletores do Twitch contra fixtures capturadas ao lado de `test/e2e/twitch-dom.mjs`, `twitch-compose.mjs` e `twitch-live.mjs`.

---

## 9. Engenharia de Pacote, Cronologia de Versões (v1.0.0 a v1.4.1) e a Família Irmã de 6 Plataformas

![Trajetória de Peso do Pacote e Crescimento da Paridade Irmã (TCT v1.0.0 a v1.4.1)](../../figures/fig7_bundle_and_engineering_evolution.png)
*Figura 7: (a) Dois cortes estruturais encolheram `popup.js` de `1.010,7 KB -> 162,9 KB` (`-84,0%`, carregamento sob demanda de 1 idioma na `v1.1.2`) e `content.js` de `269,9 KB -> 161,0 KB` (`-40,4%`, `st3all-lin` no SW na `v1.4.0`). (b) Arquivos de teste unitário cresceram de `90` (`v1.0.0`) para `143` (mais de `2.550` testes aprovados na `v1.4.1`). (c) A convergência de `sister.txt` fixou `325` caminhos idênticos byte a byte entre KCT e TCT, verificados em cada PR por `.github/workflows/sister.yml`.*

### 9.1 A Família Pública de 6 Extensões Chat Translator da `kilworks` (`sister.txt`)

**Arquivos idênticos byte a byte** listados em [sister.txt](../../sister.txt) (`pipeline.ts`, `filters.ts`, `langDetect.ts`, `streamPrior.ts`, `public/lid/st3all-lin.bin`, todos os 43 idiomas de `src/content/i18n/*` e `src/shared/i18n/*`, clientes de provedores, interface de opções) são sincronizados na família via `node scripts/sister.mjs copy <dir>` e verificados a cada PR por `.github/workflows/sister.yml`:

| Repositório Público (`kilworks/...`) | Plataforma | Versão | Estado nas Lojas | Arquitetura Específica da Plataforma |
|---|---|---|---|---|
| **[twitch-chat-translator](https://github.com/kilworks/twitch-chat-translator)** *(este repo)* | Twitch (`www`/`m`/`dashboard.twitch.tv`) | **1.4.1** | [CWS](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib) e [AMO](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/) | 7 superfícies (`all_frames: true`); `gql.twitch.tv` + APIs `7tv.io`/`BTTV`/`FFZ` com reserva de cache em 429; sincronia de exclusão por mod; Tab cede ao 7TV/BTTV; `Alt+Shift+T`; Firefox `>= 128`; GA4 opt-in. |
| **[kick-chat-translator](https://github.com/kilworks/kick-chat-translator)** | Kick (`kick.com`) | **3.9.2** | [CWS](https://chromewebstore.google.com/detail/kick-chat-translator/nkkjmbkmacbdkboijmnhjnblcaiclhni) e [AMO](https://addons.mozilla.org/firefox/addon/kick-chat-translator/) | Ao vivo e replays VOD; TanStack Virtual `keepAtBottom` + guarda `2 s`; emotes 7TV; `Alt+T` / `Alt+W`; `all_frames: false`; Firefox `>= 128`; GA4 opt-in. |
| **[douyin-chat-translator](https://github.com/kilworks/douyin-chat-translator)** | Douyin (`live.douyin.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/douyin-chat-translator-by/djahhidpfdeeppcjcpmmbkjhfdkhjmia) / revisão AMO | Lista virtual (`~20` linhas); evita classes com hash; pula avisos de presente/seguir; idioma fixo chinês; `followBottom.ts`; sem telemetria; Firefox `>= 128`. |
| **[bilibili-chat-translator](https://github.com/kilworks/bilibili-chat-translator)** | Bilibili (`live.bilibili.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/bilibili-chat-translator/eafomclgcpopmplgmhkhfbdljffolmnf) / revisão AMO | Lista simples `#chat-items` (teto `300` linhas); pula `.gift-item`/`.chat-emoticon`; idioma fixo chinês; `followBottom.ts`; sem telemetria; Firefox `>= 128`. |
| **[soop-chat-translator](https://github.com/kilworks/soop-chat-translator)** | SOOP (`play.sooplive.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/soop-chat-translator-by-k/gadeogiimembkjpkgdbnnokgcabfcohc) / revisão AMO | `#chat_area` (teto `200` linhas); idioma padrão coreano; `followBottom.ts` compensa corte `>60 px`; ignora tradutor nativo do SOOP; sem telemetria; Firefox `>= 128`. |
| **[youtube-chat-translator](https://github.com/kilworks/youtube-chat-translator)** | YouTube (`youtube.com/live_chat*`) | **1.0.0** | Release zip manual | Light DOM Polymer (`yt-live-chat-text-message-renderer` e Super Chats); `#chatframe` + popout (`all_frames: true`); `followBottom.ts`; sem telemetria; Firefox `>= 128`. |

### 9.2 Cronologia de Versões (`v1.0.0` a `v1.4.1`: 274 Commits, 11 Releases)

| Versão (Data) | Principais Mudanças Arquiteturais e Ganhos Medidos Exatos |
|---|---|
| **1.4.1** (`2026-12-17`) | Moveu o e-mail de contato do MyMemory de `storage.sync` para `storage.local` somente no dispositivo; reteve a URL do Lingva fora das páginas do Twitch; exportação descarta escolha de GA4; `429`/`5xx` do 7TV/BTTV/FFZ mantém emotes em cache (nova tentativa `1 min`, timeout `20 s`); correções no compositor (emotes adjacentes, fallback de canal `"Other"`/língua de sinais, troca de canal, sobreposições desconectadas); envio GA4 ocioso à meia-noite. |
| **1.4.0** (`2026-12-12`) | Publicou **`st3all-lin`** (`3,01 MB` int8, FNV-1a) no SW substituindo `franc-min`: custo `test2` **-58% Brave / -49% Chrome / -43% Firefox**, `content.js` **269.928 -> 160.989 B (-40,4%)**; cache LID sem distinção de maiúsculas; e-mail de contato MyMemory (`5.000 -> 50.000` palavras/dia); removeu `lingva.lunar.icu` inativo e `deeplBudgetPct` sem uso. |
| **1.3.0** (`2026-12-03`) | Paridade compartilhada de motor `sister.txt` (`320` arquivos); em `46.935` linhas rotuladas do Twitch, respostas erradas confiantes caíram **375 -> 313 (-16,5%)**; minúsculas em MAIÚSCULAS (**104 vs 32**); limite de requisições por canal; retentativa no idioma do canal (**598 -> 310**); correção MyMemory mesmo idioma (`137/399`); filtro de comandos de bot; **Node 26, Tailwind 4, Preact 11, TypeScript 7** (`12/14` capturas idênticas em pixels; Chrome `>= 111`, Firefox `121`). |
| **1.2.0** (`2026-11-26`) | Modo sob demanda (**Traduzir um canal só depois de ativá-lo na barra**); reformulação completa Han (exclusões EN no `design` TCT **318 -> 0**, listas OpenCC `506/592/151`, prior de fluxo `+351 B` gzip, contador cantonês); padrão `cloud-first`; isolamento de armazenamento `TRUSTED_CONTEXTS` no Chromium; apenas ID numérico da sala para APIs de emotes; seção de pesquisa na aba **Sobre**. |
| **1.1.2** (`2026-11-23`) | Passe de segurança e peso: popup carregando 1 idioma sob demanda (`popup.js` **1.010.695 -> 162.850 B, -84,0%**), chave DeepL somente no dispositivo, lista de permissão de `10` tipos no SW + `6` configurações graváveis, palavras bloqueadas de palavra inteira, guarda de Tab obsoleto, proveniência assinada e `npm audit` `0` (`zod 4.6.7`). |
| **1.1.1** (`2026-11-22`) | Atraso `"..."` de `250 ms`: a `25` msg/s, marcadores **780 -> 145/min (-81,4%)**, tarefas **-30%**, layouts **-60%**; tempos limite `8 s / 12 s / 20 s`. |
| **1.1.0** (`2026-11-21`) | Redesenho de **Opções** (interruptores, amostras de cor, chips marcáveis); popup com `552 px` em inglês (0 barras de rolagem nos 43 idiomas da interface); `"Não traduzido aqui"` em popout/mod/VODs; selo de filtro de lista permitida; nomes nativos de idiomas (`Deutsch`, `日本語`). |
| **1.0.2 a 1.0.4** (`2026-11-02..08`) | Correção de replay de clipes (**42/45** linhas de clipe puladas restauradas do cache); resgate de redesenho do 7TV; resgate da barra sob proxy Twitch Anti-Ban; propriedade GA4 dedicada; correções do convite do Discord e ID da CWS. |
| **1.0.0** (`2026-10-22`) | Porte inicial do Twitch a partir do KCT `3.3.0`: contratos DOM nativo + BTTV/FFZ, 7TV e VOD/clipe nas 7 superfícies; compositor Slate com prioridade de Tab para 7TV/BTTV; idioma da transmissão via GQL do Twitch + escudo de emotes 7TV/BTTV/FFZ; limpeza ciente de moderação; `Alt+Shift+T`; lista de bots do Twitch. |

Histórico completo por commit: [CHANGELOG.md](../../CHANGELOG.md) e [Releases](https://github.com/kilworks/twitch-chat-translator/releases).

---

## 10. Privacidade, Superfície de Segurança, Isolamento de Segredos e Proveniência da Cadeia de Suprimentos

Sem conta e zero telemetria por padrão, e a extensão não fala com nenhum servidor meu. Se você remover a extensão, uma página pergunta por quê: responder é opcional e anônimo. Especificação completa: [PRIVACY.md](../../PRIVACY.md) e [SECURITY.md](../../SECURITY.md).

### 10.1 Superfície Exata de Rede de Saída

| Host de Destino | Quando é Chamado | Dados Enviados | Nunca Enviados |
|---|---|---|---|
| `translate.googleapis.com` | Tradução na nuvem (padrão) | Texto higienizado de mensagens e rascunhos de escrita (emotes, URLs e `@menções` removidos) + `sl`/`tl` opcionais | Nomes de usuário, nomes de canais, cookies do Twitch, chaves de API |
| `api-free.deepl.com` / `api.deepl.com` | Somente se o usuário adicionar uma chave DeepL | Texto higienizado + chave de API DeepL do usuário | Chaves de outros provedores, histórico |
| `api.mymemory.translated.net` | Reserva quando o primário falha/trava (`8 s`) | Texto higienizado + e-mail de contato opcional do usuário (`storage.local`) | Nomes de usuário, canais, chave DeepL |
| Host `https://` Lingva próprio do usuário | Somente se configurado explicitamente (desativado por padrão) | Texto higienizado | Chaves, e-mails, canais |
| `gql.twitch.tv` | Ao entrar em um canal/VOD do Twitch (todos os modos de motor) | Login do canal ou ID do VOD + Client-Id público da página (para ler o idioma da transmissão, o ID numérico da sala e o jogo em andamento) | Login do Twitch do usuário, mensagens, rascunhos |
| `7tv.io`, `api.betterttv.net`, `api.frankerfacez.com` | Ao entrar em um canal (todos os modos de motor, em cache na memória) | ID numérico da sala do canal no Twitch (para proteger nomes de emotes) | Identidade do usuário, mensagens, rascunhos |
| `www.google-analytics.com` | **Somente por adesão (opt-in)** (desativado por padrão; Firefox `< 140` nunca envia) | 1x/dia 2 eventos agregados de contagem (versão, navegador, idioma da interface/destino, presença de 7TV/BTTV/FFZ e no dispositivo, contagens de motor/cache/erro/pulo, latência mediana/p95, ID aleatório de instalação) | Texto de mensagens, rascunhos, nomes de usuário, canais, chaves |
| `api.github.com` | **Somente instalações manuais via zip** (versões das lojas nunca chamam; no máximo 1x a cada `6 h`) | Consulta somente leitura da tag de release mais recente (sem permissão de host necessária) | Qualquer identificador de usuário |

*No modo **Somente no dispositivo (chat recebido)** (Chrome/Edge `138+`), nenhum texto do chat recebido sai do navegador para qualquer um dos provedores de tradução acima, com três exceções que continuam indo para os mecanismos na nuvem: os rascunhos da prévia, uma linha que você traduz de novo pelo botão e algumas linhas que o dispositivo devolve sem traduzir; `gql.twitch.tv` e os três serviços de emotes continuam sendo consultados para o idioma do canal, o jogo em andamento e nomes de emotes.*

### 10.2 Isolamento de Segredos, Segurança de DOM e Cadeia de Suprimentos

- **Escopo de armazenamento:** preferências ficam em `storage.sync`; **Chave de API** do DeepL e **E-mail de contato (opcional)** do MyMemory ficam estritamente em `storage.local` somente no dispositivo (migrados automaticamente para fora de sync na `v1.4.1`), nunca sincronizados entre máquinas. Contadores diários e os idiomas de transmissão dos últimos `200` canais assistidos ficam apenas locais.
- **Redação em Exportação / Importação:** **Exportar configurações** remove chave DeepL, e-mail do MyMemory, endereço Lingva personalizado e consentimento GA4; **Importar configurações** nunca sobrescreve nenhum deles. As listas de canais, os canais pausados e o idioma de cada canal estão no arquivo, e a página de opções avisa.
- **Firewall de script de conteúdo:** no Chrome/Brave/Edge, o nível de acesso a `chrome.storage` é travado em `TRUSTED_CONTEXTS`, impedindo scripts das páginas de `twitch.tv` de lerem o armazenamento da extensão. Abas do Twitch conversam com o service worker por uma lista rígida de **10 tipos de mensagem** e **6 configurações graváveis**, e nunca recebem a chave DeepL, o e-mail do MyMemory ou a URL personalizada do Lingva.
- **Zero `web_accessible_resources`:** `scripts/bundle-content.ts` gera um único script de conteúdo autocontido com todos os 22 ícones `url()` de folha de estilos embutidos como SVGs `data:` (`0` referências `getURL`, `0` imports dinâmicos).
- **Isolamento contra XSS e bidirecionalidade:** `probe-render-sinks.mjs` verifica **0** coletores `innerHTML` não confiáveis (todas as strings do chat e dos provedores montam como nós de texto; o único `innerHTML` grava ícones SVG internos estáticos). Linhas traduzidas e prévias de escrita carregam `dir="auto"` (`unicode-bidi: isolate`).
- **Compilações determinísticas e proveniência:** `scripts/pack.ts` fixa timestamps ZIP (`1980-01-01`) e ordenação para que a mesma tag git gere **arquivos Chromium e Firefox idênticos byte a byte** entre máquinas. Os zips de release carregam atestações de proveniência do GitHub (`gh attestation verify <zip> -R kilworks/twitch-chat-translator`). Os envios às lojas são manuais (este repositório não guarda credenciais de loja). As dependências de execução limitam-se a `3` pacotes (`idb-keyval`, `preact`, `zod`) com **0** alertas `npm audit --omit=dev`, `allowScripts` restrito unicamente a `esbuild@0.28.2`, Dependabot e OpenSSF Scorecard.

---

## 11. Engenharia de Verificação: Mais de 2.550 Testes Unitários, Portões Offline de Navegador e Telemetria de Uso Real

### 11.1 Os Portões Offline de Navegador (`test/e2e/run-gates.mjs`)

Testes unitários sozinhos deixavam passar falhas reais de navegador (uma cascata de reserva truncada passou em `620` testes unitários; um reescaneamento de navegação SPA desativado e um acerto de cache sem renderização passaram, cada um, em `621` testes unitários). Todo PR executa `typecheck + lint + test`, `build (chrome + firefox)` e os portões de navegador, divididos em **5 máquinas em paralelo** sob uma única verificação, `browser gates (Playwright, headless)`:

- **Portões funcionais principais (18):** `extension-load`, `manual-start`, `translate-offline`, `translate-repli` (cascata de reserva), `translate-recyclage` (reúso de linhas virtualizadas), `translate-navigation` (remontagem SPA), `nav-monde` (isolamento de pausa por canal), `mise-a-jour` e `mise-a-jour-firefox` (atualização ao vivo sem recarregar aba), `translate-survol` (zero chamadas antes do mouse), `translate-reglages` (atualizações ao vivo na barra), `translate-seventv`, `translate-cache`, `emoji-flood`, `translate-maj`, `translate-compose`, `translate-esquive` (desvio de popup do compositor), `translate-override` (tabela de 90 entradas).
- **Portões de UI, layout, RTL e acessibilidade (17):** `snapshot`, `names`, `chip-live`, `chat-live`, `flag-surfaces`, `measure-popup` (verifica altura `<= 600 px` e 0 barras de rolagem em **todos os 43 idiomas de UI x 6 estados**; `552 px` em inglês), `emote-survival`, `bar-live`, `compose-live`, `rtl-live`, `rtl-surfaces`, `reduced-motion`, `long-content`, `da-surfaces`, `boundaries`, `bar-panel-live`, `bar-widths` (WCAG 2.5.8 `>= 24x24` em 10 larguras).
- **Portões estáticos, de ativos e de conformidade das lojas (9):** `captures-readme` (gera novamente e valida as 4 capturas do README), `audit-strings`, `audit-da`, `audit-rtl`, `audit-surfaces-rtl`, `audit-selecteurs`, `audit-poids` (guarda de regressão de `2%` de peso do pacote), `poids-notes` (prova que tabelas de prosa seguem eliminadas no tree-shaking), `audit-fiche` (valida limites de campos Chrome/AMO em todos os 42 idiomas de loja).
- **Harnesses específicos do Twitch:** `test/e2e/twitch-dom.mjs`, `test/e2e/twitch-compose.mjs`, `test/e2e/twitch-live.mjs`, `scripts/dom-drift.ts` e `scripts/dom-drift-selftest.mjs`.

### 11.2 Telemetria de Uso em Produção (Instantâneo e Gráfico Diário Atualizado Automaticamente)

![Instantâneo de Telemetria em Produção (2026-12-19): Totais nas Lojas, Absorção do Cache e Navegadores](../../figures/fig9_production_telemetry_and_ecosystem.png)
*Figura 9: Instantâneo da telemetria em produção em 2026-12-19 (`origin/stats`): 588 usuários combinados nas lojas (`208` TCT `+48/sem`, `380` KCT `+16/sem`) traduzindo `300,0k` linhas de chat opt-in/semana (`47,6k` TCT: `78%` Google, `19%` Cache, `3%` Outros). A divisão por navegador no TCT é `40%` Chrome, `37%` Firefox, `13%` Brave, `10%` Edge, confirmando que o Firefox responde por mais de um terço dos usuários ativos.*

Para o gráfico diário `stats.png` atualizado automaticamente, a curva de crescimento de usuários nas lojas em 28 dias e os percentuais ao vivo dos idiomas de interface opt-in no GA4 em 28 dias, consulte [Alcance Global, Google Analytics ao Vivo e Comunidade](#alcance-global-google-analytics-ao-vivo-e-comunidade) no topo desta página (ou `#stats` no [Discord do Chat Translator](https://discord.gg/xM2C33PkmR)).

---

## 12. Catálogo Completo de Hipóteses Rejeitadas, Becos sem Saída e Bugs Capturados por Testemunhas

Cada beco sem saída e defeito capturado por testemunha permanece registrado aqui para que futuros contribuidores não repitam os mesmos erros:

### Becos sem Saída Técnicos Encerrados (17 Caminhos Rejeitados)

1. **Varredura de 15 redes neurais (MLPs `LID2`, 3 ondas na InstaBox):** `st3all-lr003-d32-h128` (`2,40 MB`) venceu o linear por pouco no dev par (`0.1513 vs 0.1562` adaptado), mas **perdeu no `test2` separado** (`+0.0219` pior no simples `0.2871 vs 0.2652`; adaptado IC `[-0.0049, +0.0181]` não superou o linear). MLPs mais largos (`d64/h256`, até `4,57 MB`) sofreram sobreajuste após 1-2 épocas.
2. **Troca por LID estatístico mais leve de 81 KB (desafiante do `franc-min`):** apesar de cortar `93.703 B` (`40%`) e vencer em acurácia agregada (`18 vs 11`), ampliar o benchmark de `30` para `34` linhas fez as quedas silenciosas de não-inglês-como-inglês saltarem de `0 vs 1` para **5 vs 1** (`guten abend, tebrikler, velmi dobre -> en`).
3. **`fastText lid.176.ftz` oficial:** pontuou `79,5%` (`565/711`) e custo `0.390` em dev (vs `90,7%` / `0.211` do `st3all-lin`), exigia WASM e trazia licença CC BY-SA 3.0 incompatível.
4. **Adaptação causal de LID por canal (adiada):** cortou o custo `test2` no Brave de `0.261 -> 0.188`, mas uma auditoria de `313.989` linhas / `2.050` canais provou deriva monotônica em canais longos (`0,09% -> 7,17%` de taxa de contradição após `1.000` linhas seguras).
5. **Autotreinamento somente no Kick (`st-kick-b16`):** degradou o custo simples em dev de `0.306 -> 0.331` porque a tag `'English (India)'` do Kick misturava hinglish em `en` (`112/381` linhas). Somente Twitch (`st-twitch-b16`) melhorou para `0.2752` de forma limpa.
6. **Priores globais de chat via EM de Saerens (E5):** instável em classes raras (estimou tâmil em `9%` a partir de `598` frases de treino) e vazava a distribuição de canais de dev.
7. **Gemini Nano (Prompt API) em linhas difíceis de chat:** pontuou **2.82 contra 2.45 do Google** (`31,2% vs 23,1%` de erros graves, `43` melhores vs `71` piores, `1.229 ms` p95).
8. **Etapa de caracteres funcionais Han (Caso 001 Mudança 2):** quebrou a separação Taiwan vs China Continental, elevando linhas de Taiwan lidas como simplificado de `1,4% -> 22,7%` (legendas) e `0,2% -> 11,7%` (fóruns). Revertida em 2026-11-26.
9. **Remoção estreita de 5 caracteres Han (`開, 萬, 声, 湾, 嬲`):** cortou o vazamento japonês (`94,1% -> 1,5%` nas `987` linhas correspondentes) a uma queda inaceitável de revocação chinesa (`-1,1` a `-2,8 pp` TW, `-0,4` a `-1,4 pp` CN contra teto de `<= 0,3 pp`).
10. **Passos Han A1, A2 e B:** A1 (`149` bigramas) perdeu a meta de `+3 pp` de revocação e o teto de `+725 B`; A2 (`175` caracteres JP) violou o vazamento ZH->JA de `0,02 pp` (`0,07` TW, `0,03` Yue); Passo B (`9` modelos logísticos calibrados de até `11,4 KB`) ainda teve `5,9%` de erro a `0,995` de confiança.
11. **Listas de vocabulário Taiwan/China Continental do OpenCC (`753` / `796` termos):** esparsas e ruidosas demais para chat (`3,6%` acertos TW vs `3,7%` CN no Common Voice da China Continental).
12. **Veto reverso de pista segura Han em salas ZH:** capturou apenas `28/74 (37,8%)` contra `>= 90%` exigidos (`41` ainda não tinham prior) e não foi publicado.
13. **Pré-conversão de arabizi para escrita árabe:** reduziu MQM `22.38 -> 18.97` apenas como artefato de grade enquanto disparou alucinações de tradução de **1 -> 23** em `30` saídas.
14. **Aumentar `SHORT_TEXT_MAX` de `20` para `30`:** dobrou mortes pré-chamada (`3 -> 6`) e elevou `sl=` errado de metade única (`0 -> 4`) em 8 linhas com alternância de código (o veto do `franc` salvou `0/8`).
15. **Remover a janela de agrupamento de `40 ms`:** economizou `44 ms` em chat esparso ao preço de **2,5x** mais requisições a provedores (`6 -> 15`) em rajadas de 3.
16. **Aparar idiomas não mapeados do `franc-min`:** liberou `0` bytes e inflou respostas erradas (`13 -> 17`; derrotas decisivas em 42 destinos `43 -> 50`).
17. **Regras de ausência de vogais e eixo único para teclado aleatório:** ausência de vogais apagava palavras tchecas (`krk, prst, smrt, vlk`); somente adjacência perdia `10/10` batidas fora de ordem; piso `< 34%` de vogais deixava `27` falsos positivos.

### Bugs Capturados por Testemunhas Vermelhas e Sondas (13 Incidentes)

1. **ReDoS de backtracking catastrófico de 18 minutos** em `k{2,}(?:[a-jl-z]?k{2,})*` em uma linha real de chat com 73 `K`s (varredura de `16.060` linhas; corrigido e verificado em `12.093.235` strings).
2. **Bug de pulo de cache em replay de clipes (`v1.0.2`):** `42 de 45` linhas de replay de clipe eram puladas nos loops de replay até serem corrigidas para servir do cache.
3. **Bug de cache vazio em `429`/`5xx` dos serviços de emotes (`v1.4.1`):** um limite temporário do 7TV, BTTV ou FFZ era gravado no cache como "sem emotes" por minutos; corrigido para preservar os últimos nomes conhecidos, tentar novamente após `1 min` e desistir em `20 s`.
4. **E-mail do MyMemory sincronizado na `v1.4.0` (`v1.4.1`):** movido para `storage.local` somente no dispositivo ao lado da chave DeepL com migração única; páginas do Twitch também deixaram de receber URLs personalizadas do Lingva.
5. **4o vazamento de chave DeepL em `storage.sync` (`background/index.ts:39`):** autopromover o DeepL gravava o objeto completo de configurações em `storage.sync` apesar de `withoutKey()` proteger os outros 3 pontos (`probe-key-storage.mjs`).
6. **Dublê morto de `MutationObserver` em teste unitário ocultando bug de linha reciclada:** `8` linhas recicladas receberam `0` traduções enquanto `620` testes unitários ficaram verdes (o portão `translate-recyclage` o expôs).
7. **Truncamento da cadeia de reserva e acerto de cache sem renderização:** ambos deixaram `620-621` testes unitários verdes e dispararam apenas nos portões offline de navegador (`translate-repli`, `translate-cache`).
8. **Brecha de mundo isolado na navegação SPA:** desativar o reescaneamento do contêiner deixou `621` testes unitários verdes e falhou apenas em `translate-navigation`.
9. **Agrupador de lote herdando `sl=` do item 0:** enviou `sl=ja` em um lote misto de japonês e árabe.
10. **Dobramento de chave constante pelo empacotador em `poids-notes`:** consulta de chave estática escondeu `1.754 B` de prosa da testemunha até ser reescrita com chave dinâmica.
11. **Vazamento de URL sem esquema (`probe-link-guards.mjs`):** `6 de 8` formatos de URL (`www.example.com/secret`, `bit.ly/...`) chegaram intactos aos provedores até entrar a remoção de domínios sem esquema.
12. **Contorno de controle invisível `0x0` em `bar-widths.mjs` e regras `-ez` / `>= 13` chars em `emoteParser`:** ocultar botões contornava verificações WCAG `24x24`; o removedor de emotes apagava verbos franceses e invertia negativos turcos com `10/10` testes unitários verdes.
13. **Bugs silenciosos em `i18n-check.mjs` e no benchmark `E2`:** `i18n-check` relatava `150` chaves ausentes em arquivos completos de `155` chaves; o número inicial de `-20%` no LID E2 rodou sem modelo carregado (a guarda agora aborta se faltar modelo).

---

## 13. Perguntas Frequentes e Solução de Problemas

**As mensagens não estão sendo traduzidas.**
Abra **Opções -> Atividade** e clique em **"Ler decisões"**: ele lista as últimas 50 linhas com o motivo exato pelo qual cada uma foi traduzida ou pulada. A maioria dos pulos é intencional (repetições do mesmo usuário, comandos para bots do chat, linhas curtas demais, apenas emoji/risada ou já no seu idioma de leitura). Se **Atividade** estiver totalmente vazia, a extensão não está enxergando o chat: abra uma [issue](https://github.com/kilworks/twitch-chat-translator/issues) ou peça ajuda no [Discord](https://discord.gg/xM2C33PkmR).

**A barra do chat diz "Não traduzido aqui".**
Suas listas de **Canais permitidos (traduzir só neles)** ou **Canais bloqueados** excluem o canal atual. O popup tem um botão de atalho direto para **Filtros** para atualizá-las.

**Uma pequena marca de filtro apareceu na barra do chat.**
Seus **Idiomas de origem permitidos** retiveram pelo menos `3` das últimas `10` linhas. O popup leva diretamente para essa lista.

**A barra roxa desapareceu.**
Recarregue a página. Se o problema voltar, abra uma [issue](https://github.com/kilworks/twitch-chat-translator/issues) ou reporte no [Discord](https://discord.gg/xM2C33PkmR) indicando a superfície (ao vivo, popout, embed, visualização de moderador, VOD) e se você usa 7TV, BTTV ou FFZ.

**Como obter traduções melhores em idiomas europeus?**
Adicione a sua própria [chave de API DeepL](https://www.deepl.com/pro-api) (o DeepL lista ali os planos e seus limites) em **Opções -> Provedores**. Sua chave fica apenas no seu dispositivo em `storage.local`, e **Guardar o DeepL para idiomas europeus** (`deeplSmartRouting`) a reserva para pares de idiomas em que o DeepL supera os motores gratuitos.

**Funciona com 7TV, BTTV, FFZ, VODs e clipes?**
Sim, com qualquer combinação deles ou nenhum. Os nomes dos emotes são protegidos automaticamente, a tecla Tab respeita o autocompletar de emotes do 7TV/BTTV, e VODs/clipes traduzem da mesma forma que o chat ao vivo.

**Qual estilo de exibição devo usar e posso mudar o idioma da interface?**
**Abaixo** é o layout principal testado (**Na linha**, **Substituir** e **Ao passar o mouse** funcionam e continuam recebendo ajustes). A extensão segue o idioma do seu navegador e alterna para qualquer um dos 43 idiomas no topo de **Opções**.

**Quebrou depois de uma atualização do Twitch.**
O Twitch atualiza ocasionalmente o DOM do chat. Abra uma [issue](https://github.com/kilworks/twitch-chat-translator/issues) ou publique no [Discord do Chat Translator](https://discord.gg/xM2C33PkmR) para que seja medido e corrigido.

**Onde posso tirar dúvidas, acompanhar as estatísticas diárias ou ajudar nos problemas técnicos em aberto?**
Entre no [Discord do Chat Translator](https://discord.gg/xM2C33PkmR) para suporte, notas de versão e `#stats` diário, ou confira [`#open-problems`](https://discord.gg/jXSfz4sp9c) para ver os bloqueios exatos nas ferramentas e no CI do projeto.

**Isto tem afiliação com o Twitch?**
Não. É um projeto independente com código-fonte disponível (`MITNC-1.0`), sem afiliação com o Twitch.

---

## 14. Guia Completo de Reprodução, Mapa do Repositório, Questões em Aberto, Pesquisas Relacionadas e Licença

### Compilar, Testar e Empacotar (`Node >= 24`, CI roda `Node 26`)

```bash
git clone https://github.com/kilworks/twitch-chat-translator.git
cd twitch-chat-translator
npm ci
npm run release:check    # checagem de tipos (TS 7 nativo), eslint (--max-warnings 0), mais de 2.550 testes vitest, build
npm run build:firefox    # compilação MV3 do Firefox em dist/
npm run package:all      # zips determinísticos para chromium e firefox em release/
npm run dev              # compilação local de desenvolvimento com HMR
```

Verificar a proveniência da compilação de release no GitHub Actions:

```bash
gh attestation verify release/twitch-chat-translator-*-chromium.zip -R kilworks/twitch-chat-translator
```

### Rodar os Portões Offline de Navegador, Harnesses do Twitch e o Gerador de Capturas de Loja

O Playwright (`1.66.1`) é mantido fora de `package.json` de propósito; aponte `UX_KIT` para um diretório cujo `node_modules` contenha o Playwright (ou rode `npm i -D playwright`):

```bash
node test/e2e/run-gates.mjs --headless                  # todos os portões offline distribuídos nos núcleos da CPU
node test/e2e/run-gates.mjs --headless --jobs 8         # menor consumo de memória em máquinas limitadas
node test/e2e/twitch-dom.mjs                            # contratos DOM do Twitch (nativo, 7TV, VOD/clipe)
node test/e2e/twitch-compose.mjs                        # compositor Slate e prioridade de Tab para emotes
node scripts/dom-drift-selftest.mjs                     # autoteste do detector de deriva DOM
node test/e2e/store-shots-fixture.mjs --lang=ja         # capturas de loja em um idioma de listagem
node test/e2e/store-shots-fixture.mjs --gif             # capturas de loja em inglês, 4 PNGs do README e demo.gif
```

### Regerar Todas as 11 Figuras Orientadas a Dados do README

Requer Python 3, `matplotlib` e `numpy`. Lê estritamente de [figures/data.json](../../figures/data.json):

```bash
python figures/make_figures.py                  # regera todos os 11 PNGs (fig0 a fig10, 150 DPI)
python figures/make_figures.py --only fig0 fig6 # regera um subconjunto
```

### Sincronizar Arquivos Irmãos Idênticos Byte a Byte Entre Plataformas

```bash
node scripts/sister.mjs copy ../kick-chat-translator
```

### Mapa do Repositório

- `src/content/`: pipeline injetado de chat (`pipeline.ts`, `observer.ts`, `twitchApi.ts`, `selectors.ts`, `compose.ts`, `composeUi.ts`, `langDetect.ts`, `streamPrior.ts`, `filters.ts`, `emoteParser.ts`, `i18n/` 43 idiomas).
- `src/background/`: service worker MV3 (`index.ts`, `lid.ts`, `translator/` Google/DeepL/MyMemory/Lingva + agrupador, cache IndexedDB, `usage.ts`).
- `src/shared/`: tipos compartilhados, `lid/model.ts` (decodificador int8 `LID1` e hasher FNV-1a), `i18n/` (43 idiomas de interface), `tailwind.css` (tema Tailwind 4), `bots.ts`.
- `src/popup/` e `src/options/`: popup de barra de ferramentas Preact 11 + Tailwind 4 (`163 KB`, 1 idioma sob demanda) e página de **Opções** em 6 abas.
- `public/lid/st3all-lin.bin`: pesos int8 de identificação de idioma com `3.014.974` bytes (verificado via FNV-1a, carregamento sob demanda no SW).
- `docs/`: [han-detection.md](../han-detection.md), [STREAM-LEXICON.md](../STREAM-LEXICON.md), [ROADMAP.md](../ROADMAP.md), [HANDOFF-lang-matrix.md](../HANDOFF-lang-matrix.md).
- `figures/`: [data.json](../../figures/data.json), [make_figures.py](../../figures/make_figures.py) e todas as 11 figuras renderizadas (`fig0` a `fig10`).
- `screenshots/`: `demo.gif`, `chat.png`, `popup.png`, `compose.png`, `languages.png`.
- `test/e2e/` e `test/audits/`: portões offline, harnesses DOM/compose/live do Twitch, auditorias estáticas/a11y/RTL/peso.
- `scripts/`: `bundle-content.ts`, `pack.ts` (zip determinístico), `sister.mjs`, `dom-drift.ts`, `i18n-add.mjs`, `stores/`.
- `store/`: `42` fichas localizadas de loja, notas de versão e tabelas de palavras-chave.
- Metadados na raiz: [sister.txt](../../sister.txt) (caminhos compartilhados), [CHANGELOG.md](../../CHANGELOG.md), [PRIVACY.md](../../PRIVACY.md), [SECURITY.md](../../SECURITY.md), [LICENSE](../../LICENSE).

### Questões em Aberto

1. **Mistura natural não estratificada de tráfego:** medir proporções reais de linha de base de mensagens curtas, alternância de código, transliteração e CJK de 1 caractere em uma captura não estratificada de vários dias para calibrar `SHORT_TEXT_MAX` e um piso de brevidade relativo ao sistema de escrita.
2. **Adaptação LID por canal limitada:** capturar a queda de custo no Brave de `0.263 -> 0.188` sem sofrer a deriva de `7,17%` em canais longos medida após `1.000` linhas seguras.
3. **Paridade de MQM para DeepL e E2E no Gecko:** pontuar o DeepL na mesma grade MQM cega e automatizar o carregamento da extensão no Firefox em CI ao lado do Chromium (`37%` dos usuários do TCT usam Firefox).
4. **Layouts não QWERTY para teclado aleatório e renderização bidirecional na escrita:** auditar taxas de teclado aleatório em AZERTY/QWERTZ/turco-F/mobile e testar visualmente caracteres de substituição bidirecional na prévia ao escrever do Slate.
5. **Fases 1 a 3 do léxico de transmissão (`docs/STREAM-LEXICON.md`):** entregar o conjunto de emotes com diferenciação de maiúsculas presente em `>= 3` canais (`< 20 KB`, `0` colisões com Tatoeba/marcas) e expansões de gírias com idioma confiante.

### Comunidade, Pesquisas Públicas Relacionadas e Repositórios Irmãos

- **[Discord do Chat Translator](https://discord.gg/xM2C33PkmR):** suporte da comunidade, relatos de bugs em superfícies/emotes do Twitch, anúncios de versões, `#stats` diário e [`#open-problems`](https://discord.gg/jXSfz4sp9c).
- **[Kick Chat Translator](https://github.com/kilworks/kick-chat-translator):** extensão irmã para o chat do Kick (arquivos compartilhados, [docs/language-identification.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/language-identification.md), [docs/kick-chat-2026-12-perf.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/kick-chat-2026-12-perf.md)).
- **[twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request)** e **[kick-chat-translator-request](https://github.com/kilworks/kick-chat-translator-request):** dossiês públicos de pesquisa originados de pedidos de usuários (Caso 001 detecção de escrita Han, Caso 002 mandarim de Taiwan vs China Continental, sondas de `sl` do Google).
- **[kick-translator-research](https://github.com/kilworks/kick-translator-research):** tese empírica de 15 capítulos e 32 sondas executáveis de auditoria medindo o que limita a tradução de chat ao vivo.
- **[kct-detection-langue](https://github.com/kilworks/kct-detection-langue):** pesquisa de identificação de idioma no dispositivo, `docs/data.json`, curvas de calibração e demonstração interativa no navegador.
- **Extensões irmãs:** [douyin-chat-translator](https://github.com/kilworks/douyin-chat-translator), [bilibili-chat-translator](https://github.com/kilworks/bilibili-chat-translator), [soop-chat-translator](https://github.com/kilworks/soop-chat-translator), [youtube-chat-translator](https://github.com/kilworks/youtube-chat-translator).
- **Inspiração editorial e de gráficos:** [resource-lab](https://github.com/kilworks/resource-lab).

### Licença

**Licença MIT + NO CLAUDE (`MITNC-1.0`)**: termos MIT para todos, exceto Anthropic, PBC, que não recebe nenhum direito (incluindo exclusão expressa de TDM). Código-fonte disponível, não open source OSI. Consulte [LICENSE](../../LICENSE). Sem afiliação com o Twitch.
