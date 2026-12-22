/* ===== code-kit: the practice code editor shared by lessons 14 and later (build.py bundles it after kit.js) =====
   Mazen has no computer, only a phone. Every "type it, then open it in the browser" task happens here.
   Every name starts with ck / ck- so nothing clashes with a lesson. Uses h, L, say, Snd, REDUCE (core.js) and rich (kit.js).

   THE EDITOR
     const ed = codeEditor({
       start: '<h1></h1>',     code already in the box ('' = empty)
       mode: 'html',           'html' (default): the code is the whole page. 'css': the code is a stylesheet, painted on o.html
       html: '<h1>Hi</h1>',    css mode only: the fixed page the stylesheet is applied to
       file: 'index.html',     name on the editor tab and in the preview's address bar (css mode: tab 'style.css')
       keys: ['<h1>|</h1>', '<br>', { label: 'DOCTYPE', text: 'DOCTYPE' }],
                               extra tap keys after the symbol keys. '|' marks where the cursor lands and is not typed.
                               If text is selected, a key with '|' wraps it. Without '|' the cursor goes after the text.
       symbols: ['<', '>'],    replaces the default symbol keys (html: < > / " = !   css: { } : ; # .)
       goals: [{ t: 'A heading `<h1>`', ok: (doc, code, sheet) => !!doc.querySelector('h1'), hint: 'Type `<h1>` …' }],
                               a checklist under the box, ticked on every Run. The first unmet goal's hint is shown
                               (hint may be a function (doc, code, sheet) => string). All met = a pass.
       check: (doc, code, sheet) => ({ ok, hint }),   optional extra test, run after all goals are met
       pass: 'Well done!',     message on a pass (default: a short "everything is there")
       onRun: (res, ed) => {}, after EVERY Run. res = { ok, hint, doc, code, sheet }. With no goals and no check, res.ok is true.
       onPass: ed => {},       once, the first time a Run passes. Award the star here: ctx.done(ed.el)
       source: true,           the preview gets a ⋮ menu with "View page source"
       onSource: on => {},     called when the source view opens (true) or closes (false)
       height: 240,            preview height in px
       caret: '\n</body>',     optional: where the caret waits before he taps the box (and after "↺ Start over"), so a key
                               tapped first lands there: an offset in `start`, or a piece of `start` (the caret goes just before it)
       straight: false,        optional: keep curly quotes. By default, as he types, “ ” „ become ", ‘ ’ become ' and a long
                               dash — or – (iPhone "smart punctuation" for -- and ") becomes --, with the caret kept in place
     });
     root.append(ed.el);
     ed.get() / ed.set(code)   read / replace the code (set can be undone)
     ed.set(code, { fresh: true, caret })   load new code for a new round or task: the undo history is emptied (so ↶ cannot
                               bring back the last round), and the caret goes to `caret` (same forms as above) if given
     ed.run()                  same as tapping Run (returns res). ed.ta = the textarea, ed.msg = the message line,
                               ed.phone = the preview (see ckPhone)
   doc = new DOMParser().parseFromString(code, 'text/html') (css mode: of o.html). It shows the STRUCTURE but hides
   mistakes (it closes tags, invents <head>/<body>, accepts dir=rtl without quotes), so check the raw text `code`
   with a regex for: closing tags, the doctype, quotes. sheet = a CSSStyleSheet of the code (css mode; else null).
   The preview is an <iframe sandbox=""> (no scripts) fed with srcdoc, inside a phone-browser frame. It works in file://
   and inside the platform's iframe. Nothing here uses animation events; there are no timers except ckTimer's.
   Texts: pass strings already chosen with L(). Code between backticks shows left-to-right as code: 'Type `<p>`'.

   HELPERS
     ckUnclosed(code)          tag names opened more often than closed, e.g. ['h1'] (void tags like br/meta/img and comments ignored)
     ckTagProblems(code)       what ckUnclosed cannot see, in code order: 'stray' closing tags (</h1></h1>, </p></p>, </br>),
                               closing tags in the wrong 'order' (<p><strong>x</p></strong>), attributes 'glued' to a quote
                               (lang="ar"dir="rtl", "utf-8"x). Each: { kind, name, at, inner, after, text }. Opt-in.
     ckTagHint(problem)        a true hint for one of them, e.g. ckTagHint(ckTagProblems(code)[0]) ('' if none)
     ckStyle(sheet, 'h1', 'color')   the value the stylesheet gives (last matching rule wins), '' if none. The browser
                               normalises values: 'red' stays 'red', '#ff0000' becomes 'rgb(255, 0, 0)', '20PX' becomes '20px'.
     ckPhone({ url, code, source = true, height, onSource })   a phone browser showing a page:
                               { el, show(code), view(on) }. Its ⋮ menu opens "View page source" (the hook of lesson 14).
                               show() always switches back to the page (so every Run shows the page, not the source).
     ckTimer(ctx)              { el, start(), stop() -> ms, reset(), ms() }, a ⏱ chip for speed-runs; cleaned up via ctx.off
     ckTime(ms)                '1:07'
     ckCode(code)              a dark, coloured, read-only code block (a <pre>) to show code in a station
     ckColor(code)             the HTML string behind ckCode (tags, attributes, values, comments in colour)
     ckSay(el, text, kind)     like say() from core.js, but code between backticks shows as code
     ckIso(text)               for places that show plain text (presenter notes, say(), runQuiz questions and options, the
                               dictionary): code between backticks is wrapped in the invisible marks U+2066 … U+2069, so
                               `</p>` inside Arabic does not show as <p/>. ckIso('اكتب `</p>` هنا')

   TIPS
     Arabic inside the left-to-right code box shows right-to-left, so never give a position by Arabic words ("before «نادي»"):
     the place he taps is not where the text goes. Use a key with '|' on a selection ("select the name, then tap the key"),
     or a line end next to a tag ("tap the empty space to the right of the line"). Check the exact text, not just a length.
     doc hides misplaced code: <h1> in <head> or after </html> is moved into <body>, <p> inside <h1> still counts as a p.
*/
const CK_VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const ckEsc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function ckSay(el, text, kind) { say(el, '', kind); el.replaceChildren(...rich(String(text || ''))); }
const ckIso = s => String(s).replace(/`([^`]*)`/g, '⁦$1⁩');
/* iPhone "smart punctuation": curly quotes and long dashes back to what code needs */
const ckStraight = s => s.replace(/[“”„‟]/g, '"').replace(/[‘’‚‛]/g, "'").replace(/[—–]/g, '--');
const ckTime = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

function ckColor(code) {
  const sp = (c, s) => '<span class="ck-' + c + '">' + ckEsc(s) + '</span>';
  return String(code).replace(/<!--[\s\S]*?(?:-->|$)|<[!/]?[A-Za-z][^<>]*>?|[^<]+|</g, t => {
    if (t.startsWith('<!--')) return sp('c', t);
    const m = t.match(/^(<[!/]?)([^\s>/]+)([^>]*?)(\/?>)?$/);
    if (!m) return ckEsc(t);
    const attrs = m[3].replace(/([^\s="'/]+)(\s*=\s*)?("[^"]*"?|'[^']*'?|[^\s"']+)?|\s+|[\s\S]/g,
      (all, n, eq, v) => (n ? sp('a', n) + (eq ? ckEsc(eq) + (v ? sp('v', v) : '') : v ? ckEsc(v) : '') : ckEsc(all)));
    return sp('p', m[1]) + sp('t', m[2]) + attrs + (m[4] ? sp('p', m[4]) : '');
  });
}
const ckCode = code => h('pre', { class: 'ck-show', html: ckColor(code) });

function ckUnclosed(code) {
  const n = {};
  String(code).replace(/<!--[\s\S]*?(-->|$)/g, '').replace(/<(\/?)([a-zA-Z][\w-]*)[^>]*>/g, (t, close, name) => {
    name = name.toLowerCase();
    if (!CK_VOID.has(name)) n[name] = (n[name] || 0) + (close ? -1 : 1);
    return t;
  });
  return Object.keys(n).filter(k => n[k] > 0);
}

/* mistakes the browser forgives in silence, so the page looks right while the code is wrong. Raw text, comments ignored.
   Returns [{ kind, name, at, inner, after, text }] in code order:
     'stray'  a closing tag with nothing open to close it: <h1>x</h1></h1>, </p></p>, </html></html>, </br>
     'order'  a closing tag that skips an open tag inside it: <p><strong>x</p></strong> (name 'p', inner 'strong')
     'glued'  an attribute stuck to the quote before it: <html lang="ar"dir="rtl">, <meta charset="utf-8"x>
              (name = the tag, after = the quoted value, text = what is stuck to it) */
function ckTagProblems(code) {
  const c = String(code).replace(/<!--[\s\S]*?(?:-->|$)/g, m => ' '.repeat(m.length)), open = [], out = [];
  const re = /<(\/?)([a-zA-Z][\w-]*)([^>]*)>/g;
  let m;
  while ((m = re.exec(c))) {
    const name = m[2].toLowerCase(), at = m.index;
    if (!m[1]) {
      /* quoted values and the text between them, left to right, so a quote never pairs with the wrong one */
      const parts = m[3].match(/"[^"]*"|'[^']*'|[^"']+/g) || [];
      const i = parts.findIndex((p, k) => /^["']/.test(p) && parts[k + 1] && /^[^\s/]/.test(parts[k + 1]));
      if (i >= 0) out.push({ kind: 'glued', name, at, after: parts[i], text: (parts[i + 1].match(/^[^\s=/]+/) || [parts[i + 1].trim()])[0] });
      if (!CK_VOID.has(name)) open.push(name);
    } else if (CK_VOID.has(name) || !open.includes(name)) out.push({ kind: 'stray', name, at });
    else {
      if (open[open.length - 1] !== name) out.push({ kind: 'order', name, at, inner: open[open.length - 1] });
      open.length = open.lastIndexOf(name);
    }
  }
  return out;
}
/* a true hint for one problem from ckTagProblems (code between backticks) */
function ckTagHint(p) {
  if (!p) return '';
  const o = '`<' + p.name + '>`', x = '`</' + p.name + '>`';
  if (p.kind === 'stray' && CK_VOID.has(p.name)) return L(o + ' ليس له وسم إغلاق: احذف ' + x + '.', o + ' has no closing tag: delete ' + x + '.');
  if (p.kind === 'stray') return L(x + ' زائد: لا يوجد قبله ' + o + ' مفتوح ليغلقه. احذفه.', 'The ' + x + ' is extra: there is no open ' + o + ' before it to close. Delete it.');
  if (p.kind === 'order') {
    const i = '`<' + p.inner + '>`', ix = '`</' + p.inner + '>`';
    return L('ترتيب الإغلاق خطأ: ' + i + ' فُتح داخل ' + o + '، فأغلق ' + ix + ' أولاً ثم ' + x + '. الذي فُتح آخراً يُغلق أولاً.',
      'The closing order is wrong: ' + i + ' opened inside ' + o + ', so close ' + ix + ' first, then ' + x + '. The last one opened closes first.');
  }
  return L('في ' + o + ' جاء `' + p.text + '` ملتصقاً بعلامة التنصيص بعد `' + p.after + '`. ضع مسافة قبل كل خاصية، واحذف ما ليس منها.',
    'In ' + o + ', `' + p.text + '` is stuck to the quote mark after `' + p.after + '`. Put a space before every attribute, and delete anything that is not one.');
}

function ckStyle(sheet, sel, prop) {
  let v = '';
  for (const r of (sheet && sheet.cssRules) || []) {
    if (r.selectorText && r.selectorText.split(',').some(s => s.trim() === sel)) v = r.style.getPropertyValue(prop).trim() || v;
  }
  return v;
}

function ckTimer(ctx) {
  const el = h('span', { class: 'chip ck-timer' });
  let t0 = 0, total = 0, iv = 0;
  const ms = () => total + (iv ? Date.now() - t0 : 0);
  const paint = () => { el.textContent = '⏱ ' + ckTime(ms()); };
  const stop = () => { if (iv) { total += Date.now() - t0; clearInterval(iv); iv = 0; } paint(); return total; };
  ctx.off.push(() => clearInterval(iv));
  paint();
  return { el, ms, stop, start() { if (!iv) { t0 = Date.now(); iv = setInterval(paint, 250); } paint(); }, reset() { stop(); total = 0; paint(); } };
}

/* a phone browser: address bar, ⋮ menu, and the page in a sandboxed iframe (or its source, in colour, with line numbers) */
function ckPhone(o) {
  o = o || {};
  const H = 'height:' + (o.height || 240) + 'px';
  const frame = h('iframe', { class: 'ck-frame', sandbox: '', title: L('معاينة الصفحة', 'Page preview'), style: H, hidden: true });
  const src = h('div', { class: 'ck-src', style: H, hidden: true });
  const ph = h('div', { class: 'ck-ph', style: H }, L('اضغط «▶ شغّل» لترى صفحتك هنا', 'Press “▶ Run” to see your page here'));
  const url = h('span', { class: 'ck-url' }), item = h('button', { class: 'ck-vs', type: 'button', onclick: () => view(!on) });
  const menu = h('div', { class: 'ck-menu', hidden: true }, item);
  const dots = o.source === false ? null : h('button', { class: 'ck-dots', type: 'button', 'aria-label': L('القائمة', 'Menu'), onclick: () => { menu.hidden = !menu.hidden; Snd.play('click'); } }, '⋮');
  let code = null, on = false;
  const paint = () => {
    url.textContent = (on ? 'view-source:' : '') + (o.url || 'index.html');
    item.textContent = on ? L('عرض الصفحة', 'View the page') : L('عرض مصدر الصفحة (View page source)', 'View page source');
    ph.hidden = code != null; frame.hidden = code == null || on; src.hidden = code == null || !on;
  };
  const fill = () => src.replaceChildren(h('pre', { class: 'ck-gut' }, code.split('\n').map((x, i) => i + 1).join('\n')), h('pre', { class: 'ck-sc', html: ckColor(code) }));
  function show(c) { code = String(c); frame.srcdoc = code; on = false; menu.hidden = true; paint(); }
  function view(v) {
    on = !!v && code != null; menu.hidden = true;
    if (on) fill();
    paint(); Snd.play('pick');
    if (o.onSource) o.onSource(on);
  }
  if (o.code != null) show(o.code); else paint();
  return { el: h('div', { class: 'ck-phone' }, h('div', { class: 'ck-top' }, url, dots), menu, h('div', { class: 'ck-screen' }, frame, src, ph)), show, view };
}

function codeEditor(o) {
  const css = o.mode === 'css', start = o.start || '', goals = o.goals || [], judged = !!(goals.length || o.check);
  const ta = h('textarea', { class: 'ck-ta', dir: 'ltr', spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off', autocomplete: 'off', translate: 'no', rows: 5, 'aria-label': L('اكتب الكود هنا', 'Type your code here') });
  ta.value = start;
  const msg = h('p', { class: 'say' }), file = o.file || (css ? 'style.css' : 'index.html');
  const phone = ckPhone({ url: css ? 'index.html' : file, height: o.height, source: !!o.source, onSource: o.onSource });
  const items = goals.map(g => h('li', {}, rich(g.t)));
  /* our own undo history: phone keyboards have no undo, and inserted keys are not in the browser's own history */
  let hist = [], last = 0, cur = null, passed = false;
  const snap = () => ({ v: ta.value, a: ta.selectionStart, b: ta.selectionEnd });
  const grow = () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 2 + 'px'; };
  const after = () => { cur = snap(); grow(); };
  const push = s => { hist.push(s); if (hist.length > 200) hist.shift(); };
  const straighten = () => {
    const v = ta.value, f = ckStraight(v);
    if (f === v) return;
    const a = ckStraight(v.slice(0, ta.selectionStart)).length, b = ckStraight(v.slice(0, ta.selectionEnd)).length;
    ta.value = f; ta.setSelectionRange(a, b);
  };
  ta.addEventListener('input', () => {
    const now = Date.now(); if (now - last > 900) push(cur); last = now;
    if (o.straight !== false) straighten();
    after();
  });
  /* the caret's waiting place: an offset, or just before a piece of the code */
  const place = (c, v) => {
    const p = typeof c === 'number' ? c : typeof c === 'string' ? v.indexOf(c) : -1;
    if (p >= 0) ta.setSelectionRange(Math.min(p, v.length), Math.min(p, v.length));
  };
  /* a box that lost the focus (to «▶ Run», say) keeps the page's caret inside it, and a new value would then pull its
     caret back to 0 just after the tap. Called before every change of the value from code. */
  const unstale = () => { if (document.activeElement !== ta) { const s = window.getSelection(); if (s && s.rangeCount) s.removeAllRanges(); } };
  const put = text => {
    const a = ta.selectionStart, b = ta.selectionEnd, sel = ta.value.slice(a, b), at = text.indexOf('|');
    const ins = at < 0 ? text : text.slice(0, at) + sel + text.slice(at + 1), to = a + (at < 0 || sel ? ins.length : at);
    push(snap()); last = 0; unstale();
    ta.setRangeText(ins, a, b, 'end'); ta.setSelectionRange(to, to);
    after(); Snd.play('click'); ta.focus();
  };
  const undo = () => {
    const s = hist.pop();
    if (!s) { Snd.play('bad'); return; }
    unstale();
    ta.value = s.v; ta.setSelectionRange(s.a, s.b); last = 0; after(); Snd.play('click');
  };
  const set = (v, opt) => {
    opt = opt || {};
    if (opt.fresh) hist = []; else push(snap());
    unstale();
    ta.value = v; last = 0;
    if (opt.caret != null) place(opt.caret, v);
    after();
  };
  /* mousedown is cancelled so a key never steals the focus (the phone keyboard stays open). Not pointerdown too:
     an iPhone can then drop the click, and a tapped key would do nothing */
  const keep = e => e.preventDefault();
  const key = (label, fn, cls) => h('button', { class: 'ck-key' + (cls ? ' ' + cls : ''), type: 'button', onmousedown: keep, onclick: fn }, label);
  const sym = o.symbols || (css ? ['{', '}', ':', ';', '#', '.'] : ['<', '>', '/', '"', '=', '!']);
  const snips = (o.keys || []).map(k => (typeof k === 'string' ? { label: k.replace('|', '').replace(/\n/g, '↵'), text: k } : k));
  const keys = h('div', { class: 'ck-keys' },
    h('div', { class: 'ck-row' }, sym.map(s => key(s, () => put(s))), key([h('b', {}, '↶'), h('small', {}, L('تراجع', 'Undo'))], undo, 'ck-undo')),
    snips.length ? h('div', { class: 'ck-row' }, snips.map(k => key(k.label, () => put(k.text), 'ck-snip'))) : null);

  function run() {
    const code = ta.value, parse = s => new DOMParser().parseFromString(s, 'text/html');
    let doc, sheet = null, page = code;
    if (css) {
      const html = o.html || '', st = '<style>\n' + code + '\n</style>\n';
      doc = parse(html);
      try { sheet = new CSSStyleSheet(); sheet.replaceSync(code); } catch (e) { sheet = null; }
      page = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, st + '</head>') : st + html;
    } else doc = parse(code);
    phone.show(page);
    const res = { ok: true, hint: '', doc, code, sheet };
    goals.forEach((g, i) => {
      const ok = !!g.ok(doc, code, sheet);
      items[i].classList.toggle('ck-ok', ok);
      if (!ok && res.ok) { res.ok = false; res.hint = typeof g.hint === 'function' ? g.hint(doc, code, sheet) : g.hint; }
    });
    if (res.ok && o.check) { const r = o.check(doc, code, sheet) || {}; res.ok = !!r.ok; res.hint = r.ok ? '' : r.hint || ''; }
    if (!judged) { msg.textContent = ''; Snd.play('pick'); }
    else if (res.ok) { Snd.play('good'); ckSay(msg, o.pass || L('ممتاز! كل المطلوب موجود ✓', 'Great! Everything is there ✓'), 'ok'); }
    else { Snd.play('bad'); ckSay(msg, res.hint || L('شيء ما ناقص. اقرأ القائمة فوق.', 'Something is missing. Read the list above.'), 'no'); }
    phone.el.scrollIntoView({ block: 'nearest', behavior: REDUCE ? 'auto' : 'smooth' });
    if (o.onRun) o.onRun(res, api);
    if (judged && res.ok && !passed) { passed = true; if (o.onPass) o.onPass(api); }
    return res;
  }

  const el = h('div', { class: 'ck' },
    h('div', { class: 'ck-code' }, keys,
      h('div', { class: 'ck-ed' }, h('span', { class: 'ck-file' }, file), ta),
      h('div', { class: 'ck-bar' },
        h('button', { class: 'btn ck-run', type: 'button', onclick: run }, L('▶ شغّل (Run)', '▶ Run')),
        /* like the keys, it never takes the focus from the box, so the waiting caret is placed in a focused box */
        h('button', { class: 'btn ghost ck-reset', type: 'button', onmousedown: keep, onclick: () => { set(start, { caret: o.caret }); Snd.play('click'); } }, L('↺ من البداية', '↺ Start over'))),
      items.length ? h('ul', { class: 'missions ck-goals' }, items) : null, msg),
    h('div', { class: 'ck-view' }, phone.el));
  const api = { el, ta, msg, phone, run, get: () => ta.value, set };
  place(o.caret, start);
  after();
  setTimeout(grow, 0); /* the box can only measure itself once it is on the page */
  return api;
}
