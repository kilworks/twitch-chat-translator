<div align="center">

<img src="../../public/icons/icon128.png" alt="Icono de Twitch Chat Translator" width="96" height="96">

# Twitch Chat Translator: arquitectura empírica, identificación de idioma en el dispositivo y traducción de chat multisuperficie

**Lee cualquier chat de Twitch en tu propio idioma y responde en el del canal.**<br>
Gratis, sin cuenta y sin servidor propio. 43 idiomas en el chat y en la interfaz, en las 7 superficies de chat de Twitch, respaldados por más de 20 estudios empíricos, más de 2,550 pruebas unitarias y compuertas automatizadas de navegador.

[![Añadir a Chrome, Brave o Edge](https://img.shields.io/badge/Add_to-Chrome%2C_Brave%2C_Edge-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Añadir a Firefox](https://img.shields.io/badge/Add_to-Firefox-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![Unirse al Discord](https://img.shields.io/badge/Join_the-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/xM2C33PkmR)

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/cbfmiinjkceibkpdodaegnmpbeiempib?label=Chrome%20Web%20Store&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Usuarios de Chrome](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkilworks%2Ftwitch-chat-translator%2Fstats%2Fusers.json&label=users&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Complemento de Firefox](https://img.shields.io/amo/v/twitch-chat-translator-pkkls?label=Firefox%20Add-on&color=9146ff)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![CI](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/kilworks/twitch-chat-translator/badge)](https://scorecard.dev/viewer/?uri=github.com/kilworks/twitch-chat-translator)
[![MITNC-1.0](https://img.shields.io/badge/license-MITNC--1.0-blue.svg)](../../LICENSE)

<img src="../../screenshots/demo.gif" alt="Mensajes de chat en español llegan uno tras otro, cada uno con su traducción al inglés debajo; después se escribe una respuesta en inglés, aparece una vista previa en español encima del cuadro de chat y la tecla Tab la inserta" width="380">

[Únete a la comunidad de Discord](https://discord.gg/xM2C33PkmR) &nbsp;·&nbsp; ¿También ves Kick? [Kick Chat Translator](https://github.com/kilworks/kick-chat-translator) comparte archivos idénticos byte a byte con este repositorio.

¿Conoces bien GitHub Actions, InstaBox o Modal? [Los problemas en los que mis proyectos están atascados](https://discord.gg/jXSfz4sp9c) figuran con sus errores exactos y cualquiera puede responder.

<details>
<summary>Leer esta página en otro idioma (42 traducciones)</summary>
<br>

[Français](README.fr.md) · [English](../../README.md) · [Português (Portugal)](README.pt-PT.md) · [Português (Brasil)](README.pt-BR.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Svenska](README.sv.md) · [Čeština](README.cs.md) · [Slovenčina](README.sk.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [עברית](README.he.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md) · [हिन्दी](README.hi.md) · [Suomi](README.fi.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Ελληνικά](README.el.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Català](README.ca.md) · [Slovenščina](README.sl.md) · [Eesti](README.et.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [தமிழ்](README.ta.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [粵語](README.yue.md)

</details>

</div>

**Llamamiento a la revisión por pares, contraejemplos y replicaciones independientes.** Más allá de publicar una extensión de navegador de uso diario para Twitch, este repositorio y sus repositorios públicos de investigación asociados ([twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request), [kick-translator-research](https://github.com/kilworks/kick-translator-research), [kct-detection-langue](https://github.com/kilworks/kct-detection-langue), [kick-chat-translator](https://github.com/kilworks/kick-chat-translator)) documentan la ingeniería empírica detrás de la traducción de chat en directo. Cada modelo rechazado, hipótesis fallida, sonda adversaria y error detectado por testigos en rojo permanece documentado abajo para que otros ingenieros puedan auditar, replicar o refutar estas afirmaciones. Abre una [incidencia](https://github.com/kilworks/twitch-chat-translator/issues) con una superficie que falle, un caso de emote roto o una contramedición, o únete al [Discord de Chat Translator](https://discord.gg/xM2C33PkmR) para recibir comentarios en directo, actualizaciones diarias en `#stats` y [`#open-problems`](https://discord.gg/jXSfz4sp9c).

---

## Alcance global, Google Analytics en directo y comunidad

![Crecimiento de usuarios en tiendas de Twitch Chat Translator e idiomas de interfaz GA4 con consentimiento en directo](../../figures/fig0_global_reach_and_ga4.png)
*Figura 0: Izquierda: crecimiento diario combinado de usuarios en tiendas durante 28 días desde `store_history.csv` (`2026-11-23` a `2026-12-20`: TCT `88 -> 208`, `+136%`; KCT `279 -> 380`, `+36%`). Derecha: idiomas de interfaz en GA4 con consentimiento en directo durante 28 días (`2026-11-23` a `2026-12-20`, `K >= 3`, solo porcentajes).*

Gráfico diario actualizado automáticamente desde `origin/stats` (los totales de tiendas cuentan cada instalación; los desgloses proceden estrictamente de usuarios que aceptaron la telemetría anónima de uso, agrupando en `Other` las categorías con menos de 3 usuarios):

![Estadísticas de uso de Kick Chat Translator y Twitch Chat Translator](https://raw.githubusercontent.com/kilworks/twitch-chat-translator/stats/stats.png)

| Señal | Cifra actual | Ventana / Fuente | Nota de privacidad y metodología |
|---|---|---|---|
| **Usuarios en tiendas en directo (combinados)** | **208** (`193` Chrome + `15` Firefox ADU; `+136%` / `+120` usuarios en 4 semanas desde `88`) | `2026-12-20` (`origin/stats:users.json` + API de AMO) | Cuenta todas las instalaciones de Chrome y Firefox (la insignia `users.json` solo mide Chrome). |
| **Idiomas de interfaz GA4 opcionales (`28d`)** | `en-US 33.3%`, `fr 13.3%`, `ko 10.0%`, `Other 43.3%` | `2026-11-23`..`2026-12-20` (propiedad GA4 `561930909`) | Solo con consentimiento (desactivado por defecto); solo porcentajes `%`; `K_ANON = 3` agrupa `<3` usuarios en `Other`. |
| **País en GA4 Measurement Protocol** | `(not set)` por diseño | Todas las fechas (`2026-11-02`..`2026-12-20`) | Los eventos usan GA4 Measurement Protocol sin `user_location`, así que GA4 no registra el país por IP. |
| **Exportación por países de Chrome Web Store** | Aún no adjuntada para TCT | Panel de desarrolladores de CWS | Aún no se ha exportado el CSV por región de Chrome Web Store para TCT; la adopción en directo se sigue mediante los totales diarios de tiendas y los idiomas de interfaz de GA4 de arriba. |
| **Comunidad y `#stats` diario** | [Unirse al Discord](https://discord.gg/xM2C33PkmR) · [`#open-problems`](https://discord.gg/jXSfz4sp9c) | Publicaciones diarias y semanales de telemetría en directo | Haz preguntas, informa de roturas en superficies o emotes de Twitch o consulta las estadísticas públicas diarias en `#stats`. |

---

## Índice

1. [Tesis ejecutiva, restricciones del producto y frontera de un vistazo](#1-tesis-ejecutiva-restricciones-del-producto-y-frontera-de-un-vistazo)
2. [Guía de usuario, recorrido visual, ajustes e idiomas compatibles](#2-guía-de-usuario-recorrido-visual-ajustes-e-idiomas-compatibles)
3. [Índice maestro de conjuntos de datos empíricos, estudios y sondas](#3-índice-maestro-de-conjuntos-de-datos-empíricos-estudios-y-sondas)
4. [Identificación de idioma en el dispositivo: de `franc-min` a `st3all-lin` (3.01 MB Int8)](#4-identificación-de-idioma-en-el-dispositivo-de-franc-min-a-st3all-lin-301-mb-int8)
5. [Resolución de la ambigüedad de la escritura Han: chino simplificado, tradicional, japonés y cantonés](#5-resolución-de-la-ambigüedad-de-la-escritura-han-chino-simplificado-tradicional-japonés-y-cantonés)
6. [Motores de traducción, evaluaciones de calidad MQM y modos de fallo de los servicios](#6-motores-de-traducción-evaluaciones-de-calidad-mqm-y-modos-de-fallo-de-los-servicios)
7. [Lingüística del chat en directo: brevedad, transliteración, risas, tecleo aleatorio y ruido de emotes](#7-lingüística-del-chat-en-directo-brevedad-transliteración-risas-tecleo-aleatorio-y-ruido-de-emotes)
8. [Rendimiento en tiempo de ejecución, estabilidad de memoria e ingeniería del DOM multisuperficie de Twitch](#8-rendimiento-en-tiempo-de-ejecución-estabilidad-de-memoria-e-ingeniería-del-dom-multisuperficie-de-twitch)
9. [Ingeniería del paquete, cronología de versiones (v1.0.0 a v1.4.1) y familia de 6 plataformas](#9-ingeniería-del-paquete-cronología-de-versiones-v100-a-v141-y-familia-de-6-plataformas)
10. [Privacidad, superficie de seguridad, aislamiento de secretos y procedencia de la cadena de suministro](#10-privacidad-superficie-de-seguridad-aislamiento-de-secretos-y-procedencia-de-la-cadena-de-suministro)
11. [Ingeniería de verificación: más de 2,550 pruebas unitarias, compuertas de navegador sin conexión y telemetría de uso en producción](#11-ingeniería-de-verificación-más-de-2550-pruebas-unitarias-compuertas-de-navegador-sin-conexión-y-telemetría-de-uso-en-producción)
12. [Catálogo completo de hipótesis rechazadas, vías muertas y errores detectados por testigos](#12-catálogo-completo-de-hipótesis-rechazadas-vías-muertas-y-errores-detectados-por-testigos)
13. [Preguntas frecuentes y solución de problemas](#13-preguntas-frecuentes-y-solución-de-problemas)
14. [Guía completa de reproducción, mapa del repositorio, cuestiones abiertas, investigación relacionada y licencia](#14-guía-completa-de-reproducción-mapa-del-repositorio-cuestiones-abiertas-investigación-relacionada-y-licencia)

---

## 1. Tesis ejecutiva, restricciones del producto y frontera de un vistazo

### El problema central

Traducir limpiamente el chat en directo de Twitch dentro de una extensión de navegador es más difícil que traducir una página web estándar porque cinco restricciones técnicas chocan en cada mensaje entrante:

1. **DOM de Twitch fragmentado y reemplazos de chat de terceros.** Un mismo canal de Twitch puede leerse a través de **7 superficies** (emisión en directo, ventana emergente, iframe integrado entre orígenes mediante `all_frames: true`, vista de moderador, gestor de retransmisión en `dashboard.twitch.tv`, repeticiones VOD y repeticiones de clips en `www.twitch.tv` y `m.twitch.tv`) y **3 estructuras DOM distintas** (Twitch nativo + BTTV/FFZ, el renderizador de reemplazo de 7TV y las listas de repetición de VOD/clips). Además, las extensiones de emotes de terceros usan la tecla **Tab** para el autocompletado de emotes, y Twitch reserva **Alt+T** para el modo cine.
2. **Vocabulario de emotes de terceros y fragilidad de sus API.** Los chats de Twitch están saturados de nombres de emotes específicos de cada canal de 7TV, BetterTTV y FrankerFaceZ que aparecen como palabras normales al escribir o cuando un espectador no tiene instaladas esas extensiones. Sin filtrarlos, Google Translate destroza los nombres de emotes el **44%** de las veces, mientras que una caché ingenua trata un `429` o `5xx` de 7TV/BTTV/FFZ como "cero emotes" durante minutos salvo que se conserven los conjuntos previos.
3. **Brevedad extrema y patología del chat en directo.** En un chat medido en directo (`804` mensajes únicos durante 8.5 horas), la longitud mediana es de **15 caracteres**, el **61%** cae por debajo del umbral de 20 caracteres de `franc-min`, el **67%** está en MAYÚSCULAS y el **28%** es una sola palabra. En `15,155` líneas en directo en `31` idiomas, el **7.1%** de los caracteres es ruido sin contenido (`kkkk`, risas gritadas, emojis pegados).
4. **Coste asimétrico del error y veredictos hostiles en la nube.** Borrar en silencio una línea que el espectador quería leer cuesta `20x` más que dejar que la detección automática en la nube gestione una línea incierta (`10` frente a `0.5` en el modelo de coste prerregistrado). En sondas controladas (`780` frases cortas), Google Translate (`sl=auto`) etiquetó erróneamente el **98.7%** del chino tradicional sin marcar (`148/150`) y el **66.7%** del cantonés sin marcar (`40/60`) como inglés (`en`), descartando en silencio **318 de 1,091** líneas puntuadas de `design` en TCT para lectores de inglés antes de construir la guarda de veredicto.
5. **Entorno de seguridad MV3 sin servidor ni cuenta.** Todo se ejecuta en el navegador del usuario en Chrome, Brave, Edge (`>= 111`) y Firefox (`>= 128`) con cero servidor propietario, cero `web_accessible_resources`, aislamiento estricto de secretos solo en el dispositivo (`storage.local` + `TRUSTED_CONTEXTS` en Chromium), retirada de traducciones ante acciones de moderación y supervivencia ante expulsiones del service worker de MV3.

### La arquitectura defendida

Twitch Chat Translator comparte **archivos idénticos byte a byte** (`sister.txt`) con [Kick Chat Translator](https://github.com/kilworks/kick-chat-translator) y combina ese núcleo probado empíricamente con una capa dedicada a las superficies de Twitch (`src/content/selectors.ts`, `src/content/twitchApi.ts`, `src/content/compose.ts`, `src/shared/bots.ts`):

- **Escudo multisuperficie del DOM y emotes de Twitch (`src/content/twitchApi.ts`, `selectors.ts`):** se acopla a las 7 superficies de Twitch (`all_frames: true`), consulta `gql.twitch.tv` para el idioma de emisión, el ID numérico de sala y el juego en curso, obtiene conjuntos globales y de canal de `7tv.io`, `api.betterttv.net` y `api.frankerfacez.com` (manteniendo el último conjunto conocido ante `429`/`5xx`, reintentando al cabo de `1 min` y cancelando llamadas bloqueadas a los `20 s`), elimina traducciones cuando un moderador borra/expulsa/silencia un mensaje y cede `Tab` al autocompletado de 7TV/BTTV antes de insertar la traducción al escribir.
- **Reglas deterministas previas al modelo en `content.js` (`161.0 KB` sin comprimir, `-40.4%` desde `269.9 KB`):** barreras exclusivas de escritura, tablas Han de OpenCC basadas en datos (`506` tradicionales, `592` simplificados, `151` exclusivos del japonés), priores de flujo con decaimiento exponencial (`0.014 us/línea`), contador de flujo cantonés, léxico de `45` formas de risa escrita, filtro combinado de tecleo aleatorio y protección de URL, `@menciones` y emotes.
- **Clasificador lineal en el dispositivo con carga diferida en el service worker (`public/lid/st3all-lin.bin`, `3.01 MB` int8, verificado con FNV-1a):** entrenado sobre `4,098,036` filas (`2.30M` Tatoeba aumentado + `~360k` líneas pseudoetiquetadas de Kick y Twitch x5), con ejecución en **0.013 ms p50** (`0.044 ms p95`), escalado de temperatura escalar (`T = 0.533974`) y umbrales de confianza `0.90` antes de recurrir a `chrome.i18n.detectLanguage`.
- **Cascada de 4 servicios priorizando la nube con respaldo en el dispositivo:** Google Translate -> DeepL (clave propia opcional, solo en el dispositivo) -> MyMemory (correo de contacto local opcional que sube el tope `5,000 -> 50,000` palabras/día) -> Lingva HTTPS propio, más la API integrada `Translator` de Chromium como respaldo (o principal a elección del usuario).

### Frontera de ingeniería de un vistazo en todos los ejes

| Subsistema | Base inicial (`v1.0.0` / KCT `v3.6.2`) | En producción (`v1.4.1`) | Mejora medida | Alcance de verificación | Compromiso / precio honesto |
|---|---|---|---|---|---|
| **Identificación de idioma (`st3all-lin`)** | `franc-min` + reglas | Lineal int8 de `3.01 MB` en SW (umbral `0.90`) + respaldo `i18n` | Coste `test2` **-58.0%** Brave (`0.626 -> 0.263`), **-48.6%** Chrome (`0.494 -> 0.254`), **-43.3%** Firefox (`0.472 -> 0.268`); errores brutos Tatoeba **-92%** (`497 -> 39`); `46,935` líneas Twitch con confianza erróneas **375 -> 313** | `test2` (`5,248` líneas, `1,020` canales, IC al 95%) + `46,935` líneas etiquetadas de Twitch | El zip de la extensión sube a `~3.4 MB`; `ms -> id` (`40/120`) sigue siendo el par más difícil; adaptación LID por canal aplazada por deriva de `7.17%` en canales largos |
| **Desambiguación Han y cantonés** | Tablas manuales `45` Trad / `45` Simp, sin guarda de veredicto | Tablas OpenCC `506` Trad / `592` Simp / `151` solo JP + prior de flujo + contador Yue | Borrados EN en `design` TCT **318 -> 0** (`-15.81` coste pareado); cobertura China continental **+44.6 pp** (`37.8 -> 82.4%`); Taiwán **+18.5 pp** (`59.3 -> 77.8%`); omisiones Yue **36.7% -> 0.1%** | `design` TCT (`3,581` líneas, `1,091` veredictos), `~340k` líneas Han, `83` canales Twitch, `100 x 300` flujos Yue | `+3.8 KB` gzip (`+213 B` guarda, `+3,275 B` listas, `+539 B` A2b, `+351 B` prior TCT); cantonés leído como `zh-tw` subió `25.1% -> 36.6%`; el prior se reinicia al cambiar el canal del mensaje |
| **Multisuperficie y escudo de emotes Twitch** | `v1.0.0` (`42/45` líneas de clip omitidas; 429 vaciaba emotes) | 7 superficies (`all_frames: true`), 3 formas DOM, resiliencia con caché previa 7TV/BTTV/FFZ, prioridad Tab en Slate, borrado por mod | Cobertura en clips **6.7% -> 100%** (`3/45 -> 45/45`); conjuntos de emotes sobreviven a `429`/`5xx` (reintento `1 min`, límite `20 s`); `0` conflictos con modo cine (`Alt+Shift+T`) | `twitch-dom`, `twitch-compose`, `twitch-live`, `translate-seventv`, `scripts/dom-drift.ts` | Consulta `gql.twitch.tv` y `7tv.io`/`BTTV`/`FFZ` con el ID de sala incluso en modo solo en el dispositivo (documentado en `PRIVACY.md`) |
| **Cascada de motores de traducción** | Predeterminado `local-first`, `lingva.lunar.icu` | Predeterminado `cloud-first` (Google -> DeepL -> MyMemory -> Lingva propio) + respaldo en el dispositivo | Penalización MQM **0.90** (Google) frente a **1.38** (Chrome Translator) frente a **2.34** (MyMemory) frente a **2.82** (Gemini Nano); reintentos innecesarios **598 -> 310 (-48%)** | Jueces ciegos MQM (`454` a `686` salidas, kappa `0.73 a 0.81`); `2,900` líneas reales | La latencia en la nube (`450 a 1,618 ms`) supera la local (`22 ms` p50, `n=8`); DeepL sigue sin medirse en MQM (sin clave) |
| **Peso del paquete y sobrecarga en chat rápido** | `popup.js` `1,010.7 KB` (`v1.0.0`), `content.js` `269.9 KB` (`v1.3.0`), `"..."` inmediato | `popup.js` `162.9 KB` (carga diferida 1 idioma), `content.js` `161.0 KB`, `"..."` diferido, agrupador `40 ms` | `popup.js` **-84.0%**; `content.js` **-40.4%**; destellos de espera a `25` msg/s **780 -> 145/min (-81.4%)**, tareas **-30%**, layouts **-60%**; coste por fila **0.2 ms p50** (margen `55x` sobre fotograma) | `audit-poids`, `row-cost.mjs`, `cold-start.mjs`, `probe-long-session.mjs` (`1,200` msgs) | La primera llamada LID incurre en una decodificación única de `37 ms` en el SW (`+15 MB` de heap en SW) |
| **Superficie de seguridad y privacidad** | Correo MyMemory en `storage.sync` (`v1.4.0`), riesgo de clave DeepL sincronizada | Secretos en `storage.local`, `TRUSTED_CONTEXTS` en Chromium, lista blanca SW de `10` tipos, `0` WAR, procedencia firmada | **0** sumideros `innerHTML` no confiables; **0** avisos `npm audit` en prod; **2/2** zips idénticos byte a byte; la exportación elimina secretos y elección GA4 | `probe-key-storage`, `probe-render-sinks`, `probe-archive`, OpenSSF Scorecard | Firefox carece de `TRUSTED_CONTEXTS` (aislamiento aplicado por la lista blanca del SW); subidas manuales a tiendas (sin claves de tienda en CI) |

### Estado en producción y advertencias honestas

`Twitch Chat Translator v1.4.1` está publicado en Chrome Web Store y Mozilla Add-ons (`208` usuarios totales en tiendas el 2026-12-19, `+48` usuarios en 7 días, `47.6k` líneas de chat opcionales traducidas en 7 días). Se aplican seis límites explícitos a las mediciones siguientes:

1. **Mezcla estratificada frente a tráfico natural.** Los principales bancos multilingües (`2,000` + `963` + `5,248` líneas) están estratificados por idioma declarado del canal (`>= 30`/idioma donde hay datos). Miden precisión por idioma y coste de error, no proporciones globales naturales del tráfico de Twitch.
2. **Jueces y anotadores basados en modelos.** Las penalizaciones MQM y etiquetas oro de idioma proceden de parejas de jueces/anotadores LLM ciegos independientes (kappa `0.95 a 0.96` en idioma, `0.73 a 0.81` en MQM), no de anotadores humanos nativos remunerados. Los propios metadatos de idioma de canal de Twitch/Kick discreparon de los anotadores en el **11.0%** de las líneas japonesas y el **4.5%** de las chinas solo Han.
3. **MQM de DeepL y E2E en Gecko sin medir.** DeepL nunca se puntuó en MQM (sin clave API en el corredor). Las compuertas automatizadas de Playwright se ejecutan en Chromium; Firefox (el `37%` de los usuarios activos opcionales de TCT) se verifica mediante `web-ext`, comprobaciones de paridad de manifiesto y pruebas manuales en lugar de E2E completo con Playwright en Gecko.
4. **Razón de latencia en el dispositivo confundida.** La comparación en vivo de `22 ms` frente a `1,618 ms` (`n=8` `en->fr` en el dispositivo frente a `n=200` todos los pares en la nube, medida en el núcleo compartido) está confundida por par y tamaño muestral (`p95 = 210 ms` con `n=8` equivale al máximo).
5. **Supuesto QWERTY en el filtro de tecleo aleatorio.** La detección por adyacencia de filas asume QWERTY y no ha sido auditada en AZERTY, QWERTZ, turco F, Dvorak ni teclados táctiles móviles.
6. **Adaptación LID por canal aplazada.** La adaptación causal por canal bajó aún más el coste en Brave en `test2` (`0.261 -> 0.188`), pero sigue sin publicarse tras una auditoría de `313,989` líneas / `2,050` canales que demostró deriva monótona en canales largos (`0.09% -> 7.17%` pasadas `1,000` líneas seguras).

### Rigor experimental y protocolo de medición

Todos los bancos de pruebas y cambios siguen cinco reglas de ingeniería prerregistradas compartidas en [twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request), [kick-translator-research](https://github.com/kilworks/kick-translator-research) y `docs/han-detection.md`:

- **Reglas de decisión prerregistradas antes de leer el conjunto de prueba.** Umbrales, topes gzip (`<= +4,000 B` para tablas Han), razones de velocidad (`<= 1.10x` mediana, `<= 1.25x` p95) y restricción de cero aumentos en borrados se fijan antes de evaluar `test2` o `ds4`.
- **Aislamiento temporal y por hash.** `test2` (`5,248` líneas) se capturó estrictamente después del corte de entrenamiento `2026-11-22 21:00 UTC`; `design` (`3,608` líneas) y `frais` (`3,655` líneas) están fijados con SHA-256; las canalizaciones de entrenamiento lanzan `LeakError` ante cualquier solapamiento de texto.
- **IC bootstrap pareados agrupados por canal (`1,000` extracciones).** Como los mensajes de un mismo canal están correlacionados, los intervalos de confianza remuestrean canales enteros. Un candidato solo se publica si su IC completo al 95% cae por debajo de `0`.
- **Testigos en rojo obligatorios.** Cada compuerta de navegador sin conexión y cada corredor de pruebas debe fallar primero con un testigo roto (p. ej. `st2tw-b16` frente a `base-b16` da IC `[+0.0170, +0.0469]`; quitar la cadena de respaldo deja `620` pruebas unitarias en verde y pone `translate-repli` en rojo).
- **Cero ejecuciones descartadas y precios documentados.** Las rutas rechazadas (15 MLP neuronales, Pasada A2, Gemini Nano, preconversión de Arabizi, retirada puntual de 5 caracteres Han) y los precios documentados (cantonés leído como `zh-tw` subiendo `25.1% -> 36.6%`) se publican junto a los aciertos.

---

## 2. Guía de usuario, recorrido visual, ajustes e idiomas compatibles

### Cómo funciona

1. **Instala la extensión** desde Chrome Web Store o Mozilla Add-ons y abre cualquier emisión de Twitch (`www.twitch.tv`, `m.twitch.tv` o `dashboard.twitch.tv`). Una barra de estado morada en la parte superior del chat confirma que está activa.
2. **Lee en tu idioma.** Cada mensaje entrante obtiene su traducción justo debajo en el idioma de tu navegador en directos, chat emergente, incrustaciones, vista de moderador, gestor de retransmisión, VODs y clips.
3. **Responde en el idioma del canal.** Escribe una respuesta en tu idioma. Una vista previa en directo encima del cuadro del chat muestra la traducción al idioma de emisión del canal (leído de Twitch a través de `gql.twitch.tv`). Pulsa **Tab**, **Ctrl/Cmd+Intro** o haz clic en la vista previa para ponerla en el cuadro.

Si además usas **7TV** o **BetterTTV**, **Tab** completa primero el emote y solo inserta la traducción cuando el autocompletado no tenía nada que completar. **Ctrl/Cmd+Intro** y hacer clic en la vista previa siempre insertan la traducción.

### Recorrido visual de la interfaz en producción

| El chat, traducido conforme avanza | La ventana emergente de la barra |
|---|---|
| <img src="../../screenshots/chat.png" alt="Chat de Twitch donde cada mensaje en español lleva su traducción al inglés debajo, con la barra de estado de la extensión sobre la lista" width="380"> | <img src="../../screenshots/popup.png" alt="Ventana emergente de la extensión con idioma de destino, estilo de visualización, ajuste de vista previa al escribir y cadena de servicios" width="380"> |

| Lo que escribes, antes de enviarlo | Elige un idioma o deja que elija |
|---|---|
| <img src="../../screenshots/compose.png" alt="Cuadro de escritura con un mensaje en inglés y una vista previa encima que muestra la versión en español que se enviará" width="380"> | <img src="../../screenshots/languages.png" alt="Cuadrícula buscable de banderas y nombres de idiomas, con el idioma del canal en primer lugar" width="380"> |

*Las cuatro capturas y el GIF principal de arriba se generan directamente desde la compilación publicada (`node test/e2e/store-shots-fixture.mjs --gif`) en una sala de chat sintética con alias inventados y traducciones locales simuladas, de modo que ningún espectador real aparece en este repositorio.*

### Matriz de funciones principales

- **43 idiomas de extremo a extremo:** traducción del chat y toda la interfaz de la extensión (opciones, ventana emergente, barra del chat, motivos de omisión) en los 43 idiomas, incluidos diseños RTL (árabe, hebreo, persa) y variantes regionales diferenciadas (`pt-BR` frente a `pt-PT`, `zh-CN` frente a `zh-TW`, cantonés `yue`).
- **Las 7 superficies de chat de Twitch:** directo, chat emergente, chat de reproductor incrustado (`all_frames: true`), vista de moderador, gestor de retransmisión, repeticiones VOD y repeticiones de clips en `www.twitch.tv`, `m.twitch.tv` y `dashboard.twitch.tv`, con o sin 7TV, BTTV y FFZ instalados.
- **Protección de emotes incluso sin 7TV/BTTV/FFZ instalados:** descarga nombres de emotes globales y del canal desde `7tv.io`, `api.betterttv.net` y `api.frankerfacez.com` para mantenerlos intactos tanto en las traducciones entrantes como en tus borradores al escribir.
- **Integrada con la moderación:** cuando un moderador borra un mensaje, aplica una expulsión temporal o banea a un usuario, la traducción adjunta desaparece con él.
- **Cuatro estilos de visualización:** "Debajo" del mensaje (predeterminado recomendado), "A continuación" en la misma línea, "Reemplazar" el original o solo "Al pasar el ratón" (cero llamadas de red hasta situar el cursor).
- **Control por canal sin recargar:** pausa un canal desde la barra del chat sin afectar a otros; la opción **"Traducir un canal solo después de activarlo en la barra"** deja cada canal nuevo sin traducir hasta activarlo en la pestaña; los cambios de canal SPA y las actualizaciones de la extensión mantienen las pestañas abiertas traduciendo mediante `chrome.scripting`.
- **Filtros granulares y aspecto nativo:** omite bots habituales de Twitch (`StreamElements`, `Fossabot`, `Moobot`, `Streamlabs`, `Nightbot`), silencia usuarios o canales, oculta palabras clave bloqueadas (palabra completa), filtra por "Idiomas de origen permitidos" (mostrando una insignia de filtro cuando se retienen `>= 3` de las últimas `10` líneas), aplica reglas de "Glosario" y sigue automáticamente el tema oscuro o claro de Twitch.
- **Navegadores:** Chrome, Brave, Edge (`>= 111`, Tailwind 4 `color-mix()` / `lab()`) y Firefox (`>= 128`: las versiones anteriores rechazan la declaración de recogida de datos del manifiesto).

### Referencia de ajustes (6 pestañas y atajos de teclado)

Haz clic en el icono de engranaje de la barra del chat, o haz clic derecho en el icono de la barra de herramientas y elige "Opciones" (se abre en **Aspecto**; cada ajuste se aplica al instante):

| Pestaña / Superficie | Controles y comportamiento |
|---|---|
| **Aspecto** | "Idioma de traducción", "Estilo de visualización" ("Debajo", "A continuación", "Reemplazar", "Al pasar el ratón"), "Mantener visible el texto original" y "Mostrar la insignia del idioma de origen", "Tamaño del texto", "Interlineado", "Fuente", "Color de énfasis", "Tema del chat" ("Como Twitch" / "Siempre oscuro" / "Siempre claro"), "Vista previa al escribir", "Al hacer clic en la vista previa" y modo automático frente a "Traducir un canal solo después de activarlo en la barra". |
| **Servicios** | Orden de prioridad de motores mediante arrastrar y soltar con estado en vivo ("Listo" / "En pausa") por servicio, "Estrategia" ("Primero en la nube y, si hace falta, en el dispositivo (recomendado)", "Primero en el dispositivo y, si hace falta, en la nube", "Solo en el dispositivo (no se envía nada por internet)"), "Clave de API" de DeepL solo local, "Correo electrónico de contacto (opcional)" local para MyMemory (`5,000 -> 50,000` palabras/día) y URL `https://` de instancia propia de Lingva. |
| **Filtros** | Interruptor "Ignorar bots del chat", "Usuarios bloqueados", "Canales permitidos (traducir solo en estos)" y "Canales bloqueados" (los canales excluidos muestran `"No se traduce aquí"` en directo, ventana emergente, vista de moderador y VODs), "Ocultar mensajes que contengan" (palabra completa), fichas seleccionables de "Idiomas de origen permitidos" y "Glosario" de reemplazo. |
| **Avanzado** | "Máximo de entradas de la caché" IndexedDB (`15,000` predeterminado) y "Conservar las traducciones durante (horas)" (`72 h`), "Traducciones simultáneas", "Límite por canal (solicitudes/min)" y "Copia de seguridad" JSON ("Exportar ajustes" / "Importar ajustes", que excluye estrictamente la clave de DeepL, el correo de MyMemory, la URL de Lingva y el consentimiento de estadísticas; los canales en pausa y el idioma de cada canal sí están en el archivo). |
| **Actividad** | Contadores en vivo (mensajes traducidos, servidos desde la caché, reparto por servicio, idiomas vistos en el chat) y **"Leer decisiones"**, un búfer circular de 50 entradas que explica por qué cada línea reciente se tradujo o se dejó tal cual. |
| **Acerca de** | "Versión" instalada, resumen de "Cómo se convierte un mensaje en traducción", interruptor "Compartir estadísticas de uso anónimas" y enlaces a los repositorios públicos de investigación. |
| **Teclado y barra** | `Alt+Shift+T` activa o desactiva la traducción del chat (evitando deliberadamente `Alt+T`, que es el modo cine de Twitch); `Alt+W` activa o desactiva la vista previa al escribir. El botón de idioma de la barra de acciones debajo del cuadro de mensaje elige tu idioma de escritura; la barra superior elige tu idioma de lectura. |

### Los 43 idiomas compatibles

| Familia de escritura | Idiomas incluidos (chat + interfaz completa) | Tratamiento regional / de escritura |
|---|---|---|
| **Latino (27)** | Inglés (`en`), francés (`fr`), español (`es`), portugués (`pt-PT`), portugués de Brasil (`pt-BR`), alemán (`de`), italiano (`it`), neerlandés (`nl`), polaco (`pl`), sueco (`sv`), checo (`cs`), eslovaco (`sk`), rumano (`ro`), turco (`tr`), vietnamita (`vi`), indonesio (`id`), finés (`fi`), noruego (`no`), danés (`da`), húngaro (`hu`), catalán (`ca`), esloveno (`sl`), estonio (`et`), lituano (`lt`), letón (`lv`), malayo (`ms`), filipino (`tl`) | `pt-BR` y `pt-PT` se mantienen separados; variantes de chat sin tildes y romanizadas entrenadas en `st3all-lin`; 42 de 43 localizados en fichas de tiendas. |
| **CJK / Han (4)** | Japonés (`ja`), chino simplificado (`zh-CN`), chino tradicional (`zh-TW`), cantonés (`yue`) | Tablas OpenCC `506` Trad + `592` Simp + `151` solo JP, Bopomofo (`U+3105..U+312F`), prior de flujo con decaimiento exponencial y contador de flujo cantonés. |
| **Cirílico (3)** | Ruso (`ru`), ucraniano (`uk`), búlgaro (`bg`) | Separaciones por letras exclusivas (`і, ї, є, ґ` para `uk`; vocal `ъ` + cópula para `bg`); cirílico mongol (`ө, ү`) aislado explícitamente del ruso. |
| **Árabe / RTL (3)** | Árabe (`ar`), hebreo (`he`), persa (`fa`) | Diseño RTL completo (`dir="auto"`, `unicode-bidi: isolate`), conjunto de compuertas RTL para 43 idiomas (`audit-rtl`, `audit-surfaces-rtl`), separación de letras persas (`پ چ ژ گ ک ی`) tras la barrera de urdu y detección de Arabizi `[3579]`. |
| **Otras escrituras no latinas (6)** | Coreano (`ko`), tailandés (`th`), hindi (`hi`), griego (`el`), bengalí (`bn`), tamil (`ta`) | Gestión de jamo coreano suelto; aumento sintético de hinglish y bengalí en latino en `st3all-lin`; `ko/th/el/he` alcanzan 100% de precisión en sondas de texto corto. |

### Instalación (tiendas y archivo zip manual de GitHub Releases)

- **Recomendada (actualización automática):** [Chrome, Brave, Edge (Chrome Web Store)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib) | [Firefox (Mozilla Add-ons)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
- **Instalación manual desde un zip de GitHub Releases:** descarga `twitch-chat-translator-*-chromium.zip` o `*-firefox.zip` en [Releases](https://github.com/kilworks/twitch-chat-translator/releases/latest) y descomprímelo.
  - **Chrome / Brave / Edge (111+):** abre `chrome://extensions`, activa el modo de desarrollador, haz clic en **Cargar descomprimida** y selecciona la carpeta extraída.
  - **Firefox (128+):** abre `about:debugging#/runtime/this-firefox`, haz clic en **Cargar complemento temporal** y elige `manifest.json` (Firefox borra los complementos temporales al reiniciar).
  - *Nota:* desactiva la copia de la tienda si usas una copia descomprimida para no traducir dos veces cada línea. Las compilaciones manuales consultan GitHub Releases como máximo una vez cada 6 horas para mostrar una insignia de actualización en el icono.

---

## 3. Índice maestro de conjuntos de datos empíricos, estudios y sondas

Cada regla de detección, filtro, peso del modelo y salvaguarda del DOM en Twitch Chat Translator está respaldada por datos empíricos indexados en los repositorios públicos de `kilworks`:

| # | Estudio / Conjunto de datos | Repositorio público | Alcance y tamaño muestral exacto | Medición clave exacta | Veredicto / impacto en producción |
|---|---|---|---|---|---|
| 01 | **Sesión en directo en español de 8.5 h** | `kick-translator-research` (`14.1`) | `804` mensajes únicos, 1 canal en directo, `8.5 h` | Mediana **15 caracteres**, **61%** `<20` car., **67%** TODO MAYÚSCULAS, **28%** palabra única; `213/234` omisiones = repeticiones del mismo usuario | Estableció las restricciones centrales de brevedad y repetición |
| 02 | **Auditoría de ruido y ReDoS PR #37** | `kick-translator-research` (`E 4.121, 4.126`) | `15,155` líneas en vivo (`31` idiomas) + `16,060` líneas distintas | **7.1%** caracteres de ruido sin contenido; detectó **ReDoS de 18 minutos** en una línea de 73 `K` (corregido y verificado en `12,093,235` cadenas) | Publicado limpiador de ruido + regex de risa inmune a ReDoS |
| 03 | **Banco de chat multilingüe #1 (`dev`/`heldout`)** | `kick-translator-research` y `kct-detection-langue` | `14,728` brutas -> `2,000` estratificadas (`1,007` dev / `993` heldout, `711` / `700` acordadas); 2 anotadores ciegos (**kappa 0.960**) | Cambio de código **4.6%** (`91/2,000`); errores con confianza **0.4%** (`3/700`); `franc` bruto mal **116/700** -> Chrome `i18n` **15**, Firefox **26** | Ancló la función de coste LID, calibración y respaldo `i18n` |
| 04 | **Banco de chat de idiomas minoritarios #2** | `kick-translator-research` (`E 4.126`) | `963` líneas (`921` acordadas, `580` dentro de los 43, `95` fuera de los 43; **kappa 0.950**) | Con confianza **246** aciertos / **331** silencios / **3 (0.5%)** errores frente a **93** errores en bruto | Confirmó el piso de precisión en idiomas con menos recursos |
| 05 | **Matriz Tatoeba de 42 idiomas** | `kct-detection-langue` (`docs/data.json`) | `5,040` frases (`42` idiomas x `120`) | `master` **82.34%** (`4,150/5,040`, `497` errores brutos) -> `st3all-lin` **98.21%** (**39** errores brutos, **-92%**) | Banco de regresión fijado en la suite Vitest |
| 06 | **Corpus sin etiquetar Twitch + Kick (E9)** | `kct-detection-langue` (`journal.md`) | `1.7M+` líneas brutas (`740,386` IRC anónimo de Twitch + `249,859` Kick en instantánea, `45` idiomas) | Solo Twitch `st-twitch-b16` bajó coste dev a **0.2752** (probando generalización entre plataformas); `lid-st3all` combinado = `4,098,036` filas de entrenamiento | Entrenó el archivo publicado `st3all-lin.bin` (`3.01 MB`) |
| 07 | **Veredicto LID reservado tras el corte (`test2`)** | `kick-chat-translator` (`docs/language-identification.md`) | `5,974` líneas capturadas tras `2026-11-22 21:00 UTC` -> **5,248** líneas acordadas, **1,020** canales, `30` idiomas | Coste SW en producción: Brave **0.6261 -> 0.2629 (-58.0%)**, Chrome **0.4941 -> 0.2538 (-48.6%)**, Firefox **0.4723 -> 0.2680 (-43.3%)** | Publicado en TCT `v1.4.0` y KCT `v3.9.0` (`content.js` **-40.4%**) |
| 08 | **Barrido de 15 ejecuciones MLP neuronales (`LID2`)** | `kct-detection-langue` + InstaBox | `15` entrenamientos (`d32/64`, `h128/256`, `lr 0.0005..0.03`) en 3 oleadas | El mejor MLP `st3all-lr003-d32-h128` perdió en `test2`: simple **+0.0219** peor (`0.2871 vs 0.2652`), IC adaptado `[-0.0049, +0.0181]` | **Rechazado**; se mantuvo el modelo lineal `st3all-lin` |
| 09 | **Auditoría de deriva LID en canales largos** | `kct-detection-langue` (`REVUE.md` §8) | `313,989` líneas sin etiquetar en `2,050` canales | La contradicción frente al modelo simple sube **0.09% -> 1.76% -> 3.65% -> 5.20% -> 7.17%** pasadas `1,000` líneas seguras | Adaptación LID por canal **aplazada** pese a puntuar `0.188` en banco |
| 10 | **Sondas Google `sl=auto` y `sl` forzado** | `twitch-chat-translator-request` (`summary.txt`, `summary2.txt`) | `780` frases cortas (2-7 car.) + `354` solicitudes pareadas `single`/`multi`/`forced` | Chino Trad sin marcar -> **98.7%** `en` (`148/150`), marcado -> **100%** `en` (`60/60`), Yue -> **66.7%** `en` (`40/60`); lote == individual `354/354` | Demostró la causa raíz del borrado silencioso M1 (`318 -> 0` borrados TCT) |
| 11 | **Caso 001 Han de TCT y listas OpenCC** | `twitch-chat-translator` (`docs/han-detection.md`) y `*-request` | `design` TCT (`3,581` líneas, `1,091` veredictos), `frais` (`3,655` líneas Twitch), `~340,000` líneas Han, `ds3`/`ds4` | Borrados EN en `design` TCT **318 -> 0** (`-15.81` coste pareado, `+213 B` gzip); tablas `506/592/151`: TW **+18.5 pp**, CN **+44.6 pp**, JP->JP **+16.8 pp**, fuga JP **1.13% -> 0.73%** | Publicado en TCT `v1.2.0` (`+351 B` prior de flujo TCT); pasadas A1, A2 y B rechazadas |
| 12 | **Prior de flujo de canal Twitch y contador Yue** | `twitch-chat-translator` (`docs/han-detection.md`) | `83` canales Twitch (`47,578` líneas Han) + `31` unidades ZH Twitch (`109,916` líneas) + `100 x 300` flujos Yue | Prior presente **95.6-99.7%**, precisión **100%** (`0.014 us/línea`); `yue <= 0.4%` en las `31` unidades mandarín de Twitch; omisiones Yue **36.7% -> 0.1%** | Publicado en TCT `v1.2.0` |
| 13 | **Auditoría de paridad de reglas en 46,935 líneas de Twitch** | `twitch-chat-translator` (`CHANGELOG.md` `v1.3.0`) | `46,935` líneas etiquetadas + `2,900` líneas de reintento + `170` líneas MAYÚSCULAS | Respuestas erróneas con confianza **375 -> 313 (-16.5%)**; reintentos innecesarios **598 -> 310 (-48.2%)**; MAYÚSCULAS **104 vs 32** | Publicado en TCT `v1.3.0` |
| 14 | **Evaluaciones de calidad MQM multimotor** | `kick-translator-research` (`13.2`, `E 4.122..4.126`) | Google (`686`), MyMemory (`685`), Chrome Translator (`454`), Gemini Nano (`154` difíciles); 2 jueces ciegos (kappa `0.73-0.81`) | Penalización/línea: Google **0.90/1.30** < Chrome **1.38** < MyMemory **2.34** < Gemini Nano **2.82**; `sl` automático erróneo **6.75 -> 0.87** | Cambió el predeterminado a `cloud-first` (`v1.2.0`); rechazó Gemini Nano |
| 15 | **Auditoría de exclusividad OpenSubtitles** | `kick-translator-research` (`E 4.123, 4.127`) | `1,329` afirmaciones de reglas en `42` idiomas (`316` marcadas, kappa `0.626`) | Solo `3/6` eliminaciones propuestas superaron el corte reservado (`niy, dat, miks`: errores `11 -> 7`) | Depuró la tabla de reglas sin regresiones |
| 16 | **Censo de emotes 7TV / BTTV / FFZ** | `twitch-chat-translator` (`docs/STREAM-LEXICON.md`) | `359` canales en vivo (`119` con conjuntos 7TV), **21,135** emotes; conjuntos globales: 7TV `45`, BTTV `65`, FFZ `23` | `4,930` emotes en `>=3` canales, `1,145` en `>=10`; emotes sin quitar destrozados **44%** por Google; marcador `[n]` sobrevive **99/100** | Guió el escudo de emotes `twitchApi.ts` y la restauración de marcadores |
| 17 | **Sondas de ejecución, heap, expulsión y privacidad** | `kick-translator-research` (`appendix/D-scripts`, `32` sondas) | Coste DOM `600` filas, heap GC `1,200` msgs, arranque en frío y expulsión SW (`5` corridas), `8` formatos URL | Fila **0.2 ms p50**, frío **278 ms**, expulsión **+35 ms (0/5 perdidos)**, decaimiento heap **0.09**; detectó brecha `6/8` URL y fugas de secretos en `storage.sync` | Todas las correcciones de seguridad y rendimiento publicadas (`v1.1.2`, `v1.4.1`) |
| 18 | **Telemetría GA4 opcional y tiendas en vivo** | `origin/stats` (`stats.png`, `users.json`) | `588` usuarios totales en tiendas (`208` TCT `+48/sem` + `380` KCT), `300.0k` líneas opcionales/7d (`2026-12-19`) | TCT `47.6k` líneas/7d (Google **78%**, Caché **19%**, Otros **3%**); navegadores: Chrome **40%**, Firefox **37%**, Brave **13%**, Edge **10%** | Valida el retorno de la caché y la paridad prioritaria con Firefox |

---

## 4. Identificación de idioma en el dispositivo: de `franc-min` a `st3all-lin` (3.01 MB Int8)

![Frontera de identificación de idioma en el dispositivo: st3all-lin frente a franc-min y barrido neuronal de 15 ejecuciones](../../figures/fig1_lid_browser_frontier.png)
*Figura 1: (a) Coste asimétrico de error en el conjunto reservado `test2` (`5,248` líneas acordadas, `1,020` canales) en Brave, Chrome y Firefox: el modelo publicado `st3all-lin` reduce el coste de error un 58.0%, 48.6% y 43.3% respectivamente. (b) Frontera entre tamaño del modelo y coste simple en dev a lo largo de las iteraciones lineales, `fastText lid.176.ftz`, la ejecución `st-kick-b16` contaminada con hinglish y los 13 MLP neuronales rechazados del barrido de 15 ejecuciones en InstaBox.*

### 4.1 Por qué `franc-min` topó con un techo infranqueable

`franc-min` incluye perfiles de trigramas para solo **4 escrituras** (latino, cirílico, árabe y devanagari; `66` perfiles en total), mientras asigna `16 de 20` escrituras directamente a un único idioma. En chat en directo (`61%` por debajo de 20 caracteres), fallaba de tres formas acumulativas:

- **Alto suelo de error:** **24%** de error bruto en Tatoeba (**29%** en líneas cortas), **17%** erróneas (`121/711`) en chat real de desarrollo y **1,068** respuestas brutas erróneas en `test2` (ruta Brave).
- **Pesado impuesto en el script de página:** `franc-min` ocupaba `174,824 B` dentro de `content.js`, empujando el paquete inyectado hasta `269,928 B` en cada pestaña de Twitch y en cada iframe incrustado.
- **Descartes silenciosos fuera del inglés:** en una auditoría de 663 pares de descarte silencioso, **11 de 663 (1.7%)** se suprimieron falsamente como "ya está en tu idioma", los 11 en destinos distintos del inglés (`fr 4`, `pt 3`, `de 2`, `es 1`, `id 1`). Recortar idiomas no mapeados de `franc-min` liberó `0` bytes y convirtió silencios (`11 -> 1`) en respuestas erróneas (`13 -> 17`).

### 4.2 Función de coste asimétrica (prerregistrada antes del entrenamiento)

Macro-F1 trata un silencio inofensivo igual que borrar un mensaje que el espectador quería leer. `tools/lid/cost.py` evalúa cada candidato a través de **9 lectores simulados** (8 idiomas de destino predeterminados `fr, es, pt, de, en, ru, tr, ar` con `ignoreEnglish` activado, más 1 lector en francés con una lista blanca de origen `{en, es, pt}`) mediante pesos fijos:

| Resultado | Peso | Consecuencia operativa |
|---|---:|---|
| Mensaje borrado por error (omisión por mismo idioma, `ignoreEnglish` o descarte de lista blanca) | **10.0** | El espectador nunca ve una traducción que esperaba (restricción dura: **0** aumentos permitidos por lector/navegador) |
| Idioma de origen (`sl`) erróneo forzado en el motor en la nube | **5.0** | Corrompe la traducción resultante (p. ej. MQM salta de `1.02 -> 6.75` con `sl` erróneo) |
| Insignia de bandera de idioma errónea mostrada (sin borrado) | **1.0** | Ruido visual menor |
| Línea fuera de la lista blanca conservada (solo lector con lista blanca) | **1.0** | Traducción adicional no deseada |
| Silencio (`undefined`, la nube detecta automáticamente o devuelve sin cambios) | **0.5** | Respaldo seguro; la nube se encarga |

### 4.3 Arquitectura binaria `LID1` (`public/lid/st3all-lin.bin`)

La arquitectura ganadora es un modelo de regresión logística multinomial con hashing entrenado con Adam diferido (`lr = 0.2`, `epochs = 2`, tamaño de lote `8,192`, suavizado de etiquetas `0.1`, NumPy puro) sobre **`4,098,036`** filas de entrenamiento (`2,299,821` frases de Tatoeba aumentadas con eliminación de tildes NFD y romanización sintética de hindi/bengalí, más `~359,643` líneas pseudoetiquetadas de Twitch y Kick repetidas `5x`, limitadas a `30,000`/idioma, con exclusión estricta mediante `LeakError` de los textos de dev, reservados y banco Tatoeba). Cabe destacar que entrenar solo con IRC anónimo de Twitch (`st-twitch-b16`, fondo bruto de `740k`, cero solapamiento de canales con el dev de Kick) bajó el coste dev de `0.3058` a `0.2752`, probando la generalización entre plataformas.

**Extracción de características (`src/shared/lid/model.ts`):**
`NFKC -> minúsculas -> URLs a ' u ' -> dígitos [0-9] a '0' -> secuencias de 3+ caracteres idénticos a 2 -> colapsar espacios -> truncar a 256 puntos de código Unicode -> añadir espacios de borde -> extraer todos los n-gramas de caracteres de 1 a 4 + palabras completas con prefijo "w:" -> hash FNV-1a de 32 bits & 65535`.

**Estructura binaria exacta (`3,014,974` bytes, idéntica byte a byte a KCT mediante `sister.txt`):**

```text
Offset       Size (bytes)  Field
--------------------------------------------------------------------------
0x00000000             4   Magic ASCII 'LID1'
0x00000004             4   uint32 LE buckets = 65,536 (2^16, potencia de 2 validada)
0x00000008             4   uint32 LE classes = 42
0x0000000C             4   float32 LE temperature = 0.533974 (ajustada por NLL en dev par)
0x00000010           130   42 etiquetas de clase ISO UTF-8 con prefijo de longitud
0x00000092           168   float32 LE bias[42]
0x0000013A       262,144   float32 LE scale[65,536]  (max(|W[b]|) / 127 por cubeta)
0x0004013A     2,752,512   int8 weight[65,536 * 42]  (vista Int8Array sin copia)
0x002E013A             4   uint32 LE checksum FNV-1a de 32 bits (0x3e61590f)
--------------------------------------------------------------------------
Total          3,014,974   bytes (3.01 MB binario puro, cero base64, cero WAR)
```

- **Carga diferida en el SW (`src/background/lid.ts`):** se carga una sola vez en el primer mensaje IPC `lid.detect` mediante `fetch(chrome.runtime.getURL('lid/st3all-lin.bin'))` (`37 ms` de decodificación, `+15 MB` de heap en el SW). Cualquier fallo de firma mágica, límites o suma de verificación falla en abierto devolviendo `undefined`.
- **Velocidad:** **0.013 ms p50**, **0.044 ms p95**, **0.088 ms p99** por línea (Node 22; `~0.03 ms` de media frente al límite especificado de `0.3 ms` p95).
- **Reducción del paquete (`v1.4.0`):** eliminar `franc-min` y su mapa ISO-639-3 de 70 líneas redujo `dist/assets/content.js` de **`269,928 B` a `160,989 B` (`-40.4%`)**, ahorrando `~109 KB` en cada pestaña de Twitch e iframe incrustado.

### 4.4 Progresión completa de los 14 modelos (Tatoeba, Dev y `test2`)

| Modelo | Arquitectura / Tamaño bruto | Filas entr. | Tatoeba (5,040) | Precisión Dev (711) | ECE impar (Bruto -> Cal) | Dev simple (3 rutas) | `test2` simple (Brave / Chrome / FF) | `test2` adaptado (Brave / Chrome / FF) |
|---|---|---:|---:|---:|---|---:|---|---|
| `master` (`franc-min`) | Reglas + trigrama | - | 82.34% | - (121 mal) | - | 0.4647 | 0.6261 / 0.4941 / 0.4723 | - |
| `fastText lid.176.ftz` (ref) | WASM cuantizado (917 KB) | Externo | - | 79.5% | - | 0.3900 | - (CC BY-SA, rechazado) | - |
| `base-b14` (E1) | Lineal `2^14` (~754 KB) | 1,913,279 | 97.48% | 84.53% | 0.193 -> 0.035 | - | - | - |
| `base-b15` (E3, demo pública) | Lineal `2^15` (1.51 MB) | 1,913,279 | 97.90% | 85.09% | 0.207 -> 0.032 | 0.3425 | 0.459 / 0.472 / 0.472 *(det 0.5, sin sl)* | - |
| `base-b16` (E1b) | Lineal `2^16` (3.01 MB) | 1,913,279 | 98.15% | 85.23% | 0.205 -> 0.017 | 0.3257 | 0.3637 / 0.3641 / 0.3724 | 0.2209 / 0.2184 / 0.2273 |
| `acc-b15` (E8a) | Lineal `2^15` (1.51 MB) | 2,237,422 | 98.10% | 84.25% | 0.178 -> 0.028 | 0.3380 | - | - |
| `accrom-b16` (E8) | Lineal `2^16` (3.01 MB) | 2,299,821 | 98.17% | 87.76% | 0.205 -> 0.022 | 0.3058 | - | - |
| `st-kick-b16` (E9b, solo Kick) | Lineal `2^16` (3.01 MB) | 2,366,076 | 98.41% | 88.75% | 0.191 -> 0.027 | 0.3310 *(regresión)* | - *(ruido hinglish `en-IN`)* | - |
| `st1-b16` (E9a, Kick+Twitch) | Lineal `2^16` (3.01 MB) | 2,443,616 | 98.06% | 89.31% | 0.199 -> 0.029 | 0.2841 | - | - |
| `st-twitch-b16` (E9b, Twitch) | Lineal `2^16` (3.01 MB) | 2,513,026 | 98.45% | 89.17% | 0.194 -> 0.016 | 0.2752 | - *(cero solapamiento Kick)* | - |
| `st2tw-b16` (ref. oleada 1) | Lineal `2^16` (3.01 MB) | 3,833,466 | 98.00% | 90.30% | 0.180 -> 0.030 | 0.2605 | 0.2789 / 0.2778 / 0.2958 | 0.1867 / 0.1855 / 0.1994 |
| `nn-b16-d32-h128` (E7) | MLP d32 h128 (2.40 MB) | 1,913,279 | 98.29% | 83.26% | 0.119 -> 0.042 | 0.4100 | - *(sobreconfiado, rechazado)* | - |
| `st3all-lr003-d32-h128` (mejor MLP) | MLP d32 h128 (2.40 MB) | 4,098,036 | 96.98% | 90.30% | 0.159 -> 0.024 | 0.2287 | 0.2835 / 0.2806 / 0.2970 *(perdió +0.022)* | 0.1966 / 0.1934 / 0.2025 *(IC cruza 0)* |
| **`st3all-lin` (EN PRODUCCIÓN SW + guardas)** | **Lineal `2^16` (3.01 MB)** | **4,098,036** | **98.21% (-92% err)** | **90.72%** | **0.170 -> 0.035** | **0.2108** | **0.2629 / 0.2538 / 0.2680** | **0.1878 / 0.1873 / 0.1970** *(aplazada)* |

IC bootstrap exactos al 95% agrupados por canal de `st3all-lin` publicado frente al `franc-min` heredado en `test2` (`5,248` líneas, `1,020` canales; informe completo en [kick-chat-translator/docs/language-identification.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/language-identification.md)):
- **Brave (`none`):** `0.6261 -> 0.2629` (**-58.0%**, IC `[-0.3986, -0.3263]`; errores brutos **`1,068 -> 155`**, `-85.5%`).
- **Chrome:** `0.4941 -> 0.2538` (**-48.6%**, IC `[-0.2727, -0.2086]`; borrados erróneos **`749 -> 323`**, `-56.9%`).
- **Firefox:** `0.4723 -> 0.2680` (**-43.3%**, IC `[-0.2303, -0.1788]`; borrados erróneos **`555 -> 307`**, `-44.7%`).

![Salto de precisión en 42 idiomas de Tatoeba y calibración de fiabilidad por temperatura](../../figures/fig2_lid_tatoeba_and_calibration.png)
*Figura 2: (a) Salto pareado de precisión en los 18 idiomas más difíciles de Tatoeba (`5,040` frases, `120`/idioma) procedentes de `kct-detection-langue/docs/data.json`: indonesio y eslovaco suben +53 pp cada uno (`41.7% -> 95.0%`), finés +48 pp (`51.7% -> 100.0%`), mientras malayo -> indonesio (`40/120`) sigue siendo el par más difícil. (b) Calibración por escalado de temperatura en chat real (`dev`, `711` líneas): en el tramo publicado `p >= 0.90` (`n = 460`), la confianza media predicha (`97.7%`) coincide con la precisión observada (`97.2%`) dentro de 0.5 pp. Recuadro: coste en dev frente al umbral `det`, mostrando por qué mantener `sl` activo es esencial en Firefox.*

### 4.5 La cascada de detección en 6 pasos (`src/content/langDetect.ts`)

1. **`detectByLookup(trimmed)` (cero IPC):** escrituras exclusivas deterministas, diacríticos y palabras cortas validadas. Nunca se sobrescribe ni por el modelo ni por la API del navegador.
2. **`detectPreModel(trimmed)` (cero IPC):** marcadores romanizados RU/EL/JA, Arabizi (`[3579]`), saludos árabes de chat, risas breves y `PENCHANTS` (alimenta `detectLanguage`, mantiene `confidentLanguage` en silencio).
3. **`estHinglish(trimmed)` (cero IPC):** devuelve `undefined` en lugar de etiquetar erróneamente el hinglish como inglés o hindi.
4. **`shouldSkipLid(trimmed)` (cero IPC):** aísla el cirílico mongol (`[өү]` o `MOTS_MONGOLS`), líneas con `< 2` letras no diacríticas y líneas exclusivamente Han (`^\p{Script=Han}+$`, gestionadas por las tablas OpenCC y el prior de flujo de la Sección 5).
5. **`st3all-lin` en el service worker (IPC `lid.detect`, caché `LID_MEMO` de 512 entradas insensible a mayúsculas + deduplicación en vuelo):** acepta veredictos solo con `p >= 0.90` tanto para `LID_DET_THRESHOLD` como para `LID_SL_THRESHOLD`.
6. **Respaldo `chrome.i18n.detectLanguage` (`detectLanguageWithBrowser`, `BROWSER_MEMO` de 512 entradas):** se ejecuta únicamente cuando `confidentLanguage` sigue siendo `undefined` (Chrome/Firefox; ausente en Brave). Un veredicto fiable del navegador prevalece; en caso contrario, una conjetura solo se mantiene si coincide con la primera opción del navegador.

---

## 5. Resolución de la ambigüedad de la escritura Han: chino simplificado, tradicional, japonés y cantonés

![Resolución de la ambigüedad de la escritura Han: tablas OpenCC, prior de flujo y contador cantonés](../../figures/fig3_han_script_and_prior.png)
*Figura 3: (a) Precisión en conjunto reservado sobre `~340k` líneas solo Han (`docs/han-detection.md`): sustituir las listas manuales de `45/45` por `506` caracteres tradicionales, `592` simplificados y `151` exclusivos del japonés basados en datos eleva la cobertura de China continental +44.6 pp, Taiwán +18.5 pp y Japón +16.8 pp, al tiempo que reduce la fuga de japonés como chino del `1.13% -> 0.73%` (al precio documentado en naranja de que el cantonés leído como tradicional suba del `25.1% -> 36.6%`). (b) Líneas ocultas en `design` (`3,608` líneas, `3,140` veredictos almacenados): los borrados para lectores en inglés caen del `35.5% -> 0.5%` y los borrados para lectores en chino en salas japonesas bajan al `0.0%`. (c) Contador de flujo cantonés en `100 x 300` flujos simulados reservados: las líneas cantonesas omitidas caen del `36.7% -> 0.1%` con `0%` de falsas activaciones en controles de Taiwán y China continental.*

### 5.1 Anatomía de causas raíz originadas en solicitudes de usuarios de Twitch (Caso 001 y Caso 002)

Toda la línea de investigación sobre escritura Han comenzó como **Caso 001** en [twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request) después de que espectadores de Twitch informaran de que los mensajes chinos y japoneses solo Han desaparecían en silencio o se traducían como el idioma equivocado. Auditar `3,215,059` líneas brutas de chat (`237` archivos, incluidos `14,253` Twitch `zh`, `9,347` Twitch `ja`, `259` Twitch `ko`, `21,592` Twitch desconocidos) y `frais` (`276` archivos solo de Twitch, `3,655` líneas distintas) expuso nueve mecanismos:

- **M1 (Guarda de veredicto del motor):** Google Translate (`sl=auto`) devolvía `detected = en` en el **98.7%** del chino tradicional sin marcar (`148/150`) y el **66.7%** del cantonés sin marcar (`40/60`), provocando que la guarda posterior borrara en silencio **318 de 1,091** líneas puntuadas de `design` en TCT (`306` ZH, `12` JA) para lectores de inglés.
- **M2 (Silencio solo Han):** el **66.4%** de las líneas chinas (`6,847/10,315`) contiene solo caracteres Han frente al **2.0%** de las japonesas (`989/48,954`, de las cuales el `61.5%` tiene `<= 2` car.). Con las listas heredadas de 45 caracteres, el **59.7%** de las líneas chinas y el **98.7%** de las japonesas solo Han quedaban sin decidir.
- **M3 (Rango kana demasiado amplio `U+3040..U+30FF`):** las `@menciones` con kana clasificaron erróneamente **27 de 11,280 (0.24%)** líneas no japonesas (las 27 en Twitch) como `ja` seguro, y el punto medio katakana (`U+30FB`) dentro de kaomojis `(・∀・)` disparaba `confidentLanguage = ja`.
- **M4 (Fugas Unihan en tablas manuales heredadas):** auditar Unicode UCD 18.0.0 (`103,352` puntos de código Han) mostró que la vieja lista tradicional de 45 caracteres incluía **1** kanji jōyō japonés (`開`) y **17** kanji jinmeiyō, mientras la lista simplificada de 34 incluía **2** kanji jōyō (`声`, `湾`).
- **M5 (Ausencia de Bopomofo):** Zhuyin (`U+3105..U+312F`, `U+31A0..U+31BF`) aparece en el **0.79%** de las líneas chinas distintas (`80` líneas) y no se reconocía.
- **M6 (Descartes por lista blanca):** una lista de idiomas de origen permitidos `['zh']` descartaba el **52.9%** (`5,860/11,080`) del chat chino porque las líneas tradicionales llegaban etiquetadas como `zh-tw` o `undefined`.
- **M7 (Techos de las API del navegador):** `chrome.i18n.detectLanguage` (CLD3) marca como no fiable cualquier cadena menor de **50 bytes UTF-8** (`< 17` car. Han) y colapsa todas las variantes Han en `zh`. La API web `LanguageDetector` es `undefined` en Brave y `unavailable` en Chrome 158 y Edge 158.

### 5.2 Verificación del primer cambio en TCT (`docs/han-detection.md`) y tablas OpenCC basadas en datos

Ejecutar la propia canalización `parseChatContent` de TCT sobre `design` (`3,581` líneas puntuadas tras descartar `27` líneas `< 2` car., `1,091` veredictos almacenados) probó la guarda de veredicto y la corrección de menciones/marcas antes de portar las listas OpenCC completas (`506` tradicionales + `592` simplificados + `151` exclusivos del japonés de la Pasada A2b, reemplazando los `175` caracteres de la fallida Pasada A2):

| Medición TCT (`docs/han-detection.md`) | Base (`master` pre-PR #26) | Candidato publicado | Delta exacto / IC al 95% |
|---|---|---|---|
| Borrados erróneos para lectores EN en `design` TCT (`W`) | `318` (`306` ZH, `12` JA) | **0** | **-318** (coste pareado **-15.81**, IC `[-22.10, -9.82]`) |
| Borrados lectores JA en ZH / pistas erróneas `S` en `design` TCT | `9` / `7` | **6** / **4** | coste pareado JA **-0.218**, IC `[-0.515, -0.003]` |
| Velocidad `design` TCT y gzip de `content.js` (`PR #26`) | `12.3 us` med / `97,254 B` | `12.6 us` (`1.02x`) / `97,467 B` | `+213 B` gzip (`p95 35.1 -> 36.6 us`, `1.04x`) |
| Reservado Taiwán (`1,889`) -> `zh-tw` (`PR #28`) | `59.3%` | **77.8%** | **+18.5 pp** (escritura errónea `0% -> 0.16%`) |
| Reservado China continental (`4,505`) -> `zh` (`PR #28`) | `37.8%` | **82.4%** | **+44.6 pp** (escritura errónea `0.27% -> 0.47%`) |
| Reservado HK escrito (`3,907`) -> `zh-tw` (`PR #28`) | `18.8%` | **34.8%** | **+16.0 pp** (`yue` sin cambios `40.3%`) |
| Reservado Japón (`16,209`) -> fuga ZH (`PR #28`) | `1.13%` | **0.73%** | **-0.40 pp** |
| Nuevo `ds4` Japón (`29,301`, `>20` car.) -> `ja` (A2b) | `0.0%` | **16.77%** | **+16.77 pp** (`0.01%` TW, `0.00%` fuga CN/Yue) |
| Chat real Twitch declarado ZH (`33,852` líneas) -> silencio | `62.9%` | **46.3%** | **-16.6 pp** (`0.1%` nombradas `ja` por A2b) |
| `confidentLanguage` Tatoeba TCT / Trad como Simp | `3,731` bien / `15` mal | **3,770** bien / **4** mal | **+39** aciertos, **-73%** errores Trad-como-Simp |

*Precio honesto documentado:* ampliar los marcadores tradicionales elevó las líneas cantonesas clasificadas como `zh-tw` del `25.1%` al `36.6%` (`yue` se mantuvo plano en `52.0%`), razón por la cual se diseñó a continuación el contador de flujo cantonés.

### 5.3 Prior de flujo de canal en Twitch y contador de flujo cantonés (`src/content/streamPrior.ts`)

Dado que Twitch declara un único código de emisión para chino (`zh`: las `109,916` líneas chinas recogidas en Twitch declaraban `zh`, cero `zh-hk`) y el `42%` de las líneas japonesas solo Han son indecidibles en aislamiento, `streamPrior.ts` sigue en memoria un decaimiento exponencial sobre las respuestas seguras (`vida media = 200`, `mín = 30`, cuota `>= 60%`; nunca se guarda ni envía; `0.014 us/línea`; `+351 B` gzip en TCT, reiniciándose automáticamente siempre que cambia el `channel` del mensaje entrante):

- **Repetición en canales de Twitch (`83` canales con `>= 200` líneas):** presente en el **99.7%** de las `4,773` líneas japonesas solo Han sin respuesta y en el **95.6%** de las `42,805` líneas chinas, con **100.0%** de precisión familiar.
- **Líneas ocultas en `design` (`3,608` líneas, `3,140` veredictos almacenados):** lector inglés en sala ZH `537 (35.5%) -> 8 (0.5%)`; lector chino en sala JA `39 (2.01%) -> 0 (0.0%)`; lector japonés en sala ZH `14 (0.93%) -> 6 (0.40%)`.
- **Contador de flujo cantonés:** en los **31** canales chinos de Twitch con `>= 50` líneas solo Han, la cuota `yue` se mantuvo `<= 0.4%` en todas las salas mandarín frente a `~55%` en cantonés escrito. Con `umbral = 0.25` (`mín = 30`), los flujos simulados reservados (`100 x 300` líneas/origen) redujeron las omisiones cantonesas para lectores de chino tradicional del **36.7% -> 0.1%** (HK escrito `33.1% -> 0.1%`, mixto 50/50 `52.7% -> 4.5%`) con **0%** de falsas activaciones en Taiwán (`69.7%` sin cambios) y China continental (`82.0%` sin cambios).

---

## 6. Motores de traducción, evaluaciones de calidad MQM y modos de fallo de los servicios

![Calidad de motores (MQM) y auditoría de fallos de detección automática de Google](../../figures/fig4_google_verdict_and_mqm.png)
*Figura 4: (a) Penalización ponderada MQM ciega por línea (`25` crítico / `5` grave / `1` leve; kappa `0.73 a 0.81`) en 5 motores: Google supera al Translator integrado en el dispositivo de Chrome (`0.90 vs 1.38`), a MyMemory (`2.34`) y a Gemini Nano (`2.45 vs 2.82`), mientras que una detección automática errónea de Google dispara la penalización a `6.75` (corregida a `0.87` al forzar `sl`). (b) Auditoría controlada de Google `sl=auto` (`780` frases cortas + `50` líneas japonesas solo kanji): el 100% del chino tradicional marcado y el 98.7% del no marcado devuelven `en`.*

### 6.1 Cascada de servicios, cuotas, tiempos de espera y recuperación

Cuatro motores en la nube más el traductor integrado en el dispositivo de Chromium se encadenan en orden configurable por el usuario. Las llamadas individuales caducan a los **8 segundos**, los lotes agrupados a los **12 segundos** y las esperas de página a los **20 segundos**. Ante errores o límites `429`, el retroceso exponencial (`min(10_000, 1500 * 2**(cf - 1))`, piso `6 req/min/servicio` o `24 req/min` entre 4) pasa las líneas de inmediato al siguiente motor y reintenta el orden principal tras **60 segundos**:

| Servicio | Clave / Configuración | Cuota y coste | Comportamiento medido y función |
|---|---|---|---|
| **Google Translate** | Ninguna (predeterminado) | Gratis, sin cuenta | Motor principal predeterminado (`cloud-first` desde `v1.2.0`). Menor penalización MQM (`0.90` pareado / `1.30` base); el endpoint por lotes resulta idéntico al individual en `354/354` solicitudes pareadas. |
| **DeepL** | Clave de API propia (solo `storage.local`) | Según tu plan de DeepL | Mejora opcional para pares de idiomas europeos; `deeplSmartRouting` ("Reservar DeepL para idiomas europeos") gasta cuota de DeepL solo en pares donde supera a los motores gratuitos. Nunca se sincroniza ni se exporta. |
| **MyMemory** | Correo de contacto local opcional | `5,000` palabras/día anónimo -> **`50,000` palabras/día** con correo | Respaldo gratuito (`2.34` de penalización MQM, `29.3%` graves; polaco el más difícil con `3.75`). El error de rechazo por mismo idioma (`137/399` líneas en francés) se corrigió en `v1.3.0`. |
| **Lingva** | URL `https://` propia (desactivado por defecto) | Depende del servidor | Las instancias públicas `lingva.ml` y `lingva.lunar.icu` se retiraron (`v1.1.2`, `v1.4.0`) tras errores HTTP 500 y exposición no declarada de tráfico. |
| **Chrome Built-in Translator** | Chrome / Edge `138+` (descarga de modelo en 1 clic por par) | Cero red, cero cuota | El más rápido (`22 ms` p50 en vivo, `n=8`, frente a `1,618 ms` en la nube) y totalmente sin conexión, pero puntuó peor que Google en los 6 idiomas probados (`1.38 vs 0.90`). Se envía como respaldo automático bajo `cloud-first`, o principal bajo "Primero en el dispositivo y, si hace falta, en la nube" / "Solo en el dispositivo (no se envía nada por internet)". Ausente en Firefox. |

### 6.2 Evaluaciones MQM ciegas (`kick-translator-research`, kappa 0.73 a 0.81)

Dos jueces ciegos independientes puntuaron salidas en 6 idiomas de origen (`en, ja, th, fi, tr, pl`) x 4 idiomas de destino (`en, fr, es, pt-br`) usando pesos MQM simplificados (`25` crítico, `5` grave, `1` leve):

| Motor / Experimento | Salidas puntuadas | Penalización media / línea | % error grave | Hallazgo decisivo |
|---|---:|---:|---:|---|
| **Google (pareado frente a Chrome)** | `454` | **0.90** | **12.4%** | Superó a Chrome Translator en todos los idiomas de origen (mayor brecha en japonés: `0.68 vs 1.78`). |
| **Chrome Translator (en el dispositivo)** | `454` | **1.38** | **19.8%** | En `100` líneas difíciles bajo los mismos jueces: `1.87 vs 1.02` Google. Impulsó el cambio a `cloud-first`. |
| **Google (línea base completa 6x4)** | `686` | **1.30** | **15.2%** | Finés el más difícil (`2.03 a 2.73`). En `34/686` salidas donde Google detectó mal el idioma, la penalización saltó a **6.75** frente a `1.02`. |
| **MyMemory (+91 polaco)** | `685` | **2.34** | **29.3%** | Las `594` salidas previas al tope puntuaron `2.12` (`27.2%` graves); las `91` líneas en polaco puntuaron `3.75` (`43.4%` graves). |
| **Google (154 difíciles frente a Gemini Nano)** | `154` | **2.45** | **23.1%** | Referencia en el 22% de líneas de chat más difíciles. |
| **Gemini Nano (Prompt API, rechazado)** | `154` | **2.82** | **31.2%** | `43` mejores frente a `71` peores; `452 ms` p50 / `1,229 ms` p95; cambió mejoras en jerga (`3.5 vs 8`) por errores de traducción (`74.5 vs 46`) y de registro (`19 vs 2`). **No publicado.** |
| **`sl` forzado en líneas de Google sin pista** | `268` (`31` cambiadas) | **10.74 -> 0.87** | - | `24` mejores, `6` iguales, `1` peor al suministrar el idioma de origen real. |
| **Reintento R1b ante salida idéntica (`>=2` palabras)** | `577` (`23` disparos, `13` cambiadas) | **8.38 -> 2.85** | - | `10` mejores, `2` peores (`1.0` y `0.5` pts), `1` igual; emparejado con la guarda de reintento `v1.3.0` que redujo traducciones innecesarias `598 -> 310` en `2,900` líneas. |

---

## 7. Lingüística del chat en directo: brevedad, transliteración, risas, tecleo aleatorio y ruido de emotes

![Realidad lingüística del chat en directo y correcciones de filtros adversarios](../../figures/fig8_chat_linguistics_and_filters.png)
*Figura 8: (a) Patologías estructurales medidas en chat en directo real (sesión de `804` mensajes, auditoría de ruido de `15,155` líneas, banco multilingüe de `2,000` líneas, `10,315` líneas chinas). (b) Caída de errores, fugas y falsos positivos en seis sondas adversarias de filtros y detectores.*

### 7.1 Risas escritas y el incidente ReDoS de 18 minutos

En el chat en directo la risa se escribe en **45 formas atestiguadas en 9 sistemas de escritura** (`jajaja`, `kkkk`, `ｗｗｗ`, `ㅋㅋㅋ`, `5555`, `ххаха`, `哈哈`, `هههه`), de las cuales **22** marcan un idioma con fiabilidad. Añadir el léxico de risas elevó la detección útil del idioma de origen en mensajes mixtos (`"jajaja que bueno eso"`) de **1/10 -> 10/10** (antes solo `3/10` eran utilizables, de los cuales `2` estaban mal: `es -> pt`, `pt -> fr`). Eliminar con tree-shaking sus notas de procedencia (`LAUGHTER_NOTES`) ahorró **2,147 bytes** (`235,134 -> 232,987 B`), garantizado de forma continua por la compuerta `poids-notes`.

- **Trampa de nombres de host:** `www` de ancho medio hacía que **3 de 4** URL reales se etiquetaran como japonés; se rebajó a solo ruido mientras `ｗｗｗ` de ancho completo mantuvo la marca `ja`.
- **Error ReDoS detectado por una línea de chat en vivo (escaneo de `16,060` líneas):** `k{2,}(?:[a-jl-z]?k{2,})*` bloqueó una pestaña del navegador durante **18 minutos** en un único mensaje de 73 `K` con un carácter de etiqueta invisible al final (`3,047 ms` con 42 letras, `> 12 s` con 73, `~1.6x/car.`). La expresión regular reescrita sin retroceso se demostró idéntica en las **12,093,235** cadenas hasta longitud 9 sobre un alfabeto de 6 letras, y `1,548` cadenas hostiles de fuzzing terminaron en `< 100 ms`.

### 7.2 Transliteración: Arabizi, Shlyokavitsa y escrituras romanizadas

| Sistema | Diseño y coste | Resultado medido | Trampa adversaria y resolución |
|---|---|---|---|
| **RU / EL / JA romanizados** | `32` marcadores exclusivos (`>= 5` letras, `617 B`) | **0/5 -> 5/5** frases (`0/20` trampas) | Se comprobaron `0` frases eslavas reales en latino en `595` RU + `41` UK + `17` BG en vivo; preconversión abandonada. |
| **Arabizi (árabe en latino)** | Conjunto estricto de dígitos `[3579]` (`227 B`) | **12/12** Arabizi, **0/29** trampas de esports (`c9, g2, d4, k9, s1mple`) | Una sonda de inglés gamer (`ak47, cloud9, ps5, gta5, mp5, top5, bf3, rx7, l33t`) disparó **10/16** -> prohibir dígitos al final de palabra bajó los FP de **10/16 -> 1/16** (solo `l33t`) con `10/10` de cobertura en control. Preconvertir Arabizi a escritura árabe se **rechazó** tras dispararse los errores de traducción MQM de **1 -> 23** en 30 salidas marroquíes. |
| **Shlyokavitsa (búlgaro latino)** | Conjunción de 2 marcadores débiles (suelo de `>= 5` letras) | **3/4** en reservado (`0/187` FP en dev; solo paradigma logró `0/4` en reservado) | La sonda de idiomas vecinos (`sk, pl, sr/hr, cs, en` con `dobre, sme, sam, sega`) disparó **14/14**; compromiso documentado (exigir 3 marcadores reduce FP `14 -> 2` pero baja cobertura `9/10 -> 4/10`). |

### 7.3 Tecleo aleatorio, protección de emotes, MAYÚSCULAS y expresiones breves

- **Evolución del filtro de tecleo aleatorio:** una regla de ausencia de vocales se rechazó por borrar palabras checas con consonante silábica (`krk, prst, smrt, vlk`). Una proporción pura de misma fila QWERTY (`0.7`) golpeó **77 de 3,438** palabras de la interfaz publicada (`Traduire, Pourquoi, porque, primeiro`) y **62 de 27,297** palabras de Tatoeba. Combinar baja proporción de vocales + grupo repetido O recorrido de teclas adyacentes mantuvo **17/17** tecleos atestiguados y **0/68** palabras reales.
- **Reparación del limpiador de emotes (`emoteParser.ts`):** auditar `12,061` tokens descubrió dos reglas regex destructivas (`>= 13` car. en minúsculas borrando `communications, completamente` y `-ez` borrando `13` verbos franceses e invirtiendo negativos turcos `içmez -> iç`). Quitar ambas bajó las palabras destruidas de **30 -> 13**, con marcas en CamelCase (`iPhone, PlayStation`) protegidas por lista blanca. En Twitch, los conjuntos de emotes en vivo de 7TV, BTTV y FFZ complementan directamente este analizador.
- **Supervivencia de marcadores (`100` líneas de dev):** Google conservó `[n]` **99/100**, `{n}` **98/100**, `⟦n⟧` **98/100**, `__n__` **97/100**, `#n` **95/100**, área privada **67/100**. MyMemory conservó `[n]` **93/100** y separó corchetes `⟦n⟧` en **34/100** líneas (`61/100` en bruto), corregido mediante reensamblado de corchetes verificado en `95` salidas reales.
- **Expresiones breves, abreviaturas y MAYÚSCULAS:** una tabla directa de `90` entradas repara **26/90** fallos de transliteración no latina (`bonjour -> ja`) en `0 ms`. La expansión de abreviaturas en inglés (`ngl`, `idc`) bajó las fugas en bruto de **952/1,386 -> 0**. De `44` candidatas de jerga no inglesa sobrevivieron `2` (`slk`, `pqp` en portugués: MQM `10.50 -> 0.72`). Pasar a minúsculas los gritos EN MAYÚSCULAS (`>= 2` palabras, `v1.3.0`) obtuvo **104 mejor frente a 32 peor** en `170` líneas de 6 idiomas.

![Cuadro de mando empírico multieje: detección por idioma y mejoras de la arquitectura publicada](../../figures/fig10_per_language_gain_matrix.png)
*Figura 10: (a) Cuadro de mando exacto por idioma en los 16 principales idiomas de chat real (`dev`, `711` líneas, `accrom-b16` adaptado) junto con Tatoeba (`5,040` frases): azul = mayor precisión / mayor ganancia / menor silencio, rojo = residuo más difícil (el `61.9%` de silencio del hindi en dev es casi por completo hinglish romanizado). (b) Matriz consolidada de impacto de los seis mayores avances de ingeniería publicados en Twitch Chat Translator.*

---

## 8. Rendimiento en tiempo de ejecución, estabilidad de memoria e ingeniería del DOM multisuperficie de Twitch

![Envolvente de rendimiento en ejecución: anatomía de latencia, estabilidad de heap y supervivencia de marcadores](../../figures/fig5_latency_heap_and_coalescer.png)
*Figura 5: (a) Anatomía de latencia de extremo a extremo y por subsistema en escala logarítmica: la inferencia LID (`0.013 ms`) y el trabajo DOM por fila (`0.2 ms`) quedan órdenes de magnitud por debajo del presupuesto de fotograma de `16.7 ms` a 60 Hz, mientras que el agrupador de `40 ms` explica casi la totalidad de los `44 ms` de latencia e2e sin conexión. (b) Pendiente de heap en `1,200` mensajes tras GC forzado (`probe-long-session.mjs`): la pendiente de la extensión cae 11x (`0.582 -> 0.051 KB/msg`, razón de decaimiento `0.09`), estabilizándose en `2,464-2,484 KB` frente a `3,522 KB` de un control con fuga. (c) Supervivencia de marcadores de emotes/tokens en Google y MyMemory.*

### 8.1 Envolvente de rendimiento base (32 sondas ejecutables)

| Métrica | Instrumento / Protocolo | Valor medido exacto | Presupuesto / Techo |
|---|---|---|---|
| **Inferencia LID (`st3all-lin`)** | `model.ts` (`1,007` líneas dev x 5, Node 22) | **0.013 ms p50**, **0.044 ms p95**, **0.088 ms p99** | `< 0.3 ms` p95 |
| **Coste DOM por fila** | `row-cost.mjs` (`600` filas, techo DOM `60`, layout forzado) | **0.2 ms p50**, **0.3 ms p95**, **0.4 ms máx** (plano en los 4 cuartos) | `16.7 ms` (60 Hz; margen **55x**, `~5,000` filas/s) |
| **Latencia e2e sin conexión en caliente** | `metrics-offline.mjs` (`n = 26`, motor local simulado) | **44 ms p50**, **45 ms p95**, **82 ms máx** (`41 ms` espera agrupador = `~3-4 ms` de código) | - |
| **Ventana agrupadora de `40 ms`** | Ablación en ráfagas de 3 (`24` traducciones) | Quitar `40 ms` ahorra `44 ms` en chat disperso pero dispara llamadas **6 -> 15 (2.5x)** | Mantenida (`40 ms`) |
| **Retardo `"..."` en chat rápido (`25` msg/s)** | Pruebas lado a lado (`20` y `25` msg/s, `v1.1.1`) | Indicadores **780 -> 145/min (-81.4%)**, tareas de la extensión **-30%**, layouts **-60%** | Ajustado aún más a `1 s` en `master` |
| **Primer pintado en frío** | `cold-start.mjs` (perfil limpio, `5` ejecuciones) | **278 ms p50** (`269-300 ms`) frente a **47 ms** en control caliente (`+231 ms` arranque único) | `< 1,000 ms` |
| **Expulsión de service worker MV3** | `worker-eviction.mjs` (CDP `Target.closeTarget`, `5` ejecuciones) | **81 ms** tras expulsión frente a **46 ms** en caliente (**+35 ms** despertar), **0/5** mensajes perdidos | `< 250 ms`, `0` perdidos |
| **Carrera de arranque (`document_idle`)** | `probe-startup-race.mjs` (`19` msgs, `8` antes de marca `41 ms`) | **0/19** mensajes perdidos | `0` perdidos |
| **Heap GC en sesión larga** | `probe-long-session.mjs` (`1,200` msgs, CDP `getHeapUsage`) | Pendiente **0.582 -> 0.051 KB/msg** (decaimiento `0.09`), meseta en msg `750` (`2,464-2,484 KB`) frente a fuga `3,522 KB` (`0.63`) | Meseta acotada |
| **Limitador de vista previa al escribir** | `compose-calls.mjs` (rebote `320 ms`, tope `30/min`) | `< 10` ppm: manda la compuerta (`23`/min a 6 ppm); `10-40` ppm: plano `30/min`; `> 40` ppm: el rebote colapsa a `6-11`/min | `<= 30` req/min |

### 8.2 DOM multisuperficie de Twitch, resiliencia de API de emotes y matriz de 6 plataformas

![Reducciones medidas en Twitch y matriz de la familia de 6 extensiones hermanas](../../figures/fig6_twitch_surfaces_and_resilience.png)
*Figura 6: (a) Las seis mayores reducciones medidas publicadas en Twitch Chat Translator (`v1.0.0` a `v1.4.1`): `popup.js` `-84.0%`, destellos del indicador de espera `-81.4%`, recálculos de layout en chat rápido `-60.0%`, reintentos innecesarios por idioma del canal `-48.2%`, `content.js` `-40.4%` y respuestas erróneas con confianza en `46,935` líneas etiquetadas de Twitch `-16.5%` (`375 -> 313`). (b) Matriz de capacidades en las 6 extensiones públicas de Chat Translator de `kilworks` que comparten el núcleo de `sister.txt`.*

La superficie de chat de Twitch exige cinco mecanismos específicos de plataforma que no existen en Kick:

1. **7 superficies y 3 contratos DOM (`manifest.config.ts`, `src/content/selectors.ts`):** `content_scripts` coincide con `www.twitch.tv/*`, `m.twitch.tv/*` y `dashboard.twitch.tv/*` con `all_frames: true` para que los chats de reproductores incrustados (que se ejecutan dentro de un iframe de `www.twitch.tv` en `8/8` celdas probadas) se acoplen exactamente igual que las páginas principales. Los selectores cubren (i) listas nativas de Twitch + BTTV/FFZ, (ii) el renderizador virtual de reemplazo de 7TV (incluido el rescate ante redibujado de 7TV en `v1.0.2`) y (iii) listas de repetición de VOD/clips (corrigiendo un fallo de `v1.0.0` donde `42 de 45` líneas de clip se omitían en bucles de repetición).
2. **Escudo de emotes de terceros y resiliencia `429`/`5xx` (`src/content/twitchApi.ts`, `v1.4.1`):** los canales de Twitch mezclan conjuntos globales y por canal de **7TV** (`45` globales), **BetterTTV** (`65` globales) y **FrankerFaceZ** (`23` globales). TCT resuelve el ID numérico de sala del canal mediante `gql.twitch.tv` (sin enviar nunca cookies de sesión del usuario de Twitch) y carga los tres conjuntos de emotes. Cuando un servicio de emotes devuelve `429` o `5xx`, `v1.4.1` conserva activos los últimos nombres de emote conocidos en lugar de almacenar en caché "vacío" durante minutos, reintenta al cabo de **1 minuto** y cancela llamadas sin respuesta a los **20 segundos**.
3. **Editor Slate y convivencia con `Tab` de 7TV/BTTV (`src/content/compose.ts`):** Twitch utiliza un editor de texto enriquecido Slate donde los emotes aparecen como tokens estructurados. TCT conserva los espacios entre emotes adyacentes (`v1.4.1`), maneja canales etiquetados como `"Other"` o lengua de signos sin generar códigos de destino inválidos y comprueba si el autocompletado de 7TV o BTTV consumió `Tab` antes de insertar el borrador traducido (`Ctrl/Cmd+Intro` y clic insertan siempre).
4. **Limpieza coordinada con la moderación e higiene de atajos:** cuando un moderador borra un mensaje, aplica una expulsión temporal o banea a un usuario, Twitch reemplaza el texto en el sitio; TCT retira su nodo de traducción simultáneamente. El atajo de activación es `Alt+Shift+T` (nunca `Alt+T`, que activa el modo cine de Twitch).
5. **Supervisión automatizada de deriva del DOM (`scripts/dom-drift.ts`):** verifica los contratos de selectores de Twitch contra fixtures capturados junto a `test/e2e/twitch-dom.mjs`, `twitch-compose.mjs` y `twitch-live.mjs`.

---

## 9. Ingeniería del paquete, cronología de versiones (v1.0.0 a v1.4.1) y familia de 6 plataformas

![Trayectoria del peso del paquete y crecimiento de paridad hermana (TCT v1.0.0 a v1.4.1)](../../figures/fig7_bundle_and_engineering_evolution.png)
*Figura 7: (a) Dos recortes estructurales redujeron `popup.js` de `1,010.7 KB -> 162.9 KB` (`-84.0%`, carga diferida de 1 idioma en `v1.1.2`) y `content.js` de `269.9 KB -> 161.0 KB` (`-40.4%`, `st3all-lin` en el SW en `v1.4.0`). (b) Los archivos de pruebas unitarias crecieron de `90` (`v1.0.0`) a `143` (más de `2,550` pruebas aprobadas en `v1.4.1`). (c) La convergencia de `sister.txt` fijó `325` rutas idénticas byte a byte entre KCT y TCT, verificadas en cada PR por `.github/workflows/sister.yml`.*

### 9.1 La familia pública de 6 extensiones `kilworks` Chat Translator (`sister.txt`)

**Archivos idénticos byte a byte** listados en [sister.txt](../../sister.txt) (`pipeline.ts`, `filters.ts`, `langDetect.ts`, `streamPrior.ts`, `public/lid/st3all-lin.bin`, los 43 idiomas de `src/content/i18n/*` y `src/shared/i18n/*`, clientes de servicios, interfaz de opciones) se sincronizan en toda la familia con `node scripts/sister.mjs copy <dir>` y se comprueban en cada PR mediante `.github/workflows/sister.yml`:

| Repositorio público (`kilworks/...`) | Plataforma | Versión | Estado en tiendas | Arquitectura específica de plataforma |
|---|---|---|---|---|
| **[twitch-chat-translator](https://github.com/kilworks/twitch-chat-translator)** *(este repo)* | Twitch (`www`/`m`/`dashboard.twitch.tv`) | **1.4.1** | [CWS](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib) y [AMO](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/) | 7 superficies (`all_frames: true`); APIs `gql.twitch.tv` + `7tv.io`/`BTTV`/`FFZ` con respaldo de caché ante 429; borrado sincronizado por moderación; Tab cede ante 7TV/BTTV; `Alt+Shift+T`; Firefox `>= 128`; GA4 opcional. |
| **[kick-chat-translator](https://github.com/kilworks/kick-chat-translator)** | Kick (`kick.com`) | **3.9.2** | [CWS](https://chromewebstore.google.com/detail/kick-chat-translator/nkkjmbkmacbdkboijmnhjnblcaiclhni) y [AMO](https://addons.mozilla.org/firefox/addon/kick-chat-translator/) | Directos y VOD; TanStack Virtual `keepAtBottom` + guarda `2 s`; emotes 7TV; `Alt+T` / `Alt+W`; `all_frames: false`; Firefox `>= 128`; GA4 opcional. |
| **[douyin-chat-translator](https://github.com/kilworks/douyin-chat-translator)** | Douyin (`live.douyin.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/douyin-chat-translator-by/djahhidpfdeeppcjcpmmbkjhfdkhjmia) / revisión AMO | Lista virtual (`~20` filas); evita clases hasheadas; omite avisos de regalos/seguimientos; idioma de sala chino fijo; `followBottom.ts`; sin telemetría; Firefox `>= 128`. |
| **[bilibili-chat-translator](https://github.com/kilworks/bilibili-chat-translator)** | Bilibili (`live.bilibili.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/bilibili-chat-translator/eafomclgcpopmplgmhkhfbdljffolmnf) / revisión AMO | Lista plana `#chat-items` (tope `300` filas); omite `.gift-item`/`.chat-emoticon`; idioma de sala chino fijo; `followBottom.ts`; sin telemetría; Firefox `>= 128`. |
| **[soop-chat-translator](https://github.com/kilworks/soop-chat-translator)** | SOOP (`play.sooplive.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/soop-chat-translator-by-k/gadeogiimembkjpkgdbnnokgcabfcohc) / revisión AMO | `#chat_area` (tope `200` filas); idioma de sala coreano por defecto; `followBottom.ts` compensa cortes `>60 px`; ignora el traductor nativo de SOOP; sin telemetría; Firefox `>= 128`. |
| **[youtube-chat-translator](https://github.com/kilworks/youtube-chat-translator)** | YouTube (`youtube.com/live_chat*`) | **1.0.0** | Lanzamiento manual en zip | Light DOM de Polymer (`yt-live-chat-text-message-renderer` y Super Chats); `#chatframe` + ventana emergente (`all_frames: true`); `followBottom.ts`; sin telemetría; Firefox `>= 128`. |

### 9.2 Cronología de versiones (`v1.0.0` a `v1.4.1`: 274 commits, 11 lanzamientos)

| Versión (Fecha) | Cambios arquitectónicos principales y mejoras exactas medidas |
|---|---|
| **1.4.1** (`2026-12-17`) | Movido el correo de contacto de MyMemory de `storage.sync` a `storage.local` solo en dispositivo; ocultada la URL de Lingva a páginas de Twitch; la exportación excluye la elección GA4; `429`/`5xx` en 7TV/BTTV/FFZ conserva los emotes en caché (reintento `1 min`, límite `20 s`); correcciones del cuadro de escritura (emotes adyacentes, respaldo para canales `"Other"`/lengua de signos, cambio de canal, capas desconectadas); envío GA4 en inactividad a medianoche. |
| **1.4.0** (`2026-12-12`) | Publicado **`st3all-lin`** (`3.01 MB` int8, FNV-1a) en el SW sustituyendo `franc-min`: coste `test2` **-58% Brave / -49% Chrome / -43% Firefox**, `content.js` **269,928 -> 160,989 B (-40.4%)**; caché LID insensible a mayúsculas; correo de contacto de MyMemory (`5,000 -> 50,000` palabras/día); eliminados `lingva.lunar.icu` caído y `deeplBudgetPct` sin uso. |
| **1.3.0** (`2026-12-03`) | Paridad de motor compartida en `sister.txt` (`320` archivos); en `46,935` líneas etiquetadas de Twitch, los errores con confianza bajaron **375 -> 313 (-16.5%)**; minúsculas en MAYÚSCULAS (**104 vs 32**); límite por canal por solicitudes reales; reintento por idioma del canal (**598 -> 310**); corrección mismo idioma en MyMemory (`137/399`); filtro de comandos de bot; **Node 26, Tailwind 4, Preact 11, TypeScript 7** (`12/14` capturas idénticas píxel a píxel; Chrome `>= 111`, Firefox `121`). |
| **1.2.0** (`2026-11-26`) | Modo de activación bajo demanda; renovación completa de escritura Han (borrados EN en `design` TCT **318 -> 0**, listas OpenCC `506/592/151`, prior de flujo `+351 B` gzip, contador cantonés); predeterminado `cloud-first`; aislamiento de almacenamiento `TRUSTED_CONTEXTS` en Chromium; solo ID numérico de sala para APIs de emotes; sección de investigación en Acerca de. |
| **1.1.2** (`2026-11-23`) | Pasada de seguridad y peso: carga diferida de 1 idioma en la ventana emergente (`popup.js` **1,010,695 -> 162,850 B, -84.0%**), clave DeepL solo en dispositivo, lista blanca SW de `10` tipos + `6` ajustes escribibles, palabras bloqueadas completas, guarda de Tab obsoleto, procedencia firmada y `npm audit` `0` (`zod 4.6.7`). |
| **1.1.1** (`2026-11-22`) | Retardo `"..."` de `250 ms`: a `25` msg/s, indicadores **780 -> 145/min (-81.4%)**, tareas **-30%**, layouts **-60%**; tiempos límite de `8 s / 12 s / 20 s`. |
| **1.1.0** (`2026-11-21`) | Rediseño de Opciones (interruptores, muestras de color, fichas seleccionables); ventana emergente de `552 px` en inglés (0 barras de desplazamiento en los 43 idiomas); `"No se traduce aquí"` en ventana emergente, vista de moderador y VODs; insignia de filtro de lista blanca; nombres nativos de idiomas (`Deutsch`, `日本語`). |
| **1.0.2 a 1.0.4** (`2026-11-02..08`) | Corrección en repetición de clips (**42/45** líneas de clip omitidas restauradas desde caché); rescate ante redibujado de 7TV; rescate de barra con proxy Twitch Anti-Ban; propiedad GA4 dedicada; correcciones de invitación de Discord e ID CWS. |
| **1.0.0** (`2026-10-22`) | Adaptación inicial para Twitch desde KCT `3.3.0`: contratos DOM nativo + BTTV/FFZ, 7TV y VOD/clip en 7 superficies; editor Slate con prioridad de Tab para 7TV/BTTV; idioma de emisión por GQL de Twitch + escudo de emotes 7TV/BTTV/FFZ; limpieza coordinada con moderación; `Alt+Shift+T`; lista de bots de Twitch. |

Historial completo por commit: [CHANGELOG.md](../../CHANGELOG.md) y [Releases](https://github.com/kilworks/twitch-chat-translator/releases).

---

## 10. Privacidad, superficie de seguridad, aislamiento de secretos y procedencia de la cadena de suministro

Sin cuenta, sin servidor backend propio y cero analítica por defecto. Si eliminas la extensión, una página pregunta por qué: responder es opcional y anónimo. Especificación completa: [PRIVACY.md](../../PRIVACY.md) y [SECURITY.md](../../SECURITY.md).

### 10.1 Superficie exacta de red saliente

| Host de destino | Cuándo se consulta | Datos enviados | Nunca se envía |
|---|---|---|---|
| `translate.googleapis.com` | Traducción en la nube (predeterminada) | Texto limpio de mensajes y borradores (sin emotes, URL ni `@menciones`) + `sl`/`tl` opcionales | Nombres de usuario, canales, cookies de Twitch, claves de API |
| `api-free.deepl.com` / `api.deepl.com` | Solo si el usuario añade una clave de DeepL | Texto limpio + clave de API DeepL del usuario | Claves de otros servicios, historial |
| `api.mymemory.translated.net` | Respaldo cuando el servicio principal falla o se detiene (`8 s`) | Texto limpio + correo de contacto opcional del usuario (`storage.local`) | Nombres de usuario, canales, clave DeepL |
| Host Lingva `https://` propio del usuario | Solo si se configura explícitamente (desactivado por defecto) | Texto limpio | Claves, correos, canales |
| `gql.twitch.tv` | Al entrar en un canal o VOD de Twitch (todos los modos de motor) | Nombre de canal o ID de VOD + Client-Id público de la página (para leer el idioma de emisión, el ID numérico de sala y el juego en curso) | Sesión de Twitch del usuario, mensajes, borradores |
| `7tv.io`, `api.betterttv.net`, `api.frankerfacez.com` | Al entrar en un canal (todos los modos de motor, en caché en memoria) | ID numérico de sala de Twitch del canal (para proteger nombres de emotes) | Identidad del usuario, mensajes, borradores |
| `www.google-analytics.com` | **Solo con consentimiento opcional** (desactivado por defecto; Firefox `< 140` nunca envía) | 1 vez/día, 2 eventos agregados de recuento (versión, navegador, idioma de interfaz/destino, presencia de 7TV/BTTV/FFZ y modo en dispositivo, recuentos de motores/caché/errores/omisiones, latencia mediana/p95, ID aleatorio de instalación) | Texto de mensajes, borradores, nombres de usuario, canales, claves |
| `api.github.com` | **Solo instalaciones manuales desde zip** (las versiones de tienda nunca lo consultan; máx. 1 vez cada `6 h`) | Comprobación de solo lectura de la última etiqueta publicada (no requiere permiso de host) | Ningún identificador de usuario |

*En el modo "Solo en el dispositivo (chat entrante)" (Chrome/Edge `138+`), el texto del chat entrante no sale del navegador hacia ninguno de los servicios de traducción anteriores, con tres excepciones que siguen yendo a los motores en la nube: los borradores de la vista previa, una línea que vuelves a traducir con su botón y algunas líneas que el dispositivo devuelve sin traducir; `gql.twitch.tv` y los tres servicios de emotes sí se consultan para el idioma del canal, el juego en curso y los nombres de emotes.*

### 10.2 Aislamiento de secretos, seguridad del DOM y cadena de suministro

- **Alcance del almacenamiento:** las preferencias residen en `storage.sync`; la **clave de API de DeepL** y el **correo de contacto de MyMemory** residen estrictamente en `storage.local` solo en el dispositivo (migrados automáticamente fuera de sync en `v1.4.1`), nunca se sincronizan entre equipos. Los contadores diarios y los idiomas de emisión de los últimos `200` canales vistos se guardan solo localmente.
- **Saneado en exportación e importación:** exportar ajustes elimina la clave de DeepL, el correo de MyMemory, la dirección personalizada de Lingva y el consentimiento GA4; importar nunca sobrescribe ninguno de ellos. Las listas de canales, los canales en pausa y el idioma de cada canal sí están en el archivo, y la página de opciones lo dice.
- **Cortafuegos del script de contenido:** en Chrome/Brave/Edge, el nivel de acceso de `chrome.storage` está bloqueado a `TRUSTED_CONTEXTS`, impidiendo que los scripts de `twitch.tv` lean el almacenamiento de la extensión. Las pestañas de Twitch hablan con el service worker mediante una lista blanca estricta de **10 tipos de mensaje** y **6 ajustes escribibles**, y nunca reciben la clave DeepL, el correo de MyMemory ni la URL personalizada de Lingva.
- **Cero `web_accessible_resources`:** `scripts/bundle-content.ts` genera un único script de contenido autónomo con los 22 iconos `url()` de las hojas de estilo incrustados como SVG `data:` (`0` referencias `getURL`, `0` importaciones dinámicas).
- **Aislamiento XSS y bidireccional:** `probe-render-sinks.mjs` verifica **0** sumideros `innerHTML` no confiables (todas las cadenas del chat y de servicios se montan como nodos de texto; el único `innerHTML` escribe iconos SVG internos estáticos). Las filas traducidas y las vistas previas al escribir llevan `dir="auto"` (`unicode-bidi: isolate`).
- **Compilaciones deterministas y procedencia:** `scripts/pack.ts` fija las marcas de tiempo ZIP (`1980-01-01`) y el orden de entrada para que la misma etiqueta git produzca **archivos Chromium y Firefox idénticos byte a byte** entre máquinas. Los zips de lanzamiento llevan atestaciones de procedencia de compilación de GitHub (`gh attestation verify <zip> -R kilworks/twitch-chat-translator`). Las subidas a las tiendas son manuales (este repositorio no guarda credenciales de tiendas). Las dependencias de ejecución están acotadas a `3` paquetes (`idb-keyval`, `preact`, `zod`) con **0** avisos en `npm audit --omit=dev`, `allowScripts` restringido solo a `esbuild@0.28.2`, Dependabot y OpenSSF Scorecard.

---

## 11. Ingeniería de verificación: más de 2,550 pruebas unitarias, compuertas de navegador sin conexión y telemetría de uso en producción

### 11.1 Las compuertas de navegador sin conexión (`test/e2e/run-gates.mjs`)

Las pruebas unitarias por sí solas dejaron pasar fallos reales de navegador (una cascada de respaldo truncada aprobó `620` pruebas unitarias; un reescaneo desactivado tras navegación SPA y un acierto de caché sin renderizar aprobaron `621` pruebas unitarias cada uno). Cada PR ejecuta `typecheck + lint + test`, `build (chrome + firefox)` y las compuertas de navegador, repartidas en **5 máquinas en paralelo** bajo una sola comprobación, `browser gates (Playwright, headless)`:

- **Compuertas funcionales principales (18):** `extension-load`, `manual-start`, `translate-offline`, `translate-repli` (cascada de respaldo), `translate-recyclage` (reutilización de filas virtualizadas), `translate-navigation` (remontaje SPA), `nav-monde` (aislamiento de pausa por canal), `mise-a-jour` y `mise-a-jour-firefox` (actualización en vivo sin recargar la pestaña), `translate-survol` (cero llamadas antes de pasar el ratón), `translate-reglages` (actualizaciones en vivo de la barra), `translate-seventv`, `translate-cache`, `emoji-flood`, `translate-maj`, `translate-compose`, `translate-esquive` (esquiva de ventana emergente del cuadro de escritura), `translate-override` (tabla de 90 entradas).
- **Compuertas de interfaz, diseño, RTL y accesibilidad (17):** `snapshot`, `names`, `chip-live`, `chat-live`, `flag-surfaces`, `measure-popup` (verifica altura `<= 600 px` y 0 barras de desplazamiento en **los 43 idiomas de interfaz x 6 estados**; `552 px` en inglés), `emote-survival`, `bar-live`, `compose-live`, `rtl-live`, `rtl-surfaces`, `reduced-motion`, `long-content`, `da-surfaces`, `boundaries`, `bar-panel-live`, `bar-widths` (WCAG 2.5.8 `>= 24x24` en 10 anchos).
- **Compuertas estáticas, de recursos y de conformidad de tiendas (9):** `captures-readme` (regenera y comprueba las 4 capturas del README), `audit-strings`, `audit-da`, `audit-rtl`, `audit-surfaces-rtl`, `audit-selecteurs`, `audit-poids` (guarda de regresión de peso del `2%`), `poids-notes` (demuestra que las tablas de prosa se descartan con tree-shaking), `audit-fiche` (valida los límites de campos Chrome/AMO en los 42 idiomas de tienda).
- **Bancos específicos de Twitch:** `test/e2e/twitch-dom.mjs`, `test/e2e/twitch-compose.mjs`, `test/e2e/twitch-live.mjs`, `scripts/dom-drift.ts` y `scripts/dom-drift-selftest.mjs`.

### 11.2 Telemetría de uso en producción (instantánea y gráfico actualizado a diario)

![Instantánea de telemetría en producción (2026-12-19): totales de tienda, absorción de caché y navegadores](../../figures/fig9_production_telemetry_and_ecosystem.png)
*Figura 9: Instantánea de la telemetría en producción el 2026-12-19 (`origin/stats`): 588 usuarios combinados en tiendas (`208` TCT `+48/sem`, `380` KCT `+16/sem`) traduciendo `300.0k` líneas de chat opcionales por semana (`47.6k` TCT: `78%` Google, `19%` Caché, `3%` Otros). El reparto por navegador en TCT es `40%` Chrome, `37%` Firefox, `13%` Brave y `10%` Edge, confirmando que Firefox supone más de un tercio de los usuarios activos.*

Para el gráfico diario actualizado automáticamente `stats.png`, la curva de crecimiento de usuarios en tiendas a 28 días y los porcentajes en directo de idiomas de interfaz en GA4 a 28 días, véase [Alcance global, Google Analytics en directo y comunidad](#alcance-global-google-analytics-en-directo-y-comunidad) al principio de esta página (o `#stats` en el [Discord de Chat Translator](https://discord.gg/xM2C33PkmR)).

---

## 12. Catálogo completo de hipótesis rechazadas, vías muertas y errores detectados por testigos

Cada vía muerta y defecto descubierto por testigos permanece registrado aquí para que futuros colaboradores no repitan los mismos errores:

### Vías técnicas cerradas (17 caminos rechazados)

1. **Barrido de 15 redes neuronales (MLP `LID2`, 3 oleadas en InstaBox):** `st3all-lr003-d32-h128` (`2.40 MB`) superó ligeramente al modelo lineal en dev par (`0.1513 vs 0.1562` adaptado), pero **perdió en el conjunto reservado `test2`** (`+0.0219` peor en simple `0.2871 vs 0.2652`; IC adaptado `[-0.0049, +0.0181]` sin batir al lineal). Los MLP más anchos (`d64/h256`, hasta `4.57 MB`) sobreajustaron tras la época 1-2.
2. **Sustituto estadístico ligero de 81 KB para `franc-min`:** aunque recortó `93,703 B` (`40%`) y ganó en precisión agregada (`18 vs 11`), ampliar el banco de `30` a `34` líneas disparó los descartes silenciosos de otros idiomas como inglés de `0 vs 1` a **5 vs 1** (`guten abend, tebrikler, velmi dobre -> en`).
3. **`fastText lid.176.ftz` oficial:** puntuó `79.5%` (`565/711`) y `0.390` de coste en dev (frente a `90.7%` / `0.211` de `st3all-lin`), exigía WASM y llevaba una licencia incompatible CC BY-SA 3.0.
4. **Adaptación LID causal por canal (aplazada):** bajó el coste de Brave en `test2` de `0.261 -> 0.188`, pero una auditoría de `313,989` líneas / `2,050` canales demostró deriva monótona en canales largos (`0.09% -> 7.17%` de contradicción pasadas `1,000` líneas seguras).
5. **Autoentrenamiento solo con Kick (`st-kick-b16`):** degradó el coste simple en dev de `0.306 -> 0.331` porque la etiqueta `'English (India)'` de Kick mezclaba hinglish en `en` (`112/381` filas). Solo Twitch (`st-twitch-b16`) mejoró limpiamente a `0.2752`.
6. **Priores globales de chat mediante EM de Saerens (E5):** inestable en clases minoritarias (estimó tamil en `9%` a partir de `598` frases de entrenamiento) y filtró la distribución de canales de dev.
7. **Gemini Nano (Prompt API) en líneas de chat difíciles:** puntuó **2.82 frente a 2.45 de Google** (`31.2% vs 23.1%` errores graves, `43` mejores frente a `71` peores, `1,229 ms` p95).
8. **Paso de caracteres funcionales Han (Caso 001 Cambio 2):** rompió la separación entre Taiwán y China continental, disparando las líneas de Taiwán leídas como simplificado de `1.4% -> 22.7%` (subtítulos) y `0.2% -> 11.7%` (foros). Revertido el 2026-11-26.
9. **Retirada puntual de 5 caracteres Han (`開, 萬, 声, 湾, 嬲`):** redujo la fuga japonesa (`94.1% -> 1.5%` en `987` líneas coincidentes) a costa de una caída inaceptable de cobertura china (`-1.1` a `-2.8 pp` TW, `-0.4` a `-1.4 pp` CN frente al techo de `<= 0.3 pp`).
10. **Pasadas Han A1, A2 y B:** A1 (`149` bigramas) incumplió el salto de `+3 pp` y el tope de `+725 B`; A2 (`175` car. JP) superó el límite de fuga ZH->JA de `0.02 pp` (`0.07` TW, `0.03` Yue); la Pasada B (`9` modelos logísticos calibrados de hasta `11.4 KB`) aún mantenía `5.9%` de error al `0.995` de confianza.
11. **Listas de vocabulario OpenCC Taiwán/China continental (`753` / `796` términos):** demasiado dispersas y ruidosas para chat (`3.6%` aciertos TW frente a `3.7%` CN en Common Voice continental).
12. **Veto inverso de pista segura Han en salas ZH:** solo capturó `28/74 (37.8%)` frente al `>= 90%` exigido (`41` aún no tenían prior) y no se publicó.
13. **Preconversión de Arabizi a escritura árabe:** bajó el MQM de `22.38 -> 18.97` solo como artefacto de cuadrícula mientras disparaba las traducciones alucinadas de **1 -> 23** sobre `30` salidas.
14. **Subir `SHORT_TEXT_MAX` de `20` a `30`:** duplicó los descartes previos (`3 -> 6`) y elevó los `sl=` erróneos de media frase (`0 -> 4`) en 8 líneas con cambio de código (el veto de `franc` rescató `0/8`).
15. **Eliminar la ventana agrupadora de `40 ms`:** ahorró `44 ms` en chat disperso al precio de **2.5x** más solicitudes a servicios (`6 -> 15`) en ráfagas de 3.
16. **Recortar idiomas no mapeados de `franc-min`:** liberó `0` bytes e infló las respuestas erróneas (`13 -> 17`; pérdidas decisivas en 42 destinos `43 -> 50`).
17. **Reglas de tecleo aleatorio por ausencia de vocales o un solo eje:** la ausencia de vocales borraba palabras checas (`krk, prst, smrt, vlk`); solo adyacencia fallaba `10/10` tecleos desordenados; el suelo `< 34%` de vocales dejaba `27` FP.

### Errores detectados por testigos en rojo y sondas (13 incidentes)

1. **ReDoS por retroceso catastrófico de 18 minutos** en `k{2,}(?:[a-jl-z]?k{2,})*` sobre una línea en vivo de 73 `K` (escaneo de `16,060` líneas; corregido y verificado en `12,093,235` cadenas).
2. **Error de omisión de caché en repeticiones de clips (`v1.0.2`):** `42 de 45` líneas de clip se omitían en bucles de repetición hasta corregirse para servirse desde caché.
3. **Error de caché vacía ante `429`/`5xx` en servicios de emotes (`v1.4.1`):** un límite de tasa transitorio de 7TV, BTTV o FFZ se almacenaba como "sin emotes" durante minutos; corregido para conservar los últimos nombres conocidos, reintentar tras `1 min` y desistir a los `20 s`.
4. **Correo de MyMemory sincronizado en `v1.4.0` (`v1.4.1`):** trasladado a `storage.local` solo en dispositivo junto a la clave de DeepL con migración única; además las páginas de Twitch dejaron de recibir URLs personalizadas de Lingva.
5. **4.a fuga de clave DeepL a `storage.sync` (`background/index.ts:39`):** autopromocionar DeepL escribía el objeto completo de ajustes en `storage.sync` pese a que `withoutKey()` protegía los otros 3 puntos (`probe-key-storage.mjs`).
6. **Doble de `MutationObserver` inerte en pruebas unitarias que ocultaba el fallo de filas recicladas:** `8` filas recicladas recibieron `0` traducciones mientras `620` pruebas unitarias seguían en verde (lo expuso `translate-recyclage`).
7. **Truncamiento de cascada de respaldo y acierto de caché sin renderizar:** ambos dejaron `620-621` pruebas unitarias en verde y solo dispararon las compuertas de navegador sin conexión (`translate-repli`, `translate-cache`).
8. **Brecha de mundo aislado en navegación SPA:** desactivar el reescaneo del contenedor dejó `621` pruebas unitarias en verde y solo falló `translate-navigation`.
9. **Agrupador de lotes heredando `sl=` del elemento 0:** enviaba `sl=ja` en un lote mixto de japonés + árabe.
10. **Plegado de clave constante del empaquetador en `poids-notes`:** una búsqueda con clave estática ocultó `1,754 B` de prosa al testigo hasta reescribirse con clave dinámica.
11. **Fuga de URL sin esquema (`probe-link-guards.mjs`):** `6 de 8` formatos de URL (`www.example.com/secret`, `bit.ly/...`) llegaban intactos a los servicios hasta incorporar el filtrado de dominios sin esquema.
12. **Evasión por control invisible `0x0` en `bar-widths.mjs` y reglas `-ez` / `>= 13` car. de `emoteParser`:** ocultar botones burlaba la comprobación WCAG `24x24`; el limpiador de emotes borraba verbos franceses e invertía negativos turcos con `10/10` pruebas unitarias en verde.
13. **Errores silenciosos en `i18n-check.mjs` y el banco `E2`:** `i18n-check` informaba `150` claves faltantes en archivos completos de `155` claves; la cifra inicial de `-20%` LID en E2 corrió sin modelo cargado (la guarda ahora aborta si falta el modelo).

---

## 13. Preguntas frecuentes y solución de problemas

**Los mensajes no se traducen.**
Abre **Opciones -> Actividad** y haz clic en **"Leer decisiones"**: muestra las últimas 50 líneas con el motivo exacto por el que cada una se tradujo o se dejó tal cual. La mayoría de las omisiones son intencionadas (repeticiones del mismo usuario, comandos de bot, líneas demasiado cortas, solo emojis/risas o ya en tu idioma de lectura). Si Actividad está completamente vacía, la extensión no está viendo el chat: abre una [incidencia](https://github.com/kilworks/twitch-chat-translator/issues).

**La barra del chat dice "No se traduce aquí".**
Tus listas de canales excluyen el canal actual. La ventana emergente tiene un botón directo hacia **Filtros** para actualizarlas.

**Apareció una pequeña marca de filtro en la barra del chat.**
Tus "Idiomas de origen permitidos" retuvieron al menos `3` de las últimas `10` líneas. La ventana emergente enlaza directamente a esa lista.

**La barra morada desapareció.**
Recarga la página. Si vuelve a ocurrir, abre una [incidencia](https://github.com/kilworks/twitch-chat-translator/issues) indicando la superficie (directo, ventana emergente, incrustado, vista de moderador, VOD) y si usas 7TV, BTTV o FFZ.

**¿Cómo consigo mejores traducciones en idiomas europeos?**
Añade tu propia [clave de API de DeepL](https://www.deepl.com/pro-api) (DeepL indica allí sus planes y sus límites) en **Opciones -> Servicios**. Tu clave se queda en tu dispositivo dentro de `storage.local`, y `deeplSmartRouting` ("Reservar DeepL para idiomas europeos") la reserva para los pares donde DeepL supera a los motores gratuitos.

**¿Funciona con 7TV, BTTV, FFZ, VODs y clips?**
Sí, con cualquier combinación de ellos o sin ninguno. Sus nombres de emote se protegen automáticamente, Tab cede ante el autocompletado de emotes de 7TV/BTTV y los VODs/clips se traducen igual que el chat en directo.

**¿Qué estilo de visualización debería usar y puedo cambiar el idioma de la interfaz?**
**Debajo** del mensaje es el diseño principal probado ("A continuación", "Reemplazar" y "Al pasar el ratón" funcionan y siguen en ajuste). La extensión sigue el idioma de tu navegador y cambia a cualquiera de los 43 idiomas desde la parte superior de Opciones.

**Dejó de funcionar tras una actualización de Twitch.**
Twitch actualiza ocasionalmente el DOM de su chat. Abre una [incidencia](https://github.com/kilworks/twitch-chat-translator/issues) o publícalo en el [Discord de Chat Translator](https://discord.gg/xM2C33PkmR) para medirlo y corregirlo.

**¿Dónde puedo hacer preguntas, seguir las estadísticas diarias o ayudar con problemas técnicos abiertos?**
Únete al [Discord de Chat Translator](https://discord.gg/xM2C33PkmR) para soporte, notas de versión y `#stats` diarios, o consulta [`#open-problems`](https://discord.gg/jXSfz4sp9c) para ver los bloqueos exactos en las herramientas y CI del proyecto.

**¿Tiene relación oficial con Twitch?**
No. Es un proyecto independiente con código disponible (`MITNC-1.0`), sin afiliación con Twitch.

---

## 14. Guía completa de reproducción, mapa del repositorio, cuestiones abiertas, investigación relacionada y licencia

### Compilación, pruebas y empaquetado (`Node >= 24`, CI ejecuta `Node 26`)

```bash
git clone https://github.com/kilworks/twitch-chat-translator.git
cd twitch-chat-translator
npm ci
npm run release:check    # comprobación de tipos (TS 7 nativo), eslint (--max-warnings 0), 2,550+ pruebas vitest, build
npm run build:firefox    # compilación Firefox MV3 en dist/
npm run package:all      # zips deterministas de chromium y firefox en release/
npm run dev              # compilación local de desarrollo con HMR
```

Verificar la procedencia de compilación del lanzamiento contra GitHub Actions:

```bash
gh attestation verify release/twitch-chat-translator-*-chromium.zip -R kilworks/twitch-chat-translator
```

### Ejecutar las compuertas de navegador sin conexión, bancos de Twitch y generador de capturas de tienda

Playwright (`1.66.1`) se mantiene fuera de `package.json` a propósito; apunta `UX_KIT` a un directorio cuyo `node_modules` contenga Playwright (o ejecuta `npm i -D playwright`):

```bash
node test/e2e/run-gates.mjs --headless                  # las compuertas sin conexión en paralelo por núcleos de CPU
node test/e2e/run-gates.mjs --headless --jobs 8         # menor consumo de memoria en equipos ajustados
node test/e2e/twitch-dom.mjs                            # contratos DOM de Twitch (nativo, 7TV, VOD/clip)
node test/e2e/twitch-compose.mjs                        # editor Slate y prioridad de Tab para emotes
node scripts/dom-drift-selftest.mjs                     # autoprueba del detector de deriva del DOM
node test/e2e/store-shots-fixture.mjs --lang=ja         # capturas de tienda en un idioma de ficha
node test/e2e/store-shots-fixture.mjs --gif             # capturas de tienda en inglés, 4 PNG del README y demo.gif
```

### Regenerar las 11 figuras del README basadas en datos

Requiere Python 3, `matplotlib` y `numpy`. Lee estrictamente de [figures/data.json](../../figures/data.json):

```bash
python figures/make_figures.py                  # regenerar los 11 PNG (fig0 a fig10, 150 DPI)
python figures/make_figures.py --only fig0 fig6 # regenerar un subconjunto
```

### Sincronizar archivos hermanos idénticos entre plataformas

```bash
node scripts/sister.mjs copy ../kick-chat-translator
```

### Mapa del repositorio

- `src/content/`: canalización inyectada en el chat (`pipeline.ts`, `observer.ts`, `twitchApi.ts`, `selectors.ts`, `compose.ts`, `composeUi.ts`, `langDetect.ts`, `streamPrior.ts`, `filters.ts`, `emoteParser.ts`, `i18n/` 43 idiomas).
- `src/background/`: service worker MV3 (`index.ts`, `lid.ts`, `translator/` Google/DeepL/MyMemory/Lingva + agrupador, caché IndexedDB, `usage.ts`).
- `src/shared/`: tipos compartidos, `lid/model.ts` (decodificador int8 `LID1` y hash FNV-1a), `i18n/` (43 idiomas de interfaz), `tailwind.css` (tema Tailwind 4), `bots.ts`.
- `src/popup/` y `src/options/`: ventana emergente en Preact 11 + Tailwind 4 (`163 KB` carga diferida 1 idioma) y página de Opciones de 6 pestañas.
- `public/lid/st3all-lin.bin`: pesos int8 de identificación de idioma de `3,014,974` bytes (verificados por FNV-1a, carga diferida en el SW).
- `docs/`: [han-detection.md](../han-detection.md), [STREAM-LEXICON.md](../STREAM-LEXICON.md), [ROADMAP.md](../ROADMAP.md), [HANDOFF-lang-matrix.md](../HANDOFF-lang-matrix.md).
- `figures/`: [data.json](../../figures/data.json), [make_figures.py](../../figures/make_figures.py) y las 11 figuras renderizadas (`fig0` a `fig10`).
- `screenshots/`: `demo.gif`, `chat.png`, `popup.png`, `compose.png`, `languages.png`.
- `test/e2e/` y `test/audits/`: compuertas sin conexión, bancos DOM/compose/live de Twitch, auditorías estáticas/a11y/RTL/peso.
- `scripts/`: `bundle-content.ts`, `pack.ts` (zip determinista), `sister.mjs`, `dom-drift.ts`, `i18n-add.mjs`, `stores/`.
- `store/`: `42` fichas de tienda localizadas, notas de versión y tablas de palabras clave.
- Metadatos raíz: [sister.txt](../../sister.txt) (rutas compartidas), [CHANGELOG.md](../../CHANGELOG.md), [PRIVACY.md](../../PRIVACY.md), [SECURITY.md](../../SECURITY.md), [LICENSE](../../LICENSE).

### Cuestiones abiertas pendientes

1. **Mezcla natural de tráfico sin estratificar:** medir proporciones reales de líneas cortas, cambio de código, transliteración y CJK de 1 carácter en una captura natural de varios días para calibrar `SHORT_TEXT_MAX` y un suelo de brevedad relativo a la escritura.
2. **Adaptación LID por canal acotada:** capturar la caída de coste en Brave de `0.263 -> 0.188` sin sufrir la deriva de `7.17%` en canales largos medida más allá de `1,000` líneas seguras.
3. **MQM de DeepL y paridad E2E en Gecko:** puntuar DeepL en la misma cuadrícula MQM ciega y automatizar la carga de la extensión en Firefox dentro de CI junto a Chromium (el `37%` de los usuarios de TCT usa Firefox).
4. **Teclados no QWERTY para tecleo aleatorio y renderizado bidi al escribir:** auditar tasas de tecleo aleatorio en AZERTY/QWERTZ/turco F/móvil y probar visualmente caracteres de anulación bidireccional dentro de la vista previa al escribir de Slate.
5. **Fases 1 a 3 del léxico de directos (`docs/STREAM-LEXICON.md`):** publicar el conjunto sensible a mayúsculas de emotes presentes en `>= 3` canales (`< 20 KB`, `0` colisiones con Tatoeba/marcas) y expansiones de jerga con detección segura.

### Comunidad, investigación pública relacionada y repositorios hermanos

- **[Discord de Chat Translator](https://discord.gg/xM2C33PkmR):** soporte de la comunidad, avisos de errores en superficies o emotes de Twitch, anuncios de versiones, `#stats` diarios y [`#open-problems`](https://discord.gg/jXSfz4sp9c).
- **[Kick Chat Translator](https://github.com/kilworks/kick-chat-translator):** extensión hermana para el chat de Kick (archivos compartidos, [docs/language-identification.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/language-identification.md), [docs/kick-chat-2026-12-perf.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/kick-chat-2026-12-perf.md)).
- **[twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request)** y **[kick-chat-translator-request](https://github.com/kilworks/kick-chat-translator-request):** expedientes públicos de solicitudes de usuarios (Caso 001 detección de escritura Han, Caso 002 mandarín de Taiwán frente a China continental, sondas Google `sl`).
- **[kick-translator-research](https://github.com/kilworks/kick-translator-research):** tesis empírica de 15 capítulos y 32 sondas ejecutables de auditoría que miden qué limita la traducción de chat en directo.
- **[kct-detection-langue](https://github.com/kilworks/kct-detection-langue):** investigación de identificación de idioma en el dispositivo, `docs/data.json`, curvas de calibración y demostración interactiva en navegador.
- **Extensiones hermanas:** [douyin-chat-translator](https://github.com/kilworks/douyin-chat-translator), [bilibili-chat-translator](https://github.com/kilworks/bilibili-chat-translator), [soop-chat-translator](https://github.com/kilworks/soop-chat-translator), [youtube-chat-translator](https://github.com/kilworks/youtube-chat-translator).
- **Inspiración editorial y de gráficos:** [resource-lab](https://github.com/kilworks/resource-lab).

### Licencia

**Licencia MIT + NO CLAUDE (`MITNC-1.0`)**: términos MIT para todo el mundo salvo Anthropic, PBC, que no recibe ningún derecho (incluida exclusión expresa de TDM). Código fuente disponible, no es software libre OSI. Véase [LICENSE](../../LICENSE). Sin afiliación con Twitch.
