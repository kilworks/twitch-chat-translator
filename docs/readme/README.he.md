<div align="center">

<img src="../../public/icons/icon128.png" alt="" width="80" height="80">

# Twitch Chat Translator

קרא את הצ'אט של כל שידור ב-Twitch בשפה שלך, והגב בשפה של הערוץ.<br>
חינם, בלי חשבון, בלי שום הגדרה. 43 שפות, בצ'אט ובתוסף עצמו.

[![Add to Chrome, Brave or Edge](https://img.shields.io/badge/Add_to-Chrome%2C_Brave%2C_Edge-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Add to Firefox](https://img.shields.io/badge/Add_to-Firefox-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![Join the Discord](https://img.shields.io/badge/Join_the-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/xM2C33PkmR)

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/cbfmiinjkceibkpdodaegnmpbeiempib?label=Chrome%20Web%20Store&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Chrome users](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkilworks%2Ftwitch-chat-translator%2Fstats%2Fusers.json&label=users&color=9146ff)](https://chromewebstore.google.com/detail/twitch-chat-translator/cbfmiinjkceibkpdodaegnmpbeiempib)
[![Firefox Add-on](https://img.shields.io/amo/v/twitch-chat-translator-pkkls?label=Firefox%20Add-on&color=9146ff)](https://addons.mozilla.org/firefox/addon/twitch-chat-translator-pkkls/)
[![CI](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/kilworks/twitch-chat-translator/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/kilworks/twitch-chat-translator/badge)](https://scorecard.dev/viewer/?uri=github.com/kilworks/twitch-chat-translator)
[![MITNC-1.0](https://img.shields.io/badge/license-MITNC--1.0-blue.svg)](../../LICENSE)

[English](../../README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Portugal)](README.pt-PT.md) · [Português (Brasil)](README.pt-BR.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Svenska](README.sv.md) · [Čeština](README.cs.md) · [Slovenčina](README.sk.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [ไทย](README.th.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md) · [हिन्दी](README.hi.md) · [Suomi](README.fi.md) · [Norsk](README.no.md) · [Dansk](README.da.md) · [Ελληνικά](README.el.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Català](README.ca.md) · [Slovenščina](README.sl.md) · [Eesti](README.et.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [தமிழ்](README.ta.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [粵語](README.yue.md)

<img src="../../screenshots/demo.gif" alt="הודעות צ'אט בספרדית מגיעות אחת אחרי השנייה, ומתחת לכל אחת התרגום שלה לאנגלית. אחר כך נכתבת תגובה באנגלית, מעל תיבת הצ'אט מופיעה תצוגה מקדימה בספרדית, ו-Tab מחליף אותה" width="360">

</div>

<div dir="rtl">

## איך זה עובד

1. התקן אותה ופתח כל שידור ב-Twitch. פס סגול בראש הצ'אט מראה שהיא פעילה.
2. כל הודעה מקבלת את התרגום שלה ממש מתחתיה, ברגע שהיא מגיעה, בשפת הדפדפן שלך. גם בשידורים חיים, גם
   בהקלטות VOD וגם בקליפים.
3. כתוב תגובה בשפה שלך. תצוגה מקדימה מעל תיבת הצ'אט מראה אותה בשפת הערוץ: לחץ על Tab או על התצוגה עצמה,
   והגרסה הזו תחליף את מה שכתבת.

שפת הערוץ היא זו שהסטרימר הגדיר ב-Twitch, אז אין מה להגדיר. אפשר לשנות את שתי השפות בהגדרות, ואפשר לזכור את שפת
הקריאה לכל ערוץ בנפרד.

אם אתה מריץ גם 7TV או BTTV, הם משתמשים ב-Tab כדי להשלים אימוט. אז Tab משלים קודם את האימוט, ומכניס את התרגום
רק כשלא היה מה להשלים. Ctrl/Cmd+Enter ולחיצה תמיד מכניסים אותו.

## מה מקבלים

- **43 שפות**, כולל שפות שנכתבות מימין לשמאל (ערבית, עברית, פרסית), עם גרסאות אזוריות נפרדות
  (פורטוגזית של ברזיל ושל פורטוגל, סינית מפושטת ומסורתית, קנטונזית)
- **בכל מקום שיש בו צ'אט**: צ'אט חי, חלון נפרד, הטמעה, תצוגת מנחה, מנהל השידור, הקלטות VOD וקליפים, ב-www.twitch.tv,
  ב-m.twitch.tv וב-dashboard.twitch.tv, עם 7TV, BTTV ו-FFZ או בלעדיהם
- **גם התוסף מדבר אותן**: ההגדרות, החלון הקופץ והסרגל בצ'אט בכל 43 השפות, ובוחרים אותן מתפריט עם דגלים
- **חינם מההתחלה** עם Google Translate. הוסף מפתח DeepL חינמי משלך לתרגום טוב יותר של שפות אירופיות;
  MyMemory ו-Lingva נכנסים לתמונה כשמנוע נכשל
- **תרגום על המכשיר** ב-Chrome וב-Edge, כשהדפדפן מציע אותו: בלי רשת, בלי מכסה, והטקסט לא עוזב את
  המחשב שלך
- **מסננים**: דלג על בוטים, השתק משתמשים או ערוצים, הסתר שורות שמכילות מילה מסוימת, תרגם רק את השפות
  שבחרת
- **בנוי לצ'אטים מהירים**: שמות האימוטים מהסטים של הערוץ ב-7TV, ב-BTTV וב-FFZ אף פעם לא מתורגמים, גם אם אתה
  לא מריץ את התוספים האלה, קישורים ואזכורי @ מופרדים לפני ששולחים משהו, מילון לשמות שהמנועים מעוותים,
  מטמון תרגומים
- **ארבעה סגנונות תצוגה**: מתחת להודעה, באותה שורה, במקומה, או רק במעבר עכבר
- **השהה ערוץ אחד** מסרגל הצ'אט בלי לעצור את האחרים. החלפת ערוץ או עדכון התוסף משאירים את הלשוניות
  הפתוחות מתרגמות, בלי לרענן
- **מודע לניהול**: הודעה שמנחה מחק, או שהשהיה או חסימה הסירו, מאבדת גם את התרגום שלה
- **נראה כמו Twitch**: סגול, ועוקב אחרי ערכת הנושא הכהה או הבהירה של הצ'אט עצמו, אלא אם בחרת אחרת
- Chrome, Brave, Edge ו-Firefox

| הצ'אט, מתורגם תוך כדי גלילה | החלון הקופץ של סרגל הכלים |
|---|---|
| <img src="../../screenshots/chat.png" alt="צ'אט של Twitch שבו מתחת לכל הודעה בספרדית מופיע התרגום שלה לאנגלית, עם סרגל המצב של התוסף מעל הרשימה" width="360"> | <img src="../../screenshots/popup.png" alt="החלון הקופץ של התוסף עם שפת היעד, סגנון התצוגה, הגדרת התצוגה המקדימה של הודעה ושרשרת השירותים" width="360"> |

| מה שאתה כותב, לפני השליחה | בחר שפה, או תן לתוסף לבחור |
|---|---|
| <img src="../../screenshots/compose.png" alt="תיבת הכתיבה עם הודעה באנגלית, ומעליה תצוגה מקדימה של הגרסה בספרדית שתישלח" width="360"> | <img src="../../screenshots/languages.png" alt="רשת דגלים ושמות שפות עם חיפוש, כשהשפה של הערוץ מופיעה ראשונה" width="360"> |

<sub>צולם מהגרסה שפורסמה, בחדר צ'אט שהמאגר הזה ממציא: שמות המשתמשים וההודעות בדויים והתרגומים נענים
מקומית, כך שאף משתמש אמיתי לא מופיע בדף הזה.</sub>

## התקנה

הורד את קובץ ה-zip המתאים לדפדפן שלך מ-[Releases](https://github.com/kilworks/twitch-chat-translator/releases/latest) וחלץ אותו.

- Chrome, Brave, Edge (`…-chromium.zip`): פתח את `chrome://extensions`, הפעל מצב מפתח, לחץ על טען פריט נעול (Load unpacked) ובחר את התיקייה.
- Firefox 128+ (`…-firefox.zip`): פתח את `about:debugging#/runtime/this-firefox`, לחץ על טען תוסף זמני (Load Temporary Add-on) ובחר את `manifest.json`.
  Firefox שוכח תוסף זמני כשהוא מופעל מחדש.

עותק שהותקן כך לא מתעדכן לבד: על הסמל שלו מופיע תג כשיוצאת גרסה חדשה יותר, והחלון הקופץ מקשר לגרסה האחרונה.

## מנועי תרגום

ארבעה שירותים בשרשרת: כשאחד נכשל, הבא בתור נכנס במקומו. את הסדר אתה קובע.

| שירות | מפתח | הערה |
|---|---|---|
| Google | אין | ברירת המחדל, עובד מיד |
| DeepL | חינם | הטוב ביותר בשפות אירופיות, [מפתח חינמי](https://www.deepl.com/pro-api) |
| MyMemory | אין | גיבוי |
| Lingva | אין | גיבוי, על שרת ציבורי אלא אם תכוון אותו לשרת שלך |

המתרגם המובנה של Chromium לא צריך רשת ולא צריך מכסה. Chrome ו-Edge מגרסה 138 ואילך יכולים להציע אותו, אם כי לא כל
עותק מציע, וכל צמד שפות צריך להוריד את המודל שלו פעם אחת, בלחיצה אחת מהסרגל. ל-Firefox אין אותו. איפה
שהוא חסר, שרשרת הענן נכנסת במקומו ושום דבר לא נשבר.

## הגדרות

לחץ על גלגל השיניים בסרגל הצ'אט, או לחץ קליק ימני על סמל התוסף ובחר אפשרויות.

- **שירותים**: סדר המנועים, מפתח ה-DeepL שלך והמצב: קודם על המכשיר, קודם בענן, או רק על המכשיר
- **תצוגה**: שפת יעד, סגנון תצוגה, טקסט מקורי ותג שפה, גודל טקסט, מרווח שורות, גופן, צבע הדגשה, ערכת נושא
  לצ'אט, התצוגה המקדימה של הודעה ומה קורה כשלוחצים עליה
- **מסננים**: בוטים, משתמשים, ערוצים, מילות מפתח, שפות מקור ומילון של החלפות
- **מתקדם**: גודל המטמון ותוקפו, בקשות במקביל, הגבלה לכל ערוץ, גיבוי ושחזור
- **פעילות**: הודעות שתורגמו, פגיעות במטמון, כל שפה שנראתה בצ'אט, ולמה כל אחת מ-50 השורות האחרונות
  תורגמה או לא
- **מקלדת**: Alt+Shift+T מפעיל או מכבה את תרגום הצ'אט (Alt+T הוא מצב התיאטרון של Twitch), Alt+W את התצוגה
  המקדימה של הודעה. אפשר להגדיר את שניהם מחדש בקיצורי התוספים של הדפדפן
- כפתור השפה בסרגל הפעולות של הצ'אט, מתחת לתיבת ההודעה: לחיצה אחת פותחת את רשימת השפות שאתה כותב בהן,
  והקלדה מסננת אותה. הכפתור שבראש הצ'אט קובע את השפה שבה אתה קורא

## שפות נתמכות

אנגלית · צרפתית · ספרדית · פורטוגזית · פורטוגזית (ברזיל) · גרמנית · איטלקית · הולנדית · פולנית · שוודית · צ'כית · סלובקית · רומנית · רוסית · אוקראינית · טורקית · ערבית · עברית · יפנית · קוריאנית · סינית (מפושטת) · סינית (מסורתית) · תאית · וייטנאמית · אינדונזית · הינדי · פינית · נורווגית · דנית · יוונית · הונגרית · בולגרית · קטלאנית · סלובנית · אסטונית · ליטאית · לטבית · פרסית · בנגלית · טמילית · מלאית · פיליפינית · קנטונזית

אפשר לתרגם את הצ'אט לכל אחת מהן, וגם הממשק של התוסף עצמו זמין בכולן.

## פרטיות

אין חשבון, והתוסף לא מתקשר עם שום שרת שלי. אם תסיר אותו, דף ישאל למה: התשובה היא רשות ואנונימית. אין ניתוחים אלא אם כן תצטרף לספירה אנונימית יומית שנשלחת ל-Google Analytics (מנועי שימוש, שגיאות, מהירות, אף פעם לא ההודעות, השמות או הערוצים שלך). הודעות הצ'אט, והטיוטה שלך כשהתצוגה המקדימה של הודעה פועלת, הולכות לשירות התרגום שבחרת ולשום מקום אחר, ובמצב על
המכשיר אפילו לא לשם. כדי לדעת מה שפת הערוץ היא שואלת את Twitch מה שפת השידור והמזהה של הערוץ, וכדי להרחיק שמות
אימוטים מהתרגומים היא שואלת את 7TV, את BetterTTV ואת FrankerFaceZ מהם שמות האימוטים של הערוץ, וזה מגלה להם את
המזהה של הערוץ ושום דבר אחר. עותק שהותקן מחנות לא שולח שום בקשה אחרת. עותק שהותקן ידנית שואל את GitHub מה תג
הגרסה האחרון, לכל היותר פעם בשש שעות, כדי לדעת אם להציג את תג העדכון. [פרטים](../../PRIVACY.md)

## שאלות נפוצות

**ההודעות לא מתורגמות.**
פתח את הלשונית פעילות בהגדרות ולחץ על "קרא החלטות": היא מציגה את 50 השורות האחרונות ואומרת למה כל אחת
תורגמה או לא. רוב השורות שדולגו דולגו בכוונה: אותו משתמש שחוזר על עצמו, שורות קצרות מדי, רק אימוג'י או צחוק, או שורות
שכבר בשפת הקריאה. אם הלשונית לא מציגה כלום, התוסף
לא רואה את הצ'אט: פתח דיווח.

**הפס הסגול נעלם.**
רענן את הדף. אם זה קורה שוב, פתח [דיווח](https://github.com/kilworks/twitch-chat-translator/issues)
עם שם הערוץ ומה שעשית לפני כן.

**איך מקבלים תרגומים טובים יותר?**
הוסף מפתח DeepL חינמי בהגדרות. DeepL נצרך רק בצמדי השפות
שבהם הוא עדיף על המנועים החינמיים.

**באיזה סגנון תצוגה כדאי להשתמש?**
מתחת להודעה. שלושת האחרים עובדים, ועדיין מכוונים אותם.

**אפשר להשתמש בתוסף בשפה שלי?**
כן. הוא עוקב אחרי שפת הדפדפן שלך, והתפריט בראש ההגדרות מחליף אותה לכל אחת מ-43 השפות.

**זה עובד עם 7TV, BTTV ו-FFZ?**
כן, עם כל אחד מהם או בלעדיהם. שמות האימוטים שלהם לא נכנסים לתרגומים.

**זה עובד בהקלטות VOD ובקליפים?**
כן, בדיוק כמו בשידורים חיים.

**זה נשבר אחרי עדכון של Twitch.**
לפעמים Twitch משנה את האופן שבו הצ'אט שלה בנוי. פתח [דיווח](https://github.com/kilworks/twitch-chat-translator/issues)
וזה יתוקן.

**זה של Twitch?**
לא. זה פרויקט עצמאי עם קוד מקור זמין, שאין לו קשר ל-Twitch.

## מה חדש

בגרסה 1.0.0, הגרסה הראשונה ל-Twitch:

- קורא את הצ'אט של Twitch בשלוש צורותיו: הרשימה של Twitch עצמה (גם עם BTTV ו-FFZ), הרשימה של 7TV, והקלטות VOD וקליפים, בחלון נפרד, בהטמעה, בתצוגת מנחה, במנהל השידור ובנייד
- כותב תרגומים בתיבת ההודעה עם אימוטים כמילים, ואף פעם לא מתרגם את שמות האימוטים מהסטים של הערוץ ב-7TV, ב-BTTV וב-FFZ
- שפת הערוץ מגיעה מ-Twitch, הודעה שנמחקה מאבדת גם את התרגום שלה, והמראה סגול ועוקב אחרי הצ'אט הכהה או הבהיר של Twitch
- Alt+Shift+T מפעיל או מכבה את התרגום, Tab מכניס את התרגום רק כש-7TV או BTTV לא השלימו עכשיו אימוט, וכפתור השפה נמצא בסרגל הפעולות מתחת לתיבת ההודעה

כל גרסה, עם מה ששונה בה והמדידה שמאחוריה:
[Releases](https://github.com/kilworks/twitch-chat-translator/releases) ו-[CHANGELOG.md](../../CHANGELOG.md).

## פיתוח

```bash
git clone https://github.com/kilworks/twitch-chat-translator.git
cd twitch-chat-translator
npm ci
npm run release:check    # typecheck, lint, בדיקות יחידה, build: הבדיקה שכל חבילה עוברת
npm run build:firefox    # build של Firefox, באותה תיקיית dist/
npm run package:all      # שני קובצי ה-zip, ב-release/
npm run dev              # HMR
```

ה-builds ניתנים לשחזור: אותו commit מפיק קובצי zip זהים בייט אחר בייט בכל מחשב, ונבדק על ידי בנייה של
`git archive` של התג בתיקייה ריקה והשוואת ה-hash.

מעבר לבדיקות היחידה, בדיקות offline טוענות את התוסף הבנוי לדפדפן אמיתי, מפעילות אותו ובודקות מה הוא
עושה, כשהדף ומנוע התרגום מוגשים מקומית. הן צריכות Playwright, שבכוונה אינו תלות: כוון את `UX_KIT`
לתיקייה שה-`node_modules` שלה מכיל אותו, או הרץ `npm i -D playwright`.

```bash
node test/e2e/run-gates.mjs --headless                  # כל בדיקות ה-offline, בלי חלון
node test/e2e/store-shots-fixture.mjs --lang=ja         # צילומי המסך של החנות, בשפת דף אחת
node test/e2e/store-shots-fixture.mjs --gif             # צילומי מסך של החנות באנגלית, תמונות ה-README וה-GIF הזה
```

מחרוזות הממשק נמצאות ב-`src/shared/i18n/` (החלון הקופץ והאפשרויות, ממופתחות לפי הטקסט באנגלית) וב-
`src/content/i18n/` (סרגל הצ'אט, ממופתחות לפי id כשהטקסט באנגלית משמש ברירת מחדל), קובץ אחד לכל שפה;
הבדיקות דורשות מכל קובץ את כל קבוצת המפתחות. הטקסטים של החנויות נמצאים ב-[store/](../../store/), וגרסה
היא תג גרסה: ה-CI בונה, בודק ומפרסם אותה בשתי החנויות.

Stack: Manifest V3, Vite, TypeScript, Preact, Tailwind.

## פרויקטים קשורים

- [Kick Chat Translator](https://chromewebstore.google.com/detail/kick-chat-translator/nkkjmbkmacbdkboijmnhjnblcaiclhni) ([Firefox](https://addons.mozilla.org/firefox/addon/kick-chat-translator/)), אותו מתרגם לצ'אט של Kick, מאותו מחבר

## רישיון

[MITNC-1.0](../../LICENSE). אין קשר ל-Twitch.

</div>
