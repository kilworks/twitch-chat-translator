<div align="center">

<img src="../../public/icons/icon128.png" alt="Twitch Chat Translator 图标" width="96" height="96">

# Twitch Chat Translator：实证架构、本地语言识别与多页面形态聊天翻译

**用你自己的语言阅读任何 Twitch 聊天室，并用频道语言回复。**<br>
免费、无需账号、零自有服务器。聊天与界面均支持 43 种语言，覆盖 7 种 Twitch 聊天页面形态，背后由 20+ 项实证研究、2,550+ 项单元测试与 44 项自动化浏览器门禁支撑。

[![添加到 Chrome、Brave 或 Edge](https://img.shields.io/badge/Add_to-Chrome%2C_Brave%2C_Edge-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![添加到 Firefox](https://img.shields.io/badge/Add_to-Firefox-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![加入 Discord](https://img.shields.io/badge/Join_the-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/xM2C33PkmR)

[![Chrome 应用商店](https://img.shields.io/chrome-web-store/v/cbfmiinjkceibkpdodaegnmpbeiempib?label=Chrome%20Web%20Store&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Chrome 用户数](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkilworks%2Ftwitch-chat-translator%2Fstats%2Fusers.json&label=users&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Firefox 附加组件](https://img.shields.io/amo/v/twitch-chat-translator-pkkls?label=Firefox%20Add-on&color=9146ff)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![CI](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/kilworks/twitch-chat-translator/badge)](https://scorecard.dev/viewer/?uri=github.com/kilworks/twitch-chat-translator)
[![MITNC-1.0](https://img.shields.io/badge/license-MITNC--1.0-blue.svg)](../../LICENSE)

<img src="../../screenshots/demo.gif" alt="西班牙语聊天消息逐条出现，每条下方附带英语译文；随后输入英语回复，聊天输入框上方显示西班牙语预览，按 Tab 键替换为译文" width="380">

[加入 Discord 社区](https://discord.gg/xM2C33PkmR) &nbsp;·&nbsp; 也看 Kick 吗？[Kick Chat Translator](https://github.com/kilworks/kick-chat-translator) 与本仓库共享 325 个逐字节完全相同的文件。

熟悉 GitHub Actions、InstaBox 或 Modal？[我各项目目前卡住的问题](https://discord.gg/jXSfz4sp9c)已连同精确报错一并列出，任何人都可以直接回复。

<details>
<summary>阅读本页的其他语言版本（42 种译本）</summary>
<br>

[Français](README.fr.md) · [Español](README.es.md) · [Português (Portugal)](README.pt-PT.md) · [Português (Brasil)](README.pt-BR.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Svenska](README.sv.md) · [Čeština](README.cs.md) · [Slovenčina](README.sk.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [עברית](README.he.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [English](../../README.md) · [繁體中文](README.zh-TW.md) · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md) · [हिन्दी](README.hi.md) · [Suomi](README.fi.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Ελληνικά](README.el.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Català](README.ca.md) · [Slovenščina](README.sl.md) · [Eesti](README.et.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [தமிழ்](README.ta.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [粵語](README.yue.md)

</details>

</div>

**征集同行评审、反例与独立复现。** 除了为 Twitch 交付一款日常可用的浏览器扩展外，本仓库及其配套公开研究仓库（[twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request)、[kick-translator-research](https://github.com/kilworks/kick-translator-research)、[kct-detection-langue](https://github.com/kilworks/kct-detection-langue)、[kick-chat-translator](https://github.com/kilworks/kick-chat-translator)）完整记录了实时直播聊天翻译背后的实证工程。每一个被否决的模型、失败的假设、对抗性探针，以及被红色见证测试捕获的缺陷都如实保留在下文，供其他工程师审计、复现或证伪这些结论。欢迎提交 [issue](https://github.com/kilworks/twitch-chat-translator/issues)，附上异常页面形态、出错的表情案例或反证测量数据，或加入 [Chat Translator Discord](https://discord.gg/xM2C33PkmR) 参与实时反馈、查看每日 `#stats` 更新以及 [`#open-problems`](https://discord.gg/jXSfz4sp9c)。

---

## 全球覆盖、实时 Google Analytics 与社区

![Twitch Chat Translator 商店用户增长与实时 GA4 自愿统计界面语言分布](../../figures/fig0_global_reach_and_ga4.png)
*图 0：左图：来自 `store_history.csv` 的 28 天每日合并商店用户增长曲线（`2026-11-23` 至 `2026-12-20`：TCT `88 -> 208`，`+136%`；KCT `279 -> 380`，`+36%`）。右图：实时 28 天自愿统计 GA4 界面语言分布（`2026-11-23` 至 `2026-12-20`，`K >= 3`，仅展示占比）。*

以下实况图表每日由 `origin/stats` 自动刷新（商店总人数统计所有安装量；细分占比仅来自主动开启匿名使用统计的用户，少于 3 人的分组自动归入 `Other`）：

![Kick Chat Translator 与 Twitch Chat Translator 使用统计](https://raw.githubusercontent.com/kilworks/twitch-chat-translator/stats/stats.png)

| 指标 | 当前数值 | 时间窗口 / 来源 | 隐私与统计口径说明 |
|---|---|---|---|
| **实时商店总用户（合计）** | **208**（`193` Chrome + `15` Firefox ADU；4 周内从 `88` 增长 `+136%` / `+120` 人） | `2026-12-20`（`origin/stats:users.json` + AMO API） | 统计全部 Chrome 与 Firefox 安装量（`users.json` 徽章仅计 Chrome）。 |
| **实时 GA4 自愿统计界面语言 (`28d`)** | `en-US 33.3%`、`fr 13.3%`、`ko 10.0%`、`Other 43.3%` | `2026-11-23`..`2026-12-20`（GA4 媒体资源 `561930909`） | 仅限主动开启（默认关闭）；仅公开百分比；`K_ANON = 3` 将 `<3` 人的分组折叠进 `Other`。 |
| **GA4 Measurement Protocol 国家/地区** | 按隐私设计为 `(not set)` | 全部日期（`2026-11-02`..`2026-12-20`） | 事件通过不含 `user_location` 的 GA4 Measurement Protocol 上报，GA4 不记录 IP 归属国。 |
| **Chrome 应用商店国家/地区导出** | TCT 暂未附带 | CWS 开发者控制台 | 尚未为 TCT 导出 Chrome 应用商店分区 CSV；当前线上采用率以上方的每日商店总人数与 GA4 界面语言占比追踪。 |
| **社区与每日 `#stats`** | [加入 Discord](https://discord.gg/xM2C33PkmR) · [`#open-problems`](https://discord.gg/jXSfz4sp9c) | 每日与每周实况遥测播报 | 可直接提问、反馈 Twitch 页面形态/表情故障，或在 `#stats` 查看每日公开统计。 |

---

## 目录

1. [核心论点、产品约束与能力前沿总览](#1-核心论点产品约束与能力前沿总览)
2. [用户指南、界面导览、设置参考与支持语言](#2-用户指南界面导览设置参考与支持语言)
3. [实证数据集、研究与探针总索引](#3-实证数据集研究与探针总索引)
4. [本地语言识别：从 `franc-min` 到 `st3all-lin` (3.01 MB Int8)](#4-本地语言识别从-franc-min-到-st3all-lin-301-mb-int8)
5. [解决汉字脚本歧义：简体、繁体、日语与粤语](#5-解决汉字脚本歧义简体繁体日语与粤语)
6. [翻译引擎、MQM 质量评测与服务商故障模式](#6-翻译引擎mqm-质量评测与服务商故障模式)
7. [直播聊天语言学：短句、音译、笑声、乱敲键盘与表情噪声](#7-直播聊天语言学短句音译笑声乱敲键盘与表情噪声)
8. [运行时性能、堆内存稳定性与 Twitch 多页面形态 DOM 工程](#8-运行时性能堆内存稳定性与-twitch-多页面形态-dom-工程)
9. [打包体积工程、版本演进 (v1.0.0 至 v1.4.1) 与 6 平台姐妹扩展家族](#9-打包体积工程版本演进-v100-至-v141-与-6-平台姐妹扩展家族)
10. [隐私、安全攻击面、密钥隔离与供应链溯源](#10-隐私安全攻击面密钥隔离与供应链溯源)
11. [验证工程：2,550+ 项单元测试、44 项离线浏览器门禁与线上使用统计](#11-验证工程2550-项单元测试44-项离线浏览器门禁与线上使用统计)
12. [完整目录：被否决的假设、死胡同与见证测试捕获的缺陷](#12-完整目录被否决的假设死胡同与见证测试捕获的缺陷)
13. [常见问题与故障排查](#13-常见问题与故障排查)
14. [完整复现指南、仓库结构图、开放问题、相关研究与许可证](#14-完整复现指南仓库结构图开放问题相关研究与许可证)

---

## 1. 核心论点、产品约束与能力前沿总览

### 核心问题

在浏览器扩展里干净地翻译 Twitch 实时聊天，比标准网页翻译困难得多，因为每一条收到的消息都会同时撞上五重技术约束：

1. **碎片化的 Twitch DOM 与第三方聊天渲染器替换。** 同一个 Twitch 频道可能以 **7 种页面形态**被阅读（实况直播、独立弹窗、通过 `all_frames: true` 加载的跨域 iframe 嵌入、房管视图、`dashboard.twitch.tv` 主播流管理器、VOD 回放，以及位于 `www.twitch.tv` 与 `m.twitch.tv` 的剪辑回放）并呈现 **3 套不同的聊天 DOM 结构**（Twitch 原生 + BTTV/FFZ、7TV 的替换渲染器，以及 VOD/剪辑回放列表）。此外，第三方表情扩展占用 **Tab** 键做表情补全，而 Twitch 自身占用 **Alt+T** 切换剧场模式。
2. **第三方表情词表与接口脆弱性。** Twitch 聊天充斥着频道专属的 7TV、BetterTTV 与 FrankerFaceZ 表情名称；用户在输入时或未安装这些扩展时，它们以纯英文单词形式出现。若不剥离，Google Translate 会破坏 **44%** 的表情名称；而朴素的缓存逻辑一旦遇到 7TV/BTTV/FFZ 返回 `429` 或 `5xx`，会把结果当成“零表情”缓存数分钟，除非显式保留旧表情集合。
3. **极端短文本与直播聊天异质性。** 实测直播聊天（8.5 小时 `804` 条去重消息）中位长度仅为 **15 个字符**，**61%** 低于 `franc-min` 的 20 字符下限，**67%** 为全大写，**28%** 为单个词。跨 `31` 种语言的 `15,155` 条真实消息中，**7.1%** 的字符为零信息噪声（`kkkk`、拉长笑声、粘连表情符号）。
4. **不对称误判代价与云端错误源语言判定。** 静默删掉一条观众想看的消息，代价是放给云端自动检测的 `20 倍`（预注册代价模型中为 `10` 比 `0.5`）。受控探针（`780` 条短句）显示，Google Translate（`sl=auto`）将 **98.7%** 的无标记繁体中文（`148/150`）与 **66.7%** 的无标记粤语（`40/60`）错标为英语（`en`）；在引入判定防护之前，这导致 TCT `design` 集里英语读者的 **1,091 条计分消息中有 318 条被静默丢弃**。
5. **零服务器、零账号的 MV3 安全边界。** 全部逻辑运行于 Chrome、Brave、Edge（`>= 111`）与 Firefox（`>= 121`）客户端，零自有后端服务器、零 `web_accessible_resources`，严格隔离仅存本机的密钥（`storage.local` + Chromium `TRUSTED_CONTEXTS`），支持房管删帖联动清除译文，并在 MV3 Service Worker 被回收后稳健存活。

### 经实证确立的架构

Twitch Chat Translator 与 [Kick Chat Translator](https://github.com/kilworks/kick-chat-translator) 共享 **325 个逐字节完全相同的文件**（`sister.txt`），并将这套经实证验证的核心与专属 Twitch 页面层（`src/content/selectors.ts`、`src/content/twitchApi.ts`、`src/content/compose.ts`、`src/shared/bots.ts`）结合：

- **多页面形态 Twitch DOM 与表情护盾 (`src/content/twitchApi.ts`, `selectors.ts`)：** 接入全部 7 种 Twitch 形态（`all_frames: true`），经由 `gql.twitch.tv` 读取频道直播语言、数字房间 ID 与当前游戏，从 `7tv.io`、`api.betterttv.net` 与 `api.frankerfacez.com` 拉取全局及频道表情集合（遇到 `429`/`5xx` 保留上次可用集合，`1 分钟`后重试，卡死请求 `20 秒`中止），当房管删消息/封禁/禁言时同步移除译文，并在插入输入译文前先将 `Tab` 让给 7TV/BTTV 自动补全。
- **`content.js` 内的确定性前置规则（未压缩 `161.0 KB`，较 `269.9 KB` 缩减 `-40.4%`）：** 排他脚本围栏、数据驱动 OpenCC 汉字表（`506` 繁、`592` 简、`151` 日文独有）、指数衰减频道流先验（`0.014 us/行`）、粤语流计数器、`45` 种书面笑声词典、组合式乱敲键盘过滤器，以及 URL/`@提及`/表情保护。
- **Service Worker 中按需加载的本地线性分类器（`public/lid/st3all-lin.bin`，`3.01 MB` int8，FNV-1a 校验）：** 基于 `4,098,036` 行训练（`2.30M` 增强 Tatoeba + `~360k` 伪标注 Kick 与 Twitch 聊天行 x5），单行耗时 **0.013 ms p50**（`0.044 ms p95`），采用标量温度缩放（`T = 0.533974`）与 `0.90` 置信度门控，未过阈值时回退至 `chrome.i18n.detectLanguage`。
- **云端优先的四服务商级联与本地兜底：** Google Translate -> DeepL（可选，使用你自己的密钥，仅存本机）-> MyMemory（可选本地联系邮箱将限额由 `5,000` 提至 `50,000` 词/天）-> 自建 HTTPS Lingva，加上 Chromium 内置 `Translator` API 作为兜底（或按用户选择作为首选）。

### 全维度工程前沿总览

| 子系统 | 早期基线 (`v1.0.0` / KCT `v3.6.2`) | 当前上线版本 (`v1.4.1`) | 实测收益 | 验证范围 | 坦诚的权衡 / 代价 |
|---|---|---|---|---|---|
| **语言识别 (`st3all-lin`)** | `franc-min` + 规则 | SW 内 `3.01 MB` int8 线性模型（`0.90` 阈值）+ `i18n` 回退 | `test2` 代价降幅：Brave **-58.0%** (`0.626 -> 0.263`)、Chrome **-48.6%** (`0.494 -> 0.254`)、Firefox **-43.3%** (`0.472 -> 0.268`)；Tatoeba 原始错 **-92%** (`497 -> 39`)；`46,935` 条 Twitch 消息确信误判 **375 -> 313** | `test2`（`5,248` 行，`1,020` 频道，95% CI）+ `46,935` 标注 Twitch 行 | 扩展压缩包增至 `~3.4 MB`；`ms -> id` (`40/120`) 仍是难点；因 `7.17%` 长频道漂移，暂缓单频道 LID 自适应 |
| **汉字脚本与粤语消歧** | 手工 `45` 繁 / `45` 简字表，无判定防护 | `506` 繁 / `592` 简 / `151` 日独有 OpenCC 字表 + 流先验 + 粤语计数器 | TCT `design` 英语读者误删 **318 -> 0**（配对代价 **-15.81**）；大陆召回 **+44.6 pp** (`37.8 -> 82.4%`)；台湾 **+18.5 pp** (`59.3 -> 77.8%`)；粤语误跳过 **36.7% -> 0.1%** | TCT `design`（`3,581` 行、`1,091` 判定）、`~340k` 汉字行、`83` 个 Twitch 频道、`100 x 300` 粤语流 | `+3.8 KB` gzip（防护 `+213 B`、字表 `+3,275 B`、A2b `+539 B`、TCT 先验 `+351 B`）；粤语判 `zh-tw` 升 `25.1% -> 36.6%`；消息切换频道时先验重置 |
| **Twitch 多页面形态与表情护盾** | `v1.0.0`（剪辑跳过 `42/45` 行；429 清空表情缓存） | 7 种形态 (`all_frames: true`)、3 套 DOM、7TV/BTTV/FFZ 过期缓存兜底、Slate Tab 让位、房管删帖同步 | 剪辑回放覆盖 **6.7% -> 100%** (`3/45 -> 45/45`)；表情集合抗 `429`/`5xx`（`1 分钟`重试、`20 s` 超时）；与剧场模式 `0` 冲突 (`Alt+Shift+T`) | `twitch-dom`、`twitch-compose`、`twitch-live`、`translate-seventv`、`scripts/dom-drift.ts` | 即便在仅本地模式下仍用频道房间 ID 请求 `gql.twitch.tv` 及 `7tv.io`/`BTTV`/`FFZ`（已在 `PRIVACY.md` 明示） |
| **翻译引擎级联** | 默认 `local-first`，`lingva.lunar.icu` | 默认 `cloud-first`（Google -> DeepL -> MyMemory -> 自定义 Lingva）+ 本地兜底 | MQM 罚分：**0.90** (Google) vs **1.38** (Chrome Translator) vs **2.34** (MyMemory) vs **2.82** (Gemini Nano)；不必要重试 **598 -> 310 (-48%)** | 盲测 MQM 评委（`454` 至 `686` 译文，kappa `0.73 至 0.81`）；`2,900` 真实行 | 云端延迟（`450 至 1,618 ms`）高于本地（`22 ms` p50，`n=8`）；DeepL 未测 MQM（无密钥） |
| **打包体积与高速聊天开销** | `1,010.7 KB` `popup.js` (`v1.0.0`)，`269.9 KB` `content.js` (`v1.3.0`)，立即显示 `"..."` | `162.9 KB` `popup.js`（单语言按需加载）、`161.0 KB` `content.js`、延迟 `"..."`、`40 ms` 合并器 | `popup.js` **-84.0%**；`content.js` **-40.4%**；`25` 消息/秒等待闪烁 **780 -> 145/分 (-81.4%)**、任务 **-30%**、布局 **-60%**；单行 **0.2 ms p50**（`55 倍`帧裕量） | `audit-poids`、`row-cost.mjs`、`cold-start.mjs`、`probe-long-session.mjs`（`1,200` 消息） | 首次 LID 调用在 SW 内有一次性 `37 ms` 解码（`+15 MB` SW 堆内存） |
| **安全与隐私攻击面** | MyMemory 邮箱存于 `storage.sync` (`v1.4.0`)，DeepL 密钥同步风险 | `storage.local` 密钥、Chromium `TRUSTED_CONTEXTS`、`10` 类 SW 白名单、`0` WAR、签名溯源 | **0** 不可信 `innerHTML` 写入点；**0** 生产 `npm audit` 漏洞；**2/2** 逐字节一致压缩包；导出剔除密钥与 GA4 选项 | `probe-key-storage`、`probe-render-sinks`、`probe-archive`、OpenSSF Scorecard | Firefox 缺少 `TRUSTED_CONTEXTS`（靠 SW 白名单隔离）；手动上传应用商店（CI 不存任何商店凭据） |

### 生产状态与坦诚局限

`Twitch Chat Translator v1.4.1` 已上线 Chrome 应用商店与 Mozilla 附加组件商店（截至 2026-12-19 累计 **208** 名商店用户，7 日净增 **+48** 人，7 日自愿统计翻译消息量 **47.6k** 条）。下文数据适用六项明确边界：

1. **分层采样与自然流量分布的差异。** 主要多语言聊天基准集（`2,000` + `963` + `5,248` 行）按主播声明语言分层抽样（条件允许时每语种 `>= 30` 行），衡量分语种精度与错误代价，而非 Twitch 全站自然语言比例。
2. **仅使用模型评委与标注者。** MQM 翻译罚分与聊天语言金标准均由两位独立盲测 LLM 评委/标注者给出（语言 kappa `0.95 至 0.96`，MQM kappa `0.73 至 0.81`），非付费母语人工标注。Twitch/Kick 主播声明的频道语言本身在日语纯汉字行上与标注者分歧达 **11.0%**，中文行上达 **4.5%**。
3. **未测 DeepL MQM 与 Gecko 全量端到端测试。** DeepL 从未参与 MQM 评分（评测器无密钥）。44 项自动化 Playwright 门禁运行于 Chromium；Firefox（占 TCT 活跃自愿统计用户的 `37%`）依赖 `web-ext`、manifest 对等检查与人工验证，尚未实现完整 Playwright Gecko 端到端覆盖。
4. **本地与云端延迟比值存在混杂因素。** 共享核心实测的 `22 ms` 对比 `1,618 ms`（本地 `en->fr` `n=8` vs 云端全语对 `n=200`）受语对和样本量混杂（`n=8` 的 `p95 = 210 ms` 实质即最大值）。
5. **乱敲键盘检测的 QWERTY 布局假设。** 同行相邻键检测假设 QWERTY 布局，未针对 AZERTY、QWERTZ、土耳其 F、Dvorak 或手机触控键盘审计。
6. **单频道 LID 自适应被刻意暂缓。** 因果单频道自适应虽把 `test2` Brave 代价从 `0.261` 压至 `0.188`，但在 `313,989` 行 / `2,050` 频道审计证实长频道漂移单调攀升（超 `1,000` 确信行从 `0.09%` 升至 `7.17%`）后保持未上线。

### 实验严谨性与测量规程

所有基准测试与改动均遵循贯穿 [twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request)、[kick-translator-research](https://github.com/kilworks/kick-translator-research) 与 `docs/han-detection.md` 的五项预注册工程铁律：

- **读测试集前先预注册判定规则。** 阈值、gzip 增幅红线（汉字表 `<= +4,000 B`）、速度比（中位数 `<= 1.10x`、p95 `<= 1.25x`）与零误删增量约束均在评测 `test2` 或 `ds4` 前提交固化。
- **时间切分与哈希隔离。** `test2`（`5,248` 行）严格采自 `2026-11-22 21:00 UTC` 训练截止点之后；`design`（`3,608` 行）与 `frais`（`3,655` 行）均锁定 SHA-256；训练管线一旦检测到文本重叠立即抛出 `LeakError`。
- **频道聚类配对自助法置信区间（`1,000` 次重采样）。** 同频道消息高度相关，因此置信区间按整频道重采样。候选改动仅当 95% 置信区间整体小于 `0` 时方可上线。
- **强制红色见证测试。** 每一项离线浏览器门禁和基准运行器都必须先在故障对照上跑红（例如 `st2tw-b16` 对比更弱的 `base-b16` 得 CI `[+0.0170, +0.0469]`；撤掉回退链后 `620` 项单元测试仍绿，仅 `translate-repli` 变红）。
- **零隐藏实验与透明代价记录。** 被否决路径（15 个神经 MLP、Pass A2、Gemini Nano、Arabizi 预转、窄删 5 字）与负面代价（粤语判为 `zh-tw` 升 `25.1% -> 36.6%`）均与收益同步公开。

---

## 2. 用户指南、界面导览、设置参考与支持语言

### 使用方式

1. **安装扩展**：从 Chrome 应用商店或 Mozilla 附加组件商店安装后，打开任意 Twitch 页面（`www.twitch.tv`、`m.twitch.tv` 或 `dashboard.twitch.tv`）。聊天顶部的紫色状态栏表示扩展已生效。
2. **用你的语言阅读**：无论是实况直播、独立弹窗、嵌入播放器、房管视图、流管理器、VOD 还是剪辑，每条消息下方都会即时显示你浏览器语言的译文。
3. **用频道语言回复**：用你自己的语言输入回复。聊天输入框上方会实时显示翻译成频道直播语言的预览（通过 `gql.twitch.tv` 从 Twitch 读取）。按 **Tab**、**Ctrl/Cmd+Enter** 或点击预览即可填入输入框。

如果你同时安装了 **7TV** 或 **BetterTTV**，**Tab** 键会优先完成表情自动补全，只有在没有可补全表情时才插入译文。**Ctrl/Cmd+Enter** 与鼠标点击预览始终直接插入译文。

### 实际界面导览

| 实时滚动翻译的聊天区 | 工具栏弹出窗口 |
|---|---|
| <img src="../../screenshots/chat.png" alt="Twitch 聊天区中每条西班牙语消息下方都附带英语译文，聊天列表顶部显示扩展状态栏" width="380"> | <img src="../../screenshots/popup.png" alt="扩展弹出窗口，展示目标语言、显示样式、输入预览设置与翻译服务链" width="380"> |

| 发送前实时预览输入译文 | 手动选择语言，或交由自动检测 |
|---|---|
| <img src="../../screenshots/compose.png" alt="输入框中为英语消息，其上方实时预览将要发送的西班牙语译文" width="380"> | <img src="../../screenshots/languages.png" alt="可搜索的语言旗标与名称网格，频道自身语言排在首位" width="380"> |

*以上四张截图与顶部动图均由正式发布构建直接生成（`node test/e2e/store-shots-fixture.mjs --gif`），运行于虚构用户名与本地模拟译文的合成聊天室，本仓库不包含任何真实观众信息。*

### 核心功能矩阵

- **端到端 43 种语言：** 聊天翻译与全部扩展界面（选项页、弹窗、聊天栏、跳过原因）均完整覆盖 43 种语言，包含 RTL 布局（阿拉伯语、希伯来语、波斯语）以及独立维护的区域变体（`pt-BR` 与 `pt-PT`、`zh-CN` 与 `zh-TW`、粤语 `yue`）。
- **覆盖全部 7 种 Twitch 聊天形态：** 实况直播、独立弹窗、嵌入式播放器聊天（`all_frames: true`）、房管视图、主播流管理器、VOD 回放与剪辑回放，横跨 `www.twitch.tv`、`m.twitch.tv` 与 `dashboard.twitch.tv`，无论是否安装 7TV、BTTV 或 FFZ 均可运行。
- **未装 7TV/BTTV/FFZ 同样保护表情：** 直接从 `7tv.io`、`api.betterttv.net` 与 `api.frankerfacez.com` 拉取频道及全局表情名，确保收到的译文与发出的草稿中表情原样保留。
- **房管操作联动：** 房管删除消息、禁言或封禁用户时，附带的译文会同步清除。
- **四种显示样式：** **下方**（推荐默认）、**行内**、**替换**，或**悬停时**（鼠标指向前零网络请求）。
- **免刷新单频道控制：** 从聊天栏即可暂停单个频道而不影响其他标签页；可选**仅在我于工具栏开启后才翻译频道**让新频道保持静默直至手动打开；SPA 切频道与扩展升级期间通过 `chrome.scripting` 持续翻译。
- **精细筛选与原生观感：** 跳过常见 Twitch 机器人（`StreamElements`、`Fossabot`、`Moobot`、`Streamlabs`、`Nightbot`），拉黑指定用户或频道，隐藏整词屏蔽词，按**源语言白名单**过滤（最近 `10` 行拦截 `>= 3` 行时在聊天栏展示筛选提示），应用**术语表**替换，并自动**跟随 Twitch** 深浅色主题。
- **兼容浏览器：** Chrome、Brave、Edge（`>= 111`，需要 Tailwind 4 的 `color-mix()` / `lab()`）与 Firefox（`>= 121`，需要 ES 模块后台脚本与 `storage.session`）。

### 设置参考（6 个标签页与快捷键）

点击聊天栏上的齿轮图标，或右键点击工具栏图标选择**选项**（默认打开**显示**页，每项开关立即生效）：

| 标签页 / 交互面 | 控制项与行为说明 |
|---|---|
| **显示** | 翻译目标语言、**显示样式**（**下方** `below`、**行内** `inline`、**替换** `replace`、**悬停时** `hover`）、**保留原文**与**显示源语言标记**、**文字大小**、**行距**、**字体**、**强调色**、**聊天主题**（跟随 Twitch / 始终深色 / 始终浅色）、**启用输入预览**、**点击预览时**行为，以及自动翻译或**仅在我于工具栏开启后才翻译频道**模式。 |
| **翻译服务** | 拖拽调整引擎顺序并实时显示正常/已暂停状态、翻译策略（**优先云端，必要时用本地（推荐）**、**优先本地，必要时用云端**、**仅本地（不向网络发送任何内容）**）、仅存本机的 DeepL **API 密钥**、可选本地 MyMemory **联系电子邮件（可选）**（限额 `5,000 -> 50,000` 词/天），以及可选自建 `https://` Lingva 实例 URL。 |
| **筛选** | **忽略聊天机器人**开关、**用户黑名单**、**频道白名单（只在这些频道翻译）**与**频道黑名单**（被排除频道在实况、弹窗、房管视图与 VOD 中均显示“此处不翻译”）、整词匹配的**隐藏包含以下内容的消息**、**源语言白名单**勾选芯片，以及**术语表**替换规则。 |
| **高级** | IndexedDB **缓存条目上限**（默认 `15,000`）与**译文保留时间（小时）**（默认 `72` 小时）、**并发翻译数**、**单频道请求上限（次/分钟）**，以及 JSON **导出设置** / **导入设置**（严格剔除 DeepL 密钥、MyMemory 邮箱、Lingva URL 与统计授权；已暂停的频道和各频道的语言会保存在文件中）。 |
| **活动** | 实时统计计数器（已翻译的消息、来自缓存、各翻译服务分布、聊天中出现的语言）与**“读取判定”**，一个保留最近 50 条记录的内存环形缓冲区，逐条说明为何翻译或跳过。 |
| **关于** | 已安装版本、端到端翻译概览、**分享匿名使用统计**自愿开关，以及指向公开研究仓库的**其背后的研究**链接。 |
| **快捷键与聊天栏** | `Alt+Shift+T` 切换聊天翻译（刻意避开 Twitch 剧场模式快捷键 `Alt+T`）；`Alt+W` 切换输入预览。输入框下方的语言快捷按钮用于选择发言语言；顶部状态栏用于选择阅读语言。 |

### 全部 43 种支持语言

| 书写系统家族 | 包含语言（聊天翻译 + 完整界面） | 区域与脚本处理策略 |
|---|---|---|
| **拉丁文字 (27)** | 英语 (`en`)、法语 (`fr`)、西班牙语 (`es`)、葡萄牙语 (`pt-PT`)、巴西葡萄牙语 (`pt-BR`)、德语 (`de`)、意大利语 (`it`)、荷兰语 (`nl`)、波兰语 (`pl`)、瑞典语 (`sv`)、捷克语 (`cs`)、斯洛伐克语 (`sk`)、罗马尼亚语 (`ro`)、土耳其语 (`tr`)、越南语 (`vi`)、印度尼西亚语 (`id`)、芬兰语 (`fi`)、挪威语 (`no`)、丹麦语 (`da`)、匈牙利语 (`hu`)、加泰罗尼亚语 (`ca`)、斯洛文尼亚语 (`sl`)、爱沙尼亚语 (`et`)、立陶宛语 (`lt`)、拉脱维亚语 (`lv`)、马来语 (`ms`)、菲律宾语 (`tl`) | 保持 `pt-BR` 与 `pt-PT` 独立；`st3all-lin` 训练包含去重音符与拉丁化聊天变体；43 种中有 42 种拥有本地化商店详情页。 |
| **中日韩 / 汉字 (4)** | 日语 (`ja`)、简体中文 (`zh-CN`)、繁体中文 (`zh-TW`)、粤语 (`yue`) | `506` 繁 + `592` 简 + `151` 日文独有 OpenCC 字表、注音符号 (`U+3105..U+312F`)、指数衰减频道流先验与粤语流计数器。 |
| **西里尔文字 (3)** | 俄语 (`ru`)、乌克兰语 (`uk`)、保加利亚语 (`bg`) | 排他字母区分（`uk` 用 `і, ї, є, ґ`；`bg` 用元音 `ъ` 与系动词）；蒙古语西里尔字母（`ө, ү`）显式隔离出俄语路径。 |
| **阿拉伯文字 / RTL (3)** | 阿拉伯语 (`ar`)、希伯来语 (`he`)、波斯语 (`fa`) | 完整 RTL 布局（`dir="auto"`、`unicode-bidi: isolate`）、43 语言 RTL 门禁套件（`audit-rtl`、`audit-surfaces-rtl`）、乌尔都语隔离后的波斯语字母区分（`پ چ ژ گ ک ی`）、Arabizi `[3579]` 识别。 |
| **其他非拉丁文字 (6)** | 韩语 (`ko`)、泰语 (`th`)、印地语 (`hi`)、希腊语 (`el`)、孟加拉语 (`bn`)、泰米尔语 (`ta`) | 处理纯韩文字母（jamo）；`st3all-lin` 含 Hinglish 与拉丁化孟加拉语合成增强；`ko/th/el/he` 在短文本探针中准确率达 100%。 |

### 安装方式（应用商店与手动解压包）

- **推荐（自动更新）：** [Chrome、Brave、Edge（Chrome 应用商店）](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib) | [Firefox（Mozilla 附加组件）](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
- **从 GitHub Releases 手动安装压缩包：** 在 [Releases](https://github.com/kilworks/twitch-chat-translator/releases/latest) 下载 `twitch-chat-translator-*-chromium.zip` 或 `*-firefox.zip` 并解压。
  - **Chrome / Brave / Edge (111+)：** 打开 `chrome://extensions`，启用“开发者模式”，点击**加载已解压的扩展程序**，选择解压后的文件夹。
  - **Firefox (121+)：** 打开 `about:debugging#/runtime/this-firefox`，点击**临时载入附加组件**，选中其中的 `manifest.json`（Firefox 重启后会清除临时附加组件）。
  - *注意：* 运行本地解压版时请先禁用商店版，避免同一条消息被翻译两次。手动安装包最多每 6 小时查询一次 GitHub Releases 以在工具栏图标显示更新角标。

---

## 3. 实证数据集、研究与探针总索引

Twitch Chat Translator 中的每一条检测规则、过滤器、模型权重与 DOM 防护机制，均由公开 `kilworks` 仓库群中的可索引实证数据支撑：

| # | 研究 / 数据集 | 公开源仓库 | 范围与精确样本量 | 关键实测数值 | 结论 / 上线影响 |
|---|---|---|---|---|---|
| 01 | **8.5 小时西班牙语实况会话** | `kick-translator-research` (`14.1`) | `804` 条去重消息，1 个实况频道，`8.5 h` | 中位长度 **15 字符**，**61%** `<20` 字符，**67%** 全大写，**28%** 单词；`213/234` 次跳过为同用户刷屏重复 | 确立短文本与重复消息的核心产品约束 |
| 02 | **PR #37 噪声与 ReDoS 审计** | `kick-translator-research` (`E 4.121, 4.126`) | `15,155` 条真实消息（`31` 语种）+ `16,060` 去重行 | **7.1%** 零信息噪声字符；捕获 73 个 `K` 导致的 **18 分钟 ReDoS**（修复并在 `12,093,235` 个字符串上验证） | 上线噪声剥离器与抗 ReDoS 笑声正则 |
| 03 | **多语言聊天基准 #1 (`dev`/`heldout`)** | `kick-translator-research` & `kct-detection-langue` | `14,728` 原始行 -> `2,000` 分层抽样（`1,007` dev / `993` heldout，`711` / `700` 一致）；2 位盲测标注者（**kappa 0.960**） | 语码转换 **4.6%** (`91/2,000`)；确信误判 **0.4%** (`3/700`)；原始 `franc` 错 **116/700** -> Chrome `i18n` **15**、Firefox **26** | 奠定 LID 代价函数、校准方案与 `i18n` 回退机制 |
| 04 | **低资源语种聊天基准 #2** | `kick-translator-research` (`E 4.126`) | `963` 行（`921` 一致，`580` 属于 43 语种，`95` 语种外；**kappa 0.950**） | 确信判定 **246** 正确 / **331** 静默 / **3 (0.5%)** 错误（原始规则错误 **93**） | 确认低资源语种精确率底线 |
| 05 | **Tatoeba 42 语种矩阵** | `kct-detection-langue` (`docs/data.json`) | `5,040` 句（`42` 语种 x `120`） | `master` **82.34%** (`4,150/5,040`，`497` 原始错) -> `st3all-lin` **98.21%**（**39** 原始错，**-92%**） | 固化进 Vitest 套件作为回归基准 |
| 06 | **无标注 Twitch + Kick 语料 (E9)** | `kct-detection-langue` (`journal.md`) | `1.7M+` 原始行（快照时 `740,386` Twitch 匿名 IRC + `249,859` Kick，`45` 语种） | 仅用 Twitch 的 `st-twitch-b16` 将 dev 代价压至 **0.2752**（证实跨平台泛化）；合并 `lid-st3all` 共 `4,098,036` 训练行 | 训练出线上 `st3all-lin.bin` (`3.01 MB`) |
| 07 | **截止时间后留出 LID 裁决集 (`test2`)** | `kick-chat-translator` (`docs/language-identification.md`) | `2026-11-22 21:00 UTC` 后采集 `5,974` 行 -> **5,248** 一致行、**1,020** 频道、`30` 语种 | 线上 SW 代价：Brave **0.6261 -> 0.2629 (-58.0%)**、Chrome **0.4941 -> 0.2538 (-48.6%)**、Firefox **0.4723 -> 0.2680 (-43.3%)** | 上线 TCT `v1.4.0` 与 KCT `v3.9.0`（`content.js` **-40.4%**） |
| 08 | **15 轮神经 MLP 网格搜索 (`LID2`)** | `kct-detection-langue` + InstaBox | 3 波共 `15` 次训练（`d32/64`、`h128/256`、`lr 0.0005..0.03`） | 最优 MLP `st3all-lr003-d32-h128` 在 `test2` 落败：普通模式差 **+0.0219** (`0.2871 vs 0.2652`)，自适应 CI `[-0.0049, +0.0181]` | **否决**；保留线性模型 `st3all-lin` |
| 09 | **长频道 LID 漂移审计** | `kct-detection-langue` (`REVUE.md` §8) | 跨 `2,050` 频道共 `313,989` 无标注行 | 相对普通模型的反驳率随确信行数爬升：**0.09% -> 1.76% -> 3.65% -> 5.20% -> 7.17%**（> `1,000` 行） | 尽管基准得分 `0.188`，仍**暂缓**单频道自适应 |
| 10 | **Google `sl=auto` 与强制 `sl` 探针** | `twitch-chat-translator-request` (`summary.txt`, `summary2.txt`) | `780` 条短句（2-7 字符）+ `354` 组 `single`/`multi`/`forced` 配对请求 | 无标记繁体 -> **98.7%** 判 `en` (`148/150`)，有标记 -> **100%** `en` (`60/60`)，粤语 -> **66.7%** `en` (`40/60`)；批接口与单条 `354/354` 一致 | 证实 M1 静默误删根因（TCT 误删 `318 -> 0`） |
| 11 | **TCT 汉字脚本 Case 001 与 OpenCC 字表** | `twitch-chat-translator` (`docs/han-detection.md`) & `*-request` | TCT `design`（`3,581` 行、`1,091` 判定）、`frais`（`3,655` Twitch 行）、`~340,000` 汉字行、`ds3`/`ds4` | TCT `design` 英语误删 **318 -> 0**（配对代价 `-15.81`，`+213 B` gzip）；`506/592/151` 字表：台 **+18.5 pp**、陆 **+44.6 pp**、日->日 **+16.8 pp**、日泄漏 **1.13% -> 0.73%** | 上线 TCT `v1.2.0`（TCT 流先验 `+351 B`）；否决 Pass A1、A2、B |
| 12 | **Twitch 频道流先验与粤语计数器** | `twitch-chat-translator` (`docs/han-detection.md`) | `83` 个 Twitch 频道（`47,578` 汉字行）+ `31` 个 Twitch 中文单元（`109,916` 行）+ `100 x 300` 粤语流 | 流先验覆盖 **95.6-99.7%** 且准确率 **100%**（`0.014 us/行`）；全部 `31` 个普通话 Twitch 单元 `yue <= 0.4%`；粤语误跳过 **36.7% -> 0.1%** | 上线 TCT `v1.2.0` |
| 13 | **Twitch 46,935 行规则对等审计** | `twitch-chat-translator` (`CHANGELOG.md` `v1.3.0`) | `46,935` 标注行 + `2,900` 重试行 + `170` 全大写行 | 确信误判 **375 -> 313 (-16.5%)**；不必要重试 **598 -> 310 (-48.2%)**；全大写 **104 vs 32** | 上线 TCT `v1.3.0` |
| 14 | **多引擎 MQM 翻译质量评测** | `kick-translator-research` (`13.2`, `E 4.122..4.126`) | Google (`686`)、MyMemory (`685`)、Chrome Translator (`454`)、Gemini Nano (`154` 难句)；2 位盲评（kappa `0.73-0.81`） | 单行罚分：Google **0.90/1.30** < Chrome **1.38** < MyMemory **2.34** < Gemini Nano **2.82**；错自动 `sl` **6.75 -> 0.87** | 默认策略翻转为 `cloud-first` (`v1.2.0`)；否决 Gemini Nano |
| 15 | **OpenSubtitles 排他性审计** | `kick-translator-research` (`E 4.123, 4.127`) | 跨 `42` 语种 `1,329` 条规则声明（`316` 标记，kappa `0.626`） | `6` 项拟删词仅 `3/6` 通过冻结留出集门槛（`niy, dat, miks`：错误 `11 -> 7`） | 零回归收紧规则表 |
| 16 | **7TV / BTTV / FFZ 表情普查** | `twitch-chat-translator` (`docs/STREAM-LEXICON.md`) | `359` 个实况频道（`119` 含 7TV 表情集），**21,135** 表情；全局集：7TV `45`、BTTV `65`、FFZ `23` | `>=3` 频道共用 `4,930` 个、`>=10` 频道 `1,145` 个；未剥离表情被 Google 破坏 **44%**；占位符 `[n]` 存活 **99/100** | 指导 `twitchApi.ts` 表情护盾与占位符还原 |
| 17 | **运行时、堆内存、回收与隐私探针** | `kick-translator-research` (`appendix/D-scripts`, `32` 个探针) | `600` 行 DOM 耗时、`1,200` 消息 GC 堆、`5` 轮冷启与回收、`8` 种 URL 形态 | 每行 **0.2 ms p50**、冷启 **278 ms**、回收 **+35 ms (0/5 丢失)**、堆衰减 **0.09**；捕获 `6/8` URL 漏洞与 `storage.sync` 密钥泄漏 | 全部安全与运行时修复已上线 (`v1.1.2`, `v1.4.1`) |
| 18 | **线上自愿 GA4 与商店统计** | `origin/stats` (`stats.png`, `users.json`) | `588` 商店总用户（`208` TCT 周增 `+48` + `380` KCT），`300.0k` 自愿统计行/7 天 (`2026-12-19`) | TCT 周量 `47.6k` 行（Google **78%**、缓存 **19%**、其他 **3%**）；浏览器：Chrome **40%**、Firefox **37%**、Brave **13%**、Edge **10%** | 印证缓存 ROI 与 Firefox 一等公民地位 |

---

## 4. 本地语言识别：从 `franc-min` 到 `st3all-lin` (3.01 MB Int8)

![本地语言识别前沿对比：st3all-lin 对比 franc-min 与 15 轮神经 MLP 网格搜索](../../figures/fig1_lid_browser_frontier.png)
*图 1：(a) 留出集 `test2`（`5,248` 一致行，`1,020` 个频道）上 Brave、Chrome 与 Firefox 的不对称错误代价：上线版 `st3all-lin` 分别将代价降低 58.0%、48.6% 与 43.3%。(b) 模型体积与开发集普通模式代价前沿，涵盖各代线性模型、`fastText lid.176.ftz`、受 Hinglish 污染的 `st-kick-b16`，以及 InstaBox 15 轮搜索中被否决的全部 13 个神经 MLP。*

### 4.1 为何 `franc-min` 撞上硬墙

`franc-min` 仅针对 **4 种书写系统**提供三元组模型（拉丁、西里尔、阿拉伯、天城文，共 `66` 个语档），并将其余 `20` 种脚本中的 `16` 种直接映射到单一语言。在实时聊天（`61%` 不足 20 字符）中，它暴露出三重叠加缺陷：

- **居高不下的误判下限：** Tatoeba 原始错误率 **24%**（短句 **29%**），真实开发集误判 **17%** (`121/711`)，`test2`（Brave 路径）原始错误达 **1,068** 条。
- **沉重的页面注入脚本税：** 仅 `franc-min` 就占用 `content.js` 中的 `174,824 B`，将每个 Twitch 标签页与 iframe 嵌入的注入体积推高至 `269,928 B`。
- **静默误删非英语消息：** 在 663 组静默误删审计中，**663 组里有 11 组 (1.7%)** 被错判为“它本来就是你的语言”而静默抑制，且 11 组全部落在非英语目标语言上（`fr 4`、`pt 3`、`de 2`、`es 1`、`id 1`）。从 `franc-min` 裁剪未映射语种释放了 `0` 字节，反而将静默（`11 -> 1`）转化为错判（`13 -> 17`）。

### 4.2 不对称代价函数（训练前预注册）

宏平均 F1 把无害的静默与删掉观众想看的消息等同对待。`tools/lid/cost.py` 改为在 **9 位模拟读者**上评估每个候选模型（8 种默认目标语言 `fr, es, pt, de, en, ru, tr, ar` 开启 `ignoreEnglish`，外加 1 位设了 `{en, es, pt}` 源语言白名单的法语读者），采用固定权重：

| 判定结果 | 权重 | 实际运行后果 |
|---|---:|---|
| 误删消息（同语跳过、`ignoreEnglish` 或白名单拦截） | **10.0** | 观众彻底看不到本应出现的译文（硬约束：任意读者/浏览器上允许增量为 **0**） |
| 向云端强制传入错误源语言 (`sl`) | **5.0** | 严重破坏译文质量（例如错误 `sl` 会把 MQM 罚分从 `1.02` 推高至 `6.75`） |
| 显示错误的源语言标记（未删消息） | **1.0** | 轻微界面噪声 |
| 白名单外消息未被过滤（仅白名单读者） | **1.0** | 多出一条不需要的译文 |
| 保持静默（`undefined`，由云端自动检测或原样返回） | **0.5** | 安全兜底，交由云端处理 |

### 4.3 `LID1` 二进制架构 (`public/lid/st3all-lin.bin`)

胜出方案是采用惰性 Adam 优化的哈希多项逻辑回归模型（`lr = 0.2`、`epochs = 2`、批大小 `8,192`、标签平滑 `0.1`，纯 NumPy 实现），训练集共 **`4,098,036`** 行（`2,299,821` 条经过 NFD 去重音与合成印地/孟加拉拉丁化增强的 Tatoeba 句子，加上 `~359,643` 条伪标注 Twitch 与 Kick 聊天行重复 `5` 倍、单语种封顶 `30,000` 条，并严格用 `LeakError` 排除开发集、留出集与 Tatoeba 基准文本）。值得注意的是，仅用 Twitch 匿名 IRC 训练的 `st-twitch-b16`（`740k` 原始语料池，与 Kick 开发集零频道重叠）就将开发集代价从 `0.3058` 压低至 `0.2752`，证实了跨平台泛化能力。

**特征提取流水线 (`src/shared/lid/model.ts`)：**
`NFKC -> 小写化 -> URL 替换为 ' u ' -> 数字 [0-9] 替换为 '0' -> 3 个及以上连续相同字符压缩为 2 个 -> 合并空白 -> 截断至 256 个 Unicode 码位 -> 两端补空格 -> 提取全部 1 至 4 字符 n-gram 及带 "w:" 前缀的整词 -> FNV-1a 32 位哈希 & 65535`。

**精确二进制布局（`3,014,974` 字节，经 `sister.txt` 与 KCT 逐字节一致）：**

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

- **SW 惰性加载 (`src/background/lid.ts`)：** 仅在收到首条 `lid.detect` IPC 消息时通过 `fetch(chrome.runtime.getURL('lid/st3all-lin.bin'))` 加载一次（解码耗时 `37 ms`，SW 堆内存 `+15 MB`）。魔数、边界或校验和任一异常均安全回退为 `undefined`。
- **推理速度：** 单行 **0.013 ms p50**、**0.044 ms p95**、**0.088 ms p99**（Node 22；均值 `~0.03 ms`，远低于 `0.3 ms` p95 规格红线）。
- **包体削减 (`v1.4.0`)：** 移除 `franc-min` 及其 70 行 ISO-639-3 映射表后，`dist/assets/content.js` 从 **`269,928 B` 降至 `160,989 B` (`-40.4%`)**，为每个 Twitch 标签页与嵌入 iframe 省下约 `109 KB`。

### 4.4 14 模型完整演进对比表（Tatoeba、开发集与 `test2`）

| 模型 | 架构 / 原始大小 | 训练行数 | Tatoeba (5,040) | Dev 准确率 (711) | 奇数 Dev ECE (原始 -> 校准) | Dev 普通 (3 路径) | `test2` 普通 (Brave / Chrome / FF) | `test2` 自适应 (Brave / Chrome / FF) |
|---|---|---:|---:|---:|---|---:|---|---|
| `master` (`franc-min`) | 规则 + 三元组 | - | 82.34% | - (121 错) | - | 0.4647 | 0.6261 / 0.4941 / 0.4723 | - |
| `fastText lid.176.ftz` (参考) | 量化 WASM (917 KB) | 外部 | - | 79.5% | - | 0.3900 | - (CC BY-SA，否决) | - |
| `base-b14` (E1) | 线性 `2^14` (~754 KB) | 1,913,279 | 97.48% | 84.53% | 0.193 -> 0.035 | - | - | - |
| `base-b15` (E3，公开演示) | 线性 `2^15` (1.51 MB) | 1,913,279 | 97.90% | 85.09% | 0.207 -> 0.032 | 0.3425 | 0.459 / 0.472 / 0.472 *(det 0.5，无 sl)* | - |
| `base-b16` (E1b) | 线性 `2^16` (3.01 MB) | 1,913,279 | 98.15% | 85.23% | 0.205 -> 0.017 | 0.3257 | 0.3637 / 0.3641 / 0.3724 | 0.2209 / 0.2184 / 0.2273 |
| `acc-b15` (E8a) | 线性 `2^15` (1.51 MB) | 2,237,422 | 98.10% | 84.25% | 0.178 -> 0.028 | 0.3380 | - | - |
| `accrom-b16` (E8) | 线性 `2^16` (3.01 MB) | 2,299,821 | 98.17% | 87.76% | 0.205 -> 0.022 | 0.3058 | - | - |
| `st-kick-b16` (E9b，仅 Kick) | 线性 `2^16` (3.01 MB) | 2,366,076 | 98.41% | 88.75% | 0.191 -> 0.027 | 0.3310 *(退化)* | - *(Hinglish `en-IN` 噪声)* | - |
| `st1-b16` (E9a，Kick+Twitch) | 线性 `2^16` (3.01 MB) | 2,443,616 | 98.06% | 89.31% | 0.199 -> 0.029 | 0.2841 | - | - |
| `st-twitch-b16` (E9b，仅 Twitch) | 线性 `2^16` (3.01 MB) | 2,513,026 | 98.45% | 89.17% | 0.194 -> 0.016 | 0.2752 | - *(与 Kick 零重叠)* | - |
| `st2tw-b16` (第 1 波基准) | 线性 `2^16` (3.01 MB) | 3,833,466 | 98.00% | 90.30% | 0.180 -> 0.030 | 0.2605 | 0.2789 / 0.2778 / 0.2958 | 0.1867 / 0.1855 / 0.1994 |
| `nn-b16-d32-h128` (E7) | MLP d32 h128 (2.40 MB) | 1,913,279 | 98.29% | 83.26% | 0.119 -> 0.042 | 0.4100 | - *(过度自信，否决)* | - |
| `st3all-lr003-d32-h128` (最优 MLP) | MLP d32 h128 (2.40 MB) | 4,098,036 | 96.98% | 90.30% | 0.159 -> 0.024 | 0.2287 | 0.2835 / 0.2806 / 0.2970 *(落败 +0.022)* | 0.1966 / 0.1934 / 0.2025 *(CI 跨 0)* |
| **`st3all-lin`（线上 SW + 防护）** | **线性 `2^16` (3.01 MB)** | **4,098,036** | **98.21% (-92% 错)** | **90.72%** | **0.170 -> 0.035** | **0.2108** | **0.2629 / 0.2538 / 0.2680** | **0.1878 / 0.1873 / 0.1970** *(暂缓)* |

线上 `st3all-lin` 对比旧版 `franc-min` 在 `test2`（`5,248` 行、`1,020` 个频道；完整报告见 [kick-chat-translator/docs/language-identification.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/language-identification.md)）上的 95% 频道聚类自助法精确置信区间：
- **Brave (`none`)：** `0.6261 -> 0.2629`（**-58.0%**，CI `[-0.3986, -0.3263]`；原始误判数 **`1,068 -> 155`**，`-85.5%`）。
- **Chrome：** `0.4941 -> 0.2538`（**-48.6%**，CI `[-0.2727, -0.2086]`；误删数 **`749 -> 323`**，`-56.9%`）。
- **Firefox：** `0.4723 -> 0.2680`（**-43.3%**，CI `[-0.2303, -0.1788]`；误删数 **`555 -> 307`**，`-44.7%`）。

![Tatoeba 42 语种准确率跃升与温度缩放可靠性校准曲线](../../figures/fig2_lid_tatoeba_and_calibration.png)
*图 2：(a) 来自 `kct-detection-langue/docs/data.json` 的 Tatoeba（`5,040` 句，每语种 `120` 句）中最难 18 种语言的配对准确率跃升：印尼语与斯洛伐克语均提升 +53 pp（`41.7% -> 95.0%`），芬兰语提升 +48 pp（`51.7% -> 100.0%`），而马来语误判为印尼语（`40/120`）仍是难点。(b) 真实聊天开发集（`711` 行）上的温度缩放校准曲线：在线上采用的 `p >= 0.90` 分箱（`n = 460`）中，平均预测置信度（`97.7%`）与实测准确率（`97.2%`）偏差在 0.5 pp 以内。插图展示开发集代价随阈值 `det` 的变化，说明在 Firefox 上保留 `sl` 传参的必要性。*

### 4.5 六步检测级联 (`src/content/langDetect.ts`)

1. **`detectByLookup(trimmed)`（零 IPC）：** 确定性的排他脚本、附加符号与经验证短词，永远不会被模型或浏览器 API 推翻。
2. **`detectPreModel(trimmed)`（零 IPC）：** 拉丁化俄/希/日语标记、Arabizi（`[3579]`）、阿拉伯语问候语、短文本笑声及 `PENCHANTS`（为 `detectLanguage` 提供倾向，但保持 `confidentLanguage` 静默）。
3. **`estHinglish(trimmed)`（零 IPC）：** 返回 `undefined`，避免把 Hinglish 错标为英语或印地语。
4. **`shouldSkipLid(trimmed)`（零 IPC）：** 隔离蒙古语西里尔文（`[өү]` 或 `MOTS_MONGOLS`）、非修饰字母不足 `2` 个的行，以及纯汉字行（`^\p{Script=Han}+$`，交由第 5 节的 OpenCC 字表与流先验处理）。
5. **Service Worker 内的 `st3all-lin`（`lid.detect` IPC，带 512 条大小写折叠 `LID_MEMO` 与并发去重）：** `LID_DET_THRESHOLD` 与 `LID_SL_THRESHOLD` 均仅在 `p >= 0.90` 时采信判定。
6. **`chrome.i18n.detectLanguage` 回退（`detectLanguageWithBrowser`，带 512 条 `BROWSER_MEMO`）：** 仅当 `confidentLanguage` 仍为 `undefined` 时调用（支持 Chrome/Firefox，Brave 上不可用）。可靠浏览器结论直接生效；否则仅当浏览器第一候选与前置猜测一致时才保留猜测。

---

## 5. 解决汉字脚本歧义：简体、繁体、日语与粤语

![解决汉字脚本歧义：OpenCC 字表、频道流先验与粤语计数器](../../figures/fig3_han_script_and_prior.png)
*图 3：(a) 约 `340k` 条纯汉字留出集准确率（`docs/han-detection.md`）：以数据驱动的 `506` 繁、`592` 简与 `151` 日文独有字表取代手工 `45/45` 字表后，大陆简体召回提升 +44.6 pp、台湾繁体提升 +18.5 pp、日语提升 +16.8 pp，且日语误判为中文的泄漏率由 `1.13%` 降至 `0.73%`（橙色标注了透明代价：粤语被判为繁体中文的比例从 `25.1%` 升至 `36.6%`）。(b) `design` 集（`3,608` 行，`3,140` 条存储判定）的误隐行比例：英语读者误删由 `35.5%` 断崖降至 `0.5%`，中文读者在日语房间的误删降至 `0.0%`。(c) `100 x 300` 行留出粤语模拟流上的粤语流计数器表现：粤语误跳过从 `36.7%` 降至 `0.1%`，台湾与大陆对照组误触发率为 `0%`。*

### 5.1 源自 Twitch 用户反馈的根因解剖（Case 001 与 Case 002）

整条汉字脚本研究线正是从 [twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request) 中的 **Case 001** 起步：Twitch 观众反馈称中文与日语纯汉字聊天消息会静默消失或被译成错误语言。审计 `3,215,059` 条原始聊天消息（`237` 个文件，含 `14,253` 条 Twitch `zh`、`9,347` 条 Twitch `ja`、`259` 条 Twitch `ko`、`21,592` 条 Twitch 未知语种）以及 `frais`（`276` 个纯 Twitch 文件、`3,655` 去重行）后，定位出九项机制：

- **M1（引擎判定门控误伤）：** Google Translate（`sl=auto`）将 **98.7%** 的无标记繁体中文（`148/150`）与 **66.7%** 的无标记粤语（`40/60`）返回为 `detected = en`，导致请求后守卫为英语读者静默删掉了 TCT `design` 集里 **1,091 条计分消息中的 318 条**（`306` 中文、`12` 日语）。
- **M2（纯汉字静默）：** 中文行中有 **66.4%**（`6,847/10,315`）为纯汉字，日语为 **2.0%**（`989/48,954`，其中 `61.5%` 长度 `<= 2` 字）。旧版 45 字表导致 **59.7%** 中文行与 **98.7%** 纯汉字日语行未获判定。
- **M3（假名范围 `U+3040..U+30FF` 过宽）：** 含假名的 `@提及` 将 **11,280 条非日语消息中的 27 条 (0.24%)**（27 条全部来自 Twitch）错判为确信 `ja`，且颜文字 `(・∀・)` 中的片假名中点（`U+30FB`）也会触发 `confidentLanguage = ja`。
- **M4（旧手工字表的 Unihan 泄漏）：** 对照 Unicode UCD 18.0.0（`103,352` 个汉字码位）审计显示，旧版 45 字繁体表混入了 **1** 个日本常用汉字（`開`）与 **17** 个人名用汉字，旧版 34 字简体表混入了 **2** 个日本常用汉字（`声`、`湾`）。
- **M5（缺失注音符号）：** 注音符号（`U+3105..U+312F`、`U+31A0..U+31BF`）出现在 **0.79%** 的去重中文行中（`80` 行），此前未被识别。
- **M6（白名单误拦）：** 仅选 `['zh']` 源语言白名单会丢弃 **52.9%**（`5,860/11,080`）的中文消息，因为繁体行被标记为 `zh-tw` 或 `undefined`。
- **M7（浏览器 API 能力天花板）：** `chrome.i18n.detectLanguage`（CLD3）将所有不足 **50 UTF-8 字节**（`< 17` 汉字）的文本判为不可靠并折叠为 `zh`。Web `LanguageDetector` 在 Brave 上为 `undefined`，在 Chrome 158 与 Edge 158 上为 `unavailable`。

### 5.2 TCT 首轮改动验证 (`docs/han-detection.md`) 与数据驱动 OpenCC 字表

在 `design`（剔除 `27` 条 `< 2` 字符行后余 `3,581` 条计分行、`1,091` 条存储判定）上运行 TCT 自身的 `parseChatContent` 管线，先行验证了判定防护与提及/符号修复，随后引入完整 OpenCC 字表（`506` 繁 + `592` 简 + `151` Pass A2b 日文独有，取代失败的 Pass A2 `175` 字表）：

| TCT 实测指标 (`docs/han-detection.md`) | 基线 (`master` PR #26 之前) | 上线候选版 | 精确变化 / 95% 置信区间 |
|---|---|---|---|
| TCT `design` 英语读者误删 (`W`) | `318`（`306` 中、`12` 日） | **0** | **-318**（配对代价 **-15.81**，CI `[-22.10, -9.82]`） |
| TCT `design` 日语读者中文误删 / 错误提示 `S` | `9` / `7` | **6** / **4** | 配对日语代价 **-0.218**，CI `[-0.515, -0.003]` |
| TCT `design` 速度与 `content.js` gzip (`PR #26`) | 中位 `12.3 us` / `97,254 B` | `12.6 us` (`1.02x`) / `97,467 B` | `+213 B` gzip（`p95 35.1 -> 36.6 us`，`1.04x`） |
| 留出台湾繁体（`1,889`）-> `zh-tw` (`PR #28`) | `59.3%` | **77.8%** | **+18.5 pp**（错判简体 `0% -> 0.16%`） |
| 留出大陆简体（`4,505`）-> `zh` (`PR #28`) | `37.8%` | **82.4%** | **+44.6 pp**（错判繁体 `0.27% -> 0.47%`） |
| 留出香港书面语（`3,907`）-> `zh-tw` (`PR #28`) | `18.8%` | **34.8%** | **+16.0 pp**（`yue` 维持 `40.3%`） |
| 留出日语（`16,209`）-> 中文泄漏 (`PR #28`) | `1.13%` | **0.73%** | **-0.40 pp** |
| 新鲜 `ds4` 日语（`29,301`，`>20` 字）-> `ja` (A2b) | `0.0%` | **16.77%** | **+16.77 pp**（台湾泄漏 `0.01%`，大陆/粤语 `0.00%`） |
| 真实 Twitch 声明中文聊天（`33,852` 行）-> 静默 | `62.9%` | **46.3%** | **-16.6 pp**（`0.1%` 被 A2b 判为 `ja`） |
| TCT Tatoeba `confidentLanguage` / 繁误简 | `3,731` 正确 / `15` 错 | **3,770** 正确 / **4** 错 | **+39** 正确，繁误简 **-73%** |

*坦诚记录的代价：* 扩充繁体标记字使粤语被归为 `zh-tw` 的比例从 `25.1%` 升至 `36.6%`（`yue` 维持 `52.0%` 不变），这也正是紧接着设计粤语流计数器的直接原因。

### 5.3 Twitch 频道流先验与粤语流计数器 (`src/content/streamPrior.ts`)

由于 Twitch 仅声明单一中文直播代码（`zh`：采集到的全部 `109,916` 条 Twitch 中文消息均声明 `zh`，`zh-hk` 为零），且 `42%` 的纯汉字日语行在孤立状态下不可判别，`streamPrior.ts` 在内存中对确信判定做指数衰减累计（`half-life = 200`、`min = 30`、占比 `>= 60%`；绝不落盘或外发；`0.014 us/行`；TCT 中仅增 `+351 B` gzip，且一旦收到消息的 `channel` 变化即自动重置）：

- **Twitch 频道回放（`83` 个 `>= 200` 行的频道）：** 对 `4,773` 条未决纯汉字日语行的覆盖率为 **99.7%**，对 `42,805` 条中文行为 **95.6%**，语系准确率 **100.0%**。
- **`design` 集误隐行表现（`3,608` 行，`3,140` 条存储判定）：** 英语读者在中文房 `537 (35.5%) -> 8 (0.5%)`；中文读者在日语房 `39 (2.01%) -> 0 (0.0%)`；日语读者在中文房 `14 (0.93%) -> 6 (0.40%)`。
- **粤语流计数器：** 在全部 **31** 个含 `>= 50` 条纯汉字行的 Twitch 中文频道中，普通话/国语房间的 `yue` 占比始终 `<= 0.4%`，而书面粤语房间约为 `~55%`。在 `threshold = 0.25`（`min = 30`）下，留出模拟流（每来源 `100 x 300` 行）将繁体中文读者遇到的粤语误跳过由 **36.7% 压降至 0.1%**（香港书面语 `33.1% -> 0.1%`，50/50 混合流 `52.7% -> 4.5%`），台湾（维持 `69.7%`）与大陆（维持 `82.0%`）对照组 **0%** 误触发。

---

## 6. 翻译引擎、MQM 质量评测与服务商故障模式

![翻译引擎 MQM 质量评测与 Google 自动检测故障审计](../../figures/fig4_google_verdict_and_mqm.png)
*图 4：(a) 5 个引擎的单行盲测 MQM 加权错误罚分（严重 `25` / 主要 `5` / 轻微 `1`；kappa `0.73 至 0.81`）：Google 优于 Chrome 内置本地 Translator（`0.90 vs 1.38`）、MyMemory（`2.34`）与 Gemini Nano（`2.45 vs 2.82`）；而 Google 自动检测失误时罚分飙升至 `6.75`（强制传入正确 `sl` 后修复至 `0.87`）。(b) 受控 Google `sl=auto` 审计（`780` 短句 + `50` 纯汉字日语）：100% 的有标记繁体与 98.7% 的无标记繁体均返回 `en`。*

### 6.1 服务商级联、配额、超时与恢复

四个云端引擎与 Chromium 内置本地翻译器按用户自定义顺序串联。单条调用超时 **8 秒**，合并批次超时 **12 秒**，页面侧等待上限 **20 秒**。遇到报错或 `429` 限流时，指数退避（`min(10_000, 1500 * 2**(cf - 1))`，单服务商下限 `6 次/分钟`，4 服务商合计 `24 次/分钟`）会立刻把消息交由下一引擎，并在 **60 秒**后重新尝试主序：

| 翻译服务 | 密钥 / 配置 | 配额与费用 | 实测表现与定位 |
|---|---|---|---|
| **Google Translate** | 无需配置（默认） | 免费，无需账号 | 默认主引擎（自 `v1.2.0` 起 `cloud-first`）。MQM 罚分最低（同条件 `0.90` / 全集 `1.30`）；批接口与单条接口在 `354/354` 配对请求中结果完全一致。 |
| **DeepL** | 你自己的 API 密钥（仅存 `storage.local`） | 取决于你的 DeepL 套餐 | 欧洲语言对的高质量升级选项；开启**只对欧洲语言使用 DeepL**（`deeplSmartRouting`）后仅把配额用在优势语对上。绝不同步也不导出。 |
| **MyMemory** | 可选本地联系电子邮件 | 匿名 `5,000` 词/天 -> 填邮箱升至 **`50,000` 词/天** | 免费兜底引擎（MQM 罚分 `2.34`，严重错误率 `29.3%`；波兰语最差 `3.75`）。同语言拒译缺陷（`137/399` 法语行）已于 `v1.3.0` 修复。 |
| **Lingva** | 自建 `https://` 实例 URL（默认关闭） | 取决于自建宿主 | 公共实例 `lingva.ml` 与 `lingva.lunar.icu` 因 HTTP 500 及未明示转发流量，已于 `v1.1.2` 和 `v1.4.0` 移除。 |
| **Chrome 内置 Translator** | Chrome / Edge `138+`（按语对一键下载模型） | 零网络请求，零配额消耗 | 速度最快（实测 `22 ms` p50，`n=8`，对比云端 `1,618 ms`）且完全离线，但在全部 6 个被测源语言上质量落后于 Google（`1.38 vs 0.90`）。在 `cloud-first` 下充当自动兜底，或按用户选择作为**优先本地，必要时用云端** / **仅本地（不向网络发送任何内容）**主引擎。Firefox 不支持。 |

### 6.2 盲测 MQM 质量评测 (`kick-translator-research`，Kappa 0.73 至 0.81)

两位独立盲测评委在 6 种源语言（`en, ja, th, fi, tr, pl`）x 4 种目标语言（`en, fr, es, pt-br`）上按简化 MQM 权重（严重 `25`、主要 `5`、轻微 `1`）打分：

| 引擎 / 实验 | 评分译文数 | 单行均值罚分 | 严重错误占比 | 决定性发现 |
|---|---:|---:|---:|---|
| **Google（与 Chrome 同集对照）** | `454` | **0.90** | **12.4%** | 在每一个源语言上均击败 Chrome Translator（日语差距最大：`0.68 vs 1.78`）。 |
| **Chrome Translator（本地引擎）** | `454` | **1.38** | **19.8%** | 同评委在 `100` 条难句上：`1.87 vs 1.02` (Google)。直接推动默认策略翻转为 `cloud-first`。 |
| **Google（完整 6x4 基线）** | `686` | **1.30** | **15.2%** | 芬兰语最难（`2.03 至 2.73`）。在 Google 自动识别出错的 `34/686` 条译文中，罚分暴涨至 **6.75**（正确时为 `1.02`）。 |
| **MyMemory（含 +91 条波兰语）** | `685` | **2.34** | **29.3%** | 封顶前 `594` 条得 `2.12`（严重错 `27.2%`）；新增 `91` 条波兰语高达 `3.75`（严重错 `43.4%`）。 |
| **Google（154 条难句对比 Gemini Nano）** | `154` | **2.45** | **23.1%** | 最难 22% 聊天消息的基线得分。 |
| **Gemini Nano（Prompt API，已否决）** | `154` | **2.82** | **31.2%** | `43` 条更好 vs `71` 条更差；延迟 `452 ms` p50 / `1,229 ms` p95；虽在俚语略占优（`3.5 vs 8`），却换来大量错译（`74.5 vs 46`）与语域错误（`19 vs 2`）。**未上线。** |
| **无提示 Google 行强制传入 `sl`** | `268`（`31` 条变化） | **10.74 -> 0.87** | - | 提供真实源语言后，`24` 条变好、`6` 条持平、`1` 条变差。 |
| **R1b 原样返回重试（`>=2` 词）** | `577`（触发 `23`，变化 `13`） | **8.38 -> 2.85** | - | `10` 条变好、`2` 条略差（`1.0` 与 `0.5` 分）、`1` 条持平；配合 `v1.3.0` 重试守卫在 `2,900` 行上将无谓翻译从 `598` 压减至 `310`。 |

---

## 7. 直播聊天语言学：短句、音译、笑声、乱敲键盘与表情噪声

![直播聊天语言学现实与对抗性过滤器修复效果](../../figures/fig8_chat_linguistics_and_filters.png)
*图 8：(a) 真实直播聊天实测的结构性特征（`804` 消息会话、`15,155` 行噪声审计、`2,000` 行多语言基准、`10,315` 中文行）。(b) 六项对抗性过滤器与检测器探针在修复前后的误判、泄漏与误报骤降。*

### 7.1 书面笑声与 18 分钟 ReDoS 事件

直播聊天横跨 **9 种书写系统、45 种经考证的书面笑声形式**（`jajaja`、`kkkk`、`ｗｗｗ`、`ㅋㅋㅋ`、`5555`、`ххаха`、`哈哈`、`هههه`），其中 **22** 种可稳定指向特定语言。引入笑声词典后，混合消息（`"jajaja que bueno eso"`）的可用源语言检出率从 **1/10 跃升至 10/10**（此前 `3/10` 有结果，且其中 `2` 条错误：`es -> pt`、`pt -> fr`）。通过 Tree-Shake 剥离出处说明表（`LAUGHTER_NOTES`）省下 **2,147 字节**（`235,134 -> 232,987 B`），并由 `poids-notes` 门禁持续约束。

- **主机名陷阱：** 半角 `www` 曾导致 **4 条真实 URL 中的 3 条**被误标为日语；现降级为纯噪声，仅全角 `ｗｗｗ` 保留 `ja` 标记。
- **真实聊天行暴露的 ReDoS 缺陷（`16,060` 行扫描）：** `k{2,}(?:[a-jl-z]?k{2,})*` 在一条包含 73 个 `K` 及末尾不可见标签字符的消息上令浏览器标签页卡死 **18 分钟**（42 字母 `3,047 ms`，73 字母 `> 12 s`，每字慢 `~1.6x`）。重写后的无回溯正则在 6 字母表、长度 9 以内的全部 **12,093,235** 个字符串上证得完全等价，且 `1,548` 条恶意模糊字符串均在 `< 100 ms` 内跑完。

### 7.2 音译文本：Arabizi、Shlyokavitsa 与拉丁化文字

| 音译体系 | 设计与体积成本 | 实测结果 | 对抗陷阱与解决方案 |
|---|---|---|---|
| **拉丁化俄/希/日语** | `32` 个排他标记（`>= 5` 字母，`617 B`） | **0/5 -> 5/5** 句命中（`0/20` 陷阱误触发） | 经核验 `595` 俄 + `41` 乌 + `17` 保真实行中 `0` 句拉丁化斯拉夫语，放弃预转换方案。 |
| **Arabizi（拉丁字母阿拉伯语）** | 窄数字集合 `[3579]`（`227 B`） | **12/12** Arabizi 命中，**0/29** 电竞词陷阱（`c9, g2, d4, k9, s1mple`） | 游戏英语探针（`ak47, cloud9, ps5, gta5, mp5, top5, bf3, rx7, l33t`）误触 **10/16** -> 禁止词尾数字将误报降至 **1/16**（仅剩 `l33t`）且对照组召回保持 `10/10`。把 Arabizi 预转为阿拉伯文在 30 条摩洛哥语样本上导致 MQM 错译从 **1 飙升至 23**，已**否决**。 |
| **Shlyokavitsa（拉丁化保加利亚语）** | 双弱标记合取（`>= 5` 字母下限） | 留出集 **3/4**（开发集 `0/187` 误报；单形态法留出集仅 `0/4`） | 邻语探针（`sk, pl, sr/hr, cs, en` 含 `dobre, sme, sam, sega`）误触 **14/14**；记为明确权衡（改为 3 标记合取可将误报降至 `14 -> 2`，但召回会从 `9/10` 跌至 `4/10`）。 |

### 7.3 乱敲键盘、表情保护、全大写与高频短语

- **乱敲键盘过滤演进：** 无元音规则因误删捷克语音节响音词（`krk, prst, smrt, vlk`）被否决；纯 QWERTY 同行比例（`0.7`）误伤 **3,438 个界面词中的 77 个**（`Traduire, Pourquoi, porque, primeiro`）以及 **27,297 个 Tatoeba 词中的 62 个**。组合“低元音比 + 重复组或相邻键位游走”保留了 **17/17** 已知乱敲且 **0/68** 真实词误伤。
- **表情剥离器修复 (`emoteParser.ts`)：** 审计 `12,061` 个词元捕获了两条破坏性正则（`>= 13` 字符小写删掉 `communications, completamente`；`-ez` 删掉 `13` 个法语动词并反转土耳其语否定词 `içmez -> iç`）。删除后被破坏词由 **30 降至 13**，驼峰品牌名（`iPhone, PlayStation`）则由白名单保护。在 Twitch 上，来自 7TV、BTTV 与 FFZ 的实时表情集合直接与该解析器协同工作。
- **占位符存活率（`100` 开发集行）：** Google 保留 `[n]` **99/100**、`{n}` **98/100**、`⟦n⟧` **98/100**、`__n__` **97/100**、`#n` **95/100**、私用区字符 **67/100**。MyMemory 保留 `[n]` **93/100**，但在 **34/100** 行拆散 `⟦n⟧` 括号（原始 `61/100`），通过括号重组修复并在 `95` 条真实输出上验证通过。
- **短表达、缩写与全大写：** `90` 条零延迟覆写表以 `0 ms` 修复了 **26/90** 条非拉丁音译失败（`bonjour -> ja`）。英语缩写展开（`ngl`、`idc`）将原始泄漏从 **952/1,386 降至 0**。`44` 个非英语缩写候选中仅有 `2` 个（葡语 `slk`、`pqp`，MQM `10.50 -> 0.72`）通过验证。`v1.3.0` 的全大写转小写（`>= 2` 词）在 6 种语言共 `170` 行上获 **104 变好 vs 32 变差**。

![多维度实证计分卡：分语种检测表现与上线架构核心收益](../../figures/fig10_per_language_gain_matrix.png)
*图 10：(a) 真实聊天高频 16 语种（`dev` 集 `711` 行，`accrom-b16` 自适应）与 Tatoeba（`5,040` 句）的精确分语种计分卡：蓝色表示更高准确率 / 更大收益 / 更低静默，红色表示残留难点（印地语 `61.9%` 的开发集静默几乎全部源于拉丁化 Hinglish）。(b) Twitch Chat Translator 六项最大上线工程突破的综合影响矩阵。*

---

## 8. 运行时性能、堆内存稳定性与 Twitch 多页面形态 DOM 工程

![运行时性能包络：延迟拆解、堆内存稳定性与占位符存活率](../../figures/fig5_latency_heap_and_coalescer.png)
*图 5：(a) 对数刻度下的端到端与子系统延迟拆解：LID 推理（`0.013 ms`）与单行 DOM 开销（`0.2 ms`）均比 60 Hz 的 `16.7 ms` 帧预算低出数个数量级，而 `40 ms` 合并窗口占据了 `44 ms` 离线端到端延迟的绝大部分。(b) 强制 GC 后 `1,200` 条消息的堆斜率（`probe-long-session.mjs`）：扩展的斜率衰减 11 倍（`0.582 -> 0.051 KB/消息`，衰减比 `0.09`），稳定在 `2,464-2,484 KB` 平台，而泄漏对照组持续攀升至 `3,522 KB`。(c) Google 与 MyMemory 上的表情/词元占位符存活率对比。*

### 8.1 核心运行时包络（32 个可执行探针）

| 指标 | 工具 / 规程 | 精确测量值 | 预算 / 红线 |
|---|---|---|---|
| **LID 推理 (`st3all-lin`)** | `model.ts`（`1,007` dev 行 x 5，Node 22） | **0.013 ms p50**、**0.044 ms p95**、**0.088 ms p99** | `< 0.3 ms` p95 |
| **单行 DOM 开销** | `row-cost.mjs`（`600` 行，DOM 上限 `60`，强制布局） | **0.2 ms p50**、**0.3 ms p95**、**0.4 ms max**（四个四分位完全平稳） | `16.7 ms`（60 Hz；**55 倍**裕量，`~5,000` 行/秒） |
| **热态离线端到端延迟** | `metrics-offline.mjs`（`n = 26`，本地模拟引擎） | **44 ms p50**、**45 ms p95**、**82 ms max**（其中 `41 ms` 为合并等待，纯代码约 `~3-4 ms`） | - |
| **`40 ms` 批量合并窗口** | 3 连发突发消融实验（`24` 次翻译） | 去掉 `40 ms` 可为稀疏聊天省 `44 ms`，但请求数暴增 **6 -> 15 (2.5 倍)** | 保留（`40 ms`） |
| **高速聊天 `"..."` 延迟 (`25` 消息/秒)** | 并排实测（`20` 与 `25` 消息/秒，`v1.1.1`） | 占位符 **780 -> 145/分 (-81.4%)**、扩展任务 **-30%**、布局 **-60%** | `master` 进一步调优至 `1 s` |
| **冷启动首次渲染** | `cold-start.mjs`（全新配置档，`5` 轮） | **278 ms p50**（`269-300 ms`）对比热态对照 **47 ms**（一次性启动开销 `+231 ms`） | `< 1,000 ms` |
| **MV3 Service Worker 回收** | `worker-eviction.mjs`（CDP `Target.closeTarget`，`5` 轮） | 回收后 **81 ms** 对比热态 **46 ms**（唤醒 **+35 ms**），**0/5** 消息丢失 | `< 250 ms`，`0` 丢失 |
| **启动竞态 (`document_idle`)** | `probe-startup-race.mjs`（`19` 消息，其中 `8` 条早于 `41 ms` 节点） | **0/19** 消息丢失 | `0` 丢失 |
| **长会话 GC 堆内存** | `probe-long-session.mjs`（`1,200` 消息，CDP `getHeapUsage`） | 斜率 **0.582 -> 0.051 KB/消息**（衰减 `0.09`），第 `750` 条起稳定在 `2,464-2,484 KB`（泄漏组 `3,522 KB`，斜率比 `0.63`） | 有界平稳平台 |
| **输入预览限流器** | `compose-calls.mjs`（`320 ms` 防抖，`30 次/分钟` 上限） | `< 10` wpm 受上限约束（6 wpm 时 `23`/分）；`10-40` wpm 恒定 `30`/分；`> 40` wpm 防抖收敛至 `6-11`/分 | `<= 30` 次/分钟 |

### 8.2 Twitch 多页面形态 DOM、表情 API 容灾与 6 平台能力矩阵

![Twitch 实测削减收益与 6 扩展姐妹家族矩阵](../../figures/fig6_twitch_surfaces_and_resilience.png)
*图 6：(a) Twitch Chat Translator（`v1.0.0` 至 `v1.4.1`）上线的六大实测削减指标：`popup.js` `-84.0%`、等待指示器闪烁 `-81.4%`、高速聊天布局重算 `-60.0%`、无谓频道语言重试 `-48.2%`、`content.js` `-40.4%`，以及 `46,935` 条标注 Twitch 消息上的确信误判 `-16.5%`（`375 -> 313`）。(b) 共享 `sister.txt` 核心的全部 6 款公开 `kilworks` 聊天翻译扩展能力矩阵。*

Twitch 的聊天环境需要五项 Kick 上不存在的平台专属机制：

1. **7 种页面形态与 3 套 DOM 契约 (`manifest.config.ts`, `src/content/selectors.ts`)：** `content_scripts` 匹配 `www.twitch.tv/*`、`m.twitch.tv/*` 与 `dashboard.twitch.tv/*` 并开启 `all_frames: true`，确保嵌入式播放器聊天（实测 `8/8` 嵌入场景均运行于 `www.twitch.tv` iframe 内）与顶层页面完全一致地挂载。选择器同时覆盖 (i) Twitch 原生 + BTTV/FFZ 列表、(ii) 7TV 替换式虚拟渲染器（含 `v1.0.2` 的 7TV 重绘救援），以及 (iii) VOD/剪辑回放列表（修复了 `v1.0.0` 在剪辑循环播放时跳过 `45` 行中 `42` 行的缺陷）。
2. **第三方表情护盾与 `429`/`5xx` 容灾 (`src/content/twitchApi.ts`, `v1.4.1`)：** Twitch 频道混用 **7TV**（`45` 个全局）、**BetterTTV**（`65` 个全局）与 **FrankerFaceZ**（`23` 个全局）的全局及频道表情集。TCT 通过 `gql.twitch.tv` 解析频道数字房间 ID（绝不发送用户 Twitch 登录 Cookie）并加载三套表情。一旦上游表情服务返回 `429` 或 `5xx`，`v1.4.1` 保持上次已知表情名有效，不再把“空集合”缓存数分钟，改为 **1 分钟**后重试并在 **20 秒**后中止无响应请求。
3. **Slate 编辑器与 7TV/BTTV Tab 共存 (`src/content/compose.ts`)：** Twitch 采用 Slate 富文本编辑器，表情以结构化节点存在。TCT 保留相邻表情间的空格（`v1.4.1`），妥善处理标为 `"Other"` 或手语的频道以免生成无效目标码，并在填入译文前先检测 7TV 或 BTTV 自动补全是否消费了 `Tab`（`Ctrl/Cmd+Enter` 与点击预览始终直接插入）。
4. **房管联动清理与快捷键卫生：** 当房管删除消息、禁言或封禁发言者时，Twitch 会就地替换消息文本，TCT 同步移除挂载的译文节点。开关快捷键设为 `Alt+Shift+T`（绝不使用触发 Twitch 剧场模式的 `Alt+T`）。
5. **自动化 DOM 漂移监控 (`scripts/dom-drift.ts`)：** 结合 `test/e2e/twitch-dom.mjs`、`twitch-compose.mjs` 与 `twitch-live.mjs`，对照捕获样本持续校验 Twitch 选择器契约。

---

## 9. 打包体积工程、版本演进 (v1.0.0 至 v1.4.1) 与 6 平台姐妹扩展家族

![打包体积演进曲线与姐妹仓库对等增长（TCT v1.0.0 至 v1.4.1）](../../figures/fig7_bundle_and_engineering_evolution.png)
*图 7：(a) 两轮结构性瘦身将 `popup.js` 从 `1,010.7 KB` 降至 `162.9 KB`（`-84.0%`，`v1.1.2` 单语言按需加载），并将 `content.js` 从 `269.9 KB` 降至 `161.0 KB`（`-40.4%`，`v1.4.0` 将 `st3all-lin` 移入 SW）。(b) 单元测试文件从 `v1.0.0` 的 `90` 个增至 `v1.4.1` 的 `143` 个（`2,550+` 项通过测试）。(c) `sister.txt` 收敛锁定了 KCT 与 TCT 间 `325` 条逐字节一致路径，每个 PR 由 `.github/workflows/sister.yml` 自动校验。*

### 9.1 6 款公开 `kilworks` 聊天翻译扩展家族 (`sister.txt`)

[sister.txt](../../sister.txt) 中列出的 **325 个逐字节完全相同的文件**（`pipeline.ts`、`filters.ts`、`langDetect.ts`、`streamPrior.ts`、`public/lid/st3all-lin.bin`、全部 43 语种的 `src/content/i18n/*` 与 `src/shared/i18n/*`、翻译服务客户端、选项界面）经由 `node scripts/sister.mjs copy <dir>` 在扩展家族间同步，并在每个 PR 上由 `.github/workflows/sister.yml` 自动核验：

| 公开仓库 (`kilworks/...`) | 平台 | 版本 | 商店状态 | 平台专属架构特点 |
|---|---|---|---|---|
| **[twitch-chat-translator](https://github.com/kilworks/twitch-chat-translator)** *（本仓库）* | Twitch (`www`/`m`/`dashboard.twitch.tv`) | **1.4.1** | [CWS](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib) & [AMO](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/) | 7 种页面形态（`all_frames: true`）；`gql.twitch.tv` + `7tv.io`/`BTTV`/`FFZ` API（带 429 缓存容灾）；房管删消息同步清除；Tab 让位于 7TV/BTTV；`Alt+Shift+T`；Firefox `>= 121`；自愿 GA4。 |
| **[kick-chat-translator](https://github.com/kilworks/kick-chat-translator)** | Kick (`kick.com`) | **3.9.2** | [CWS](https://chromewebstore.google.com/detail/kick-chat-translator/nkkjmbkmacbdkboijmnhjnblcaiclhni) & [AMO](https://addons.mozilla.org/firefox/addon/kick-chat-translator/) | 直播与 VOD 回放；TanStack Virtual `keepAtBottom` + `2 s` 保护；7TV 表情；`Alt+T` / `Alt+W`；`all_frames: false`；Firefox `>= 121`；自愿 GA4。 |
| **[douyin-chat-translator](https://github.com/kilworks/douyin-chat-translator)** | 抖音 (`live.douyin.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/douyin-chat-translator-by/djahhidpfdeeppcjcpmmbkjhfdkhjmia) / AMO 审核中 | 虚拟列表（`~20` 行）；避开哈希类名；跳过礼物/关注通知；固定中文房间语言；`followBottom.ts`；无遥测；Firefox `>= 128`。 |
| **[bilibili-chat-translator](https://github.com/kilworks/bilibili-chat-translator)** | Bilibili (`live.bilibili.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/bilibili-chat-translator/eafomclgcpopmplgmhkhfbdljffolmnf) / AMO 审核中 | 普通 `#chat-items` 列表（`300` 行上限）；跳过 `.gift-item`/`.chat-emoticon`；固定中文房间语言；`followBottom.ts`；无遥测；Firefox `>= 128`。 |
| **[soop-chat-translator](https://github.com/kilworks/soop-chat-translator)** | SOOP (`play.sooplive.com`) | **1.0.0** | [CWS](https://chromewebstore.google.com/detail/soop-chat-translator-by-k/gadeogiimembkjpkgdbnnokgcabfcohc) / AMO 审核中 | `#chat_area`（`200` 行上限）；默认韩语房间语言；`followBottom.ts` 消除 `>60 px` 底部截断；忽略 SOOP 原生翻译器；无遥测；Firefox `>= 128`。 |
| **[youtube-chat-translator](https://github.com/kilworks/youtube-chat-translator)** | YouTube (`youtube.com/live_chat*`) | **1.0.0** | 手动压缩包发布 | Polymer 浅层 DOM（`yt-live-chat-text-message-renderer` 与 Super Chat）；`#chatframe` + 独立弹窗（`all_frames: true`）；`followBottom.ts`；无遥测；Firefox `>= 128`。 |

### 9.2 版本演进年表（`v1.0.0` 至 `v1.4.1`：274 次提交，11 个发布版本）

| 版本（日期） | 核心架构变更与精确量化收益 |
|---|---|
| **1.4.1** (`2026-12-17`) | 将 MyMemory 联系邮箱从 `storage.sync` 迁至本机独占的 `storage.local`；不再向 Twitch 页面传递 Lingva URL；导出设置剔除 GA4 选项；7TV/BTTV/FFZ 遇 `429`/`5xx` 保留缓存表情（`1 分钟`重试、`20 s` 超时）；输入框多处修复（相邻表情间距、`"Other"`/手语频道兜底、切频道重置、游离浮层）；午夜空闲 GA4 上报刷新。 |
| **1.4.0** (`2026-12-12`) | 在 SW 中上线 **`st3all-lin`**（`3.01 MB` int8，FNV-1a）取代 `franc-min`：`test2` 代价 **Brave -58% / Chrome -49% / Firefox -43%**，`content.js` **269,928 -> 160,989 B (-40.4%)**；大小写折叠 LID 缓存；MyMemory 联系邮箱（`5,000 -> 50,000` 词/天）；移除失效的 `lingva.lunar.icu` 与无用的 `deeplBudgetPct`。 |
| **1.3.0** (`2026-12-03`) | `sister.txt` 引擎对等同步（`320` 文件）；在 `46,935` 条标注 Twitch 行上确信误判下降 **375 -> 313 (-16.5%)**；全大写转小写（**104 vs 32**）；单频道请求预算；频道语言重试（**598 -> 310**）；修复 MyMemory 同语拒译（`137/399`）；机器人指令过滤；升级至 **Node 26、Tailwind 4、Preact 11、TypeScript 7**（`12/14` 截图逐像素一致；Chrome `>= 111`、Firefox `121`）。 |
| **1.2.0** (`2026-11-26`) | 按需启动模式；完整汉字脚本重构（TCT `design` 英语误删 **318 -> 0**、`506/592/151` OpenCC 字表、流先验 `+351 B` gzip、粤语计数器）；默认 `cloud-first`；Chromium `TRUSTED_CONTEXTS` 存储隔离；表情 API 仅传数字房间 ID；关于页新增研究板块。 |
| **1.1.2** (`2026-11-23`) | 安全与瘦身专项：弹窗单语言按需加载（`popup.js` **1,010,695 -> 162,850 B，-84.0%**）、本机独占 DeepL 密钥、`10` 类 SW 白名单 + `6` 项可写设置、整词屏蔽关键词、过期 Tab 防护、签名溯源与 `npm audit` `0` 漏洞（`zod 4.6.7`）。 |
| **1.1.1** (`2026-11-22`) | `250 ms` `"..."` 延迟：`25` 消息/秒下占位符 **780 -> 145/分 (-81.4%)**、任务 **-30%**、布局 **-60%**；`8 s / 12 s / 20 s` 超时控制。 |
| **1.1.0** (`2026-11-21`) | 选项页重新设计（开关、色块、勾选芯片）；英文弹窗高 `552 px`（全部 43 种界面语言零滚动条）；弹窗/房管/VOD 统一显示“此处不翻译”；白名单筛选徽章；原生语言名称（`Deutsch`、`日本語`）。 |
| **1.0.2 至 1.0.4** (`2026-11-02..08`) | 修复剪辑回放缓存跳过（**42/45** 条被跳过的剪辑行恢复显示）；7TV 重绘救援；Twitch Anti-Ban 代理状态栏救援；独立 GA4 媒体资源；修复 Discord 邀请链接与 CWS ID。 |
| **1.0.0** (`2026-10-22`) | 基于 KCT `3.3.0` 的首个 Twitch 移植版：覆盖 7 种页面形态的原生+BTTV/FFZ、7TV 与 VOD/剪辑 DOM 契约；兼容 7TV/BTTV Tab 优先级的 Slate 输入器；Twitch GQL 直播语言与 7TV/BTTV/FFZ 表情护盾；房管删帖同步清理；`Alt+Shift+T`；Twitch 机器人名单。 |

完整提交级变更记录见 [CHANGELOG.md](../../CHANGELOG.md) 与 [Releases](https://github.com/kilworks/twitch-chat-translator/releases)。

---

## 10. 隐私、安全攻击面、密钥隔离与供应链溯源

无需账号、无自有后端服务器、默认零统计。完整规范见 [PRIVACY.md](../../PRIVACY.md) 与 [SECURITY.md](../../SECURITY.md)。

### 10.1 精确外发网络边界

| 目标主机 | 触发时机 | 发送的数据 | 绝不发送的数据 |
|---|---|---|---|
| `translate.googleapis.com` | 云端翻译（默认） | 脱敏后的消息文本与输入草稿（已剥离表情、URL、`@提及`）+ 可选 `sl`/`tl` | 用户名、频道名、Twitch Cookie、API 密钥 |
| `api-free.deepl.com` / `api.deepl.com` | 仅当用户填写了 DeepL 密钥 | 脱敏文本 + 用户的 DeepL API 密钥 | 其他服务商密钥、历史记录 |
| `api.mymemory.translated.net` | 主引擎失败或超时（`8 s`）时兜底 | 脱敏文本 + 可选本地联系邮箱（`storage.local`） | 用户名、频道名、DeepL 密钥 |
| 用户自建 `https://` Lingva 主机 | 仅当用户显式配置（默认关闭） | 脱敏文本 | 密钥、邮箱、频道名 |
| `gql.twitch.tv` | 进入 Twitch 频道或 VOD 时（所有引擎模式） | 频道登录名或 VOD ID + 公共页面 Client-Id（用于读取直播语言、数字房间 ID 和当前游戏） | 用户 Twitch 登录态、消息、草稿 |
| `7tv.io`、`api.betterttv.net`、`api.frankerfacez.com` | 进入频道时（所有引擎模式，仅缓存于内存） | 频道的数字 Twitch 房间 ID（用于保护表情名称） | 用户身份、消息、草稿 |
| `www.google-analytics.com` | **仅限主动开启**（默认关闭；Firefox `< 140` 永不发送） | 每日一次、2 条聚合计数事件（版本、浏览器、界面/目标语言、7TV/BTTV/FFZ 与本地翻译存在状态、引擎/缓存/错误/跳过计数、中位/p95 延迟、随机安装 ID） | 消息正文、草稿、用户名、频道名、密钥 |
| `api.github.com` | **仅限手动 zip 安装包**（商店版绝不调用；最多每 `6 h` 一次） | 只读查询最新 Release 标签（无需主机权限） | 任何用户标识 |

*在**仅本地（收到的聊天）**模式下（Chrome/Edge `138+`），收到的聊天消息不会发往上述任何翻译服务商，但有三种例外：输入预览中的草稿、用按钮重新翻译的消息，以及设备未翻译就返回的少量消息，仍会发送到云端引擎；扩展也仍会查询 `gql.twitch.tv` 及三个表情服务以获取频道语言、当前游戏与表情名称。*

### 10.2 密钥隔离、DOM 安全与供应链

- **存储分域：** 常规偏好存于 `storage.sync`；**DeepL API 密钥**与 **MyMemory 联系邮箱**严格存于本机独占的 `storage.local`（`v1.4.1` 自动从 sync 迁出），绝不跨设备同步。每日统计与最近 `200` 个观看频道的直播语言同样仅留本地。
- **导出/导入脱敏：** 导出设置会剔除 DeepL 密钥、MyMemory 邮箱、自定义 Lingva 地址与 GA4 授权；导入设置绝不会覆盖上述任何字段。频道名单、已暂停的频道和各频道的语言会保存在文件中，选项页也有说明。
- **内容脚本防火墙：** 在 Chrome/Brave/Edge 上，`chrome.storage` 访问级别锁定为 `TRUSTED_CONTEXTS`，阻止 `twitch.tv` 页面脚本访问扩展存储。Twitch 标签页仅通过包含 **10 种消息类型**与 **6 个可写设置项**的白名单与 Service Worker 通信，且永远不会收到 DeepL 密钥、MyMemory 邮箱或自定义 Lingva URL。
- **零 `web_accessible_resources`：** `scripts/bundle-content.ts` 打包出单个自包含内容脚本，将样式表中全部 22 处 `url()` 图标内联为 `data:` SVG（`0` 处 `getURL` 引用、`0` 处动态导入）。
- **XSS 与双向文本隔离：** `probe-render-sinks.mjs` 验证全项目存在 **0** 处不可信 `innerHTML` 写入点（所有聊天与服务商返回字符串均挂载为文本节点；唯一 `innerHTML` 仅写入静态内置 SVG 图标）。翻译结果行与输入预览均附带 `dir="auto"`（`unicode-bidi: isolate`）。
- **确定性构建与溯源：** `scripts/pack.ts` 固定 ZIP 时间戳（`1980-01-01`）与排序，确保同一 git 标签在不同机器上产出**逐字节一致的 Chromium 与 Firefox 归档包**。发行包附带 GitHub 构建溯源证明（`gh attestation verify <zip> -R kilworks/twitch-chat-translator`）。应用商店上传全部手动执行（本仓库不存任何商店凭据）。运行时依赖锁定为 `3` 个包（`idb-keyval`、`preact`、`zod`），`npm audit --omit=dev` 为 **0** 漏洞，`allowScripts` 仅限 `esbuild@0.28.2`，并启用 Dependabot 与 OpenSSF Scorecard。

---

## 11. 验证工程：2,550+ 项单元测试、44 项离线浏览器门禁与线上使用统计

### 11.1 44 项离线浏览器门禁 (`test/e2e/run-gates.mjs`)

单纯单元测试曾漏过真实浏览器故障（截断的回退级联通过了 `620` 项单元测试；失效的 SPA 导航重扫与未渲染的缓存命中各自通过了 `621` 项单元测试）。如今每个 PR 并行运行 **3 个 GitHub Actions 任务**（`typecheck + lint + test`、`build (chrome + firefox)` 与 `browser gates (Playwright, headless)`）：

- **核心功能门禁 (18)：** `extension-load`、`manual-start`、`translate-offline`、`translate-repli`（回退级联）、`translate-recyclage`（虚拟行复用）、`translate-navigation`（SPA 重挂载）、`nav-monde`（单频道暂停隔离）、`mise-a-jour` 与 `mise-a-jour-firefox`（免刷新热升级）、`translate-survol`（悬停前零请求）、`translate-reglages`（状态栏实时生效）、`translate-seventv`、`translate-cache`、`emoji-flood`、`translate-maj`、`translate-compose`、`translate-esquive`（输入弹窗避让）、`translate-override`（90 条覆写表）。
- **UI、布局、RTL 与无障碍门禁 (17)：** `snapshot`、`names`、`chip-live`、`chat-live`、`flag-surfaces`、`measure-popup`（校验**全部 43 种界面语言 x 6 种状态**下高度 `<= 600 px` 且零滚动条；英文版 `552 px`）、`emote-survival`、`bar-live`、`compose-live`、`rtl-live`、`rtl-surfaces`、`reduced-motion`、`long-content`、`da-surfaces`、`boundaries`、`bar-panel-live`、`bar-widths`（10 种宽度下满足 WCAG 2.5.8 `>= 24x24`）。
- **静态、资源与商店合规门禁 (9)：** `captures-readme`（重新生成并断言全部 4 张 README 截图）、`audit-strings`、`audit-da`、`audit-rtl`、`audit-surfaces-rtl`、`audit-selecteurs`、`audit-poids`（`2%` 包体回归护栏）、`poids-notes`（证明说明文案表已被 Tree-Shake）、`audit-fiche`（校验全部 42 种商店本地化字段长度上限）。
- **Twitch 专属测试套件：** `test/e2e/twitch-dom.mjs`、`test/e2e/twitch-compose.mjs`、`test/e2e/twitch-live.mjs`、`scripts/dom-drift.ts` 与 `scripts/dom-drift-selftest.mjs`。

### 11.2 线上生产使用统计（快照与每日自动更新图表）

![线上生产遥测快照（2026-12-19）：商店总用户、缓存吸收率与浏览器分布](../../figures/fig9_production_telemetry_and_ecosystem.png)
*图 9：2026-12-19 生产遥测快照（`origin/stats`）：两款扩展合计 588 名商店用户（TCT `208` 人周增 `+48`，KCT `380` 人周增 `+16`），周翻译自愿统计消息量 `300.0k` 条（其中 TCT 占 `47.6k`：Google `78%`、缓存 `19%`、其他 `3%`）。TCT 的浏览器分布为 Chrome `40%`、Firefox `37%`、Brave `13%`、Edge `10%`，印证 Firefox 占活跃用户的三分之一以上。*

每日自动刷新的 `stats.png` 图表、28 天商店用户增长曲线以及实时 GA4 28 天自愿统计界面语言占比，请参阅本页顶部的[全球覆盖、实时 Google Analytics 与社区](#全球覆盖实时-google-analytics-与社区)（或在 [Chat Translator Discord](https://discord.gg/xM2C33PkmR) 的 `#stats` 频道查看）。

---

## 12. 完整目录：被否决的假设、死胡同与见证测试捕获的缺陷

所有死胡同与被见证测试揪出的缺陷均记录在此，避免后续贡献者重蹈覆辙：

### 已证伪的技术死胡同（17 条被否决路线）

1. **15 轮神经网络网格搜索（`LID2` MLP，InstaBox 3 波）：** `st3all-lr003-d32-h128`（`2.40 MB`）在偶数开发集上略胜线性模型（自适应 `0.1513 vs 0.1562`），但**在留出集 `test2` 上落败**（普通模式差 `+0.0219`：`0.2871 vs 0.2652`；自适应 CI `[-0.0049, +0.0181]` 未能击败线性模型）。更宽的 MLP（`d64/h256`，最大 `4.57 MB`）在 1 至 2 轮 epoch 后即过拟合。
2. **更轻的 81 KB 统计 LID 替代方案（`franc-min` 挑战者）：** 尽管体积大减 `93,703 B`（`40%`）且总准确率占优（`18 vs 11`），基准从 `30` 扩到 `34` 行时，非英语被误判为英语而静默丢弃的案例从 `0 vs 1` 反转为 **5 vs 1**（`guten abend, tebrikler, velmi dobre -> en`）。
3. **官方 `fastText lid.176.ftz`：** 开发集准确率仅 `79.5%`（`565/711`）、代价 `0.390`（对比 `st3all-lin` `90.7%` / `0.211`），需要 WASM，且采用不兼容的 CC BY-SA 3.0 许可证。
4. **单频道因果式 LID 自适应（暂缓）：** 虽将 `test2` Brave 代价压低至 `0.261 -> 0.188`，但 `313,989` 行 / `2,050` 频道审计证实存在单调长频道漂移（超 `1,000` 确信行反驳率从 `0.09%` 爬升至 `7.17%`）。
5. **仅用 Kick 语料自训练 (`st-kick-b16`)：** 导致开发集普通代价从 `0.306` 恶化至 `0.331`，原因是 Kick 的 `'English (India)'` 标签把 Hinglish 混进了 `en`（`112/381` 行）。仅用 Twitch（`st-twitch-b16`）则干净地改进至 `0.2752`。
6. **基于 Saerens EM 的全局聊天先验 (E5)：** 在稀有类别上不稳定（仅凭 `598` 条训练句就把泰米尔语估为 `9%`）且泄漏开发集频道分布。
7. **在聊天难句上使用 Gemini Nano (Prompt API)：** 罚分 **2.82 vs Google 2.45**（严重错 `31.2% vs 23.1%`，`43` 胜 `71` 负，延迟 `1,229 ms` p95）。
8. **汉字虚词判别步骤（Case 001 Change 2）：** 破坏了台湾与大陆变体隔离，导致台湾繁体行误判为简体的比例从 `1.4% -> 22.7%`（字幕）和 `0.2% -> 11.7%`（论坛）。已于 2026-11-26 回滚。
9. **窄范围删去 5 个汉字（`開, 萬, 声, 湾, 嬲`）：** 虽将匹配到的 `987` 条日语泄漏从 `94.1%` 压至 `1.5%`，但付出不可接受的中文召回损失（台湾 `-1.1` 至 `-2.8 pp`，大陆 `-0.4` 至 `-1.4 pp`，超出 `<= 0.3 pp` 上限）。
10. **汉字 Pass A1、A2 与 Pass B：** A1（`149` 个二字组）既未达 `+3 pp` 召回门槛又超 `+725 B` 上限；A2（`175` 日文字）突破 `0.02 pp` 中->日泄漏红线（台湾 `0.07`、粤语 `0.03`）；Pass B（`9` 个最大 `11.4 KB` 的校准逻辑模型）在 `0.995` 置信度下仍有 `5.9%` 误差。
11. **OpenCC 台湾/大陆词汇表（`753` / `796` 词条）：** 在直播聊天中过于稀疏且噪声大（大陆 Common Voice 上台湾词命中 `3.6%` vs 大陆词 `3.7%`）。
12. **中文房间的反向汉字确信提示否决：** 仅捕获 `28/74 (37.8%)`，远低于 `>= 90%` 的要求（`41` 条当时尚无先验），未予上线。
13. **Arabizi 预转阿拉伯文：** 仅因评分网格效应把 MQM 从 `22.38` 降到 `18.97`，实际上却令 30 条摩洛哥语译文中的幻觉错译从 **1 飙升至 23**。
14. **将 `SHORT_TEXT_MAX` 从 `20` 提高到 `30`：** 使调用前误杀翻倍（`3 -> 6`），在 8 条语码转换行上让单半句错误 `sl=` 激增（`0 -> 4`），且 `franc` 否决仅挽救 `0/8`。
15. **移除 `40 ms` 批量合并窗口：** 虽为稀疏聊天省下 `44 ms`，却令 3 连发突发请求数暴涨 **2.5 倍**（`6 -> 15`）。
16. **从 `franc-min` 中裁剪未映射语种：** 释放 `0` 字节，并使错误数上升（`13 -> 17`；42 目标决定性失利 `43 -> 50`）。
17. **无元音规则与单维乱敲键盘规则：** 无元音规则误删捷克语词（`krk, prst, smrt, vlk`）；仅看相邻键位漏掉 `10/10` 乱序猛敲；`< 34%` 元音下限残留 `27` 处误报。

### 红色见证测试与探针捕获的缺陷（13 起事件）

1. **18 分钟灾难性回溯 ReDoS：** `k{2,}(?:[a-jl-z]?k{2,})*` 在真实 73 个 `K` 的聊天行上卡死（`16,060` 行扫描发现；修复并在 `12,093,235` 个字符串上验证）。
2. **剪辑回放缓存跳过缺陷 (`v1.0.2`)：** 剪辑循环播放时 `45` 行中有 `42` 行被跳过，直至修复为从缓存直接渲染。
3. **表情服务 `429`/`5xx` 缓存空集缺陷 (`v1.4.1`)：** 7TV、BTTV 或 FFZ 的瞬时限流曾被缓存为“无表情”长达数分钟；现已修复为保留上次已知名称、`1 分钟`后重试、`20 s` 超时放弃。
4. **`v1.4.0` 中 MyMemory 邮箱写入 sync (`v1.4.1`)：** 迁至本机独占的 `storage.local` 与 DeepL 密钥同级隔离并自动迁移；同时停止向 Twitch 页面下发自定义 Lingva URL。
5. **第 4 处 `storage.sync` DeepL 密钥泄漏 (`background/index.ts:39`)：** 自动提升 DeepL 时将完整设置对象写入 `storage.sync`，尽管其余 3 处有 `withoutKey()` 防护（`probe-key-storage.mjs` 捕获）。
6. **失效的 `MutationObserver` 单元测试替身掩盖虚拟行复用缺陷：** `8` 个复用行获得 `0` 译文，而 `620` 项单元测试保持全绿（`translate-recyclage` 门禁揭露）。
7. **回退链截断与未渲染缓存命中：** 两者均未触动 `620-621` 项单元测试，仅由离线浏览器门禁（`translate-repli`、`translate-cache`）截获。
8. **SPA 导航隔离世界缺口：** 禁用容器重扫后 `621` 项单元测试全绿，唯独 `translate-navigation` 失败。
9. **批量合并器从第 0 项继承 `sl=`：** 在日语 + 阿拉伯语混合批次上错误发送了 `sl=ja`。
10. **`poids-notes` 中打包器常量键折叠：** 静态键查找掩盖了 `1,754 B` 说明文案，改为动态键后见证测试才生效。
11. **无协议头 URL 泄漏 (`probe-link-guards.mjs`)：** `8` 种 URL 形态中有 `6` 种（`www.example.com/secret`、`bit.ly/...`）原样直达翻译服务商，直到落地无协议头域名剥离。
12. **`bar-widths.mjs` `0x0` 不可见控件绕过与 `emoteParser` `-ez` / `>= 13` 字符规则：** 隐藏按钮绕过了 WCAG `24x24` 检查；表情剥离器在 `10/10` 单元测试全绿的前提下删除了法语动词并反转了土耳其语否定句。
13. **静默失效的 `i18n-check.mjs` 与 `E2` 基准脚本缺陷：** `i18n-check` 对完整的 `155` 键文件误报缺 `150` 键；初版 E2 `-20%` LID 数据是在未加载模型的状态下跑出来的（现已加入缺模型即中止守卫）。

---

## 13. 常见问题与故障排查

**消息没有被翻译。**
打开**选项 -> 活动**并点击**“读取判定”**：列表会展示最近 50 条消息以及每条被翻译或跳过的精确原因。绝大多数跳过都是有意为之（同用户重复消息、机器人指令、消息过短、仅含表情/笑声，或已是阅读语言）。若**活动**记录完全为空，说明扩展未识别到当前聊天区：请提交 [issue](https://github.com/kilworks/twitch-chat-translator/issues)。

**聊天栏显示“此处不翻译”。**
你的频道白名单或黑名单排除了当前频道。弹窗提供快捷按钮可直达**筛选**页调整。

**聊天栏出现了一个小筛选标记。**
你的**源语言白名单**拦截了最近 `10` 行中的至少 `3` 行。弹窗可直接跳转到该列表。

**紫色状态栏消失了。**
刷新页面。如果反复出现，请提交 [issue](https://github.com/kilworks/twitch-chat-translator/issues)，说明所处页面形态（直播、弹窗、嵌入、房管视图、VOD）以及是否安装了 7TV、BTTV 或 FFZ。

**如何获得更高质量的欧洲语言译文？**
在**选项 -> 翻译服务**中添加你自己的 [DeepL API 密钥](https://www.deepl.com/pro-api)（套餐及额度见该页面）。密钥仅保存在设备 `storage.local` 中，且**只对欧洲语言使用 DeepL**（`deeplSmartRouting`）会将配额留给 DeepL 优于免费引擎的语对。

**支持 7TV、BTTV、FFZ、VOD 与剪辑吗？**
支持，无论安装其中任意组合还是全部不装均可运行。表情名称自动受保护，Tab 键会礼让 7TV/BTTV 表情补全，且 VOD 与剪辑的翻译体验与直播聊天完全一致。

**应该选用哪种显示样式？可以切换界面语言吗？**
**下方**（显示在消息下方的新一行）是重点测试的主布局（**行内**、**替换**与**悬停时**均可使用并持续调优）。扩展默认跟随浏览器语言，并可在**选项**页顶部随时切换至全部 43 种语言中的任意一种。

**Twitch 更新后扩展失效了。**
Twitch 偶尔会调整聊天 DOM。提交 [issue](https://github.com/kilworks/twitch-chat-translator/issues) 或在 [Chat Translator Discord](https://discord.gg/xM2C33PkmR) 中反馈，问题会立即实测并发布补丁。

**在哪里可以提问、关注每日统计，或协助解决未解技术问题？**
加入 [Chat Translator Discord](https://discord.gg/xM2C33PkmR) 获取使用支持、版本公告与每日 `#stats`，或前往 [`#open-problems`](https://discord.gg/jXSfz4sp9c) 查看项目工具链与 CI 遇到的精确阻塞问题。

**本扩展与 Twitch 官方有关联吗？**
没有。这是一个独立的源码可见项目（`MITNC-1.0`），与 Twitch 无任何关联。

---

## 14. 完整复现指南、仓库结构图、开放问题、相关研究与许可证

### 构建、测试与打包（`Node >= 24`，CI 运行 `Node 26`）

```bash
git clone https://github.com/kilworks/twitch-chat-translator.git
cd twitch-chat-translator
npm ci
npm run release:check    # 类型检查（TS 7 原生）、eslint（--max-warnings 0）、2,550+ 项 vitest 测试、构建
npm run build:firefox    # 构建 Firefox MV3 产物到 dist/
npm run package:all      # 在 release/ 中生成确定性 chromium 与 firefox 压缩包
npm run dev              # 本地热更新开发构建
```

对照 GitHub Actions 验证发行包构建溯源证明：

```bash
gh attestation verify release/twitch-chat-translator-*-chromium.zip -R kilworks/twitch-chat-translator
```

### 运行 44 项离线浏览器门禁、Twitch 测试套件与商店截图生成器

Playwright（`1.62.1`）刻意不写入 `package.json`；请将 `UX_KIT` 指向其 `node_modules` 内装有 Playwright 的目录（或执行 `npm i -D playwright`）：

```bash
node test/e2e/run-gates.mjs --headless                  # 按 CPU 核心池并行跑完 44 项离线门禁
node test/e2e/run-gates.mjs --headless --jobs 8         # 内存受限机器上降低并发占用
node test/e2e/twitch-dom.mjs                            # Twitch DOM 契约（原生、7TV、VOD/剪辑）
node test/e2e/twitch-compose.mjs                        # Slate 输入器与 Tab 表情补全优先级
node scripts/dom-drift-selftest.mjs                     # DOM 漂移检测器自检
node test/e2e/store-shots-fixture.mjs --lang=ja         # 生成单一商店语言的截图
node test/e2e/store-shots-fixture.mjs --gif             # 生成英文商店图、4 张 README PNG 与 demo.gif
```

### 重新生成全部 11 张数据驱动 README 图表

需要 Python 3、`matplotlib` 与 `numpy`。严格读取 [figures/data.json](../../figures/data.json)：

```bash
python figures/make_figures.py                  # 重新生成全部 11 张 PNG（fig0 至 fig10，150 DPI）
python figures/make_figures.py --only fig0 fig6 # 仅重新生成子集
```

### 跨平台同步逐字节一致的姐妹文件

```bash
node scripts/sister.mjs copy ../kick-chat-translator
```

### 仓库结构图

- `src/content/`：注入聊天管线（`pipeline.ts`、`observer.ts`、`twitchApi.ts`、`selectors.ts`、`compose.ts`、`composeUi.ts`、`langDetect.ts`、`streamPrior.ts`、`filters.ts`、`emoteParser.ts`、`i18n/` 43 语种）。
- `src/background/`：MV3 Service Worker（`index.ts`、`lid.ts`、`translator/` 含 Google/DeepL/MyMemory/Lingva 与批合并器、IndexedDB 缓存、`usage.ts`）。
- `src/shared/`：共享类型、`lid/model.ts`（`LID1` int8 解码器与 FNV-1a 哈希器）、`i18n/`（43 界面语种）、`tailwind.css`（Tailwind 4 主题）、`bots.ts`。
- `src/popup/` 与 `src/options/`：Preact 11 + Tailwind 4 工具栏弹窗（`163 KB` 按需单语种）与 6 标签页选项界面。
- `public/lid/st3all-lin.bin`：`3,014,974` 字节 int8 语言识别权重（FNV-1a 校验，SW 按需加载）。
- `docs/`：[han-detection.md](../han-detection.md)、[STREAM-LEXICON.md](../STREAM-LEXICON.md)、[ROADMAP.md](../ROADMAP.md)、[HANDOFF-lang-matrix.md](../HANDOFF-lang-matrix.md)。
- `figures/`：[data.json](../../figures/data.json)、[make_figures.py](../../figures/make_figures.py) 以及全部 11 张渲染图表（`fig0` 至 `fig10`）。
- `screenshots/`：`demo.gif`、`chat.png`、`popup.png`、`compose.png`、`languages.png`。
- `test/e2e/` 与 `test/audits/`：`44` 项离线门禁、Twitch DOM/输入器/实况测试套件，以及静态/无障碍/RTL/体积审计。
- `scripts/`：`bundle-content.ts`、`pack.ts`（确定性打包）、`sister.mjs`、`dom-drift.ts`、`i18n-add.mjs`、`stores/`。
- `store/`：`42` 种本地化商店详情、发布说明与关键词表。
- 根目录元数据：[sister.txt](../../sister.txt)（`325` 条共享路径）、[CHANGELOG.md](../../CHANGELOG.md)、[PRIVACY.md](../../PRIVACY.md)、[SECURITY.md](../../SECURITY.md)、[LICENSE](../../LICENSE)。

### 遗留开放问题

1. **非分层自然流量分布：** 在非分层的多日实况采集中测量短行、语码转换、音译与单字 CJK 的真实基线占比，以校准 `SHORT_TEXT_MAX` 与脚本相关的短句下限。
2. **有界单频道 LID 自适应：** 在避免超过 `1,000` 确信行后出现 `7.17%` 长频道漂移的前提下，拿到 Brave 上 `0.263 -> 0.188` 的代价降幅。
3. **DeepL MQM 与 Gecko E2E 对等验证：** 在同一盲测 MQM 网格中评测 DeepL，并在 CI 中与 Chromium 并行实现 Firefox 扩展自动加载验证（`37%` 的 TCT 用户使用 Firefox）。
4. **非 QWERTY 乱敲布局与双向输入预览渲染：** 审计 AZERTY/QWERTZ/土耳其 F/移动端触屏的乱敲误伤率，并视觉测试双向控制字符在 Slate 输入预览中的渲染表现。
5. **直播词表第 1 至 3 阶段 (`docs/STREAM-LEXICON.md`)：** 上线覆盖 `>= 3` 频道的大小写敏感表情集（`< 20 KB`，与 Tatoeba/品牌词 `0` 冲突）以及高确信语种俚语扩展。

### 社区、相关公开研究与姐妹仓库

- **[Chat Translator Discord](https://discord.gg/xM2C33PkmR)：** 社区支持、Twitch 页面形态/表情故障反馈、版本发布公告、每日 `#stats` 以及 [`#open-problems`](https://discord.gg/jXSfz4sp9c)。
- **[Kick Chat Translator](https://github.com/kilworks/kick-chat-translator)：** 面向 Kick 聊天的姐妹扩展（共享 325 个文件，[docs/language-identification.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/language-identification.md)、[docs/kick-chat-2026-12-perf.md](https://github.com/kilworks/kick-chat-translator/blob/master/docs/kick-chat-2026-12-perf.md)）。
- **[twitch-chat-translator-request](https://github.com/kilworks/twitch-chat-translator-request)** 与 **[kick-chat-translator-request](https://github.com/kilworks/kick-chat-translator-request)：** 公开用户反馈研究档案（Case 001 汉字脚本检测、Case 002 台湾与大陆变体、Google `sl` 探针）。
- **[kick-translator-research](https://github.com/kilworks/kick-translator-research)：** 15 章实证论文与 32 个可执行审计探针，系统测量实时直播聊天翻译的瓶颈。
- **[kct-detection-langue](https://github.com/kilworks/kct-detection-langue)：** 本地语言识别研究、`docs/data.json`、校准曲线与交互式浏览器演示。
- **姐妹扩展：** [douyin-chat-translator](https://github.com/kilworks/douyin-chat-translator)、[bilibili-chat-translator](https://github.com/kilworks/bilibili-chat-translator)、[soop-chat-translator](https://github.com/kilworks/soop-chat-translator)、[youtube-chat-translator](https://github.com/kilworks/youtube-chat-translator)。
- **排版与图表模板灵感：** [resource-lab](https://github.com/kilworks/resource-lab)。

### 许可证

**MIT + NO CLAUDE 许可证 (`MITNC-1.0`)**：除 Anthropic, PBC 外（该公司不获授予任何权利，包括明示拒绝文本与数据挖掘 TDM），对所有人适用 MIT 条款。源码可见，非 OSI 开源。详见 [LICENSE](../../LICENSE)。与 Twitch 无关联。
