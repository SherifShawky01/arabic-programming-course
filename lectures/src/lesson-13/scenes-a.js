/* ===== lesson 13 helpers: every top-level name starts with l13 or L13, so nothing clashes with the shared files ===== */
/* text with `english` parts: whatever sits between backticks keeps its own direction inside an Arabic sentence */
const l13Mix = s => s.split('`').map((p, i) => (i % 2 ? h('bdi', { class: 'l13-en' }, p) : p));
/* a term with its twin beside it: «التفكيك (decomposition)» in Arabic, «Decomposition (التفكيك)» in English; mid = not at the start of a sentence */
const l13Term = (ar, en, mid) => h('span', {}, L(ar, mid ? en : en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l13-en' }, '(' + L(en, ar) + ')'));
/* numbers and code stay left-to-right inside an Arabic sentence (isolate marks, so it also works in plain textContent) */
const l13M = s => '⁦' + s + '⁩';
/* a bit of pseudocode inside a sentence or on a button: always left-to-right */
const l13C = s => h('code', { class: 'kb l13-kb' }, s);
/* reads a typed number, in Western or Arabic-Indic digits; spaces are ignored */
const l13Num = s => { const t = String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s/g, ''); return /^\d{1,5}$/.test(t) ? +t : NaN; };
function l13Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, REDUCE ? Math.min(ms, 80) : ms); ctx.off.push(() => clearTimeout(t)); }
const l13Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
const l13Btn = (label, fn, cls) => h('button', { class: 'btn' + (cls ? ' ' + cls : ''), type: 'button', onclick: fn }, label);
/* a small box for a typed number with a Check button; onsubmit(number or NaN, input) */
function l13NumRow(onsubmit) {
  const inp = h('input', { class: 'field l13-num', type: 'text', inputmode: 'numeric', maxlength: 6, dir: 'ltr', autocomplete: 'off', placeholder: '?', 'aria-label': L('اكتب الرقم', 'Type the number') });
  const fire = () => onsubmit(l13Num(inp.value), inp);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') fire(); });
  return h('div', { class: 'row l13-numrow' }, inp, h('button', { class: 'btn l13-go', type: 'button', onclick: fire }, L('تحقّق ✓', 'Check ✓')));
}
const l13Fmt = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
/* the exam clock: it starts the first time a task opens and only helps him pace himself (45 minutes); nothing happens when it runs over */
function l13Clock(ctx, t0, of) {
  const c = h('span', { class: 'chip ltr l13-clock' });
  const tick = () => { c.textContent = '⏱ ' + l13Fmt(Date.now() - t0()) + (of ? ' / ' + of : ''); };
  tick();
  const iv = setInterval(tick, 1000);
  ctx.off.push(() => clearInterval(iv));
  return c;
}

/* what each keyword means: [arabic, english] */
const L13_MEAN = {
  START: ['ابدأ', 'begin'], END: ['انتهِ', 'finish'], INPUT: ['أدخل: اقرأ قيمة من المستخدم', 'read a value from the user'], OUTPUT: ['اعرض على الشاشة', 'show on the screen'],
  SET: ['ضع قيمة في متغيّر', 'put a value in a variable'], IF: ['إذا', 'if'], THEN: ['إذن', 'then'], ELSE: ['وإلّا', 'otherwise'], ENDIF: ['نهاية «إذا»', 'the end of the IF'],
  WHILE: ['ما دام', 'as long as'], ENDWHILE: ['نهاية «ما دام»', 'the end of the WHILE'],
};
/* one line of pseudocode: the keywords in capitals are coloured */
function l13Line(code) {
  const out = [];
  let last = 0;
  code.replace(/\b(START|END|INPUT|OUTPUT|SET|IF|THEN|ELSE|ENDIF|WHILE|ENDWHILE|AND|NOT)\b/g, (m, k, at) => { out.push(code.slice(last, at), h('b', { class: 'l13-kw' }, m)); last = at + m.length; return m; });
  out.push(code.slice(last));
  return out;
}
/* a box of pseudocode, always left-to-right; leading spaces (two per level) indent a line. With onTap every line is a button.
   Returns { el, rows, mark(i, cls), set(i, text, cls), insert(i, text, cls) } */
function l13Code(lines, onTap) {
  const row = (t, i) => {
    const lv = t.match(/^ */)[0].length / 2;
    return h(onTap ? 'button' : 'div', { class: 'l13-cl' + (lv ? ' l13-i' + lv : ''), type: onTap ? 'button' : null, onclick: onTap ? e => onTap(rows.indexOf(e.currentTarget), e.currentTarget) : null },
      h('i', {}, i + 1), h('code', {}, l13Line(t.trim())));
  };
  const rows = lines.map(row);
  const el = h('div', { class: 'l13-code' + (onTap ? ' l13-hot' : ''), dir: 'ltr' }, rows);
  const renum = () => rows.forEach((r, i) => { r.firstChild.textContent = i + 1; });
  return { el, rows,
    mark(i, cls) { rows.forEach((r, k) => r.classList.toggle(cls, k === i)); },
    set(i, t, cls) { const n = row(t, i); n.classList.add(cls); n.disabled = true; rows[i].replaceWith(n); rows[i] = n; replay(n, 'l13-in'); },
    insert(i, t, cls) { const n = row(t, i); n.classList.add(cls); n.disabled = !!onTap; rows[i - 1].after(n); rows.splice(i, 0, n); renum(); replay(n, 'l13-in'); } };
}

/* a flowchart drawn on a grid (lesson 10's layout): column 1 is the rail for the arrow that goes back up, column 2 the main line, column 3 the side.
   rows = [{ id, t, ar, en, code, ph, ret, side: { id, t, ar, en, code, lab: [ar, en], drop } }]
   t = oval | box | dia | para | arr (an arrow: ↓ unless ar/en give other text). code = pseudocode shown left-to-right. ph = starts as an empty placeholder. */
function l13Flow(rows) {
  const n = {}, spec = {};
  let picker = null;
  const el = h('div', { class: 'l13-flow' });
  const text = r => (r.code ? h('span', { class: 'l13-nc', dir: 'ltr' }, r.code) : h('span', {}, L(r.ar, r.en)));
  const make = r => {
    if (r.t === 'arr') { const a = h('span', { class: 'l13-arr' + (r.ret ? ' l13-ret' : '') }, r.ar == null ? '↓' : L(r.ar, r.en)); if (r.id) n[r.id] = a; return a; }
    const e = h('div', { class: 'l13-node ' + (r.ph ? 'l13-ph' : 'l13-' + r.t), 'data-id': r.id }, r.ph ? h('span', {}, '…') : text(r));
    if (r.id) { n[r.id] = e; spec[r.id] = r; }
    return e;
  };
  rows.forEach((r, i) => {
    const m = make(r);
    m.classList.add('l13-main'); m.style.gridRow = i + 1; el.append(m);
    if (!r.side) return;
    const s = h('div', { class: 'l13-side' + (r.side.drop ? ' l13-drop' : '') }, r.side.drop ? h('i', { class: 'l13-sp' }) : null, r.side.lab ? h('span', { class: 'l13-lab' }, L(...r.side.lab)) : null, r.side.t ? make(r.side) : null, r.side.drop ? h('i', { class: 'l13-stem' }) : null);
    s.style.gridRow = i + 1; el.append(s);
  });
  const rail = h('i', { class: 'l13-rail', hidden: true });
  el.append(rail);
  el.addEventListener('click', e => { const t = e.target.closest('.l13-pick'); if (t && picker) picker(t.dataset.id, t); });
  return { el, n,
    run(id) { Object.keys(n).forEach(k => n[k].classList.toggle('l13-run', k === id)); },
    reveal(id) { const e = n[id], r = spec[id]; e.classList.remove('l13-ph'); e.classList.add('l13-' + r.t); e.replaceChildren(text(r)); replay(e, 'flip'); },
    rail(from, to) { rail.hidden = false; rail.style.gridRow = (to + 1) + ' / ' + (from + 2); replay(rail, 'l13-in'); },
    pipe(from, to) { const p = h('i', { class: 'l13-pipe' }); p.style.gridRow = (from + 1) + ' / ' + (to + 2); el.append(p); },
    pick(ids, fn) { Object.keys(n).forEach(k => n[k].classList.toggle('l13-pick', !!ids && ids.includes(k))); picker = ids ? fn : null; },
  };
}
/* the four shapes a step can be drawn in: [name ar, name en, official name, its arabic] */
const L13_SH = {
  oval: ['البيضاوي', 'Oval', 'terminator', 'البداية والنهاية'], box: ['المستطيل', 'Rectangle', 'process', 'عملية'],
  dia: ['المعيّن', 'Diamond', 'decision', 'قرار'], para: ['متوازي الأضلاع', 'Parallelogram', 'input / output', 'إدخال وإخراج'],
};
function l13Shapes(pick) {
  return h('div', { class: 'l13-shapes' }, Object.keys(L13_SH).map(id => h('button', { class: 'l13-shape', type: 'button', 'data-s': id, onclick: e => pick(id, e.currentTarget) },
    h('i', { class: 'l13-mini l13-m-' + id }), h('span', {}, h('b', {}, L(L13_SH[id][0], L13_SH[id][1])), h('small', {}, L(L13_SH[id][3] + ' · ', L13_SH[id][3] + ' · '), h('bdi', {}, L13_SH[id][2]))))));
}

/* the six tasks of the paper: [id, icon, name ar, name en, marks]. The marks add up to 100. */
const L13_TASKS = [
  ['t1', '🧠', 'أدوات التفكير', 'Thinking tools', 16],
  ['t2', '✏️', 'ارسم المخطط', 'Draw the flowchart', 16],
  ['t3', '⌨️', 'اكتب الشيفرة الزائفة', 'Write the pseudocode', 16],
  ['t4', '🔍', 'أكمل جدول التتبّع', 'Complete the trace table', 18],
  ['t5', '🛠️', 'صحّح الخطأ', 'Correct the error', 16],
  ['t6', '💡', 'الثنائي وجدول الصواب', 'Binary and the truth table', 18],
];
/* a part counts only when it is right on the first try */
const l13Marks = (w, clean, parts) => Math.round(w * clean / parts);

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['كل شيء هنا يعمل بالضغط على الجوال، ومعه أحياناً رقم قصير يكتبه. لا حاجة إلى كمبيوتر.', 'Everything here works by tapping on a phone, with a short number to type now and then. No computer is needed.'],
    ['هذا امتحان تجريبي للتدريب فقط. قل له قبل أن يبدأ: الخطأ هنا مفيد، لأنه يدلّنا على ما نراجعه.', 'This is a practice exam only. Tell him before he starts: a mistake here is useful, because it shows us what to revise.'],
    ['المهام الست يحلّها وحده: أنت صامت من المهمة 1 إلى المهمة 6. التلميح الأحمر على الشاشة هو المساعدة الوحيدة.', 'He does the six tasks alone: you stay silent from task 1 to task 6. The red hint on the screen is the only help.'],
    ['أحضر ورقة وقلماً: بعد التصحيح يعيد أضعف مهمة وهو يمسك القلم.', 'Bring paper and a pen: after the marking he redoes his weakest task holding the pen.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('الامتحان', 'The exam'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الثالثة عشرة · دبلوم برمجة الويب', 'Lecture thirteen · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً يا مازن. اليوم يومُ', 'Hello, Mazen. Today is the day of')),
      slot,
      h('p', { class: 'w-line' }, L('امتحان تجريبي في التفكير الحسابي. ست مهام تحلّها وحدك، والخطأ اليوم يعلّمك.', 'A practice exam in computational thinking. Six tasks you do alone, and today a mistake teaches you.')),
      h('div', { class: 'w-promise' }, [L('📝 ست مهام', '📝 Six tasks'), L('✅ تصحيح وقائمة ضعف', '✅ Marking and a weak list'), L('🎯 حدّ النجاح 70', '🎯 Pass mark 70')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('أنا جاهز ✦', 'I am ready ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 12 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'Warm-up'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الامتحان الماضي: ROM، والشبكة المحلية LAN، وكلمة السؤال «عرِّف». دعه يجيب وحده.', 'Three questions from the last mock exam: ROM, the local network (LAN), and the question word “define”. Let him answer alone.'],
    ['السؤال الثالث هو الجسر إلى اليوم: في الدرس الماضي تعلّم أن يقرأ كلمة السؤال أولاً. اليوم يفعل ذلك مع أسئلة الخوارزميات.', 'The third question is the bridge to today: last lesson he learned to read the question word first. Today he does that with algorithm questions.'],
    ['إن أخطأ فلا تشرح من جديد: التلميح الأحمر يكفي.', 'If he misses one, do not re-teach: the red hint is enough.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الامتحان: ماذا بقي من الدرس الماضي؟', 'Before the exam: what stayed from last lesson?'), L('ثلاثة أسئلة سريعة.', 'Three quick questions.'));
    const QS = [
      { q: L('أيّ ذاكرة تحفظ تعليمات تشغيل الجهاز، ولا تُمسح حين تنقطع الكهرباء؟', 'Which memory keeps the device’s start-up instructions, and is not emptied when the power goes?'),
        opts: [[l13Term('ذاكرة القراءة فقط', 'ROM', true), true], [l13Term('الذاكرة المؤقتة', 'RAM', true), false], [l13Term('المعالج', 'CPU', true), false]],
        ok: L('صحيح: ROM (ذاكرة للقراءة فقط) تحفظ تعليمات التشغيل. أما RAM فتُمسح حين تنقطع الكهرباء.', 'Correct: ROM (read-only memory) keeps the start-up instructions. RAM is emptied when the power goes.'),
        no: L('RAM تُمسح حين تنقطع الكهرباء، و CPU هو المعالج وليس ذاكرة. أيّها بقي؟', 'RAM is emptied when the power goes, and the CPU is the processor, not a memory. Which one is left?') },
      { q: L('في بيتك شبكة تربط الجوال والتلفاز بالراوتر. ما اسمها؟', 'At home, a network joins the phone and the TV to the router. What is it called?'),
        opts: [[l13Term('شبكة محلية', 'LAN', true), true], [l13Term('شبكة واسعة', 'WAN', true), false], [l13Term('دليل الأسماء', 'DNS', true), false]],
        ok: L('نعم: LAN شبكة محلية، في بيت أو مبنى. و WAN شبكة واسعة بين المدن والدول.', 'Yes: a LAN is a local network, in one home or building. A WAN is a wide network between cities and countries.'),
        no: L('WAN بين المدن والدول، و DNS يحوّل الاسم إلى عنوان. أيّ شبكة تكون في بيت واحد؟', 'A WAN joins cities and countries, and DNS turns a name into an address. Which network sits in one home?') },
      { q: [L('سؤال في الامتحان يقول: ', 'An exam question says: '), h('bdi', { class: 'l13-en' }, 'Define RAM.'), L(' ماذا يطلب منك؟', ' What does it ask you to do?')],
        opts: [[L('عرِّف: اكتب ما هي RAM', 'Define: write what RAM is'), true], [L('قارن: اكتب الفرق بين RAM وشيء آخر', 'Compare: write the difference between RAM and something else'), false], [L('اذكر مثالًا فقط', 'Give an example only'), false]],
        ok: L('صحيح: Define = عرِّف. كلمة السؤال تقول لك ماذا تكتب. واليوم كلمات أسئلة جديدة.', 'Correct: Define = عرِّف. The question word tells you what to write. Today there are new question words.'),
        no: L('انظر إلى الكلمة الأولى: Define معناها «عرِّف».', 'Look at the first word: Define means “عرِّف”.') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. اليوم الامتحان التجريبي الثاني: التفكير الحسابي، من الدروس 4 و 5 و 9 و 10 و 11.', 'Your memory is working. Today is the second mock exam: computational thinking, from lessons 4, 5, 9, 10 and 11.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: the tea algorithm of lesson 5 beside what he can do now ===== */
const L13_TEA = [
  ['املأ الغلاية بالماء من الصنبور.', 'Fill the kettle with water from the tap.'],
  ['شغّل الغلاية وانتظر حتى يغلي الماء.', 'Switch the kettle on and wait until the water boils.'],
  ['ضع كيس شاي واحداً في الكوب.', 'Put one tea bag in the cup.'],
  ['صبّ الماء المغلي في الكوب حتى يمتلئ، ثم توقّف.', 'Pour the boiled water into the cup until it is full, then stop.'],
  ['حرّك الشاي بالملعقة خمس مرات.', 'Stir the tea with the spoon five times.'],
];
/* [icon, verb ar, verb en, back ar (with `english` parts), back en] */
const L13_NOW = [
  ['📖', 'أقرأ', 'I read', 'الشيفرة الزائفة `pseudocode`: `IF` و `WHILE` و `SET`', 'Pseudocode (الشيفرة الزائفة): IF, WHILE and SET'],
  ['✏️', 'أرسم', 'I draw', 'المخطط الانسيابي `flowchart` بخمسة رموز رسمية', 'A flowchart (مخطط انسيابي) with five official symbols'],
  ['🔍', 'أتتبّع', 'I trace', 'الكود في جدول التتبّع `trace table`، خطوة بخطوة', 'Code in a trace table (جدول التتبّع), step by step'],
  ['🛠️', 'أصلح', 'I repair', 'السطر الخاطئ `WHILE n < 5`، والصحيح `WHILE n <= 5`', 'The wrong line is WHILE n < 5, and the right one is WHILE n <= 5'],
];
SCENES.push({ id: 'hook', star: true, name: ['زمان واليوم', 'Then and now'], mins: 5,
  notes: [
    ['ضع ورقة الشاي من الدرس الخامس أمامه إن كانت معك. اسأله: هل تذكر كيف صبّ الروبوت الماء على الطاولة؟', 'Put his tea sheet from lesson 5 in front of him if you have it. Ask: do you remember the robot pouring the water on the table?'],
    ['الرسالة: قبل ثمانية دروس كانت الخوارزمية جملاً بالعربية. اليوم يقرأ ويرسم ويتتبّع ويصلح.', 'The message: eight lessons ago an algorithm was sentences in Arabic. Today he reads, draws, traces and repairs.'],
    ['هذه المحطة لتهدئته قبل الامتحان: دعه يرى كم تقدّم.', 'This station is to calm him before the exam: let him see how far he has come.'],
  ],
  render(root, ctx) {
    head(root, this, L('أول خوارزمية كتبتها، وما تستطيعه اليوم', 'Your first algorithm, and what you can do today'), L('في الدرس الخامس كتبت للروبوت خمس جمل ليصنع الشاي. اقلب البطاقات الأربع: هذا أنت اليوم.', 'In lesson 5 you wrote the robot five sentences to make tea. Flip the four cards: this is you today.'));
    const seen = new Set(), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    const then = h('div', { class: 'panel l13-then' }, h('h3', { class: 'col-title' }, L('☕ زمان · الدرس 5', '☕ Then · lesson 5')),
      h('div', { class: 'steps prog-list' }, L13_TEA.map(t => h('div', { class: 'step' }, h('span', {}, L(...t))))));
    const tiles = h('div', { class: 'tiles l13-now' }, L13_NOW.map((t, k) => h('button', { class: 'tile', type: 'button', onclick: e => {
      const on = e.currentTarget.classList.toggle('on'); Snd.play(on ? 'pick' : 'click'); seen.add(k);
      if (seen.size < 4 || !fin.hidden) return;
      fin.hidden = false;
      fin.replaceChildren(h('p', { class: 'q-text' }, L('الخطوة 5 تقول: «حرّك الشاي خمس مرات». الخطوة نفسها تتكرّر. بماذا تكتبها اليوم؟', 'Step 5 says: “Stir the tea five times.” The same step repeats. What would you write it with today?')),
        options(shuffle([[L('حلقة تكرار (loop) مع عدّاد (counter)', 'A loop (حلقة تكرار) with a counter (عدّاد)'), true], [L('اختيار (selection): IF مرة واحدة', 'Selection (الاختيار): one IF'), false], [L('سطر INPUT (إدخال) واحد', 'One INPUT (إدخال) line'), false]]), (ok, el) => {
          if (!ok) { say(msg, L('الخطوة تُعاد خمس مرات. ما الذي يعيد الخطوات ويعدّها؟', 'The step is done five times. What repeats steps and counts them?'), 'no'); return; }
          say(msg, L('صحيح: حلقة WHILE وعدّاد يعدّ إلى 5. من خمس جمل بالعربية إلى شيفرة ومخطط وجدول. اليوم تثبت ذلك في امتحان.', 'Correct: a WHILE loop and a counter that counts to 5. From five Arabic sentences to code, charts and tables. Today you prove it in an exam.'), 'gold');
          ctx.done(el);
        }));
      l13Show(fin);
    } }, h('span', { class: 'tile-in' },
      h('span', { class: 'tile-f' }, h('i', {}, t[0]), h('b', {}, L(t[1], t[2]))),
      h('span', { class: 'tile-b' }, h('b', {}, L(t[1], t[2])), h('span', {}, S.lang === 'ar' ? l13Mix(t[3]) : t[4]))))));
    root.append(then, h('h3', { class: 'sec-label' }, L('✦ اليوم: اضغط كل بطاقة', '✦ Today: tap each card')), tiles, fin, msg);
  } });

/* ===== 3 · the English corner: read the six exam questions before solving anything ===== */
/* gloss = [[english words, their arabic], ...]; the first pair is the command word. In opts the first choice is the right one. */
const L13_ENQ = [
  { gloss: [['Name', 'سمِّ'], ['the thinking tool', 'أداة التفكير'], ['in each story.', 'في كل قصة']],
    opts: [['أكتب اسم الأداة التي استُخدمت في كل قصة', 'I write the name of the tool used in each story'], ['أكتب قصة جديدة', 'I write a new story'], ['أرسم مخططًا لكل قصة', 'I draw a chart for each story']] },
  { gloss: [['Draw', 'ارسم'], ['a flowchart', 'مخططًا انسيابيًا'], ['for this algorithm.', 'لهذه الخوارزمية']],
    opts: [['أرسم الخطوات بالرموز والأسهم', 'I draw the steps with the symbols and arrows'], ['أكتب الناتج فقط', 'I write the output only'], ['أحوّل رقمًا إلى النظام الثنائي', 'I convert a number to binary']] },
  { gloss: [['Write', 'اكتب'], ['the pseudocode', 'الشيفرة الزائفة'], ['step by step.', 'خطوة بخطوة']],
    opts: [['أكتب سطور الشيفرة: كل خطوة في سطر، بالترتيب', 'I write the lines of code: each step on its own line, in order'], ['أرسم شكلًا واحدًا', 'I draw one shape'], ['أكتب جملة واحدة بالعربية', 'I write one sentence in Arabic']] },
  { gloss: [['Complete the table.', 'أكمل الجدول'], ['What is the output?', 'ما الناتج؟']],
    opts: [['أملأ قيم المتغيّرات في الجدول، ثم أكتب ما يظهر على الشاشة', 'I fill in the values of the variables in the table, then write what appears on the screen'], ['أرسم جدولًا جديدًا فارغًا', 'I draw a new empty table'], ['أصحّح خطأً في الكود', 'I correct a mistake in the code']] },
  { gloss: [['Correct the error', 'صحّح الخطأ'], ['in this algorithm.', 'في هذه الخوارزمية']],
    opts: [['أجد السطر الخاطئ وأكتبه صحيحًا', 'I find the wrong line and write it correctly'], ['أحذف الخوارزمية كلها', 'I delete the whole algorithm'], ['أكتب الناتج فقط', 'I write the output only']] },
  { gloss: [['Convert', 'حوِّل'], ['21 and 14', '21 و 14'], ['to binary.', 'إلى النظام الثنائي'], ['Complete the truth table.', 'أكمل جدول الصواب']],
    opts: [['أكتب 21 و 14 بالأصفار والآحاد، ثم أملأ جدول الصواب', 'I write 21 and 14 with zeros and ones, then fill in the truth table'], ['أجمع 21 و 14', 'I add 21 and 14'], ['أكتب الرقمين بالحروف', 'I write the two numbers in words']] },
];
SCENES.push({ id: 'english', star: true, name: ['ركن الإنجليزية', 'The English corner'], mins: 7,
  notes: [
    ['قبل أن يحلّ أيّ مهمة: يقرأ كل سؤال إنجليزي بصوت مسموع، ثم يقول بالعربية ماذا يطلب منه. بعدها يضغط زر «قرأته».', 'Before he solves any task: he reads each English question aloud, then says in Arabic what it asks him to do. Then he taps “I read it”.'],
    ['تحت كل كلمة معناها بالعربية. المهم الكلمة الأولى: كلمة الأمر. هي التي تقول له ماذا يفعل.', 'Under each word is its Arabic meaning. What matters most is the first word, the command word: it tells him what to do.'],
    ['كثير من الدرجات تضيع لأن الطالب أجاب عن شيء لم يُسأل عنه. هذه المحطة تمنع ذلك.', 'Many marks are lost because a student answers something that was not asked. This station prevents that.'],
  ],
  render(root, ctx) {
    head(root, this, L('اقرأ السؤال قبل أن تحلّ', 'Read the question before you solve'), L('هذه أسئلة المهام الست كما تأتي في الامتحان. اقرأ كل سؤال بصوت مسموع، ثم اختر: ماذا يطلب منك؟', 'These are the six task questions as an exam writes them. Read each one aloud, then choose: what does it ask you to do?'));
    let k = 0;
    const card = h('div', { class: 'panel q-card l13-encard' }), msg = h('p', { class: 'say' }), list = h('div', { class: 'l13-cmds', hidden: true });
    const show = () => {
      const Q = L13_ENQ[k], opts = h('div', { class: 'q-wrap', hidden: true });
      const read = h('button', { class: 'btn ghost l13-read', type: 'button', onclick: () => { read.hidden = true; opts.hidden = false; Snd.play('click'); l13Show(opts); } }, L('🔊 قرأته بصوت مسموع', '🔊 I read it aloud'));
      opts.append(h('p', { class: 'hint' }, L('ماذا يطلب منك هذا السؤال؟', 'What does this question ask you to do?')),
        options(shuffle(Q.opts.map((o, i) => [L(...o), !i])), (ok, el) => {
          if (!ok) { say(msg, L(`ابدأ بالكلمة الأولى: ${Q.gloss[0][0]} = ${Q.gloss[0][1]}. هذه الكلمة تقول لك ماذا تفعل.`, `Start with the first words: ${Q.gloss[0][0]} = ${Q.gloss[0][1]}. They tell you what to do.`), 'no'); return; }
          say(msg, L('صحيح! ', 'Correct! ') + Q.gloss.map(g => g[0] + ' = ' + g[1]).join(' · '), 'ok');
          if (k < L13_ENQ.length - 1) { l13Later(ctx, () => { k++; msg.textContent = ''; show(); }, 1600); return; }
          list.hidden = false;
          say(msg, L('قرأت الأسئلة الست بالإنجليزية. الآن تعرف ماذا يطلب كل سؤال، قبل أن تكتب حرفاً.', 'You read all six questions in English. Now you know what each one asks, before you write a single letter.'), 'gold');
          ctx.done(el);
          l13Show(list);
        }));
      card.replaceChildren(h('div', { class: 'kicker' }, L('سؤال المهمة ', 'Task question ') + (k + 1) + ' / ' + L13_ENQ.length),
        h('div', { class: 'l13-gloss', dir: 'ltr' }, Q.gloss.map((g, i) => h('span', { class: 'l13-w' + (i ? '' : ' l13-lead') }, h('b', {}, g[0]), h('small', { dir: 'rtl' }, g[1])))),
        read, opts);
      replay(card, 'flip');
    };
    list.append(h('h3', { class: 'col-title' }, L('كلمات الأسئلة · احفظها', 'The question words · learn them')),
      ...[['What is the output?', 'ما الناتج؟'], ['Complete the table', 'أكمل الجدول'], ['Draw', 'ارسم'], ['Correct the error', 'صحّح الخطأ'], ['Step by step', 'خطوة بخطوة'], ['Convert to binary', 'حوِّل إلى النظام الثنائي']]
        .map(w => h('div', { class: 'l13-cmd' }, h('b', { class: 'ltr' }, w[0]), h('span', {}, w[1]))));
    root.append(card, msg, list);
    show();
  } });
