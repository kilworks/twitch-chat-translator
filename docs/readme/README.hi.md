<div align="center">

<img src="../../public/icons/icon128.png" alt="" width="80" height="80">

# Twitch Chat Translator

किसी भी Twitch चैट को अपनी भाषा में पढ़ो, और जवाब चैनल की भाषा में दो।<br>
फ़्री, बिना अकाउंट के, कुछ सेट करने की ज़रूरत नहीं। 43 भाषाएँ, चैट में भी और एक्सटेंशन में भी।

[![Add to Chrome, Brave or Edge](https://img.shields.io/badge/Add_to-Chrome%2C_Brave%2C_Edge-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Add to Firefox](https://img.shields.io/badge/Add_to-Firefox-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![Join the Discord](https://img.shields.io/badge/Join_the-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/xM2C33PkmR)

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/cbfmiinjkceibkpdodaegnmpbeiempib?label=Chrome%20Web%20Store&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Chrome users](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkilworks%2Ftwitch-chat-translator%2Fstats%2Fusers.json&label=users&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Firefox Add-on](https://img.shields.io/amo/v/twitch-chat-translator-pkkls?label=Firefox%20Add-on&color=9146ff)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![CI](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/kilworks/twitch-chat-translator/badge)](https://scorecard.dev/viewer/?uri=github.com/kilworks/twitch-chat-translator)
[![MITNC-1.0](https://img.shields.io/badge/license-MITNC--1.0-blue.svg)](../../LICENSE)

[English](../../README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Portugal)](README.pt-PT.md) · [Português (Brasil)](README.pt-BR.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Svenska](README.sv.md) · [Čeština](README.cs.md) · [Slovenčina](README.sk.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [עברית](README.he.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md) · [Suomi](README.fi.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Ελληνικά](README.el.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Català](README.ca.md) · [Slovenščina](README.sl.md) · [Eesti](README.et.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [தமிழ்](README.ta.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [粵語](README.yue.md)

<img src="../../screenshots/demo.gif" alt="स्पैनिश चैट मैसेज एक-एक करके आते हैं, हर एक के नीचे उसका अंग्रेज़ी अनुवाद; फिर अंग्रेज़ी में जवाब टाइप होता है, चैट बॉक्स के ऊपर स्पैनिश प्रीव्यू आता है, और Tab दबाने पर वही जवाब की जगह ले लेता है" width="360">

</div>

## ये कैसे काम करता है

1. इंस्टॉल करो और कोई भी Twitch स्ट्रीम खोलो। चैट के ऊपर एक बैंगनी बार बताती है कि ये चालू है।
2. हर मैसेज आते ही उसका अनुवाद ठीक उसके नीचे दिख जाता है, तुम्हारे ब्राउज़र की भाषा में। लाइव
   स्ट्रीम, VOD और क्लिप, सब में।
3. अपनी भाषा में जवाब टाइप करो। चैट बॉक्स के ऊपर एक प्रीव्यू उसे चैनल की भाषा में दिखाता है:
   Tab दबाओ या उस पर क्लिक करो, तो वही वर्शन तुम्हारे लिखे की जगह आ जाता है।

चैनल की भाषा वही है जो स्ट्रीमर ने Twitch पर सेट की है, इसलिए कुछ कॉन्फ़िगर नहीं करना पड़ता। दोनों भाषाएँ सेटिंग में
बदली जा सकती हैं, और पढ़ने की भाषा हर चैनल के लिए अलग याद रखी जा सकती है।

अगर तुम 7TV या BTTV भी चलाते हो, तो वो इमोट पूरा करने के लिए Tab इस्तेमाल करते हैं। तब Tab पहले इमोट पूरा करता है,
और अनुवाद तभी डालता है जब पूरा करने को कुछ न हो। Ctrl/Cmd+Enter और क्लिक हमेशा उसे डालते हैं।

## क्या-क्या मिलता है

- **43 भाषाएँ**, राइट-टू-लेफ़्ट वाली भी (अरबी, हिब्रू, फ़ारसी), और क्षेत्रीय वर्शन अलग-अलग रखे गए हैं
  (ब्राज़ील और यूरोप की पुर्तगाली, सरल और पारंपरिक चीनी, कैंटोनीज़)
- **जहाँ भी चैट है**: लाइव चैट, पॉपआउट, एम्बेड, मॉडरेटर व्यू, स्ट्रीम मैनेजर, VOD और क्लिप रीप्ले, www.twitch.tv,
  m.twitch.tv और dashboard.twitch.tv पर, 7TV, BTTV और FFZ के साथ या उनके बिना
- **एक्सटेंशन खुद भी यही भाषाएँ बोलता है**: सेटिंग, पॉपअप और चैट बार, सब 43 में, झंडों वाले मेन्यू से चुनो
- **शुरू से ही फ़्री**, Google Translate के साथ। यूरोपीय भाषाओं की बेहतर क्वालिटी के लिए अपनी फ़्री
  DeepL की जोड़ लो; कोई इंजन फ़ेल हो तो MyMemory और Lingva संभाल लेते हैं
- **डिवाइस पर अनुवाद** Chrome और Edge में, जहाँ ब्राउज़र ये देता है: न नेटवर्क, न कोटा, और
  टेक्स्ट तुम्हारे कंप्यूटर से बाहर जाता ही नहीं
- **फ़िल्टर**: बॉट स्किप करो, यूज़र या चैनल म्यूट करो, किसी शब्द वाली लाइनें छिपाओ, और सिर्फ़ वही
  भाषाएँ ट्रांसलेट करो जो तुम चुनो
- **तेज़ चैट के लिए बना**: चैनल के 7TV, BTTV और FFZ सेट के इमोट नाम कभी ट्रांसलेट नहीं होते, चाहे तुम वो एक्सटेंशन न चलाते हो,
  लिंक और @mention कुछ भी भेजने से पहले अलग कर दिए जाते हैं, उन नामों के लिए शब्दावली जिन्हें इंजन बिगाड़ देते हैं,
  और ट्रांसलेशन कैश
- **दिखाने के चार तरीके**: मैसेज के नीचे, उसी लाइन में, मैसेज की जगह, या सिर्फ़ होवर करने पर
- **एक चैनल पॉज़ करो** चैट बार से, बाकी बंद किए बिना। चैनल बदलने या एक्सटेंशन अपडेट होने पर भी खुले
  टैब बिना रीलोड के अनुवाद करते रहते हैं
- **मॉडरेशन का ध्यान**: जो मैसेज मॉडरेटर हटा दे, या टाइमआउट या बैन से हट जाए, उसका अनुवाद भी हट जाता है
- **Twitch जैसा दिखता है**: बैंगनी, और जब तक तुम खुद न चुनो, चैट की अपनी डार्क या लाइट थीम को फ़ॉलो करता है
- Chrome, Brave, Edge और Firefox

| चैट, स्क्रोल होते-होते अनुवाद | टूलबार का पॉपअप |
|---|---|
| <img src="../../screenshots/chat.png" alt="Twitch चैट जहाँ हर स्पैनिश मैसेज के नीचे उसका अंग्रेज़ी अनुवाद है, और लिस्ट के ऊपर एक्सटेंशन की स्टेटस बार" width="360"> | <img src="../../screenshots/popup.png" alt="एक्सटेंशन का पॉपअप: टारगेट भाषा, दिखाने का तरीका, कंपोज़ प्रीव्यू की सेटिंग और सेवाओं की चेन" width="360"> |

| भेजने से पहले, जो तुम लिखते हो | भाषा चुनो, या उसे खुद चुनने दो |
|---|---|
| <img src="../../screenshots/compose.png" alt="कंपोज़ बॉक्स में एक अंग्रेज़ी मैसेज, और उसके ऊपर प्रीव्यू जो वो स्पैनिश वर्शन दिखाता है जो भेजा जाएगा" width="360"> | <img src="../../screenshots/languages.png" alt="भाषाओं के झंडों और नामों का सर्च हो सकने वाला ग्रिड, जिसमें सबसे पहले चैनल की अपनी भाषा है" width="360"> |

<sub>शिप किए गए बिल्ड से लिया गया, एक ऐसे चैट रूम में जिसे ये रिपॉज़िटरी खुद बनाती है: यूज़रनेम और मैसेज
काल्पनिक हैं और अनुवाद लोकल जवाब देते हैं, इसलिए इस पेज पर किसी असली इंसान का हैंडल नहीं है।</sub>

## इंस्टॉल

अपने ब्राउज़र की zip [Releases](https://github.com/kilworks/twitch-chat-translator/releases/latest) से डाउनलोड करो और अनज़िप कर लो।

- Chrome, Brave, Edge (`…-chromium.zip`): `chrome://extensions` खोलो, Developer mode ऑन करो, Load unpacked पर क्लिक करो, फ़ोल्डर चुनो।
- Firefox 128+ (`…-firefox.zip`): `about:debugging#/runtime/this-firefox` खोलो, Load Temporary Add-on पर क्लिक करो, `manifest.json` चुनो।
  Firefox रीस्टार्ट होने पर टेम्पररी ऐड-ऑन भूल जाता है।

इस तरह इंस्टॉल की गई कॉपी खुद अपडेट नहीं होती: नया वर्शन आने पर उसके आइकन पर बैज दिखता है, और पॉपअप
लेटेस्ट रिलीज़ का लिंक देता है।

## अनुवाद इंजन

चार सेवाएँ, एक चेन में: एक फ़ेल हो तो अगली संभाल लेती है। ऑर्डर तुम तय करते हो।

| सेवा | Key | नोट |
|---|---|---|
| Google | ज़रूरी नहीं | डिफ़ॉल्ट, बिना कुछ किए चलता है |
| DeepL | फ़्री | यूरोपीय भाषाओं पर सबसे अच्छा, [फ़्री key](https://www.deepl.com/pro-api) |
| MyMemory | ज़रूरी नहीं | बैकअप |
| Lingva | ज़रूरी नहीं | बैकअप, पब्लिक इंस्टेंस पर, जब तक तुम इसे अपने इंस्टेंस पर न लगाओ |

Chromium के बिल्ट-इन ट्रांसलेटर को न नेटवर्क चाहिए न कोटा। Chrome और Edge 138 और उसके बाद के वर्शन में ये मिल सकता है,
हालाँकि हर कॉपी में नहीं मिलता, और हर भाषा-जोड़ी का मॉडल एक बार डाउनलोड करना पड़ता है, बार से एक क्लिक में।
Firefox में ये नहीं है। जहाँ भी ये नहीं है, क्लाउड चेन संभाल लेती है और कुछ नहीं टूटता।

## सेटिंग

चैट बार में गियर पर क्लिक करो, या एक्सटेंशन आइकन पर राइट-क्लिक करके Options चुनो।

- **अनुवाद सेवाएँ**: इंजन का ऑर्डर, तुम्हारी DeepL key, और मोड: पहले डिवाइस, पहले क्लाउड, या सिर्फ़ डिवाइस
- **डिस्प्ले**: अनुवाद की भाषा, दिखाने का तरीका, मूल टेक्स्ट और भाषा बैज, टेक्स्ट का साइज़, लाइनों के बीच
  की जगह, फ़ॉन्ट, ऐक्सेंट रंग, चैट थीम, लिखने का प्रीव्यू और उस पर क्लिक करने से क्या होता है
- **फ़िल्टर**: बॉट, यूज़र, चैनल, कीवर्ड, सोर्स भाषाएँ, और बदलावों की एक शब्दावली
- **एडवांस्ड**: कैश का साइज़ और अवधि, एक साथ होने वाले रिक्वेस्ट, हर चैनल की रेट लिमिट, बैकअप और
  रिस्टोर
- **गतिविधि**: कितने मैसेज ट्रांसलेट हुए, कैश हिट, चैट में दिखी हर भाषा, और आख़िरी 50 लाइनों में से
  हर एक क्यों ट्रांसलेट हुई या छोड़ दी गई
- **कीबोर्ड**: Alt+Shift+T चैट ट्रांसलेशन ऑन या ऑफ़ करता है (Alt+T Twitch का थिएटर मोड है), Alt+W लिखने का प्रीव्यू। दोनों को
  ब्राउज़र के एक्सटेंशन शॉर्टकट में बदला जा सकता है
- चैट के एक्शन बार में, मैसेज बॉक्स के नीचे, भाषा का बटन: एक क्लिक से उन भाषाओं की लिस्ट खुलती है जिनमें तुम लिखते हो,
  टाइप करने पर वो फ़िल्टर हो जाती है। चैट के ऊपर वाला वो भाषा तय करता है जिसमें तुम पढ़ते हो

## सपोर्टेड भाषाएँ

अंग्रेज़ी · फ़्रेंच · स्पैनिश · पुर्तगाली · पुर्तगाली (ब्राज़ील) · जर्मन · इटैलियन · डच · पोलिश · स्वीडिश · चेक · स्लोवाक · रोमानियन · रूसी · यूक्रेनी · तुर्की · अरबी · हिब्रू · जापानी · कोरियन · चीनी (सरल) · चीनी (पारंपरिक) · थाई · वियतनामी · इंडोनेशियाई · हिन्दी · फ़िनिश · नॉर्वेजियन · डैनिश · ग्रीक · हंगेरियन · बुल्गारियन · कैटलन · स्लोवेनियन · एस्टोनियन · लिथुआनियन · लातवियन · फ़ारसी · बांग्ला · तमिल · मलय · फ़िलिपीनो · कैंटोनीज़

चैट इनमें से किसी भी भाषा में ट्रांसलेट होती है, और एक्सटेंशन का अपना इंटरफ़ेस भी हर भाषा में है।

## प्राइवेसी

कोई अकाउंट नहीं है और एक्सटेंशन मेरे किसी सर्वर से संपर्क नहीं करता। अगर आप इसे हटाते हैं, तो एक पेज इसकी वजह पूछता है: जवाब देना वैकल्पिक और गुमनाम है। जब तक आप Google Analytics (इस्तेमाल किए गए इंजन, त्रुटियां, गति, आपके संदेश, नाम या चैनल कभी नहीं) को भेजे जाने वाले दैनिक अनाम गिनती का विकल्प नहीं चुनते, तब तक कोई एनालिटिक्स नहीं है। चैट मैसेज, और कंपोज़ प्रीव्यू चालू होने पर तुम्हारा ड्राफ़्ट, सिर्फ़ उसी अनुवाद सेवा के पास जाते हैं जो तुमने
चुनी है, और कहीं नहीं, और डिवाइस मोड में तो वहाँ भी नहीं। चैनल की भाषा जानने के लिए ये Twitch से चैनल की प्रसारण भाषा और id पूछता है, और इमोट नामों को अनुवाद से बाहर रखने के लिए 7TV, BetterTTV और FrankerFaceZ से चैनल के इमोट नाम पूछता है, जिससे उन्हें उस चैनल की id पता चलती है और कुछ नहीं। स्टोर से इंस्टॉल की गई कॉपी कोई और
रिक्वेस्ट नहीं करती। हाथ से इंस्टॉल की गई कॉपी GitHub से सबसे नए रिलीज़ का टैग पूछती है, ज़्यादा से
ज़्यादा हर छह घंटे में एक बार, ये जानने के लिए कि अपडेट बैज दिखाना है या नहीं।
[ब्योरा](../../PRIVACY.md)

## FAQ

**मैसेज ट्रांसलेट नहीं हो रहे।**
सेटिंग में गतिविधि टैब खोलो और "फ़ैसले पढ़ें" (Read decisions) दबाओ: ये आख़िरी 50 लाइनें दिखाता है और
बताता है कि हर एक क्यों ट्रांसलेट हुई या छोड़ दी गई। ज़्यादातर छूटी हुई लाइनें जानबूझकर छोड़ी जाती हैं: एक ही यूज़र का
खुद को दोहराना, बहुत छोटी लाइनें, सिर्फ़ इमोजी या हँसी, या पहले से पढ़ने की भाषा में। अगर टैब में कुछ भी नहीं दिख रहा, तो
एक्सटेंशन को चैट दिख ही नहीं रही: प्लीज़ एक issue खोलो।

**बैंगनी बार गायब हो गई।**
पेज रिफ़्रेश करो। फिर हो तो चैनल और जो तुमने उससे पहले किया था, उसके साथ एक
[issue](https://github.com/kilworks/twitch-chat-translator/issues) खोलो।

**बेहतर अनुवाद कैसे मिलें?**
सेटिंग में एक फ़्री DeepL key जोड़ दो। DeepL सिर्फ़ उन
भाषा-जोड़ियों पर खर्च होता है जहाँ वो फ़्री इंजनों से बेहतर है।

**कौन-सा डिस्प्ले स्टाइल इस्तेमाल करूँ?**
मैसेज के नीचे वाला। बाकी तीन भी चलते हैं, पर उन पर अभी काम चल रहा है।

**क्या मैं एक्सटेंशन अपनी भाषा में इस्तेमाल कर सकता हूँ?**
हाँ। ये तुम्हारे ब्राउज़र की भाषा फ़ॉलो करता है, और सेटिंग के ऊपर वाला मेन्यू इसे 43 में से किसी भी
भाषा में बदल देता है।

**क्या ये 7TV, BTTV और FFZ के साथ चलता है?**
हाँ, उनमें से किसी के साथ या किसी के भी बिना। उनके इमोट नाम अनुवाद से बाहर रहते हैं।

**क्या ये VOD और क्लिप पर चलता है?**
हाँ, ठीक वैसे ही जैसे लाइव स्ट्रीम पर।

**Twitch के अपडेट के बाद ये टूट गया।**
Twitch कभी-कभी अपनी चैट बनाने का तरीका बदल देता है। एक [issue](https://github.com/kilworks/twitch-chat-translator/issues)
खोलो, पैच आ जाएगा।

**क्या ये Twitch ने बनाया है?**
नहीं। ये एक इंडिपेंडेंट सोर्स-अवेलेबल प्रोजेक्ट है, Twitch से इसका कोई लेना-देना नहीं।

## नया क्या है

1.0.0 में, Twitch के लिए पहली रिलीज़:

- Twitch चैट को उसके तीनों रूपों में पढ़ता है: Twitch की अपनी लिस्ट (BTTV और FFZ के साथ भी), 7TV की लिस्ट, और VOD और क्लिप रीप्ले, पॉपआउट, एम्बेड, मॉडरेटर व्यू, स्ट्रीम मैनेजर और मोबाइल में
- अनुवाद को मैसेज बॉक्स में लिखता है, इमोट शब्दों की तरह बने रहते हैं, और चैनल के 7TV, BTTV और FFZ सेट के इमोट नाम कभी ट्रांसलेट नहीं करता
- चैनल की भाषा Twitch से आती है, हटाए गए मैसेज का अनुवाद भी हट जाता है, और लुक बैंगनी है जो Twitch की डार्क या लाइट चैट को फ़ॉलो करता है
- Alt+Shift+T अनुवाद ऑन या ऑफ़ करता है, Tab अनुवाद तभी डालता है जब 7TV या BTTV ने अभी इमोट पूरा न किया हो, और भाषा का बटन मैसेज बॉक्स के नीचे के एक्शन बार में है

हर रिलीज़, क्या बदला और उसके पीछे की नाप-जोख के साथ:
[Releases](https://github.com/kilworks/twitch-chat-translator/releases) और [CHANGELOG.md](../../CHANGELOG.md)।

## डेवलपमेंट

```bash
git clone https://github.com/kilworks/twitch-chat-translator.git
cd twitch-chat-translator
npm ci
npm run release:check    # typecheck, lint, unit tests, build: the gate every package goes through
npm run build:firefox    # Firefox build, same dist/ folder
npm run package:all      # both zips, in release/
npm run dev              # HMR
```

बिल्ड रीप्रोड्यूसिबल हैं: एक ही कमिट किसी भी मशीन पर बाइट-दर-बाइट एक जैसी zip देता है, जिसे टैग का
`git archive` एक खाली फ़ोल्डर में बनाकर और हैश मिलाकर चेक किया जाता है।

यूनिट टेस्ट के अलावा, ऑफ़लाइन गेट बने हुए एक्सटेंशन को असली ब्राउज़र में लोड करते हैं, उसे चलाते हैं
और जाँचते हैं कि वो क्या करता है, पेज लोकल सर्व होता है और ट्रांसलेशन इंजन का जवाब भी लोकल आता है।
इनके लिए Playwright चाहिए, जो जानबूझकर डिपेंडेंसी नहीं है: `UX_KIT` को ऐसे फ़ोल्डर पर पॉइंट करो जिसके
`node_modules` में वो हो, या `npm i -D playwright` चलाओ।

```bash
node test/e2e/run-gates.mjs --headless                  # all the offline gates, no window
node test/e2e/store-shots-fixture.mjs --lang=ja         # the store screenshots, in one listing language
node test/e2e/store-shots-fixture.mjs --gif             # English store screenshots, the README images and this GIF
```

इंटरफ़ेस की स्ट्रिंग `src/shared/i18n/` में हैं (पॉपअप और ऑप्शन, अंग्रेज़ी टेक्स्ट को key बनाकर) और
`src/content/i18n/` में (चैट बार, id को key बनाकर और अंग्रेज़ी टेक्स्ट फ़ॉलबैक के तौर पर), हर भाषा की एक
फ़ाइल; टेस्ट हर फ़ाइल से पूरे key सेट की माँग करते हैं। स्टोर के टेक्स्ट [store/](../../store/) में हैं, और
रिलीज़ मतलब एक वर्शन टैग: CI उसे बनाता है, चेक करता है और दोनों स्टोर पर पब्लिश करता है।

स्टैक: Manifest V3, Vite, TypeScript, Preact, Tailwind।

## जुड़े हुए प्रोजेक्ट

- [Kick Chat Translator](https://chromewebstore.google.com/detail/kick-chat-translator/nkkjmbkmacbdkboijmnhjnblcaiclhni) ([Firefox](https://addons.mozilla.org/firefox/addon/kick-chat-translator/)), Kick चैट के लिए वही ट्रांसलेटर, उसी लेखक का

## लाइसेंस

[MITNC-1.0](../../LICENSE)। Twitch से कोई संबंध नहीं।
