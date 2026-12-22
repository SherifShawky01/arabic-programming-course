/* ===== lesson 18 helpers: every top-level name starts with l18 or L18, so nothing clashes with the shared files ===== */
/* a term with its twin beside it: «مدقِّق الأخطاء (validator)» in Arabic, «Validator (مدقِّق الأخطاء)» in English */
const l18Term = (ar, en) => h('span', {}, L(ar, en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l18-en' }, '(' + L(en, ar) + ')'));
const l18Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
function l18Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
const l18Club = () => L('نادي الصقور', 'Falcons Club');
/* code chips inside a button or a question */
const l18C = s => h('span', {}, rich(s));
/* presenter notes are plain text: code between backticks gets the left-to-right marks */
const l18Notes = a => a.map(n => n.map(ckIso));
const l18T = el => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
/* Arabic and Persian digits become Latin digits */
const l18Num = v => String(v).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\s+/g, '');
/* "3 أخطاء" in good Arabic */
const l18Count = n => L(n === 1 ? 'خطأ واحد' : n === 2 ? 'خطآن' : n <= 10 ? n + ' أخطاء' : n + ' خطأً', n === 1 ? '1 error' : n + ' errors');
/* a whole page: the skeleton of lesson 14 around the body lines (title null = no <title>) */
const l18Page = (title, body) => ['<!DOCTYPE html>', L('<html lang="ar" dir="rtl">', '<html lang="en">'), '<head>', '<meta charset="utf-8">', title == null ? null : '<title>' + title + '</title>', '</head>', '<body>', ...body, '</body>', '</html>'].filter(x => x != null).join('\n');
/* the three links of his site, the same on every page */
const L18_PAGES = ['index.html', 'facts.html', 'ranking.html'];
const l18Words = () => ({ 'index.html': L('الرئيسية', 'Home'), 'facts.html': L('حقائق', 'Facts'), 'ranking.html': L('الترتيب', 'Table') });
const l18NavLines = () => ['<nav>', ...L18_PAGES.map((p, i) => '<a href="' + p + '">' + l18Words()[p] + '</a>' + (i < 2 ? ' ·' : '')), '</nav>'];

/* ===== the practice checker: a small validator, written here (no internet). It reports only what it can find for sure in the
   raw code, with messages that are true. The real one, validator.w3.org, words its messages its own way and finds far more.
   Each error: { at, line, en (the message, in English like the real tool), tip (what to do, in the chosen language) } ===== */
const L18_HTML = new Set(('a abbr address area article aside audio b base bdi bdo blockquote body br button canvas caption cite code col colgroup data datalist dd del details dfn dialog div dl dt em embed fieldset figcaption figure footer form '
  + 'h1 h2 h3 h4 h5 h6 head header hgroup hr html i iframe img input ins kbd label legend li link main map mark menu meta meter nav noscript object ol optgroup option output p picture pre progress q rp rt ruby '
  + 's samp script search section select slot small source span strong style sub summary sup table tbody td template textarea tfoot th thead time title tr track u ul var video wbr svg math').split(' '));
/* old tags that HTML5 made obsolete: browsers still draw them, but the checker reports them */
const L18_OLD = new Set('center font marquee big tt strike acronym frame frameset applet basefont dir'.split(' '));
/* elements whose closing tag HTML lets you leave out: never an error for the checker (closing them is still our habit, see l18Habit) */
const L18_OPT = new Set('html head body p li dt dd option optgroup tr td th thead tbody tfoot colgroup caption rt rp'.split(' '));
const L18_HEADOK = new Set('meta title link style script base noscript template'.split(' '));
const L18_PHR = new Set('h1 h2 h3 h4 h5 h6 span strong em b i u small label button code'.split(' '));      /* hold words only */
const L18_BLOCK = new Set('p div ul ol li dl table form nav header footer main section article aside figure figcaption blockquote pre hr h1 h2 h3 h4 h5 h6'.split(' '));
const L18_NONEST = { a: ['a'], form: ['form'], button: ['button'], label: ['label'], main: ['main', 'header', 'footer', 'nav', 'section', 'article', 'aside'], header: ['header', 'footer'], footer: ['header', 'footer'] };
const l18Line = (c, at) => c.slice(0, at).split('\n').length;
function l18Errors(code) {
  const c = String(code).replace(/<!--[\s\S]*?(?:-->|$)/g, m => m.replace(/[^\n]/g, ' ')), low = c.toLowerCase(), out = [];
  const add = (at, en, tip) => out.push({ at: Math.max(0, at), line: l18Line(c, Math.max(0, at)), en, tip });
  const T = n => '`<' + n + '>`', E = n => '`</' + n + '>`';
  /* 1 · the doctype, first of all (a doctype missing only its > is reported as the missing >, just below) */
  const lead = c.match(/^\s*/)[0].length;
  if (!/^<!doctype\s+html\s*(?:>|(?=<))/i.test(c.slice(lead))) add(lead, 'The page does not start with `<!DOCTYPE html>`.',
    L('الصفحة لا تبدأ بـ `<!DOCTYPE html>`. اكتبه في أول سطر، قبل كل شيء.', 'Type `<!DOCTYPE html>` on the very first line, before everything else.'));
  /* 2 · a tag missing its >: the rest of the page cannot be read for sure, so nothing else is reported until it is fixed */
  const gt = c.match(/<(?:\/?[a-zA-Z]|!doctype)[^>]*</i);
  if (gt) {
    add(gt.index, 'A `>` is missing at the end of a tag, before the next `<`.', L('ينقص `>` في آخر وسم في هذا السطر: أكمله بـ `>` قبل أن يبدأ الوسم التالي.', 'A tag on this line is missing its `>`: finish it with `>` before the next tag starts.'));
    return out;
  }
  /* 3 · a title with words, before <body> */
  const b0 = low.search(/<body[\s>]/), pre = b0 >= 0 ? c.slice(0, b0) : c, tm = pre.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i);
  if (!tm) {
    const tb = b0 >= 0 ? c.slice(b0).search(/<title\b/i) : -1;
    if (tb >= 0) add(b0 + tb, 'Element `<title>` is inside `<body>`. It belongs in `<head>`.', L('`<title>` مكتوب داخل `<body>`. مكانه داخل `<head>`، قبل `</head>`.', 'Move `<title>` inside `<head>`, before `</head>`.'));
    else add(low.search(/<head[\s>]/), 'Element `<head>` is missing a required `<title>`.', L('اكتب عنوان الصفحة داخل `<head>`: `<title>…</title>`', 'Write the page’s title inside `<head>`: `<title>…</title>`'));
  } else if (!tm[1].trim()) add(pre.indexOf(tm[0]), 'Element `<title>` must not be empty.', L('اكتب بين `<title>` و `</title>` اسماً للصفحة.', 'Write a name for the page between `<title>` and `</title>`.'));
  /* 4 · what sits in <head>, between </head> and <body>, and after </body> */
  const h0 = low.search(/<head[\s>]/), h1 = low.search(/<\/head\s*>/);
  if (h0 >= 0 && h1 > h0) {
    const base = c.indexOf('>', h0) + 1, inner = c.slice(base, h1);
    const bad = [...inner.matchAll(/<([a-zA-Z][\w-]*)[^>]*>/g)].find(m => !L18_HEADOK.has(m[1].toLowerCase()));
    if (bad) add(base + bad.index, 'Element ' + T(bad[1].toLowerCase()) + ' is inside `<head>`.', L('ما في `<head>` لا يراه الزائر. انقل ' + T(bad[1].toLowerCase()) + ' إلى داخل `<body>`.', 'The visitor never sees what is in `<head>`. Move ' + T(bad[1].toLowerCase()) + ' inside `<body>`.'));
    else if (inner.replace(/<title\b[^>]*>[\s\S]*?<\/title\s*>/gi, '').replace(/<[^>]*>/g, '').trim()) add(base, 'Text is written inside `<head>`.', L('كلام مكتوب داخل `<head>`، والزائر لا يراه. انقله إلى داخل `<body>`.', 'Words are written inside `<head>`, where the visitor never sees them. Move them inside `<body>`.'));
    const gap = c.indexOf('>', h1) + 1;
    if (b0 > gap && c.slice(gap, b0).trim()) add(gap, 'Something is written between `</head>` and `<body>`.', L('بين `</head>` و `<body>` لا يُكتب شيء. انقله إلى داخل `<body>`.', 'Nothing goes between `</head>` and `<body>`. Move it inside `<body>`.'));
  }
  const e1 = low.lastIndexOf('</body');
  if (e1 >= 0) { const after = c.indexOf('>', e1) + 1, rest = c.slice(after).replace(/<\/html\s*>/gi, ''); if (rest.trim()) add(after + rest.search(/\S/), 'Something is written after `</body>`.', L('كتبت شيئاً بعد `</body>`. كل ما يراه الزائر يُكتب قبل `</body>`.', 'You typed something after `</body>`. Everything the visitor sees goes before `</body>`.')); }
  /* 5 · tags HTML does not know, and old tags HTML5 made obsolete (the inside of <svg> and <math> has its own tags: skipped) */
  const seen = new Set(), c5 = c.replace(/<(svg|math)\b[\s\S]*?<\/\1\s*>/gi, m => m.replace(/[^\n]/g, ' '));
  for (const m of c5.matchAll(/<\/?([a-zA-Z][\w-]*)/g)) {
    const n = m[1].toLowerCase();
    if (L18_HTML.has(n) || seen.has(n)) continue;
    seen.add(n);
    if (L18_OLD.has(n)) add(m.index, 'The ' + T(n) + ' element is obsolete in HTML5.', L('وسم قديم ملغى في HTML5: لا تستعمل ' + T(n) + '، والشكل عمل CSS.', 'An old tag, obsolete in HTML5: leave ' + T(n) + ' out; the look is CSS’s job.'));
    else add(m.index, 'Unknown element ' + T(n) + ': HTML has no tag with this name.', L('لا يوجد في HTML وسم اسمه ' + T(n) + '. اقرأه حرفاً حرفاً.', 'HTML has no tag called ' + T(n) + '. Read it letter by letter.'));
  }
  /* 6 · the browser's own reading of the tags: what it closes by itself (a new <li> closes the last one, a block closes an open
     paragraph), and elements in a place HTML does not allow (a block inside a heading, <main> inside another part, a form in a form …) */
  const st = [], implied = { p: [], li: [] }, why = new Map(), loose = [];
  for (const m of c.matchAll(/<(\/?)([a-zA-Z][\w-]*)[^>]*>/g)) {
    const n = m[2].toLowerCase(), at = m.index;
    if (CK_VOID.has(n) && m[1]) continue;
    if (m[1]) {
      const k = st.lastIndexOf(n);
      if (k >= 0) st.length = k;
      else if (n === 'p' || n === 'li') { why.set(at, implied[n].pop() || ''); loose.push([at, n]); }
      continue;
    }
    if (n === 'li') { const k = st.lastIndexOf('li'); if (k >= 0 && k > Math.max(st.lastIndexOf('ul'), st.lastIndexOf('ol'))) { st.length = k; implied.li.push('li'); } }
    if (L18_BLOCK.has(n) && st.includes('p')) { st.length = st.lastIndexOf('p'); implied.p.push(n); }
    const ph = L18_BLOCK.has(n) && st.find(x => L18_PHR.has(x));
    if (ph) { add(at, 'Element ' + T(n) + ' is not allowed inside ' + T(ph) + '.', L(T(n) + ' لا يوضع داخل ' + T(ph) + '. أغلق ' + E(ph) + ' أولاً، ثم اكتب ' + T(n) + ' بعده.', T(n) + ' cannot go inside ' + T(ph) + '. Close ' + E(ph) + ' first, then write ' + T(n) + ' after it.')); st.length = st.indexOf(ph); }
    const twin = (L18_NONEST[n] || []).find(x => st.includes(x));
    if (twin === n) add(at, 'Element ' + T(n) + ' is inside another ' + T(twin) + '.', L(T(n) + ' داخل ' + T(twin) + ' آخر. هل ضغطت المفتاح مرتين؟ احذف الزائد.', T(n) + ' is inside another ' + T(twin) + '. Did you tap the key twice? Delete the extra one.'));
    else if (twin) add(at, 'Element ' + T(n) + ' is not allowed inside ' + T(twin) + '.', L(T(n) + ' لا يوضع داخل ' + T(twin) + '. أغلق ' + E(twin) + ' أولاً، ثم اكتب ' + T(n) + ' بعده.', T(n) + ' cannot go inside ' + T(twin) + '. Close ' + E(twin) + ' first, then write ' + T(n) + ' after it.'));
    if (!CK_VOID.has(n)) st.push(n);
  }
  /* a stray </p> or </li> that the browser's own closing explains gets the true reason, not just "delete it" */
  const strayTip = (n, by) => (n === 'p'
    ? L(T(by) + ' لا يوضع داخل `<p>`: المتصفح أغلق الفقرة قبله. اكتب `</p>` قبل ' + T(by) + '، واحذف `</p>` الزائد هذا.', T(by) + ' cannot go inside `<p>`: the browser closed the paragraph before it. Write `</p>` before ' + T(by) + ' and delete this extra `</p>`.')
    : L('`</li>` زائد: المتصفح أغلق `<li>` حين بدأ `<li>` التالي. أغلق كل عنصر بـ `</li>` قبل التالي، واحذف هذا الزائد.', 'An extra `</li>`: the browser closed the `<li>` when the next `<li>` began. Close each item with `</li>` before the next one, and delete this extra one.'));
  /* 7 · closing tags (code-kit finds the extra ones, the wrong order and the glued attributes), and tags never closed */
  const un = ckUnclosed(c).filter(n => L18_HTML.has(n) && !L18_OPT.has(n)), owed = [];
  for (const p of ckTagProblems(c)) {
    if (p.kind === 'glued') add(p.at, 'No space between attributes.', ckTagHint(p));
    else if (p.kind === 'order') {
      if (L18_OPT.has(p.inner) || un.includes(p.inner) || !L18_HTML.has(p.inner)) continue;      /* a tag left open is reported once, below; <circle/> inside <svg> closes itself */
      owed.push(p.inner); add(p.at, 'End tag ' + E(p.name) + ' seen, but ' + T(p.inner) + ' is still open.', ckTagHint(p));
    } else {
      const k = owed.indexOf(p.name);
      if (k >= 0) { owed.splice(k, 1); continue; }                      /* the late closing tag of a wrong order: already reported */
      if (L18_HTML.has(p.name)) add(p.at, CK_VOID.has(p.name) ? 'Stray end tag ' + E(p.name) + ': ' + T(p.name) + ' has no closing tag.' : 'Stray end tag ' + E(p.name) + '.', why.get(p.at) ? strayTip(p.name, why.get(p.at)) : ckTagHint(p));
    }
  }
  for (const n of un) {
    const at = [...c.matchAll(new RegExp('<' + n + '(?=[\\s>/])', 'gi'))].pop();
    add(at ? at.index : 0, 'Unclosed element ' + T(n) + '.', L('الوسم ' + T(n) + ' فُتح ولم يُغلق. أضف ' + E(n) + ' في مكانه.', 'The tag ' + T(n) + ' is opened and never closed. Add ' + E(n) + ' in its place.'));
  }
  /* the extra </p> and </li> that only the browser's own closing shows (code-kit counts them as closing an open tag) */
  const told = new Set(out.map(e => e.at));
  loose.forEach(([at, n]) => { if (!told.has(at)) add(at, 'Stray end tag ' + E(n) + '.', why.get(at) ? strayTip(n, why.get(at)) : L(E(n) + ' زائد: لا يوجد قبله ' + T(n) + ' مفتوح ليغلقه. احذفه.', 'The ' + E(n) + ' is extra: there is no open ' + T(n) + ' before it to close. Delete it.')); });
  /* 8 · one visible <main> per page (a second one nested inside the first is already reported above) */
  [...c.matchAll(/<main(?=[\s>/])[^>]*>/gi)].filter(m => !/\shidden(?=[\s=>/]|$)/i.test(m[0])).slice(1).forEach(m => {
    if (!out.some(e => e.at === m.index)) add(m.index, 'A document must not include more than one visible `<main>` element.', L('`<main>` واحد فقط في الصفحة. احذف الثاني، أو اجمع ما فيهما في `<main>` واحد.', 'Only one `<main>` per page. Delete the second one, or put both contents in one `<main>`.'));
  });
  /* 9 · every picture has an alt, every id is used once */
  for (const m of c.matchAll(/<img\b[^>]*>/gi)) if (!/[\s"'/]alt(\s*=|[\s/>])/i.test(m[0])) add(m.index, 'An `<img>` element must have an `alt` attribute.', L('الصورة بلا نص بديل: أضف داخل `<img>` الخاصية `alt="…"` تصف ما في الصورة.', 'The picture has no alt text: inside `<img>` add `alt="…"` describing what is in it.'));
  const ids = {};
  for (const m of c.matchAll(/<[a-zA-Z][^>]*?\sid\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) {
    const v = m[1] != null ? m[1] : m[2] != null ? m[2] : m[3];
    if (!v.trim()) add(m.index, 'An `id` must not be empty.', L('اكتب بين علامتي التنصيص اسماً للعنصر، مثل `id="email"`.', 'Write a name between the quote marks, like `id="email"`.'));
    else if (/\s/.test(v)) add(m.index, 'An `id` must not contain spaces.', L('الاسم `id` كلمة واحدة بلا مسافات، مثل `id="my-email"`.', 'An `id` is one word with no spaces, like `id="my-email"`.'));
    else if (ids[v]) add(m.index, 'Duplicate ID `' + v + '`.', L('الاسم `id="' + v + '"` مكتوب مرتين. لكل عنصر `id` خاص به: غيّر أحدهما.', '`id="' + v + '"` is written twice. Each element gets its own `id`: change one of them.'));
    else ids[v] = 1;
  }
  return out.sort((a, b) => a.at - b.at).filter((e, i, a) => !i || e.at !== a[i - 1].at || e.en !== a[i - 1].en);
}
const l18ErrHint = e => L('المدقّق، السطر ' + e.line + ': ', 'The checker, line ' + e.line + ': ') + e.tip;
/* our own habits, which the checker does not count: every tag closed, values in quote marks, nothing inside a paragraph, lists hold <li> only */
function l18Habit(code) {
  const s = String(code).replace(/<!--[\s\S]*?(-->|$)/g, '');
  if (/<\/?[a-zA-Z][^>]*</.test(s)) return L('وسم ينقصه `>` في آخره: أكمل كل وسم بـ `>` قبل أن تبدأ الوسم التالي.', 'A tag is missing its `>`: finish each tag with `>` before you start the next one.');
  /* a block inside a paragraph, or an item inside an item, first: it is the real reason a </p> or </li> looks missing or extra */
  const st = [];
  for (const m of s.matchAll(/<(\/?)([a-zA-Z][\w-]*)[^>]*>/g)) {
    const n = m[2].toLowerCase();
    if (CK_VOID.has(n)) continue;
    if (m[1]) { const k = st.lastIndexOf(n); if (k >= 0) st.length = k; continue; }
    if (L18_BLOCK.has(n) && st.includes('p')) return L('`<' + n + '>` داخل فقرة `<p>`. أغلق `</p>` أولاً، ثم اكتب `<' + n + '>` بعده.', '`<' + n + '>` is inside a paragraph `<p>`. Close `</p>` first, then write `<' + n + '>` after it.');
    if (n === 'li' && st[st.length - 1] === 'li') return L('`<li>` داخل `<li>`. أغلق `</li>` قبل أن تفتح العنصر التالي.', '`<li>` is inside `<li>`. Close `</li>` before you open the next item.');
    st.push(n);
  }
  const open = ckUnclosed(s).filter(n => L18_OPT.has(n) && !['html', 'head', 'body'].includes(n));
  if (open.length) return L('عادتنا: كل وسم يُغلق. الوسم `<' + open[0] + '>` مفتوح بلا إغلاق: أضف `</' + open[0] + '>`.', 'Our habit: every tag is closed. `<' + open[0] + '>` is open with no closing tag: add `</' + open[0] + '>`.');
  for (const t of s.match(/<[a-zA-Z][^>]*>/g) || []) {
    const m = t.match(/\s([\w-]+)\s*=\s*([^\s"'>]+)/);
    if (m) return L('ضع القيمة بين علامتي تنصيص: `' + m[1] + '="' + m[2] + '"`', 'Put the value between quote marks: `' + m[1] + '="' + m[2] + '"`');
  }
  if (!/<body[\s>]/i.test(s) || !/<\/body\s*>/i.test(s)) return L('الهيكل انكسر: يجب أن يبقى `<body>` و `</body>`. اضغط «↺ من البداية» إن احتجت.', 'The skeleton broke: `<body>` and `</body>` must stay. Press “↺ Start over” if you need to.');
  const doc = new DOMParser().parseFromString(s, 'text/html');
  if ([...doc.querySelectorAll('ul, ol')].some(l => [...l.childNodes].some(k => (k.nodeType === 3 && k.nodeValue.trim()) || (k.nodeType === 1 && k.tagName !== 'LI'))))
    return L('داخل القائمة لا يُكتب إلا عناصر `<li>`. ضع كل كلام بين `<li>` و `</li>`.', 'Only `<li>` items go inside a list. Put all the words between `<li>` and `</li>`.');
  return '';
}
/* the first two goals of every typing station */
const l18ZeroGoal = () => ({ t: L('المدقّق: صفر أخطاء', 'The checker: zero errors'), ok: (d, c) => !l18Errors(c).length, hint: (d, c) => l18ErrHint(l18Errors(c)[0]) });
const l18HabitGoal = () => ({ t: L('كل وسم مغلق، وكل قيمة بين علامتي تنصيص', 'Every tag closed, every value in quote marks'), ok: (d, c) => !l18Habit(c), hint: (d, c) => l18Habit(c) });
/* only what sits between <body> and </body> */
const l18Body = c => { const m = String(c).match(/<body\b[^>]*>([\s\S]*?)<\/body\s*>/i); return new DOMParser().parseFromString(m ? m[1] : '', 'text/html').body; };

/* the checker's screen, drawn like validator.w3.org */
function l18Panel() {
  const count = h('span', { class: 'chip l18-count' }), list = h('ol', { class: 'l18-errs' });
  const el = h('div', { class: 'l18-val' },
    h('div', { class: 'l18-val-url' }, 'validator.w3.org'),
    h('div', { class: 'l18-val-head' }, h('b', { class: 'ltr' }, 'Nu Html Checker'), count),
    h('p', { class: 'l18-val-note' }, L('مدقّق تدريب داخل المحاضرة، يشبه المدقّق الحقيقي validator.w3.org. الحقيقي يكتب رسائله بكلماته، ويجد أخطاء أكثر.', 'A practice checker inside the lecture, like the real validator.w3.org. The real one words its messages its own way, and finds more.')),
    list);
  const show = errs => {
    count.textContent = errs.length ? '❌ ' + l18Count(errs.length) : '✅ ' + L('صفر أخطاء', 'Zero errors');
    count.classList.toggle('l18-zero', !errs.length);
    list.replaceChildren(...(errs.length ? errs.map(e => h('li', { class: 'l18-err' },
      h('div', { class: 'l18-err-en' }, h('b', {}, 'Error'), h('span', {}, rich(e.en))),
      h('div', { class: 'l18-err-line' }, 'Line ' + e.line + L(' · السطر ' + e.line, '')),
      h('div', { class: 'l18-err-tip' }, rich(e.tip))))
      : [h('li', { class: 'l18-allok' }, h('span', { class: 'ltr' }, 'Document checking completed. No errors or warnings to show.'), h('small', {}, L('اكتمل الفحص: لا أخطاء ولا تحذيرات.', 'Zero errors: the game is won.')))]));
    replay(list, 'in');
  };
  const wait = text => { count.textContent = '…'; count.classList.remove('l18-zero'); list.replaceChildren(h('li', { class: 'l18-wait' }, text)); };
  wait(L('اضغط «تحقّق» ليقرأ المدقّق الكود.', 'Press “Check” and the checker reads the code.'));
  return { el, show, wait };
}

/* ---------- pictures, drawn here as SVG (no picture files exist): the images folder of his site ---------- */
const l18Svg = (box, body) => { const [, , w, hh] = box.split(' '); return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w * 3 + '" height="' + hh * 3 + '" viewBox="' + box + '">' + body + '</svg>'); };
const L18_IMG = {
  'images/stadium.jpg': l18Svg('0 0 160 100', '<rect width="160" height="100" fill="#8fd0f5"/><rect y="16" width="160" height="27" fill="#4b5878"/>'
    + Array.from({ length: 40 }, (x, i) => '<circle cx="' + (6 + (i % 20) * 8) + '" cy="' + (23 + Math.floor(i / 20) * 10) + '" r="3" fill="' + ['#ffd36b', '#ff7d92', '#ffffff', '#86bdff'][i % 4] + '"/>').join('')
    + '<rect y="43" width="160" height="57" fill="#2f9e4f"/><g fill="none" stroke="#fff" stroke-width="1.6"><rect x="8" y="49" width="144" height="45"/><path d="M80 49v45"/><circle cx="80" cy="71.5" r="10"/></g>'),
  'images/team.jpg': l18Svg('0 0 160 100', '<rect width="160" height="100" fill="#d6ecff"/><rect y="74" width="160" height="26" fill="#2f9e4f"/>'
    + [40, 80, 120].map((x, i) => '<circle cx="' + x + '" cy="33" r="11" fill="#b9825a"/><rect x="' + (x - 15) + '" y="46" width="30" height="34" rx="9" fill="#0b6b3a"/><text x="' + x + '" y="69" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">' + [7, 9, 10][i] + '</text>').join('')),
  'images/logo.png': l18Svg('0 0 100 100', '<path d="M50 5L89 17v31c0 24-17 40-39 48C28 88 11 72 11 48V17z" fill="#ffc65c" stroke="#0b6b3a" stroke-width="6"/><path d="M24 58c10-17 31-25 52-19-9 2-15 8-17 16-7-4-17-3-25 8z" fill="#0b6b3a"/><circle cx="64" cy="41" r="3" fill="#0b6b3a"/>'),
};
function l18Folder() {
  return h('div', { class: 'l18-files' }, h('span', { class: 'l18-dir' }, '📁 images/'), Object.keys(L18_IMG).map(k => h('span', { class: 'l18-file' }, '🖼️ ', h('bdi', {}, k.slice(7)))));
}
/* where a link or a picture points, inside his site: 'facts.html', 'images/team.jpg'; a path from the root (/facts.html) or another site stays as it is */
const L18_SITE = 'https://site.invalid/';
function l18Where(href) {
  const raw = String(href == null ? '' : href).trim();
  if (/^\//.test(raw)) return raw;
  try {
    const s = new URL(raw, L18_SITE).href.replace(/[#?].*$/, '');
    if (!s.startsWith(L18_SITE)) return s;
    try { return decodeURIComponent(s.slice(L18_SITE.length)); } catch (e) { return s.slice(L18_SITE.length); }
  } catch (e) { return raw; }
}

/* ---------- the practice editor's preview, made safe: pictures come from the drawn folder, links and buttons do not navigate ----------
   With xray on, the six semantic boxes get a dashed frame and their name, so he sees the boxes he typed. The code is never changed. */
const L18_PVCSS = 'a,button,input[type=submit]{pointer-events:none}img{max-width:100%;height:auto}';
const L18_XRAY = 'header,nav,main,section,article,footer{display:block;position:relative;margin:10px 0;padding:20px 8px 6px;border:2px dashed #8a93a8;border-radius:8px}'
  + 'header::before,nav::before,main::before,section::before,article::before,footer::before{position:absolute;top:0;left:6px;padding:0 6px;border-radius:0 0 6px 6px;color:#fff;font:bold 11px/16px monospace;direction:ltr}'
  + 'header{border-color:#1e6fd0}header::before{content:"<header>";background:#1e6fd0}nav{border-color:#8e24aa}nav::before{content:"<nav>";background:#8e24aa}'
  + 'main{border-color:#2e7d32}main::before{content:"<main>";background:#2e7d32}section{border-color:#c25e00}section::before{content:"<section>";background:#c25e00}'
  + 'article{border-color:#c2185b}article::before{content:"<article>";background:#c2185b}footer{border-color:#546e7a}footer::before{content:"<footer>";background:#546e7a}';
function l18Pv(code, xray) {
  const doc = new DOMParser().parseFromString(code, 'text/html');
  doc.querySelectorAll('script,link,iframe,video,audio,source,track,embed,object,base,meta[http-equiv]').forEach(x => x.remove());
  doc.querySelectorAll('img').forEach(im => { const p = L18_IMG[l18Where(im.getAttribute('src'))]; im.setAttribute('src', p || 'data:,'); im.removeAttribute('srcset'); });
  /* a sandboxed preview cannot send a form (the browser would log an error): the form is shown as a plain box */
  doc.querySelectorAll('form').forEach(f => { const d = doc.createElement('div'); d.append(...f.childNodes); f.replaceWith(d); });
  if (!/<html[\s>]/i.test(code)) { doc.documentElement.setAttribute('lang', L('ar', 'en')); doc.documentElement.setAttribute('dir', L('rtl', 'ltr')); }
  const st = doc.createElement('style'); st.textContent = L18_PVCSS + (xray ? L18_XRAY : ''); doc.head.append(st);
  return '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
}
function l18Editor(o) {
  const ed = codeEditor(o), show = ed.phone.show;
  ed.phone.show = c => show(l18Pv(c, o.xray));
  return ed;
}

/* ---------- a phone browser for his site of several pages: back, address bar, and the page. Links are tapped, pictures are drawn ---------- */
const L18_TAGS = new Set('h1 h2 h3 h4 h5 h6 p ul ol li a img strong em b i u br hr span div nav header footer main section article small figure figcaption'.split(' '));
function l18Render(code, go) {
  const doc = new DOMParser().parseFromString(code, 'text/html');
  const walk = n => {
    if (n.nodeType === 3) return [document.createTextNode(n.nodeValue)];
    if (n.nodeType !== 1) return [];
    const tag = n.tagName.toLowerCase(), kids = () => [...n.childNodes].flatMap(walk);
    if (!L18_TAGS.has(tag)) return kids();
    if (tag === 'img') { const p = L18_IMG[l18Where(n.getAttribute('src'))]; return [p ? h('img', { src: p, alt: n.getAttribute('alt') || '', class: 'l18-pimg' }) : h('span', { class: 'l18-broken' }, '🖼️ ' + (n.getAttribute('alt') || ''))]; }
    const el = document.createElement(tag);
    if (tag === 'a' && n.hasAttribute('href')) { el.className = 'l18-a'; el.setAttribute('role', 'link'); el.tabIndex = 0; el.addEventListener('click', e => { e.preventDefault(); go(n.getAttribute('href')); }); }
    el.append(...kids());
    return [el];
  };
  const dir = (doc.documentElement.getAttribute('dir') || '').toLowerCase();
  return { dir: dir === 'rtl' ? 'rtl' : 'ltr', nodes: [...doc.body.childNodes].flatMap(walk) };
}
function l18Browser(o) {
  const hist = [];
  let i = -1;
  const page = h('div', { class: 'l18-page', style: 'height:' + (o.height || 230) + 'px' }), url = h('span', { class: 'l18-url' });
  const back = h('button', { class: 'l18-back', type: 'button', 'aria-label': L('رجوع', 'Back'), onclick: () => {
    if (i <= 0) { Snd.play('bad'); replay(back, 'shake'); return; }
    i--; Snd.play('click'); paint();
    if (o.onNav) o.onNav({ via: 'back', to: hist[i] });
  } }, '←');
  function paint() {
    const key = hist[i], code = key == null ? null : o.files()[key];
    back.classList.toggle('l18-dim', i <= 0); page.scrollTop = 0; url.textContent = key || 'index.html';
    if (code == null) {
      page.dir = L('rtl', 'ltr');
      page.replaceChildren(key == null ? h('div', { class: 'l18-ph' }, L('اضغط «▶ شغّل» لترى صفحتك هنا', 'Press “▶ Run” to see your page here'))
        : h('div', { class: 'l18-404' }, h('i', {}, '😕'), h('b', { class: 'ltr' }, 'File not found'), h('span', {}, L('لا يوجد في موقعك ملف بهذا الاسم:', 'Your site has no file with this name:')), h('code', { class: 'l18-code' }, key || ' ')));
      return;
    }
    const r = l18Render(code, go);
    page.dir = r.dir; page.replaceChildren(...r.nodes);
  }
  function go(href) {
    const from = hist[i], to = l18Where(href);
    Snd.play('pick'); hist.length = i + 1; hist.push(to); i++; paint();
    if (o.onNav) o.onNav({ via: 'link', from, to });
  }
  function open(key) { if (hist[i] !== key) { hist.length = i + 1; hist.push(key); i++; } paint(); }
  const el = h('div', { class: 'l18-phone' }, h('div', { class: 'l18-top' }, back, url), h('div', { class: 'l18-screen' }, page));
  if (o.start) open(o.start); else paint();
  return { el, open, reload: paint, at: () => hist[i] };
}

/* questions one at a time, each with its own hint per wrong answer and its own picture change.
   steps = [{ q, opts: [[label, isRight, hint]], ok, no, before(), after() }]; done(card) after the last. Labels with backticks become code chips */
function l18Steps(ctx, card, msg, steps, done) {
  let k = 0;
  const next = () => {
    if (!ctx.alive) return;
    if (k >= steps.length) { done(card); return; }
    const s = steps[k], box = h('div', { class: 'opts' });
    if (s.before) s.before();
    shuffle(s.opts).forEach(o => box.append(h('button', { class: 'opt', type: 'button', onclick: e => {
      const b = e.currentTarget;
      if (box.dataset.locked) return;
      if (!o[1]) { replay(b, 'wrong'); Snd.play('bad'); say(msg, ckIso(o[2] || s.no || L('ليس تماماً. جرّب مرة أخرى.', 'Not quite. Try again.')), 'no'); return; }
      b.classList.add('right'); box.dataset.locked = 1; Snd.play('good'); say(msg, ckIso(s.ok || L('صحيح!', 'Correct!')), 'ok');
      if (s.after) s.after();
      k++; l18Later(ctx, next, 1400);
    } }, typeof o[0] === 'string' ? rich(o[0]) : o[0])));
    card.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + steps.length), h('p', { class: 'q-text' }, typeof s.q === 'string' ? rich(s.q) : s.q), box);
    replay(card, 'flip');
  };
  next();
}

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['اليوم يوم الزعيم 🚩: أوسمة لها معنى، ثم مدقّق الأخطاء حتى الصفر، ثم صفحة كاملة يكتبها وحده في 20 دقيقة.', 'Today is boss day 🚩: tags with meaning, then the checker down to zero errors, then a whole page he writes alone in 20 minutes.'],
    ['لا إنترنت داخل المحاضرة: المدقّق هنا مدقّق تدريب مرسوم. المدقّق الحقيقي موقع validator.w3.org، يجرّبه حين يجلس على كمبيوتر.', 'There is no internet inside the lecture: the checker here is a drawn practice checker. The real one is the site validator.w3.org, for when he sits at a computer.'],
    ['قاعدة البيت: توقّع ثم شغّل. قبل كل «تحقّق» اسأله: كم خطأً تتوقّع؟', 'House rule: predict, then run. Before every “Check”, ask him: how many errors do you expect?'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('موقعي', 'My site'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الثامنة عشرة · دبلوم برمجة الويب', 'Lecture eighteen · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً يا مازن. اليوم يوم الزعيم 🚩، وتبني', 'Hello, Mazen. Today is boss day 🚩, and you build')),
      slot,
      h('p', { class: 'w-line' }, L('النسخة الأولى: أوسمة لها معنى، وصفر أخطاء، ثم صفحة كاملة وحدك.', 'Version one: tags with meaning, zero errors, then a whole page on your own.')),
      h('div', { class: 'w-promise' }, [L('🏷️ أوسمة لها معنى', '🏷️ Tags with meaning'), L('🔍 صفر أخطاء', '🔍 Zero errors'), L('🚩 الزعيم: وحدك', '🚩 The boss: alone')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ابدأ ✦', 'Start ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 17 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'Warm-up'], mins: 4,
  notes: l18Notes([
    ['ثلاثة أسئلة من الدرس 17: الصوت بلا `controls`، والخريطة في `<iframe>`، ونص الرابط للكفيف. دعه يجيب وحده.', 'Three questions from lesson 17: sound with no `controls`, a map in an `<iframe>`, and link text for a blind visitor. Let him answer alone.'],
    ['السؤال الثالث جسر إلى اليوم: قارئ الشاشة لا يقرأ الروابط فقط، بل يقرأ أيضاً أسماء أجزاء الصفحة إن كتبناها بأوسمة لها معنى.', 'The third question is a bridge to today: a screen reader does not only read links; it also reads the names of the page’s parts, when we write them with tags that have meaning.'],
    ['إن أخطأ فلا تشرح من جديد. التلميح الأحمر يكفي.', 'If he slips, do not re-teach. The red hint is enough.'],
  ]),
  render(root, ctx) {
    head(root, this, L('قبل الزعيم: ماذا بقي معك؟', 'Before the boss: what stayed with you?'), L('ثلاثة أسئلة سريعة من درس الصوت والفيديو والصفحة للجميع.', 'Three quick questions from the sound, video and pages-for-everyone lesson.'));
    const QS = [
      { q: l18C(L('كتبت `<audio src="goal.mp3"></audio>` بلا `controls`. ماذا تُظهر الصفحة مكان الصوت؟', 'You wrote `<audio src="goal.mp3"></audio>` with no `controls`. What does the page show where the sound is?')),
        opts: [[L('لا شيء: الصوت بلا أزرار لا يظهر', 'Nothing: a sound with no buttons never shows'), true], [L('مشغّلاً كاملاً بأزراره', 'A whole player with its buttons'), false], [L('رسالة خطأ حمراء', 'A red error message'), false]],
        ok: ckIso(L('صحيح: `controls` هي التي تُظهر الأزرار.', 'Correct: `controls` is what shows the buttons.')),
        no: ckIso(L('بدون `controls` هل يرسم المتصفح أزراراً؟', 'Without `controls`, does the browser draw any buttons?')) },
      { q: L('تريد خريطة ملعبك من موقع خرائط داخل صفحتك، لا رابطاً إليها. أيّ وسم تستعمل؟', 'You want your stadium’s map from a maps site inside your page, not a link to it. Which tag do you use?'),
        opts: [[l18C('`<iframe>`'), true], [l18C('`<video>`'), false], [l18C('`<audio>`'), false]],
        ok: L('صحيح: الإطار يعرض صفحة من موقع آخر داخل صفحتك.', 'Correct: the frame shows a page from another site inside yours.'),
        no: ckIso(L('`<video>` و `<audio>` لملفات في مجلد موقعك. والخريطة تعيش في موقع آخر.', '`<video>` and `<audio>` are for files in your site’s folder. The map lives on another site.')) },
      { q: L('الكفيف كثيراً ما يسمع قائمة الروابط وحدها. أيّ نص رابط أفضل؟', 'A blind visitor often listens to the list of links on its own. Which link text is best?'),
        opts: [[L('ترتيب الدوري كاملًا', 'The full league table'), true], [L('اضغط هنا', 'Click here'), false], [L('هنا', 'Here'), false]],
        ok: L('صحيح. واليوم ترى أن قارئ الشاشة يقرأ أيضاً أسماء أجزاء صفحتك.', 'Correct. And today you will see that a screen reader also reads the names of your page’s parts.'),
        no: L('هل تعرف من هذه الكلمات وحدها أين يذهب الرابط؟', 'Do these words alone tell you where the link goes?') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. الآن: هل صفحتك سليمة فعلاً؟', 'Your memory is working. Now: is your page really fine?'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: the page looks fine, the checker finds 4 errors ===== */
const l18HookCode = () => [L('<html lang="ar" dir="rtl">', '<html lang="en">'), '<head>', '<meta charset="utf-8">', '<title>' + l18Club() + '</title>', '</head>', '<body>', '<h1>' + l18Club() + '</h1>',
  '<img src="images/stadium.jpg" width="200">', '<p>' + L('ملعبنا في بريدة.', 'Our stadium is in Buraydah.') + '</br>' + L('تعال وشجّعنا!', 'Come and cheer!') + '</p>',
  '<h2>' + L('المباراة القادمة', 'The next match') + '</h2></h2>', '<p>' + L('الجمعة، الساعة 8 مساءً.', 'Friday, at 8 pm.') + '</p>', '</body>', '</html>'].join('\n');
SCENES.push({ id: 'checker', star: true, name: ['صفر أخطاء؟', 'Zero errors?'], mins: 7,
  notes: l18Notes([
    ['المدقّق الحقيقي موقع اسمه validator.w3.org، من W3C: منظمة عالمية لمعايير الويب. على الكمبيوتر يلصق كود صفحته في «Validate by Direct Input» ويضغط Check.', 'The real checker is a site called validator.w3.org, from the W3C, a worldwide web standards organisation. On a computer he pastes his page’s code into “Validate by Direct Input” and presses Check.'],
    ['هنا مدقّق تدريب مرسوم داخل المحاضرة، بلا إنترنت. يعرف أنواعاً قليلة من الأخطاء يجدها بثقة؛ الحقيقي يجد أكثر بكثير.', 'Here it is a drawn practice checker inside the lecture, with no internet. It knows a few kinds of mistakes it can find for sure; the real one finds many more.'],
    ['الفكرة الكبيرة: المتصفح يسامح، فيُظهر الصفحة كأنها سليمة. المدقّق لا يسامح. لعبة اليوم: الوصول إلى صفر.', 'The big idea: the browser forgives and shows the page as if it were fine. The checker does not forgive. Today’s game: reach zero.'],
  ]),
  render(root, ctx) {
    head(root, this, L('صفحتك تبدو سليمة… هل هي كذلك؟', 'Your page looks fine… is it?'),
      [L('المتصفح يُظهر صفحة النادي جيداً. الآن أعطها لـ ', 'The browser shows the club page well. Now give it to the '), l18Term('مدقِّق الأخطاء', 'validator'), L(': برنامج يقرأ الكود ويعدّ أخطاءه.', ': a program that reads the code and counts its mistakes.')]);
    const CODE = l18HookCode(), panel = l18Panel(), msg = h('p', { class: 'say' });
    const ph = ckPhone({ url: 'index.html', code: l18Pv(CODE), source: false, height: 220 });
    const inp = h('input', { class: 'l18-num', type: 'text', inputmode: 'numeric', autocomplete: 'off', 'aria-label': L('عدد الأخطاء', 'Number of errors') });
    const card = h('div', { class: 'panel q-card', hidden: true }, h('p', { class: 'q-text' }, L('كم خطأً وجد المدقّق في هذه الصفحة؟', 'How many errors did the checker find in this page?')),
      h('div', { class: 'row' }, inp, h('button', { class: 'btn', type: 'button', onclick: e => {
        const v = l18Num(inp.value), n = l18Errors(CODE).length;
        if (v === String(n)) {
          Snd.play('good'); e.currentTarget.disabled = true; inp.disabled = true;
          say(msg, L(`${n} أخطاء، والمتصفح أظهر الصفحة كأن شيئاً لم يكن! المتصفح يسامح، والمدقّق لا يسامح. لعبة اليوم: نصل إلى صفر.`, `${n} errors, and the browser showed the page as if nothing were wrong! The browser forgives; the checker does not. Today’s game: we reach zero.`), 'gold');
          ctx.done(card); return;
        }
        Snd.play('bad'); replay(inp, 'shake');
        say(msg, v ? L('عُدّ مرة أخرى: كل خطأ سطر أحمر يبدأ بكلمة Error.', 'Count again: each error is a red line that starts with the word Error.') : L('اكتب رقماً، مثل 2.', 'Type a number, like 2.'), 'no');
      } }, L('تأكّد ✓', 'Check my answer ✓'))));
    card.style.alignSelf = 'center';
    const check = h('button', { class: 'btn big', type: 'button', onclick: () => {
      panel.show(l18Errors(CODE)); Snd.play('bad'); check.hidden = true; card.hidden = false;
      l18Later(ctx, () => l18Show(panel.el), 200);
    } }, L('🔍 تحقّق (Check)', '🔍 Check'));
    root.append(ph.el,
      h('p', { class: 'sec-label' }, L('المدقّق: «تحقّق بإدخال مباشر» (Validate by Direct Input)', 'The checker: Validate by Direct Input')),
      h('div', { class: 'l18-direct' }, ckCode(CODE)), h('div', { class: 'row' }, check), panel.el, card, msg);
  } });

/* ===== 3 · six tags with a meaning: an X-ray of the club page ===== */
SCENES.push({ id: 'xray', star: true, name: ['أشعة على الصفحة', 'Page X-ray'], mins: 7,
  notes: l18Notes([
    ['وسم دلالي (semantic): اسمه يشرح معناه. `<div>` صندوق بلا اسم؛ `<nav>` يقول «هنا قائمة التنقّل».', 'A semantic tag: its name explains its meaning. A `<div>` is a box with no name; `<nav>` says “here is the navigation”.'],
    ['الأجزاء الستة: `<header>` رأس الصفحة، `<nav>` الروابط، `<main>` المحتوى الرئيسي (واحد فقط في الصفحة)، `<section>` قسم له عنوانه، `<article>` قطعة كاملة تُفهم وحدها، `<footer>` آخر الصفحة.', 'The six parts: `<header>` the top, `<nav>` the links, `<main>` the main content (only one per page), `<section>` a part with its own heading, `<article>` a complete piece that makes sense alone, `<footer>` the bottom.'],
    ['اطلب منه أن يقرأ كل اسم بالإنجليزية بصوت مسموع بعد أن يختاره.', 'Ask him to read each name aloud in English after he picks it.'],
  ]),
  render(root, ctx) {
    head(root, this, L('أشعة على صفحة النادي', 'An X-ray of the club page'),
      [l18Term('الوسم الدلالي', 'semantic tag'), L(': وسم اسمه يشرح معناه. الجزء المضيء: أيّ وسم يحيط به؟', ': a tag whose name explains its meaning. The glowing part: which tag wraps it?')]);
    const Z = (id, kids) => h('div', { class: 'l18-z l18-z-' + id }, h('span', { class: 'l18-ztag' }), ...kids);
    const zs = {};
    zs.header = Z('header', [h('b', {}, '🦅 ' + l18Club())]);
    zs.nav = Z('nav', [h('span', { class: 'l18-zlinks' }, L('الرئيسية · حقائق · الترتيب', 'Home · Facts · Table'))]);
    zs.section = Z('section', [h('b', {}, L('المباريات القادمة', 'Next matches')), h('small', {}, L('الجمعة في بريدة، 8 مساءً', 'Friday in Buraydah, 8 pm'))]);
    zs.article = Z('article', [h('b', {}, '📰 ' + L('فاز فريقنا بهدفين مقابل هدف', 'Our team won 2-1')), h('small', {}, L('خبر كامل عن مباراة أمس', 'A whole story about yesterday’s match'))]);
    zs.main = Z('main', [zs.section, zs.article]);
    zs.footer = Z('footer', [h('small', {}, '© 2026 ' + l18Club())]);
    const wire = h('div', { class: 'l18-wire' }, h('div', { class: 'l18-wire-url' }, 'index.html'), zs.header, zs.nav, zs.main, zs.footer);
    const MEAN = { header: ['رأس الصفحة', 'page header'], nav: ['قائمة التنقّل', 'navigation'], main: ['المحتوى الرئيسي', 'main content'], section: ['قسم', 'section'], article: ['مقال', 'article'], footer: ['تذييل الصفحة', 'page footer'] };
    const step = (id, q, wrong, ok) => ({
      q, ok, opts: [['`<' + id + '>`', true], ...wrong.map(w => ['`<' + w[0] + '>`', false, w[1]])],
      before: () => { wire.querySelectorAll('.l18-cur').forEach(x => x.classList.remove('l18-cur')); zs[id].classList.add('l18-cur'); },
      after: () => { zs[id].classList.remove('l18-cur'); zs[id].classList.add('l18-on'); zs[id].firstChild.replaceChildren(h('code', {}, '<' + id + '>'), ' ' + L(...MEAN[id])); },
    });
    const STEPS = [
      step('header', L('الجزء المضيء في أعلى الصفحة: الشعار واسم الموقع.', 'The glowing part at the top: the logo and the site’s name.'),
        [['footer', L('`<footer>` آخر الصفحة، لا أعلاها.', '`<footer>` is the bottom of the page, not the top.')], ['main', L('`<main>` المحتوى الرئيسي في الوسط.', '`<main>` is the main content in the middle.')]],
        L('صحيح: `<header>` رأس الصفحة.', 'Correct: `<header>` is the top of the page.')),
      step('nav', L('الروابط إلى صفحات موقعك.', 'The links to the pages of your site.'),
        [['section', L('`<section>` قسم فيه كلام وعنوان. والروابط بين الصفحات لها اسم خاص.', '`<section>` is a part with words and a heading. The links between pages have their own name.')], ['header', L('الرأس فوقها. ما اسم قائمة الروابط؟ من كلمة navigation.', 'The header is above it. What is the links list called? From the word navigation.')]],
        L('صحيح: `<nav>` من navigation، قائمة التنقّل.', 'Correct: `<nav>`, from navigation.')),
      step('main', L('المحتوى المهم الذي جاء الزائر من أجله. يُكتب مرة واحدة فقط في الصفحة.', 'The important content the visitor came for. It is written only once per page.'),
        [['article', L('`<article>` قطعة واحدة كاملة. والمضيء هنا كل الوسط.', '`<article>` is one complete piece. What glows here is the whole middle.')], ['nav', L('`<nav>` للروابط فقط.', '`<nav>` is for the links only.')]],
        L('صحيح: `<main>` المحتوى الرئيسي، واحد فقط في الصفحة.', 'Correct: `<main>`, the main content, only one per page.')),
      step('section', L('داخل المحتوى الرئيسي: جزء من الصفحة له عنوانه، «المباريات القادمة».', 'Inside the main content: a part of the page with its own heading, “Next matches”.'),
        [['article', L('هل يُفهم هذا الجزء وحده لو نُقل إلى موقع آخر؟ لا، هو جزء من صفحتك.', 'Would this part make sense alone on another site? No, it is a part of your page.')], ['footer', L('`<footer>` آخر الصفحة.', '`<footer>` is the bottom of the page.')]],
        L('صحيح: `<section>` قسم من الصفحة، له عنوانه.', 'Correct: `<section>`, a part of the page with its heading.')),
      step('article', L('خبر كامل عن المباراة: يُفهم وحده، حتى لو نُشر في موقع آخر.', 'A whole story about the match: it makes sense alone, even if it were published on another site.'),
        [['section', L('القسم جزء من صفحتك. وهذا قطعة كاملة تُفهم وحدها.', 'A section is a part of your page. This is a complete piece that makes sense alone.')], ['nav', L('`<nav>` للروابط فقط.', '`<nav>` is for the links only.')]],
        L('صحيح: `<article>` مقال، قطعة كاملة تُفهم وحدها.', 'Correct: `<article>`, a complete piece that makes sense alone.')),
      step('footer', L('آخر الصفحة: سطر حقوق النشر ©.', 'The bottom of the page: the © copyright line.'),
        [['header', L('`<header>` أعلى الصفحة.', '`<header>` is the top of the page.')], ['main', L('المحتوى الرئيسي فوقه. وآخر الصفحة له اسم خاص.', 'The main content is above it. The bottom of the page has its own name.')]],
        L('صحيح: `<footer>` تذييل الصفحة.', 'Correct: `<footer>`, the page footer.')),
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(wire, card, msg);
    l18Steps(ctx, card, msg, STEPS, el => {
      card.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L('ستة أجزاء، ولكل جزء اسم يشرح معناه', 'Six parts, each with a name that explains it')));
      say(msg, L('هذه الأوسمة الدلالية (semantic). شكل الصفحة لا يتغيّر بها، لكن معناها يصير واضحاً لكل من يقرأ الكود.', 'These are the semantic tags. They do not change how the page looks, but its meaning becomes clear to everyone who reads the code.'), 'gold');
      Snd.play('win'); ctx.done(el);
    });
  } });

/* ===== 4 · section or article? ===== */
SCENES.push({ id: 'secart', star: true, name: ['قسم أم مقال؟', 'Section or article?'], mins: 4,
  notes: l18Notes([
    ['السؤال السحري: لو نُقل هذا وحده إلى موقع آخر، هل يُفهم؟ نعم: `<article>`. لا، هو جزء من هذه الصفحة: `<section>`.', 'The magic question: if this were moved alone to another site, would it make sense? Yes: `<article>`. No, it is a part of this page: `<section>`.'],
    ['تعليق الزائر تحت الخبر مقال أيضاً: قطعة كاملة كتبها شخص، تُفهم وحدها. هذا من أمثلة مواصفات HTML نفسها.', 'A visitor’s comment under a story is an article too: a complete piece someone wrote, which makes sense alone. It is one of the HTML specification’s own examples.'],
    ['القسم `<section>` له عنوان في العادة، مثل `<h2>المباريات القادمة</h2>`.', 'A `<section>` usually has a heading, like `<h2>Next matches</h2>`.'],
  ]),
  render(root, ctx) {
    head(root, this, L('قسم أم مقال؟', 'Section or article?'), L('السؤال السحري: لو نُقل هذا وحده إلى موقع آخر، هل يُفهم؟ اضغط الصندوق الصحيح لكل بطاقة.', 'The magic question: if this were moved alone to another site, would it make sense? Tap the right box for each card.'));
    sortGame(root, ctx, { cls: 'l18-two',
      bins: { l18s: ['قسم', 'section', ckIso('`<section>`: جزء من صفحتك، له عنوانه'), ckIso('`<section>`: a part of your page, with its heading')],
        l18a: ['مقال', 'article', ckIso('`<article>`: قطعة كاملة تُفهم وحدها'), ckIso('`<article>`: a complete piece that makes sense alone')] },
      items: [
        ['📰', 'خبر كامل: «فاز فريقنا بهدفين مقابل هدف»', 'A whole news story: “Our team won 2-1”', 'l18a'],
        ['✍️', 'تدوينة لاعب عن أول مباراة له', 'A player’s blog post about his first match', 'l18a'],
        ['💬', 'تعليق زائر تحت الخبر', 'A visitor’s comment under the story', 'l18a'],
        ['📅', 'جزء «المباريات القادمة» من الصفحة الرئيسية', 'The “Next matches” part of the home page', 'l18s'],
        ['🏆', 'جزء «ترتيب الدوري» من الصفحة', 'The “League table” part of the page', 'l18s'],
        ['📞', 'جزء «تواصل معنا» من الصفحة', 'The “Contact us” part of the page', 'l18s'],
      ],
      yes: it => (it[3] === 'l18a' ? L('صحيح: يُفهم وحده، فهو مقال (article).', 'Correct: it makes sense alone, so it is an article.') : L('صحيح: جزء من صفحتك له عنوانه، فهو قسم (section).', 'Correct: a part of your page with its heading, so it is a section.')),
      hint: it => (it[3] === 'l18a' ? L('لو نُقل هذا وحده إلى موقع آخر، هل يُفهم؟ نعم: هو قطعة كاملة.', 'If this moved alone to another site, would it make sense? Yes: it is a complete piece.')
        : L('هذا جزء من صفحتك، لا يُفهم وحده بعيداً عنها. له عنوانه داخل الصفحة.', 'This is a part of your page; it does not make sense alone, away from it. It has its heading inside the page.')),
      end: (card, msg) => { say(msg, ckIso(L('القسم جزء من صفحتك، والمقال قطعة كاملة تُفهم وحدها. وفي صفحة النادي يوضع الاثنان داخل `<main>`.', 'A section is a part of your page; an article is a complete piece that makes sense alone. On the club page, both go inside `<main>`.')), 'gold'); ctx.done(card); } });
  } });
