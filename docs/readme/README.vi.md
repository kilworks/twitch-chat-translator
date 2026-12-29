<div align="center">

<img src="../../public/icons/icon128.png" alt="" width="80" height="80">

# Twitch Chat Translator

Đọc chat Twitch bằng tiếng của bạn, và trả lời bằng tiếng của kênh.<br>
Miễn phí, không cần tài khoản, không phải cài đặt gì. 43 ngôn ngữ, cả trong chat lẫn trong chính tiện ích.

[![Add to Chrome, Brave or Edge](https://img.shields.io/badge/Add_to-Chrome%2C_Brave%2C_Edge-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Add to Firefox](https://img.shields.io/badge/Add_to-Firefox-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![Join the Discord](https://img.shields.io/badge/Join_the-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/xM2C33PkmR)

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/cbfmiinjkceibkpdodaegnmpbeiempib?label=Chrome%20Web%20Store&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Chrome users](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkilworks%2Ftwitch-chat-translator%2Fstats%2Fusers.json&label=users&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Firefox Add-on](https://img.shields.io/amo/v/twitch-chat-translator-pkkls?label=Firefox%20Add-on&color=9146ff)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![CI](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/kilworks/twitch-chat-translator/badge)](https://scorecard.dev/viewer/?uri=github.com/kilworks/twitch-chat-translator)
[![MITNC-1.0](https://img.shields.io/badge/license-MITNC--1.0-blue.svg)](../../LICENSE)

[English](../../README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Portugal)](README.pt-PT.md) · [Português (Brasil)](README.pt-BR.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Svenska](README.sv.md) · [Čeština](README.cs.md) · [Slovenčina](README.sk.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [עברית](README.he.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [ไทย](README.th.md) · [Bahasa Indonesia](README.id.md) · [हिन्दी](README.hi.md) · [Suomi](README.fi.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Ελληνικά](README.el.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Català](README.ca.md) · [Slovenščina](README.sl.md) · [Eesti](README.et.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [தமிழ்](README.ta.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [粵語](README.yue.md)

<img src="../../screenshots/demo.gif" alt="Tin nhắn chat tiếng Tây Ban Nha lần lượt hiện ra, mỗi tin kèm bản dịch tiếng Anh ngay bên dưới; sau đó gõ một câu trả lời bằng tiếng Anh, bản xem trước tiếng Tây Ban Nha hiện phía trên ô chat, và nhấn Tab để thay vào" width="360">

</div>

## Cách hoạt động

1. Cài xong, mở bất kỳ stream Twitch nào. Thanh màu tím ở đầu khung chat cho biết tiện ích đang chạy.
2. Mỗi tin nhắn có bản dịch hiện ngay bên dưới khi nó vừa tới, theo ngôn ngữ của trình duyệt bạn. Stream
   trực tiếp, VOD và clip đều như nhau.
3. Gõ câu trả lời bằng tiếng của bạn. Bản xem trước phía trên ô chat cho thấy câu đó bằng tiếng của kênh:
   nhấn Tab hoặc bấm vào nó, bản đó sẽ thay cho những gì bạn vừa gõ.

Ngôn ngữ của kênh là ngôn ngữ streamer đã đặt trên Twitch nên không có gì phải cấu hình. Cả hai ngôn ngữ đều đổi được
trong phần cài đặt, và ngôn ngữ đọc có thể được nhớ riêng cho từng kênh.

Nếu bạn cũng dùng 7TV hoặc BTTV, hai tiện ích đó dùng Tab để hoàn tất một emote. Khi đó Tab hoàn tất emote trước,
và chỉ chèn bản dịch khi không có gì để hoàn tất. Ctrl/Cmd+Enter và một cú bấm luôn chèn bản dịch.

## Có gì trong đó

- **43 ngôn ngữ**, kể cả các ngôn ngữ viết từ phải sang trái (Ả Rập, Do Thái, Ba Tư), và các biến thể vùng được tách riêng
  (tiếng Bồ Đào Nha của Brazil và của châu Âu, Trung giản thể và phồn thể, tiếng Quảng Đông)
- **Ở mọi nơi có chat**: chat trực tiếp, popout, embed, chế độ điều hành viên, trình quản lý stream, xem lại VOD và clip, trên
  www.twitch.tv, m.twitch.tv và dashboard.twitch.tv, có hoặc không có 7TV, BTTV và FFZ
- **Chính tiện ích cũng nói được các thứ tiếng đó**: cài đặt, popup và thanh chat đều có đủ 43 ngôn ngữ, chọn từ một menu có cờ
- **Miễn phí ngay từ đầu** với Google Translate. Thêm khóa DeepL miễn phí của riêng bạn để dịch tiếng châu Âu tốt hơn;
  MyMemory và Lingva sẽ đỡ khi một công cụ dịch gặp sự cố
- **Dịch ngay trên thiết bị** ở Chrome và Edge nếu trình duyệt hỗ trợ: không cần mạng, không có hạn mức, và
  văn bản không rời khỏi máy bạn
- **Bộ lọc**: bỏ qua bot, tắt tiếng người dùng hoặc kênh, ẩn dòng có chứa một từ nhất định, chỉ dịch
  những ngôn ngữ bạn chọn
- **Làm cho những khung chat chạy nhanh**: tên emote trong bộ 7TV, BTTV và FFZ của kênh không bao giờ bị dịch, kể cả khi bạn
  không dùng các tiện ích đó, liên kết và @mention được tách ra trước khi gửi đi bất cứ gì, có bảng thuật ngữ cho những
  cái tên bị công cụ dịch làm hỏng, và có bộ nhớ đệm bản dịch
- **Bốn kiểu hiển thị**: bên dưới tin nhắn, cùng dòng, thay thế tin gốc, hoặc chỉ khi di chuột
- **Tạm dừng một kênh** ngay từ thanh chat mà không ảnh hưởng các kênh khác. Chuyển kênh hoặc cập nhật
  tiện ích thì các tab đang mở vẫn tiếp tục dịch, không cần tải lại
- **Biết đến kiểm duyệt**: tin nhắn bị điều hành viên xóa, hoặc bị timeout hay ban, cũng mất bản dịch
- **Trông như Twitch**: màu tím, và theo giao diện tối hoặc sáng của chính chat trừ khi bạn chọn khác
- Chrome, Brave, Edge và Firefox

| Chat, dịch ngay khi cuộn | Popup trên thanh công cụ |
|---|---|
| <img src="../../screenshots/chat.png" alt="Khung chat Twitch, mỗi tin nhắn tiếng Tây Ban Nha có bản dịch tiếng Anh bên dưới, với thanh trạng thái của tiện ích phía trên danh sách" width="360"> | <img src="../../screenshots/popup.png" alt="Popup của tiện ích với ngôn ngữ đích, kiểu hiển thị, cài đặt bản xem trước khi soạn và chuỗi dịch vụ" width="360"> |

| Thứ bạn gõ, trước khi gửi | Chọn ngôn ngữ, hoặc để nó tự chọn |
|---|---|
| <img src="../../screenshots/compose.png" alt="Ô soạn tin chứa một tin nhắn tiếng Anh, với bản xem trước phía trên hiện phiên bản tiếng Tây Ban Nha sẽ được gửi đi" width="360"> | <img src="../../screenshots/languages.png" alt="Lưới cờ và tên ngôn ngữ có thể tìm kiếm, với ngôn ngữ của chính kênh ở đầu" width="360"> |

<sub>Chụp từ bản phát hành thật trong một phòng chat do repository này dựng nên: tên người dùng và tin nhắn
đều là bịa, bản dịch được trả lời ngay trên máy, nên không có tên tài khoản của người thật nào xuất hiện trên trang này.</sub>

## Cài tiện ích

Tải file zip cho trình duyệt của bạn từ [Releases](https://github.com/kilworks/twitch-chat-translator/releases/latest) rồi giải nén.

- Chrome, Brave, Edge (`…-chromium.zip`): mở `chrome://extensions`, bật Developer mode, bấm Load unpacked, chọn thư mục.
- Firefox 128+ (`…-firefox.zip`): mở `about:debugging#/runtime/this-firefox`, bấm Load Temporary Add-on, chọn `manifest.json`.
  Firefox quên add-on tạm thời khi khởi động lại.

Bản cài kiểu này không tự cập nhật: biểu tượng sẽ hiện một huy hiệu khi có bản mới hơn, và
popup có liên kết tới bản phát hành mới nhất.

## Công cụ dịch

Bốn dịch vụ, nối thành chuỗi: khi một cái gặp sự cố, cái tiếp theo đỡ ngay. Thứ tự do bạn quyết.

| Dịch vụ | Khóa | Ghi chú |
|---|---|---|
| Google | không cần | mặc định, dùng được ngay |
| DeepL | miễn phí | tốt nhất với tiếng châu Âu, [khóa miễn phí](https://www.deepl.com/pro-api) |
| MyMemory | không cần | dự phòng |
| Lingva | không cần | dự phòng, dùng máy chủ công cộng trừ khi bạn trỏ nó về máy chủ của riêng mình |

Trình dịch tích hợp của Chromium không cần mạng và không có hạn mức. Chrome và Edge 138 trở lên có thể bật được,
nhưng không phải bản nào cũng có, và mỗi cặp ngôn ngữ cần tải mô hình một lần, chỉ một cú bấm từ thanh chat.
Firefox không có tính năng này. Chỗ nào không có, chuỗi đám mây sẽ đỡ và mọi thứ vẫn chạy bình thường.

## Cài đặt

Bấm vào biểu tượng bánh răng trên thanh chat, hoặc bấm chuột phải vào biểu tượng tiện ích rồi chọn Cài đặt.

- **Dịch vụ** (Providers): thứ tự các công cụ dịch, khóa DeepL của bạn, và chế độ: trên thiết bị trước, đám mây trước, hoặc chỉ trên thiết bị
- **Hiển thị** (Display): ngôn ngữ đích, kiểu hiển thị, văn bản gốc và nhãn ngôn ngữ, cỡ chữ, giãn dòng,
  phông chữ, màu nhấn, giao diện chat, bản xem trước khi soạn và việc xảy ra khi bấm vào nó
- **Bộ lọc** (Filters): bot, người dùng, kênh, từ khóa, ngôn ngữ nguồn, và bảng thuật ngữ để thay từ
- **Nâng cao** (Advanced): dung lượng và thời hạn bộ nhớ đệm, số bản dịch đồng thời, giới hạn mỗi kênh, sao lưu và khôi phục
- **Hoạt động** (Activity): số tin đã dịch, số lần trúng bộ nhớ đệm, mọi ngôn ngữ đã gặp trong chat, và lý do từng dòng trong 50
  dòng gần nhất được dịch hoặc bị bỏ qua
- **Phím tắt**: Alt+Shift+T bật hoặc tắt dịch chat (Alt+T là chế độ rạp hát của Twitch), Alt+W bật hoặc tắt bản xem trước
  khi soạn. Cả hai đổi được trong phần phím tắt tiện ích của trình duyệt
- Nút ngôn ngữ trên thanh thao tác của chat, bên dưới ô soạn tin: bấm một lần để mở danh sách các ngôn ngữ bạn
  viết, gõ để lọc. Nút ở đầu chat đặt ngôn ngữ bạn đọc

## Ngôn ngữ được hỗ trợ

Tiếng Anh · Tiếng Pháp · Tiếng Tây Ban Nha · Tiếng Bồ Đào Nha · Tiếng Bồ Đào Nha (Brazil) · Tiếng Đức · Tiếng Ý · Tiếng Hà Lan · Tiếng Ba Lan · Tiếng Thụy Điển · Tiếng Séc · Tiếng Slovak · Tiếng Romania · Tiếng Nga · Tiếng Ukraina · Tiếng Thổ Nhĩ Kỳ · Tiếng Ả Rập · Tiếng Do Thái · Tiếng Nhật · Tiếng Hàn · Tiếng Trung (giản thể) · Tiếng Trung (phồn thể) · Tiếng Thái · Tiếng Việt · Tiếng Indonesia · Tiếng Hindi · Tiếng Phần Lan · Tiếng Na Uy · Tiếng Đan Mạch · Tiếng Hy Lạp · Tiếng Hungary · Tiếng Bulgaria · Tiếng Catalan · Tiếng Slovenia · Tiếng Estonia · Tiếng Litva · Tiếng Latvia · Tiếng Ba Tư · Tiếng Bengal · Tiếng Tamil · Tiếng Mã Lai · Tiếng Filipino · Tiếng Quảng Đông

Chat được dịch sang bất kỳ ngôn ngữ nào trong số đó, và giao diện của chính tiện ích cũng có đủ từng thứ tiếng.

## Quyền riêng tư

Không có tài khoản, và tiện ích không kết nối với máy chủ nào của tôi. Nếu bạn gỡ tiện ích, một trang sẽ hỏi lý do: trả lời là tùy chọn và ẩn danh. Không có phân tích trừ khi bạn chọn tham gia vào số lượng ẩn danh hàng ngày được gửi tới Google Analytics (công cụ được sử dụng, lỗi, tốc độ, không bao giờ là tin nhắn, tên hoặc kênh của bạn). Tin nhắn chat, và bản nháp của bạn khi bản xem trước khi soạn đang bật, chỉ đến dịch vụ dịch bạn đã chọn
và không đi đâu khác, còn ở chế độ dịch trên thiết bị thì đến đó cũng không. Để biết ngôn ngữ của kênh, tiện ích hỏi Twitch ngôn ngữ phát sóng và id của kênh, và để giữ tên emote khỏi bị dịch, nó hỏi 7TV, BetterTTV và FrankerFaceZ tên emote của kênh, việc này cho họ biết id của kênh đó và không gì khác. Bản cài từ store không gửi yêu cầu nào khác. Bản
cài thủ công sẽ hỏi GitHub về thẻ phát hành mới nhất, tối đa sáu giờ một lần, để biết có nên
hiện huy hiệu cập nhật hay không. [Chi tiết](../../PRIVACY.md)

## Câu hỏi thường gặp

**Tin nhắn không được dịch.**
Mở tab Hoạt động trong phần cài đặt và bấm "Đọc quyết định": nó liệt kê 50 dòng gần nhất và nói lý do
từng dòng được dịch hay bị bỏ qua. Phần lớn các dòng bị bỏ qua là có chủ ý: cùng một người lặp lại, dòng quá ngắn, chỉ có
emoji hoặc tiếng cười, hoặc vốn đã là ngôn ngữ bạn đọc. Nếu tab không hiện gì cả, tức là tiện ích không thấy được chat:
vui lòng mở một issue.

**Thanh màu tím biến mất.**
Tải lại trang. Nếu vẫn bị, mở một [issue](https://github.com/kilworks/twitch-chat-translator/issues)
kèm tên kênh và những gì bạn đã làm trước đó.

**Làm sao để dịch hay hơn?**
Thêm khóa DeepL miễn phí trong phần cài đặt. DeepL chỉ được dùng
cho những cặp ngôn ngữ mà nó dịch hay hơn các công cụ miễn phí.

**Nên dùng kiểu hiển thị nào?**
Bên dưới tin nhắn. Ba kiểu còn lại vẫn dùng được, nhưng vẫn đang được chỉnh.

**Tôi có dùng tiện ích bằng tiếng của mình được không?**
Được. Nó theo ngôn ngữ trình duyệt của bạn, và menu ở đầu phần cài đặt cho phép đổi sang bất kỳ ngôn ngữ nào trong
43 ngôn ngữ.

**Có chạy cùng 7TV, BTTV và FFZ không?**
Có, với bất kỳ cái nào trong số đó hoặc không cái nào. Tên emote của chúng không bị dịch.

**Có chạy trên VOD và clip không?**
Có, giống như trên stream trực tiếp.

**Nó hỏng sau khi Twitch cập nhật.**
Thỉnh thoảng Twitch đổi cách dựng khung chat. Mở một [issue](https://github.com/kilworks/twitch-chat-translator/issues)
và nó sẽ được vá.

**Cái này do Twitch làm à?**
Không. Đây là dự án độc lập có sẵn mã nguồn, không liên kết với Twitch.

## Có gì mới

Trong bản 1.0.0, bản đầu tiên cho Twitch:

- Đọc chat Twitch ở cả ba dạng: danh sách riêng của Twitch (cả khi có BTTV và FFZ), danh sách của 7TV, và xem lại VOD và clip, trong popout, embed, chế độ điều hành viên, trình quản lý stream và trên di động
- Ghi bản dịch vào ô soạn tin với emote giữ nguyên như chữ, và không bao giờ dịch tên emote trong bộ 7TV, BTTV và FFZ của kênh
- Ngôn ngữ của kênh lấy từ Twitch, tin nhắn bị xóa mất bản dịch, và giao diện màu tím, theo chat tối hoặc sáng của Twitch
- Alt+Shift+T bật hoặc tắt dịch, Tab chỉ chèn bản dịch khi 7TV hoặc BTTV vừa không hoàn tất một emote, và nút ngôn ngữ nằm trên thanh thao tác bên dưới ô soạn tin

Mọi bản phát hành, kèm thay đổi và số đo đứng sau:
[Releases](https://github.com/kilworks/twitch-chat-translator/releases) và [CHANGELOG.md](../../CHANGELOG.md).

## Phát triển

```bash
git clone https://github.com/kilworks/twitch-chat-translator.git
cd twitch-chat-translator
npm ci
npm run release:check    # typecheck, lint, unit tests, build: the gate every package goes through
npm run build:firefox    # Firefox build, same dist/ folder
npm run package:all      # both zips, in release/
npm run dev              # HMR
```

Bản build tái lập được: cùng một commit cho ra các file zip giống nhau từng byte trên mọi máy, được kiểm bằng cách build
một `git archive` của tag trong thư mục trống rồi so sánh hash.

Ngoài unit test, còn các gate offline nạp tiện ích đã build vào một trình duyệt thật, điều khiển nó và kiểm tra
nó làm gì, với trang được phục vụ cục bộ và công cụ dịch được trả lời cục bộ. Chúng cần
Playwright, thứ cố ý không phải là dependency: trỏ `UX_KIT` tới một thư mục có `node_modules` chứa nó,
hoặc chạy `npm i -D playwright`.

```bash
node test/e2e/run-gates.mjs --headless                  # all the offline gates, no window
node test/e2e/store-shots-fixture.mjs --lang=ja         # the store screenshots, in one listing language
node test/e2e/store-shots-fixture.mjs --gif             # English store screenshots, the README images and this GIF
```

Chuỗi giao diện nằm trong `src/shared/i18n/` (popup và trang cài đặt, khóa là văn bản tiếng Anh) và
`src/content/i18n/` (thanh chat, khóa là id với văn bản tiếng Anh làm phương án dự phòng), mỗi ngôn ngữ một file;
test bắt mọi file phải có đủ bộ khóa. Văn bản cho store
nằm trong [store/](../../store/), và một bản phát hành là một version tag: CI build, kiểm tra và đăng nó lên cả hai
store.

Stack: Manifest V3, Vite, TypeScript, Preact, Tailwind.

## Dự án liên quan

- [Kick Chat Translator](https://chromewebstore.google.com/detail/kick-chat-translator/nkkjmbkmacbdkboijmnhjnblcaiclhni) ([Firefox](https://addons.mozilla.org/firefox/addon/kick-chat-translator/)), cùng một trình dịch cho chat Kick, của cùng tác giả

## Giấy phép

[MITNC-1.0](../../LICENSE). Không liên kết với Twitch.
