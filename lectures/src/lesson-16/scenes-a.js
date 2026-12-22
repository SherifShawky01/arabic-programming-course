/* ===== lesson 16 helpers: every top-level name starts with l16 or L16, so nothing clashes with the shared files ===== */
/* plain-text messages (say, runQuiz): whatever sits between backticks is isolated left-to-right, so `</td>` never turns around */
const l16I = s => String(s).replace(/`([^`]*)`/g, '⁦$1⁩');
/* a term with its twin beside it: «صف (row)» in Arabic, «Row (صف)» in English */
const l16Term = (ar, en) => h('span', {}, L(ar, en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l16-en' }, '(' + L(en, ar) + ')'));
const l16Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
function l16Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
const l16Html = () => L('<html lang="ar" dir="rtl">', '<html lang="en">');
const l16Card = () => { const c = h('div', { class: 'panel q-card', hidden: true }); c.style.alignSelf = 'center'; return c; };
/* the CSS line that draws the table's lines (CSS comes in lesson 19; the start code carries it so the table is visible) */
const L16_TSTYLE = '<style>td, th { border: 1px solid gray; padding: 2px; }</style>';
const l16CssNote = () => h('p', { class: 'hint l16-note' }, rich(L('السطر `<style>` في `<head>` لغة CSS (الدرس 19): يرسم خطوط الجدول فقط. بدونه يظهر الجدول بلا خطوط.', 'The `<style>` line in `<head>` is CSS (lesson 19): it only draws the table’s lines. Without it the table shows no lines.')));
/* a whole page: the skeleton of lessons 14 and 15 around the body lines (tables also get the <style> line in <head>) */
const l16Page = (title, body, style) => ['<!DOCTYPE html>', l16Html(), '<head>', '<meta charset="utf-8">', '<title>' + title + '</title>']
  .concat(style ? [L16_TSTYLE] : [], ['</head>', '<body>'], body, ['</body>', '</html>']).join('\n');
/* the skeleton, checked on the raw text (DOMParser hides these mistakes): returns the first problem as a hint, or '' */
function l16Frame(c) {
  const s = c.replace(/<!--[\s\S]*?(-->|$)/g, ''), low = s.toLowerCase(), end = i => s.indexOf('>', i) + 1;
  const b0 = low.search(/<body[\s>]/), b1 = low.lastIndexOf('</body'), e1 = low.lastIndexOf('</html'), h0 = low.search(/<head[\s>]/), h1 = low.indexOf('</head');
  if (b0 < 0 || b1 < b0) return L('الهيكل انكسر: يجب أن يبقى `<body>` و `</body>`. اضغط «↺ من البداية» إن احتجت.', 'The skeleton broke: `<body>` and `</body>` must stay. Press “↺ Start over” if you need to.');
  if (e1 > b1 && s.slice(end(e1)).trim()) return L('كتبت شيئاً بعد `</html>`. كل ما يراه الزائر يُكتب بين `<body>` و `</body>`.', 'You typed something after `</html>`. Everything the visitor sees goes between `<body>` and `</body>`.');
  if (s.slice(end(b1), e1 > b1 ? e1 : undefined).trim()) return L('كتبت شيئاً بين `</body>` و `</html>`. انقله إلى داخل `<body>`.', 'You typed something between `</body>` and `</html>`. Move it inside `<body>`.');
  if (h1 >= 0 && h1 < b0 && s.slice(end(h1), b0).trim()) return L('كتبت شيئاً بين `</head>` و `<body>`. انقله إلى داخل `<body>`.', 'You typed something between `</head>` and `<body>`. Move it inside `<body>`.');
  if (h0 >= 0 && h1 > h0 && s.slice(end(h0), h1).replace(/<meta\b[^>]*>|<title\b[^>]*>[\s\S]*?<\/title\s*>|<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, '').trim())
    return L('كتبت شيئاً داخل `<head>`، والزائر لا يرى ما فيه. انقله إلى داخل `<body>`.', 'You typed something inside `<head>`, and the visitor never sees what is there. Move it inside `<body>`.');
  return '';
}
const l16Body = () => ({ t: L('كل شيء داخل `<body>`', 'Everything inside `<body>`'), ok: (d, c) => !l16Frame(c), hint: (d, c) => l16Frame(c) });
/* the caret waits on the first empty line of the start code (code-kit's caret option: also after «↺ من البداية») */
const l16Gap = s => s.indexOf('\n\n') + 1;
/* goals used by several stations */
/* every tag closed, and closed right: a tag opened and never closed (ckUnclosed) first, then what the browser forgives in
   silence (ckTagProblems): an extra closing tag like </th></th> or </br>, closing tags in the wrong order like
   <td><b>x</td></b>, and an attribute glued to a quote like name="email"id="email" */
const l16Closed = () => ({ t: L('كل وسم سليم، وأُغلق بالترتيب', 'Every tag well formed and closed in order'),
  ok: (d, c) => !ckUnclosed(c).length && !ckTagProblems(c).length,
  hint: (d, c) => { const u = ckUnclosed(c)[0];
    return u ? L('الوسم `<' + u + '>` مفتوح بلا إغلاق. أضف `</' + u + '>`.', 'The tag `<' + u + '>` is open with no closing tag. Add `</' + u + '>`.')
      : ckTagHint(ckTagProblems(c)[0]); } });
/* keys that add an attribute carry their leading space, so a tap right after a tag name or a quote never glues them:
   l16Att('for') types ' for="' (he types the value, then taps "), l16Att('required', true) types ' required' */
const l16Att = (n, flag) => ({ label: n + (flag ? '' : '="'), text: ' ' + n + (flag ? '' : '="') });
/* a value written without quote marks inside a tag, like id=email ("…" and '…' both count as quote marks) */
const l16Bare = c => /<[a-z][^<>]*\s[\w-]+\s*=\s*[^"'\s>][^<>]*>/i.test(c);
const l16Quotes = () => ({ t: L('كل قيمة بين علامتي تنصيص', 'Every value between quote marks'), ok: (d, c) => !l16Bare(c),
  hint: L('ضع كل قيمة بين علامتي تنصيص، مثل: `id="email"`', 'Put every value between quote marks, like: `id="email"`') });
/* the fields of a form: what the visitor fills in (buttons are not fields). r = the document or the form */
const l16Fields = r => [...r.querySelectorAll('input, select, textarea')].filter(x => !/^(submit|button|reset|hidden|image)$/i.test(x.getAttribute('type') || ''));
/* does this field have a label that works? (a label whose for is its id, or a label around it) */
const l16Labelled = (r, f) => !!f.closest('label') || (!!f.id && [...r.querySelectorAll('label[for]')].some(l => l.getAttribute('for') === f.id));
/* the first label whose for points at no field */
const l16Broken = r => [...r.querySelectorAll('label')].find(l => { const f = l.getAttribute('for'); return f == null ? !l.querySelector('input,select,textarea') : !l16Fields(r).some(x => x.id === f); });
/* an id used by two fields (a label can only reach the first one) */
const l16Dup = r => { const ids = l16Fields(r).map(f => f.id).filter(Boolean); return ids.find((x, i) => ids.indexOf(x) !== i); };
/* the form, or an empty one when there is none (so every check below simply fails) */
const l16Form = d => d.querySelector('form') || d.createElement('form');
const l16InForm = () => ({ t: L('الحقول والتسميات داخل `<form>`', 'Fields and labels inside `<form>`'), ok: d => !!d.querySelector('form') && l16Fields(d).concat([...d.querySelectorAll('label')]).every(f => f.closest('form')),
  hint: L('كل الحقول والتسميات تُكتب داخل النموذج: بين `<form>` و `</form>`.', 'Every field and label goes inside the form: between `<form>` and `</form>`.') });
/* every field has a name: a field with no name is not sent */
const l16Named = () => ({ t: L('لكل حقل `name`', 'Every field has a `name`'), ok: d => l16Fields(l16Form(d)).every(f => (f.getAttribute('name') || '').trim()),
  hint: d => { const f = l16Fields(l16Form(d)).find(x => !(x.getAttribute('name') || '').trim()), w = (f.id || f.getAttribute('type') || f.localName).trim();
    return L('الحقل ' + l16Who(f) + ' بلا `name`، فقيمته لا تُرسل. أضف `name`، مثل `name="' + w + '"`.', 'The field ' + l16Who(f) + ' has no `name`, so its value is not sent. Add a `name`, like `name="' + w + '"`.'); } });
/* every field has its own id */
const l16Unique = () => ({ t: L('لكل حقل `id` خاص به', 'Every field has its own `id`'), ok: d => !l16Dup(l16Form(d)),
  hint: d => L('حقلان لهما `id="' + l16Dup(l16Form(d)) + '"`. التسمية تصل إلى الأول فقط: لكل حقل `id` خاص به.', 'Two fields have `id="' + l16Dup(l16Form(d)) + '"`. A label reaches only the first one: each field needs its own `id`.') });
/* a button that really sends: a <button> with words and no type (or type="submit"), or <input type="submit">. type="button" sends nothing */
const l16NotSend = f => [...f.querySelectorAll('button')].find(b => !/^(submit)?$/i.test((b.getAttribute('type') || '').trim()));
const l16Submit = hint => ({ t: L('زر إرسال', 'A send button'),
  ok: d => { const f = l16Form(d); return !l16NotSend(f) && ([...f.querySelectorAll('button')].some(b => b.textContent.trim()) || !!f.querySelector('input[type="submit" i]')); },
  hint: d => { const b = l16NotSend(l16Form(d)), t = b ? b.getAttribute('type').trim() : '';
    return b ? L('زر `type="' + t + '"` لا يرسل النموذج. اجعله `type="submit"`.', 'A `type="' + t + '"` button does not send the form. Make it `type="submit"`.') : hint; } });
/* every label has words inside it (not «<label for="x"></label>words») */
const l16Worded = () => ({ t: L('في كل تسمية كلمات', 'Words inside every label'), ok: d => [...l16Form(d).querySelectorAll('label')].every(l => l.textContent.trim()),
  hint: L('تسمية فارغة: اكتب الكلمات بين `<label …>` و `</label>`.', 'An empty label: type the words between `<label …>` and `</label>`.') });
/* a field with no working label, named by its type so the hint never depends on where an Arabic word sits */
const l16Who = f => '`<' + f.localName + (f.getAttribute('type') ? ' type="' + f.getAttribute('type') + '"' : '') + ' …>`';

/* ===== the live form: a copy of the student's form in the lecture itself, so taps on labels and the send button can be seen.
   The preview of the practice editor is a sandboxed frame where forms cannot be sent, so this copy plays the browser.
   Only form tags and safe attributes are copied (no scripts, no links, no styles); ids get the prefix l16f- so they never meet the lecture's own ids.
   o = { url, onLabel(label, works), onSend({ ok, kind, data }), onChange(form) } ===== */
const L16_TAGS = new Set('label input select option textarea button br p strong em b span div'.split(' '));
const L16_ATTRS = ['type', 'name', 'value', 'placeholder', 'required', 'checked', 'selected', 'min', 'max', 'rows'];
function l16Copy(n) {
  if (n.nodeType === 3) return [document.createTextNode(n.data)];
  if (n.nodeType !== 1) return [];
  const tag = n.localName, kids = () => [...n.childNodes].flatMap(l16Copy);
  if (/^(script|style|head|title|template|iframe|object|embed)$/.test(tag)) return [];
  if (!L16_TAGS.has(tag)) return kids();
  const e = document.createElement(tag);
  L16_ATTRS.forEach(a => { if (n.hasAttribute(a)) e.setAttribute(a, n.getAttribute(a)); });
  if (n.hasAttribute('id')) e.id = 'l16f-' + n.getAttribute('id');
  if (tag === 'label' && n.hasAttribute('for')) e.htmlFor = 'l16f-' + n.getAttribute('for');
  e.append(...kids());
  return [e];
}
function l16Live(o) {
  const form = h('form', { class: 'l16-form', novalidate: true, autocomplete: 'off' });
  const out = h('div', { class: 'l16-sent', hidden: true }), screen = h('div', { class: 'l16-scr' }, form, out);
  const el = h('div', { class: 'l16-ph' }, h('div', { class: 'l16-url' }, o.url || 'index.html'), screen);
  let tip = null;
  const clearTip = () => { if (tip) { tip.remove(); tip = null; } };
  const MSG = {
    missing: L('⚠️ هذا الحقل إلزامي: املأه.', '⚠️ Please fill out this field.'),
    mail: L('⚠️ اكتب بريداً صحيحاً، مثل name@example.com', '⚠️ Please enter a valid email address, like name@example.com'),
    other: L('⚠️ هذه القيمة غير صحيحة.', '⚠️ Please enter a valid value.'),
  };
  form.addEventListener('click', e => {
    if (e.target.closest('input,select,textarea,button')) return;
    const lab = e.target.closest('label');
    if (!lab || !form.contains(lab)) return;
    const ok = !!lab.control;
    lab.classList.remove('l16-lok', 'l16-lno'); lab.classList.add(ok ? 'l16-lok' : 'l16-lno');
    Snd.play(ok ? 'pick' : 'bad');
    if (o.onLabel) o.onLabel(lab, ok);
  });
  form.addEventListener('input', clearTip);
  form.addEventListener('change', () => { if (o.onChange) o.onChange(form); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    clearTip(); out.hidden = true;
    const bad = [...form.elements].find(x => x.willValidate && !x.validity.valid);
    if (bad) {
      const v = bad.validity, kind = v.valueMissing ? 'missing' : v.typeMismatch ? 'mail' : 'other';
      tip = h('div', { class: 'l16-tip' }, h('b', {}, L('المتصفح يقول: ', 'The browser says: ')), MSG[kind]);
      bad.after(tip); Snd.play('bad');
      try { bad.focus({ preventScroll: true }); } catch (err) {}
      l16Show(tip);
      if (o.onSend) o.onSend({ ok: false, kind, data: [] });
      return;
    }
    const data = [...new FormData(form)].map(([k, v]) => [k, String(v)]);
    out.replaceChildren(h('b', {}, L('📨 أُرسل النموذج. هذا ما يحمله إلى الموقع:', '📨 The form was sent. This is what it carries to the website:')),
      h('div', { class: 'l16-data' }, data.length ? data.map(([k, v]) => h('div', {}, h('span', { class: 'l16-k' }, k), ' = ', v ? h('span', { class: 'l16-v' }, v) : h('i', {}, L('(فارغ)', '(empty)')))) : h('i', {}, L('لا شيء', 'nothing'))),
      h('small', {}, rich(L('كل قيمة تُرسل باسم حقلها `name`. (تمرين: لا شيء يخرج من جوالك فعلاً.)', 'Each value travels under its field’s `name`. (Practice: nothing really leaves your phone.)'))));
    out.hidden = false; Snd.play('whoosh'); l16Show(out);
    if (o.onSend) o.onSend({ ok: true, kind: '', data });
  });
  function show(doc) {
    clearTip(); out.hidden = true;
    form.replaceChildren(...[...doc.body.childNodes].flatMap(l16Copy));
    screen.dir = doc.documentElement.getAttribute('dir') === 'rtl' ? 'rtl' : 'ltr';
  }
  return { el, form, show, labels: () => [...form.querySelectorAll('label')] };
}
const l16Parse = code => new DOMParser().parseFromString(code, 'text/html');

/* a word as he may type it: no short vowels, no tatweel, single spaces, lower case */
const l16Word = s => String(s).replace(/[ً-ْـ]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

/* the neighbourhood league of the hook and the tables: made-up teams. [rank, team ar, team en, won, points] */
const L16_LEAGUE = [[1, 'الصقور', 'Falcons', 5, 15], [2, 'النخيل', 'Palms', 4, 12], [3, 'الرمال', 'Sands', 3, 9], [4, 'النجوم', 'Stars', 2, 6], [5, 'الوادي', 'Valley', 1, 3]];
const l16Head = () => [L('المركز', 'Rank'), L('الفريق', 'Team'), L('فاز', 'Won'), L('النقاط', 'Points')];
const l16League = () => L('دوري أحياء بريدة', 'Buraydah neighbourhood league');

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['اليوم شيئان يراهما في كل موقع: الجدول يعرض البيانات، والنموذج يجمعها. كل حساب صنعه في حياته مرّ من نموذج.', 'Today: two things he sees on every site. A table shows data; a form collects it. Every account he ever made went through a form.'],
    ['لا كمبيوتر بعد: كل الكتابة في محرّر التدريب. المفاتيح الكبيرة فوق الصندوق تكتب الأوسمة الطويلة بضغطة، حتى تبقى الكتابة قصيرة على الجوال.', 'Still no computer: all the typing happens in the practice editor. The big keys above the box type the long tags in one tap, so the typing stays short on a phone.'],
    ['في محطات النموذج يظهر جوال صغير تحت المحرّر: نموذج حيّ. يضغط فيه التسميات وزر الإرسال كما يفعل الزائر.', 'At the form stations a small phone appears under the editor: a live form. He taps its labels and its send button like a visitor would.'],
    ['قاعدة البيت ما زالت: توقّع ثم شغّل.', 'The house rule still holds: predict, then run.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('جداول ونماذج', 'Tables & forms'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة السادسة عشرة · دبلوم برمجة الويب', 'Lecture sixteen · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً يا مازن. اليوم تبني', 'Hello, Mazen. Today you build')),
      slot,
      h('p', { class: 'w-line' }, L('الجدول يعرض البيانات، والنموذج يجمعها. واليوم تصنع الاثنين بيدك.', 'A table shows data, and a form collects it. Today you make both yourself.')),
      h('div', { class: 'w-promise' }, [L('⚽ جدول الدوري', '⚽ A league table'), L('🗓️ جدولك الأسبوعي', '🗓️ Your weekly timetable'), L('☕ نموذج طلب قهوة', '☕ A coffee order form')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ابدأ البناء ✦', 'Start building ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: lesson 15 (lists, links, pictures) ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'Warm-up'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الدرس 15: القائمة المرتّبة، الرابط، والنص البديل للصورة. دعه يجيب وحده.', 'Three questions from lesson 15: the ordered list, the link, and the picture’s alternative text. Let him answer alone.'],
    ['إن أخطأ فلا تشرح من جديد. التلميح الأحمر يكفي.', 'If he slips, do not re-teach. The red hint is enough.'],
    ['الجسر إلى اليوم: القوائم والروابط ترتّب الصفحة. اليوم: الجدول يعرض البيانات، والنموذج يجمعها.', 'The bridge to today: lists and links organise a page. Today: a table shows data and a form collects it.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الجداول: ماذا بقي معك؟', 'Before the tables: what stayed with you?'), L('ثلاثة أسئلة سريعة من الدرس الماضي.', 'Three quick questions from last lesson.'));
    const code = s => h('span', {}, rich('`' + s + '`'));
    const QS = [
      { q: L('قائمة أفضل 5 لاعبين، مرقّمة 1 ثم 2 ثم 3… أيّ قائمة (list) نستعمل؟', 'A top-5 list of players, numbered 1, 2, 3… Which list do we use?'),
        opts: [[h('span', {}, rich(L('`<ol>` قائمة مرتّبة (ordered)', '`<ol>`, an ordered list'))), true], [h('span', {}, rich(L('`<ul>` قائمة غير مرتّبة (unordered)', '`<ul>`, an unordered list'))), false], [h('span', {}, rich(L('`<img>` صورة', '`<img>`, an image'))), false]],
        ok: l16I(L('صحيح: `<ol>` قائمة مرتّبة بالأرقام، وكل عنصر فيها داخل `<li>`.', 'Correct: `<ol>` is a numbered, ordered list, and every item in it sits inside `<li>`.')),
        no: L('الأرقام 1 و 2 و 3 تعني ترتيباً. أيّ قائمة مرتّبة؟', 'The numbers 1, 2, 3 mean an order. Which list is the ordered one?') },
      { q: L('أيّ سطر يصنع رابطاً (link) إلى الصفحة facts.html؟', 'Which line makes a link to the page facts.html?'),
        opts: [[code('<a href="facts.html">' + L('حقائق', 'Facts') + '</a>'), true], [code('<img src="facts.html">'), false], [code('<li>facts.html</li>'), false]],
        ok: l16I(L('نعم: الوسم `<a>`، والخاصية `href` تقول إلى أين يذهب الرابط.', 'Yes: the `<a>` tag, and its `href` attribute says where the link goes.')),
        no: L('الرابط وسمه حرف واحد، وفيه href: إلى أين يذهب.', 'A link’s tag is one letter, and it holds href: where it goes.') },
      { q: h('span', {}, L('في هذا السطر، ما عمل alt؟', 'In this line, what is alt for?'), ckCode('<img src="stadium.jpg" alt="' + L('الملعب ليلاً', 'The stadium at night') + '">')),
        opts: [[L('نص بديل يصف الصورة لمن لا يراها', 'Alternative text that describes the picture for someone who cannot see it'), true], [L('مصدر الصورة: مكان ملفها', 'The picture’s source: where its file is'), false], [L('حجم الصورة', 'The picture’s size'), false]],
        ok: L('صحيح: alt نص بديل يصف الصورة. و src هو مصدرها.', 'Correct: alt is alternative text that describes the picture. src is its source.'),
        no: L('مكان الملف تكتبه src. أما alt فكلمات تصف الصورة.', 'The file’s place goes in src. alt is words that describe the picture.') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. القوائم والروابط ترتّب الصفحة. اليوم: جداول تعرض البيانات، ونماذج تجمعها.', 'Your memory is working. Lists and links organise a page. Today: tables that show data, and forms that collect it.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: name every part of a league table and of a sign-up page ===== */
SCENES.push({ id: 'parts', star: true, name: ['سمِّ الأجزاء', 'Name the parts'], mins: 7,
  notes: [
    ['صفحتان يراهما كل يوم: جدول دوري، وصفحة إنشاء حساب في تطبيق. الدوري والتطبيق «ملعبي» خياليان.', 'Two pages he sees every day: a league table and an app’s sign-up page. The league and the app “Malaabi” are made up.'],
    ['يقرأ كل كلمة إنجليزية بصوته بعد أن يضغط: row، column، cell، input، label، button.', 'He reads each English word aloud after his tap: row, column, cell, input, label, button.'],
    ['الصف أفقي ←→، والعمود عمودي ↑↓. والخلية مربع واحد حيث يلتقي صف وعمود.', 'A row runs across ←→, a column runs down ↑↓. A cell is one box where a row and a column meet.'],
    ['الجملة التي تبقى: الجداول تعرض البيانات، والنماذج تجمعها. كل حساب صنعه مرّ من نموذج.', 'The sentence that must stay: tables show data, forms collect it. Every account he ever made went through a form.'],
  ],
  render(root, ctx) {
    head(root, this, L('الجداول تعرض، والنماذج تجمع', 'Tables show, forms collect'), L('صفحتان تراهما كل يوم. اضغط ما يُطلب منك، واقرأ الكلمة الإنجليزية بصوتك.', 'Two pages you see every day. Tap what you are asked for, and read the English word aloud.'));
    const ask = h('p', { class: 'q-text l16-ask' }), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    /* page 1: the league table */
    const cells = [];
    const lg = h('table', { class: 'l16-lg' },
      h('tr', {}, l16Head().map((t, c) => { const x = h('th', { 'data-r': 0, 'data-c': c }, t); cells.push(x); return x; })),
      L16_LEAGUE.map((r, i) => h('tr', {}, [r[0], L(r[1], r[2]), r[3], r[4]].map((v, c) => { const x = h('td', { 'data-r': i + 1, 'data-c': c }, v); cells.push(x); return x; }))));
    const page1 = h('div', { class: 'l16-ph' }, h('div', { class: 'l16-url' }, 'league.example'), h('div', { class: 'l16-scr' }, h('div', { class: 'l16-apptop' }, '⚽ ' + l16League()), lg));
    /* page 2: a sign-up page; every part is a big tap target, nothing here is a real input */
    const part = (k, cls, ...kids) => h('button', { class: 'l16-sp ' + cls, type: 'button', 'data-k': k }, ...kids);
    const su = h('div', { class: 'l16-su' },
      h('div', { class: 'l16-apptop' }, L('🏟️ ملعبي · أنشئ حسابك', '🏟️ Malaabi · Create your account')),
      part('lab', 'l16-sl', L('الاسم', 'Name')), part('in', 'l16-si', h('i', {}, L('مازن', 'Mazen'))),
      part('lab', 'l16-sl', L('البريد الإلكتروني', 'Email')), part('mail', 'l16-si', h('i', {}, ' ')),
      part('pass', 'l16-sl', L('كلمة المرور', 'Password')), part('in', 'l16-si', h('i', {}, '••••••')),
      part('btn', 'l16-sb', L('أنشئ الحساب', 'Create the account')));
    const page2 = h('div', { class: 'l16-ph', hidden: true }, h('div', { class: 'l16-url' }, 'malaabi.example/signup'), h('div', { class: 'l16-scr' }, su));
    const at = (r, c) => cells.filter(x => (r == null || +x.dataset.r === r) && (c == null || +x.dataset.c === c));
    const light = list => { cells.forEach(x => x.classList.remove('l16-hl')); list.forEach(x => x.classList.add('l16-hl')); };
    const STEPS = [
      { ask: ['اضغط صفّ فريق «النخيل». الصف (row) خط أفقي ←→ من الخلايا.', 'Tap the row of the team “Palms”. A row is a line of cells going across ←→.'],
        ok: x => +x.dataset.r === 2, win: () => light(at(2)), yes: ['صحيح! هذا صف (row): أفقي، من اليمين إلى اليسار.', 'Correct! That is a row: it goes across.'],
        no: x => [`هذا صف ${+x.dataset.r ? 'فريق آخر' : 'العناوين'}. ابحث عن «النخيل»، فهو في المركز 2.`, `That is the row of ${+x.dataset.r ? 'another team' : 'the headings'}. Find “Palms”: it is in 2nd place.`] },
      { ask: ['اضغط عمود «النقاط». العمود (column) خط عمودي ↑↓ من أعلى إلى أسفل.', 'Tap the column “Points”. A column is a line of cells going down ↑↓.'],
        ok: x => +x.dataset.c === 3, win: () => light(at(null, 3)), yes: ['نعم! هذا عمود (column): من أعلى إلى أسفل.', 'Yes! That is a column: from top to bottom.'],
        no: () => ['هذه خلية في عمود آخر. «النقاط» آخر عمود، في أوله كلمة «النقاط».', 'That cell is in another column. “Points” is the last column, with the word “Points” at its top.'] },
      { ask: ['اضغط الخلية (cell) التي فيها نقاط «النخيل»: مربع واحد فقط.', 'Tap the cell that holds the Palms’ points: one single box.'],
        ok: x => +x.dataset.r === 2 && +x.dataset.c === 3, win: () => light(at(2, 3)), yes: ['ممتاز! الخلية (cell) مربع واحد، حيث يلتقي صف «النخيل» بعمود «النقاط»: 12.', 'Great! A cell is one box, where the Palms’ row meets the Points column: 12.'],
        no: () => ['الخلية حيث يلتقي صف «النخيل» بعمود «النقاط».', 'The cell where the Palms’ row meets the Points column.'] },
      { ask: ['صفحة إنشاء حساب: اضغط حقل الإدخال (input) الذي تكتب فيه بريدك.', 'A sign-up page: tap the input, the box where you type your email.'],
        ok: k => k === 'mail', yes: ['صحيح! حقل الإدخال (input) مربع يكتب فيه الزائر.', 'Correct! An input is a box the visitor types in.'],
        no: k => (k === 'lab' || k === 'pass' ? ['هذه كلمات فوق المربع. حقل الإدخال هو المربع نفسه.', 'Those are words above a box. The input is the box itself.'] : ['هذا مربع آخر. ابحث عن المربع تحت «البريد الإلكتروني».', 'That is another box. Find the box under “Email”.']) },
      { ask: ['اضغط تسمية الحقل (label) «كلمة المرور»: الكلمات التي تقول ماذا تكتب.', 'Tap the label “Password”: the words that say what to type.'],
        ok: k => k === 'pass', yes: ['نعم! التسمية (label) تقول للزائر ماذا يكتب في المربع تحتها.', 'Yes! The label tells the visitor what to type in the box under it.'],
        no: k => (k === 'in' || k === 'mail' ? ['هذا مربع. التسمية هي الكلمات فوقه.', 'That is a box. The label is the words above it.'] : ['ابحث عن الكلمات «كلمة المرور».', 'Find the words “Password”.']) },
      { ask: ['اضغط الزر (button) الذي يرسل النموذج (form).', 'Tap the button that sends the form.'],
        ok: k => k === 'btn', yes: ['صحيح! الزر (button) يرسل النموذج كله.', 'Correct! The button sends the whole form.'],
        no: () => ['الزر في آخر النموذج، وعليه كلمة تقول ماذا يفعل.', 'The button is at the end of the form, with a word on it that says what it does.'] },
    ];
    let k = 0;
    const paintAsk = () => { ask.textContent = L(...STEPS[k].ask); };
    const hit = (key, el) => {
      if (k >= STEPS.length) return;
      const s = STEPS[k];
      if (!s.ok(key)) { replay(el, 'shake'); Snd.play('bad'); say(msg, L(...s.no(key)), 'no'); return; }
      Snd.play('good'); FX.burst(...center(el), 12);
      if (s.win) s.win(); else el.classList.add('l16-hl');
      say(msg, L(...s.yes), 'ok'); k++;
      if (k === 3) { page2.hidden = false; l16Later(ctx, () => l16Show(page2), 300); }
      if (k < STEPS.length) { paintAsk(); return; }
      ask.textContent = L('جدول وصفوف وأعمدة وخلايا. ونموذج وحقول وتسميات وزر.', 'A table, rows, columns and cells. A form, inputs, labels and a button.');
      fin.hidden = false; l16Show(fin);
    };
    lg.addEventListener('click', e => { const x = e.target.closest('td,th'); if (x) hit(x, x); });
    su.addEventListener('click', e => { const b = e.target.closest('.l16-sp'); if (b && k >= 3) hit(b.dataset.k, b); });
    fin.append(h('p', { class: 'q-text' }, L('الجدول (table) يعرض البيانات. والنموذج (form)…؟', 'A table shows data. And a form…?')),
      options(shuffle([[L('يجمع البيانات من الزائر', 'collects data from the visitor'), true], [L('يرسم الصور', 'draws pictures'), false], [L('يشغّل الفيديو', 'plays videos'), false]]), (ok, el) => {
        if (!ok) { say(msg, L('ماذا فعلت أنت في صفحة إنشاء الحساب؟ كتبت بياناتك… لمن؟', 'What did you do on the sign-up page? You typed your details… for whom?'), 'no'); return; }
        say(msg, L('الجداول تعرض البيانات، والنماذج تجمعها. كل حساب صنعته في حياتك مرّ من نموذج مثل هذا.', 'Tables show data, forms collect it. Every account you ever made went through a form like this one.'), 'gold');
        ctx.done(el);
      }));
    paintAsk();
    root.append(ask, msg, page1, page2, fin);
  } });

/* ===== 3 · x-ray of a table: table, caption, tr, th, td ===== */
SCENES.push({ id: 'xray', star: true, name: ['أوسمة الجدول', 'Table tags'], mins: 6,
  notes: [
    ['خمسة أوسمة تكفي لجدول مثل هذا. يضغط كل وسم ويرى ما يضيء في الجدول وفي الكود.', 'Five tags are enough for a table like this one. He taps each tag and sees what lights up in the table and in the code.'],
    [l16I('`tr` اختصار table row (صف)، و `th` اختصار table header (خلية عنوان)، و `td` اختصار table data (خلية بيانات). الأسماء تساعده على الحفظ.'), 'tr is short for table row, th for table header, td for table data. The full names help him remember.'],
    ['الفكرة الكبيرة: نبني الجدول صفاً صفاً. العمود يظهر وحده: الخلايا التي في المكان نفسه من كل صف.', 'The big idea: we build a table row by row. A column appears by itself: the cells in the same place in every row.'],
  ],
  render(root, ctx) {
    head(root, this, L('خمسة أوسمة تكفي لجدول', 'Five tags are enough for a table'), L('اضغط كل وسم لترى ما يصنعه في الجدول وفي الكود.', 'Tap each tag to see what it makes, in the table and in the code.'));
    const rows = L16_LEAGUE.slice(0, 3).map(r => [String(r[0]), L(r[1], r[2]), String(r[4])]);
    const top = [L('المركز', 'Rank'), L('الفريق', 'Team'), L('النقاط', 'Points')];
    const LINES = ['<table>', '<caption>' + l16League() + '</caption>', '<tr>' + top.map(t => '<th>' + t + '</th>').join('') + '</tr>']
      .concat(rows.map(r => '<tr>' + r.map(v => '<td>' + v + '</td>').join('') + '</tr>'), ['</table>']);
    const code = h('pre', { class: 'ck-show l16-xcode' }, LINES.map(ln => h('span', { class: 'l16-xl', html: ckColor(ln) })));
    const table = h('table', { class: 'l16-xt' }, h('caption', {}, l16League()), h('tr', {}, top.map(t => h('th', {}, t))), rows.map(r => h('tr', {}, r.map(v => h('td', {}, v)))));
    const TAGS = [
      ['table', [0, 6], ['جدول (table): يحيط بالجدول كله، من أوله إلى آخره.', 'table: wraps the whole table, from start to end.']],
      ['caption', [1], ['عنوان الجدول (caption): يظهر فوقه.', 'caption: the table’s title, shown above it.']],
      ['tr', [2, 3, 4, 5], ['صف (table row): سطر أفقي من الخلايا. كل صف يبدأ بـ `<tr>` وينتهي بـ `</tr>`.', 'table row: a line of cells going across. Every row starts with `<tr>` and ends with `</tr>`.']],
      ['th', [2], ['خلية عنوان (table header): المتصفح يجعل كلامها عريضاً وفي الوسط.', 'table header: a heading cell. The browser makes its words bold and centred.']],
      ['td', [3, 4, 5], ['خلية بيانات (table data): خلية عادية فيها البيانات.', 'table data: a normal cell that holds the data.']],
    ];
    const seen = new Set(), mean = h('p', { class: 'l16-mean' }, L('اضغط وسماً ↑', 'Tap a tag ↑')), msg = h('p', { class: 'say' }), card = l16Card();
    const QS = [
      { q: h('span', {}, rich(L('ما الفرق بين `<th>` و `<td>`؟', 'What is the difference between `<th>` and `<td>`?'))),
        opts: [[h('span', {}, rich(L('`<th>` خلية عنوان، كلامها عريض، في أعلى العمود، و `<td>` خلية بيانات عادية', '`<th>` is a heading cell, its words bold, at the top of a column; `<td>` is a normal data cell'))), true],
          [h('span', {}, rich(L('`<th>` صف كامل، و `<td>` عمود كامل', '`<th>` is a whole row; `<td>` is a whole column'))), false], [L('لا فرق بينهما', 'There is no difference'), false]],
        ok: l16I(L('صحيح: `<th>` عنوان (header)، و `<td>` بيانات (data).', 'Correct: `<th>` is a header, `<td>` is data.')), no: L('اضغط th ثم td مرة أخرى، وانظر أين تضيء كل واحدة.', 'Tap th, then td again, and see where each one lights up.') },
      { q: h('span', {}, rich(L('كم وسم `<tr>` في هذا الجدول؟', 'How many `<tr>` tags are in this table?'))), opts: [['4', true], ['3', false], ['12', false]],
        ok: L('نعم، 4 صفوف: صف العناوين، وثلاثة صفوف للفرق.', 'Yes, 4 rows: the heading row and three team rows.'), no: L('عُدّ الصفوف كلها في الجدول، ومعها صف العناوين في أعلاه.', 'Count every row in the table, the heading row at the top included.') },
      { q: L('كيف نصنع عموداً (column) في الجدول؟', 'How do we make a column in a table?'),
        opts: [[L('صفاً صفاً: الخلايا التي في المكان نفسه من كل صف تصنع العمود', 'Row by row: the cells in the same place in every row make the column'), true], [h('span', {}, rich(L('بوسم `<column>`', 'With a `<column>` tag'))), false], [h('span', {}, rich(L('بوسم `<caption>`', 'With a `<caption>` tag'))), false]],
        ok: L('صحيح. نكتب الجدول صفاً صفاً، والأعمدة تظهر وحدها.', 'Right. We write the table row by row, and the columns appear by themselves.'), no: L('انظر إلى الكود: هل ترى وسماً للعمود؟ ما الذي يتكرّر في كل صف؟', 'Look at the code: do you see a tag for a column? What repeats in every row?') },
    ];
    const chips = h('div', { class: 'l16-chips' }, TAGS.map(([t, lines, m]) => h('button', { class: 'l16-chip', type: 'button', onclick: e => {
      [...chips.children].forEach(c => c.classList.remove('l16-cur'));
      e.currentTarget.classList.add('l16-on', 'l16-cur');
      [...code.children].forEach((ln, i) => ln.classList.toggle('l16-xon', lines.includes(i)));
      table.querySelectorAll('.l16-xon').forEach(x => x.classList.remove('l16-xon'));
      (t === 'table' ? [table] : table.querySelectorAll(t)).forEach(x => x.classList.add('l16-xon'));
      mean.replaceChildren(...rich(L(...m))); replay(mean, 'reveal');
      Snd.play('pick'); seen.add(t);
      if (seen.size < TAGS.length || !card.hidden) return;
      card.hidden = false;
      say(msg, L('خمسة أوسمة، وأغلب الجداول لا تحتاج غيرها. والآن ثلاثة أسئلة.', 'Five tags, and most tables need nothing else. Now three questions.'), 'gold');
      runQuiz(ctx, card, msg, QS, (n, el) => {
        ckSay(msg, L('الجدول يُكتب صفاً صفاً: `<tr>` ثم خلاياه. والآن تكتب أنت صف العناوين.', 'A table is written row by row: `<tr>`, then its cells. Now you write the heading row yourself.'), 'gold');
        ctx.done(el);
      });
      l16Later(ctx, () => l16Show(card), 300);
    } }, '<' + t + '>')));
    root.append(chips, mean, h('div', { class: 'l16-xwrap' }, table, code), card, msg);
  } });

/* ===== 4 · practice 1: the ranking table, he types the header row ===== */
SCENES.push({ id: 'ranking', star: true, name: ['جدول الترتيب', 'Rankings'], mins: 8,
  notes: [
    [l16I('الجدول جاهز إلا صف العناوين: 5 صفوف للفرق و 4 أعمدة. يكتب هو صف العناوين في السطر الفارغ تحت `<caption>`: المؤشر ينتظره هناك.'), 'The table is ready except the heading row: 5 team rows and 4 columns. He types the heading row on the empty line under <caption>: the caret is already waiting there.'],
    [l16I('المفاتيح الكبيرة: `<tr>` ثم `<th>` ثم الكلمة ثم `</th>`… أربع مرات، ثم `</tr>`. الكلمات العربية يكتبها من لوحة الجوال.'), 'The big keys: <tr>, then <th>, the word, </th>… four times, then </tr>. He types the Arabic words on the phone keyboard.'],
    [l16I('اسأله قبل «شغّل»: كيف ستبدو خلايا العنوان؟ المتصفح يجعل كلام `<th>` عريضاً وفي الوسط وحده.'), 'Ask before “Run”: how will the heading cells look? The browser makes the words of <th> bold and centred by itself.'],
    ['نصف نجمة المنصة: جدول بصف عناوين. في البيت يصنع جدولاً مثله عن موضوعه.', 'Half of the platform star: a table with a heading row. At home he makes one like it about his own topic.'],
  ],
  render(root, ctx) {
    head(root, this, L('جدول الترتيب: صف العناوين', 'The ranking table: the heading row'),
      [L('صف العناوين ', 'The heading row '), h('b', { class: 'ltr gold' }, L('header row', 'صف العناوين')), h('span', {}, rich(L(' خلاياه `<th>`: تقول ماذا في كل عمود. اكتبه في السطر الفارغ تحت `<caption>`: المركز، الفريق، فاز، النقاط.', ' has `<th>` cells: they say what is in each column. Type it on the empty line under `<caption>`: Rank, Team, Won, Points.')))]);
    const start = l16Page(l16League(), ['<table>', '<caption>' + l16League() + '</caption>', '']
      .concat(L16_LEAGUE.map(r => '<tr><td>' + r[0] + '</td><td>' + L(r[1], r[2]) + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td></tr>'), ['</table>']), true);
    /* the first row INSIDE the table (a row typed after </table> is not part of it) */
    const table = d => d.querySelector('table'), want = l16Head();
    const first = d => (table(d) ? table(d).rows[0] : null);
    const ths = d => (first(d) ? [...first(d).cells].filter(x => x.localName === 'th') : []);
    const cells = d => (first(d) ? [...first(d).cells] : []);
    const ed = codeEditor({ start, file: 'ranking.html', keys: ['<tr>', '</tr>', '<th>', '</th>'], caret: l16Gap(start),
      goals: [
        l16Body(),
        { t: L('صف عناوين: `<tr>` ثم `<th>`', 'A heading row: `<tr>`, then `<th>`'), ok: (d, c) => /<tr\s*>\s*<th[\s>]/i.test(c),
          hint: L('السطر الفارغ تحت `<caption>` ينتظرك: اضغط `<tr>`، ثم خلية عنوان: `<th>` ثم الكلمة ثم `</th>`. أربع خلايا، ثم `</tr>`.', 'The empty line under `<caption>` is waiting: tap `<tr>`, then a heading cell: `<th>`, the word, then `</th>`. Four cells, then `</tr>`.') },
        { t: L('صف العناوين في الأعلى', 'The heading row at the top'), ok: d => !!table(d) && (table(d).firstElementChild || {}).localName === 'caption' && ths(d).length > 0,
          hint: d => (!table(d) || (table(d).firstElementChild || {}).localName !== 'caption'
            ? L('`<caption>` يبقى أول شيء داخل `<table>`. اكتب صف العناوين تحته، لا فوقه.', '`<caption>` stays the first thing inside `<table>`. Type the heading row under it, not above it.')
            : L('صف العناوين أول صف في الجدول: اكتبه تحت `<caption>` مباشرة، قبل صف «الصقور».', 'The heading row is the table’s first row: type it right under `<caption>`, before the Falcons’ row.')) },
        { t: L('أربع خلايا `<th>`: المركز، الفريق، فاز، النقاط', 'Four `<th>` cells: Rank, Team, Won, Points'),
          ok: d => cells(d).length === 4 && ths(d).length === 4 && ths(d).every((x, k) => l16Word(x.textContent) === l16Word(want[k])),
          hint: d => {
            const c = cells(d), t = ths(d), e = t.findIndex(x => !x.textContent.trim()), j = t.findIndex((x, k) => l16Word(x.textContent) !== l16Word(want[k]));
            if (c.length > 4 && t.length) return L('صف العناوين صف جديد وحده: `<tr>` ثم أربع خلايا `<th>` ثم `</tr>`، في السطر الفارغ تحت `<caption>`.', 'The heading row is a new row of its own: `<tr>`, four `<th>` cells, then `</tr>`, on the empty line under `<caption>`.');
            if (t.length < c.length) return L('صف العناوين خلاياه كلها `<th>`، لا `<td>`.', 'Every cell of the heading row is a `<th>`, not a `<td>`.');
            if (c.length !== 4) return L(`للجدول 4 أعمدة، فصف العناوين يحتاج 4 خلايا \`<th>\`. عندك الآن ${c.length}.`, `The table has 4 columns, so the heading row needs 4 \`<th>\` cells. You have ${c.length} now.`);
            if (e >= 0) return L('خلية عنوان فارغة: اكتب الكلمة بين `<th>` و `</th>`.', 'An empty heading cell: type the word between `<th>` and `</th>`.');
            return L(`خلية العنوان رقم ${j + 1} فيها «${t[j].textContent.trim()}»، والمطلوب «${want[j]}». الترتيب: المركز، الفريق، فاز، النقاط.`, `Heading cell number ${j + 1} holds “${t[j].textContent.trim()}”, but it should be “${want[j]}”. The order: Rank, Team, Won, Points.`);
          } },
        l16Closed(),
      ],
      onPass: e => {
        ckSay(e.msg, L('انظر إلى الجوال: المتصفح جعل كلام خلايا `<th>` عريضاً وفي الوسط وحده. جدول بصف عناوين: هذا نصف نجمة اليوم!', 'Look at the phone: the browser made the words of the `<th>` cells bold and centred by itself. A table with a heading row: that is half of today’s star!'), 'gold');
        ctx.done(e.el);
      } });
    root.append(l16CssNote(), ed.el);
  } });
