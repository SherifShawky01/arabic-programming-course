/* ===== lesson 8 helpers: every top-level name starts with l8 or L8, so nothing clashes with the shared files ===== */
/* reads typed digits, Western, Arabic-Indic or Persian */
const l8Digits = s => String(s).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
function l8Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
const l8Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
/* a formula or a cell name inside a sentence: always left-to-right */
const l8Code = t => h('code', { class: 'kb' }, t);
/* one follow-up question in a box; done(el) runs after the right answer */
function l8Ask(box, msg, q, opts, no, ok, done) {
  box.hidden = false;
  box.replaceChildren(h('p', { class: 'q-text' }, q), options(shuffle(opts), (right, el) => {
    if (!right) { say(msg, no, 'no'); l8Show(msg); return; }
    say(msg, ok, 'gold'); done(el); l8Show(msg);
  }));
  l8Show(box);
}

/* ----- the small spreadsheet ----- */
const L8_COLS = 'ABCDEFG';
/* the value a cell shows: a number, a text, or the result of its formula ('#' = the formula cannot be worked out) */
function l8Val(cells, ref, stack) {
  const raw = cells[ref];
  if (raw == null || raw === '') return '';
  if (typeof raw === 'number' || raw[0] !== '=') return raw;
  stack = stack || [];
  if (stack.includes(ref)) return '#';
  const v = r => l8Val(cells, r, stack.concat(ref));
  let m;
  if ((m = raw.match(/^=(SUM|AVERAGE|MAX|MIN)\(([A-G])([1-9]):([A-G])([1-9])\)$/))) {
    const c0 = L8_COLS.indexOf(m[2]), c1 = L8_COLS.indexOf(m[4]), xs = [];
    for (let c = Math.min(c0, c1); c <= Math.max(c0, c1); c++) for (let r = Math.min(+m[3], +m[5]); r <= Math.max(+m[3], +m[5]); r++) {
      const x = v(L8_COLS[c] + r);
      if (x === '#') return '#';
      if (typeof x === 'number') xs.push(x);
    }
    if (!xs.length) return m[1] === 'AVERAGE' ? '#' : 0;
    const sum = xs.reduce((a, b) => a + b, 0);
    return Math.round((m[1] === 'SUM' ? sum : m[1] === 'AVERAGE' ? sum / xs.length : m[1] === 'MAX' ? Math.max(...xs) : Math.min(...xs)) * 10) / 10;
  }
  if ((m = raw.match(/^=IF\(([A-G][1-9])(>=|>|<)(\d+),"([^"]*)","([^"]*)"\)$/))) {
    const x = v(m[1]);
    if (typeof x !== 'number') return '#';
    return (m[2] === '>=' ? x >= +m[3] : m[2] === '>' ? x > +m[3] : x < +m[3]) ? m[4] : m[5];
  }
  if (/^=[A-G][1-9](\+[A-G][1-9])*$/.test(raw)) {
    let sum = 0;
    for (const r of raw.slice(1).split('+')) { const x = v(r); if (x === '#') return '#'; if (typeof x === 'number') sum += x; }
    return sum;
  }
  return '#';
}
/* the same formula k rows lower: =SUM(B2:D2) becomes =SUM(B3:D3) */
const l8Shift = (raw, k) => raw.replace(/([A-G])([1-9])/g, (m, c, n) => c + (+n + k));
const l8Plus = raw => raw.slice(1).split('+').sort().join() === 'B2,C2,D2';
const l8Fn = (fn, a, b) => raw => raw === `=${fn}(${a}:${b})` || raw === `=${fn}(${b}:${a})`;
/* the marks sheet: five students, three subjects. Row 2 uses the same numbers as the homework questions. */
const L8_MARKS = [['فهد', 'Fahad', 80, 70, 90], ['سارة', 'Sara', 95, 85, 90], ['خالد', 'Khalid', 60, 75, 45], ['نورة', 'Noura', 70, 80, 75], ['ماجد', 'Majed', 20, 15, 19]];
/* fill = { E: '=SUM(B2:D2)' }: the formula of row 2 in that column, copied down to row 6 */
function l8Data(fill) {
  const c = { A1: L('الاسم', 'Name'), B1: L('رياضيات', 'Maths'), C1: L('إنجليزي', 'English'), D1: L('علوم', 'Science'), E1: L('المجموع', 'Total'), F1: L('المتوسط', 'Average'), G1: L('النتيجة', 'Result') };
  L8_MARKS.forEach((m, i) => { const r = i + 2; c['A' + r] = L(m[0], m[1]); c['B' + r] = m[2]; c['C' + r] = m[3]; c['D' + r] = m[4]; });
  for (const col in fill || {}) for (let r = 2; r <= 6; r++) c[col + r] = l8Shift(fill[col], r - 2);
  return c;
}
/* o = { cells, cols: 'ABCDE', rows: 6, keys: ['=', '+'], msg (a .say element for hints), marks: ref => bool (number cells he may change),
   formulas: ref => bool (cells he may write a formula in), max, pick(ref), change({ sel, buf }), commit(ref, raw) } */
function l8Sheet(o) {
  const cells = o.cells, cols = o.cols.split(''), rows = o.rows || 6, btn = {}, colH = {}, rowH = {}, prev = {};
  let sel = null, buf = null, hot = o.hot || null;
  const hint = (ar, en) => { Snd.play('bad'); if (o.msg) say(o.msg, L(ar, en), 'no'); };
  const grid = h('div', { class: 'l8-grid', style: `grid-template-columns:26px minmax(60px,1.3fr) repeat(${cols.length - 1},minmax(48px,1fr))` });
  const scroll = h('div', { class: 'l8-scroll' }, grid);
  const name = h('b', { class: 'l8-ref' }), fx = h('span', { class: 'l8-raw' }), pad = h('div', { class: 'l8-pad' });
  const el = h('div', { class: 'l8-sheet' }, h('div', { class: 'l8-fx' }, name, h('i', {}, 'fx'), fx), scroll, pad);
  const changed = () => { if (o.change) o.change({ sel, buf: buf ? buf.join('') : null }); };
  const paint = () => {
    for (const ref in btn) {
      const b = btn[ref], v = l8Val(cells, ref), t = v === '#' ? '⚠' : String(v);
      b.className = 'l8-c' + (ref.slice(1) === '1' ? ' l8-top' : '') + (typeof cells[ref] === 'string' && cells[ref][0] === '=' ? ' l8-f' : '') + (ref === sel ? ' sel' : ref === hot ? ' hot' : '');
      if (b.textContent !== t) { b.textContent = t; if (ref in prev) replay(b, 'l8-flash'); }
      prev[ref] = t;
    }
    cols.forEach(c => colH[c].classList.toggle('on', !!sel && sel[0] === c));
    for (let r = 1; r <= rows; r++) rowH[r].classList.toggle('on', !!sel && +sel.slice(1) === r);
    name.textContent = sel || '';
    fx.textContent = buf ? buf.join('') : sel && cells[sel] != null ? String(cells[sel]) : '';
    fx.classList.toggle('edit', !!buf);
  };
  const commit = () => {
    if (!buf) { hint('ابدأ بعلامة = ثم ابنِ المعادلة.', 'Start with the = sign, then build the formula.'); return; }
    const raw = buf.join(''), ref = sel, old = cells[ref];
    cells[ref] = raw;
    if (l8Val(cells, ref) === '#') {
      if (old == null) delete cells[ref]; else cells[ref] = old;
      replay(fx, 'shake'); hint('المعادلة ناقصة أو غير مرتبة. امسح بالزر ⌫ وأكملها.', 'The formula is incomplete or out of order. Erase with ⌫ and finish it.');
      return;
    }
    buf = null; Snd.play('pick'); paint(); changed();
    if (o.commit) o.commit(ref, raw);
  };
  const key = k => {
    if (k === '✓') { commit(); return; }
    if (k === '⌫') { if (buf) { buf.pop(); if (!buf.length) buf = null; } Snd.play('click'); paint(); changed(); return; }
    if (!buf) {
      if (k !== '=') { hint('كل معادلة تبدأ بعلامة = . اضغطها أولاً.', 'Every formula starts with the = sign. Tap it first.'); return; }
      buf = ['='];
    } else if (k === '=') { hint('علامة = مرة واحدة فقط، في أول المعادلة.', 'The = sign comes only once, at the start of the formula.'); return; }
    else buf.push(k);
    Snd.play('click'); paint(); changed();
  };
  const drawPad = () => {
    pad.replaceChildren();
    if (!sel) { pad.append(h('p', { class: 'hint' }, L('اضغط خلية في الجدول.', 'Tap a cell in the sheet.'))); return; }
    if (o.marks && o.marks(sel)) {
      const max = o.max || 100;
      const inp = h('input', { class: 'field l8-num', type: 'text', inputmode: 'numeric', maxlength: 3, dir: 'ltr', autocomplete: 'off', placeholder: String(cells[sel]), 'aria-label': L('الرقم الجديد', 'The new number') });
      const fire = () => {
        const t = l8Digits(inp.value), v = /^\d{1,3}$/.test(t) ? +t : NaN;
        if (isNaN(v) || v > max) { replay(inp, 'shake'); hint(`اكتب رقماً من 0 إلى ${max}.`, `Type a number from 0 to ${max}.`); return; }
        if (v === cells[sel]) { replay(inp, 'shake'); hint('هذا هو الرقم نفسه. اكتب رقماً مختلفاً.', 'That is the same number. Type a different number.'); return; }
        const ref = sel; cells[ref] = v; inp.value = ''; inp.placeholder = String(v); Snd.play('pick'); paint();
        if (o.commit) o.commit(ref, v);
      };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') fire(); });
      pad.append(h('span', { class: 'l8-lbl' }, L('الرقم الجديد:', 'New number:')), inp, h('button', { class: 'l8-key go', type: 'button', 'data-k': 'ok', onclick: fire }, '✓'));
      return;
    }
    if (o.formulas && o.formulas(sel)) {
      o.keys.concat('⌫', '✓').forEach(k => pad.append(h('button', { class: 'l8-key' + (k === '✓' ? ' go' : k === '⌫' ? ' del' : ''), type: 'button', 'data-k': k, onclick: () => key(k) }, k)));
      return;
    }
    pad.append(h('p', { class: 'hint' }, o.idle ? L(...o.idle) : L('هذه الخلية للقراءة فقط.', 'This cell is read-only.')));
  };
  const tap = ref => {
    if (buf) {
      /* while a formula is being built, tapping a cell writes its name into the formula */
      if (/^[A-G]\d$/.test(buf[buf.length - 1])) buf[buf.length - 1] = ref; else buf.push(ref);
      Snd.play('click'); paint(); changed(); return;
    }
    sel = ref; Snd.play('click'); paint(); drawPad();
    if (o.pick) o.pick(ref);
    changed();
  };
  grid.append(h('span', { class: 'l8-h' }));
  cols.forEach(c => grid.append(colH[c] = h('span', { class: 'l8-h' }, c)));
  for (let r = 1; r <= rows; r++) {
    grid.append(rowH[r] = h('span', { class: 'l8-h' }, r));
    cols.forEach(c => { const ref = c + r; grid.append(btn[ref] = h('button', { type: 'button', 'aria-label': ref, onclick: () => tap(ref) })); });
  }
  paint(); drawPad();
  return { el, cells, paint, btn,
    select(ref) { buf = null; sel = ref; paint(); drawPad(); },
    hot(ref) { hot = ref; paint(); },
    /* copy the formula in `ref` down to row `last` */
    fill(ref, last) { const r0 = +ref.slice(1); for (let r = r0 + 1; r <= last; r++) cells[ref[0] + r] = l8Shift(cells[ref], r - r0); paint(); },
    /* show the last columns (on a phone the sheet scrolls sideways inside its own box) */
    end() { scroll.scrollLeft = scroll.scrollWidth; } };
}
/* a guided "build this formula" activity. o = sheet options plus { root, ctx, cell, show (the formula as text), want: raw => bool, how: [ar, en], near: [ar, en], ok: [ar, en], then(sheet, msg, after) } */
function l8Build(o) {
  const msg = h('p', { class: 'say' }), after = h('div', { class: 'film-quiz', hidden: true });
  let won = false;
  const steps = [L('اضغط الخلية ', 'Tap cell ') + '`' + o.cell + '`', L('اضغط `=`', 'Tap `=`'), L(...o.how), L('اضغط `✓`', 'Tap `✓`')].map(t => h('li', {}, rich(t)));
  const tick = n => steps.forEach((s, i) => s.classList.toggle('ok', i < n));
  const sheet = l8Sheet(Object.assign({}, o, { msg, hot: o.cell, formulas: ref => ref === o.cell,
    change: s => { if (s.buf === '=') msg.textContent = ''; if (!won) tick(s.sel !== o.cell ? 0 : !s.buf ? 1 : o.want(s.buf) ? 3 : 2); },
    commit: (ref, raw) => {
      if (won) return;
      if (ref !== o.cell || !o.want(raw)) { say(msg, L(...o.near), 'no'); return; }
      won = true; tick(4); sheet.hot(null); Snd.play('good'); FX.burst(...center(sheet.btn[o.cell]), 14);
      say(msg, L(...o.ok), 'ok');
      o.then(sheet, msg, after);
    } }));
  o.root.append(h('div', { class: 'l8-goal' }, h('code', {}, o.show)), h('ul', { class: 'missions l8-steps' }, steps), sheet.el, after, msg);
  return sheet;
}
/* the "About me" page: [arabic, english, the format it should have]. t = title, hd = heading, p = normal text, li = list item */
const L8_DOC = [['عنّي', 'About me', 't'], ['دراستي', 'My studies', 'hd'], ['أدرس دبلوم برمجة الويب.', 'I study the Web Development Diploma.', 'p'], ['هواياتي', 'My hobbies', 'hd'], ['كرة القدم', 'Football', 'li'], ['القراءة', 'Reading', 'li'], ['البرمجة', 'Programming', 'li']];

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['كل شيء هنا يعمل بالضغط على الجوال، ومعه أحياناً رقم قصير يكتبه. لا حاجة إلى حاسوب.', 'Everything here works by tapping on a phone, with a short number to type now and then. No computer is needed.'],
    ['الجوال بيد مازن طوال الدرس. أنت تقرأ هذه الملاحظات من زر الورقة في الأعلى.', 'The phone stays in Mazen’s hands all lesson. You read these notes from the sheet button at the top.'],
    ['قلب الدرس جدول درجات يعمل فعلاً داخل المحاضرة. المعادلات تُبنى بالضغط على الخلايا والأزرار، لا بالكتابة.', 'The heart of the lesson is a marks sheet that really works inside the lecture. Formulas are built by tapping cells and keys, not by typing.'],
    ['بعد الدرس، إن وُجد وقت: يفتح تطبيق Excel على جواله ويدخل بحساب الجامعة بنفسه. واجب المنصة يطلب ذلك.', 'After the lesson, if there is time: he opens the Excel app on his phone and signs in with his university account himself. The platform homework asks for it.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('المكتب', 'The office'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الثامنة · دبلوم برمجة الويب', 'Lecture eight · Web Development Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً من جديد يا مازن. اليوم تفتح', 'Welcome back, Mazen. Today you open')),
      slot,
      h('p', { class: 'w-line' }, L('ثلاثة برامج لثلاث مهام: تكتب، وتحسب، وتعرض.', 'Three programs for three jobs: write, calculate, present.')),
      h('div', { class: 'w-promise' }, [L('📄 مستند مرتّب', '📄 A tidy document'), L('🧮 جدول يحسب وحده', '🧮 A sheet that calculates by itself'), L('🎤 ثلاث شرائح', '🎤 Three slides')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('افتح المكتب ✦', 'Open the office ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 7 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من درس الأمان: التصيّد، قاعدة 3-2-1، والسرّية. دعه يجيب وحده.', 'Three questions from the safety lesson: phishing, the 3-2-1 rule, and confidentiality. Let him answer alone.'],
    ['إن أخطأ في سؤال فلا تشرح من جديد. التلميح على الشاشة يكفي.', 'If he misses one, do not re-teach. The hint on the screen is enough.'],
    ['السؤال الثالث عن قائمة درجات: هو الجسر إلى جدول الدرجات اليوم.', 'The third question is about a list of marks: it is the bridge to today’s marks sheet.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل المكتب: ماذا بقي من درس الأمان؟', 'Before the office: what stayed from the safety lesson?'), L('ثلاثة أسئلة سريعة من الدرس الماضي.', 'Three quick questions from last lesson.'));
    const QS = [
      { q: L('وصلتك رسالة: «حسابك البنكي مجمّد. أكّد بياناتك خلال ساعة» ومعها رابط غريب. ما اسم هذه الحيلة؟', 'A message arrives: “Your bank account is frozen. Confirm your details within one hour”, with a strange link. What is this trick called?'),
        opts: [[L('التصيّد (phishing)', 'Phishing (التصيّد)'), true], [L('التشفير (encryption)', 'Encryption (التشفير)'), false], [L('جدار الحماية (firewall)', 'Firewall (جدار الحماية)'), false]],
        ok: L('صحيح: رسالة مزيّفة تسرق بياناتك. لا تضغط الرابط.', 'Correct: a fake message that steals your data. Do not tap the link.'),
        no: L('تذكّر: رسالة مزيّفة، مستعجلة، وتطلب بياناتك. ما اسمها؟', 'Remember: a fake message, in a hurry, asking for your details. What is it called?') },
      { q: L('في قاعدة النسخ الاحتياطي 3-2-1، ما معنى الرقم 3؟', 'In the 3-2-1 backup rule, what does the 3 mean?'),
        opts: [[L('ثلاث نسخ من ملفاتك', 'Three copies of your files'), true], [L('ثلاث كلمات مرور', 'Three passwords'), false], [L('ثلاثة جوالات', 'Three phones'), false]],
        ok: L('نعم: ثلاث نسخ، على نوعين من التخزين، وواحدة في مكان آخر.', 'Yes: three copies, on two kinds of storage, one of them in another place.'),
        no: L('القاعدة عن النسخ الاحتياطية. كم نسخة نحفظ؟', 'The rule is about backups. How many copies do we keep?') },
      { q: L('تسرّبت قائمة درجات الطلاب ورآها الجميع. أيّ الثلاثة انكسر؟', 'A list of students’ marks leaked and everybody saw it. Which of the three was broken?'),
        opts: [[L('السرّية (confidentiality)', 'Confidentiality (السرّية)'), true], [L('التوفّر (availability)', 'Availability (التوفّر)'), false], [L('سلامة البيانات (integrity)', 'Integrity (سلامة البيانات)'), false]],
        ok: L('صحيح: السرّية معناها ألّا يطّلع إلا المصرَّح له.', 'Correct: confidentiality means only the people allowed may see it.'),
        no: L('الدرجات لم تتغيّر والموقع يعمل. المشكلة أن من لا يحقّ له رآها.', 'The marks did not change and the site works. The problem is that people who should not see them did.') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. واليوم تبني أنت قائمة درجات، في جدول يحسب وحده.', 'Your memory is working. Today you build a list of marks yourself, in a sheet that calculates by itself.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: the same homework twice ===== */
SCENES.push({ id: 'wall', star: true, name: ['ورقتان', 'Two pages'], mins: 4,
  notes: [
    ['قبل أن يضغط اسأله: لو كنت أنت المعلّم ومعك 30 ورقة، أيّهما تصحّح أولاً؟', 'Before he taps, ask: if you were the teacher with 30 pages to mark, which would you mark first?'],
    ['الفكرة: الكلام في الورقتين هو نفسه. الذي تغيّر هو الشكل فقط.', 'The point: the words on both pages are the same. Only the look changed.'],
    ['دعه يقرأ كلمة format بصوت مسموع. سيضغط أزرار التنسيق بيده بعد محطتين.', 'Have him read the word format aloud. He will press the format buttons himself two stations from now.'],
  ],
  render(root, ctx) {
    head(root, this, L('الواجب نفسه، مرتين', 'The same homework, twice'), L('طالبان كتبا الكلام نفسه. اضغط الورقة التي يفضّل المعلّم أن يصحّحها.', 'Two students wrote the same words. Tap the page a teacher would rather mark.'));
    const msg = h('p', { class: 'say' }), after = h('div', { class: 'film-quiz', hidden: true });
    let picked = false;
    const pageA = h('button', { class: 'l8-doc l8-pick l8-wall', type: 'button', onclick: e => {
      if (picked) return;
      replay(e.currentTarget, 'shake'); Snd.play('bad');
      say(msg, L('اقرأها بسرعة: أين العنوان؟ وأين الهوايات؟ صعب أن تجدها. جرّب الورقة الأخرى.', 'Read it quickly: where is the title? Where are the hobbies? Hard to find. Try the other page.'), 'no');
    } }, h('span', { class: 'l8-tag' }, L('الورقة أ', 'Page A')), h('span', {}, L8_DOC.map(d => L(d[0], d[1])).join(' ')));
    const pageB = h('button', { class: 'l8-doc l8-pick', type: 'button', onclick: e => {
      if (picked) return;
      picked = true; e.currentTarget.classList.add('good'); Snd.play('good'); FX.burst(...center(e.currentTarget), 12);
      say(msg, L('طبعاً! العين تجد كل شيء في ثانية.', 'Of course! The eye finds everything in a second.'), 'ok');
      l8Ask(after, msg, L('ما الفرق بين الورقتين؟', 'What is the difference between the two pages?'), [
        [L('الكلام نفسه، والشكل مختلف', 'The same words, a different look'), true],
        [L('الورقة ب فيها معلومات أكثر', 'Page B has more information'), false],
        [L('الورقة أ أقصر', 'Page A is shorter'), false],
      ], L('عُدّ الكلمات: هل في إحداهما كلمة ليست في الأخرى؟', 'Count the words: does one page have a word the other does not?'),
      L('هذا اسمه التنسيق (format): ترتيب شكل الكلام بعنوان وعناوين فرعية وقائمة. الكلام لم يتغيّر.', 'This is called format (التنسيق): arranging how the words look, with a title, headings and a list. The words did not change.'),
      el => ctx.done(el));
    } }, h('span', { class: 'l8-tag' }, L('الورقة ب', 'Page B')), L8_DOC.map(d => h('span', { class: 'l8-ln ' + d[2] }, L(d[0], d[1]))));
    root.append(h('div', { class: 'l8-two' }, pageA, pageB), after, msg);
  } });

/* ===== 3 · the hook, part two: change one mark and watch ===== */
SCENES.push({ id: 'magic', star: true, name: ['غيّر وراقب', 'Change and watch'], mins: 5,
  notes: [
    ['لا تشرح المعادلات الآن. هذه لحظة الدهشة فقط: يغيّر رقماً واحداً فيتغيّر رقمان آخران.', 'Do not explain formulas yet. This is only the moment of wonder: he changes one number and two other numbers change.'],
    ['بعد التغيير اسأله: من الذي غيّر المجموع؟ أنت لم تلمسه!', 'After the change, ask: who changed the total? You never touched it!'],
    ['دعه يغيّر درجات أخرى كما يشاء ويراقب. اللعب هنا مفيد.', 'Let him change other marks as he likes and watch. Playing here is useful.'],
    ['على الجوال قد يحتاج أن يسحب الجدول قليلاً إلى الجانب ليرى عمود المتوسط.', 'On a phone he may need to slide the sheet a little sideways to see the Average column.'],
  ],
  render(root, ctx) {
    head(root, this, L('غيّر رقماً واحداً وراقب', 'Change one number and watch'), L('هذا جدول درجات خمسة طلاب في ثلاث مواد.', 'This is a marks sheet: five students, three subjects.'));
    const msg = h('p', { class: 'say' }), after = h('div', { class: 'film-quiz', hidden: true });
    let asked = false;
    const mission = h('p', { class: 'mission' }, L('درجة خالد في العلوم 45. اضغط الرقم 45 المضيء، اكتب 75، ثم اضغط ✓. وراقب المجموع والمتوسط.', 'Khalid’s Science mark is 45. Tap the glowing 45, type 75, then tap ✓. Watch the Total and the Average.'));
    const sheet = l8Sheet({ cells: l8Data({ E: '=SUM(B2:D2)', F: '=AVERAGE(B2:D2)' }), cols: 'ABCDEF', msg, hot: 'D4',
      marks: ref => /^[BCD][2-6]$/.test(ref), idle: ['اضغط درجة من الدرجات لتغيّرها.', 'Tap one of the marks to change it.'],
      commit: ref => {
        sheet.hot(null);
        say(msg, L(`تغيّرت الدرجة، فتغيّر مجموع الصف ${ref.slice(1)} ومتوسطه في اللحظة نفسها!`, `The mark changed, and the total and the average of row ${ref.slice(1)} changed at the same instant!`), 'ok');
        if (asked) return;
        asked = true;
        l8Ask(after, msg, L('المجموع في هذا الجدول مكتوب بمعادلة (formula). غيّرتَ درجة واحدة. ماذا حدث للمجموع؟', 'The total in this sheet is written with a formula (معادلة). You changed one mark. What happened to the total?'), [
          [L('تغيّر وحده', 'It changed by itself'), true],
          [L('بقي كما هو حتى أكتبه من جديد', 'It stayed the same until I rewrite it'), false],
          [L('حُذف من الجدول', 'It was deleted from the sheet'), false],
        ], L('انظر إلى عمود المجموع: هل ما زال الرقم القديم هناك؟', 'Look at the Total column: is the old number still there?'),
        L('تغيّر وحده! كلما غيّرت درجة، المجموع يتغيّر وحده. هذه قوة جدول البيانات (spreadsheet): تكتب المعادلة مرة، وهو يحسب كل مرة.', 'It changed by itself! Whenever you change a mark, the total changes by itself. That is the power of a spreadsheet (جدول بيانات): you write the formula once, and it calculates every time.'),
        el => ctx.done(el));
      } });
    root.append(mission, sheet.el, after, msg);
  } });

/* ===== 4 · three tools for three jobs ===== */
SCENES.push({ id: 'three', star: true, name: ['ثلاثة برامج', 'Three programs'], mins: 6,
  notes: [
    ['اقرأ معه أسماء البرامج الثلاثة بالإنجليزية، مع نوع كل برنامج: word processor و spreadsheet و presentation.', 'Read the three program names with him in English, with what kind each is: word processor, spreadsheet, presentation.'],
    ['السؤال الذي يحسم كل بطاقة: هل هي كلام مكتوب، أم أرقام وحساب، أم عرض أمام الناس؟', 'The question that settles every card: is it written words, numbers and sums, or presenting to people?'],
    ['Word و Excel و PowerPoint أسماء برامج مايكروسوفت. توجد برامج أخرى من النوع نفسه، مثل Google Docs و Google Sheets و Google Slides.', 'Word, Excel and PowerPoint are Microsoft’s programs. Others of the same kinds exist, such as Google Docs, Google Sheets and Google Slides.'],
  ],
  render(root, ctx) {
    head(root, this, L('ثلاثة برامج لثلاث مهام', 'Three programs for three jobs'),
      [h('b', { class: 'ltr gold' }, 'Word'), L(' للمستندات المكتوبة، و ', ' for written documents, '), h('b', { class: 'ltr gold' }, 'Excel'), L(' للأرقام والحساب، و ', ' for numbers and sums, and '), h('b', { class: 'ltr gold' }, 'PowerPoint'), L(' للعرض أمام الناس. أيّ برنامج تختار لكل مهمة؟', ' for presenting to people. Which program do you pick for each job?')]);
    const HINT = { l8w: ['كلام مكتوب في صفحة: هذا عمل Word.', 'Written words on a page: that is a job for Word.'], l8x: ['أرقام وحساب: هذا عمل Excel.', 'Numbers and sums: that is a job for Excel.'], l8p: ['عرض أمام الناس، شريحة بعد شريحة: هذا عمل PowerPoint.', 'Presenting to people, slide after slide: that is a job for PowerPoint.'] };
    sortGame(root, ctx, { cls: 'l8-three',
      bins: { l8w: ['معالج النصوص', 'Word processor', 'Word · للمستندات', 'Word · documents'], l8x: ['جدول بيانات', 'Spreadsheet', 'Excel · للأرقام', 'Excel · numbers'], l8p: ['عرض تقديمي', 'Presentation', 'PowerPoint · للعرض', 'PowerPoint · presenting'] },
      items: [
        ['🧮', 'تحسب درجات خمسة طلاب ومجموعها', 'Work out five students’ marks and their total', 'l8x'],
        ['📄', 'تكتب صفحة «عنّي» فيها عنوان وقائمة وجدول صغير', 'Write an “About me” page with a title, a list and a small table', 'l8w'],
        ['🎤', 'تعرض موضوعك أمام زملائك', 'Present your topic to your classmates', 'l8p'],
        ['💰', 'تسجّل مصروفك بالريال وتحسب المجموع', 'Record your spending in riyals and get the total', 'l8x'],
        ['✉️', 'تكتب خطاباً رسمياً للجامعة', 'Write a formal letter to the university', 'l8w'],
        ['📊', 'ترسم مخططاً من أرقام المبيعات', 'Draw a chart from sales numbers', 'l8x'],
        ['🖼️', 'تشرح فكرتك بصورة كبيرة وكلمات قليلة أمام الصف', 'Explain your idea to the class with one big picture and a few words', 'l8p'],
        ['📝', 'تكتب تقريراً من صفحتين عن رحلة', 'Write a two-page report about a trip', 'l8w'],
      ],
      hint: it => L(...HINT[it[3]]),
      end: (card, msg) => {
        say(msg, L('Word يكتب، Excel يحسب، PowerPoint يعرض. الآن تجرّب كل واحد بيدك.', 'Word writes, Excel calculates, PowerPoint presents. Now you try each one yourself.'), 'gold');
        ctx.done(card);
      } });
  } });

/* ===== 5 · the mock word processor ===== */
SCENES.push({ id: 'word', star: true, name: ['معالج النصوص', 'Word processor'], mins: 8,
  notes: [
    ['الطريقة دائماً: اضغط السطر أولاً، ثم اضغط زر التنسيق. هكذا تعمل برامج الكتابة كلها: حدّد ثم نسّق.', 'The way is always: tap the line first, then tap the format button. Every writing program works like this: select, then format.'],
    ['إن اختار تنسيقاً لا يناسب السطر فلن يُطبَّق، ويظهر تلميح. لا تصحّح له: دعه يقرأ التلميح.', 'If he picks a format that does not suit the line, it is not applied and a hint appears. Do not correct him: let him read the hint.'],
    ['زر «عريض» حرّ: يجرّبه على أي سطر. و«نص عادي» يلغي التنسيق.', 'The Bold button is free: he can try it on any line. “Normal” removes a format.'],
    ['PDF هو آخر خطوة دائماً: نكتب في Word، ثم نرسل للناس نسخة PDF ثابتة.', 'PDF is always the last step: we write in Word, then send people a fixed PDF copy.'],
  ],
  render(root, ctx) {
    head(root, this, L('رتّب صفحة «عنّي»', 'Tidy the “About me” page'),
      [L('هذا معالج نصوص ', 'This is a word processor '), h('b', { class: 'ltr gold' }, L('Word processor', 'معالج نصوص')), L(' مثل Word. اضغط سطراً ثم اضغط زر التنسيق المناسب له.', ' like Word. Tap a line, then tap the format button that suits it.')]);
    const cur = L8_DOC.map(() => 'p'), bold = L8_DOC.map(() => false), msg = h('p', { class: 'say' }), after = h('div', { class: 'film-quiz', hidden: true });
    let sel = -1, table = false, saved = false;
    const goals = [L('عنوان واحد', 'One title'), L('عنوانان فرعيان', 'Two headings'), L('قائمة من ثلاثة', 'A list of three'), L('جدول', 'A table'), 'PDF'].map(t => h('li', {}, t));
    const page = h('div', { class: 'l8-doc' }), tbl = h('div', { class: 'l8-tbl', hidden: true },
      [L('اليوم', 'Day'), L('المادة', 'Subject'), L('الساعة', 'Time'), L('الأحد', 'Sunday'), 'HTML', '4:00', L('الثلاثاء', 'Tuesday'), 'English', '5:00'].map((t, i) => h(i < 3 ? 'b' : 'span', {}, t)));
    const count = f => cur.filter((c, i) => c === f && L8_DOC[i][2] === f).length;
    const ready = () => count('t') === 1 && count('hd') === 2 && count('li') === 3;
    const bTable = h('button', { class: 'l8-fb', type: 'button', 'data-f': 'table', onclick: () => {
      if (!ready()) { Snd.play('bad'); say(msg, L('رتّب السطور أولاً: العنوان، العنوانان الفرعيان، ثم القائمة.', 'Tidy the lines first: the title, the two headings, then the list.'), 'no'); return; }
      if (table) return;
      table = true; tbl.hidden = false; Snd.play('good'); draw(); l8Show(tbl);
      say(msg, L('جدول صغير لمواعيدك في الأسبوع. بقيت خطوة واحدة: احفظ الصفحة بصيغة PDF.', 'A small table for your weekly timetable. One step left: save the page as PDF.'), 'ok');
    } }, h('b', {}, L('➕ جدول', '➕ Table')), h('small', {}, L('Table', 'جدول')));
    const bPdf = h('button', { class: 'l8-fb', type: 'button', 'data-f': 'pdf', onclick: () => {
      if (!ready() || !table) { Snd.play('bad'); say(msg, L('ليس بعد. أكمل الترتيب وأضف الجدول، ثم احفظ.', 'Not yet. Finish the tidying and add the table, then save.'), 'no'); return; }
      if (saved) return;
      saved = true; Snd.play('good'); draw();
      say(msg, L('حُفظت نسخة ثابتة من صفحتك.', 'A fixed copy of your page was saved.'), 'ok');
      after.hidden = false;
      l8Ask(after, msg, [h('span', { class: 'l8-file' }, '📕 ', h('span', { class: 'ltr' }, 'about-me', h('b', { class: 'gold' }, '.pdf'))), L('لماذا نرسل الصفحة للمعلّم بصيغة PDF؟', 'Why do we send the page to the teacher as a PDF?')], [
        [L('لأنها صيغة ثابتة للمشاركة والطباعة: تظهر بالشكل نفسه على كل جهاز', 'Because it is a fixed format for sharing and printing: it looks the same on every device'), true],
        [L('لأنها تصحّح أخطاء الإملاء', 'Because it fixes spelling mistakes'), false],
        [L('لأنها تحوّل الصفحة إلى جدول', 'Because it turns the page into a table'), false],
      ], L('PDF لا تغيّر كلامك. فكّر: ماذا يحدث لشكل الصفحة حين يفتحها شخص آخر على جهازه؟', 'A PDF does not change your words. Think: what happens to the look of the page when someone else opens it on their device?'),
      L('نعم. PDF صيغة ملف ثابتة للمشاركة والطباعة. نكتب ونعدّل في Word، ونرسل PDF.', 'Yes. PDF is a fixed file format for sharing and printing. We write and edit in Word, and we send a PDF.'),
      el => ctx.done(el));
    } }, h('b', {}, L('💾 حفظ بصيغة PDF', '💾 Save as PDF')), h('small', {}, L('Save as PDF', 'حفظ بصيغة PDF')));
    const NO = {
      t: ['العنوان واحد فقط، وهو اسم الصفحة كلها: «عنّي».', 'There is only one title, and it is the name of the whole page: “About me”.'],
      hd: ['العنوان الفرعي يبدأ قسماً جديداً: «دراستي» و«هواياتي».', 'A heading starts a new section: “My studies” and “My hobbies”.'],
      li: ['القائمة للأشياء المتشابهة تحت بعضها: الهوايات الثلاث.', 'A list is for similar things under each other: the three hobbies.'],
    };
    const apply = f => {
      if (saved) return;
      if (sel < 0) { Snd.play('bad'); say(msg, L('اضغط سطراً في الصفحة أولاً، ثم اضغط الزر.', 'Tap a line on the page first, then tap the button.'), 'no'); return; }
      if (f === 'b') { bold[sel] = !bold[sel]; Snd.play('pick'); draw(); say(msg, L('العريض (bold) يُبرز كلاماً مهماً. اضغطه مرة أخرى لتلغيه.', 'Bold makes important words stand out. Tap it again to undo it.'), 'ok'); return; }
      if (f === 'p') { cur[sel] = 'p'; bold[sel] = false; Snd.play('click'); draw(); return; }
      if (L8_DOC[sel][2] !== f) { Snd.play('bad'); replay(page.children[sel], 'shake'); say(msg, L(...NO[f]), 'no'); return; }
      cur[sel] = f; Snd.play('good'); draw();
      say(msg, ready() ? L('الصفحة مرتّبة! الآن أضف جدولاً بالزر «➕ جدول».', 'The page is tidy! Now add a table with the “➕ Table” button.') : L('ممتاز. أكمل باقي السطور.', 'Great. Carry on with the other lines.'), 'ok');
    };
    const FB = [['t', 'عنوان', 'Title'], ['hd', 'عنوان فرعي', 'Heading'], ['li', '• قائمة', '• List'], ['b', 'عريض', 'Bold'], ['p', 'نص عادي', 'Normal']];
    const bar = h('div', { class: 'l8-tb' }, FB.map(f => h('button', { class: 'l8-fb', type: 'button', 'data-f': f[0], onclick: () => apply(f[0]) }, h('b', {}, L(f[1], f[2])), h('small', {}, L(f[2], f[1])))), bTable, bPdf);
    function draw() {
      page.replaceChildren(...L8_DOC.map((d, i) => h('button', { class: 'l8-ln ' + cur[i] + (bold[i] ? ' b' : '') + (i === sel ? ' sel' : ''), type: 'button', onclick: () => { if (saved) return; sel = i; Snd.play('click'); draw(); } }, L(d[0], d[1]))), tbl);
      page.classList.toggle('l8-wall', !cur.some(c => c !== 'p'));
      [count('t') === 1, count('hd') === 2, count('li') === 3, table, saved].forEach((ok, i) => goals[i].classList.toggle('ok', ok));
      bTable.classList.toggle('dim', !ready() || table); bPdf.classList.toggle('dim', !ready() || !table || saved);
    }
    draw();
    root.append(h('ul', { class: 'missions' }, goals), h('div', { class: 'l8-word' }, bar, page), after, msg);
  } });
