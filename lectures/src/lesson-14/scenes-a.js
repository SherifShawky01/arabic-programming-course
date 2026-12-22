/* ===== lesson 14 helpers: every top-level name starts with l14 or L14, so nothing clashes with the shared files ===== */
/* plain-text messages (say, runQuiz, the dictionary): whatever sits between backticks is isolated left-to-right, so `</h1>` never turns into <h1/> */
const l14I = ckIso;
/* presenter notes are plain text too: [[ar, en], ...] with code between backticks */
const l14N = notes => notes.map(n => n.map(ckIso));
/* a term with its twin beside it: «وسم (tag)» in Arabic, «Tag (وسم)» in English */
const l14Term = (ar, en) => h('span', {}, L(ar, en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l14-en' }, '(' + L(en, ar) + ')'));
const l14Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
function l14Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
const l14Txt = (doc, sel) => ((doc.querySelector(sel) || {}).textContent || '').trim();
const l14Club = () => L('نادي الصقور', 'Falcons Club');
/* his topic site: [icon, topic ar, topic en, example title ar, example title en] */
const L14_TOPICS = [
  ['⚽', 'نادي كرة قدم', 'A football club', 'نادي الصقور', 'Falcons Club'],
  ['🚗', 'السيارات', 'Cars', 'عالم السيارات', 'The world of cars'],
  ['☕', 'القهوة', 'Coffee', 'القهوة السعودية', 'Saudi coffee'],
  ['🦅', 'الصقور', 'Falcons', 'الصقور', 'Falcons'],
  ['🎮', 'الألعاب', 'Games', 'ألعابي المفضلة', 'My favourite games'],
];
const l14Ex = () => { const t = L14_TOPICS[S.topic == null ? 0 : S.topic]; return L(t[3], t[4]); };
function l14Topics() {
  const box = h('div', { class: 'picks l14-topics' });
  const draw = () => box.replaceChildren(h('span', { class: 'hint' }, L('موضوعك:', 'Your topic:')), ...L14_TOPICS.map((t, k) => h('button', { class: 'pick' + (S.topic === k ? ' on' : ''), type: 'button', onclick: () => { S.topic = k; save(); Snd.play('pick'); draw(); } }, t[0] + ' ' + L(t[1], t[2]))));
  draw();
  return box;
}
/* the first silent mistake (stray or misordered closing tag, attribute glued to a quote) as a hint, or '' */
const l14Tags = code => ckTagHint(ckTagProblems(code)[0]);
/* "every tag that opens is closed, in order": unclosed tags first, then the silent mistakes */
const l14Closed = code => (ckUnclosed(code).length
  ? L('الوسم `<' + ckUnclosed(code)[0] + '>` مفتوح بلا إغلاق. أضف `</' + ckUnclosed(code)[0] + '>`.', 'The tag `<' + ckUnclosed(code)[0] + '>` is open with no closing tag. Add `</' + ckUnclosed(code)[0] + '>`.')
  : l14Tags(code));
/* the page skeleton, checked on the raw text. Returns the first thing that is missing or out of order, or '' when it is complete. */
function l14Skel(code) {
  /* an attribute glued to a quote would otherwise get the hint "<meta> is missing", which he can see is not true */
  const glued = ckTagProblems(code).find(p => p.kind === 'glued');
  if (glued) return ckTagHint(glued);
  const R = [
    ['doc', /^\s*(?:<!--[\s\S]*?-->\s*)*<!doctype\s+html\s*>/i, /* a comment may come before it */ L('السطر الأول دائماً: `<!DOCTYPE html>`', 'The first line is always: `<!DOCTYPE html>`')],
    ['html', /<html[\s>]/i, L('بعده افتح الصفحة كلها: `<html>`', 'Then open the whole page: `<html>`')],
    ['head', /<head\s*>/i, L('افتح رأس الصفحة: `<head>`', 'Open the head: `<head>`')],
    ['meta', /<meta\s+charset\s*=\s*(["'])utf-8\1\s*\/?>/i, () => (/<meta\s+charset\s*=\s*utf-8/i.test(code)
      ? L('ضع utf-8 بين علامتي تنصيص: `<meta charset="utf-8">`', 'Put utf-8 between quote marks: `<meta charset="utf-8">`')
      : L('داخل الرأس: `<meta charset="utf-8">` لتظهر الحروف العربية صحيحة', 'Inside the head: `<meta charset="utf-8">` so Arabic letters show correctly'))],
    ['title', /<title\s*>/i, L('داخل الرأس أيضاً: `<title>` ثم اسم الصفحة ثم `</title>`', 'Also inside the head: `<title>`, the page’s name, then `</title>`')],
    ['/title', /<\/title\s*>/i, L('أغلق اسم الصفحة: `</title>`', 'Close the page’s name: `</title>`')],
    ['/head', /<\/head\s*>/i, L('أغلق الرأس: `</head>`', 'Close the head: `</head>`')],
    ['body', /<body[\s>]/i, L('افتح جسم الصفحة: `<body>`', 'Open the body: `<body>`')],
    ['/body', /<\/body\s*>/i, L('أغلق الجسم: `</body>`', 'Close the body: `</body>`')],
    ['/html', /<\/html\s*>/i, L('آخر سطر: `</html>`', 'The last line: `</html>`')],
  ];
  const p = {};
  for (const [k, re, hint] of R) { p[k] = code.search(re); if (p[k] < 0) return typeof hint === 'function' ? hint() : hint; }
  const up = (...ks) => ks.every((k, i) => !i || p[ks[i - 1]] < p[k]);
  if (!up('doc', 'html', 'head', 'meta', '/head', 'body', '/body', '/html') || !up('head', 'title', '/title', '/head'))
    return L('الترتيب غير صحيح: `<head>` يُفتح ويُغلق أولاً، ثم `<body>`، وكلاهما داخل `<html>`.', 'The order is wrong: `<head>` opens and closes first, then `<body>`, and both sit inside `<html>`.');
  if (!/<title\s*>\s*\S[\s\S]*?<\/title\s*>/i.test(code)) return L('اكتب اسماً للصفحة بين `<title>` و `</title>`.', 'Type a name for the page between `<title>` and `</title>`.');
  return '';
}
/* an attribute of <html>, checked on the raw text: 'ok', or what is wrong:
   'none' (not there), 'quote' (no quote marks), 'value' (another value), 'space' (glued to the attribute before it) */
function l14Attr(code, name, value) {
  const tag = (code.match(/<html\b[^>]*>/i) || [''])[0];
  const m = tag.match(new RegExp('(.)' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s"\'>]*))', 'i'));
  if (!m) return 'none';
  const v = m[2] != null ? m[2] : m[3] != null ? m[3] : null;
  if (v == null) return 'quote';
  if (v.trim().toLowerCase() !== value) return 'value';
  return /\s/.test(m[1]) ? 'ok' : 'space';
}
/* the hint for l14Attr's answer (none: the station's own hint) */
function l14AttrHint(why, name, value) {
  const a = name + '="' + value + '"';
  if (why === 'quote') return L('ضع القيمة بين علامتي تنصيص: `' + a + '`', 'Put the value between quote marks: `' + a + '`');
  if (why === 'value') return L('قيمة `' + name + '` هي `' + value + '`: اكتب `' + a + '`', 'The value of `' + name + '` is `' + value + '`: type `' + a + '`');
  if (why === 'space') return L('ضع مسافة بين الخاصيتين: `lang="ar" dir="rtl"`', 'Put a space between the two attributes: `lang="ar" dir="rtl"`');
  return '';
}
/* where things sit, checked on the raw text, because the parser quietly moves misplaced code into <body>.
   '' when every visible element is between <body> and </body> and no paragraph is inside a heading; else a hint. */
function l14Place(code, doc) {
  if (doc.querySelector('h1 p, h2 p, h3 p, h4 p, h5 p, h6 p'))
    return L('فقرتك داخل العنوان. ضع المؤشر بعد `</h1>`: اضغط في المساحة الفارغة على يمين سطر العنوان، ثم Enter، ثم اضغط `<p></p>`.', 'Your paragraph is inside the heading. Put the caret after `</h1>`: tap the empty space to the right of the heading line, then Enter, then tap `<p></p>`.');
  const c = code.replace(/<!--[\s\S]*?(?:-->|$)/g, m => ' '.repeat(m.length)); /* comments do not count, offsets stay */
  const b = c.search(/<body[\s>]/i), e = c.search(/<\/body\s*>/i), hs = c.search(/<head[\s>]/i), he = c.search(/<\/head\s*>/i);
  if (b < 0 || e < 0) return ''; /* l14Skel names what is missing */
  const re = /<(h[1-6]|p|strong|em|br)[\s>/]/gi;
  let m;
  while ((m = re.exec(c))) {
    if (m.index > b && m.index < e) continue;
    const t = '`<' + m[1].toLowerCase() + '>`';
    if (hs >= 0 && m.index > hs && (he < 0 || m.index < he))
      return L('الوسم ' + t + ' داخل `<head>`، والرأس معلومات عن الصفحة فقط. مكانه بين `<body>` و `</body>`.', 'The tag ' + t + ' is inside `<head>`, and the head only holds information about the page. Its place is between `<body>` and `</body>`.');
    return L('الوسم ' + t + (m.index > e ? ' بعد `</body>`' : ' قبل `<body>`') + '. كل ما يراه الزائر مكانه بين `<body>` و `</body>`.', 'The tag ' + t + (m.index > e ? ' is after `</body>`' : ' is before `<body>`') + '. Everything the visitor sees goes between `<body>` and `</body>`.');
  }
  if (hs >= 0 && he > hs && /\S/.test(c.slice(hs, he).replace(/<title[\s\S]*?<\/title\s*>/i, '').replace(/<[^>]*>/g, '')))
    return L('في `<head>` كلام خارج `<title>`. ما يراه الزائر مكانه بين `<body>` و `</body>`.', 'There are words in `<head>` outside `<title>`. What the visitor sees goes between `<body>` and `</body>`.');
  if (/\S/.test(c.slice(e).replace(/<\/body\s*>|<\/html\s*>/gi, '')))
    return L('بعد `</body>` لا يُكتب إلا `</html>`. انقل ما كتبته هناك إلى ما قبل `</body>`.', 'After `</body>` only `</html>` comes. Move what you wrote there to before `</body>`.');
  return '';
}
/* the club page of the hook: a made-up club, so nothing real is copied */
const l14ClubPage = () => [
  '<!DOCTYPE html>', '<html lang="' + L('ar" dir="rtl', 'en') + '">', '<head>', '<meta charset="utf-8">', '<title>' + l14Club() + '</title>', '<style>',
  'body { font-family: sans-serif; margin: 0; background: #f3efe6; }', 'h1 { margin: 0; padding: 16px; background: #0b6b3a; color: white; }', 'h2, p { padding: 0 16px; }', '</style>',
  '</head>', '<body>', '<h1>' + l14Club() + ' ⚽</h1>', '<p>' + L('أهلاً بك في موقع النادي.', 'Welcome to the club’s website.') + '</p>', '<h2>' + L('المباراة القادمة', 'The next match') + '</h2>',
  '<p>' + L('الجمعة في <strong>بريدة</strong>، الساعة 8 مساءً.', 'Friday in <strong>Buraydah</strong>, at 8 pm.') + '</p>', '<!-- ' + L('آخر تحديث: فريق الموقع', 'last update: the website team') + ' -->', '</body>', '</html>',
].join('\n');

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['المرحلة الثالثة تبدأ اليوم: HTML. من الآن كل ما يبنيه يكون عن موضوعه: نادٍ، سيارات، قهوة، صقور…', 'Phase 3 starts today: HTML. From now on everything he builds is about his topic: a club, cars, coffee, falcons…'],
    ['لا كمبيوتر بعد، فكل الكتابة في محرّر التدريب داخل المحاضرة: صندوق للكود، ومفاتيح كبيرة للرموز الصعبة على الجوال، وزر «▶ شغّل» يعرض الصفحة.', 'No computer yet, so all the typing happens in the lecture’s practice editor: a code box, big keys for the symbols that are hard to find on a phone, and a “▶ Run” button that shows the page.'],
    ['قاعدة البيت: هو يكتب كل شيء بنفسه. أنت تلمّح، ولا تأخذ الجوال من يده.', 'House rule: he types everything himself. You give hints; you never take the phone from him.'],
    ['قاعدة البيت: توقّع ثم شغّل. قبل كل ضغطة على «شغّل» اسأله: ماذا سترى؟', 'House rule: predict, then run. Before every tap on “Run”, ask him: what will you see?'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = 'HTML', slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الرابعة عشرة · دبلوم برمجة الويب', 'Lecture fourteen · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً يا مازن. اليوم تبدأ مرحلة جديدة، اسمها', 'Hello, Mazen. A new phase starts today. Its name is')),
      slot,
      h('p', { class: 'w-line' }, L('اليوم تكتب أول صفحة ويب بيدك، حرفاً حرفاً، على جوالك.', 'Today you write your first web page yourself, letter by letter, on your phone.')),
      h('div', { class: 'w-promise' }, [L('🔍 ما خلف أيّ موقع', '🔍 What is behind any site'), L('📄 صفحتك الأولى', '📄 Your first page'), L('⏱ سباق الهيكل', '⏱ The skeleton race')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ابدأ الكتابة ✦', 'Start writing ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: lesson 11, lesson 10, and the restaurant of lesson 1 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 4,
  notes: [
    ['ثلاثة أسئلة: البحث الثنائي من الدرس 11، رمز القرار من الدرس 10، ومطعم الموقع من الدرس الأول. دعه يجيب وحده.', 'Three questions: binary search from lesson 11, the decision symbol from lesson 10, and the website restaurant from lesson 1. Let him answer alone.'],
    ['السؤال الثالث جسر إلى اليوم: الواجهة الأمامية هي ما يراه الزائر، ومنها نبدأ.', 'The third question is a bridge to today: the front end is what the visitor sees, and that is where we start.'],
    ['إن أخطأ فلا تشرح من جديد. التلميح الأحمر يكفي.', 'If he slips, do not re-teach. The red hint is enough.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الصفحة الأولى: ماذا بقي معك؟', 'Before the first page: what stayed with you?'), L('ثلاثة أسئلة سريعة من الدروس الماضية.', 'Three quick questions from past lessons.'));
    const QS = [
      { q: L('ما الشرط حتى يعمل البحث الثنائي (binary search)؟', 'What does binary search need in order to work?'),
        opts: [[L('أن تكون القائمة مرتّبة (sorted)', 'The list must be sorted'), true], [L('أن تكون القائمة قصيرة', 'The list must be short'), false], [L('أن تكون كل الأرقام زوجية', 'All the numbers must be even'), false]],
        ok: L('صحيح: نصف ثم نصف، وهذا لا يعمل إلا في قائمة مرتّبة.', 'Correct: half, then half again, and that only works on a sorted list.'),
        no: L('تذكّر البطاقات: متى استطعت أن ترمي نصفها دفعة واحدة؟', 'Remember the cards: when could you throw half of them away at once?') },
      { q: L('في المخطط الانسيابي (flowchart)، أيّ شكل نكتب فيه السؤال؟ اسمه رمز القرار (decision symbol).', 'In a flowchart, which shape holds a question? It is called the decision symbol.'),
        opts: [[L('◇ المعيّن', '◇ The diamond'), true], [L('▭ المستطيل', '▭ The rectangle'), false], [L('⬭ الشكل البيضاوي', '⬭ The oval'), false]],
        ok: L('نعم: المعيّن، ويخرج منه طريقان: نعم ولا.', 'Yes: the diamond, with two paths leaving it: yes and no.'),
        no: L('السؤال يصنع طريقين. أيّ شكل يخرج منه سهمان؟', 'A question makes two paths. Which shape has two arrows leaving it?') },
      { q: L('في «مطعم» الموقع من الدرس الأول: الصالة التي يراها الزبون ويطلب منها هي…', 'In the website “restaurant” from lesson 1, the dining room the customer sees and orders from is…'),
        opts: [[L('الواجهة الأمامية (front end)', 'The front end'), true], [L('الواجهة الخلفية (back end)', 'The back end'), false], [L('قاعدة البيانات (database)', 'The database'), false]],
        ok: L('صحيح. واليوم تبدأ بها: كل ما يراه الزائر في المتصفح.', 'Correct. And today you start with it: everything the visitor sees in the browser.'),
        no: L('الواجهة الخلفية هي المطبخ الذي لا يراه الزبون. فماذا يرى الزبون؟', 'The back end is the kitchen the customer never sees. So what does the customer see?') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. اليوم تترك الورق، وتكتب أول صفحة ويب.', 'Your memory is working. Today you leave the paper behind and write your first web page.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: view the source of a website ===== */
SCENES.push({ id: 'source', star: true, name: ['ماذا خلف الموقع؟', 'What is behind a site?'], mins: 7,
  notes: [
    ['قبل أن يضغط: اسأله: ماذا تتوقع أن تجد خلف الموقع؟ صوراً؟ سحراً؟ دعه يخمّن.', 'Before he taps: ask him what he expects to find behind a website. Pictures? Magic? Let him guess.'],
    ['الجملة التي تبقى: كل موقع نص كتبه شخص. بنهاية الدرس 18 سيقرأ أغلبه وحده.', 'The sentence that must stay: every website is text someone typed. By lesson 18 he will read most of it on his own.'],
    ['على الكمبيوتر: زر الفأرة الأيمن ثم «View Page Source» (أو Ctrl+U). وعلى جوال أندرويد في Chrome: يكتب `view-source:` قبل عنوان أيّ موقع. يجرّبها في البيت على موقعه المفضل.', 'On a computer: right-click, then “View Page Source” (or Ctrl+U). On an Android phone in Chrome: type `view-source:` before any site’s address. He tries it at home on his favourite site.'],
    ['النادي في الصفحة خيالي. الجزء بين `<style>` و `</style>` هو CSS: ألوان الصفحة، وهي أيضاً نص. نصل إليها في الدرس 19.', 'The club on the page is made up. The part between `<style>` and `</style>` is CSS: the page’s colours, and that is text too. We reach it in lesson 19.'],
  ],
  render(root, ctx) {
    head(root, this, L('كل موقع… نص كتبه شخص', 'Every website… is text someone typed'),
      h('span', {}, rich(L('هذه صفحة نادٍ على الجوال. اضغط `⋮` في أعلاها، ثم «عرض مصدر الصفحة»، لترى ما خلفها.', 'This is a club’s page on a phone. Tap `⋮` at its top, then “View page source”, to see what is behind it.'))));
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const QS = [
      { q: L('من كتب هذا النص؟', 'Who wrote this text?'),
        opts: [[L('شخص كتبه بيده، حرفاً حرفاً: مبرمج', 'A person typed it, letter by letter: a programmer'), true], [L('الجوال صنعه وحده', 'The phone made it by itself'), false], [L('هذه صورة ملتقطة للصفحة', 'It is a photo of the page'), false]],
        ok: L('نعم! كل موقع رأيته في حياتك نص كتبه شخص. اسمه الشيفرة المصدرية (source code).', 'Yes! Every website you have ever seen is text someone typed. It is called the source code.'),
        no: L('انظر جيداً: هذه حروف وكلمات، وكتبها شخص ما.', 'Look closely: these are letters and words, and someone wrote them.') },
      { q: L('العنوان الأخضر الكبير «' + l14Club() + ' ⚽» في الصفحة: بين أيّ وسمين كُتب في المصدر؟', 'The big green heading “' + l14Club() + ' ⚽” on the page: between which two tags is it in the source?'),
        opts: [[h('span', {}, rich('`<h1>` … `</h1>`')), true], [h('span', {}, rich('`<p>` … `</p>`')), false], [h('span', {}, rich('`<title>` … `</title>`')), false]],
        ok: l14I(L('صحيح: `<h1>` يفتح العنوان، و `</h1>` يغلقه. وهذه أول كلمات HTML تتعلّمها.', 'Correct: `<h1>` opens the heading and `</h1>` closes it. These are the first HTML words you learn.')),
        no: l14I(L('ابحث في المصدر عن السطر الذي فيه ⚽. أما `<title>` فهو اسم التبويب في المتصفح، لا العنوان داخل الصفحة.', 'Find the line with ⚽ in the source. `<title>` is the name on the browser tab, not the heading inside the page.')) },
    ];
    let started = false;
    const phone = ckPhone({ url: 'www.alsuqur.example', code: l14ClubPage(), height: 300, onSource: on => {
      if (!on || started) return;
      started = true; card.hidden = false;
      say(msg, L('كل هذا نص! الألوان والعناوين والكلام. والآن سؤالان.', 'All of it is text! The colours, the headings, the words. Now two questions.'), 'gold');
      runQuiz(ctx, card, msg, QS, (n, el) => {
        say(msg, L('بنهاية الدرس 18 ستقرأ أغلب هذا النص وحدك. واليوم تبدأ بكتابة مثله.', 'By lesson 18 you will read most of this text on your own. Today you start writing text like it.'), 'gold');
        ctx.done(el);
      });
      l14Later(ctx, () => l14Show(card), 400);
    } });
    root.append(phone.el, card, msg);
  } });

/* ===== 3 · front end, back end, full-stack ===== */
SCENES.push({ id: 'stack', star: true, name: ['أمامية وخلفية', 'Front and back'], mins: 5,
  notes: [
    ['قلها مرة واحدة لأن أسماء مواده تستعملها: الواجهة الأمامية (front end) كل ما يراه الزائر في المتصفح: HTML و CSS و JavaScript.', 'Say it once, because his course names use these words: the front end is everything the visitor sees in the browser: HTML, CSS, JavaScript.'],
    ['الواجهة الخلفية (back end) ما يعمل على الخادم ولا يراه الزائر: PHP وقاعدة البيانات. وفي خطة دبلومه اسمها «البنية التحتية».', 'The back end is what runs on the server, out of the visitor’s sight: PHP and the database. His diploma plan calls it «البنية التحتية» (infrastructure).'],
    ['المطوّر الشامل (full-stack developer) يعمل في الاثنين، وهذا ما يدرّبه عليه الدبلوم. هذه المرحلة والتي بعدها مادة «برمجة الواجهة الأمامية 1».', 'A full-stack developer does both, and that is what his diploma trains. This phase and the next are his Front End Programming 1 course.'],
  ],
  render(root, ctx) {
    head(root, this, L('أين تعيش HTML؟', 'Where does HTML live?'),
      [L('الواجهة الأمامية ', 'The front end '), h('b', { class: 'ltr gold' }, L('front end', 'الواجهة الأمامية')), L(' ما يراه الزائر في المتصفح. والواجهة الخلفية ', ' is what the visitor sees in the browser. The back end '), h('b', { class: 'ltr gold' }, L('back end', 'الواجهة الخلفية')), L(' تعمل على الخادم ولا يراها. ضع كل بطاقة في جهتها.', ' runs on the server, out of sight. Put each card on its side.')]);
    const fin = h('div', { class: 'film-quiz', hidden: true });
    sortGame(root, ctx, {
      cls: 'two',
      bins: { l14f: ['الواجهة الأمامية', 'Front end', 'ما يراه الزائر في المتصفح', 'What the visitor sees in the browser'], l14b: ['الواجهة الخلفية', 'Back end', 'يعمل على الخادم ولا يراه الزائر', 'Runs on the server, out of sight'] },
      items: [
        ['🧱', 'HTML: هيكل الصفحة', 'HTML: the page’s structure', 'l14f'],
        ['🎨', 'CSS: ألوان الصفحة وشكلها', 'CSS: the page’s colours and look', 'l14f'],
        ['⚡', 'JavaScript: أزرار تستجيب لضغطك في المتصفح', 'JavaScript: buttons that react in the browser', 'l14f'],
        ['🐘', 'PHP: يعمل على الخادم', 'PHP: runs on the server', 'l14b'],
        ['🗄️', 'قاعدة البيانات: تحفظ الحسابات والطلبات', 'The database: keeps accounts and orders', 'l14b'],
      ],
      yes: it => (it[3] === 'l14f' ? L('صحيح! واجهة أمامية: الزائر يراها.', 'Correct! Front end: the visitor sees it.') : L('صحيح! واجهة خلفية: تعمل على الخادم.', 'Correct! Back end: it runs on the server.')),
      hint: it => (it[3] === 'l14f' ? L('هذا يعمل داخل المتصفح، أمام عين الزائر.', 'This works inside the browser, in front of the visitor.') : L('هذا يعمل على الخادم (server)، والزائر لا يراه.', 'This works on the server, and the visitor never sees it.')),
      end: (card, msg) => {
        fin.hidden = false;
        fin.replaceChildren(h('p', { class: 'q-text' }, L('مطوّر يعمل في الواجهتين معاً، الأمامية والخلفية. ما اسمه؟', 'A developer who works on both sides, the front and the back. What is that called?')),
          options(shuffle([[l14Term('مطوّر شامل', 'full-stack developer'), true], [l14Term('مصمّم', 'designer'), false], [l14Term('مختبِر', 'tester'), false]]), (ok, el) => {
            if (!ok) { say(msg, L('ابحث عن الكلمة التي تعني «يعمل في كل الطبقات».', 'Look for the word that means “works on every layer”.'), 'no'); return; }
            say(msg, L('نعم: مطوّر شامل (full-stack). هذا ما يدرّبك عليه الدبلوم، وتبدأ اليوم من الواجهة الأمامية: HTML.', 'Yes: full-stack. That is what your diploma trains you for, and today you start with the front end: HTML.'), 'gold');
            ctx.done(el);
          }));
        l14Show(fin);
      },
    });
    root.append(fin);
    extras(root, ['arFB']);
  } });

/* ===== 4 · the anatomy of a tag ===== */
SCENES.push({ id: 'tag', star: true, name: ['تشريح الوسم', 'Anatomy of a tag'], mins: 5,
  notes: [
    ['HTML معناها لغة بناء هيكل الصفحة. تُبنى بالأوسمة (tags): كلمة بين `<` و `>`. والكلام بين الأوسمة هو المحتوى.', 'HTML is the language that builds a page’s structure. It is built with tags: a word between `<` and `>`. The words between the tags are the content.'],
    ['يقرأ الأسماء الإنجليزية بصوته بعد كل ضغطة: opening tag، closing tag، element.', 'He reads the English names aloud after each tap: opening tag, closing tag, element.'],
    ['شبّهها بالأقواس في الرياضيات: قوس يفتح وقوس يغلق، والمحتوى بينهما.', 'Compare it to brackets in maths: one bracket opens, one closes, and the content sits between them.'],
  ],
  render(root, ctx) {
    head(root, this, L('تشريح الوسم', 'Anatomy of a tag'),
      [h('b', { class: 'ltr gold' }, 'HTML'), L(' (لغة بناء هيكل الصفحة) تُبنى بالأوسمة ', ' (the language that builds a page’s structure) is built with tags '), h('bdi', { class: 'l14-en' }, L('(tags)', '(أوسمة)')), l14I(L(': كلمة بين `<` و `>`. اضغط ما يُطلب منك.', ': a word between < and >. Tap what you are asked for.'))]);
    const P = {
      open: ['<h1>', ['وسم الفتح', 'opening tag'], ['وسم الفتح هو القطعة الأولى، وليس فيه شرطة مائلة.', 'The opening tag is the first piece, and it has no slash.']],
      text: [l14Club(), ['المحتوى', 'content'], ['المحتوى هو الكلام بين الوسمين: ما يراه الزائر.', 'The content is the words between the two tags: what the visitor sees.']],
      close: ['</h1>', ['وسم الإغلاق', 'closing tag'], ['وسم الإغلاق فيه شرطة مائلة `/` قبل اسمه.', 'The closing tag has a slash `/` before its name.']],
    };
    const ASK = [
      ['open', ['اضغط وسم الفتح (opening tag): هو الذي يبدأ العنصر.', 'Tap the opening tag: the one that starts the element.']],
      ['close', ['اضغط وسم الإغلاق (closing tag): هو الذي ينهي العنصر.', 'Tap the closing tag: the one that ends the element.']],
      ['text', ['اضغط المحتوى: الكلام الذي يراه الزائر.', 'Tap the content: the words the visitor sees.']],
    ];
    let k = 0;
    const ask = h('p', { class: 'q-text l14-ask' }), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    const brace = h('div', { class: 'l14-brace', hidden: true }, h('i'), h('span', {}, L('الثلاثة معاً = عنصر ', 'All three together = an element '), h('bdi', { class: 'l14-en' }, L('(element)', '(عنصر)'))));
    const parts = Object.keys(P).map(id => h('button', { class: 'l14-part l14-' + id, type: 'button', onclick: e => {
      const b = e.currentTarget;
      if (k >= ASK.length || b.classList.contains('l14-on')) return;
      const want = ASK[k][0];
      if (id !== want) { replay(b, 'shake'); Snd.play('bad'); say(msg, l14I(L(...P[want][2])), 'no'); return; }
      b.classList.add('l14-on'); b.lastChild.textContent = L(P[id][1][0], P[id][1][1]) + ' · ' + L(P[id][1][1], P[id][1][0]);
      Snd.play('good'); FX.burst(...center(b), 12); k++;
      if (k < ASK.length) { ask.textContent = L(...ASK[k][1]); say(msg, L('صحيح!', 'Correct!'), 'ok'); return; }
      ask.textContent = L('وسم فتح + محتوى + وسم إغلاق.', 'An opening tag + content + a closing tag.');
      brace.hidden = false; say(msg, L('هذا هو العنصر (element): القطع الثلاث معاً.', 'That is an element: the three pieces together.'), 'ok');
      fin.hidden = false; l14Show(fin);
    } }, h('code', {}, P[id][0]), h('small', { class: 'l14-lab' }, '?')));
    fin.append(h('p', { class: 'q-text' }, L('ما الفرق بين وسم الفتح ووسم الإغلاق؟', 'What is the difference between the opening tag and the closing tag?')),
      options(shuffle([[h('span', {}, rich(L('وسم الإغلاق فيه شرطة مائلة `/` قبل اسمه', 'The closing tag has a slash `/` before its name'))), true], [L('وسم الإغلاق أكبر حجماً', 'The closing tag is bigger'), false], [L('لا فرق بينهما', 'There is no difference'), false]]), (ok, el) => {
        if (!ok) { say(msg, l14I(L('قارن `<h1>` و `</h1>` حرفاً حرفاً. أيّ حرف زائد؟', 'Compare `<h1>` and `</h1>` character by character. Which character is extra?')), 'no'); return; }
        say(msg, L('صحيح. ومعظم الأوسمة أزواج: وسم يفتح، ووسم يغلق، والمحتوى بينهما.', 'Right. Most tags come in pairs: one opens, one closes, and the content sits between them.'), 'gold');
        ctx.done(el);
      }));
    ask.textContent = L(...ASK[0][1]);
    root.append(h('div', { class: 'l14-anat' }, parts), brace, ask, msg, fin);
  } });

/* ===== 5 · the first line he types himself ===== */
SCENES.push({ id: 'first', star: true, name: ['أول سطر تكتبه', 'Your first line'], mins: 6,
  notes: [
    ['هذه أول مرة في محرّر التدريب. أره المفاتيح الكبيرة فوق الصندوق: `<` و `>` و `/` صعبة الوصول على لوحة الجوال.', 'This is his first time in the practice editor. Show him the big keys above the box: `<` and `>` and `/` are hard to reach on a phone keyboard.'],
    ['دعه يختار موضوعه (أو الموضوع الذي اختاره في الدرس الثاني). كل صفحات المرحلة عنه.', 'Let him choose his topic (or the one he chose in lesson 2). Every page in this phase is about it.'],
    ['اسأله قبل «شغّل»: كيف سيظهر العنوان؟ كبيراً؟ صغيراً؟', 'Ask before “Run”: how will the heading look? Big? Small?'],
    ['إن نسي وسم الإغلاق فالتلميح يقول له. لا تقل أنت.', 'If he forgets the closing tag, the hint tells him. You do not.'],
  ],
  render(root, ctx) {
    head(root, this, L('أول سطر تكتبه بيدك', 'The first line you write yourself'),
      h('span', {}, rich(L('اختر موضوعك، ثم اكتب اسمه عنواناً كبيراً: `<h1>` ثم الاسم ثم `</h1>`. المفاتيح الكبيرة تكتب الرموز الصعبة، و «↶» يتراجع.', 'Choose your topic, then write its name as a big heading: `<h1>`, the name, then `</h1>`. The big keys type the hard symbols, and “↶” undoes.'))));
    const ed = codeEditor({ start: '', file: 'index.html',
      goals: [
        { t: L('وسم الفتح `<h1>`', 'The opening tag `<h1>`'), ok: (d, c) => /<h1\s*>/i.test(c), hint: L('ابدأ بوسم الفتح: اضغط `<` ثم اكتب h1 ثم اضغط `>`.', 'Start with the opening tag: tap `<`, type h1, then tap `>`.') },
        { t: L('اسم موضوعك', 'Your topic’s name'), ok: d => l14Txt(d, 'h1').length >= 2, hint: () => L('اكتب اسم موضوعك بعد `<h1>`، مثل: ', 'Type your topic’s name after `<h1>`, for example: ') + l14Ex() },
        { t: L('وسم الإغلاق `</h1>`', 'The closing tag `</h1>`'), ok: (d, c) => /<\/h1\s*>/i.test(c), hint: L('أغلق العنوان: اضغط `<` ثم `/` ثم اكتب h1 ثم `>`.', 'Close the heading: tap `<`, then `/`, type h1, then `>`.') },
      ],
      check: (d, c) => { const hint = l14Tags(c); return { ok: !hint, hint }; },
      onPass: e => {
        ckSay(e.msg, L('هذا أول عنصر (element) كتبته بيدك! انظر: المتصفح جعل العنوان كبيراً وعريضاً.', 'That is the first element you wrote yourself! Look: the browser made the heading big and bold.'), 'gold');
        ctx.done(e.el);
      } });
    root.append(l14Topics(), ed.el);
  } });
