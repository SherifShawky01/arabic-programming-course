/* ===== outside links: every URL here was checked on 2026-11-17 (YouTube oEmbed / HTTP 200) ===== */
const YT = id => 'https://www.youtube.com/watch?v=' + id;
const LINKS = {
  arProg: { kind: 'v', ar: 'يعني ايه برمجة ولغة برمجة وكود؟ (4 دقائق)', en: 'What is programming? In Arabic (4 min)', url: YT('-5RfI6JvWvs'), by: 'Elzero Web School · عربي' },
  schools: { kind: 'v', ar: 'لماذا يتعلّم الجميع البرمجة؟ (6 دقائق)', en: 'What Most Schools Don’t Teach (6 min)', url: YT('nKIu9yen5nc'), by: 'Code.org · English' },
  howcomp: { kind: 'v', ar: 'ما الذي يجعل الكمبيوتر كمبيوتراً؟ (5 دقائق)', en: 'What Makes a Computer, a Computer? (5 min)', url: YT('mCq8-xTH7jA'), by: 'Code.org · English' },
  inside: { kind: 'v', ar: 'داخل حاسوبك (4 دقائق)', en: 'Inside your computer (4 min)', url: YT('AkFi90lZmXA'), by: 'TED-Ed · English' },
  binary: { kind: 'v', ar: 'كيف يعمل النظام الثنائي بالضبط؟ (5 دقائق)', en: 'How exactly does binary code work? (5 min)', url: YT('wgbV6DLVezo'), by: 'TED-Ed · English' },
  arKhw: { kind: 'v', ar: 'قصة الخوارزمي، مؤسس علم الجبر (7 دقائق)', en: 'The story of al-Khwarizmi, in Arabic (7 min)', url: YT('nCJpVRSqD9Y'), by: 'الجزيرة · عربي' },
  blockly: { kind: 'p', ar: 'مستويات أكثر: متاهة Blockly', en: 'More levels: Blockly Maze', url: 'https://blockly.games/maze?lang=ar', by: 'Blockly Games · عربي' },
  hoc: { kind: 'p', ar: 'ساعة البرمجة: المتاهة الكلاسيكية', en: 'Hour of Code: Classic Maze', url: 'https://studio.code.org/ar/hoc/1', by: 'Code.org · عربي' },
  arHtml: { kind: 'v', ar: 'أول مشروع وأول صفحة HTML (9 دقائق)', en: 'First project and first HTML page, in Arabic (9 min)', url: YT('QG5aEmS9Fu0'), by: 'Elzero Web School · عربي' },
  net5: { kind: 'v', ar: 'كيف يعمل الإنترنت في 5 دقائق', en: 'How the Internet Works in 5 Minutes', url: YT('7_LPdttKXPc'), by: 'Aaron Titus · English' },
  arSite: { kind: 'v', ar: 'كيف تعمل مواقع الويب (9 دقائق)', en: 'How websites work, in Arabic (9 min)', url: YT('a1jSDxrb0tw'), by: 'أكاديمية حسوب · عربي' },
  cables: { kind: 'p', ar: 'خريطة كابلات الإنترنت في قاع البحر', en: 'Map of the undersea internet cables', url: 'https://www.submarinecablemap.com/', by: 'submarinecablemap.com' },
  firstweb: { kind: 'p', ar: 'أول موقع في التاريخ ما زال يعمل', en: 'The first website ever is still online', url: 'https://info.cern.ch/hypertext/WWW/TheProject.html', by: 'CERN · 1991' },
  arFB: { kind: 'v', ar: 'كيف تعمل المواقع من Frontend إلى Backend (8 دقائق)', en: 'From front end to back end, in Arabic (8 min)', url: YT('JSAn4ZEobL8'), by: 'أكاديمية ترميز · عربي' },
  froggy: { kind: 'p', ar: 'Flexbox Froggy: تعلّم CSS مع الضفادع', en: 'Flexbox Froggy: learn CSS with frogs', url: 'https://flexboxfroggy.com/#ar', by: 'flexboxfroggy.com · عربي' },
  hacker: { kind: 'p', ar: 'Hacker Typer: اكتب كأنك في فيلم', en: 'Hacker Typer: type like you are in a film', url: 'https://hackertyper.net', by: 'hackertyper.net · للمتعة' },
};
