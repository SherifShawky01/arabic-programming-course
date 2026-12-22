/* ===== lesson 10 helpers: every top-level name starts with l10 or L10, so nothing clashes with the shared files ===== */
/* a term with its twin beside it: «الاختيار (selection)» in Arabic, «Selection (الاختيار)» in English */
const l10Term = (ar, en) => h('span', {}, L(ar, en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l10-en' }, '(' + L(en, ar) + ')'));
/* a bit of pseudocode inside a sentence or on a button: always left-to-right */
const l10C = s => h('code', { class: 'kb l10-kb' }, s);
/* reads a typed number, in Western or Arabic-Indic digits */
const l10Num = s => { const t = String(s).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)); return /^\d{1,4}$/.test(t) ? +t : NaN; };
function l10Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
const l10Wait = ms => sleep(REDUCE ? 60 : ms);
const l10Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
/* a small box for a typed answer with a Check button; onsubmit(raw text, input) */
function l10Field(onsubmit, o) {
  o = o || {};
  const inp = h('input', { class: 'field l10-num', type: 'text', inputmode: o.text ? 'text' : 'numeric', maxlength: o.max || 4, dir: 'ltr', autocomplete: 'off', autocapitalize: 'characters', autocorrect: 'off', placeholder: '?', 'aria-label': L('اكتب الجواب', 'Type the answer') });
  const fire = () => onsubmit(inp.value, inp);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') fire(); });
  return h('div', { class: 'row' }, inp, h('button', { class: 'btn', type: 'button', onclick: fire }, L('تحقّق ✓', 'Check ✓')));
}
const l10Btn = (label, fn, ghost) => h('button', { class: 'btn' + (ghost ? ' ghost' : ''), type: 'button', onclick: fn }, label);

/* what each keyword means: [arabic, english] */
const L10_MEAN = {
  START: ['ابدأ', 'begin'], END: ['انتهِ', 'finish'], INPUT: ['أدخل: اقرأ قيمة من المستخدم', 'read a value from the user'], OUTPUT: ['اعرض على الشاشة', 'show on the screen'],
  SET: ['ضع قيمة في متغيّر', 'put a value in a variable'], IF: ['إذا', 'a question: if'], THEN: ['إذن', 'then do this'], ELSE: ['وإلّا', 'otherwise'], ENDIF: ['نهاية «إذا»', 'the end of the IF'],
  WHILE: ['ما دام', 'as long as'], ENDWHILE: ['نهاية «ما دام»', 'the end of the WHILE'],
};
/* one line of pseudocode: the keywords in capitals are coloured */
function l10Line(code) {
  const out = [];
  let last = 0;
  code.replace(/\b(START|END|INPUT|OUTPUT|SET|IF|THEN|ELSE|ENDIF|WHILE|ENDWHILE|AND)\b/g, (m, k, at) => { out.push(code.slice(last, at), h('b', { class: 'l10-kw' }, m)); last = at + m.length; return m; });
  out.push(code.slice(last));
  return out;
}
/* a box of pseudocode, always left-to-right. lines = [[indent, code, meaningAr, meaningEn], ...]; the meaning sits beside or under its line */
function l10Code(lines) {
  const rows = lines.map(l => h('div', { class: 'l10-ln' + (l[0] ? ' l10-i' + l[0] : '') }, h('code', {}, l10Line(l[1])), l[2] ? h('small', { dir: 'auto' }, L(l[2], l[3])) : null));
  const el = h('div', { class: 'l10-code', dir: 'ltr' }, rows);
  return { el, rows, run(i) { rows.forEach((r, j) => r.classList.toggle('run', j === i)); } };
}
/* named boxes that show the value of each variable */
function l10Boxes(names) {
  const v = {};
  const el = h('div', { class: 'l10-boxes', dir: 'ltr' }, names.map(nm => h('div', { class: 'l10-var' }, h('small', {}, nm), v[nm] = h('b', {}, '?'))));
  return { el, set(nm, x) { v[nm].textContent = x; replay(v[nm].parentNode, 'bump'); } };
}
function l10Screen() {
  const out = h('b', {}, '');
  return { el: h('div', { class: 'l10-screen', dir: 'ltr' }, h('small', {}, L('الشاشة', 'Screen')), out), set(t) { out.textContent = t; replay(out, 'bump'); } };
}

/* a flowchart drawn on a grid: column 1 is the rail for the arrow that goes back up, column 2 the main line, column 3 the side.
   rows = [{ id, t, ar, en, code, ph, ret, side: { id, t, ar, en, code, lab: [ar, en], drop, out, inn } }]
   t = oval | box | dia | para | arr (an arrow: ↓ unless ar/en give other text). code = pseudocode shown left-to-right. ph = starts as an empty placeholder.
   side.out = a flow line leaves this side piece sideways and joins the far line (see far); side.inn = the far line turns in at this side piece. */
function l10Flow(rows) {
  const n = {}, spec = {};
  let picker = null;
  const el = h('div', { class: 'l10-flow' });
  const text = r => (r.code ? h('span', { class: 'l10-nc', dir: 'ltr' }, r.code) : h('span', {}, L(r.ar, r.en)));
  const make = r => {
    if (r.t === 'arr') { const a = h('span', { class: 'l10-arr' + (r.ret ? ' l10-ret' : '') }, r.ar == null ? '↓' : L(r.ar, r.en)); if (r.id) n[r.id] = a; return a; }
    const e = h('div', { class: 'l10-node ' + (r.ph ? 'l10-ph' : 'l10-' + r.t) + (r.big ? ' l10-bigdia' : ''), 'data-id': r.id }, r.ph ? h('span', {}, '…') : text(r));
    if (r.id) { n[r.id] = e; spec[r.id] = r; }
    return e;
  };
  rows.forEach((r, i) => {
    const m = make(r);
    m.classList.add('l10-main'); m.style.gridRow = i + 1; el.append(m);
    if (!r.side) return;
    /* drop = a line runs on down from this side piece to the pipe under it */
    const s = h('div', { class: 'l10-side' + (r.side.drop ? ' l10-drop' : '') + (r.side.out ? ' l10-out' : '') + (r.side.inn ? ' l10-inn' : '') }, r.side.drop ? h('i', { class: 'l10-sp' }) : null, r.side.lab ? h('span', { class: 'l10-lab' }, L(...r.side.lab)) : null, r.side.t ? make(r.side) : null, r.side.drop ? h('i', { class: 'l10-stem' }) : null);
    s.style.gridRow = i + 1; el.append(s);
  });
  const rail = h('i', { class: 'l10-rail', hidden: true });
  el.append(rail);
  el.addEventListener('click', e => { const t = e.target.closest('.l10-pick'); if (t && picker) picker(t.dataset.id, t); });
  return { el, n,
    /* light one node up (and scroll to it unless quiet) */
    run(id, quiet) {
      Object.keys(n).forEach(k => n[k].classList.toggle('run', k === id));
      if (!id || quiet) return;
      n[id].scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'center' }); Snd.play('step');
    },
    /* turn a placeholder into its real shape */
    reveal(id) { const e = n[id], r = spec[id]; e.classList.remove('l10-ph'); e.classList.add('l10-' + r.t); e.replaceChildren(text(r)); replay(e, 'flip'); },
    /* the arrow that goes back up: from the arrow row `from` to the arrow row `to` */
    rail(from, to, cls) { rail.hidden = false; rail.className = 'l10-rail' + (cls ? ' ' + cls : ''); rail.style.gridRow = (to + 1) + ' / ' + (from + 2); },
    norail() { rail.hidden = true; },
    /* a plain line down the side column, rows `from` to `to` */
    pipe(from, to) { const p = h('i', { class: 'l10-pipe' }); p.style.gridRow = (from + 1) + ' / ' + (to + 2); el.append(p); },
    /* a line down the far edge (a fourth column), rows `from` to `to`: it collects the flow lines of the side pieces marked `out` */
    far(from, to) { el.classList.add('l10-wide'); const p = h('i', { class: 'l10-far' }); p.style.gridRow = (from + 1) + ' / ' + (to + 2); el.append(p); },
    /* let him tap some of the nodes: fn(id, element) */
    pick(ids, fn) { Object.keys(n).forEach(k => n[k].classList.toggle('l10-pick', !!ids && ids.includes(k))); picker = ids ? fn : null; },
  };
}
/* the four shapes a step can be drawn in */
const L10_SH = { oval: ['البيضاوي', 'Oval', 'بداية ونهاية', 'Start and end'], box: ['المستطيل', 'Rectangle', 'عملية', 'A process'], dia: ['المعيّن', 'Diamond', 'سؤال', 'A question'], para: ['متوازي الأضلاع', 'Parallelogram', 'إدخال وإخراج', 'Input and output'] };
function l10Shapes(pick) {
  return h('div', { class: 'l10-shapes' }, Object.keys(L10_SH).map(id => h('button', { class: 'l10-shape', type: 'button', 'data-s': id, onclick: e => pick(id, e.currentTarget) },
    h('i', { class: 'l10-mini l10-m-' + id }), h('span', {}, h('b', {}, L(L10_SH[id][0], L10_SH[id][1])), h('small', {}, L(L10_SH[id][2], L10_SH[id][3]))))));
}
/* pseudocode with missing keywords: he taps the keyword for the lit gap.
   o = { lines: [[indent, before, gap or null, after, [askAr, askEn], [meaningAr, meaningEn]]], bank: [keywords], at: k => {}, end: () => {} } */
function l10Gaps(o, msg) {
  const gaps = [];
  const rows = o.lines.map(l => {
    const slot = l[2] ? h('b', { class: 'l10-gap' }, '?') : null;
    const row = h('div', { class: 'l10-ln' + (l[0] ? ' l10-i' + l[0] : '') }, h('code', {}, l10Line(l[1]), slot, l10Line(l[3] || '')), l[5] ? h('small', { dir: 'auto' }, L(...l[5])) : null);
    if (slot) gaps.push({ word: l[2], slot, row, ask: l[4] });
    return row;
  });
  const box = h('div', { class: 'l10-code', dir: 'ltr' }, rows), ask = h('p', { class: 'q-text' }), bank = h('div', { class: 'l10-bank', dir: 'ltr' });
  let k = 0;
  const show = () => {
    gaps.forEach((g, i) => g.slot.classList.toggle('now', i === k));
    if (k === gaps.length) { bank.hidden = true; ask.textContent = ''; o.end(); return; }
    ask.textContent = (k + 1) + ' / ' + gaps.length + ' · ' + L(...gaps[k].ask);
    l10Show(gaps[k].row);
    if (o.at) o.at(k);
  };
  bank.append(...o.bank.map(w => h('button', { class: 'l10-key', type: 'button', onclick: e => {
    if (k >= gaps.length) return;
    const g = gaps[k];
    if (w !== g.word) {
      replay(e.currentTarget, 'shake'); Snd.play('bad');
      say(msg, L(`${w} معناها «${L10_MEAN[w][0]}». المطلوب هنا: `, `${w} means “${L10_MEAN[w][1]}”. Wanted here: `) + L(...g.ask), 'no');
      return;
    }
    g.slot.textContent = w; g.slot.className = 'l10-kw l10-filled'; Snd.play('good');
    say(msg, L(`صحيح: ${w} = ${L10_MEAN[w][0]}`, `Correct: ${w} = ${L10_MEAN[w][1]}`), 'ok');
    k++; show();
  } }, w)));
  return { box, ask, bank, rows, start: show };
}

/* the drinks machine of the hook: the same chart is named in station 4 and repaired in station 12 */
function l10Machine() {
  return l10Flow([
    { id: 'start', t: 'oval', ar: 'البداية', en: 'Start' }, { id: 'a1', t: 'arr' },
    { id: 'in', t: 'para', ar: 'أدخل المال 🪙', en: 'Insert money 🪙' }, { id: 'a3', t: 'arr' },
    { id: 'q', t: 'dia', ar: 'هل المال يكفي؟', en: 'Is the money enough?', side: { id: 'give', t: 'box', ar: 'أخرج المشروب 🥤', en: 'Give the drink 🥤', lab: ['نعم ←', 'Yes →'] } },
    { t: 'arr', ar: 'لا ↓', en: 'No ↓', side: { t: 'arr' } },
    { id: 'msg', t: 'para', ar: 'اعرض: المال لا يكفي', en: 'Show: not enough money', side: { id: 'end', t: 'oval', ar: 'النهاية', en: 'End' } },
    { t: 'arr', ar: '', en: '', ret: true },
  ]);
}
/* he walks the machine's chart by tapping. fixed = the arrow goes back to «insert money», so more money can be added. end() runs when he is stuck or the chart ends */
function l10Walk(F, ui, fixed, end) {
  const { chips, ask, msg } = ui;
  let money = 0, rounds = 0;
  const paint = () => chips.replaceChildren(h('span', { class: 'chip' }, L('🥤 السعر: 3 ريالات', '🥤 Price: 3 riyals')), h('span', { class: 'chip best' }, L(`🪙 المال في الآلة: ${money}`, `🪙 Money in the machine: ${money}`)));
  const follow = fn => l10Btn(L('اتبع السهم ▶', 'Follow the arrow ▶'), () => { Snd.play('click'); msg.textContent = ''; fn(); });
  const atIn = () => {
    F.run('in');
    const add = money ? 1 : 2;
    ask.replaceChildren(h('p', { class: 'q-text' }, money ? L('السهم أرجعك إلى «أدخل المال». أضف ما ينقص.', 'The arrow took you back to “Insert money”. Add what is missing.') : L('معك ريالان فقط. أدخلهما في الآلة.', 'You only have 2 riyals. Put them in the machine.')),
      h('div', { class: 'row' }, l10Btn(money ? L('🪙 أضف ريالاً واحداً', '🪙 Add 1 riyal') : L('🪙 أدخل ريالين', '🪙 Insert 2 riyals'), () => { money += add; paint(); Snd.play('pick'); atQ(); })));
  };
  const atQ = () => {
    F.run('q'); rounds++;
    const want = money >= 3;
    const yn = (ans, label) => h('button', { class: 'btn' + (ans ? '' : ' ghost'), type: 'button', onclick: e => {
      if (ans !== want) {
        replay(e.currentTarget, 'shake'); Snd.play('bad');
        say(msg, want ? L('في الآلة 3 ريالات، والمشروب بـ 3 ريالات. المال يكفي.', 'The machine holds 3 riyals and the drink costs 3 riyals. That is enough.') : L('في الآلة ريالان، والمشروب بـ 3 ريالات. 2 أقل من 3.',`The machine holds ${money} riyals and the drink costs 3. ${money} is less than 3.`), 'no');
        return;
      }
      Snd.play('good'); msg.textContent = '';
      if (want) atGive(); else atMsg();
    } }, label);
    ask.replaceChildren(h('p', { class: 'q-text' }, L(`في الآلة ${money}، والسعر 3. هل المال يكفي؟`, `The machine holds ${money}, and the price is 3. Is the money enough?`)), h('div', { class: 'row' }, yn(true, L('نعم', 'Yes')), yn(false, L('لا', 'No'))));
  };
  const atMsg = () => {
    F.run('msg');
    const stuck = !fixed && rounds >= 3;
    ask.replaceChildren(h('p', { class: 'q-text' }, stuck ? L(`الدورة ${rounds}: «المال لا يكفي»، والسهم يرجع إلى السؤال نفسه…`, `Round ${rounds}: “not enough money”, and the arrow goes back to the same question…`) : L('الآلة تعرض: «المال لا يكفي». إلى أين يذهب السهم؟', 'The machine shows: “not enough money”. Where does the arrow go?')),
      h('div', { class: 'row' }, follow(fixed ? atIn : atQ), stuck ? l10Btn(L('🛑 أنا عالق!', '🛑 I am stuck!'), () => { Snd.play('pick'); end(); }, true) : null));
  };
  const atGive = () => {
    F.run('give'); FX.burst(...center(F.n.give), 14);
    ask.replaceChildren(h('p', { class: 'q-text' }, L('🥤 خرج المشروب!', '🥤 The drink came out!')), h('div', { class: 'row' }, follow(() => { F.run('end'); end(); })));
  };
  paint(); F.run('start', true);
  ask.replaceChildren(h('p', { class: 'q-text' }, L('ضع إصبعك على «البداية»، واتبع الأسهم.', 'Put your finger on “Start” and follow the arrows.')), h('div', { class: 'row' }, follow(atIn)));
}

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['كل شيء هنا يعمل بالضغط على الجوال، ومعه أحياناً رقم قصير يكتبه. لا حاجة إلى كمبيوتر.', 'Everything here works by tapping on a phone, with a short number to type now and then. No computer is needed.'],
    ['الجوال بيد مازن طوال الدرس. أنت تقرأ هذه الملاحظات من زر الورقة في الأعلى.', 'The phone stays in Mazen’s hands all lesson. You read these notes from the sheet button at the top.'],
    ['أحضر ورقة وقلماً: بعد كل مخطط يرسمه بالضغط، يرسمه مرة ثانية بيده. الواجب الأخير مخطط على ورقة.', 'Bring paper and a pen: after each chart he builds by tapping, he draws it again by hand. The last homework is a chart on paper.'],
    ['السطور الإنجليزية اليوم قليلة وثابتة، وكلها بحروف كبيرة. يقرؤها بصوته، وأنت تشرح بالعربية.', 'Today’s English lines are few and fixed, all in capitals. He reads them aloud and you explain in Arabic.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('المخططات', 'Flowcharts'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة العاشرة · دبلوم برمجة الويب', 'Lecture ten · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً من جديد يا مازن. اليوم ترسم وتكتب', 'Welcome back, Mazen. Today you draw and write')),
      slot,
      h('p', { class: 'w-line' }, L('مخططات تقرّر وتكرّر، كما تُكتب في الاختبار.', 'Charts that decide and repeat, written the way an exam asks.')),
      h('div', { class: 'w-promise' }, [L('خمسة رموز رسمية', 'Five official symbols'), L('شيفرة بكلمات إنجليزية', 'Pseudocode in English words'), L('آلة مشروبات معطّلة 🥤', 'A broken drinks machine 🥤')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ابدأ الرسم ✦', 'Start drawing ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 9 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'Warm-up'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الدرس الماضي: التجريد، المدخلات، والكفاءة. دعه يجيب وحده.', 'Three questions from last lesson: abstraction, input, and efficiency. Let him answer alone.'],
    ['إن أخطأ في سؤال فلا تشرح من جديد: التلميح الأحمر يكفي.', 'If he misses one, do not re-teach: the red hint is enough.'],
    ['الجسر إلى اليوم: الأدوات الأربع تعطينا خوارزمية. اليوم نكتبها بطريقتين يفهمهما أي مبرمج.', 'The bridge to today: the four tools give us an algorithm. Today we write it in two ways any programmer understands.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل المخططات: ماذا بقي من أدوات التفكير؟', 'Before the charts: what stayed from the thinking tools?'), L('ثلاثة أسئلة سريعة من الدرس الماضي.', 'Three quick questions from last lesson.'));
    const QS = [
      { q: L('خريطة مترو الرياض لا ترسم المباني ولا الشوارع. تُبقي المحطات والخطوط فقط. ما اسم هذه الأداة؟', 'The Riyadh metro map draws no buildings and no streets. It keeps only the stations and the lines. What is this tool called?'),
        opts: [[l10Term('التجريد', 'abstraction'), true], [l10Term('التفكيك', 'decomposition'), false], [l10Term('النمط', 'pattern'), false]],
        ok: L('صحيح. التجريد (abstraction): نُبقي المهم ونهمل الباقي، والنتيجة نموذج (model).', 'Correct. Abstraction: we keep what matters and leave out the rest, and the result is a model.'),
        no: L('الخريطة أهملت تفاصيل لا تهمّ راكب المترو. ما اسم «إهمال ما لا يهمّ»؟', 'The map left out details a metro rider does not need. What do we call “ignoring what does not matter”?') },
      { q: L('في الصرّاف الآلي: البطاقة، والرقم السري، والمبلغ الذي تطلبه. ماذا نسمّي هذه الثلاثة؟', 'At a cash machine: the card, the PIN, and the amount you ask for. What do we call these three?'),
        opts: [[l10Term('المدخلات', 'input'), true], [l10Term('المعالجة', 'process'), false], [l10Term('المخرجات', 'output'), false]],
        ok: L('نعم: هذه مدخلات (input). الآلة تعالجها، ثم تُخرج المال: هذه المخرجات (output).', 'Yes: these are the input. The machine processes them, then gives out the money: that is the output.'),
        no: L('هذه أشياء تدخل إلى الآلة قبل أن تعمل. ماذا نسمّي ما يدخل؟', 'These things go into the machine before it works. What do we call what goes in?') },
      { q: L('تبحث عن اسم في قائمة مرتّبة فيها 32 اسماً. أيّ طريقة أكثر كفاءة (efficiency)، أي تصل بخطوات أقل؟', 'You look for a name in a sorted list of 32 names. Which way is more efficient, reaching it in fewer steps?'),
        opts: [[L('أفتح من المنتصف كل مرة', 'I open in the middle each time'), true], [L('أقرأ الأسماء واحداً واحداً', 'I read the names one by one'), false], [L('أبدأ دائماً من آخر القائمة', 'I always start from the end of the list'), false]],
        ok: L('صحيح: كل فتحة من المنتصف تحذف نصف القائمة، فتصل بخطوات قليلة.', 'Correct: each opening in the middle throws away half the list, so you arrive in a few steps.'),
        no: L('القائمة مرتّبة. أيّ طريقة تحذف نصف الأسماء في خطوة واحدة؟', 'The list is sorted. Which way throws away half the names in one step?') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('أدواتك حاضرة. بها نصل إلى خوارزمية. واليوم نكتبها ونرسمها كما يطلب الاختبار.', 'Your tools are ready. They lead us to an algorithm. Today we write it and draw it the way an exam asks.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: the drinks machine that never stops asking ===== */
SCENES.push({ id: 'machine', star: true, name: ['آلة المشروبات', 'Drinks machine'], mins: 8,
  notes: [
    ['لا تقل له أين الخطأ. دعه يمشي بإصبعه على المخطط ويدور ثلاث مرات حتى يقول هو: أنا عالق.', 'Do not tell him where the mistake is. Let him walk the chart with his finger and go round three times until he says it himself: I am stuck.'],
    ['بعد أن يعلق اسأله: ما الذي لم يتغيّر في كل دورة؟ الجواب: المال.', 'Once he is stuck, ask: what did not change on each round? The answer: the money.'],
    ['الكلمة الجديدة: حلقة لا تنتهي (infinite loop). يقولها بالإنجليزية بصوته.', 'The new words: infinite loop. He says them aloud in English.'],
    ['في المخطط شكل لم يره من قبل (متوازي الأضلاع). إن سأل عنه فقل: المحطة القادمة تسمّيه.', 'The chart has a shape he has not seen before (the parallelogram). If he asks, say: the next station names it.'],
  ],
  render(root, ctx) {
    head(root, this, L('آلة المشروبات فيها خطأ', 'The drinks machine has a mistake'), L('هذا مخطط آلة تبيع المشروب بـ 3 ريالات. امشِ عليه خطوة خطوة كأنك الآلة.', 'This is the chart of a machine that sells a drink for 3 riyals. Walk through it step by step, as if you were the machine.'));
    const F = l10Machine(), chips = h('div', { class: 'l10-chips' }), ask = h('div', { class: 'l10-ask' }), msg = h('p', { class: 'say' });
    F.rail(7, 3);
    const named = () => ask.replaceChildren(h('p', { class: 'q-text' }, L('بعد «المال لا يكفي» يرجع السهم إلى السؤال نفسه كل مرة. ماذا يحدث؟', 'After “not enough money” the arrow goes back to the same question every time. What happens?')),
      options(shuffle([
        [L('ندور في حلقة لا تنتهي (infinite loop)', 'We go round in an infinite loop (حلقة لا تنتهي)'), true],
        [L('ينتهي المخطط فوراً', 'The chart ends at once'), false],
        [L('يتخطّى المخطط السؤال ويكمل', 'The chart skips the question and carries on'), false],
      ]), (ok, el) => {
        if (!ok) { say(msg, L('أنت جرّبتها الآن: هل انتهى المخطط؟ هل تخطّى السؤال؟ بقيت تدور.', 'You just tried it: did the chart end? Did it skip the question? You kept going round.'), 'no'); return; }
        say(msg, L('وجدت أول حلقة لا تنتهي (infinite loop) في حياتك، على الورق وقبل أن يُكتب أي كود. سنصلحها في آخر الدرس.', 'You found your first infinite loop, on paper and before any code was written. We will repair it at the end of the lesson.'), 'gold');
        ctx.done(el);
      }));
    const why = () => {
      F.run(null);
      ask.replaceChildren(h('p', { class: 'q-text' }, L('لماذا علقت؟', 'Why are you stuck?')),
        options(shuffle([
          [L('لأن السهم يرجع إلى السؤال نفسه، والمال لا يتغيّر', 'Because the arrow goes back to the same question, and the money never changes'), true],
          [L('لأن المشروب غالٍ جداً', 'Because the drink costs too much'), false],
          [L('لأن الآلة بلا كهرباء', 'Because the machine has no power'), false],
        ]), ok => {
          if (!ok) { say(msg, L('انظر إلى السهم الذهبي بعد «المال لا يكفي»: إلى أين يرجع؟ وهل تغيّر شيء قبل السؤال؟', 'Look at the gold arrow after “not enough money”: where does it go back to? And did anything change before the question?'), 'no'); return; }
          say(msg, L('بالضبط: السؤال نفسه، والمال نفسه، فالجواب نفسه… إلى الأبد.', 'Exactly: the same question, the same money, so the same answer… for ever.'), 'ok');
          l10Later(ctx, named, 1600);
        }));
    };
    root.append(F.el, h('div', { class: 'l10-ctl' }, chips, ask, msg));
    l10Walk(F, { chips, ask, msg }, false, why);
  } });

/* ===== 3 · the five official symbols ===== */
/* [shape, shape ar, shape en, official name, its arabic, use ar, use en] */
const L10_SYM = [
  ['oval', 'البيضاوي', 'The oval', 'terminator', 'رمز البداية والنهاية', 'كل مخطط يبدأ به وينتهي به.', 'Every chart starts with it and ends with it.'],
  ['box', 'المستطيل', 'The rectangle', 'process symbol', 'رمز العملية', 'عملية ينفّذها الحاسوب: حساب، أو حفظ قيمة.', 'Something the computer does: a sum, or keeping a value.'],
  ['dia', 'المعيّن', 'The diamond', 'decision symbol', 'رمز القرار', 'سؤال جوابه نعم أو لا. يخرج منه طريقان.', 'A question answered yes or no. Two paths leave it.'],
  ['para', 'متوازي الأضلاع', 'The parallelogram', 'input and output symbol', 'رمز الإدخال والإخراج', 'الحاسوب يأخذ قيمة من المستخدم، أو يعرض له شيئاً.', 'The computer takes a value from the user, or shows the user something.'],
  ['arr', 'السهم', 'The arrow', 'flow line', 'سهم الاتجاه', 'يربط الرموز ويدلّ على الخطوة التالية.', 'It joins the symbols and points to the next step.'],
];
SCENES.push({ id: 'symbols', star: true, name: ['خمسة رموز', 'Five symbols'], mins: 7,
  notes: [
    ['ثلاثة من الرموز يعرفها من الدرس الخامس. الجديد: متوازي الأضلاع، والأسماء الرسمية بالإنجليزية.', 'He knows three of the symbols from lesson 5. What is new: the parallelogram, and the official English names.'],
    ['يقرأ الاسم الإنجليزي بصوته عند كل بطاقة: terminator, process, decision, input and output, flow line.', 'He reads the English name aloud at every card: terminator, process, decision, input and output, flow line.'],
    ['قاعدة سهلة: متوازي الأضلاع مائل لأن شيئاً يدخل إلى الحاسوب أو يخرج منه.', 'An easy rule: the parallelogram leans because something is going into the computer or coming out of it.'],
  ],
  render(root, ctx) {
    head(root, this, L('خمسة رموز، ولكل رمز اسم رسمي', 'Five symbols, each with an official name'), L('الاختبار يسأل عن الاسم الرسمي. اقلب البطاقات الخمس واقرأ كل اسم بصوتك.', 'An exam asks for the official name. Flip the five cards and read each name aloud.'));
    const seen = new Set(), msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    let started = false;
    const shape = k => L(L10_SYM[k][1], L10_SYM[k][2]);
    const QS = [
      { q: L('أيّ شكل نكتب فيه السؤال، أي رمز القرار (decision symbol)؟', 'Which shape holds the question, that is, the decision symbol (رمز القرار)?'), opts: [[shape(2), true], [shape(1), false], [shape(3), false]],
        ok: L('صحيح: المعيّن = رمز القرار (decision symbol).', 'Correct: the diamond = the decision symbol.'), no: L('القرار سؤال جوابه نعم أو لا، ويخرج منه طريقان. أيّ شكل له رؤوس تخرج منها الطرق؟', 'A decision is a yes-or-no question with two paths leaving it. Which shape has corners for the paths to leave from?') },
      { q: L('الحاسوب يسأل المستخدم: «كم عمرك؟» ويقرأ جوابه. في أيّ شكل نرسم هذه الخطوة؟', 'The computer asks the user “How old are you?” and reads the answer. Which shape do we draw this step in?'), opts: [[shape(3), true], [shape(1), false], [shape(0), false]],
        ok: L('نعم: قيمة تدخل من المستخدم، فمكانها متوازي الأضلاع: رمز الإدخال والإخراج (input and output symbol).', 'Yes: a value comes in from the user, so it goes in the parallelogram: the input and output symbol.'), no: L('هنا قيمة تدخل إلى الحاسوب من المستخدم. أيّ رمز للإدخال والإخراج؟', 'Here a value goes into the computer from the user. Which symbol is for input and output?') },
      { q: L('ما الاسم الرسمي للشكل البيضاوي؟', 'What is the official name of the oval?'), opts: [[l10Term('رمز البداية والنهاية', 'terminator'), true], [l10Term('رمز العملية', 'process symbol'), false], [l10Term('سهم الاتجاه', 'flow line'), false]],
        ok: L('صحيح: terminator، وكل مخطط يبدأ به وينتهي به.', 'Correct: the terminator, and every chart starts and ends with it.'), no: L('البيضاوي في أول المخطط وفي آخره. ما اسم رمز البداية والنهاية؟', 'The oval sits at the top of a chart and at the bottom. What is the start-and-end symbol called?') },
      { q: L('«اجمع الرقمين واحفظ الناتج». في أيّ رمز نرسم هذه الخطوة؟', '“Add the two numbers and keep the result.” Which symbol do we draw this step in?'), opts: [[l10Term('رمز العملية: المستطيل', 'process symbol'), true], [l10Term('رمز القرار: المعيّن', 'decision symbol'), false], [l10Term('رمز البداية والنهاية: البيضاوي', 'terminator'), false]],
        ok: L('نعم: الحساب وحفظ القيم عملية (process)، ومكانها المستطيل.', 'Yes: sums and keeping values are a process, and that goes in the rectangle.'), no: L('هذه عملية ينفّذها الحاسوب، وليست سؤالاً ولا بداية. ما رمز العملية؟', 'This is something the computer does, not a question and not a start. Which is the process symbol?') },
      { q: L('ما الذي يربط الرموز ويدلّ على الخطوة التالية؟', 'What joins the symbols and points to the next step?'), opts: [[l10Term('سهم الاتجاه', 'flow line'), true], [l10Term('رمز القرار', 'decision symbol'), false], [l10Term('رمز العملية', 'process symbol'), false]],
        ok: L('صحيح: سهم الاتجاه (flow line).', 'Correct: the flow line.'), no: L('ليس شكلاً تُكتب فيه خطوة. هو الخط الذي بين الأشكال.', 'It is not a shape that holds a step. It is the line between the shapes.') },
    ];
    root.append(h('div', { class: 'tiles l10-syms' }, L10_SYM.map((t, k) => h('button', { class: 'tile', type: 'button', onclick: e => {
      const on = e.currentTarget.classList.toggle('on'); Snd.play(on ? 'pick' : 'click'); seen.add(k);
      if (seen.size < L10_SYM.length || started) return;
      started = true; card.hidden = false;
      say(msg, L('والآن بلا نظر: خمسة أسئلة.', 'Now without peeking: five questions.'), 'gold');
      runQuiz(ctx, card, msg, QS, (n, el) => {
        say(msg, L('خمسة رموز بأسمائها الرسمية. الآن تسمّيها على مخطط حقيقي.', 'Five symbols with their official names. Now you name them on a real chart.'), 'gold');
        ctx.done(el);
      });
      l10Show(card);
    } }, h('span', { class: 'tile-in' },
      h('span', { class: 'tile-f' }, h('i', { class: 'l10-mini l10-m-' + t[0] }), h('b', {}, L(t[1], t[2]))),
      h('span', { class: 'tile-b' }, h('b', {}, '= ' + L(t[4], t[3])), h('em', { class: 'ltr' }, L(t[3], t[4])), h('span', {}, L(t[5], t[6]))))))), card, msg);
  } });

/* ===== 4 · practice 1: name every symbol on the machine's chart ===== */
SCENES.push({ id: 'names', star: true, name: ['سمِّ كل رمز', 'Name each one'], mins: 5,
  notes: [
    ['هذا مخطط آلة المشروبات نفسه. الرمز المضيء هو المطلوب، وهو يختار اسمه الرسمي.', 'This is the same drinks machine chart. The lit symbol is the one asked about, and he picks its official name.'],
    ['يقول الاسم الإنجليزي بصوته قبل أن يضغط.', 'He says the English name aloud before he taps.'],
    ['إن وُجدت ورقة: اطبع أو ارسم مخططاً آخر، ودعه يكتب اسم كل رمز بجانبه.', 'If there is paper: print or draw another chart and have him write each symbol’s name beside it.'],
  ],
  render(root, ctx) {
    head(root, this, L('سمِّ الرموز على المخطط', 'Name the symbols on the chart'), L('انظر إلى الرمز المضيء في المخطط، ثم اضغط اسمه الرسمي.', 'Look at the lit symbol in the chart, then tap its official name.'));
    const F = l10Machine(), ITEMS = [['start', 0], ['in', 3], ['a3', 4], ['q', 2], ['give', 1]];
    F.rail(7, 3);
    const HINT = [
      ['شكل بيضاوي في أول المخطط: هذا رمز البداية والنهاية.', 'An oval at the top of the chart: this is the start-and-end symbol.'],
      ['مستطيل فيه عملية تنفّذها الآلة: هذا رمز العملية.', 'A rectangle holding something the machine does: this is the process symbol.'],
      ['معيّن فيه سؤال، ويخرج منه طريقان: هذا رمز القرار.', 'A diamond holding a question, with two paths leaving it: this is the decision symbol.'],
      ['متوازي أضلاع: المال يدخل إلى الآلة. هذا رمز الإدخال والإخراج.', 'A parallelogram: money goes into the machine. This is the input and output symbol.'],
      ['هذا ليس شكلاً. هو الخط الذي يدلّ على الخطوة التالية: سهم الاتجاه.', 'This is not a shape. It is the line that points to the next step: the flow line.'],
    ];
    let k = 0;
    const kick = h('div', { class: 'kicker' }), msg = h('p', { class: 'say' });
    const show = () => { kick.textContent = (k + 1) + ' / ' + ITEMS.length + ' · ' + L('ما الاسم الرسمي للرمز المضيء؟', 'What is the official name of the lit symbol?'); F.run(ITEMS[k][0], !k); };
    const list = h('div', { class: 'l10-names' }, L10_SYM.map((t, s) => h('button', { class: 'l10-name', type: 'button', 'data-t': t[3], onclick: e => {
      if (k >= ITEMS.length) return;
      const want = ITEMS[k][1];
      if (s !== want) { replay(e.currentTarget, 'shake'); Snd.play('bad'); say(msg, L(...HINT[want]), 'no'); return; }
      Snd.play('good'); FX.burst(...center(e.currentTarget), 10);
      say(msg, L(`صحيح: ${t[3]} = ${t[4]}.`, `Correct: ${t[3]} = ${t[4]}.`), 'ok');
      k++;
      if (k < ITEMS.length) { show(); return; }
      F.run(null); kick.textContent = '✅ ' + L('سمّيت الرموز الخمسة', 'You named all five symbols');
      say(msg, L('خمسة رموز بأسمائها الرسمية، على مخطط حقيقي. هذا سؤال يأتي في الاختبار كما هو.', 'Five symbols with their official names, on a real chart. An exam asks exactly this.'), 'gold');
      ctx.done(e.currentTarget);
    } }, h('b', { class: 'ltr' }, t[3]), h('small', {}, t[4]))));
    root.append(F.el, h('div', { class: 'l10-ctl' }, kick, list, msg));
    show();
  } });

/* ===== 5 · variables and assignment ===== */
SCENES.push({ id: 'vars', star: true, name: ['صندوق له اسم', 'A named box'], mins: 7,
  notes: [
    ['صندوق الدرس الخامس 📦 صار له اسم: المتغيّر (variable). صندوق واحد، قيمة واحدة.', 'The box 📦 from lesson 5 now has a name: a variable. One box, one value.'],
    ['السهم ← يُقرأ من اليمين إلى اليسار: احسب ما على يمينه، ثم ضعه في الصندوق الذي على يساره.', 'The arrow ← is read from right to left: work out what is on its right, then put it in the box on its left.'],
    ['أهم لحظة: SET total ← total + 2. الصندوق يظهر على الجهتين. اسأله: ماذا كان فيه؟ وماذا صار؟', 'The key moment: SET total ← total + 2. The box appears on both sides. Ask: what was in it? And what is in it now?'],
    ['المسألة الأخيرة تأتي في واجب المنصة بأرقام أخرى.', 'The last problem appears in the platform homework with other numbers.'],
  ],
  render(root, ctx) {
    head(root, this, L('المتغيّر: صندوق له اسم', 'A variable: a box with a name'),
      [L('المتغيّر ', 'A variable '), h('b', { class: 'ltr gold' }, L('Variable', 'المتغيّر')), L(' اسم يحفظ قيمة واحدة. والسطر الذي يضع فيه قيمة اسمه الإسناد ', ' is a name that holds one value. The line that puts a value in it is called assignment '), h('b', { class: 'ltr gold' }, L('Assignment', 'الإسناد')), '.']);
    const stage = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' });
    const part2 = () => {
      const C = l10Code([[0, 'SET a ← 5', 'ضع 5 في a', 'Put 5 in a'], [0, 'SET b ← a + 2', 'ضع في b ما في a زائد 2', 'Put in b what a holds plus 2'], [0, 'SET a ← b + 3', 'ضع في a ما في b زائد 3', 'Put in a what b holds plus 3'], [0, 'OUTPUT a', 'اعرض ما في a', 'Show what a holds']]);
      const B = l10Boxes(['a', 'b']);
      let solved = false;
      stage.replaceChildren(h('div', { class: 'kicker' }, '2 / 2'), C.el, B.el,
        h('p', { class: 'q-text' }, L('صندوقان هذه المرة. نفّذ السطور في رأسك بالترتيب. ما الرقم الذي يظهر في النهاية؟', 'Two boxes this time. Run the lines in your head, in order. What number appears at the end?')),
        l10Field(async (raw, inp) => {
          if (solved) return;
          const v = l10Num(raw);
          if (v !== 10) {
            Snd.play('bad'); replay(inp, 'shake');
            say(msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : v === 5 ? L('5 كانت في a في السطر الأول. لكن السطر الثالث يضع في a قيمة جديدة.', '5 was in a on the first line. But the third line puts a new value in a.') : L('سطراً سطراً: ⁦a = 5⁩. ثم ⁦b = 5 + 2⁩. ثم نضع في a ما في b زائد 3.', 'Line by line: a = 5. Then b = 5 + 2. Then a = what b holds plus 3.'), 'no');
            return;
          }
          solved = true; inp.disabled = true; Snd.play('good');
          say(msg, L('صحيح! هكذا تغيّر الصندوقان سطراً سطراً:', 'Correct! This is how the two boxes changed, line by line:'), 'ok');
          for (const [i, nm, val] of [[0, 'a', 5], [1, 'b', 7], [2, 'a', 10], [3, null, 0]]) {
            C.run(i); if (nm) B.set(nm, val); Snd.play('step');
            await l10Wait(800); if (!ctx.alive) return;
          }
          say(msg, L('ظهر 10. المتغيّر يحفظ آخر قيمة وُضعت فيه فقط. بهذه الطريقة تتتبّع أي خوارزمية.', '10 appeared. A variable keeps only the last value put in it. This is how you trace any algorithm.'), 'gold');
          ctx.done(B.el);
        }));
    };
    const part1 = () => {
      const C = l10Code([[0, 'SET total ← 0', 'ضع 0 في الصندوق total', 'Put 0 in the box total'], [0, 'SET total ← 5', 'ضع 5 فيه. القيمة القديمة تذهب', 'Put 5 in it. The old value is gone'], [0, 'SET total ← total + 2', 'خذ ما فيه، أضف 2، وضع الناتج فيه', 'Take what it holds, add 2, put the result back']]);
      const B = l10Boxes(['total']), slot = h('div', { class: 'q-wrap' });
      let k = 0;
      const quiz = () => slot.replaceChildren(h('p', { class: 'q-text' }, L('ماذا يفعل هذا السطر؟ ', 'What does this line do? '), l10C('SET total ← 0')),
        options(shuffle([
          [L('يضع القيمة 0 في المتغيّر (variable) الذي اسمه total', 'It puts the value 0 in the variable (متغيّر) called total'), true],
          [L('يعرض الرقم 0 على الشاشة', 'It shows the number 0 on the screen'), false],
          [L('يطلب من المستخدم أن يكتب رقماً', 'It asks the user to type a number'), false],
        ]), ok => {
          if (!ok) { say(msg, L('العرض على الشاشة له كلمة OUTPUT، والقراءة من المستخدم لها كلمة INPUT. أما SET فمعناها «ضع».', 'Showing on the screen has the word OUTPUT, and reading from the user has the word INPUT. SET means “put”.'), 'no'); return; }
          say(msg, L('نعم. وضع قيمة في متغيّر اسمه الإسناد (assignment).', 'Yes. Putting a value in a variable is called assignment.'), 'ok');
          l10Later(ctx, () => { msg.textContent = ''; part2(); }, 1700);
        }));
      const step = () => {
        C.run(k); Snd.play('step');
        if (k === 0) { B.set('total', 0); say(msg, L('دخل 0 في الصندوق.', '0 went into the box.'), 'ok'); k++; return; }
        if (k === 1) {
          B.set('total', 5); say(msg, L('دخل 5، فذهب 0. الصندوق يحفظ قيمة واحدة فقط.', '5 went in, so 0 is gone. The box holds only one value.'), 'ok'); k++;
          C.run(2);
          slot.replaceChildren(h('p', { class: 'q-text' }, L('قبل أن ننفّذ السطر الثالث: ماذا سيصير في الصندوق؟ اكتب الرقم.', 'Before we run the third line: what will the box hold? Type the number.')),
            l10Field((raw, inp) => {
              const v = l10Num(raw);
              if (v !== 7) { Snd.play('bad'); replay(inp, 'shake'); say(msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : L('في الصندوق الآن 5. خذه، أضف 2، وضع الناتج في الصندوق نفسه.', 'The box holds 5 now. Take it, add 2, and put the result back in the same box.'), 'no'); return; }
              Snd.play('good'); B.set('total', 7); inp.disabled = true;
              say(msg, L('نعم، 7. نحسب ما على يمين السهم أولاً، ثم نضعه في الصندوق.', 'Yes, 7. We work out what is on the right of the arrow first, then put it in the box.'), 'ok');
              l10Later(ctx, quiz, 1500);
            }));
        }
      };
      slot.append(h('div', { class: 'row' }, l10Btn(L('▶ نفّذ السطر التالي', '▶ Run the next line'), step)));
      stage.replaceChildren(h('div', { class: 'kicker' }, '1 / 2'), C.el,
        h('p', { class: 'hint center' }, l10C('SET'), L(' = ضع · السهم ', ' = put · the arrow '), l10C('←'), L(' يدلّ على الصندوق الذي تدخل فيه القيمة', ' points at the box the value goes into')),
        B.el, slot);
    };
    root.append(stage, msg);
    part1();
  } });
