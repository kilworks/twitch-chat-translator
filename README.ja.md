<div align="center">

<img src="public/icons/icon128.png" alt="" width="96" height="96">

# Twitch Chat Translator

**どの Twitch チャットも自分の言語で読めて、返信はチャンネルの言語で書けます。**<br>
無料、アカウント不要、設定も不要。43 言語に対応し、チャットも拡張機能自体の画面も各言語で表示します。

[![Add to Chrome, Brave or Edge](https://img.shields.io/badge/Add_to-Chrome%2C_Brave%2C_Edge-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Add to Firefox](https://img.shields.io/badge/Add_to-Firefox-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![Join the Discord](https://img.shields.io/badge/Join_the-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/xM2C33PkmR)

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/cbfmiinjkceibkpdodaegnmpbeiempib?label=Chrome%20Web%20Store&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Chrome users](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkilworks%2Ftwitch-chat-translator%2Fstats%2Fusers.json&label=users&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Firefox Add-on](https://img.shields.io/amo/v/twitch-chat-translator-pkkls?label=Firefox%20Add-on&color=9146ff)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![CI](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/kilworks/twitch-chat-translator/badge)](https://scorecard.dev/viewer/?uri=github.com/kilworks/twitch-chat-translator)
[![MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

<img src="screenshots/demo.gif" alt="スペイン語のチャットメッセージが一つずつ届き、それぞれの下に英語の訳が表示されます。続いて英語の返信を入力すると、チャット欄の上にスペイン語のプレビューが現れ、Tab を押すとそれに置き換わります" width="360">

Kick も見ていますか？ [Kick Chat Translator](https://github.com/kilworks/kick-chat-translator) が Kick で同じことをします。

<details>
<summary>他の言語で読む</summary>
<br>

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Portugal)](README.pt-PT.md) · [Português (Brasil)](README.pt-BR.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Svenska](README.sv.md) · [Čeština](README.cs.md) · [Slovenčina](README.sk.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [עברית](README.he.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md) · [हिन्दी](README.hi.md) · [Suomi](README.fi.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Ελληνικά](README.el.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Català](README.ca.md) · [Slovenščina](README.sl.md) · [Eesti](README.et.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [தமிழ்](README.ta.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [粵語](README.yue.md)

</details>

</div>

## 使い方

1. インストールして、Twitch の配信を開きます。チャット上部の紫のバーが、動作中であることを示します。
2. メッセージが届くたびに、そのすぐ下にブラウザの言語で訳が表示されます。ライブ配信でも VOD でもクリップでも同じです。
3. 返信は自分の言語で入力します。チャット欄の上にチャンネルの言語でプレビューが表示され、Tab を押すかクリックすると、入力した文がその訳に置き換わります。

チャンネルの言語は配信者が Twitch で設定した言語なので、設定は要りません。どちらの言語も設定で変更でき、読む言語はチャンネルごとに記憶させることもできます。

7TV や BTTV も使っている場合、それらはエモートの補完に Tab を使います。その場合、Tab はまずエモートを補完し、補完するものがなかったときだけ翻訳を挿入します。Ctrl/Cmd+Enter とクリックは、いつでも翻訳を挿入します。

## 主な機能

- **43 言語**。右から左に書く言語（アラビア語、ヘブライ語、ペルシア語）も含み、地域の変種は別扱いです（ブラジル・ポルトガル語とヨーロッパ・ポルトガル語、簡体字と繁体字の中国語、広東語）
- **チャットのある場所ならどこでも**: ライブチャット、ポップアウト、埋め込み、モデレータービュー、配信マネージャー、VOD とクリップのリプレイ。www.twitch.tv、m.twitch.tv、dashboard.twitch.tv で、7TV、BTTV、FFZ があってもなくても使えます
- **拡張機能自体も 43 言語で表示**: 設定、ポップアップ、チャットのバーが対応し、国旗つきのメニューから選べます
- **そのまま無料**で使える Google 翻訳。ヨーロッパ言語の品質を上げたいなら、自分の無料 DeepL キーを追加できます。エンジンが失敗したとき、または 8 秒以内に応答がなかったときは、MyMemory と Lingva が引き継ぎます
- **端末内翻訳**: ブラウザが提供する場合、Chrome と Edge で使えます。ネットワークもクォータも使わず、テキストはマシンの外に出ません
- **フィルター**: ボットを飛ばす、ユーザーやチャンネルをミュート、特定の単語を含む行を隠す、選んだ言語だけを翻訳
- **流れの速いチャット向け**: チャンネルの 7TV、BTTV、FFZ のエモート名は、それらの拡張機能を使っていなくても翻訳しません。リンクと @メンションは送信前に分けておきます。エンジンが崩す名前のための用語集と、翻訳キャッシュもあります
- **四つの表示スタイル**: メッセージの下、同じ行、メッセージと置き換え、ホバー時のみ
- **一つのチャンネルだけ一時停止**: チャットバーから操作でき、ほかのチャンネルは止まりません。チャンネルを切り替えても、拡張機能を更新しても、開いているタブは再読み込みなしで翻訳を続けます
- **必要になったときに開始**: オプションをオンにすると、新しいチャンネルはチャットバーまたはツールバーのポップアップでオンにするまで翻訳されません。この選択はそのタブの間だけ有効で、リストには何も追加されません
- **中国語、日本語、広東語のチャット**: 漢字だけで書かれた行は、チャンネルの話す言語で判定します。繁体字と簡体字の中国語は区別され、広東語が中心のチャットも認識されます。計測結果は公開しています: [docs/han-detection.md](docs/han-detection.md)
- **モデレーションに対応**: モデレーターが削除したメッセージ、タイムアウトやバンで消えたメッセージは、翻訳も消えます
- **Twitch らしい見た目**: 紫を基調にし、テーマを選ばない限りチャット自体のダークまたはライトに合わせます
- **Chrome、Brave、Edge、Firefox**

| 流れるチャットをそのまま翻訳 | ツールバーのポップアップ |
|---|---|
| <img src="screenshots/chat.png" alt="スペイン語の各メッセージの下に英語の訳が付いた Twitch のチャット。一覧の上に拡張機能のステータスバー" width="360"> | <img src="screenshots/popup.png" alt="翻訳先の言語、表示スタイル、入力プレビューの設定、プロバイダーの連鎖が並ぶ拡張機能のポップアップ" width="360"> |

| 送信する前の入力文 | 言語を選ぶ、または任せる |
|---|---|
| <img src="screenshots/compose.png" alt="英語のメッセージが入ったチャット欄と、その上に送信されるスペイン語版のプレビュー" width="360"> | <img src="screenshots/languages.png" alt="国旗と言語名を検索できる一覧。チャンネルの言語が先頭" width="360"> |

<sub>このリポジトリが作った架空のチャットルームで、公開中のビルドから撮影しています。ユーザー名とメッセージは架空で、翻訳はローカルで返しているため、実在の人のハンドルはこのページに載りません。</sub>

## プライバシー

アカウントも独自のサーバーもありません。アクセス解析は、同意した場合に1日1回 Google Analytics へ送る匿名集計（使ったエンジン、エラー、速度、行を訳さなかった理由）だけで、メッセージ、名前、チャンネルは一切送りません。チャットのメッセージと、入力プレビューがオンのときの下書きは、選んだ翻訳プロバイダーにだけ送られ、端末内モードではそこにも送られません。チャンネルの言語を知るために Twitch にチャンネルの配信言語と id を問い合わせ、エモート名を翻訳に入れないために 7TV、BetterTTV、FrankerFaceZ にチャンネルのエモート名を問い合わせます。これで先方に伝わるのはそのチャンネルの id だけです。ストアから入れた拡張機能はほかに何も通信しません。手動で入れたものは、更新バッジを出すかどうかを知るために、最長で六時間に一度 GitHub に最新リリースのタグを問い合わせます。
[詳細](PRIVACY.md)

## インストール

上部のボタンを使ってください。ストア版は自動で更新されます。

<details>
<summary><b>手動でインストール</b>（リリースの zip から）</summary>
<br>

[Releases](https://github.com/kilworks/twitch-chat-translator/releases/latest) からブラウザに合った zip をダウンロードして展開します。

- Chrome、Brave、Edge 111 以降（`…-chromium.zip`）: `chrome://extensions` を開き、デベロッパーモードをオンにして「パッケージ化されていない拡張機能を読み込む」からフォルダを選びます。
- Firefox 121 以降（`…-firefox.zip`）: `about:debugging#/runtime/this-firefox` を開き、「一時的なアドオンを読み込む」から `manifest.json` を選びます。
  Firefox は再起動すると一時的なアドオンを忘れます。

この方法で入れたものは自動更新されません。新しいバージョンがあるとアイコンにバッジが付き、ポップアップから最新リリースに移動できます。

</details>

## 詳細

<details>
<summary><b>翻訳エンジン</b>: 四つのプロバイダーの連鎖と、ブラウザ自身の翻訳機</summary>
<br>

一つのプロバイダーが失敗すると次が引き継ぎます。順番は自分で決められます。

| プロバイダー | キー | 備考 |
|---|---|---|
| Google | 不要 | 既定、すぐに使えます |
| DeepL | 無料 | ヨーロッパ言語で最良、[無料キー](https://www.deepl.com/pro-api)で月 100 万文字 |
| MyMemory | 不要 | 予備 |
| Lingva | 不要 | 予備、自分のインスタンス（https のみ）を指定しない限り公開インスタンス lingva.lunar.icu |

Chromium 内蔵の翻訳機は、ネットワークもクォータも使いません。Chrome と Edge 138 以降で使える場合がありますが、すべての環境で使えるわけではなく、言語ペアごとにバーからワンクリックでモデルを一度ダウンロードする必要があります。Firefox にはありません。使えない環境ではクラウドの連鎖が引き継ぎ、何も壊れません。

</details>

<details>
<summary><b>設定</b>: オプションページの各タブの内容</summary>
<br>

チャットバーの歯車をクリックするか、拡張機能のアイコンを右クリックして「オプション」を選びます。設定は「表示」タブで開きます。オン・オフの設定はすべてスイッチで、すぐに反映されます。

- **翻訳サービス**: エンジンの順番、DeepL キー、モード（クラウドを優先（既定）、端末内を優先、端末内のみ）
- **表示**: 翻訳先の言語、表示スタイル、原文と翻訳元言語のバッジ、文字サイズ、行間、書体、アクセントカラー、チャットのテーマ、入力プレビューとそのクリック時の動作、チャンネルを自動で開始するか必要になったときに開始するか
- **フィルター**: ボット、ユーザー、チャンネル、キーワード（単語全体で一致）、翻訳元の言語（チップを選択）、置換の用語集。リストから外れたチャンネルは、チャットバーに「ここでは翻訳しません」と表示されます
- **詳細設定**: キャッシュのサイズと期限、同時リクエスト数、チャンネルごとのレート制限、バックアップと復元（ファイルには DeepL キー、MyMemory のメールアドレス、Lingva サーバー、視聴したチャンネルが含まれず、インポートしてもそれらは変わらず、使用統計の選択も変わりません）
- **アクティビティ**: 翻訳したメッセージ数、キャッシュのヒット、チャットで見かけた全言語、直近 50 行それぞれを訳した理由と訳さなかった理由
- **バージョン情報**: このコピーのバージョン、メッセージが翻訳になるまでの流れ、その背景にある調査。公開リポジトリへのリンクつき
- **キーボード**: Alt+Shift+T でチャット翻訳（Alt+T は Twitch のシアターモード）、Alt+W で入力プレビューをオン・オフ。どちらもブラウザの拡張機能ショートカットで割り当て直せます
- チャットのアクションバーの、メッセージ欄の下にある言語ボタン: クリックで書く言語の一覧が開き、入力で絞り込めます。チャット上部のボタンは読む言語を決めます

</details>

<details>
<summary><b>対応言語</b>: 全 43 言語</summary>
<br>

英語 · フランス語 · スペイン語 · ポルトガル語 · ポルトガル語（ブラジル） · ドイツ語 · イタリア語 · オランダ語 · ポーランド語 · スウェーデン語 · チェコ語 · スロバキア語 · ルーマニア語 · ロシア語 · ウクライナ語 · トルコ語 · アラビア語 · ヘブライ語 · 日本語 · 韓国語 · 中国語（簡体字） · 中国語（繁体字） · タイ語 · ベトナム語 · インドネシア語 · ヒンディー語 · フィンランド語 · ノルウェー語 · デンマーク語 · ギリシャ語 · ハンガリー語 · ブルガリア語 · カタルーニャ語 · スロベニア語 · エストニア語 · リトアニア語 · ラトビア語 · ペルシア語 · ベンガル語 · タミル語 · マレー語 · フィリピン語 · 広東語

チャットはどの言語にも翻訳でき、拡張機能自体の画面もそれぞれの言語で表示できます。

</details>

## よくある質問

<details>
<summary><b>メッセージが翻訳されない。</b></summary>
<br>

設定のアクティビティタブで「判定を読み込む」を押してください。直近 50 行と、それぞれを訳した理由、訳さなかった理由が表示されます。飛ばされた行のほとんどは意図的です。同じユーザーの繰り返し、チャットボット向けのコマンド、短すぎる行、絵文字や笑いだけの行、すでに読む言語になっている行などです。タブに何も表示されない場合は拡張機能がチャットを見つけられていないので、issue を開いてください。

</details>

<details>
<summary><b>チャットバーに「ここでは翻訳しません」と表示される。</b></summary>
<br>

あなたのチャンネルリストがこのチャンネルを除外しています。ポップアップにフィルターへのボタンがあり、そこで変更できます。

</details>

<details>
<summary><b>チャットバーに小さなフィルターのマークが出た。</b></summary>
<br>

翻訳元言語の許可リストのせいで、直近 10 行のうち 3 行が訳されませんでした。ポップアップからそのリストに直接移動できます。

</details>

<details>
<summary><b>紫のバーが消えた。</b></summary>
<br>

ページを再読み込みしてください。また起きたら、チャンネルとその前にしたことを添えて [issue](https://github.com/kilworks/twitch-chat-translator/issues) を開いてください。

</details>

<details>
<summary><b>翻訳の質を上げるには？</b></summary>
<br>

設定で無料の DeepL キーを追加してください。無料枠は月 100 万文字で、DeepL は無料エンジンより良くなる言語ペアにだけ使われます。

</details>

<details>
<summary><b>どの表示スタイルを使えばいい？</b></summary>
<br>

メッセージの下です。ほかの三つも動きますが、まだ調整中です。

</details>

<details>
<summary><b>拡張機能を自分の言語で使える？</b></summary>
<br>

はい。ブラウザの言語に合わせて表示され、設定の上部にあるメニューから 43 言語のどれにも切り替えられます。

</details>

<details>
<summary><b>7TV、BTTV、FFZ と一緒に使える？</b></summary>
<br>

はい、どれがあってもなくても使えます。それらのエモート名は翻訳に入りません。

</details>

<details>
<summary><b>VOD やクリップでも動く？</b></summary>
<br>

はい、ライブ配信と同じように動きます。

</details>

<details>
<summary><b>Twitch の更新のあとで動かなくなった。</b></summary>
<br>

Twitch はときどきチャットの構造を変えます。[issue](https://github.com/kilworks/twitch-chat-translator/issues) を開いてもらえれば修正します。

</details>

<details>
<summary><b>Twitch の公式？</b></summary>
<br>

いいえ。Twitch とは関係のない、独立したオープンソースのプロジェクトです。

</details>

## 新機能

1.3.0 では、流れの速いチャットや Google が使えないときでも崩れない翻訳になりました。

- **大文字だけの行を文として読めるように。** Google は大文字を見出しや頭字語として扱います（「TIKTOK LIVE」が「COchez EN DIRECT」で返ってきました）。大文字だけで書かれた 2 語以上の行は、小文字にしてからエンジンに送ります。6 言語の実際のチャット 170 行を目隠しで判定したところ、良くなったのが 104 件、悪くなったのが 32 件でした。1 語だけの行は入力どおりのままです。
- **チャンネルごとの予算が、表示どおりリクエストを数えるように。** これまでは行ごとに消費されていましたが、行はまとめて送られるため、流れの速いチャットでは 818 行のうち 173 行が自分の予算のせいで失われていました（このコードを共有する Kick Chat Translator で計測）。すでに送信中のグループに加わる行は無料になりました。全体の上限は引き続きすべての行を数えます。
- **フォールバックエンジンの誤エラーを解消。** グループの中で Google が空のまま返した行は、その行だけが次のエンジンに回ります。以前は、完成していた最大 40 件の翻訳を捨てて Google を保留にしていました。MyMemory の「select two distinct languages」という応答は、その行がすでにあなたの言語であることを意味するようになりました。Google が使えないとき、フランス語チャットの 399 行のうち 137 行がエラーになり、MyMemory 自身も保留になっていました。
- **検出とスラングを Kick Chat Translator と共有。** ラベル付きの Twitch 46,935 行で、自信のある誤答が 375 件から 313 件に減りました。リンクだけの行、FACEIT のプレースホルダー、繰り返しのフレーズは送信前に取り除かれ、端末内モデルがそのまま返した行はクラウドに回ります。チャンネルの言語の数語を Google が別の言語と判定した場合は、チャンネルの言語で聞き直します。読み手と同じ言語のチャンネルの実際の 2,900 行では、翻訳が 598 件から 310 件に減りました。原文を繰り返しただけの翻訳は表示されず、言語名が付かない行から紛らわしい「AU」バッジが消えます。
- **チャットのノイズを削減。** チャットボット向けのコマンド（`!lurk`、`!uptime`）は翻訳されなくなりました。文を含むコマンド（`!tts` に 3 語以上が続く場合）は引き続き翻訳されます。「100」と「1000」がキャッシュされた翻訳を共有することもなくなりました。Twitch や 7TV が行を再描画して翻訳が消えたときは、原文が戻ります。チャットのない Twitch のページ（ホーム、ブラウズ、検索）には何もしません。
- **匿名統計、読者のいる場所で確認。** オプトインの確認は、Chromium 系ブラウザでは 20 行翻訳したあとにチャットバーの下に一度だけ表示されます（Firefox はインストール時の確認のままです）。二つ目の日次イベント `daily_skips` は、行を訳さなかった理由を数えます。すでにあなたの言語、そのまま返った、フィルター対象、自分のルール、端末内モデルなし、の五つです。終わった一日は、処理中の行ごとではなく一度だけ送られます。すべてのフィールドは [PRIVACY.md](PRIVACY.md) に載っています。
- **キーボード。** 言語グリッドの矢印キーが、自動の項目とお気に入りの周りも含め、画面に描かれた行どおりに動きます。
- **ツールチェーン。** CI とリリースビルドを Node 26 に、Tailwind 4、Preact 11、TypeScript 7 に更新しました。TypeScript 7 は型チェックが 6 倍速くなります。typescript-eslint が 7 に対応するまで、ESLint は `@typescript/typescript6` を通じて TypeScript 6 の API を使います。Tailwind 4 の `color-mix()` と `lab()` のため、Chrome 111 以降が必須になりました。Firefox は 121 のままです。ポップアップとオプションの全ページ撮影 14 枚のうち 12 枚は 1.2.0 とピクセル単位で同一で、残りの 2 枚は 1 ピクセルだけ違います。

1.2.0 では、必要になったときに開始（チャットバーまたはポップアップでオンにするまで、すべてのチャンネルを翻訳しないままにするオプション）、漢字だけで書かれた中国語と日本語の行が隠れたり別の言語と取り違えられたりしなくなったこと（チャンネルの言語で判定し、繁体字と簡体字をはるかに高い割合で区別し、広東語が中心のチャットも認識）、既定のエンジンモードをクラウド優先にしたこと、Chrome で Twitch のページ内で動くスクリプトから設定と DeepL キーを閉じたこと、そして翻訳の背景にある調査を説明する「バージョン情報」タブを追加しました。

1.1.2 では、より安全で軽くなりました。DeepL キーはこの端末にだけ残り（同期されず、設定のエクスポートにも含まれません）、Twitch のページからは読めなくなりました。ブロックした単語は単語全体で一致し、Tab が古い文の翻訳を挿入することはなくなり、ポップアップが読み込むコードは 84 % 減りました。

1.1.1 では、流れの速いチャットで軽くなりました。「…」は 4 分の 1 秒たってもまだ待っている行にだけ表示され、応答しなくなったエンジンは 8 秒後に行を次のエンジンに渡します。

<details>
<summary><b>過去のリリース</b>: 1.1.0 と 1.0.0</summary>
<br>

1.1.0 では次のとおりです。

- 設定は「表示」で開き、オン・オフの設定はすべてスイッチになり、フォント、密度、チャットのテーマ、アクセントカラーは選択肢をボタンとスウォッチで表示します
- 各翻訳エンジンが、準備完了か一時停止か、その理由とともに表示され、クラウド優先はクラウドが失敗すると端末内モデルに切り替わります
- リストから外れたチャンネルは、何も言わずに黙るのではなく「ここでは翻訳しません」と表示します。ポップアウト、モデレータービュー、VOD でも同じです
- ポップアップは 43 のインターフェース言語すべてでスクロールバーなしに収まります
- 翻訳元言語の許可リストが行を止めているときは、チャットバーに小さなフィルターのマークが出ます
- チャットの二つの言語ピッカーは、それぞれの言語の自称（Deutsch、日本語）を表示し、その名前で検索できます

Twitch 向けの最初のリリースである 1.0.0 では次のとおりです。

- Twitch のチャットを三つの形で読み取ります。Twitch 自身のリスト（BTTV や FFZ があっても可）、7TV のリスト、VOD とクリップのリプレイで、ポップアウト、埋め込み、モデレータービュー、配信マネージャー、モバイルにも対応します
- 翻訳をメッセージ欄に、エモートを文字のまま残して書き込みます。チャンネルの 7TV、BTTV、FFZ のエモート名は翻訳しません
- チャンネルの言語は Twitch から取得し、削除されたメッセージは翻訳も消え、見た目は紫で Twitch のダークまたはライトのチャットに合わせます
- Alt+Shift+T で翻訳をオン・オフし、Tab は 7TV や BTTV が直前にエモートを補完しなかったときだけ翻訳を挿入し、言語ボタンはメッセージ欄の下のアクションバーにあります

</details>

各リリースの変更点とその裏付けの計測は
[Releases](https://github.com/kilworks/twitch-chat-translator/releases) と [CHANGELOG.md](CHANGELOG.md) にあります。

## 開発

<details>
<summary><b>ビルド、テスト、リリース</b></summary>
<br>

```bash
git clone https://github.com/kilworks/twitch-chat-translator.git
cd twitch-chat-translator
npm ci
npm run release:check    # typecheck, lint, unit tests, build: the gate every package goes through
npm run build:firefox    # Firefox build, same dist/ folder
npm run package:all      # both zips, in release/
npm run dev              # HMR
```

ビルドは再現可能です。同じコミットからは、どのマシンでもバイト単位で同一の zip ができます。確認は、タグの `git archive` を空のフォルダでビルドしてハッシュを比べて行います。

[sister.txt](sister.txt) に挙げたファイルは、[Kick Chat Translator](https://github.com/kilworks/kick-chat-translator) とバイト単位で同一です。どれかを直すときは一度だけ直し、`node scripts/sister.mjs copy ../kick-chat-translator` でコピーします。すべてのプルリクエストで動く Sister チェック（`.github/workflows/sister.yml`）は、もう一方のリポジトリの同名ブランチ、なければ master と比較します。

ユニットテストに加えて、オフラインゲートがビルド済みの拡張機能を実際のブラウザに読み込み、操作して、その動作を検証します。ページはローカルで配信し、翻訳エンジンの応答もローカルです。Playwright が必要ですが、意図的に依存関係には入れていません。`node_modules` に Playwright が入っているフォルダを `UX_KIT` で指定するか、`npm i -D playwright` を実行してください。

```bash
node test/e2e/run-gates.mjs --headless                  # all the offline gates, no window
node test/e2e/store-shots-fixture.mjs --lang=ja         # the store screenshots, in one listing language
node test/e2e/store-shots-fixture.mjs --gif             # English store screenshots, the README images and this GIF
```

インターフェースの文字列は `src/shared/i18n/`（ポップアップとオプション、英語の文をキーにしています）と `src/content/i18n/`（チャットのバー、id をキーにして英語の文を代替とします）にあり、言語ごとに 1 ファイルです。テストはすべてのファイルに完全なキーの集合を求めます。ストア向けの文章は [store/](store/) にあり、リリースはバージョンタグです。CI がビルドと検査を行い、GitHub リリースを作成し、zip のビルド来歴に署名します（`gh attestation verify <zip> -R kilworks/twitch-chat-translator`）。zip を両方のストアに送るのは手作業です。このリポジトリはストアのキーを持っていません。依存関係とワークフローは Dependabot と OpenSSF Scorecard が監視します。脆弱性を報告するには [SECURITY.md](SECURITY.md) を参照してください。

技術スタック: Manifest V3、Vite 8、TypeScript 7、Preact 11、Tailwind 4。ビルドとリリースは Node 26 で行います。

</details>

## 関連プロジェクト

- [Kick Chat Translator](https://chromewebstore.google.com/detail/kick-chat-translator/nkkjmbkmacbdkboijmnhjnblcaiclhni)（[Firefox](https://addons.mozilla.org/firefox/addon/kick-chat-translator/)）、同じ作者による Kick チャット用の同じ翻訳ツール
- [Twitch Chat Translator requests](https://github.com/kilworks/twitch-chat-translator-request)、寄せられたユーザーからの要望と、それぞれについて行った調査。最初の案件である漢字で書かれた行は、このリリース系列の検出変更の出発点です
- [Translating live chat](https://github.com/kilworks/kick-translator-research)、言語検出の背景にある、計測に基づく研究
- [kct-detection-langue](https://github.com/kilworks/kct-detection-langue)、言語識別の研究。ライブデモつき
- [docs/han-detection.md](docs/han-detection.md)、中国語、日本語、広東語の変更の背景にある計測

## 利用統計

![Kick Chat Translator と Twitch Chat Translator の利用統計](https://raw.githubusercontent.com/kilworks/twitch-chat-translator/stats/stats.png)

毎日更新されます。ストア全体の数字はインストールしたすべての人を数え、割合は匿名統計にオプトインしたユーザー（既定はオフ、[PRIVACY.md](PRIVACY.md) を参照）だけから算出します。3 人未満のグループは「その他」として表示されます。

## ライセンス

MIT。Twitch とは関係ありません。
