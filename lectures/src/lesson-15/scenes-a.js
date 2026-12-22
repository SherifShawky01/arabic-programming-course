/* ===== lesson 15 helpers: every top-level name starts with l15 or L15, so nothing clashes with the shared files ===== */
/* plain-text messages (say, runQuiz): whatever sits between backticks is isolated left-to-right, so `</a>` never turns into <a/> */
const l15I = s => String(s).replace(/`([^`]*)`/g, '⁦$1⁩');
/* a term with its twin beside it: «روابط (links)» in Arabic, «links (روابط)» in English */
const l15Term = (ar, en) => h('span', {}, L(ar, en) + ' ', h('bdi', { class: 'l15-en' }, '(' + L(en, ar) + ')'));
/* inside a sentence: the English word in Arabic mode, the Arabic word in English mode */
const l15B = (ar, en) => h('b', { class: 'ltr gold' }, L(en, ar));
const l15Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
function l15Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
const l15Club = () => L('نادي الصقور', 'Falcons Club');
/* a whole page: the skeleton of lesson 14 around the body lines */
const l15Page = (title, body) => ['<!DOCTYPE html>', L('<html lang="ar" dir="rtl">', '<html lang="en">'), '<head>', '<meta charset="utf-8">', '<title>' + title + '</title>', '</head>', '<body>', ...body, '</body>', '</html>'].join('\n');
const l15Open = c => { const u = ckUnclosed(c); return u.length ? L('الوسم `<' + u[0] + '>` مفتوح بلا إغلاق. أضف `</' + u[0] + '>`.', 'The tag `<' + u[0] + '>` is open with no closing tag. Add `</' + u[0] + '>`.') : ''; };
/* every attr= inside a <tag …> has its value between quote marks (" or ') */
const l15Quoted = (c, tag, attr) => (c.match(new RegExp('<' + tag + '\\b[^>]*>', 'gi')) || []).every(t => !new RegExp('\\s' + attr + '\\s*=', 'i').test(t) || new RegExp('\\s' + attr + '\\s*=\\s*("[^"]*"|\'[^\']*\')', 'i').test(t));
/* the frame of a whole page, checked on the raw text (DOMParser hides these mistakes): every tag is one we know and closes in order,
   everything he adds sits inside <body>, nothing is inside a heading or a paragraph, and a list holds only <li>. Returns the first problem as a hint, or '' */
const L15_KNOWN = new Set('html head meta title body h1 h2 h3 h4 h5 h6 p ul ol li a img br hr strong em b i u small span div nav header footer main section'.split(' '));
const L15_TEXTBOX = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'];                 /* hold words only: no heading, paragraph or list inside them */
const L15_BLOCK = new Set(L15_TEXTBOX.concat(['ul', 'ol', 'li', 'div', 'nav', 'header', 'footer', 'main', 'section']));
const L15_NESTED = () => L('عنصر داخل عنوان أو فقرة. أغلق العنوان أو الفقرة أولاً، ثم اكتب العنصر التالي بعده.', 'An element is inside a heading or a paragraph. Close the heading or the paragraph first, then type the next element after it.');
function l15Frame(c) {
  const s = c.replace(/<!--[\s\S]*?(-->|$)/g, ''), low = s.toLowerCase(), n = {};
  /* a tag with no > swallows the next one (the parser reads it as part of the tag), so every check after it would be wrong */
  if (/<\/?[a-zA-Z][^>]*</.test(s)) return L('وسم ينقصه `>` في آخره: أكمل كل وسم بـ `>` قبل أن تبدأ الوسم التالي.', 'A tag is missing its `>`: finish each tag with `>` before you start the next one.');
  for (const m of s.matchAll(/<(\/?)([a-zA-Z][\w-]*)[^>]*>/g)) {
    const name = m[2].toLowerCase(), tag = '<' + m[1] + m[2] + '>';
    if (!L15_KNOWN.has(name)) return L('لا نعرف في هذا الدرس وسماً اسمه `' + tag + '`. اقرأه حرفاً حرفاً.', 'We know no tag called `' + tag + '` in this lesson. Read it letter by letter.');
    if (CK_VOID.has(name)) { if (m[1]) return L('`<' + name + '>` لا يُغلق: احذف `' + tag + '`.', '`<' + name + '>` has no closing tag: delete `' + tag + '`.'); continue; }
    /* on the raw text: the parser would quietly close the paragraph (<p><ul> becomes <p></p><ul>) and hide the mistake */
    if (!m[1] && L15_BLOCK.has(name) && L15_TEXTBOX.some(x => n[x] > 0)) return L15_NESTED();
    n[name] = (n[name] || 0) + (m[1] ? -1 : 1);
    if (n[name] < 0) return L('`' + tag + '` يُغلق وسماً لم يُفتح قبله. احذفه، أو اكتب `<' + name + '>` قبله.', '`' + tag + '` closes a tag that was not opened before it. Delete it, or type `<' + name + '>` before it.');
  }
  /* code-kit: closing tags in the wrong order (<p><strong>x</p></strong>) and attributes glued to a quote (alt="x"width="200") */
  const tp = ckTagProblems(s)[0];
  if (tp) return ckTagHint(tp);
  const open = Object.keys(n).filter(k => n[k] > 0);
  if (open.length) return l15Open(c) || L('الوسم `<' + open[0] + '>` مفتوح بلا إغلاق. أضف `</' + open[0] + '>`.', 'The tag `<' + open[0] + '>` is open with no closing tag. Add `</' + open[0] + '>`.');
  const end = i => s.indexOf('>', i) + 1, b0 = low.search(/<body[\s>]/), b1 = low.lastIndexOf('</body'), e1 = low.lastIndexOf('</html'), h0 = low.search(/<head[\s>]/), h1 = low.indexOf('</head');
  if (b0 < 0 || b1 < b0) return L('الهيكل انكسر: يجب أن يبقى `<body>` و `</body>`. اضغط «↺ من البداية» إن احتجت.', 'The skeleton broke: `<body>` and `</body>` must stay. Press “↺ Start over” if you need to.');
  if (e1 >= 0 && s.slice(end(e1)).trim()) return L('كتبت شيئاً بعد `</html>`. كل ما يراه الزائر يُكتب بين `<body>` و `</body>`.', 'You typed something after `</html>`. Everything the visitor sees goes between `<body>` and `</body>`.');
  if (s.slice(end(b1), e1 >= 0 ? e1 : undefined).trim()) return L('كتبت شيئاً بين `</body>` و `</html>`. انقله إلى داخل `<body>`.', 'You typed something between `</body>` and `</html>`. Move it inside `<body>`.');
  if (h1 >= 0 && h1 < b0 && s.slice(end(h1), b0).trim()) return L('كتبت شيئاً بين `</head>` و `<body>`. انقله إلى داخل `<body>`.', 'You typed something between `</head>` and `<body>`. Move it inside `<body>`.');
  if (h0 >= 0 && h1 > h0 && s.slice(end(h0), h1).replace(/<meta\b[^>]*>|<title\b[^>]*>[\s\S]*?<\/title\s*>/gi, '').trim()) return L('كتبت شيئاً داخل `<head>`، والزائر لا يرى ما فيه. انقله إلى داخل `<body>`.', 'You typed something inside `<head>`, and the visitor never sees what is there. Move it inside `<body>`.');
  const doc = new DOMParser().parseFromString(s, 'text/html');
  if (doc.querySelector(':is(h1,h2,h3,h4,h5,h6,p) :is(h1,h2,h3,h4,h5,h6,p,ul,ol,li)')) return L15_NESTED();
  if ([...doc.querySelectorAll('ul, ol')].some(l => [...l.childNodes].some(k => (k.nodeType === 3 && k.nodeValue.trim()) || (k.nodeType === 1 && k.tagName !== 'LI'))))
    return L('داخل القائمة لا يُكتب إلا عناصر `<li>`. ضع كل كلام بين `<li>` و `</li>`.', 'Only `<li>` items go inside a list. Put all the words between `<li>` and `</li>`.');
  return '';
}
/* first in every goal list: while the raw code is broken, the parsed page (and so every other hint) can be wrong */
const l15FrameGoal = () => ({ t: L('كل شيء داخل `<body>`، وكل وسم مغلق', 'Everything inside `<body>`, every tag closed'), ok: (d, c) => !l15Frame(c), hint: (d, c) => l15Frame(c) });
/* code-kit's caret option: where the caret waits when the station opens and after «↺ من البداية» (the first empty line) */
const l15Empty = start => start.indexOf('\n\n') + 1;
/* a path from the site's root (/images/…) breaks when the page is opened by double-click or from another folder: this lesson teaches paths from the page */
const l15Root = s => /^\s*\/(?!\/)/.test(s || '');
const l15RootHint = eg => L('لا تبدأ المسار بـ `/`. ابدأ من مكان صفحتك، مثل `' + eg + '`.', 'Do not start the path with `/`. Start from where your page is, like `' + eg + '`.');
/* a width="" that is not a plain number (200px, 50%, abc): its value, or null */
const l15BadWidth = d => { const i = [...d.querySelectorAll('img[width]')].find(x => !/^\s*\d+\s*$/.test(x.getAttribute('width'))); return i ? i.getAttribute('width') : null; };
const l15WidthHint = v => L('العرض رقم وحده، بلا `px` ولا حروف: اكتب `width="200"` بدل `width="' + v + '"`.', 'The width is a number on its own, with no `px` or letters: type `width="200"` instead of `width="' + v + '"`.');

/* ===== the fake site. Mazen has no computer and the editor has no files: pictures are small drawings (SVG data URIs), pages are strings ===== */
/* width and height give each drawing a natural size, like a real photo file: three times its drawing box (480 x 300, the logo 300 x 300),
   wider than the phone, so a picture with no width="" fills the page and width="200" really makes it smaller */
const l15Svg = (box, body) => { const [, , w, hh] = box.split(' '); return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w * 3 + '" height="' + hh * 3 + '" viewBox="' + box + '">' + body + '</svg>'); };
const L15_IMG = {
  'images/stadium.jpg': l15Svg('0 0 160 100', '<rect width="160" height="100" fill="#8fd0f5"/><rect y="16" width="160" height="27" fill="#4b5878"/>'
    + Array.from({ length: 40 }, (x, i) => '<circle cx="' + (6 + (i % 20) * 8) + '" cy="' + (23 + Math.floor(i / 20) * 10) + '" r="3" fill="' + ['#ffd36b', '#ff7d92', '#ffffff', '#86bdff'][i % 4] + '"/>').join('')
    + '<rect y="43" width="160" height="57" fill="#2f9e4f"/><g fill="none" stroke="#fff" stroke-width="1.6"><rect x="8" y="49" width="144" height="45"/><path d="M80 49v45"/><circle cx="80" cy="71.5" r="10"/><rect x="8" y="62" width="14" height="19"/><rect x="138" y="62" width="14" height="19"/></g>'),
  'images/team.jpg': l15Svg('0 0 160 100', '<rect width="160" height="100" fill="#d6ecff"/><rect y="74" width="160" height="26" fill="#2f9e4f"/>'
    + [40, 80, 120].map((x, i) => '<circle cx="' + x + '" cy="33" r="11" fill="#b9825a"/><rect x="' + (x - 15) + '" y="46" width="30" height="34" rx="9" fill="#0b6b3a"/><text x="' + x + '" y="69" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">' + [7, 9, 10][i] + '</text>').join('')),
  'images/ball.jpg': l15Svg('0 0 160 100', '<rect width="160" height="100" fill="#2f9e4f"/><ellipse cx="80" cy="88" rx="30" ry="5" fill="#1d6b34"/><circle cx="80" cy="50" r="34" fill="#fff" stroke="#222" stroke-width="2"/><polygon points="80,37 92,46 88,60 72,60 68,46" fill="#222"/><path d="M80 37V16M92 46l18-6M88 60l11 16M72 60l-11 16M68 46l-18-6" stroke="#222" stroke-width="2" fill="none"/>'),
  'images/logo.png': l15Svg('0 0 100 100', '<path d="M50 5L89 17v31c0 24-17 40-39 48C28 88 11 72 11 48V17z" fill="#ffc65c" stroke="#0b6b3a" stroke-width="6"/><path d="M24 58c10-17 31-25 52-19-9 2-15 8-17 16-7-4-17-3-25 8z" fill="#0b6b3a"/><circle cx="64" cy="41" r="3" fill="#0b6b3a"/>'),
};
const L15_SITE = 'https://site.invalid/';          /* the student's site folder, as a base for the URL parser */
const L15_WIKI = 'https://www.mawsoua.example/';   /* a made-up encyclopedia on "another site" */
/* where a link or a picture points, seen from the page `from`: { to: 'images/logo.png', site: true } inside his site, { to: 'https://…', site: false } outside */
function l15Where(from, href) {
  const raw = String(href == null ? '' : href).trim();
  if (l15Root(raw)) return { to: raw, site: false, hash: '', root: true };   /* /facts.html: from the root, not from his page (File not found) */
  let u;
  try { u = new URL(raw, /^https?:/i.test(from) ? from : L15_SITE + from); } catch (e) { return { to: '', site: false, hash: '' }; }
  let hash = u.hash.slice(1), to = u.href.replace(/#.*$/, '');
  try { hash = decodeURIComponent(hash); } catch (e) {}
  if (!to.startsWith(L15_SITE)) return { to, site: false, hash };
  to = to.slice(L15_SITE.length);
  try { to = decodeURIComponent(to); } catch (e) {}
  return { to, site: true, hash };
}
/* the links of a parsed page: [{ to, site, hash, text, a }] */
const l15Links = (doc, from) => [...doc.querySelectorAll('a[href]')].map(a => Object.assign(l15Where(from, a.getAttribute('href')), { a, text: a.textContent.trim() }));
const l15Src = (from, img) => { const w = l15Where(from, img.getAttribute('src') || ''); return w.site && L15_IMG[w.to] ? w.to : null; };

/* the page as safe elements: only the tags below and no attributes of his, except what the page needs. Links call go(), pictures come from L15_IMG */
const L15_TAGS = new Set('h1 h2 h3 h4 h5 h6 p ul ol li a img strong em b i u br hr span div nav header footer main section small'.split(' '));
function l15Render(code, from, go, off) {
  const doc = new DOMParser().parseFromString(code, 'text/html');
  const walk = n => {
    if (n.nodeType === 3) return [document.createTextNode(n.nodeValue)];
    if (n.nodeType !== 1) return [];
    const tag = n.tagName.toLowerCase(), kids = () => [...n.childNodes].flatMap(walk);
    if (!L15_TAGS.has(tag)) return kids();
    if (tag === 'img') return [l15Img(n, from, off)];
    const el = document.createElement(tag);
    if (n.id) el.setAttribute('data-l15id', n.id);
    if (tag === 'a' && n.hasAttribute('href')) {
      el.className = 'l15-a'; el.setAttribute('role', 'link'); el.tabIndex = 0;
      el.addEventListener('click', e => { e.preventDefault(); go(n.getAttribute('href'), (n.getAttribute('target') || '').toLowerCase(), el); });
    }
    el.append(...kids());
    return [el];
  };
  const dir = (doc.documentElement.getAttribute('dir') || '').toLowerCase();
  return { dir: dir === 'rtl' ? 'rtl' : 'ltr', lang: doc.documentElement.getAttribute('lang') || '', nodes: [...doc.body.childNodes].flatMap(walk) };
}
function l15Img(n, from, off) {
  const alt = n.getAttribute('alt') || '', w = parseInt(n.getAttribute('width'), 10), key = n.hasAttribute('src') ? l15Src(from, n) : null;
  if (key && !off) {
    const im = h('img', { src: L15_IMG[key], alt, class: 'l15-img' });
    /* the page's sheet reverts every author style, the width="" hint too, so the width also goes in the element's own style */
    if (w > 0) { im.setAttribute('width', Math.min(w, 2000)); im.style.width = Math.min(w, 2000) + 'px'; }
    return im;
  }
  /* like a real browser: a broken picture shows its alt text in its place */
  return h('span', { class: 'l15-broken' }, h('i', {}, '🖼️'), alt ? h('span', {}, alt) : null);
}
const l15NotFound = (key, web) => h('div', { class: 'l15-404' }, h('i', {}, web ? '🌐' : '😕'), h('b', { class: 'ltr' }, web ? 'This site can’t be reached' : 'File not found'),
  h('span', {}, web ? L('محرّر التدريب بلا إنترنت، وهذا الموقع ليس جزءاً من موقعك.', 'The practice editor has no internet, and this site is not part of yours.') : L('لا يوجد ملف بهذا الاسم في هذا المكان:', 'There is no file with this name in this place:')),
  h('code', { class: 'l15-code' }, key || ' '));

/* a phone browser for the fake site: back, address bar, number of tabs, and the page.
   o = { files: () => ({ key: code }), height, start, onNav(info) }; key = 'index.html' inside his site, or a full https:// address.
   info = { via: 'link' | 'back' | 'tab', from, to, hash, img (the tapped link holds a picture), blank (target="_blank") } */
function l15Browser(o) {
  const tabs = [];
  let t = 0, off = false;
  const page = h('div', { class: 'l15-page', style: 'height:' + (o.height || 280) + 'px' });
  const url = h('span', { class: 'l15-url' }), count = h('b', {});
  const cur = () => tabs[t] && tabs[t].h[tabs[t].i];
  const nav = info => { if (o.onNav) o.onNav(info); };
  const back = h('button', { class: 'l15-back', type: 'button', 'aria-label': L('رجوع', 'Back'), onclick: () => {
    const tb = tabs[t];
    if (!tb || !tb.i) { Snd.play('bad'); replay(back, 'shake'); return; }
    const from = tb.h[tb.i].key; tb.i--; Snd.play('click'); paint(tb.h[tb.i].hash);
    nav({ via: 'back', from, to: tb.h[tb.i].key });
  } }, '←');
  const tabBtn = h('button', { class: 'l15-tabs', type: 'button', 'aria-label': L('التبويبات', 'Tabs'), onclick: () => {
    if (tabs.length < 2) { Snd.play('bad'); replay(tabBtn, 'shake'); return; }
    t = (t + 1) % tabs.length; Snd.play('pick'); paint(cur().hash);
    nav({ via: 'tab', to: cur().key });
  } }, count);
  function jump(id) {
    let el = null;
    try { el = page.querySelector('[data-l15id="' + CSS.escape(id) + '"]'); } catch (e) {}
    if (!el) return;
    page.scrollTop += el.getBoundingClientRect().top - page.getBoundingClientRect().top - 6;
    replay(el, 'l15-flash');
  }
  function paint(hash) {
    const loc = cur();
    count.textContent = Math.max(1, tabs.length);
    back.classList.toggle('l15-dim', !tabs[t] || !tabs[t].i);
    page.scrollTop = 0;
    if (!loc) {
      url.textContent = 'index.html'; page.dir = L('rtl', 'ltr');
      page.replaceChildren(h('div', { class: 'l15-ph' }, L('اضغط «▶ شغّل» لترى صفحتك هنا', 'Press “▶ Run” to see your page here')));
      return;
    }
    url.textContent = loc.key + (loc.hash ? '#' + loc.hash : '');
    const code = o.files()[loc.key];
    if (code == null) { page.dir = L('rtl', 'ltr'); page.removeAttribute('lang'); page.replaceChildren(l15NotFound(loc.key, /^[a-z][\w+.-]*:/i.test(loc.key))); return; }
    const r = l15Render(code, loc.key, go, off);
    page.dir = r.dir; page.lang = r.lang;
    page.replaceChildren(...r.nodes);
    if (hash) jump(hash);
  }
  function go(href, target, a) {
    const loc = cur();
    if (!loc) return;
    const w = l15Where(loc.key, href), info = { via: 'link', from: loc.key, to: w.to, hash: w.hash, img: !!a.querySelector('img,.l15-broken'), blank: target === '_blank' };
    Snd.play('pick');
    if (info.blank) { tabs.push({ h: [{ key: w.to, hash: w.hash }], i: 0 }); t = tabs.length - 1; paint(w.hash); replay(tabBtn, 'bump'); }
    else if (w.to === loc.key && w.hash) { loc.hash = w.hash; url.textContent = loc.key + '#' + w.hash; jump(w.hash); }
    else { const tb = tabs[t]; tb.h = tb.h.slice(0, tb.i + 1); tb.h.push({ key: w.to, hash: w.hash }); tb.i++; paint(w.hash); }
    nav(info);
  }
  /* show a page in the current tab (after a Run) */
  function open(key) {
    if (!tabs.length) { tabs.push({ h: [{ key, hash: '' }], i: 0 }); t = 0; }
    else { const tb = tabs[t], c = tb.h[tb.i]; if (c.key !== key || c.hash) { tb.h = tb.h.slice(0, tb.i + 1); tb.h.push({ key, hash: '' }); tb.i++; } }
    paint();
  }
  const el = h('div', { class: 'l15-phone' }, h('div', { class: 'l15-top' }, back, url, tabBtn), h('div', { class: 'l15-screen' }, page));
  if (o.start) open(o.start); else paint();
  return { el, page, open, reload: () => paint(cur() && cur().hash), setOff(v) { off = !!v; paint(); }, at: () => (cur() ? cur().key : null) };
}

/* the practice editor with this lesson's browser in place of its preview, so links can be tapped and pictures come from the fake folder.
   o = codeEditor options + { site: shared { key: code } (the code of each page at its last Run), file: 'index.html', br: a shared browser (optional), height, onNav } */
function l15Ed(o) {
  const site = o.site;
  if (site[o.file] == null) site[o.file] = o.start;
  const br = o.br || l15Browser({ files: () => site, height: o.height || 260, onNav: o.onNav });
  const ed = codeEditor(Object.assign({}, o, { file: 'site/' + o.file, onRun: (res, e) => {
    site[o.file] = res.code; br.open(o.file); l15Show(br.el);
    if (o.onRun) o.onRun(res, e);
  } }));
  if (o.br) ed.phone.el.remove(); else ed.phone.el.replaceWith(br.el);
  return { ed, br };
}

/* the images folder: the four pictures with their file names */
function l15Folder(note) {
  return h('div', { class: 'l15-folder' },
    h('div', { class: 'l15-ftop' }, h('span', { class: 'ltr' }, '📁 site/images/'), note ? h('small', {}, note) : null),
    h('div', { class: 'l15-thumbs' }, Object.keys(L15_IMG).map(k => h('figure', { class: 'l15-thumb' }, h('img', { src: L15_IMG[k], alt: '' }), h('figcaption', { class: 'ltr' }, k.slice(7))))));
}
/* the site folder as a tree. marks = { key: [label, class] } */
const L15_TREE = [[0, '📁', 'site', 'site/'], [1, '📄', 'index.html', 'index.html'], [1, '📄', 'facts.html', 'facts.html'], [1, '📁', 'images', 'images/'], [2, '🖼️', 'stadium.jpg', 'images/stadium.jpg'],
  [2, '🖼️', 'logo.png', 'images/logo.png'], [1, '📁', 'pages', 'pages/'], [2, '📄', 'history.html', 'pages/history.html']];
function l15Tree(marks) {
  return h('div', { class: 'l15-tree' }, L15_TREE.map(([d, ic, name, key]) => {
    const m = marks[key];
    return h('div', { class: 'l15-row' + (m ? ' ' + m[1] : ''), style: 'padding-left:' + (8 + d * 22) + 'px' }, h('i', {}, ic), h('span', {}, name + (ic === '📁' ? '/' : '')), m ? h('b', {}, m[0]) : null);
  }));
}

/* ===== the link race: a made-up mini encyclopedia (every fact in it is true). [id, title ar, title en, text ar, text en]; [[id|words]] is a link ===== */
const L15_RACE = [
  ['football', 'كرة القدم', 'Football',
    'كرة القدم رياضة يلعبها فريقان، في كل فريق 11 لاعباً. يحاول كل فريق أن يُدخل الكرة في مرمى الفريق الآخر. ومن أشهر أنديتها في [[riyadh|الرياض]]: الهلال والنصر. وأكبر بطولاتها [[world-cup|كأس العالم]].',
    'Football is a sport played by two teams of 11 players each. Each team tries to get the ball into the other team’s goal. Among its famous clubs in [[riyadh|Riyadh]] are Al Hilal and Al Nassr. Its biggest tournament is the [[world-cup|World Cup]].'],
  ['world-cup', 'كأس العالم', 'World Cup',
    'كأس العالم أكبر بطولة في [[football|كرة القدم]]. تتنافس فيها منتخبات الدول، وتُقام كل أربع سنوات. وستستضيفها [[saudi-arabia|السعودية]] عام 2034.',
    'The World Cup is the biggest tournament in [[football|football]]. National teams compete in it, and it is held every four years. [[saudi-arabia|Saudi Arabia]] will host it in 2034.'],
  ['riyadh', 'الرياض', 'Riyadh',
    'الرياض عاصمة [[saudi-arabia|السعودية]] وأكبر مدنها. وفيها أندية كبيرة في [[football|كرة القدم]].',
    'Riyadh is the capital of [[saudi-arabia|Saudi Arabia]] and its biggest city. It has big [[football|football]] clubs.'],
  ['saudi-arabia', 'السعودية', 'Saudi Arabia',
    'المملكة العربية السعودية أكبر دولة في شبه الجزيرة العربية. عاصمتها [[riyadh|الرياض]]، ومن مناطقها [[qassim|القصيم]]. ومن عادات الضيافة فيها أن تُقدَّم [[coffee|القهوة]] للضيف.',
    'Saudi Arabia is the biggest country in the Arabian Peninsula. Its capital is [[riyadh|Riyadh]], and [[qassim|Qassim]] is one of its regions. Serving [[coffee|coffee]] to guests is part of its hospitality.'],
  ['qassim', 'القصيم', 'Qassim',
    'القصيم منطقة في وسط [[saudi-arabia|السعودية]]، وأكبر مدنها بريدة. وتشتهر بالنخيل والتمور.',
    'Qassim is a region in the middle of [[saudi-arabia|Saudi Arabia]]. Its biggest city is Buraydah. It is famous for palm trees and dates.'],
  ['coffee', 'القهوة', 'Coffee',
    'القهوة مشروب يُصنع من حبوب البن بعد تحميصها وطحنها. والقهوة السعودية تُقدَّم في فناجين صغيرة، وغالباً مع التمر.',
    'Coffee is a drink made from coffee beans after they are roasted and ground. Saudi coffee is served in small cups, often with dates.'],
];
const l15Wiki = () => Object.fromEntries(L15_RACE.map(p => [L15_WIKI + p[0], l15Page(L(p[1], p[2]), [
  '<p><small>📚 ' + L('الموسوعة الصغيرة', 'The Mini Encyclopedia') + '</small></p>',
  '<h1>' + L(p[1], p[2]) + '</h1>',
  '<p>' + L(p[3], p[4]).replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g, '<a href="$1">$2</a>') + '</p>'])]));

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['صفحة الدرس الماضي كانت وحيدة: لا شيء يصل إليها ولا يخرج منها. اليوم تصير موقعاً: صفحات تتصل بالروابط، وفيها قوائم وصور.', 'Last lesson’s page stood alone: nothing led to it and nothing left it. Today it becomes a site: pages joined by links, with lists and pictures.'],
    ['لا كمبيوتر بعد: الكتابة كلها في محرّر التدريب، والجوال تحته متصفح صغير تضغط فيه الروابط حقاً.', 'Still no computer: all the typing happens in the practice editor, and under it a small phone browser where the links really work.'],
    ['قاعدة البيت ما زالت كما هي: هو يكتب، وأنت تلمّح. وقبل كل «▶ شغّل»: ماذا تتوقع أن ترى؟','The house rule stays: he types, you hint. And before every “▶ Run”: what do you expect to see?'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = '<a>', slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الخامسة عشرة · دبلوم برمجة الويب', 'Lecture fifteen · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً يا مازن. اليوم تتعلّم الوسم الذي يصنع الروابط:', 'Hello, Mazen. Today you learn the tag that makes links:')),
      slot,
      h('p', { class: 'w-line' }, L('صفحتك الوحيدة تصير موقعاً: قوائم، وروابط بين الصفحات، وصور.', 'Your lonely page becomes a site: lists, links between pages, and pictures.')),
      h('div', { class: 'w-promise' }, [L('📋 قوائم', '📋 Lists'), L('🔗 روابط', '🔗 Links'), L('🖼️ صور', '🖼️ Pictures'), L('🕵️ لغز الصور المكسورة', '🕵️ The broken picture mystery')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ابدأ ✦', 'Start ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: lesson 14 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed?'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الدرس 14: جسم الصفحة، وحذف وسم الإغلاق، والخاصية. دعه يجيب وحده.', 'Three questions from lesson 14: the page’s body, deleting a closing tag, and the attribute. Let him answer alone.'],
    ['السؤال الثالث جسر إلى اليوم: الخاصية (attribute). اليوم يقابل ثلاث خصائص جديدة: `href` و `src` و `alt`.', 'The third question is the bridge to today: the attribute. Today he meets three new ones: `href`, `src` and `alt`.'],
    ['إن أخطأ فلا تشرح من جديد. التلميح الأحمر يكفي.', 'If he slips, do not re-teach. The red hint is enough.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الروابط: ماذا بقي معك؟', 'Before the links: what stayed with you?'), L('ثلاثة أسئلة سريعة من درس الهيكل.', 'Three quick questions from the skeleton lesson.'));
    const QS = [
      { q: L('أين نكتب كل ما يراه الزائر في الصفحة؟', 'Where do we write everything the visitor sees on the page?'),
        opts: [[h('span', {}, rich(L('داخل `<body>`', 'Inside `<body>`'))), true], [h('span', {}, rich(L('داخل `<head>`', 'Inside `<head>`'))), false], [h('span', {}, rich(L('داخل `<title>`', 'Inside `<title>`'))), false]],
        ok: l15I(L('صحيح: `<body>` جسم الصفحة. واليوم تضع فيه قوائم وروابط وصوراً.', 'Correct: `<body>` is the page’s body. Today you put lists, links and pictures in it.')),
        no: l15I(L('`<head>` معلومات عن الصفحة لا تظهر فيها. فأين يعيش ما يراه الزائر؟', '`<head>` is information about the page that is not shown. So where does what the visitor sees live?')) },
      { q: h('span', {}, rich(L('في الدرس الماضي حذفت `</h1>`. ماذا فعل المتصفح؟', 'Last lesson you deleted `</h1>`. What did the browser do?'))),
        opts: [[L('اعتبر كل ما بعد العنوان جزءاً منه، فصار النص كله كبيراً وعريضاً', 'It treated everything after the heading as part of it, so all the text became big and bold'), true], [L('أظهر رسالة خطأ حمراء وتوقف', 'It showed a red error message and stopped'), false], [L('حذف الصفحة كلها', 'It deleted the whole page'), false]],
        ok: L('صحيح. المتصفح لا يشتكي: يخمّن ويكمل بصمت. وستراه اليوم يفعلها مع الصور المكسورة.', 'Right. The browser never complains: it guesses and carries on silently. Today you will see it do that with broken pictures.'),
        no: L('تذكّر جرّة الأخطاء: هل ظهرت رسالة خطأ؟ أم تغيّر شكل الفقرتين؟', 'Remember the Bug Jar: did an error message appear? Or did the two paragraphs change their look?') },
      { q: h('span', {}, rich(L('`dir="rtl"` تُكتب داخل وسم الفتح `<html>`. ما اسمها؟', '`dir="rtl"` goes inside the opening tag `<html>`. What is it called?'))),
        opts: [[l15Term('خاصية', 'attribute'), true], [l15Term('وسم', 'tag'), false], [l15Term('تعليق', 'comment'), false]],
        ok: l15I(L('نعم: خاصية (attribute). واليوم تلتقي بثلاث خصائص جديدة: `href` و `src` و `alt`.', 'Yes: an attribute. Today you meet three new ones: `href`, `src` and `alt`.')),
        no: L('هي ليست وسماً جديداً: تعيش داخل وسم موجود. ما اسمها؟', 'It is not a new tag: it lives inside a tag that is already there. What is it called?') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. اليوم تتصل صفحاتك ببعضها، وتضع فيها صوراً.', 'Your memory is working. Today your pages connect to each other and get pictures.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: the link race in a made-up encyclopedia ===== */
SCENES.push({ id: 'race', star: true, name: ['سباق الروابط', 'The link race'], mins: 7,
  notes: [
    ['على الكمبيوتر تُلعب هذه في ويكيبيديا: يفتح مقالة عن موضوعه ويصل إلى «السعودية» أو «القهوة» بالروابط فقط. هنا موسوعة صغيرة داخل المحاضرة، وكل ما فيها صحيح.', 'On a computer this is played on Wikipedia: he opens an article about his topic and reaches “Saudi Arabia” or “Coffee” by links only. Here it is a small encyclopedia inside the lecture, and everything in it is true.'],
    ['القاعدة: لا بحث ولا كتابة عنوان. الكلمات الزرقاء فقط. و «←» يرجع خطوة.', 'The rule: no search and no typing an address. Only the blue words. “←” goes back one step.'],
    ['الجملة التي تبقى: الويب صفحات تجمعها الروابط. واليوم يصنع روابطه بنفسه.', 'The sentence that must stay: the web is pages joined by links. Today he makes his own.'],
    ['في البيت، إن أحبّ: يلعبها على ويكيبيديا في جواله ويعدّ ضغطاته.', 'At home, if he likes: he plays it on Wikipedia on his phone and counts his taps.'],
  ],
  render(root, ctx) {
    head(root, this, L('سباق الروابط 🏁', 'The link race 🏁'),
      [L('ابدأ من صفحة «كرة القدم» وصِل إلى صفحة «القهوة». الممنوع: البحث. المسموح: الكلمات الزرقاء فقط، أي الروابط ', 'Start on the “Football” page and reach the “Coffee” page. Not allowed: search. Allowed: only the blue words, the links '), l15B('روابط', 'links'), '.']);
    let taps = 0, won = false;
    const goal = h('span', { class: 'chip' }, '🎯 ' + L('الهدف: القهوة', 'Goal: Coffee')), tapsEl = h('span', { class: 'chip l15-taps' });
    const paintTaps = () => { tapsEl.textContent = '👆 ' + L('ضغطاتك: ', 'Your taps: ') + taps; };
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const files = l15Wiki();
    const br = l15Browser({ files: () => files, start: L15_WIKI + 'football', height: 300, onNav: i => {
      if (won || i.via !== 'link') return;
      taps++; paintTaps();
      if (i.to !== L15_WIKI + 'coffee') { say(msg, L('صفحة جديدة! ابحث فيها عن رابط يقرّبك من القهوة.', 'A new page! Look for a link that brings you closer to Coffee.'), 'ok'); return; }
      won = true; Snd.play('win'); FX.confetti(80);
      say(msg, L(`وصلت إلى القهوة! عدد ضغطاتك: ${taps}. صفحة بعد صفحة، بالروابط فقط.`, `You reached Coffee! Your taps: ${taps}. Page after page, by links only.`), 'gold');
      card.hidden = false; l15Later(ctx, () => l15Show(card), 400);
      runQuiz(ctx, card, msg, [{
        q: L('ما الذي نقلك من صفحة إلى صفحة؟', 'What carried you from page to page?'),
        opts: [[l15Term('الروابط', 'links'), true], [l15Term('العناوين', 'headings'), false], [L('زر البحث', 'The search button'), false]],
        ok: L('نعم: الويب صفحات تجمعها الروابط. واليوم تصنع روابطك أنت.', 'Yes: the web is pages joined by links. Today you make your own.'),
        no: L('لم يكن هنا بحث. ماذا ضغطت في كل صفحة؟', 'There was no search here. What did you tap on each page?') }], (n, el) => {
        say(msg, l15I(L('كل كلمة زرقاء ضغطتها كانت وسماً واحداً كتبه شخص: `<a>`. بعد قليل تكتبه أنت.', 'Every blue word you tapped was one tag someone typed: `<a>`. Soon you will type it yourself.')), 'gold');
        ctx.done(el);
      });
    } });
    paintTaps();
    root.append(h('div', { class: 'row' }, goal, tapsEl), br.el, msg, card);
    extras(root, ['firstweb']);
  } });

/* ===== 3 · bullets or numbers: <ul>, <ol> and <li> ===== */
SCENES.push({ id: 'lists', star: true, name: ['نقاط أم أرقام؟', 'Two kinds of list'], mins: 5,
  notes: [
    ['القائمة (list) نوعان: غير مرتّبة `<ul>` بنقاط، ومرتّبة `<ol>` بأرقام. وكل سطر فيها عنصر `<li>`.', 'A list comes in two kinds: unordered `<ul>` with bullets, and ordered `<ol>` with numbers. Every line in it is an `<li>`.'],
    ['ليقرأ الأسماء بصوته: unordered list، ordered list، list item. الحروف الأولى تصنع الوسوم: ul و ol و li.', 'Let him read the names aloud: unordered list, ordered list, list item. Their first letters make the tags: ul, ol, li.'],
    ['لاحظ معه: المتصفح يكتب الأرقام والنقاط وحده. نحن نكتب العناصر فقط.', 'Point out: the browser writes the numbers and the bullets by itself. We only write the items.'],
  ],
  render(root, ctx) {
    head(root, this, L('نقاط أم أرقام؟', 'Bullets or numbers?'),
      [L('القائمة ', 'A list '), l15B('قائمة', 'list'), L(' لها نوعان. اتبع الخطوات، وانظر إلى القائمة في الجوال.', ' comes in two kinds. Follow the steps and watch the list on the phone.')]);
    const items = [L('الكرة', 'The ball'), L('الحذاء', 'Football boots'), L('قارورة الماء', 'A water bottle')], EXTRA = L('القميص', 'The shirt');
    let kind = 'ul', step = 0;
    const STEPS = [
      ['ol', ['1) اضغط `<ol>` لتصير القائمة مرتّبة.', '1) Tap `<ol>` to make the list ordered.'], ['ليس بعد: اضغط `<ol>` أولاً.', 'Not yet: tap `<ol>` first.']],
      ['ul', ['2) رجّعها: اضغط `<ul>`.', '2) Put it back: tap `<ul>`.'], ['الآن رجّعها إلى نقاط: اضغط `<ul>`.', 'Now turn it back to bullets: tap `<ul>`.']],
      ['li', ['3) أضف عنصراً جديداً: اضغط `+ <li>`.', '3) Add a new item: tap `+ <li>`.'], ['الآن أضف عنصراً: اضغط `+ <li>`.', 'Now add an item: tap `+ <li>`.']],
    ];
    const SAY = {
      ol: ['`<ol>` قائمة مرتّبة (ordered list): المتصفح وضع الأرقام 1، 2، 3 وحده.', '`<ol>` is an ordered list: the browser added the numbers 1, 2, 3 by itself.'],
      ul: ['`<ul>` قائمة غير مرتّبة (unordered list): نقاط • قبل كل عنصر.', '`<ul>` is an unordered list: a bullet • before every item.'],
      li: ['`<li>` عنصر في القائمة (list item): سطر جديد في القائمة، يُفتح ويُغلق.', '`<li>` is a list item: a new line in the list. It opens and closes.'],
    };
    const stepEl = h('p', { class: 'mission l15-step' }), msg = h('p', { class: 'say' }), code = h('div', { class: 'l15-codebox' });
    const phone = ckPhone({ url: 'index.html', source: false, height: 200 });
    const card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const list = () => ['<' + kind + '>', ...items.map(t => '  <li>' + t + '</li>'), '</' + kind + '>'].join('\n');
    const paint = () => {
      code.replaceChildren(ckCode(list()));
      phone.show(L('<html lang="ar" dir="rtl">', '<html lang="en">') + '\n<h3>' + L('أغراض المباراة', 'Things for the match') + '</h3>\n' + list() + '\n</html>');
      stepEl.replaceChildren(...rich(step < STEPS.length ? L(...STEPS[step][1]) : L('✅ جرّبت النوعين، وأضفت عنصراً.', '✅ You tried both kinds and added an item.')));
    };
    const tap = (id, b) => {
      if (step >= STEPS.length) return;
      if (STEPS[step][0] !== id) { replay(b, 'shake'); Snd.play('bad'); ckSay(msg, L(...STEPS[step][2]), 'no'); return; }
      if (id === 'li') items.push(EXTRA); else kind = id;
      step++; Snd.play('good'); FX.burst(...center(b), 12); paint();
      ckSay(msg, L(...SAY[id]), 'ok');
      if (step < STEPS.length) return;
      card.hidden = false; l15Later(ctx, () => l15Show(card), 500);
      runQuiz(ctx, card, msg, [
        { q: L('أيّ وسم يضع الأرقام 1، 2، 3 قبل العناصر؟', 'Which tag puts the numbers 1, 2, 3 before the items?'),
          opts: [[h('span', {}, rich(L('`<ol>` قائمة مرتّبة (ordered list)', '`<ol>`, an ordered list'))), true], [h('span', {}, rich('`<ul>`')), false], [h('span', {}, rich('`<li>`')), false]],
          ok: l15I(L('صحيح: `<ol>` مرتّبة بأرقام، و `<ul>` غير مرتّبة بنقاط.', 'Correct: `<ol>` is ordered with numbers, `<ul>` is unordered with bullets.')),
          no: L('ارجع بعينك إلى الخطوة 1: أيّ وسم جعل الأرقام تظهر؟', 'Look back at step 1: which tag made the numbers appear?') },
        { q: L('وكل سطر في القائمة، في أيّ وسم يُكتب؟', 'And every line of the list: which tag is it written in?'),
          opts: [[h('span', {}, rich(L('`<li>` عنصر في القائمة (list item)', '`<li>`, a list item'))), true], [h('span', {}, rich('`<p>`')), false], [h('span', {}, rich('`<h1>`')), false]],
          ok: l15I(L('نعم: كل عنصر داخل `<li>` و `</li>`، والعناصر كلها داخل `<ul>` أو `<ol>`.', 'Yes: every item sits inside `<li>` and `</li>`, and all the items sit inside `<ul>` or `<ol>`.')),
          no: L('انظر إلى الكود: ما الوسم الذي يتكرّر في كل سطر؟', 'Look at the code: which tag repeats on every line?') },
      ], (n, el) => {
        say(msg, l15I(L('وسم يحيط بالقائمة كلها (`<ul>` أو `<ol>`)، ووسم `<li>` لكل سطر فيها. والمتصفح يرسم النقاط والأرقام وحده.', 'One tag around the whole list (`<ul>` or `<ol>`), and an `<li>` for each line. The browser draws the bullets and numbers itself.')), 'gold');
        ctx.done(el);
      });
    };
    const btns = h('div', { class: 'l15-kinds' },
      h('button', { class: 'l15-kind', type: 'button', onclick: e => tap('ul', e.currentTarget) }, h('code', {}, '<ul>'), h('small', {}, L('غير مرتّبة', 'unordered'))),
      h('button', { class: 'l15-kind', type: 'button', onclick: e => tap('ol', e.currentTarget) }, h('code', {}, '<ol>'), h('small', {}, L('مرتّبة', 'ordered'))),
      h('button', { class: 'l15-kind', type: 'button', onclick: e => tap('li', e.currentTarget) }, h('code', {}, '+ <li>'), h('small', {}, L('عنصر جديد', 'new item'))));
    root.append(stepEl, btns, msg, code, phone.el, card);
    paint();
  } });

/* ===== 4 · ordered or unordered? ===== */
SCENES.push({ id: 'sort', star: true, name: ['مرتّبة أم لا؟', 'Ordered or not?'], mins: 4,
  notes: [
    ['السؤال الوحيد: هل يهم الترتيب؟ إن كان «من الأول؟ من الثاني؟» مهماً فهي مرتّبة `<ol>`. وإلا فغير مرتّبة `<ul>`.', 'The only question: does the order matter? If “who is first? who is second?” matters, it is ordered, `<ol>`. Otherwise it is unordered, `<ul>`.'],
    ['بعد كل بطاقة اسأله: لو بدّلنا سطرين، هل يتغيّر المعنى؟', 'After each card, ask: if we swapped two lines, would the meaning change?'],
    ['الخطوات (مثل صنع القهوة) مرتّبة دائماً: الترتيب الخطأ يفسد القهوة. تذكّر خوارزمية الشاي من الدرس 5.', 'Steps (like making coffee) are always ordered: the wrong order ruins the coffee. Remember the tea algorithm from lesson 5.'],
  ],
  render(root, ctx) {
    head(root, this, L('مرتّبة أم غير مرتّبة؟', 'Ordered or unordered?'), L('سؤال واحد لكل بطاقة: هل يهم الترتيب؟ اضغط الصندوق الصحيح.', 'One question for each card: does the order matter? Tap the right box.'));
    sortGame(root, ctx, {
      cls: 'two',
      bins: { l15ol: ['قائمة مرتّبة', 'Ordered list', 'الترتيب مهم: 1، 2، 3', 'Order matters: 1, 2, 3'], l15ul: ['قائمة غير مرتّبة', 'Unordered list', 'الترتيب لا يهم: • • •', 'Order does not matter: • • •'] },
      items: [
        ['🏆', 'ترتيب الدوري: الأول والثاني والثالث', 'The league table: first, second, third', 'l15ol'],
        ['🎒', 'أغراض المباراة: الكرة والحذاء والماء', 'Things for the match: ball, boots, water', 'l15ul'],
        ['☕', 'خطوات صنع القهوة', 'The steps to make coffee', 'l15ol'],
        ['🥇', 'أفضل 5 لاعبين عندي', 'My top 5 players', 'l15ol'],
        ['👥', 'أسماء أصدقائي في الفريق', 'My friends on the team', 'l15ul'],
        ['🛒', 'أغراض من البقالة', 'Things from the grocery shop', 'l15ul'],
      ],
      yes: it => l15I(it[3] === 'l15ol' ? L('صحيح! مرتّبة `<ol>`: الترتيب مهم.', 'Correct! Ordered, `<ol>`: the order matters.') : L('صحيح! غير مرتّبة `<ul>`: الترتيب لا يهم.', 'Correct! Unordered, `<ul>`: the order does not matter.')),
      hint: it => (it[3] === 'l15ol' ? L('هنا الترتيب مهم: لو بدّلت سطرين لتغيّر المعنى.', 'Here the order matters: swap two lines and the meaning changes.') : L('هنا لا يهم الترتيب: أيّها كتبت أولاً لا يغيّر شيئاً.', 'Here the order does not matter: which one you write first changes nothing.')),
      end: (card, msg) => {
        say(msg, l15I(L('سؤال واحد يكفي دائماً: هل يهم الترتيب؟ نعم: `<ol>`. لا: `<ul>`.', 'One question is always enough: does the order matter? Yes: `<ol>`. No: `<ul>`.')), 'gold');
        ctx.done(card);
      },
    });
  } });
