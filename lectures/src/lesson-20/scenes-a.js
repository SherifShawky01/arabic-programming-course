/* ===== lesson 20 helpers: every top-level name starts with l20 or L20, so nothing clashes with the shared files ===== */
/* plain-text messages (say, runQuiz, the dictionary): whatever sits between backticks is isolated left-to-right */
const l20I = ckIso;
/* presenter notes are plain text too: [[ar, en], ...] with code between backticks */
const l20N = notes => notes.map(n => n.map(ckIso));
/* a term with its twin beside it: «الحشوة (padding)» in Arabic, «Padding (الحشوة)» in English */
const l20Term = (ar, en) => h('span', {}, L(ar, en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l20-en' }, '(' + L(en, ar) + ')'));
/* the English word in gold inside an Arabic sentence (and the Arabic word inside an English one) */
const l20W = (ar, en) => h('b', { class: 'ltr gold' }, L(en, ar));
/* text with code chips, inside a button or a question */
const l20R = s => h('span', {}, rich(s));
const l20Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
function l20Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
const l20Club = () => L('نادي الصقور', 'Falcons Club');
/* a number as DevTools prints it: at most two decimals */
const l20F = v => String(Math.round(v * 100) / 100);
/* a typed number, in Western or Arabic-Indic digits, with or without px */
const l20Num = s => {
  const t = String(s).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٫,]/g, '.').replace(/\s*px$/i, '');
  return /^\d{1,4}(\.\d+)?$/.test(t) ? +t : NaN;
};
function l20NumRow(onsubmit) {
  const inp = h('input', { class: 'field l20-num', type: 'text', inputmode: 'decimal', maxlength: 8, dir: 'ltr', autocomplete: 'off', placeholder: '?', 'aria-label': L('اكتب الرقم', 'Type the number') });
  const fire = () => onsubmit(l20Num(inp.value), inp);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') fire(); });
  return h('div', { class: 'row' }, inp, h('button', { class: 'btn l20-check', type: 'button', onclick: fire }, L('تحقّق ✓', 'Check ✓')));
}

/* ---------- the pages his CSS paints: base = the page's own look (not his CSS), body = what is inside <body> ---------- */
function l20Html(pg) {
  return ['<!DOCTYPE html>', '<html lang="' + L('ar', 'en') + '" dir="' + L('rtl', 'ltr') + '">', '<head>', '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">', '<title>' + l20Club() + '</title>',
    '<style>', pg.base, '</style>', '</head>', '<body>', pg.body, '</body>', '</html>'].join('\n');
}

/* ---------- the meter: the sizes the browser really computed ----------
   The practice editor's preview is an <iframe sandbox=""> the lecture cannot look into. So the meter lays out the same page,
   with the same CSS, in a hidden shadow root inside the lecture, as wide as the preview, and reads getComputedStyle and
   getBoundingClientRect there. Shorthands, 0 without a unit, the border's words in any order: the browser has already
   understood them. html and body become two wrapper boxes (a shadow root has neither). */
const L20_UA = ':host{all:initial}:where(.l20-html),:where(.l20-body){display:block}:where(.l20-body){margin:8px}';
function l20Map(css) {
  const sh = new CSSStyleSheet();
  try { sh.replaceSync(String(css || '')); } catch (e) { return ''; }
  return [...sh.cssRules].map(r => {
    if (r.selectorText != null) {
      const s = r.selectorText.replace(/(^|[\s,>+~(])(html|body|:root)(?![\w-])/gi, (m, a, t) => a + (t.toLowerCase() === 'body' ? '.l20-body' : '.l20-html'));
      if (s !== r.selectorText) r.selectorText = s;
    }
    return r.cssText;
  }).join('\n');
}
function l20Meter(root, pg, width) {
  const host = h('l20-measure', { 'aria-hidden': 'true' });
  host.style.cssText = 'position:absolute;top:0;left:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none;contain:layout paint;animation:none';
  const sr = host.attachShadow({ mode: 'open' });
  root.append(host);
  let last = null;
  const api = {
    at(css) {
      css = String(css);
      const w = width(), key = css + '|' + w;   /* the preview can change width (the phone turned), with the same CSS */
      if (key !== last) {
        last = key; host.style.width = w + 'px';
        const st = document.createElement('style');
        st.textContent = L20_UA + '\n' + l20Map(pg.base) + '\n' + l20Map(css);   /* textContent: his CSS can never become HTML */
        /* the two wrappers are not divs, so his `div { }` rules never touch them */
        sr.replaceChildren(st, h('l20-html', { class: 'l20-html', dir: L('rtl', 'ltr'), lang: L('ar', 'en') }, h('l20-body', { class: 'l20-body', html: pg.body })));
      }
      return api;
    },
    q: sel => sr.querySelector(sel),
    all: sel => [...sr.querySelectorAll(sel)],
    body: () => sr.querySelector('.l20-body'),
  };
  return api;
}
/* one element's box: margin, border, padding (top, right, bottom, left), its size on the screen, and the content's size */
function l20Box(el) {
  const s = getComputedStyle(el), r = el.getBoundingClientRect(), n = v => parseFloat(v) || 0;
  const four = (a, b) => ['Top', 'Right', 'Bottom', 'Left'].map(d => n(s[a + d + b]));
  const m = four('margin', ''), b = four('border', 'Width'), p = four('padding', '');
  return { el, s, w: r.width, h: r.height, top: r.top, bottom: r.bottom, m, b, p, cw: r.width - b[1] - b[3] - p[1] - p[3], ch: r.height - b[0] - b[2] - p[0] - p[2] };
}
const l20Px = (el, prop) => parseFloat(getComputedStyle(el)[prop]) || 0;
const L20_SIDES = ['Top', 'Right', 'Bottom', 'Left'];
/* a border colour you cannot see: transparent, or the same colour as the box's own background */
const l20Unseen = (s, d) => /^rgba\(.*,\s*0\)$/.test(s['border' + d + 'Color']) || s['border' + d + 'Color'] === s.backgroundColor;
const l20Bordered = el => { const s = getComputedStyle(el); return L20_SIDES.every(d => !/none|hidden/.test(s['border' + d + 'Style']) && parseFloat(s['border' + d + 'Width']) > 0 && !l20Unseen(s, d)); };
/* a shadow you can see: one of its distances is not 0 and its colour is not transparent ('' = visible, else why not) */
function l20ShadowWhy(el) {
  const v = getComputedStyle(el).boxShadow;
  if (v === 'none') return 'none';
  const one = s => { const col = (s.match(/rgba?\([^)]*\)/) || ['rgb(0, 0, 0)'])[0], a = /^rgba/.test(col) ? parseFloat(col.split(',')[3]) : 1;
    return a <= 0 ? 'clear' : (s.replace(/rgba?\([^)]*\)/, '').match(/-?[\d.]+px/g) || []).some(x => parseFloat(x) !== 0) ? '' : 'zero'; };
  const all = v.split(/,(?![^(]*\))/).map(one);
  return all.includes('') ? '' : all[0];
}
const l20Shadowed = el => !l20ShadowWhy(el);
const l20Rounded = el => { const s = getComputedStyle(el); return ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].every(c => parseFloat(s['border' + c + 'Radius']) > 0); };
/* a circle: a square whose four corners, after the browser scales radii that are too big, are all half its side */
function l20Circle(el) {
  const s = getComputedStyle(el), r = el.getBoundingClientRect(), W = r.width, H = r.height;
  if (W < 4 || Math.abs(W - H) > .5) return false;
  const rad = c => { const v = s['border' + c + 'Radius'].trim().split(/\s+/), one = (x, side) => (/%$/.test(x) ? parseFloat(x) / 100 * side : parseFloat(x) || 0); return [one(v[0], W), one(v[1] || v[0], H)]; };
  const [tl, tr, br, bl] = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(rad);
  const f = Math.min(1, W / (tl[0] + tr[0] || 1), W / (bl[0] + br[0] || 1), H / (tl[1] + bl[1] || 1), H / (tr[1] + br[1] || 1));
  return [tl, tr, br, bl].every(([x, y]) => x * f >= W / 2 - .5 && y * f >= H / 2 - .5);
}

/* ---------- his rules, as the browser reads them ---------- */
function l20Rules(code) {
  const sh = new CSSStyleSheet();
  try { sh.replaceSync(String(code)); } catch (e) { return []; }
  return [...sh.cssRules].filter(r => r.selectorText != null).map(r => ({ sel: r.selectorText, style: r.style }));
}
const l20Hit = (el, sel) => { try { return !!el && el.matches(sel); } catch (e) { return false; } };
const l20Sides = (pre, post) => ['top', 'right', 'bottom', 'left'].map(d => pre + d + post);
const L20_LONG = {
  padding: l20Sides('padding-', ''), margin: l20Sides('margin-', ''),
  border: ['width', 'style', 'color'].flatMap(k => l20Sides('border-', '-' + k)),
  'border-radius': ['top-left', 'top-right', 'bottom-right', 'bottom-left'].map(c => 'border-' + c + '-radius'),
  outline: ['outline-style', 'outline-width', 'outline-color'],
};
const l20Sets = (r, prop) => (L20_LONG[prop] || [prop]).some(p => r.style.getPropertyValue(p));
/* the rules that set prop and pick el */
const l20On = (code, el, prop) => l20Rules(code).filter(r => l20Sets(r, prop) && l20Hit(el, r.sel));
/* the selector he wrote does not pick the element he meant */
function l20SelHint(got, want) {
  const g = got.trim(), w = want.replace(/^[.#]/, '');
  if (want[0] === '.' && g === w) return L('الصنف (class) يحتاج نقطة قبله: اكتب `' + want + '` لا `' + g + '`', 'A class needs a dot before it: type `' + want + '`, not `' + g + '`');
  if (want[0] === '.' && g === '#' + w) return L('العلامة `#` للمعرّف (id)، وهذا صنف (class): اكتب `' + want + '` بنقطة.', 'The `#` sign is for an id, and this is a class: type `' + want + '` with a dot.');
  if (g.toLowerCase() === want.toLowerCase()) return L('اسم الصنف يُكتب حرفاً حرفاً كما هو، بحروف صغيرة: `' + want + '`', 'A class name must match letter by letter, in small letters: `' + want + '`');
  return L('المحدِّد `' + g + '` لا يختار هذا العنصر. اكتب `' + want + '`', 'The selector `' + g + '` does not pick this element. Type `' + want + '`');
}
/* the hint when el gets nothing for prop: no rule picks el at all (a wrong selector), or the line is missing */
function l20Where(code, el, sel, prop, ex) {
  const rs = l20Rules(code), mine = rs.filter(r => l20Sets(r, prop));
  if (!rs.some(r => l20Hit(el, r.sel))) {
    const key = s => s.replace(/[.#\s]/g, '').toLowerCase(), near = rs.find(r => key(r.sel) === key(sel)) || mine[0];
    if (near) return l20SelHint(near.sel, sel);
    return L('اكتب قاعدة لـ `' + sel + '`: `' + sel + ' { ' + ex + ' }`', 'Write a rule for `' + sel + '`: `' + sel + ' { ' + ex + ' }`');
  }
  return L('داخل `' + sel + ' { }` اكتب `' + ex + '`', 'Inside `' + sel + ' { }` type `' + ex + '`');
}
/* the usual hints of this lesson: the target sel gets no padding / no visible border / no round corners / no shadow */
function l20PadHint(m, c, sel) {
  const el = m.q(sel), p = l20Box(el).p;
  if (p.some(v => v > 0)) return L('الحشوة على بعض الجهات فقط. `padding: 20px;` بقيمة واحدة تعطي الجهات الأربع.', 'The padding is on some sides only. `padding: 20px;` with one value gives all four sides.');
  return l20On(c, el, 'padding').length ? L('الحشوة عندك 0: يعني لا مسافة. اكتب رقماً، مثل `padding: 20px;`', 'Your padding is 0: that means no space. Type a number, like `padding: 20px;`') : l20Where(c, el, sel, 'padding', 'padding: 20px;');
}
function l20BorderHint(m, c, sel) {
  const el = m.q(sel), s = getComputedStyle(el), st = L20_SIDES.map(d => s['border' + d + 'Style']);
  if (!l20On(c, el, 'border').length) return l20Where(c, el, sel, 'border', 'border: 4px solid green;');
  if (st.every(x => x === 'none')) return L('نوع خط حدّك `none` (لا شيء)، فلا يُرسم. بدون كلمة مثل `solid` لا يظهر الحدّ: اكتب `border: 4px solid green;`', 'Your border’s line style is `none` (nothing), so it is not drawn. Without a word like `solid` no border shows: type `border: 4px solid green;`');
  const w = L20_SIDES.map(d => parseFloat(s['border' + d + 'Width']) || 0);
  if (w.every(v => !v)) return L('سُمك الحدّ 0، فلا يُرى. اكتب رقماً، مثل `border: 4px solid green;`', 'The border’s thickness is 0, so you cannot see it. Type a number, like `border: 4px solid green;`');
  if (st.some(x => /none|hidden/.test(x)) || w.some(v => !v)) return L('الحدّ ظاهر من بعض الجهات فقط. `border: 4px solid green;` يرسمه من الجهات الأربع.', 'The border shows on some sides only. `border: 4px solid green;` draws it on all four sides.');
  return L('لون حدّك مثل لون خلفية الصندوق (أو شفّاف)، فلا تراه. اختر لوناً آخر، مثل `green`.', 'Your border’s colour is the same as the box’s background (or transparent), so you cannot see it. Pick another colour, like `green`.');
}
function l20RoundHint(m, c, sel, ex) {
  const el = m.q(sel), s = getComputedStyle(el);
  ex = ex || 'border-radius: 12px;';
  if (!l20On(c, el, 'border-radius').length) return l20Where(c, el, sel, 'border-radius', ex);
  return ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].some(k => parseFloat(s['border' + k + 'Radius']) > 0)
    ? L('بعض الزوايا فقط مستديرة. `' + ex + '` بقيمة واحدة تُدوِّرها كلها.','Only some corners are round. `' + ex + '` with one value rounds them all.')
    : L('`border-radius` عندك 0: زوايا حادّة. اكتب رقماً، مثل `' + ex + '`', 'Your `border-radius` is 0: sharp corners. Type a number, like `' + ex + '`');
}
/* the circle hint: a circle needs a square, then corners of at least half its side */
function l20CircleHint(m, c, sel, size) {
  const el = m.q(sel), r = el.getBoundingClientRect(), wh = l20F(r.width) + ' × ' + l20F(r.height);
  if (Math.abs(r.width - r.height) > .5) return size
    ? L('الدائرة تحتاج مربعاً: أعطِ `' + sel + '` عرضاً وارتفاعاً متساويين، مثل `width: ' + size + 'px;` و `height: ' + size + 'px;`. الآن هو ' + wh + '.', 'A circle needs a square: give `' + sel + '` the same width and height, like `width: ' + size + 'px;` and `height: ' + size + 'px;`. Now it is ' + wh + '.')
    : L('الصورة لم تعد مربعة، صارت ' + wh + '. الدائرة تحتاج مربعاً: احذف ما غيّر عرضها أو ارتفاعها.', 'The picture is not square any more: it is ' + wh + '. A circle needs a square: delete what changed its width or height.');
  if (!l20Rounded(el)) return l20RoundHint(m, c, sel, 'border-radius: 50%;');
  return L('الزوايا مستديرة، لكنها ليست دائرة بعد: الانحناء يجب أن يكون نصف العرض على الأقل. اكتب `border-radius: 50%;`', 'The corners are round, but it is not a circle yet: the curve must be at least half the width. Type `border-radius: 50%;`');
}
function l20ShadowHint(m, c, sel) {
  const el = m.q(sel), why = l20ShadowWhy(el);
  if (!l20On(c, el, 'box-shadow').length) return l20Where(c, el, sel, 'box-shadow', 'box-shadow: 0 4px 10px gray;');
  if (why === 'zero') return L('كل مسافات ظلّك 0، فهو مختبئ خلف الصندوق تماماً. اجعله ينزل ويتنعّم: `box-shadow: 0 4px 10px gray;`', 'Every distance of your shadow is 0, so it hides right behind the box. Make it drop and blur: `box-shadow: 0 4px 10px gray;`');
  if (why === 'clear') return L('لون ظلّك شفّاف، فلا يُرى. اكتب لوناً، مثل `gray`.', 'Your shadow’s colour is transparent, so you cannot see it. Type a colour, like `gray`.');
  return L('`box-shadow: none` يعني بلا ظلّ. اكتب `box-shadow: 0 4px 10px gray;`', '`box-shadow: none` means no shadow. Type `box-shadow: 0 4px 10px gray;`');
}

/* ---------- the browser's reading of his CSS: the first thing it cannot understand, as a true hint ('' when all is clear) ---------- */
const L20_EX = { width: '200px', height: '100px', padding: '20px', margin: '15px', border: '4px solid green', 'border-radius': '50%', 'box-shadow': '0 4px 10px gray', 'box-sizing': 'border-box', outline: '1px solid red', background: 'gold', color: 'white' };
const l20Ex = n => L20_EX[n] || (/color/.test(n) ? 'red' : '20px');
const L20_KNOWN = Object.keys(L20_EX).concat(['display', 'text-align', 'font-size', 'font-family']);
function l20Near(name) {
  const d = (a, b) => {
    const m = Array.from({ length: a.length + 1 }, (x, i) => [i]);
    for (let j = 1; j <= b.length; j++) m[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return m[a.length][b.length];
  };
  let best = null, bd = 3;
  for (const k of L20_KNOWN) { const x = d(name, k); if (x < bd) { bd = x; best = k; } }
  return best;
}
/* values of these properties are separated by spaces, never by commas (outside brackets like rgb( )). Some browsers forgive
   `border: 2px, solid, red` and draw it anyway; others do not: so the lesson refuses it everywhere, before the browser is asked */
function l20Comma(name, val) {
  if (!/^(?:(?:border|outline|padding|margin)(?:-[a-z]+)*|width|height)$/.test(name) || !/,/.test(val.replace(/\([^)]*\)/g, ''))) return '';
  const ex = name + ': ' + (/^(padding|margin|border-radius)$/.test(name) ? '10px 20px' : /^(border|outline)(-(top|right|bottom|left))?$/.test(name) ? '4px solid green' : l20Ex(name));
  return L('لا فواصل بين القيم: افصل بينها بمسافة، مثل `' + ex + '`', 'No commas between the values: separate them with spaces, like `' + ex + '`');
}
const l20SelOk = s => { try { document.createDocumentFragment().querySelector(s); return true; } catch (e) { return false; } };
function l20Why(name, val) {
  const plain = val.replace(/[a-z-]+\([^)]*\)/gi, ' ');   /* numbers inside rgb( ) need no unit */
  if (/\d\s+(px|%|em|rem)(?![\w-])/i.test(val)) return L('لا مسافة بين الرقم ووحدته: `20px` لا `20 px`', 'No space between the number and its unit: `20px`, not `20 px`');
  const bare = (plain.match(/(?:^|[\s,])\d*\.?\d+(?=$|[\s,])/g) || []).map(x => x.replace(/^[\s,]+/, '')).find(x => +x !== 0);
  if (bare && /^border(-[a-z]+)*-radius$/.test(name)) return L('الانحناء يحتاج وحدته: `' + bare + '%` أو `' + bare + 'px`، لا `' + bare + '`', 'The curve needs its unit: `' + bare + '%` or `' + bare + 'px`, not `' + bare + '`');
  if (bare) return L('الرقم يحتاج وحدته: `' + bare + 'px` لا `' + bare + '`. (الصفر وحده يجوز بلا وحدة.)', 'A number needs its unit: `' + bare + 'px`, not `' + bare + '`. (Only 0 may go without one.)');
  if (l20Comma(name, val)) return l20Comma(name, val);
  if (/^(padding|margin)$/.test(name) && plain.trim().split(/\s+/).length > 4) return L('`' + name + '` تأخذ أربع قيم على الأكثر: فوق، يمين، تحت، يسار.', '`' + name + '` takes at most four values: top, right, bottom, left.');
  if (name === 'box-sizing') return L('القيمة `border-box`: كلمتان بينهما شَرطة، بلا مسافة.', 'The value is `border-box`: two words joined by a hyphen, with no space.');
  if (name === 'box-shadow') return L('الظلّ: كم يميناً، ثم كم إلى الأسفل، ثم النعومة، ثم اللون: `box-shadow: 0 4px 10px gray;`', 'A shadow: how far right, then how far down, then the blur, then the colour: `box-shadow: 0 4px 10px gray;`');
  if (/^(border|outline)$/.test(name)) return L('`' + name + '` ثلاث كلمات: السُّمك، ونوع الخط، واللون، مثل `' + name + ': 4px solid green;`. راجع حروف كل كلمة.', '`' + name + '` is three words: thickness, line style and colour, like `' + name + ': 4px solid green;`. Check the letters of each word.');
  return L('المتصفح لا يفهم `' + val + '` قيمةً لـ `' + name + '`. مثال صحيح: `' + name + ': ' + l20Ex(name) + ';`', 'The browser does not understand `' + val + '` as a value of `' + name + '`. A correct example: `' + name + ': ' + l20Ex(name) + ';`');
}
function l20Lint(code) {
  const c = String(code).replace(/\/\*[\s\S]*?(?:\*\/|$)/g, m => ' '.repeat(m.length));
  if (/[٠-٩۰-۹]/.test(c)) return L('اكتب الأرقام بالإنجليزية: `20` لا `٢٠`. المتصفح لا يفهم الأرقام العربية في CSS.', 'Type the digits in English: `20`, not `٢٠`. The browser does not understand Arabic digits in CSS.');
  if (/؛/.test(c)) return L('هذه `؛` فاصلة منقوطة عربية، والمتصفح لا يفهمها. احذفها، واضغط المفتاح `;` الكبير فوق الصندوق.', 'This `؛` is an Arabic semicolon, and the browser does not understand it. Delete it and tap the big `;` key above the box.');
  if (/،/.test(c)) return L('هذه `،` فاصلة عربية، والمتصفح لا يفهمها. احذفها: القيم يفصل بينها مسافة.', 'This `،` is an Arabic comma, and the browser does not understand it. Delete it: values are separated by spaces.');
  if (/[؀-ۿ]/.test(c)) return L('CSS يُكتب بحروف إنجليزية. غيّر لوحة المفاتيح إلى الإنجليزية، واكتب الكلمة من جديد.', 'CSS is written in English letters. Switch the keyboard to English and type the word again.');
  let depth = 0;
  for (const ch of c) {
    if (ch === '{' && ++depth > 1) return L('فُتح `{` مرتين: أغلق القاعدة الأولى بـ `}` قبل أن تبدأ الثانية.', 'A `{` opened twice: close the first rule with `}` before you start the next one.');
    if (ch === '}' && --depth < 0) return L('عندك `}` زائد: قوس يُغلق ولم يُفتح. احذفه.', 'You have an extra `}`: a brace that closes but never opened. Delete it.');
  }
  if (depth) return L('قاعدة لم تُغلق: أضف `}` في آخرها.', 'A rule is not closed: add `}` at its end.');
  const outside = t => L('`' + t + '` خارج القوسين. كل سطر مكانه بين `{` و `}`.', '`' + t + '` is outside the braces. Every line goes between `{` and `}`.');
  const re = /([^{}]*)\{([^{}]*)\}/g;
  let m, end = 0;
  while ((m = re.exec(c))) {
    end = re.lastIndex;
    const sel = m[1].trim();
    if (!sel) return L('قبل `{` اكتب المحدِّد (selector): ماذا تنسّق؟ مثل `.box`', 'Before `{` type the selector: what are you styling? Like `.box`');
    if (sel.includes(';')) return outside(sel.slice(0, sel.lastIndexOf(';') + 1).trim().split('\n').pop().trim() || sel);
    if (!l20SelOk(sel)) {
      const sign = (sel.match(/([.#])(?:\s|$)/) || [])[1];
      return sign ? L('بعد `' + sign + '` يأتي الاسم مباشرة، بلا مسافة: مثل `' + sign + 'box`', 'After `' + sign + '` the name comes straight away, with no space: like `' + sign + 'box`')
        : L('المتصفح لا يفهم المحدِّد `' + sel + '`. مثال صحيح: `.box`', 'The browser cannot read the selector `' + sel + '`. A correct one: `.box`');
    }
    for (const raw of m[2].split(';')) {
      const d = raw.trim().replace(/\s+/g, ' ');
      if (!d) continue;
      const k = d.indexOf(':');
      if (k < 0) {
        if (d.includes('=')) { const f = d.replace(/\s*=\s*/, ': '); return L('في CSS نكتب `:` لا `=`: مثل `' + f + '`', 'CSS uses `:`, not `=`: like `' + f + '`'); }
        const w = d.split(' ');
        if (CSS.supports(w[0], 'inherit')) return w.length > 1 ? L('بين الخاصية وقيمتها `:`. اكتب `' + w[0] + ': ' + w.slice(1).join(' ') + '`', 'Between the property and its value comes `:`. Type `' + w[0] + ': ' + w.slice(1).join(' ') + '`')
          : L('`' + d + '` وحدها لا تكفي: بعدها `:` ثم القيمة، مثل `' + d + ': ' + l20Ex(d) + ';`', '`' + d + '` alone is not enough: after it come `:` and the value, like `' + d + ': ' + l20Ex(d) + ';`');
        return L('`' + d + '` وحدها بين علامتي `;`. كل سطر يبدأ باسم خاصية، ثم `:`، ثم القيمة. هل وضعت `;` في غير مكانها؟', '`' + d + '` stands alone between two `;`. Every line starts with a property name, then `:`, then the value. Is a `;` in the wrong place?');
      }
      const name = d.slice(0, k).trim().toLowerCase(), val = d.slice(k + 1).trim();
      if (!name) return L('قبل `:` اكتب اسم الخاصية، مثل `padding`', 'Before `:` type the property name, like `padding`');
      if (/\s/.test(name) && CSS.supports(name.replace(/\s+/g, '-'), 'inherit')) return L('اسم الخاصية كلمة واحدة بشَرطة، بلا مسافة: `' + name.replace(/\s+/g, '-') + '`', 'The property name is one word with a hyphen, no space: `' + name.replace(/\s+/g, '-') + '`');
      if (!CSS.supports(name, 'inherit')) {
        const near = l20Near(name);
        return near ? L('المتصفح لا يعرف الخاصية `' + name + '`. هل تقصد `' + near + '`؟', 'The browser does not know the property `' + name + '`. Did you mean `' + near + '`?')
          : L('المتصفح لا يعرف الخاصية `' + name + '`. راجع حروفها.', 'The browser does not know the property `' + name + '`. Check its letters.');
      }
      const nx = val.match(/(?:^|\s)([a-z-]+)\s*:/i), before = nx ? val.slice(0, nx.index).trim() : '';
      if (!val || (nx && !before)) return L('بعد `' + name + ':` اكتب القيمة، مثل `' + name + ': ' + l20Ex(name) + ';`', 'After `' + name + ':` type the value, like `' + name + ': ' + l20Ex(name) + ';`');
      if (nx) return L('ينقص `;` في آخر `' + name + ': ' + before + '`، قبل `' + nx[1] + '`. كل سطر ينتهي بـ `;`', 'A `;` is missing at the end of `' + name + ': ' + before + '`, before `' + nx[1] + '`. Every line ends with `;`');
      if (l20Comma(name, val)) return l20Comma(name, val);
      if (!CSS.supports(name, val)) return l20Why(name, val);
    }
  }
  const rest = c.slice(end).trim();
  if (rest) return rest.includes(':') ? outside(rest.split('\n')[0].trim()) : L('بعد آخر `}` كلام زائد: `' + rest.split('\n')[0].trim() + '`. احذفه، أو اكتب بعده `{` ثم `}`.', 'There is extra text after the last `}`: `' + rest.split('\n')[0].trim() + '`. Delete it, or add `{` and `}` after it.');
  return '';
}
const l20LintGoal = () => ({ t: L('كود يفهمه المتصفح', 'Code the browser understands'), ok: (m, c) => !l20Lint(c), hint: (m, c) => l20Lint(c) });

/* ---------- the DevTools box diagram (simulated: he has no computer), drawn from the meter's numbers ---------- */
const L20_LAYERS = [['margin', 'الهامش'], ['border', 'الحدّ'], ['padding', 'الحشوة'], ['content', 'المحتوى']];
function l20Dev() {
  const dia = h('div', { class: 'l20-dv-dia' }), who = h('code', { class: 'l20-dv-who' });
  const tip = h('div', { class: 'l20-dv-tip', hidden: true });
  const el = h('div', { class: 'l20-dv', hidden: true },
    h('div', { class: 'l20-dv-top' }, h('b', { class: 'ltr' }, '🔧 DevTools'), h('span', {}, ' · ' + L('أدوات المطوّر: صندوق العنصر', 'developer tools: the element’s box'))),
    h('div', { class: 'l20-dv-pick' }, who), dia, tip,
    h('div', { class: 'l20-dv-key' }, L20_LAYERS.map(([en, ar]) => h('span', { class: 'l20-k l20-k-' + en }, h('i'), h('bdi', {}, en + ' · ' + ar)))));
  function show(b, o) {
    o = o || {}; el.hidden = false;
    const tag = b.el.tagName.toLowerCase(), cls = b.el.getAttribute('class');
    who.textContent = '<' + tag + (cls ? ' class="' + cls + '"' : '') + '>';
    const num = (v, k) => h('b', { class: 'l20-n l20-n' + k }, v ? l20F(v) : '–');
    const ly = (k, v, inner) => h('div', { class: 'l20-ly l20-ly-' + k + (o.focus === k ? ' l20-focus' : '') }, h('span', { class: 'l20-lab' }, k), num(v[0], 't'), num(v[1], 'r'), num(v[2], 'b'), num(v[3], 'l'), inner);
    const content = h('div', { class: 'l20-ly-content' + (o.focus === 'content' ? ' l20-focus' : '') }, (o.hideW ? '?' : l20F(b.cw)) + ' × ' + l20F(b.ch));
    dia.replaceChildren(ly('margin', b.m, ly('border', b.b, ly('padding', b.p, content))));
    /* the hover label DevTools draws on the page: the element's whole size on the screen */
    tip.replaceChildren(h('b', {}, tag), h('i', {}, [...b.el.classList].map(c => '.' + c).join('')), h('span', {}, l20F(b.w) + ' × ' + l20F(b.h)));
    tip.hidden = !o.tip;
  }
  return { el, show };
}

/* the CSS practice editor of this lesson: code-kit in CSS mode, the meter, and (when o.inspect) the DevTools panel under the phone.
   lab.box = the box drawn in DevTools after the last Run (null while his code has a mistake, so no number is judged against an old drawing);
   lab.ok = the last Run met every goal (a number question is only judged then, so its story stays true for the code he has now) */
function l20Lab(root, o) {
  const lab = { ed: null, M: null, dev: o.inspect ? l20Dev() : null, box: null, ok: false };
  const frameW = () => { const f = lab.ed && lab.ed.phone.el.querySelector('.ck-frame'); return f && f.clientWidth > 100 ? f.clientWidth : 320; };
  const M = lab.M = l20Meter(root, o.page, frameW), dev = lab.dev;
  const goals = [l20LintGoal()].concat(o.goals).map(g => ({ t: g.t, ok: (d, c) => !!g.ok(M.at(c), c), hint: (d, c) => (typeof g.hint === 'function' ? g.hint(M.at(c), c) : g.hint) }));
  lab.ed = codeEditor({ mode: 'css', html: l20Html(o.page), start: o.start, caret: o.caret, keys: o.keys, height: o.height || 220, goals, pass: o.pass,
    onRun: (res, e) => {
      M.at(res.code); lab.ok = !!res.ok;
      if (dev) {
        const el = !l20Lint(res.code) && M.q(typeof o.inspect === 'function' ? o.inspect() : o.inspect);
        lab.box = el ? l20Box(el) : null;
        if (lab.box) dev.show(lab.box, typeof o.dev === 'function' ? o.dev() : o.dev); else dev.el.hidden = true;
      }
      if (o.onRun) o.onRun(res, e, M);
    },
    onPass: e => o.onPass && o.onPass(e, M) });
  if (dev) lab.ed.el.querySelector('.ck-view').append(dev.el);
  return lab;
}
/* the number checks under DevTools: a true word when there is no drawing to read yet */
const l20NoBox = msg => { Snd.play('bad'); say(msg, L('صحّح الكود حتى تظهر كل العلامات ✓، ثم اضغط «شغّل»: أدوات المطوّر تُرسم بعد تشغيل بلا أخطاء.', 'Fix the code until every goal shows ✓, then tap “Run”: DevTools is drawn after a run with no mistakes.'), 'no'); };
/* every page's own look; text-size-adjust keeps a phone from enlarging the text on its own, so the meter and the preview agree */
const l20Base = 'html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }\nbody { font-family: sans-serif; }';

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['الدرس الثاني في CSS. اليوم لا ألوان جديدة: اليوم المسافات. كل عنصر في الصفحة صندوق، وله أربع طبقات.', 'The second CSS lesson. No new colours today: today is about space. Every element on a page is a box, with four layers.'],
    ['لا كمبيوتر بعد، فكل الكتابة في محرّر التدريب بوضع CSS: يكتب التنسيقات، والصفحة ثابتة جاهزة.', 'Still no computer, so all the typing happens in the practice editor in CSS mode: he types the styles; the page itself is ready and fixed.'],
    ['أدوات المطوّر (DevTools) في هذا الدرس مرسومة داخل المحاضرة، بالأرقام التي حسبها المتصفح فعلاً لصفحته.', 'DevTools is drawn inside the lecture in this lesson, with the numbers the browser really computed for his page.'],
    ['قاعدة البيت: توقّع ثم شغّل. قبل كل «شغّل» اسأله: ماذا سيتغيّر؟', 'House rule: predict, then run. Before every “Run”, ask him: what will change?'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('صندوق', 'A box'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة العشرون · دبلوم برمجة الويب', 'Lecture twenty · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً يا مازن. سرّ اليوم: كل شيء في صفحة الويب', 'Hello, Mazen. Today’s secret: everything on a web page is')),
      slot,
      h('p', { class: 'w-line' }, L('العنوان صندوق، والصورة صندوق، والزر صندوق. اليوم تتحكّم في المسافة داخلها وخارجها.', 'A heading is a box, a picture is a box, a button is a box. Today you control the space inside and outside them.')),
      h('div', { class: 'w-promise' }, [L('🎁 صندوق الهدية', '🎁 The gift box'), L('📏 قِس العرض الحقيقي', '📏 Measure the real width'), L('⭕ صورة دائرية', '⭕ A round picture')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('افتح الصندوق ✦', 'Open the box ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: lesson 19, the first CSS lesson ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الدرس 19: أجزاء القاعدة (المحدِّد والخاصية والقيمة)، ومحدِّد الصنف بالنقطة، و `rgb()`. دعه يجيب وحده.', 'Three questions from lesson 19: the parts of a rule (selector, property, value), the class selector with its dot, and `rgb()`. Let him answer alone.'],
    ['السؤال الثالث يعيد الدرس الرابع: كل لون ثلاثة أرقام من 0 إلى 255: أحمر، ثم أخضر، ثم أزرق.', 'The third question brings back lesson 4: every colour is three numbers from 0 to 255: red, then green, then blue.'],
    ['إن أخطأ فلا تشرح من جديد. التلميح الأحمر يكفي.', 'If he slips, do not re-teach. The red hint is enough.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الصناديق: ماذا بقي من الألوان؟', 'Before the boxes: what stayed from the paint?'), L('ثلاثة أسئلة سريعة من الدرس الماضي.', 'Three quick questions from last lesson.'));
    const QS = [
      { q: h('span', {}, L('في هذه القاعدة (rule)، أيّ جزء هو الخاصية (property)؟', 'In this rule, which part is the property?'), ckCode('h1 { color: red; }')),
        opts: [[l20R('`color`'), true], [l20R('`h1`'), false], [l20R('`red`'), false]],
        ok: l20I(L('صحيح: `h1` المحدِّد (selector)، و `color` الخاصية (property)، و `red` القيمة (value).', 'Correct: `h1` is the selector, `color` is the property and `red` is the value.')),
        no: L('المحدِّد يختار العنصر، والقيمة بعد النقطتين. فما الذي بينهما؟', 'The selector picks the element, and the value comes after the colon. So what sits between them?') },
      { q: l20I(L('أيّ محدِّد (selector) يختار كل العناصر التي لها `class="star"`؟', 'Which selector picks every element that has `class="star"`?')),
        opts: [[l20R('`.star`'), true], [l20R('`#star`'), false], [l20R('`star`'), false]],
        ok: l20I(L('نعم: النقطة `.` للصنف (class)، والعلامة `#` للمعرّف (id).', 'Yes: the dot `.` is for a class, and `#` is for an id.')),
        no: l20I(L('العلامة `#` للمعرّف (id): عنصر واحد فقط. والصنف (class) له علامة أخرى.', 'The `#` sign is for an id: one element only. A class has another sign.')) },
      { q: l20I(L('اللون `rgb(255, 0, 0)` هو…', 'The colour `rgb(255, 0, 0)` is…')),
        opts: [[L('أحمر 🔴', 'Red 🔴'), true], [L('أخضر 🟢', 'Green 🟢'), false], [L('أزرق 🔵', 'Blue 🔵'), false]],
        ok: L('صحيح: الأحمر 255، وهو أعلى رقم، والأخضر والأزرق 0. أرقام من 0 إلى 255، مثل الدرس الرابع.', 'Correct: red is 255, the highest number, and green and blue are 0. Numbers from 0 to 255, like in lesson 4.'),
        no: L('الأرقام الثلاثة بالترتيب: أحمر، ثم أخضر، ثم أزرق. أيّها 255؟', 'The three numbers are in order: red, then green, then blue. Which one is 255?') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ألوانك جاهزة. اليوم تتعلّم المسافات: ما داخل الصندوق وما خارجه.', 'Your colours are ready. Today you learn the spaces: what is inside the box and what is outside it.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: a gift box on a shelf ===== */
SCENES.push({ id: 'gift', star: true, name: ['صندوق الهدية', 'The gift box'], mins: 7,
  notes: [
    ['إن استطعت أحضر صندوقاً حقيقياً، وهدية صغيرة، وغلافاً فقاعياً. دعه يلمس كل طبقة ويسمّيها بالعربية ثم بالإنجليزية.', 'If you can, bring a real box, a small gift and some bubble wrap. Let him touch each layer and name it in Arabic, then in English.'],
    ['الهدية هي المحتوى (content)، والغلاف الفقاعي الحشوة (padding)، والكرتون الحدّ (border)، والفراغ بين الصناديق على الرف الهامش (margin).', 'The gift is the content, the bubble wrap is the padding, the cardboard is the border, and the space between boxes on the shelf is the margin.'],
    ['الترتيب من الداخل إلى الخارج: content ثم padding ثم border ثم margin. سيراه بعد قليل في أدوات المطوّر بالترتيب نفسه.', 'From the inside out: content, then padding, then border, then margin. He soon sees it in DevTools in the same order.'],
    ['الجملة التي تبقى: الحشوة داخل الحدّ، والهامش خارجه.', 'The sentence that must stay: padding is inside the border, margin is outside it.'],
  ],
  render(root, ctx) {
    head(root, this, L('كل صندوق له أربع طبقات', 'Every box has four layers'), L('هذا رفّ في محل هدايا، وفي الصندوق كرة هدية. اضغط ما يُطلب منك.', 'This is a shelf in a gift shop, and the box holds a football as a gift. Tap what you are asked for.'));
    const P = {
      content: [['المحتوى', 'content'], ['الهدية نفسها: الكرة في وسط الصندوق.', 'The gift itself: the ball in the middle of the box.']],
      padding: [['الحشوة', 'padding'], ['الغلاف الفقاعي: المنطقة المنقّطة بين الكرة والكرتون.', 'The bubble wrap: the dotted area between the ball and the cardboard.']],
      border: [['الحدّ', 'border'], ['الكرتون: الإطار البنّي السميك حول الصندوق.', 'The cardboard: the thick brown frame around the box.']],
      margin: [['الهامش', 'margin'], ['الفراغ على الرف بين الصندوقين، خارج الكرتون.', 'The empty space on the shelf between the two boxes, outside the cardboard.']],
    };
    const ASK = [['content', ['اضغط الهدية نفسها.', 'Tap the gift itself.']], ['padding', ['اضغط الغلاف الفقاعي حول الهدية.', 'Tap the bubble wrap around the gift.']],
      ['border', ['اضغط الكرتون: جدار الصندوق.', 'Tap the cardboard: the wall of the box.']], ['margin', ['اضغط المسافة بين الصندوقين على الرف.', 'Tap the space between the two boxes on the shelf.']]];
    let k = 0;
    const ask = h('p', { class: 'q-text l20-ask' }), msg = h('p', { class: 'say' }), found = h('div', { class: 'l20-found' });
    const card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const part = (id, cls, ...kids) => h('span', { class: cls, 'data-part': id }, ...kids);
    const shelf = h('div', { class: 'l20-shelf' },
      part('border', 'l20-gbox', part('padding', 'l20-wrap', part('content', 'l20-gift', '⚽'))),
      part('margin', 'l20-gap'),
      part('other', 'l20-gbox l20-gbox2', h('span', { class: 'l20-wrap' }, h('span', { class: 'l20-gift' }, '🎁'))));
    shelf.addEventListener('click', e => {
      const t = e.target.closest('[data-part]');
      if (!t || k >= ASK.length) return;
      const want = ASK[k][0], id = t.dataset.part;
      if (id !== want) {
        replay(t, 'shake'); Snd.play('bad');
        say(msg, (id === 'other' ? L('هذا صندوق آخر على الرف. ', 'That is another box on the shelf. ') : '') + L(...P[want][1]), 'no');
        return;
      }
      t.classList.add('l20-got'); Snd.play('good'); FX.burst(e.clientX || center(t)[0], e.clientY || center(t)[1], 12);
      found.append(h('span', { class: 'chip l20-k l20-k-' + id }, h('i'), L(P[id][0][0], P[id][0][1]) + ' · ', h('bdi', {}, L(P[id][0][1], P[id][0][0]))));
      k++;
      if (k < ASK.length) { ask.textContent = L(...ASK[k][1]); say(msg, L('صحيح! هذه طبقة ', 'Correct! That is the ') + L(P[id][0][0] + ' (' + P[id][0][1] + ').', P[id][0][1] + '.'), 'ok'); return; }
      ask.textContent = L('من الداخل إلى الخارج: المحتوى، ثم الحشوة، ثم الحدّ، ثم الهامش.', 'From the inside out: content, then padding, then border, then margin.');
      say(msg, L('هذه الطبقات الأربع اسمها نموذج الصندوق (box model). والآن سؤالان.', 'These four layers are called the box model. Now two questions.'), 'gold');
      card.hidden = false; l20Later(ctx, () => l20Show(card), 300);
      runQuiz(ctx, card, msg, [
        { q: L('المسافة داخل الصندوق، بين المحتوى والحدّ، اسمها…', 'The space inside the box, between the content and the border, is called…'),
          opts: [[l20Term('الحشوة', 'padding'), true], [l20Term('الهامش', 'margin'), false], [l20Term('الحدّ', 'border'), false]],
          ok: L('نعم: الحشوة (padding) داخل الصندوق، مثل الغلاف الفقاعي.', 'Yes: padding is inside the box, like the bubble wrap.'),
          no: L('تذكّر الغلاف الفقاعي: هو داخل الكرتون، حول الهدية.', 'Remember the bubble wrap: it is inside the cardboard, around the gift.') },
        { q: L('المسافة خارج الصندوق، بينه وبين صندوق آخر، اسمها…', 'The space outside the box, between it and another box, is called…'),
          opts: [[l20Term('الهامش', 'margin'), true], [l20Term('الحشوة', 'padding'), false], [l20Term('المحتوى', 'content'), false]],
          ok: L('صحيح: الهامش (margin) خارج الحدّ، مثل الفراغ بين الصناديق على الرف.', 'Correct: margin is outside the border, like the space between boxes on the shelf.'),
          no: L('الحشوة داخل الصندوق. فما اسم الفراغ خارجه؟', 'Padding is inside the box. So what is the space outside it called?') },
      ], (n, el) => {
        say(msg, L('هذا نموذج الصندوق (box model). وكل عنصر في صفحة الويب صندوق مثله.', 'That is the box model. And every element on a web page is a box like this one.'), 'gold');
        ctx.done(el);
      });
    });
    ask.textContent = L(...ASK[0][1]);
    root.append(h('div', { class: 'l20-shop' }, shelf, h('i', { class: 'l20-plank' })), ask, found, msg, card);
  } });

/* ===== 3 · width, height and the pixel ===== */
SCENES.push({ id: 'size', star: true, name: ['العرض والارتفاع', 'Width and height'], mins: 6,
  notes: [
    ['هذه أول مرة في المحرّر بوضع CSS: الصفحة جاهزة، وهو يكتب التنسيق فقط. المؤشر ينتظره في السطر الفارغ داخل القاعدة.', 'This is his first time in the editor in CSS mode: the page is ready and he only types the style. The caret waits on the empty line inside the rule.'],
    ['البكسل (pixel) نقطة صغيرة على الشاشة، و `px` وحدة القياس في CSS. للدقة: في الجوالات الحديثة بكسل CSS الواحد يغطي بضع نقاط حقيقية صغيرة، والفكرة واحدة.', 'A pixel is a tiny dot on the screen, and `px` is CSS’s unit of size. To be exact: on modern phones one CSS pixel covers a few real, smaller dots; the idea is the same.'],
    ['تحت الجوال تظهر أدوات المطوّر (DevTools) مرسومة: الأزرق في الوسط هو المحتوى، وفيه رقما العرض والارتفاع.', 'Under the phone DevTools appears, drawn: the blue part in the middle is the content, with its width and height.'],
  ],
  render(root, ctx) {
    head(root, this, L('حجم الصندوق بالبكسل', 'The box’s size in pixels'),
      [L('العرض ', 'The width '), l20W('العرض', 'width'), L(' والارتفاع ', ' and the height '), l20W('الارتفاع', 'height'), L(' يُقاسان بالبكسل ', ' are measured in pixels '), l20W('بكسل', 'px'), L(': نقطة صغيرة على الشاشة. اجعل الصندوق الأصفر عرضه 200 وارتفاعه 100.', ': tiny dots on the screen. Make the yellow box 200 wide and 100 high.')]);
    const page = { base: l20Base, body: '<div class="box">⚽ ' + l20Club() + '</div>' };
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const size = (prop, v) => ({ t: L((prop === 'width' ? 'العرض ' : 'الارتفاع ') + v + ' بكسل: `' + prop + ': ' + v + 'px`', (prop === 'width' ? 'A width of ' : 'A height of ') + v + ' pixels: `' + prop + ': ' + v + 'px`'),
      ok: m => Math.abs(l20Px(m.q('.box'), prop) - v) < .01,
      hint: (m, c) => { const el = m.q('.box'); return l20On(c, el, prop).length ? L('`' + prop + '` الآن ' + l20F(l20Px(el, prop)) + ' بكسل. اجعله `' + prop + ': ' + v + 'px;`', '`' + prop + '` is ' + l20F(l20Px(el, prop)) + ' pixels now. Make it `' + prop + ': ' + v + 'px;`') : l20Where(c, el, '.box', prop, prop + ': ' + v + 'px;'); } });
    const { ed } = l20Lab(root, { page, start: '.box {\n  background: gold;\n  \n}', caret: '\n}', keys: ['width', 'height', 'px'], inspect: '.box', dev: { focus: 'content' },
      goals: [size('width', 200), size('height', 100)],
      pass: L('صندوق 200 × 100 ✓ انظر إلى الرقمين في الأزرق تحت الجوال.', 'A 200 × 100 box ✓ Look at the two numbers in the blue part under the phone.'),
      onPass: () => {
        card.hidden = false; l20Later(ctx, () => l20Show(card), 500);
        runQuiz(ctx, card, msg, [{
          q: l20I(L('في `width: 200px`، ماذا تعني `px`؟', 'In `width: 200px`, what does `px` mean?')),
          opts: [[L('بكسل (pixel): نقاط صغيرة على الشاشة، وهي وحدة القياس', 'Pixels: tiny dots on the screen; it is the unit of size'), true], [L('سنتيمتر', 'Centimetres'), false], [L('عدد الحروف في الصندوق', 'The number of letters in the box'), false]],
          ok: l20I(L('صحيح: `px` وحدة القياس في CSS. `200px` يعني عرضه 200 بكسل.', 'Correct: `px` is CSS’s unit of size. `200px` means 200 pixels wide.')),
          no: L('اقرأ الكلمة: px اختصار pixel. ماذا تعني؟', 'Read the word: px is short for pixel. What does it mean?') }], (n, el) => {
          ckSay(msg, L('`width` و `height` حجم المحتوى: الجزء الأزرق في أدوات المطوّر.', '`width` and `height` are the size of the content: the blue part in DevTools.'), 'gold');
          ctx.done(el);
        });
      } });
    root.append(ed.el, card, msg);
  } });

/* ===== 4 · padding ===== */
SCENES.push({ id: 'padding', star: true, name: ['الحشوة', 'Padding'], mins: 6,
  notes: [
    ['الحشوة (padding) مسافة داخل الصندوق، بين المحتوى والحدّ. ولون الخلفية يملؤها، لهذا يكبر الأصفر حول الكلام.', 'Padding is space inside the box, between the content and the border. The background colour fills it, which is why the yellow grows around the words.'],
    ['قيمة واحدة تعطي الجهات الأربع. وقيمتان، مثل `padding: 10px 20px`، تعني 10 فوق وتحت، و 20 يميناً ويساراً.', 'One value gives all four sides. Two values, like `padding: 10px 20px`, mean 10 top and bottom, and 20 right and left.'],
    ['إن كتب `padding: 20` بلا `px` فالمتصفح يتجاهل السطر كله، والتلميح يقول له. والصفر وحده يجوز بلا وحدة.', 'If he types `padding: 20` without `px`, the browser ignores the whole line, and the hint tells him. Only 0 may go without a unit.'],
  ],
  render(root, ctx) {
    head(root, this, L('الحشوة: مسافة داخل الصندوق', 'Padding: space inside the box'),
      [L('الكلام ملتصق بحافة الصندوق. أضف حشوة ', 'The words are stuck to the edge of the box. Add padding '), l20W('الحشوة', 'padding'), l20R(L(': `padding: 20px;` تضع 20 بكسل بين الكلام والحافة، من كل الجهات.', ': `padding: 20px;` puts 20 pixels between the words and the edge, on every side.'))]);
    const page = { base: l20Base, body: '<div class="box">⚽ ' + l20Club() + '<br>' + L('بطل القصيم', 'Qassim champions') + '</div>' };
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const { ed } = l20Lab(root, { page, start: '.box {\n  background: gold;\n  \n}', caret: '\n}', keys: ['padding', 'px'], inspect: '.box', dev: { focus: 'padding' },
      goals: [{ t: L('حشوة من الجهات الأربع', 'Padding on all four sides'), ok: m => l20Box(m.q('.box')).p.every(v => v > 0), hint: (m, c) => l20PadHint(m, c, '.box') }],
      pass: L('الكلام ابتعد عن الحافة ✓ انظر إلى الأخضر في أدوات المطوّر: هذه الحشوة.', 'The words moved away from the edge ✓ Look at the green in DevTools: that is the padding.'),
      onPass: () => {
        card.hidden = false; l20Later(ctx, () => l20Show(card), 500);
        runQuiz(ctx, card, msg, [{
          q: L('الحشوة صارت صفراء مثل الصندوق. لماذا؟', 'The padding turned yellow like the box. Why?'),
          opts: [[L('لأنها داخل الصندوق، فيملؤها لون خلفيته', 'Because it is inside the box, so its background colour fills it'), true], [L('لأن الحشوة صفراء دائماً', 'Because padding is always yellow'), false], [L('لأنها خارج الصندوق', 'Because it is outside the box'), false]],
          ok: l20I(L('صحيح: الخلفية (background) تملأ المحتوى والحشوة معاً.', 'Correct: the background fills the content and the padding together.')),
          no: L('جرّب في رأسك: لو كانت الخلفية زرقاء، ما لون الحشوة؟', 'Picture it: if the background were blue, what colour would the padding be?') }], (n, el) => {
          ckSay(msg, L('وتستطيع أن تكتب قيمتين: `padding: 10px 20px` يعني 10 فوق وتحت، و 20 يميناً ويساراً.', 'You can also type two values: `padding: 10px 20px` means 10 top and bottom, and 20 right and left.'), 'gold');
          ctx.done(el);
        });
      } });
    root.append(ed.el, card, msg);
  } });
