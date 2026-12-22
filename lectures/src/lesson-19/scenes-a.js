/* ===== lesson 19 helpers: every top-level name starts with l19 or L19, so nothing clashes with the shared files ===== */
/* plain-text messages (say, runQuiz, the dictionary, presenter notes): code between backticks is isolated left-to-right */
const l19I = ckIso;
const l19N = notes => notes.map(n => n.map(ckIso));
/* a term with its twin beside it: «المحدِّد (selector)» in Arabic, «Selector (المحدِّد)» in English */
const l19Term = (ar, en, enHead) => h('span', {}, L(ar, enHead || en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l19-en' }, '(' + L(en, ar) + ')'));
const l19Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
function l19Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
/* a code chip inside an answer button */
const l19C = s => h('span', {}, rich(s));
const l19Club = () => L('نادي الصقور', 'Falcons Club');

/* ---------- the club's pages (made up, so nothing real is copied) ---------- */
const l19Page = (body, title) => ['<!DOCTYPE html>', L('<html lang="ar" dir="rtl">', '<html lang="en">'), '<head>', '<meta charset="utf-8">', '<title>' + (title || l19Club()) + '</title>', '</head>', '<body>', body, '</body>', '</html>'].join('\n');
/* his site version 1 (lesson 18): index.html, facts.html, ranking.html (and the boss page), semantic tags, the same nav, no CSS yet */
const L19_SITE = ['index.html', 'facts.html', 'ranking.html', 'boss.html'];
const l19ClubBody = () => ['<header>', '<h1>' + l19Club() + ' ⚽</h1>', '</header>',
  '<nav>', '<a href="index.html">' + L('الرئيسية', 'Home') + '</a> ·', '<a href="facts.html">' + L('حقائق', 'Facts') + '</a> ·', '<a href="ranking.html">' + L('الترتيب', 'Table') + '</a>', '</nav>',
  '<main>', '<h2>' + L('المباراة القادمة', 'The next match') + '</h2>', '<p>' + L('الجمعة في بريدة، الساعة 8 مساءً.', 'Friday in Buraydah, at 8 pm.') + '</p>', '</main>',
  '<footer>', '<p>&copy; 2026 ' + l19Club() + '</p>', '</footer>'].join('\n');
const l19ClubPage = () => l19Page(l19ClubBody());
/* the previews have no other pages, so a tap on a link goes nowhere (as in lesson 18) */
const L19_SAFE = 'a{pointer-events:none}';
const l19Safe = html => html.replace('</head>', '<style>' + L19_SAFE + '</style>\n</head>');
/* the two stylesheets the tutor wrote before the lesson (the hook) */
const l19Sheets = () => ({
  'dark.css': ['body {', '  background: #121212;', '  color: #e8e8e8;', '  font-family: Tahoma, sans-serif;', '}', 'h1 {', '  color: #ffc65c;', '  text-align: center;', '}',
    'nav {', '  text-align: center;', '}', 'a {', '  color: #86bdff;', '}', 'footer {', '  color: #9a9a9a;', '}'].join('\n'),
  'falcons.css': ['body {', '  background: #f3efe6;', '  color: #1d2a20;', '  font-family: Tahoma, sans-serif;', '}', 'h1 {', '  background: #0b6b3a;', '  color: white;', '  text-align: center;', '}',
    'nav {', '  text-align: center;', '}', 'h2 {', '  color: #0b6b3a;', '}', 'a {', '  color: #0b6b3a;', '  font-size: 18px;', '}', 'footer {', '  background: #0b6b3a;', '  color: #ffd34d;', '  text-align: center;', '}'].join('\n'),
});
/* a page with a stylesheet painted on it (what the browser shows once <link> has loaded the file) */
const l19With = (html, css) => (css ? html.replace('</head>', '<style>\n' + css + '\n</style>\n</head>') : html);

/* ---------- CSS shown in colour, read-only (the selector rose, the property sky, the value gold), with code-kit's colours ---------- */
function l19CssHtml(css) {
  const sp = (c, s) => '<span class="ck-' + c + '">' + ckEsc(s) + '</span>';
  let out = '', mode = 's', buf = '';
  const flush = () => { if (buf) out += sp(mode === 's' ? 't' : mode === 'p' ? 'a' : 'v', buf); buf = ''; };
  for (const ch of String(css)) {
    if (ch === '{' || ch === '}') { flush(); out += sp('p', ch); mode = ch === '{' ? 'p' : 's'; }
    else if (ch === ':' && mode === 'p') { flush(); out += ':'; mode = 'v'; }
    else if (ch === ';' && mode === 'v') { flush(); out += ';'; mode = 'p'; }
    else if (/\s/.test(ch)) { flush(); out += ch; }
    else buf += ch;
  }
  flush();
  return out;
}
const l19CssCode = css => h('pre', { class: 'ck-show l19-css', html: l19CssHtml(css) });
/* the site folder, drawn: the strip above an editor */
const l19Files = (names, hi) => h('div', { class: 'l19-files' }, h('span', { class: 'l19-dir' }, '📁 site/'),
  names.map(n => h('span', { class: 'l19-fl' + (n === hi ? ' l19-hi' : '') }, (/\.css$/.test(n) ? '🎨 ' : '📄 '), h('bdi', {}, n))));

/* ---------- the practice editor's preview for HTML he types: <link> loads the drawn files ----------
   The preview has no real files, so every <link rel="stylesheet" href="…"> is swapped for the file's CSS when that file is in
   the drawn folder (and dropped when it is not: a missing file paints nothing, as in a real browser). The code is never changed. */
function l19Pv(code, files, extra) {
  const doc = new DOMParser().parseFromString(String(code), 'text/html');
  doc.querySelectorAll('script,iframe,img,audio,video,source,embed,object,base,meta[http-equiv]').forEach(x => x.remove());
  doc.querySelectorAll('link').forEach(ln => {
    const rel = (ln.getAttribute('rel') || '').toLowerCase().split(/\s+/), f = (ln.getAttribute('href') || '').trim().replace(/^\.\//, '');
    if (rel.includes('stylesheet') && Object.prototype.hasOwnProperty.call(files, f)) { const st = doc.createElement('style'); st.textContent = files[f]; ln.replaceWith(st); }
    else ln.remove();
  });
  { const st = doc.createElement('style'); st.textContent = L19_SAFE + (extra || ''); doc.head.append(st); }
  if (!/<html[\s>]/i.test(code)) { doc.documentElement.setAttribute('lang', L('ar', 'en')); doc.documentElement.setAttribute('dir', L('rtl', 'ltr')); }
  return '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
}
/* files: () => { name: css } (read at every Run); extra: CSS painted on the page whatever he types */
function l19Editor(o, files, extra) { const ed = codeEditor(o), show = ed.phone.show; ed.phone.show = c => show(l19Pv(c, files(), extra)); return ed; }
/* raw-code checks for HTML (the parsed doc hides missing quote marks): the n-th opening <tag …>, and one attribute of it */
const l19Tag = (c, tag, n) => (String(c).match(new RegExp('<' + tag + '\\b[^<>]*>', 'gi')) || [])[n || 0] || '';
/* a <tag …> with no > at its end, or with a quote mark that is not closed: '' or a hint (ex: the tag written right) */
function l19Raw(c, tag, ex) {
  if (new RegExp('<' + tag + '\\b[^<>]*(<|$)', 'i').test(c)) return L('وسم `<' + tag + '` ينقصه `>` في آخره: `' + ex + '`', 'The `<' + tag + '` tag is missing its `>` at the end: `' + ex + '`');
  const odd = (t, q) => (t.split(q).length - 1) % 2 === 1;
  return (String(c).match(new RegExp('<' + tag + '\\b[^<>]*>', 'gi')) || []).some(t => odd(t, '"') || odd(t, "'"))
    ? L('علامة التنصيص لم تُغلق: كل قيمة تبدأ بـ `"` وتنتهي بـ `"`، مثل `' + ex + '`', 'A quote mark is not closed: every value starts and ends with `"`, like `' + ex + '`') : '';
}
const l19Att = (t, a) => { const m = t.match(new RegExp('\\s' + a + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')', 'i')); return m ? (m[1] != null ? m[1] : m[2]).trim() : null; };
const l19Bare = (t, a) => new RegExp('\\s' + a + '\\s*=\\s*[^\\s"\'>]', 'i').test(t);
const l19Quotes = a => L('ضع القيمة بين علامتي تنصيص: `' + a + '`', 'Put the value between quote marks: `' + a + '`');
/* every tag that opens is closed, in order, with nothing stray or glued to a quote: the first problem as a hint, or '' */
const l19Tags = c => (ckUnclosed(c).length
  ? L('الوسم `<' + ckUnclosed(c)[0] + '>` مفتوح بلا إغلاق. أضف `</' + ckUnclosed(c)[0] + '>`.', 'The tag `<' + ckUnclosed(c)[0] + '>` is open with no closing tag. Add `</' + ckUnclosed(c)[0] + '>`.')
  : ckTagHint(ckTagProblems(c)[0]));
/* an attribute glued to the quote before it (rel="stylesheet"href=…) hides from the attribute checks, so its hint comes first */
const l19GluedHint = c => ckTagHint(ckTagProblems(c).find(p => p.kind === 'glued'));
/* keys that add an attribute start with a space, so `<p` + the key gives `<p class="` */
const l19AttKey = a => ({ label: a + '="', text: ' ' + a + '="' });
/* a file name in href: '' when it is exactly `want`, else a true hint */
function l19Href(v, want) {
  if (v.replace(/^\.\//, '') === want) return '';
  if (v.replace(/^\//, '') === want) return L('احذف `/` من أول الاسم: الملف في المجلد نفسه مع الصفحة، فيكفي اسمه: `' + want + '`', 'Delete the `/` at the start: the file is in the same folder as the page, so its name is enough: `' + want + '`');
  if (v.toLowerCase() === want) return L('حروف اسم الملف صغيرة كلها: `' + want + '`. على الخادم، الحرف الصغير غير الكبير في أسماء الملفات.', 'The file’s name is all small letters: `' + want + '`. On a server, small and capital letters are different.');
  if (v === want.replace(/\.css$/, '')) return L('اسم الملف ينتهي بـ `.css`: `' + want + '`', 'The file’s name ends in `.css`: `' + want + '`');
  return L('الملف في المجلد اسمه `' + want + '`. اكتبه كما هو تماماً.', 'The file in the folder is called `' + want + '`. Type it exactly as it is.');
}

/* ---------- what the browser really computes ----------
   code-kit's CSS mode paints his stylesheet on a fixed page, and ckStyle reads one exact selector's last rule. Here a check needs
   the real cascade per element ("only this paragraph changed"), so the page and his CSS are written into a hidden, same-origin
   frame (no scripts: the page is ours, and his CSS goes in as text) and getComputedStyle answers: `red`, `#F00`, `#ff0000` and
   `rgb(255,0,0)` all come back as rgb(255, 0, 0). The page with no CSS at all is computed once too, to know what "unchanged" is. */
let l19Fr = null, l19Gen = 0, l19Res = null;
const l19Bases = {};
const L19_CS = ['color', 'backgroundColor', 'fontSize', 'fontFamily', 'textAlign'];
function l19Write(html, css) {
  if (!l19Fr || !l19Fr.isConnected) { l19Fr = h('iframe', { class: 'l19-calc', 'aria-hidden': 'true', tabindex: '-1', title: 'css' }); document.body.append(l19Fr); }
  const d = l19Fr.contentDocument;
  d.open(); d.write(String(html).replace(/<link\b[^>]*>/gi, '')); d.close();
  const st = d.createElement('style'); st.textContent = css; d.head.append(st);
  l19Gen++;
  return { d, els: [...d.querySelectorAll('*')].filter(e => e !== st) };
}
function l19Calc(html, css) {
  css = String(css);
  const key = html + '\u0001' + css;
  if (l19Res && l19Res.key === key && l19Res.gen === l19Gen) return l19Res;
  if (!l19Bases[html]) {
    const b = l19Write(html, ''), w0 = b.d.defaultView;
    l19Bases[html] = b.els.map(e => { const s = w0.getComputedStyle(e), o = {}; L19_CS.forEach(p => { o[p] = s[p]; }); return o; });
  }
  const { d, els } = l19Write(html, css), w = d.defaultView, base = l19Bases[html], lint = l19Lint(css, d);
  const get = (e, p) => (e ? w.getComputedStyle(e)[p] : '');
  const was = (e, p) => (base[els.indexOf(e)] || {})[p];
  l19Res = { key, gen: l19Gen, d, why: lint.why, rules: lint.rules, get, was,
    q: s => d.querySelector(s), qa: s => [...d.querySelectorAll(s)], changed: (e, p) => !!e && get(e, p) !== was(e, p) };
  return l19Res;
}
/* colours: 'rgb(11, 107, 58)' -> [11, 107, 58, 1] */
const l19Rgb = s => { const m = String(s).match(/rgba?\(([^)]*)\)/); if (!m) return null; const n = m[1].split(/[\s,/]+/).filter(Boolean).map(Number); return [n[0], n[1], n[2], n.length > 3 ? n[3] : 1]; };
const l19Same = (a, b) => !!a && !!b && a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
const l19FromHex = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)).concat(1);
const l19Red = c => l19Same(c, [255, 0, 0]) && c[3] === 1;
/* how much lighter one colour is than another (the contrast ratio of the web's readability guidelines: 1 = the same, 21 = black on white) */
const l19Lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const l19Rel = c => 0.2126 * l19Lin(c[0]) + 0.7152 * l19Lin(c[1]) + 0.0722 * l19Lin(c[2]);
const l19Contrast = (a, b) => { const x = l19Rel(a), y = l19Rel(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
/* the colour behind an element: its own background, or the first one up the tree (white when there is none) */
function l19BgOf(C, el) { for (let e = el; e; e = e.parentElement) { const c = l19Rgb(C.get(e, 'backgroundColor')); if (c && c[3] > 0) return c; } return [255, 255, 255, 1]; }
/* readable, by the numbers of the web's guidelines (WCAG, level AA): a contrast of 4.5:1 for normal text, 3:1 for large text (24px, or bold from 18.66px) */
const l19Big = (C, el) => { const px = parseFloat(C.get(el, 'fontSize')); return px >= 24 || (px >= 18.66 && parseInt(C.get(el, 'fontWeight'), 10) >= 700); };
/* '' when the text of el can be seen at all (not see-through, not the colour of its background); else a true hint. who: [ar, en], like ['كلام `p`', 'the `p` text'] */
function l19Unseen(C, el, who) {
  const c = l19Rgb(C.get(el, 'color')), ar = who[0], en = who[1];
  if (!c || c[3] < 1) return L('لا ترى ' + ar + ': لونه شفّاف. اختر لوناً كاملاً بلا شفافية.', 'You cannot see ' + en + ': its colour is see-through. Choose a solid colour.');
  if (l19Same(c, l19BgOf(C, el))) return L('لا ترى ' + ar + ': لونه هو لون خلفيته نفسه. اختر لوناً آخر.', 'You cannot see ' + en + ': it is the same colour as its background. Choose another colour.');
  return '';
}
/* '' when the text of el can be read on what is behind it; else a true hint */
function l19Unread(C, el, who) {
  const u = l19Unseen(C, el, who), ar = who[0], en = who[1];
  if (u) return u;
  const r = l19Contrast(l19Rgb(C.get(el, 'color')), l19BgOf(C, el)), big = l19Big(C, el), bar = big ? 3 : 4.5;
  if (r >= bar) return '';
  const R = '`' + (Math.floor(r * 10) / 10).toFixed(1) + ':1`', B = '`' + bar + ':1`';
  return L('يصعب أن يُقرأ ' + ar + ' فوق خلفيته: نسبة التباين بين اللونين ' + R + '، وإرشادات الويب (WCAG) تطلب ' + B + ' على الأقل ' + (big ? 'للكلام الكبير' : 'للكلام العادي') + '. اختر لوناً أفتح أو أغمق.',
    'It is hard to read ' + en + ' on its background: the contrast between the two colours is ' + R + ', and the web’s guidelines (WCAG) ask for at least ' + B + ' for ' + (big ? 'large' : 'normal') + ' text. Choose a lighter or a darker colour.');
}
/* '' when the background of el can be seen; else a true hint */
function l19BgUnseen(C, el) {
  const x = l19Rgb(C.get(el, 'backgroundColor'));
  if (!x || x[3] < 1) return L('هذه الخلفية شفّافة، فلا تراها. اختر لوناً كاملاً، مثل `gold`.', 'This background is see-through, so you cannot see it. Choose a solid colour, like `gold`.');
  if (l19Same(x, l19BgOf(C, el.parentElement))) return L('هذه الخلفية بلون الصفحة خلفها نفسه، فلا تراها. اختر لوناً آخر، مثل `gold`.', 'This background is the same colour as the page behind it, so you cannot see it. Choose another colour, like `gold`.');
  return '';
}
/* any colour value he typed, as the browser reads it (null when it is not a colour) */
function l19Norm(C, v, prop) {
  const s = C.d.createElement('span'); C.d.body.append(s);
  if (prop === 'color') s.style.color = v; else s.style.background = v;
  const set = prop === 'color' ? s.style.color : s.style.backgroundColor;
  const c = set ? l19Rgb(C.get(s, prop === 'color' ? 'color' : 'backgroundColor')) : null;
  s.remove();
  return c;
}

/* ---------- reading his CSS: the first mistake, as a hint that is true for exactly what he typed ----------
   Returns { why: '' or a hint, rules: [{ sel, decls: [[prop, value], ...] }] } (the rules read before the first mistake).
   Allowed, because a browser accepts them: any case, extra spaces and new lines, a missing ; before }, colour names, #hex in 3 or 6 digits, rgb() with or without spaces. */
const L19_KNOWN = ['color', 'background', 'background-color', 'font-family', 'font-size', 'text-align', 'font-weight', 'font-style', 'text-decoration', 'border', 'margin', 'padding', 'width', 'height'];
const L19_COLP = ['color', 'background', 'background-color'];
const l19Cut = s => { s = String(s).replace(/`/g, "'").replace(/\s+/g, ' ').trim(); return s.length > 40 ? s.slice(0, 38) + '…' : s; };
function l19Dist(a, b) {
  const m = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { let p = m[0]; m[0] = i; for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } }
  return m[b.length];
}
const l19Near = (w, list) => { let best = null, bd = 3; list.forEach(x => { const k = l19Dist(w.toLowerCase(), x.toLowerCase()); if (k < bd) { bd = k; best = x; } }); return best; };
/* split on ch where no bracket is open; the index of the first ch outside brackets */
function l19Split(s, ch) { const out = []; let d = 0, cur = ''; for (const c of s) { if (c === '(') d++; else if (c === ')') d = Math.max(0, d - 1); if (c === ch && !d) { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out; }
const l19Top = (s, ch) => { let d = 0; for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === '(') d++; else if (c === ')') d = Math.max(0, d - 1); else if (c === ch && !d) return i; } return -1; };
const l19Pseudo = p => p.replace(/::?[a-z-]+(\([^)]*\))?/gi, '').trim() || '*';

function l19Lint(css, d) {
  const rules = [], T = (ar, en) => ({ why: L(ar, en), rules });
  const s = String(css).replace(/\/\*[\s\S]*?(?:\*\/|$)/g, m => ' '.repeat(m.length));
  /* the Arabic phone keyboard: ؛ and ، look like ; and , but CSS does not read them so, and it reads only the digits 0-9 */
  const ar = s.match(/[؛،٠-٩۰-۹]/);
  if (ar) return ar[0] === '؛' ? T('في الكود فاصلة منقوطة عربية `؛`، و CSS لا تقرؤها فاصلة منقوطة. استعمل الإنجليزية `;`.', 'The code has an Arabic semicolon `؛`, and CSS does not read it as a semicolon. Use the English `;`.')
    : ar[0] === '،' ? T('في الكود فاصلة عربية `،`، و CSS لا تقرؤها فاصلة. استعمل الإنجليزية `,`.', 'The code has an Arabic comma `،`, and CSS does not read it as a comma. Use the English `,`.')
    : T('في الكود رقم عربي `' + ar[0] + '`، و CSS لا تقرؤه رقماً. استعمل الأرقام الإنجليزية من 0 إلى 9.', 'The code has an Arabic digit `' + ar[0] + '`, and CSS does not read it as a number. Use the English digits 0 to 9.');
  if (/</.test(s)) return T('هذا الصندوق لـ CSS وحدها: لا أوسمة فيه مثل `<style>` أو `<p>`. اكتب القواعد فقط، مثل `h1 { color: red; }`', 'This box is for CSS only: no tags in it such as `<style>` or `<p>`. Type only rules, like `h1 { color: red; }`');
  if (/@/.test(s)) return T('اليوم لا نحتاج `@`. اكتب قواعد فقط، مثل `h1 { color: red; }`', 'Today we do not need `@`. Type only rules, like `h1 { color: red; }`');
  const outside = t => {
    const m = t.match(/^([^\s{}:;,]+)\s+[a-z-]+\s*:/i);
    return T('هذا الجزء خارج القوسين `{ }`: `' + l19Cut(t) + '`. القاعدة: المحدِّد، ثم `{`، ثم الخصائص، ثم `}`، مثل `h1 { color: red; }`' + (m ? '. هل نسيت `{` بعد `' + l19Cut(m[1]) + '`؟' : ''),
      'This part is outside the braces `{ }`: `' + l19Cut(t) + '`. A rule is: the selector, then `{`, then the properties, then `}`, like `h1 { color: red; }`' + (m ? '. Did you forget `{` after `' + l19Cut(m[1]) + '`?' : ''));
  };
  let i = 0;
  for (;;) {
    const rest = s.slice(i), j = rest.search(/[{}]/);
    if (j < 0) { if (rest.trim()) return outside(rest.trim()); break; }
    const sel = rest.slice(0, j).trim();
    if (rest[j] === '}') return sel ? outside(sel) : T('عندك قوس `}` زائد: كل `}` يغلق `{` فُتح قبله. احذف الزائد.', 'You have an extra `}`: every `}` closes a `{` opened before it. Delete the extra one.');
    if (!sel) return T('قبل `{` يُكتب المحدِّد (selector) الذي يختار العنصر، مثل `h1`.', 'Before `{` comes the selector that picks the element, like `h1`.');
    if (/;/.test(sel) || /:\s|:$/.test(sel) || /(^|\s)(color|background|font-size|font-family|text-align)\s*:/i.test(sel)) return outside(sel);
    const open = i + j + 1, r2 = s.slice(open), k = r2.search(/[{}]/), S = '`' + l19Cut(sel) + '`';
    if (r2.trimStart()[0] === '{') return T('عندك `{` زائد بعد المحدِّد ' + S + '. احذفه.', 'You have an extra `{` after the selector ' + S + '. Delete it.');
    if (k < 0 || r2[k] === '{') return T('القاعدة ' + S + ' لم تُغلق: ضع `}` في آخرها' + (k < 0 ? '.' : '، قبل القاعدة التالية.'), 'The ' + S + ' rule is not closed: put `}` at its end' + (k < 0 ? '.' : ', before the next rule.'));
    const bad = l19SelBad(sel, d);
    if (bad) return T(...bad);
    const decls = [];
    for (const part of l19Split(r2.slice(0, k), ';')) {
      const t = part.trim();
      if (!t) continue;
      const w = l19Decl(t);
      if (w.why) return T(...w.why);
      decls.push(w.d);
    }
    rules.push({ sel, decls });
    i = open + k + 1;
  }
  return { why: '', rules };
}
/* one "property: value" */
function l19Decl(t) {
  const c = l19Top(t, ':'), X = '`' + l19Cut(t) + '`', W = (ar, en) => ({ why: [ar, en] });
  if (c < 0) return /=/.test(t) ? W('بين الخاصية وقيمتها تأتي النقطتان `:` لا `=`. هنا: ' + X, 'Between a property and its value comes a colon `:`, not `=`. Here: ' + X)
    : W('الخاصية، ثم النقطتان `:`، ثم القيمة، مثل `color: red;`. هنا لا توجد `:`: ' + X, 'The property, then a colon `:`, then the value, like `color: red;`. Here there is no `:`: ' + X);
  const prop = t.slice(0, c).trim().toLowerCase(), v0 = t.slice(c + 1).trim(), val = v0.replace(/\s*!\s*important\s*$/i, '');
  if (l19Top(v0, ':') >= 0) return W('بين كل خاصيتين تأتي الفاصلة المنقوطة `;`. هنا ناقصة: ' + X, 'Between two properties comes a semicolon `;`. Here it is missing: ' + X);
  if (!prop) return W('قبل `:` يُكتب اسم الخاصية، مثل `color`.', 'Before `:` comes the property’s name, like `color`.');
  const P = '`' + l19Cut(prop) + '`';
  if (/\s/.test(prop)) return W('اسم الخاصية ' + P + ' فيه مسافة. اسم الخاصية كلمة واحدة، وبين أجزائها شَرطة `-`، مثل `font-size`.', 'The property name ' + P + ' has a space in it. A property name is one word, with a dash `-` between its parts, like `font-size`.');
  if (!CSS.supports(prop, 'initial')) {
    if (prop === 'colour') return W('CSS تكتب `colour` بالإملاء الأمريكي: `color`، بلا u.', 'CSS uses the American spelling: `color`, with no u.');
    const n = l19Near(prop, L19_KNOWN);
    return n ? W('لا توجد في CSS خاصية اسمها ' + P + '. هل تقصد `' + n + '`؟', 'CSS has no property called ' + P + '. Did you mean `' + n + '`?')
      : W('لا توجد في CSS خاصية اسمها ' + P + '. خصائص اليوم: `color` و `background` و `font-family` و `font-size` و `text-align`.', 'CSS has no property called ' + P + '. Today’s properties: `color`, `background`, `font-family`, `font-size` and `text-align`.');
  }
  if (!val) return W('اكتب قيمة بعد `' + l19Cut(prop) + ':`، ثم `;`.', 'Type a value after `' + l19Cut(prop) + ':`, then `;`.');
  const V = '`' + l19Cut(val) + '`';
  if ((val.match(/\(/g) || []).length !== (val.match(/\)/g) || []).length) return W('القوس `(` لم يُغلق بـ `)`، مثل `rgb(255, 0, 0)`. هنا: ' + V, 'The bracket `(` is not closed with `)`, like `rgb(255, 0, 0)`. Here: ' + V);
  if (L19_COLP.includes(prop)) {
    /* the browser also takes #rgba and #rrggbbaa (a 4th pair for see-through) and clamps rgb(300, 0, 0) to 255: today's hex is 3 or 6 digits, and each rgb number is one byte */
    const hx = val.split(/\s+/).find(x => /^#/.test(x) && !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(x));
    if (hx && /^#[0-9a-f]*$/i.test(hx)) return W('لون hex هو `#` ثم 6 خانات (أو 3)، مثل `#ff0000`. وعندك هنا: `' + l19Cut(hx) + '`', 'A hex colour is `#` and then 6 digits (or 3), like `#ff0000`. You have: `' + l19Cut(hx) + '`');
    if (/rgba?\s+\(/i.test(val)) return W('لا مسافة بين `rgb` و `(`: `rgb(255, 0, 0)`. هنا: ' + V, 'No space between `rgb` and `(`: `rgb(255, 0, 0)`. Here: ' + V);
    const m = val.match(/rgba?\(([^)]*)\)/i), n3 = m ? m[1].split(/[\s,/]+/).filter(Boolean).slice(0, 3) : [];
    if (n3.some(x => /^-?\d+(\.\d+)?$/.test(x) && (+x < 0 || +x > 255))) return W('كل رقم في `rgb()` من 0 إلى 255 فقط: بايت واحد. هنا: ' + V, 'Each number in `rgb()` is from 0 to 255 only: one byte. Here: ' + V);
  }
  if (!CSS.supports(prop, val)) {
    if (L19_COLP.includes(prop)) {
      if (/^#/.test(val)) return /^#[0-9a-f]*$/i.test(val) ? W('لون hex هو `#` ثم 6 خانات (أو 3)، مثل `#ff0000`. وعندك هنا: ' + V, 'A hex colour is `#` and then 6 digits (or 3), like `#ff0000`. You have: ' + V)
        : W('في hex تُستعمل الأرقام من 0 إلى 9 والحروف من a إلى f فقط، مثل `#ff0000`. هنا: ' + V, 'Hex uses only the digits 0 to 9 and the letters a to f, like `#ff0000`. Here: ' + V);
      if (/^rgb/i.test(val)) return W('`rgb()` فيه ثلاثة أرقام من 0 إلى 255 بين قوسين، بينها فواصل، مثل `rgb(255, 0, 0)`. هنا: ' + V, '`rgb()` holds three numbers from 0 to 255 between brackets, with commas between them, like `rgb(255, 0, 0)`. Here: ' + V);
      if (/^[a-z]+(\s+[a-z]+)+$/i.test(val)) return W('اسم اللون كلمة واحدة بلا مسافات، مثل `darkgreen`. هنا: ' + V, 'A colour name is one word with no spaces, like `darkgreen`. Here: ' + V);
      return W('المتصفح لا يعرف لوناً اسمه ' + V + '. تأكّد من الإملاء، مثل `red` أو `green` أو `blue`.', 'The browser knows no colour called ' + V + '. Check the spelling, like `red`, `green` or `blue`.');
    }
    if (prop === 'font-size') {
      if (/^\d+(\.\d+)?$/.test(val)) return W('بعد الرقم تأتي الوحدة، بلا مسافة: `' + val + 'px`', 'After the number comes the unit, with no space: `' + val + 'px`');
      if (/^\d+(\.\d+)?\s+[a-z%]+$/i.test(val)) return W('لا مسافة بين الرقم ووحدته: `' + val.replace(/\s+/g, '') + '`', 'No space between the number and its unit: `' + val.replace(/\s+/g, '') + '`');
      return W('الحجم رقم ثم وحدة، مثل `20px`. هنا: ' + V, 'A size is a number and then a unit, like `20px`. Here: ' + V);
    }
    if (prop === 'text-align') return /^centre$/i.test(val) ? W('CSS تكتبها بالإملاء الأمريكي: `center`.', 'CSS uses the American spelling: `center`.')
      : W('`text-align` يأخذ `center` أو `right` أو `left`. هنا: ' + V, '`text-align` takes `center`, `right` or `left`. Here: ' + V);
    if (prop === 'font-family') return W('القيمة ' + V + ' لا تصلح لـ `font-family`. أسماء الخطوط بينها فواصل، ولا فاصلة في آخرها، مثل `Tahoma, sans-serif`.', 'The value ' + V + ' does not work for `font-family`. Font names have commas between them and none at the end, like `Tahoma, sans-serif`.');
    return W('القيمة ' + V + ' لا تصلح للخاصية ' + P + '.', 'The value ' + V + ' does not work for the property ' + P + '.');
  }
  return { d: [prop, val] };
}
/* a selector that the browser does not understand, or that picks nothing on this page */
function l19SelBad(sel, d) {
  for (const part of sel.split(',')) {
    const p = part.trim(), X = '`' + l19Cut(p) + '`';
    if (!p) return ['في المحدِّد `' + l19Cut(sel) + '` فاصلة زائدة.', 'The selector `' + l19Cut(sel) + '` has an extra comma.'];
    if (/(^|\s)[.#](\s|$)/.test(p)) return ['بعد `.` أو `#` يأتي الاسم مباشرة، بلا مسافة، مثل `.news` أو `#top`. هنا: ' + X, 'Right after `.` or `#` comes the name, with no space, like `.news` or `#top`. Here: ' + X];
    let hit;
    try { hit = d.querySelector(l19Pseudo(p)); } catch (e) { return ['المتصفح لا يفهم المحدِّد ' + X + '. المحدِّد اسم وسم مثل `h1`، أو صنف بنقطة مثل `.news`، أو معرّف بعلامة # مثل `#top`.', 'The browser does not understand the selector ' + X + '. A selector is a tag name like `h1`, a class with a dot like `.news`, or an id with # like `#top`.']; }
    if (!hit) return l19Miss(p, d);
  }
  return null;
}
function l19Miss(p, d) {
  const X = '`' + l19Cut(p) + '`', m = l19Pseudo(p).match(/^([a-z][a-z0-9]*)?([.#])?([\w-]*)$/i);
  if (!m || (!m[1] && !m[2])) return ['لا يوجد في الصفحة عنصر يطابق المحدِّد ' + X + '.', 'Nothing on the page matches the selector ' + X + '.'];
  const classes = [...new Set([...d.querySelectorAll('[class]')].flatMap(e => [...e.classList]))], ids = [...d.querySelectorAll('[id]')].map(e => e.id);
  const tags = [...new Set([...d.querySelectorAll('body, body *')].map(e => e.tagName.toLowerCase()))];
  const tag = (m[1] || '').toLowerCase(), sym = m[2], name = m[3];
  if (tag && !tags.includes(tag)) {
    const cl = classes.find(x => x.toLowerCase() === tag), id = ids.find(x => x.toLowerCase() === tag);
    if (!sym && cl) return ['`' + cl + '` صنف (class): قبله نقطة: `.' + cl + '`. بدون النقطة يبحث المتصفح عن وسم اسمه `<' + tag + '>`.', '`' + cl + '` is a class: it needs a dot: `.' + cl + '`. Without the dot the browser looks for a tag called `<' + tag + '>`.'];
    if (!sym && id) return ['`' + id + '` معرّف (id): قبله علامة #: `#' + id + '`. بدون # يبحث المتصفح عن وسم اسمه `<' + tag + '>`.', '`' + id + '` is an id: it needs a #: `#' + id + '`. Without the # the browser looks for a tag called `<' + tag + '>`.'];
    const n = l19Near(tag, tags);
    return ['لا يوجد في الصفحة وسم `<' + tag + '>`.' + (n ? ' هل تقصد `' + n + '`؟' : ''), 'There is no `<' + tag + '>` tag on the page.' + (n ? ' Did you mean `' + n + '`?' : '')];
  }
  const list = (a, s) => a.map(x => '`' + s + x + '`').join(L(' و ', ', '));
  /* h1.news when .news exists, but not on an h1 */
  if (tag && sym && (sym === '.' ? classes : ids).includes(name)) return ['`' + sym + name + '` موجود في الصفحة، لكن ليس على وسم `<' + tag + '>`. اكتب `' + sym + name + '` وحده.', '`' + sym + name + '` is on the page, but not on a `<' + tag + '>` tag. Write `' + sym + name + '` alone.'];
  if (sym === '.') {
    if (ids.includes(name)) return ['`' + name + '` معرّف (id) في هذه الصفحة، لا صنف (class). المعرّف يُكتب بعلامة #: `#' + name + '`', '`' + name + '` is an id on this page, not a class. An id is written with #: `#' + name + '`'];
    const ci = classes.find(x => x.toLowerCase() === name.toLowerCase());
    if (ci) return ['اسم الصنف يُكتب كما هو تماماً، بالحروف الصغيرة والكبيرة نفسها: `.' + ci + '`', 'A class name is written exactly as it is, with the same small and capital letters: `.' + ci + '`'];
    const n = l19Near(name, classes);
    return ['لا يوجد في الصفحة عنصر له الصنف `' + name + '`.' + (n ? ' هل تقصد `.' + n + '`؟' : classes.length ? ' الأصناف في الصفحة: ' + list(classes, '.') : ' ولا يوجد في هذه الصفحة أي صنف.'),
      'No element on the page has the class `' + name + '`.' + (n ? ' Did you mean `.' + n + '`?' : classes.length ? ' The classes on the page: ' + list(classes, '.') : ' And this page has no class at all.')];
  }
  if (sym === '#') {
    if (classes.includes(name)) return ['`' + name + '` صنف (class) في هذه الصفحة، لا معرّف (id). الصنف يُكتب بنقطة: `.' + name + '`', '`' + name + '` is a class on this page, not an id. A class is written with a dot: `.' + name + '`'];
    const ci = ids.find(x => x.toLowerCase() === name.toLowerCase());
    if (ci) return ['اسم المعرّف يُكتب كما هو تماماً، بالحروف الصغيرة والكبيرة نفسها: `#' + ci + '`', 'An id is written exactly as it is, with the same small and capital letters: `#' + ci + '`'];
    const n = l19Near(name, ids);
    return ['لا يوجد في الصفحة عنصر له المعرّف `' + name + '`.' + (n ? ' هل تقصد `#' + n + '`؟' : ids.length ? ' المعرّفات في الصفحة: ' + list(ids, '#') : ' ولا يوجد في هذه الصفحة أي معرّف.'),
      'No element on the page has the id `' + name + '`.' + (n ? ' Did you mean `#' + n + '`?' : ids.length ? ' The ids on the page: ' + list(ids, '#') : ' And this page has no id at all.')];
  }
  return ['لا يوجد في الصفحة عنصر يطابق المحدِّد ' + X + '.', 'Nothing on the page matches the selector ' + X + '.'];
}
/* the rules of his sheet that reach this element, and what they declare */
const l19For = (C, el) => (el ? C.rules.filter(r => r.sel.split(',').some(p => { try { return el.matches(l19Pseudo(p.trim())); } catch (e) { return false; } })) : []);
const l19Has = (rs, props) => rs.some(r => r.decls.some(([p]) => props.includes(p)));
const l19Val = (rs, props) => { let v = null; rs.forEach(r => r.decls.forEach(([p, x]) => { if (props.includes(p)) v = x; })); return v; };
/* the hint ladder for "this element needs this property": a mistake in the sheet first, then a missing rule, then a missing property */
function l19Need(C, el, sel, props, ex) {
  if (C.why) return C.why;
  const rs = l19For(C, el);
  if (!rs.length) return L('اكتب قاعدة لـ `' + sel + '`: `' + sel + ' { ' + ex + ' }`', 'Write a rule for `' + sel + '`: `' + sel + ' { ' + ex + ' }`');
  if (!l19Has(rs, props)) return L('داخل قاعدة `' + sel + '` اكتب `' + ex + '`', 'Inside the `' + sel + '` rule type `' + ex + '`');
  return '';
}
const l19Clean = C => ({ ok: !C.why, hint: C.why });

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['المرحلة الرابعة تبدأ اليوم: CSS، ثم الصفحات التي تناسب كل شاشة، وتجربة المستخدم. موقعه من الدرس 18 جاهز، واليوم يلوّنه.', 'Phase 4 starts today: CSS, then pages that fit every screen, and user experience. His site from lesson 18 is ready, and today he paints it.'],
    ['لا كمبيوتر بعد: ملفات CSS وسطر `<link>` وقطّارة الألوان وأدوات المطوّر كلها مرسومة داخل المحاضرة. الكود نفسه هو الكود الحقيقي.', 'Still no computer: the CSS files, the `<link>` line, the colour picker and DevTools are all drawn inside the lecture. The code itself is the real code.'],
    ['مفاتيح المحرّر تتغيّر في CSS: فوق الصندوق `{ } : ; # .` بدل `< > /`.', 'The editor’s keys change for CSS: above the box are `{ } : ; # .` instead of `< > /`.'],
    ['قاعدة البيت: توقّع ثم شغّل. قبل كل «شغّل» اسأله: بأيّ لون سيظهر؟', 'House rule: predict, then run. Before every “Run”, ask him: what colour will it be?'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = 'CSS', slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة التاسعة عشرة · دبلوم برمجة الويب', 'Lecture nineteen · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً يا مازن. موقعك جاهز، واليوم تلوّنه بلغة اسمها', 'Hello, Mazen. Your site is ready, and today you paint it with a language called')),
      slot,
      h('p', { class: 'w-line' }, L('HTML هو الهيكل، و CSS هو الطلاء.', 'HTML is the skeleton. CSS is the paint.')),
      h('div', { class: 'w-promise' }, [L('🎨 ألوان موقعك', '🎨 Your site’s colours'), L('🔤 الخطوط والأحجام', '🔤 Fonts and sizes'), L('🌙 صفحة ليلية', '🌙 A night page')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ابدأ التلوين ✦', 'Start painting ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 18 (the semantic site) ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'Warm-up'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الدرس 18: قائمة التنقّل `<nav>`، والمدقِّق (validator)، ولماذا الأوسمة الدلالية. دعه يجيب وحده.', 'Three questions from lesson 18: the navigation `<nav>`, the validator, and why semantic tags. Let him answer alone.'],
    ['السؤال الثالث جسر إلى اليوم: الأوسمة الدلالية تشرح المعنى، لكنها لا تلوّن شيئاً. التلوين عمل CSS.', 'The third question is a bridge to today: semantic tags explain meaning, but they colour nothing. Colouring is the job of CSS.'],
    ['إن أخطأ فلا تشرح من جديد. التلميح الأحمر يكفي.', 'If he slips, do not re-teach. The red hint is enough.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الألوان: ماذا بقي معك؟', 'Before the colours: what stayed with you?'), L('ثلاثة أسئلة سريعة من درس موقعك الأول.', 'Three quick questions from the lesson of your first site.'));
    const QS = [
      { q: L('قائمة الروابط في أعلى كل صفحة من موقعك: في أيّ وسم دلالي (semantic) نضعها؟', 'The list of links at the top of every page of your site: which semantic tag holds it?'),
        opts: [[l19C('`<nav>`'), true], [l19C('`<footer>`'), false], [l19C('`<p>`'), false]],
        ok: L('صحيح: nav من navigation، قائمة التنقّل، وفيها الروابط نفسها في كل صفحة.', 'Correct: nav, from navigation, holds the same links on every page.'),
        no: l19I(L('`<footer>` تذييل الصفحة في أسفلها. أيّ وسم اسمه يعني «التنقّل»؟', '`<footer>` is the footer at the bottom of the page. Which tag’s name means “navigation”?')) },
      { q: L('ما عمل المدقِّق (validator)؟', 'What does a validator do?'),
        opts: [[L('يجد الأخطاء في كود HTML، واللعبة أن تصل إلى صفر أخطاء', 'It finds the mistakes in HTML code, and the game is to reach zero errors'), true], [L('يلوّن الصفحة', 'It colours the page'), false], [L('ينشر الموقع على الإنترنت', 'It puts the site on the internet'), false]],
        ok: L('صحيح: صفحاتك وصلت إلى صفر أخطاء. هيكلها سليم.', 'Correct: your pages reached zero errors. Their skeleton is sound.'),
        no: L('تذكّر المدقّق في الدرس 18: ماذا كنت تعدّ فيه؟', 'Remember the checker in lesson 18: what did you count?') },
      { q: L('لماذا نكتب `<header>` و `<main>` و `<footer>` بدل صناديق بلا أسماء؟', 'Why do we write `<header>`, `<main>` and `<footer>` instead of boxes with no names?'),
        opts: [[L('اسم الوسم يشرح معناه: يقرؤه محرّك البحث وقارئ الشاشة والمبرمج التالي', 'The tag’s name explains its meaning: a search engine, a screen reader and the next programmer read it'), true], [L('لأنها تجعل الصفحة ملوّنة', 'Because they make the page colourful'), false], [L('لأن الصفحة لا تعمل بدونها', 'Because the page does not work without them'), false]],
        ok: L('صحيح. وهي لا تلوّن شيئاً: صفحتك ما زالت أبيض وأسود. التلوين عمل CSS.', 'Correct. And they colour nothing: your page is still black and white. Colouring is the job of CSS.'),
        no: L('هل صار موقعك ملوّناً حين كتبتها؟ فكّر فيمن يقرأ أسماء الأوسمة.', 'Did your site become colourful when you wrote them? Think about who reads the names of tags.') },
    ].map(q => Object.assign(q, { q: l19I(q.q) }));
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('موقعك له هيكل قوي ونظيف، لكنه أبيض وأسود. اليوم تلوّنه.', 'Your site has a strong, clean skeleton, but it is black and white. Today you paint it.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: the same HTML, two stylesheets, one word in <link> ===== */
SCENES.push({ id: 'paint', star: true, name: ['الطلاء', 'The paint'], mins: 7,
  notes: [
    ['هذا ما تفعله أنت في الخطة أمامه: ملفّا تنسيق كتبتهما قبل الدرس، واحد ليلي وواحد بألوان النادي. هنا هما جاهزان، وهو الذي يبدّل الكلمة.', 'This is what the plan has you do in front of him: two stylesheets written before the lesson, one dark and one in the club’s colours. Here they are ready, and he swaps the word himself.'],
    ['قبل أن يضغط: اسأله: هل سنكتب الصفحة من جديد؟ دعه يخمّن، ثم يرى أن كلمة واحدة في `<link>` تكفي.', 'Before he taps: ask him whether we will rewrite the page. Let him guess, then see that one word in `<link>` is enough.'],
    ['الجملة التي تبقى: الـ HTML نفسه. CSS هو الطلاء.', 'The sentence that must stay: the same HTML. CSS is the paint.'],
    ['ملف التنسيقات (stylesheet) نص عادي امتداده `.css`. ليقرأ معك أول سطرين من الملف الظاهر تحت الأزرار.', 'A stylesheet is plain text ending in `.css`. Read the first two lines of the file shown under the buttons with him.'],
  ],
  render(root, ctx) {
    head(root, this, L('الـ HTML نفسه… بطلاء مختلف', 'The same HTML… a different paint'),
      [L('هذه صفحة النادي بلا CSS. ', 'This is the club’s page with no CSS. '), l19Term('ملف التنسيقات', 'stylesheet', 'A stylesheet'), h('span', {}, rich(L(' ملف ألوان وخطوط، يربطه بالصفحة سطر `<link>`. اضغط اسم ملف لتضعه في السطر، وراقب الصفحة.', ' is a file of colours and fonts, joined to the page by a `<link>` line. Tap a file’s name to put it in the line, and watch the page.')))]);
    const SH = l19Sheets(), html = l19ClubPage(), seen = new Set();
    let cur = '', started = false;
    const code = h('pre', { class: 'ck-show l19-head' }), sheet = h('div', { class: 'l19-sheet', hidden: true });
    const phone = ckPhone({ url: 'alsuqur.example', source: false, height: 300 });
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const paint = () => {
      code.innerHTML = ckColor('<head>\n<meta charset="utf-8">\n<title>' + l19Club() + '</title>\n') + ckColor('<link rel="stylesheet" href="')
        + '<b class="l19-fname">' + ckEsc(cur || '…') + '</b>' + ckColor('">') + '\n' + ckColor('</head>');
      phone.show(l19Safe(l19With(html, SH[cur])));
      sheet.hidden = !cur;
      if (cur) sheet.replaceChildren(h('div', { class: 'l19-sheet-k' }, '🎨 ', h('bdi', {}, cur)), l19CssCode(SH[cur]));
      btns.forEach(b => b.classList.toggle('l19-on', b.dataset.f === cur));
    };
    const QS = [
      { q: L('بين المرّات الثلاث، ما الذي تغيّر في كود HTML؟', 'Between the three views, what changed in the HTML code?'),
        opts: [[l19C(L('كلمة واحدة فقط: اسم الملف في سطر `<link>`', 'Only one word: the file’s name in the `<link>` line')), true], [L('كُتبت الصفحة كلها من جديد', 'The whole page was written again'), false], [L('تغيّرت كل العناوين والفقرات', 'All the headings and paragraphs changed'), false]],
        ok: l19I(L('نعم! الـ HTML نفسه تماماً. الذي تغيّر هو ملف التنسيقات الذي يربطه سطر `<link>`.', 'Yes! The HTML is exactly the same. What changed is the stylesheet that the `<link>` line joins to it.')),
        no: L('انظر إلى الكود فوق الجوال: أيّ جزء منه تغيّر حين ضغطت اسم ملف؟', 'Look at the code above the phone: which part of it changed when you tapped a file’s name?') },
      { q: L('إذن ما عمل CSS؟', 'So what does CSS do?'),
        opts: [[L('تنسيق شكل الصفحة: الألوان والخطوط والأحجام', 'It styles how the page looks: the colours, the fonts, the sizes'), true], [L('بناء هيكل الصفحة: العناوين والفقرات', 'It builds the page’s structure: the headings and paragraphs'), false], [L('حفظ بيانات الزوار على الخادم', 'It keeps the visitors’ data on the server'), false]],
        ok: L('صحيح: CSS لغة تنسيق شكل الصفحة. HTML هو الهيكل، و CSS هو الطلاء.', 'Correct: CSS is the language that styles how a page looks. HTML is the skeleton, and CSS is the paint.'),
        no: L('الهيكل كان موجوداً قبل CSS. ماذا تغيّر حين ضغطت اسم ملف؟', 'The structure was there before CSS. What changed when you tapped a file’s name?') },
    ];
    const pick = f => {
      cur = f; Snd.play('pick'); paint();
      if (!f) { say(msg, L('بلا ملف تنسيقات: أبيض وأسود، كما يرسم المتصفح أيّ صفحة.', 'No stylesheet: black and white, the way a browser draws any page.'), 'ok'); return; }
      seen.add(f);
      if (seen.size < 2) { say(msg, L('الصفحة تغيّرت كلها! جرّب الملف الآخر.', 'The whole page changed! Try the other file.'), 'ok'); return; }
      if (started) return;
      started = true; card.hidden = false;
      say(msg, L('كلمة واحدة، وصفحة جديدة مرتين. والآن سؤالان.', 'One word, and a new page twice. Now two questions.'), 'gold');
      runQuiz(ctx, card, msg, QS, (n, el) => {
        say(msg, L('الـ HTML نفسه. CSS هو الطلاء. واليوم تصير أنت الرسّام.', 'The same HTML. CSS is the paint. And today you become the painter.'), 'gold');
        ctx.done(el);
      });
      l19Later(ctx, () => l19Show(card), 400);
    };
    const btns = [['dark.css', '🌙'], ['falcons.css', '🦅'], ['', '✕']].map(([f, ico]) => h('button', { class: 'l19-file', type: 'button', 'data-f': f, onclick: () => pick(f) },
      ico + ' ', f ? h('bdi', {}, f) : L('بلا CSS', 'No CSS')));
    root.append(code, h('div', { class: 'l19-filebtns' }, btns), phone.el, sheet, card, msg);
    paint();
  } });

/* ===== 3 · the anatomy of a rule ===== */
SCENES.push({ id: 'rule', star: true, name: ['تشريح القاعدة', 'Anatomy of a rule'], mins: 5,
  notes: [
    ['القاعدة (rule) في CSS: محدِّد يختار العنصر، ثم `{`، ثم خاصية `:` قيمة `;`، ثم `}`.', 'A CSS rule: a selector that picks the element, then `{`, then property `:` value `;`, then `}`.'],
    ['يقرأ الأسماء الإنجليزية بصوته بعد كل ضغطة: selector، property، value.', 'He reads the English names aloud after each tap: selector, property, value.'],
    ['انتبه لكلمة «خاصية»: في HTML كانت `attribute` داخل الوسم، مثل `dir="rtl"`. في CSS هي `property`: ماذا نغيّر، مثل `color`.', 'Mind the word «خاصية»: in HTML it was an `attribute` inside the tag, like `dir="rtl"`. In CSS it is a `property`: what we change, like `color`.'],
  ],
  render(root, ctx) {
    head(root, this, L('تشريح القاعدة', 'Anatomy of a rule'), h('span', {}, rich(L('CSS تُكتب قواعد. هذه القاعدة تلوّن العنوان `h1` بالذهبي. اضغط ما يُطلب منك.', 'CSS is written as rules. This rule paints the heading `h1` gold. Tap what you are asked for.'))));
    const P = {
      sel: ['h1', ['المحدِّد', 'selector'], ['المحدِّد (selector) أول القاعدة، قبل `{`: يختار العنصر الذي نلوّنه.', 'The selector is the first part, before `{`: it picks the element we paint.']],
      ob: ['{'], prop: ['color', ['الخاصية', 'property'], ['الخاصية (property) بعد `{` وقبل `:`: تقول ماذا نغيّر.', 'The property comes after `{` and before `:`: it says what we change.']],
      col: [':'], val: ['gold', ['القيمة', 'value'], ['القيمة (value) بعد `:` وقبل `;`: تقول إلى ماذا نغيّره.', 'The value comes after `:` and before `;`: it says what we change it to.']],
      semi: [';'], cb: ['}'],
    };
    const ASK = [['sel', ['اضغط المحدِّد (selector): هو الذي يختار العنصر.', 'Tap the selector: the part that picks the element.']],
      ['prop', ['اضغط الخاصية (property): ماذا نغيّر في العنصر؟', 'Tap the property: what do we change in the element?']],
      ['val', ['اضغط القيمة (value): إلى أيّ لون؟', 'Tap the value: to which colour?']]];
    let k = 0;
    const ask = h('p', { class: 'q-text l19-ask' }), msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const mini = h('div', { class: 'l19-mini' }, h('b', {}, l19Club()));
    const brace = h('div', { class: 'l19-brace', hidden: true }, h('i'), h('span', {}, L('كلها معاً = قاعدة ', 'All of it together = a rule '), h('bdi', { class: 'l19-en' }, L('(rule)', '(قاعدة)'))));
    const parts = Object.keys(P).map(id => h('button', { class: 'l19-part l19-p-' + id, type: 'button', onclick: e => {
      const b = e.currentTarget;
      if (k >= ASK.length || b.classList.contains('l19-on')) return;
      const want = ASK[k][0];
      if (id !== want) { replay(b, 'shake'); Snd.play('bad'); say(msg, l19I(L(...P[want][2])), 'no'); return; }
      b.classList.add('l19-on'); b.lastChild.textContent = L(P[id][1][0], P[id][1][1]) + ' · ' + L(P[id][1][1], P[id][1][0]);
      Snd.play('good'); FX.burst(...center(b), 12); k++;
      if (k < ASK.length) { ask.textContent = L(...ASK[k][1]); say(msg, L('صحيح!', 'Correct!'), 'ok'); return; }
      ask.textContent = L('محدِّد + خاصية + قيمة.', 'A selector + a property + a value.');
      brace.hidden = false; mini.classList.add('l19-gold');
      say(msg, L('هذه قاعدة CSS، والمتصفح طبّقها: العنوان صار ذهبياً.', 'That is a CSS rule, and the browser applied it: the heading turned gold.'), 'ok');
      card.hidden = false; l19Show(card);
      runQuiz(ctx, card, msg, [
        { q: L('ماذا يأتي بين الخاصية والقيمة؟', 'What comes between the property and the value?'), opts: [[l19C('`:`'), true], [l19C('`=`'), false], [l19C('`;`'), false]],
          ok: l19I(L('صحيح: النقطتان `:`. خاصية `:` قيمة.', 'Correct: a colon `:`. Property `:` value.')), no: L('انظر إلى القاعدة: ماذا يقف بين color و gold؟', 'Look at the rule: what stands between color and gold?') },
        { q: L('وماذا يأتي في آخر سطر الخاصية والقيمة؟', 'And what comes at the end of the property-and-value line?'), opts: [[l19C('`;`'), true], [l19C('`:`'), false], [l19C('`.`'), false]],
          ok: l19I(L('نعم: الفاصلة المنقوطة `;` تنهي السطر. والخصائص كلها بين `{` و `}`.', 'Yes: the semicolon `;` ends the line. And the properties sit between `{` and `}`.')), no: L('انظر إلى ما بعد gold مباشرة.', 'Look right after gold.') },
      ], (n, el) => {
        say(msg, l19I(L('محدِّد، ثم `{`، ثم خاصية `:` قيمة `;`، ثم `}`. هكذا تُكتب كل قواعد CSS.', 'A selector, then `{`, then property `:` value `;`, then `}`. Every CSS rule is written like this.')), 'gold');
        ctx.done(el);
      });
    } }, h('code', {}, P[id][0]), h('small', { class: 'l19-lab' }, P[id][1] ? '?' : '')));
    ask.textContent = L(...ASK[0][1]);
    /* on three lines, the way CSS is written: h1 { / color: gold; / } */
    root.append(h('div', { class: 'l19-anat' }, h('div', { class: 'l19-arow' }, parts.slice(0, 2)), h('div', { class: 'l19-arow l19-ain' }, parts.slice(2, 6)), h('div', { class: 'l19-arow' }, parts[6])), brace, mini, ask, msg, card);
  } });

/* ===== 4 · the first rule he types ===== */
SCENES.push({ id: 'first', star: true, name: ['أول قاعدة', 'Your first rule'], mins: 6,
  notes: [
    ['مفاتيح CSS فوق الصندوق: `{` و `}` و `:` و `;`. يكتب القاعدة كلها بنفسه، والمفاتيح الكبيرة للرموز الصعبة.', 'The CSS keys above the box: `{`, `}`, `:` and `;`. He types the whole rule himself; the big keys are for the hard symbols.'],
    ['اسأله قبل «شغّل»: أيّ جزء من الصفحة سيتلوّن؟ العنوان وحده، لأن المحدِّد `h1`.', 'Ask before “Run”: which part of the page will change colour? Only the heading, because the selector is `h1`.'],
    ['أسماء الألوان إنجليزية: `red` و `green` و `blue`… والمتصفح يعرف أكثر من 140 اسماً. إن كتب `colour` فالتلميح يقول له: CSS تكتبها `color`.', 'Colour names are English: `red`, `green`, `blue`… and the browser knows more than 140 of them. If he types `colour`, the hint tells him CSS writes `color`.'],
    ['إن نسي `;` في آخر القاعدة الوحيدة فلا بأس: المتصفح يقبلها قبل `}`. لكن العادة الجيدة أن يكتبها دائماً.', 'If he forgets the `;` in his only rule, fine: the browser accepts it before `}`. But the good habit is to always type it.'],
  ],
  render(root, ctx) {
    head(root, this, L('أول قاعدة تكتبها بيدك', 'The first rule you write yourself'),
      h('span', {}, rich(L('لوّن العنوان بلون تختاره: `h1 { color: green; }` أو `red` أو `blue`. ثم اضغط «▶ شغّل».', 'Paint the heading a colour you choose: `h1 { color: green; }`, or `red`, or `blue`. Then press “▶ Run”.'))));
    const HTML = l19ClubPage(), C = c => l19Calc(HTML, c), h1 = c => C(c).q('h1'), H1 = ['العنوان `h1`', 'the heading `h1`'];
    /* everything else on the page that has text of its own */
    const OTHERS = [['nav', ['قائمة التنقّل `nav`', 'the nav']], ['a', ['الروابط `a`', 'the links `a`']], ['h2', ['العنوان `h2`', 'the `h2` heading']], ['p', ['الفقرات `p`', 'the paragraphs `p`']]];
    const ed = codeEditor({ mode: 'css', html: l19Safe(HTML), start: '', height: 280, keys: ['h1', 'color', 'green', 'red', 'blue'],
      goals: [
        { t: L('قاعدة للعنوان: `h1 { … }`', 'A rule for the heading: `h1 { … }`'), ok: (d, c) => l19For(C(c), h1(c)).length > 0,
          hint: (d, c) => C(c).why || L('ابدأ بالمحدِّد `h1`، ثم `{`، ثم `}`. القوسان في المفاتيح الكبيرة.', 'Start with the selector `h1`, then `{`, then `}`. The braces are on the big keys.') },
        { t: L('لون للعنوان تراه: `color`', 'A colour for the heading that you can see: `color`'), ok: (d, c) => C(c).changed(h1(c), 'color') && !l19Unread(C(c), h1(c), H1),
          hint: (d, c) => l19Need(C(c), h1(c), 'h1', ['color'], 'color: green;') || (C(c).changed(h1(c), 'color') ? l19Unread(C(c), h1(c), H1)
            : L('هذا اللون يظهر أسود، وهو لون الكلام من الأصل، فلن ترى فرقاً. اختر لوناً آخر، مثل `green`.', 'This colour shows as black, which is the text’s colour already, so you see no change. Choose another colour, like `green`.')) },
        { t: L('العنوان وحده تغيّر', 'Only the heading changed'), ok: (d, c) => { const K = C(c); return OTHERS.every(([s]) => K.qa(s).every(e => !l19Moved(K, e))); },
          hint: (d, c) => {
            const K = C(c), [s, who] = OTHERS.find(([x]) => K.qa(x).some(e => l19Moved(K, e))), r = l19Culprit(K, K.qa(s).find(e => l19Moved(K, e)));
            if (!r) return K.why || L('غيّر العنوان `h1` وحده.', 'Change the heading `h1` alone.');
            const S = '`' + l19Cut(r.sel) + '`';
            return r.own ? L('قاعدة ' + S + ' تغيّر ' + who[0] + ' أيضاً. المطلوب العنوان `h1` وحده.', 'The ' + S + ' rule changes ' + who[1] + ' too. The task is the heading `h1` alone.')
              : L('تنسيق الكلام في قاعدة ' + S + ' يصل إلى كل ما بداخلها، ومنه ' + who[0] + '. اكتب ذلك في قاعدة `h1` وحدها.', 'Your ' + S + ' rule reaches everything inside it, ' + who[1] + ' too. Write that in the `h1` rule alone.');
          } },
      ],
      check: (d, c) => l19Clean(C(c)),
      pass: L('العنوان تلوّن ✓', 'The heading changed colour ✓'),
      onPass: e => {
        ckSay(e.msg, L('أول قاعدة CSS كتبتها بيدك! المتصفح قرأها ولوّن العنوان وحده، لأن المحدِّد `h1`.', 'The first CSS rule you wrote yourself! The browser read it and painted only the heading, because the selector is `h1`.'), 'gold');
        ctx.done(e.el);
      } });
    root.append(ed.el);
  } });

/* ===== 5 · link style.css to the page ===== */
SCENES.push({ id: 'link', star: true, name: ['اربط الملف', 'Link the file'], mins: 8,
  notes: [
    ['في الكمبيوتر: ملف جديد اسمه `style.css` في مجلد `site`، بجانب الصفحات. هنا الملف مرسوم في الشريط فوق المحرّر، وفيه ألوان النادي.', 'On a computer: a new file called `style.css` in the `site` folder, beside the pages. Here the file is drawn in the strip above the editor, holding the club’s colours.'],
    ['`<link rel="stylesheet" href="style.css">`: `rel` تقول نوع الملف (ملف تنسيقات)، و `href` تقول اسمه. وليس له وسم إغلاق، مثل `<br>`.', '`<link rel="stylesheet" href="style.css">`: `rel` says what kind of file it is (a stylesheet), and `href` says its name. It has no closing tag, like `<br>`.'],
    ['العادة الجيدة: سطر `<link>` داخل `<head>`. المؤشر ينتظره في السطر الفارغ فوق `</head>`.', 'The good habit: the `<link>` line goes inside `<head>`. The caret waits for him on the empty line above `</head>`.'],
    ['الفكرة الكبيرة: السطر نفسه في `<head>` كل صفحة من صفحاته الأربع، فيغيّر لوناً مرة واحدة في `style.css` وتتغيّر الصفحات كلها.', 'The big idea: the same line in the `<head>` of each of his four pages, so he changes a colour once in `style.css` and every page changes.'],
  ],
  render(root, ctx) {
    head(root, this, L('اربط ملف التنسيقات بالصفحة', 'Link the stylesheet to the page'),
      h('span', {}, rich(L('في المجلد ملف `style.css` جاهز. داخل `<head>` اكتب السطر الذي يربطه بالصفحة: `<link rel="stylesheet" href="style.css">`', 'There is a ready `style.css` in the folder. Inside `<head>` type the line that joins it to the page: `<link rel="stylesheet" href="style.css">`'))));
    const files = { 'style.css': l19Sheets()['falcons.css'] };
    /* his index.html from lesson 18, with an empty line above </head> for the <link> */
    const start = l19ClubPage().replace('</head>', '\n</head>'), LINE = '<link rel="stylesheet" href="style.css">';
    const lk = c => l19Tag(c, 'link'), at = (c, re) => c.search(re), raw = c => l19Raw(c, 'link', LINE);
    const inHead = c => { const p = at(c, /<link\b/i); return p > at(c, /<head[\s>]/i) && p < at(c, /<\/head\s*>/i) && !(p > at(c, /<title[\s>]/i) && p < at(c, /<\/title\s*>/i)); };
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const ed = l19Editor({ start, file: 'site/index.html', caret: '\n</head>', keys: ['link', l19AttKey('rel'), 'stylesheet', l19AttKey('href'), 'style.css'],
      goals: [
        { t: L('سطر `<link>` داخل `<head>`', 'A `<link>` line inside `<head>`'), ok: (d, c) => inHead(c),
          hint: (d, c) => (!/<link\b/i.test(c) ? L('في السطر الفارغ فوق `</head>` اكتب: `<link rel="stylesheet" href="style.css">`', 'On the empty line above `</head>` type: `<link rel="stylesheet" href="style.css">`')
            : at(c, /<link\b/i) > at(c, /<title[\s>]/i) && at(c, /<link\b/i) < at(c, /<\/title\s*>/i) ? L('سطر `<link>` داخل `<title>`، فيصير كلاماً في اسم التبويب. ضعه في سطر وحده بعد `</title>`.', 'The `<link>` line is inside `<title>`, so it becomes words in the tab’s name. Put it on a line of its own after `</title>`.')
            : L('سطر `<link>` يعمل خارج `<head>` أيضاً، لكن العادة الجيدة أن يكون داخل `<head>` مع معلومات الصفحة الأخرى. انقله إلى السطر الفارغ فوق `</head>`.', 'A `<link>` line works outside `<head>` too, but the good habit is to keep it inside `<head>` with the page’s other information. Move it to the empty line above `</head>`.')) },
        { t: L('نوع الملف: `rel="stylesheet"`', 'What kind of file: `rel="stylesheet"`'), ok: (d, c) => (l19Att(lk(c), 'rel') || '').toLowerCase() === 'stylesheet',
          hint: (d, c) => raw(c) || l19GluedHint(c) || (l19Bare(lk(c), 'rel') ? l19Quotes('rel="stylesheet"') : l19Att(lk(c), 'rel') != null ? L('قيمة `rel` هي الكلمة `stylesheet` كاملة: `rel="stylesheet"`', 'The value of `rel` is the whole word `stylesheet`: `rel="stylesheet"`')
            : L('داخل `<link>` أضف `rel="stylesheet"`: تقول للمتصفح إن الملف ملف تنسيقات.', 'Inside `<link>` add `rel="stylesheet"`: it tells the browser the file is a stylesheet.')) },
        { t: L('اسم الملف: `href="style.css"`', 'The file’s name: `href="style.css"`'), ok: (d, c) => l19Att(lk(c), 'href') != null && !l19Href(l19Att(lk(c), 'href'), 'style.css'),
          hint: (d, c) => raw(c) || l19GluedHint(c) || (l19Bare(lk(c), 'href') ? l19Quotes('href="style.css"') : l19Att(lk(c), 'href') != null ? l19Href(l19Att(lk(c), 'href'), 'style.css')
            : L('داخل `<link>` أضف اسم الملف: `href="style.css"`', 'Inside `<link>` add the file’s name: `href="style.css"`')) },
      ],
      check: (d, c) => {
        const t = raw(c) || l19Tags(c);
        if (t) return { hint: t };
        if (!d.head.querySelector('link')) return { hint: L('المتصفح لا يقرأ سطر `<link>` وسماً. اكتبه في سطر وحده: يبدأ بـ `<` وينتهي بـ `>`.', 'The browser does not read your `<link>` line as a tag. Type it on a line of its own: it starts with `<` and ends with `>`.') };
        /* the rest of the page stays exactly as it was */
        return c.replace(/<link\b[^<>]*>/i, '').replace(/\s+/g, '') === start.replace(/\s+/g, '') ? { ok: true }
          : { hint: L('تغيّر شيء غير سطر `<link>`. اضغط «↺ من البداية» واكتب سطر `<link>` وحده.', 'Something other than the `<link>` line changed. Press “↺ Start over” and type only the `<link>` line.') };
      },
      pass: L('الصفحة تلوّنت! ✓', 'The page is painted! ✓'),
      onPass: () => {
        card.hidden = false;
        runQuiz(ctx, card, msg, [{ q: L('لموقعك أربع صفحات. كيف تلوّنها كلها بملف `style.css` واحد؟', 'Your site has four pages. How do you paint them all with one `style.css` file?'),
          opts: [[l19C(L('أضع سطر `<link>` نفسه في `<head>` كل صفحة', 'I put the same `<link>` line in the `<head>` of every page')), true], [l19C(L('أنسخ ملف `style.css` أربع مرات بأسماء مختلفة', 'I copy `style.css` four times with different names')), false], [L('أكتب الألوان داخل كل صفحة من جديد', 'I write the colours inside every page again'), false]],
          ok: L('نعم: ملف تنسيقات واحد، وكل صفحة ترتبط به. غيّر لوناً مرة واحدة، فتتغيّر الصفحات الأربع.', 'Yes: one stylesheet, and every page links to it. Change a colour once, and all four pages change.'),
          no: L('ملف واحد يكفي. ما الذي يربطه بكل صفحة؟', 'One file is enough. What joins it to each page?') }].map(q => Object.assign(q, { q: l19I(q.q) })), (n, el) => {
          ckSay(msg, L('سطر واحد في `<head>` يربط الصفحة بملف التنسيقات `style.css`. ضعه في كل صفحاتك.', 'One line in `<head>` joins the page to the stylesheet `style.css`. Put it in all your pages.'), 'gold');
          ctx.done(el);
        });
        l19Later(ctx, () => l19Show(card), 500);
      } }, () => files);
    root.append(l19Files(L19_SITE.concat('style.css'), 'style.css'), ed.el, card, msg);
  } });
