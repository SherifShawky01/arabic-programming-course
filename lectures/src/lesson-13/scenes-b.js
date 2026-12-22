/* ===== the six exam tasks. Each task is a runner: L13_RUN[id](ctx, { root, v, end(marks, el, msg) }).
   v = 0 is the version on the paper, v = 1 the fresh version the redo station uses. A part earns its marks only when it is right on the first try. ===== */
const L13_RUN = {};

/* the trace table: one column per variable, one row per step. Returns { el, row(label), cell(tr, c), set(tr, c, text, cls) } */
function l13Table(cols) {
  const body = h('tbody');
  const el = h('table', { class: 'l13-tt', dir: 'ltr' }, h('thead', {}, h('tr', {}, h('th', { class: 'l13-step' }, L('الخطوة', 'Step')), cols.map(c => h('th', {}, c)))), body);
  const cell = (tr, c) => tr.children[c + 1];
  return { el, cell,
    row(label) { const tr = h('tr', {}, h('td', { class: 'l13-step' }, label), cols.map(() => h('td'))); body.append(tr); return tr; },
    set(tr, c, text, cls) { const td = cell(tr, c); td.textContent = text; td.className = cls || ''; if (cls === 'l13-new') replay(td, 'l13-in'); } };
}
/* he fills a trace table one cell at a time.
   o = { code, cols, vars (leading columns that carry down to a new row), pre: { label, vals } (a first row already filled in),
         steps: [{ row: [ar, en] (starts a new row), line, c: column, v: value, o: wrong values to offer (none = he types the number),
                   q: [ar, en] + opts: [[[ar, en], right]] for a plain question, hint: [ar, en], ok: [ar, en] }],
         msg, end(clean, parts) }. Returns { el, ask } */
function l13Trace(ctx, o) {
  const code = l13Code(o.code), tb = l13Table(o.cols), ask = h('div', { class: 'l13-ask' }), cur = {};
  let k = 0, tr = null, clean = 0;
  if (o.pre) { tr = tb.row(L(...o.pre.label)); o.pre.vals.forEach((v, c) => { cur[c] = String(v); tb.set(tr, c, String(v), 'l13-old'); }); }
  const next = () => {
    if (!ctx.alive) return;
    if (k === o.steps.length) { code.mark(-1, 'l13-on'); ask.replaceChildren(); o.end(clean, o.steps.length); return; }
    const s = o.steps[k];
    let slip = false, locked = false;
    if (s.row) { tr = tb.row(L(...s.row)); for (let c = 0; c < o.vars; c++) if (cur[c] != null) tb.set(tr, c, cur[c], 'l13-old'); }
    code.mark(s.line, 'l13-on');
    if (s.c != null) { const td = tb.cell(tr, s.c); td.textContent = '?'; td.className = 'l13-q'; }
    tr.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
    const good = () => {
      if (locked) return;
      locked = true;
      if (!slip) clean++;
      if (s.c != null) { cur[s.c] = String(s.v); tb.set(tr, s.c, String(s.v), 'l13-new'); }
      say(o.msg, s.ok ? L(...s.ok) : L('صحيح!', 'Correct!'), 'ok');
      k++; l13Later(ctx, next, s.ok ? 1500 : 700);
    };
    const lit = h('div', { class: 'l13-lit', dir: 'ltr' }, o.code[s.line].trim());
    const q = h('p', { class: 'q-text' }, s.q ? l13Mix(L(...s.q)) : [L('ما قيمة ', 'What is '), h('bdi', { class: 'l13-en' }, o.cols[s.c]), L(' بعد هذا السطر؟', ' after this line?')]);
    if (s.opts || s.o) {
      const list = s.opts ? s.opts.map(x => [L(...x[0]), x[1]]) : [s.v].concat(s.o).sort((a, b) => a - b).map(x => [h('span', { class: 'ltr' }, x), x === s.v]);
      const box = options(list, ok => { if (ok) good(); else { slip = true; say(o.msg, L(...s.hint), 'no'); } });
      if (!s.opts) box.dir = 'ltr';
      ask.replaceChildren(lit, q, box);
    } else {
      ask.replaceChildren(lit, q, l13NumRow((v, inp) => {
        if (locked) return;
        if (v !== s.v) { if (!isNaN(v)) slip = true; Snd.play('bad'); replay(inp, 'shake'); say(o.msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : L(...s.hint), 'no'); return; }
        inp.disabled = true; inp.classList.add('l13-okd'); Snd.play('good'); good();
      }));
    }
  };
  const el = h('div', { class: 'l13-trace' }, code.el, tb.el);
  next();
  return { el, ask };
}

/* build a program by tapping lines: a line in the pool goes to the end of the program, a line in the program goes back.
   lines = { id: code with leading spaces for its indent }. Returns { pool, prog, seq, rows(), lock(), on(fn) } */
function l13Build(lines, order, max) {
  const seq = [], pool = h('div', { class: 'l13-pool', dir: 'ltr' }), prog = h('div', { class: 'l13-prog', dir: 'ltr' });
  let locked = false, change = () => {};
  const code = id => h('code', {}, l13Line(lines[id].trim()));
  const draw = () => {
    pool.replaceChildren(...order.filter(id => !seq.includes(id)).map(id => h('button', { class: 'l13-ln', type: 'button', onclick: () => {
      if (locked || seq.length >= max) return;
      seq.push(id); Snd.play('pick'); draw(); change();
    } }, code(id))));
    prog.replaceChildren(...seq.map((id, k) => h('button', { class: 'l13-ln l13-i' + lines[id].match(/^ */)[0].length / 2, type: 'button', onclick: () => {
      if (locked) return;
      seq.splice(k, 1); Snd.play('click'); draw(); change();
    } }, h('i', {}, k + 1), code(id))));
    if (!seq.length) prog.append(h('p', { class: 'hint', dir: 'auto' }, L('برنامجك فارغ. اضغط سطراً من السطور تحت لتضيفه.', 'Your program is empty. Tap one of the lines below to add it.')));
    if (seq.length >= max) pool.classList.add('l13-full'); else pool.classList.remove('l13-full');
  };
  draw();
  return { pool, prog, seq, rows: () => [...prog.querySelectorAll('.l13-ln')], lock() { locked = true; }, on(fn) { change = fn; } };
}

/* ---------- task 1: name the thinking tool in four short stories ---------- */
/* [english, arabic, meaning ar, meaning en] (lesson 9's names) */
const L13_TOOLS = [
  ['decomposition', 'التفكيك', 'تقسيم المهمة الكبيرة إلى مهام أصغر', 'breaking a big job into smaller jobs'],
  ['pattern recognition', 'التعرّف على النمط', 'إيجاد القاعدة التي تتكرر', 'finding the rule that repeats'],
  ['abstraction', 'التجريد', 'اختيار ما نُبقيه وإهمال الباقي', 'choosing what to keep and leaving out the rest'],
  ['algorithm', 'الخوارزمية', 'خطوات مرتبة ودقيقة', 'exact steps in order'],
];
/* [story ar, story en, the tool] for the paper (0) and for the redo (1) */
const L13_STORIES = [
  [
    ['مدرسة في بريدة تريد يوماً رياضياً. قسّم المدير العمل الكبير إلى ثلاث مهام صغيرة: الملعب، والجوائز، والجدول.', 'A school in Buraydah wants a sports day. The head teacher split the big job into three small jobs: the pitch, the prizes, and the timetable.', 0],
    ['خريطة الطريق من بريدة إلى الرياض في الجوال ترسم الطرق وأسماء المدن فقط، بلا أشجار ولا بيوت.', 'The map from Buraydah to Riyadh on the phone draws only the roads and the city names, with no trees and no houses.', 2],
    ['الأرقام: 3، 6، 9، 12. عرف فهد أن الرقم التالي 15، لأن كل رقم يزيد 3.', 'The numbers: 3, 6, 9, 12. Fahad knew the next number is 15, because each number is 3 more than the one before.', 1],
    ['كتب سعد لأخيه الصغير خطوات مرقّمة ودقيقة لشحن رصيد الجوال، بالترتيب، بلا كلمة غامضة.', 'Saad wrote his little brother numbered, exact steps for topping up phone credit, in order, with no vague word.', 3],
  ],
  [
    ['في لعبة على الجوال يتحرّك الوحش خطوتين إلى اليمين، ثم خطوة إلى اليسار، ثم يعيد ذلك دائماً. عرف عبدالله القاعدة، فصار يعرف أين سيقف الوحش بعد قليل.', 'In a phone game the monster moves two steps right, then one step left, and does it again and again. Abdullah found the rule, so he knows where the monster will stand next.', 1],
    ['كتب سلطان لجدّته خطوات دقيقة ومرتّبة لإرسال صورة في الواتساب: افتحي المحادثة، ثم اضغطي على المشبك، ثم اختاري الصورة، ثم اضغطي «إرسال».', 'Sultan wrote his grandmother exact steps, in order, for sending a photo on WhatsApp: open the chat, tap the paper clip, choose the photo, then tap “send”.', 3],
    ['أراد ناصر أن يحفظ سورة طويلة، فقسّمها إلى خمسة مقاطع صغيرة، يحفظ مقطعاً واحداً كل يوم.', 'Nasser wanted to learn a long surah by heart, so he split it into five short parts, one part a day.', 0],
    ['لافتة دورة المياه في المطار رسم بسيط لرجل: دائرة للرأس وجسم فقط، بلا وجه ولا ملابس ولا لون شعر. ومع ذلك يفهمها الجميع.', 'The toilet sign at the airport is a simple drawing of a man: a circle for the head and a body, with no face, no clothes and no hair colour. Even so, everyone understands it.', 2],
  ],
];
L13_RUN.t1 = (ctx, o) => {
  const ST = L13_STORIES[o.v], card = h('div', { class: 'panel q-card' }), msg = h('p', { class: 'say' });
  card.style.alignSelf = 'center';
  let k = 0, clean = 0;
  const show = () => {
    if (!ctx.alive) return;
    if (k === ST.length) { card.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L('أنهيت القصص الأربع.', 'You finished the four stories.'))); o.end(l13Marks(16, clean, ST.length), card, msg); return; }
    const s = ST[k];
    let slip = false;
    const box = options(L13_TOOLS.map((t, i) => [l13Term(t[1], t[0]), i === s[2]]), (ok, b) => {
      if (!ok) {
        slip = true;
        const t = L13_TOOLS[[...box.children].indexOf(b)];
        say(msg, L(`«${t[1]}» معناها: ${t[2]}. اقرأ القصة مرة أخرى: ماذا فعلوا؟`, `“${t[0]}” means ${t[3]}. Read the story again: what did they do?`), 'no');
        return;
      }
      if (!slip) clean++;
      const t = L13_TOOLS[s[2]];
      say(msg, L(`صحيح: ${t[1]} (${l13M(t[0])}) = ${t[2]}.`, `Correct: ${t[0]} = ${t[3]}.`), 'ok');
      k++; l13Later(ctx, show, 1500);
    });
    box.classList.add('l13-grid2');
    card.replaceChildren(h('div', { class: 'kicker' }, L('القصة ', 'Story ') + (k + 1) + ' / ' + ST.length), h('p', { class: 'q-text' }, L(s[0], s[1])),
      h('p', { class: 'hint' }, L('أيّ أداة تفكير استُخدمت؟', 'Which thinking tool was used?')), box);
    replay(card, 'flip');
  };
  o.root.append(card, msg);
  show();
};

/* ---------- task 2: draw a flowchart from a paragraph, by tapping the right symbol for each step ---------- */
/* steps = the order he draws in; '↩' = he taps where the arrow after `after` goes back to (the right answer is `back`) */
const L13_DRAW = [
  { para: ['نضع 0 في المجموع `total`، ونبدأ العدّاد `n` من 1. ما دام `n` أصغر من 5 أو يساويه: نضيف `n` إلى `total`، ثم نزيد `n` واحداً. في النهاية نطبع `total`.',
      'We put 0 in the sum, total, and start the counter n at 1. As long as n is less than or equal to 5: we add n to total, then add 1 to n. At the end we print total.'],
    rows: [
      { id: 's', t: 'oval', code: 'START', ph: true }, { t: 'arr' },
      { id: 'a', t: 'box', code: 'SET total ← 0', ph: true }, { t: 'arr' },
      { id: 'b', t: 'box', code: 'SET n ← 1', ph: true }, { t: 'arr' },
      { id: 'q', t: 'dia', code: 'n <= 5 ?', ph: true, side: { drop: true, lab: ['لا ↓', 'No ↓'] } },
      { t: 'arr', ar: 'نعم ↓', en: 'Yes ↓' },
      { id: 'c', t: 'box', code: 'SET total ← total + n', ph: true }, { t: 'arr' },
      { id: 'd', t: 'box', code: 'SET n ← n + 1', ph: true },
      { t: 'arr', ar: '', en: '', ret: true },
      { t: 'arr', ar: '', en: '', side: { t: 'arr', ar: '↘', en: '↙' } },
      { id: 'o', t: 'para', code: 'OUTPUT total', ph: true }, { t: 'arr' },
      { id: 'e', t: 'oval', code: 'END', ph: true },
    ],
    rail: [11, 5], pipe: [7, 11], steps: ['s', 'a', 'b', 'q', 'c', 'd', '↩', 'o', 'e'], after: 'd', back: 'q', pickable: ['s', 'a', 'b', 'q', 'c', 'd'] },
  { para: ['نبدأ العدّاد `count` من 3. ما دام `count` أكبر من 0: نطبع `count`، ثم ننقص `count` واحداً. في النهاية نطبع `"Go"`.',
      'We start the counter, count, at 3. As long as count is more than 0: we print count, then take 1 off count. At the end we print "Go".'],
    rows: [
      { id: 's', t: 'oval', code: 'START', ph: true }, { t: 'arr' },
      { id: 'a', t: 'box', code: 'SET count ← 3', ph: true }, { t: 'arr' },
      { id: 'q', t: 'dia', code: 'count > 0 ?', ph: true, side: { drop: true, lab: ['لا ↓', 'No ↓'] } },
      { t: 'arr', ar: 'نعم ↓', en: 'Yes ↓' },
      { id: 'c', t: 'para', code: 'OUTPUT count', ph: true }, { t: 'arr' },
      { id: 'd', t: 'box', code: 'SET count ← count - 1', ph: true },
      { t: 'arr', ar: '', en: '', ret: true },
      { t: 'arr', ar: '', en: '', side: { t: 'arr', ar: '↘', en: '↙' } },
      { id: 'o', t: 'para', code: 'OUTPUT "Go"', ph: true }, { t: 'arr' },
      { id: 'e', t: 'oval', code: 'END', ph: true },
    ],
    rail: [9, 3], pipe: [5, 9], steps: ['s', 'a', 'q', 'c', 'd', '↩', 'o', 'e'], after: 'd', back: 'q', pickable: ['s', 'a', 'q', 'c', 'd'] },
];
/* why a line takes its symbol (shown after a wrong tap), and the praise for a right one */
const L13_WHY = {
  oval: ['START و END هما البداية والنهاية. رمزهما البيضاوي (terminator).', 'START and END are the start and the end. Their symbol is the oval (terminator).'],
  box: ['SET يضع قيمة في متغيّر: هذه عملية. رمز العملية (process) هو المستطيل.', 'SET puts a value in a variable: that is a process. The process symbol is the rectangle.'],
  dia: ['هنا سؤال جوابه نعم أو لا. رمز القرار (decision) هو المعيّن.', 'Here is a yes-or-no question. The decision symbol is the diamond.'],
  para: ['OUTPUT يعرض شيئاً على الشاشة، و INPUT يقرأ من المستخدم. رمزهما متوازي الأضلاع.', 'OUTPUT shows something on the screen, and INPUT reads from the user. Their symbol is the parallelogram.'],
};
const L13_OKS = {
  oval: ['صحيح: البداية والنهاية في البيضاوي.', 'Correct: the start and the end go in the oval.'],
  box: ['صحيح: العملية في المستطيل.', 'Correct: a process goes in the rectangle.'],
  dia: ['صحيح: السؤال في المعيّن، رمز القرار. يخرج منه طريقان: نعم و لا.', 'Correct: the question goes in the diamond, the decision symbol. Two paths leave it: yes and no.'],
  para: ['صحيح: الإدخال والإخراج في متوازي الأضلاع.', 'Correct: input and output go in the parallelogram.'],
};
L13_RUN.t2 = (ctx, o) => {
  const D = L13_DRAW[o.v], F = l13Flow(D.rows), T = {}, C = {};
  D.rows.forEach(r => [r, r.side].forEach(x => { if (x && x.id) { T[x.id] = x.t; C[x.id] = x.code; } }));
  F.pipe(...D.pipe);
  const ask = h('div', { class: 'l13-ask' }), msg = h('p', { class: 'say' });
  let k = 0, clean = 0;
  const next = () => {
    if (!ctx.alive) return;
    let slip = false;
    if (k === D.steps.length) {
      F.run(null);
      ask.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L('المخطط كامل: كل خطوة في رمزها، وسهم يرجع إلى أعلى.', 'The flowchart is complete: every step in its symbol, and an arrow that goes back up.')));
      l13Later(ctx, () => o.end(l13Marks(16, clean, D.steps.length), F.el, msg), 1300);
      return;
    }
    const id = D.steps[k], kick = h('div', { class: 'kicker' }, (k + 1) + ' / ' + D.steps.length);
    if (id === '↩') {
      F.run(null);
      ask.replaceChildren(kick, h('p', { class: 'q-text' }, L('بعد ', 'After '), l13C(C[D.after]), L(' يرجع سهم إلى أعلى. اضغط في المخطط الرمز الذي يرجع إليه.', ' an arrow goes back up. Tap the symbol in the chart that it goes back to.')));
      F.pick(D.pickable, (pid, el) => {
        if (pid !== D.back) {
          slip = true; replay(el, 'shake'); Snd.play('bad');
          /* above the diamond: the counter is set back to its start, so the loop starts over for ever; below it: the question is skipped */
          const above = D.pickable.indexOf(pid) < D.pickable.indexOf(D.back);
          say(msg, above ? L('لو رجع السهم إلى هنا لرجع العدّاد إلى أول قيمة له في كل دورة، فلن تنتهي الحلقة أبداً. السهم يرجع إلى السؤال: هل نكمل؟', 'If the arrow came back here, the counter would go back to its first value on every round, so the loop would never end. The arrow goes back to the question: do we carry on?')
            : L('لو رجع السهم إلى هنا لما سألت الحلقة سؤالها من جديد. السهم يرجع إلى السؤال: هل نكمل؟', 'If the arrow came back here, the loop would never ask its question again. The arrow goes back to the question: do we carry on?'), 'no');
          return;
        }
        F.pick(null); F.rail(...D.rail); Snd.play('good');
        say(msg, L('صحيح: السهم يرجع إلى المعيّن، فتسأل الحلقة سؤالها مرة أخرى. سهم يرجع إلى أعلى = حلقة تكرار (loop).', 'Correct: the arrow goes back to the diamond, so the loop asks its question again. An arrow going back up = a loop (حلقة تكرار).'), 'ok');
        if (!slip) clean++;
        k++; l13Later(ctx, next, 1400);
      });
      return;
    }
    F.run(id);
    F.n[id].scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'center' });
    ask.replaceChildren(kick, h('p', { class: 'q-text' }, l13C(C[id]), L(' في أيّ رمز نرسمه؟', ' goes in which symbol?')), l13Shapes((s, b) => {
      if (s !== T[id]) { slip = true; replay(b, 'shake'); Snd.play('bad'); say(msg, L(...L13_WHY[T[id]]), 'no'); return; }
      F.reveal(id); Snd.play('good'); say(msg, L(...L13_OKS[s]), 'ok');
      if (!slip) clean++;
      k++; next();
    }));
  };
  o.root.append(h('div', { class: 'panel l13-parabox' },h('div', { class: 'kicker' }, L('الفقرة', 'The paragraph')), h('p', {}, l13Mix(L(...D.para)))), F.el, h('div', { class: 'l13-ctl' }, ask, msg));
  next();
};

/* ---------- task 3: write the pseudocode of a given flowchart, by tapping lines in order ---------- */
const L13_CODE = [
  { mission: ['كاميرا ساهر تقرأ سرعة السيارة. `slow down` معناها «خفّف السرعة»، و `ok` معناها «تمام». اكتب الشيفرة الزائفة لهذا المخطط، خطوة بخطوة.', 'A Saher speed camera reads a car’s speed. `slow down` means «خفّف السرعة», and `ok` means «تمام». Write the pseudocode for this flowchart, step by step.'],
    rows: [
      { id: 'start', t: 'oval', code: 'START' }, { t: 'arr' },
      { id: 'in', t: 'para', code: 'INPUT speed' }, { t: 'arr' },
      { id: 'q', t: 'dia', code: 'speed > 120 ?', side: { id: 'y', t: 'para', code: 'OUTPUT "slow down"', drop: true, lab: ['نعم ←', 'Yes →'] } },
      { t: 'arr', ar: 'لا ↓', en: 'No ↓' },
      { id: 'n', t: 'para', code: 'OUTPUT "ok"' },
      { t: 'arr', side: { t: 'arr', ar: '↘', en: '↙' } },
      { id: 'end', t: 'oval', code: 'END' },
    ], pipe: [5, 6],
    lines: { a: 'START', b: 'INPUT speed', c: 'IF speed > 120 THEN', d: '  OUTPUT "slow down"', e: 'ELSE', f: '  OUTPUT "ok"', g: 'ENDIF', h: 'END', x1: 'WHILE speed > 120', x2: 'OUTPUT speed', x3: 'SET speed ← 120' },
    ans: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] },
  { mission: ['الجوال يقرأ نسبة البطارية. `charge` معناها «اشحن»، و `ok` معناها «تمام». اكتب الشيفرة الزائفة لهذا المخطط، خطوة بخطوة.', 'The phone reads the battery level. `charge` means «اشحن», and `ok` means «تمام». Write the pseudocode for this flowchart, step by step.'],
    rows: [
      { id: 'start', t: 'oval', code: 'START' }, { t: 'arr' },
      { id: 'in', t: 'para', code: 'INPUT battery' }, { t: 'arr' },
      { id: 'q', t: 'dia', code: 'battery < 20 ?', side: { id: 'y', t: 'para', code: 'OUTPUT "charge"', drop: true, lab: ['نعم ←', 'Yes →'] } },
      { t: 'arr', ar: 'لا ↓', en: 'No ↓' },
      { id: 'n', t: 'para', code: 'OUTPUT "ok"' },
      { t: 'arr', side: { t: 'arr', ar: '↘', en: '↙' } },
      { id: 'end', t: 'oval', code: 'END' },
    ], pipe: [5, 6],
    lines: { a: 'START', b: 'INPUT battery', c: 'IF battery < 20 THEN', d: '  OUTPUT "charge"', e: 'ELSE', f: '  OUTPUT "ok"', g: 'ENDIF', h: 'END', x1: 'WHILE battery < 20', x2: 'OUTPUT battery', x3: 'SET battery ← 20' },
    ans: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] },
];
L13_RUN.t3 = (ctx, o) => {
  const D = L13_CODE[o.v], F = l13Flow(D.rows), msg = h('p', { class: 'say' }), n = D.ans.length;
  F.pipe(...D.pipe);
  let order = shuffle(Object.keys(D.lines));
  while (order.slice(0, n).join() === D.ans.join()) order = shuffle(Object.keys(D.lines));
  const B = l13Build(D.lines, order, n);
  let first = null;
  const chk = h('button', { class: 'btn l13-check', type: 'button', disabled: true, onclick: () => {
    const rows = B.rows();
    let good = 0;
    rows.forEach((r, i) => { const ok = B.seq[i] === D.ans[i]; if (ok) good++; r.classList.add(ok ? 'l13-okd' : 'l13-bad'); });
    if (first == null) first = good;
    if (good === n) {
      B.lock(); chk.disabled = true; Snd.play('good'); FX.burst(...center(B.prog), 16);
      say(msg, L('صحيح! المعيّن بلا سهم راجع صار IF … THEN، والطريق الآخر ELSE، ثم ENDIF يغلقه.', 'Correct! The diamond with no arrow back became IF … THEN, the other path ELSE, and ENDIF closes it.'), 'ok');
      l13Later(ctx, () => o.end(l13Marks(16, first, n), B.prog, msg), 1500);
      return;
    }
    Snd.play('bad');
    say(msg, L(`${good} من ${n} في مكانها (الخضراء). اضغط أول سطر أحمر وما بعده لتعيدها، ثم أكمل بالترتيب. امشِ على المخطط من البداية.`, `${good} of ${n} are in place (the green ones). Tap the first red line and the ones after it to send them back, then carry on in order. Walk the chart from the start.`), 'no');
  } }, L('تحقّق من الشيفرة ✓', 'Check the pseudocode ✓'));
  B.on(() => { chk.disabled = B.seq.length < n; });
  o.root.append(h('p', { class: 'mission l13-mission' }, l13Mix(L(...D.mission))), F.el,
    h('div', { class: 'panel l13-build' }, h('h3', { class: 'col-title' }, L('برنامجك بالترتيب: اضغط سطراً لتزيله', 'Your program, in order: tap a line to remove it')), B.prog),
    h('div', { class: 'panel l13-build' }, h('h3', { class: 'col-title' }, L(`السطور: اضغط لتضيف (تحتاج ${n} فقط)`, `The lines: tap to add (you need only ${n})`)), B.pool),
    h('div', { class: 'row' }, chk), msg);
};

/* ---------- task 4: complete the trace table, then the output ---------- */
const L13_TRACE = [
  { code: ['SET total ← 0', 'SET n ← 1', 'WHILE n < 8', '  SET total ← total + n', '  SET n ← n + 2', 'ENDWHILE', 'OUTPUT total'],
    cols: ['total', 'n', 'OUTPUT'], vars: 2, pre: { label: ['البداية', 'Start'], vals: [0, 1] },
    steps: [
      { row: ['الدورة 1', 'Round 1'], line: 3, c: 0, v: 1, o: [0, 2], hint: ['احسب الطرف الأيمن أولاً: total القديم 0، و n الآن 1.', 'Work out the right side first: the old total is 0, and n is 1.'] },
      { line: 4, c: 1, v: 3, o: [2, 4], hint: ['n يزيد 2 في كل دورة، وكان 1.', 'n goes up by 2 each round, and it was 1.'] },
      { row: ['الدورة 2', 'Round 2'], line: 3, c: 0, v: 4, o: [3, 5], hint: ['total القديم 1، و n الآن 3. اجمعهما.', 'The old total is 1, and n is 3. Add them.'] },
      { line: 4, c: 1, v: 5, o: [4, 6], hint: ['n كان 3، ويزيد 2.', 'n was 3, and it goes up by 2.'] },
      { row: ['الدورة 3', 'Round 3'], line: 3, c: 0, v: 9, o: [8, 10], hint: ['total القديم 4، و n الآن 5. اجمعهما.', 'The old total is 4, and n is 5. Add them.'] },
      { line: 4, c: 1, v: 7, o: [6, 8], hint: ['n كان 5، ويزيد 2.', 'n was 5, and it goes up by 2.'] },
      { row: ['الدورة 4', 'Round 4'], line: 3, c: 0, v: 16, o: [15, 17], hint: ['total القديم 9، و n الآن 7. اجمعهما.', 'The old total is 9, and n is 7. Add them.'] },
      { line: 4, c: 1, v: 9, o: [8, 10], hint: ['n كان 7، ويزيد 2.', 'n was 7, and it goes up by 2.'] },
      { line: 2, q: ['`n` صار 9. هل `9 < 8`؟', 'n is now 9. Is `9 < 8`?'], opts: [[['لا، نخرج من الحلقة', 'No, we leave the loop'], true], [['نعم، ندخل دورة خامسة', 'Yes, we start a fifth round'], false]],
        hint: ['9 أكبر من 8، فليست أقل منه.', '9 is bigger than 8, so it is not less than 8.'], ok: ['صحيح: الجواب لا، فتتوقف الحلقة. الرقم 9 لا يُجمع.', 'Correct: the answer is no, so the loop stops. The 9 is never added.'] },
      { row: ['النهاية', 'End'], line: 6, c: 2, v: 16, q: ['ما الناتج؟ ماذا يظهر على الشاشة؟ اكتبه.', 'What is the output? What appears on the screen? Type it.'],
        hint: ['`OUTPUT total` يعرض آخر قيمة في عمود `total`.', '`OUTPUT total` shows the last value in the total column.'], ok: ['الناتج 16، لأن 1 + 3 + 5 + 7 = 16.', 'The output is 16, because 1 + 3 + 5 + 7 = 16.'] },
    ] },
  { code: ['SET total ← 0', 'SET n ← 2', 'WHILE n <= 6', '  SET total ← total + n', '  SET n ← n + 2', 'ENDWHILE', 'OUTPUT total'],
    cols: ['total', 'n', 'OUTPUT'], vars: 2, pre: { label: ['البداية', 'Start'], vals: [0, 2] },
    steps: [
      { row: ['الدورة 1', 'Round 1'], line: 3, c: 0, v: 2, o: [0, 4], hint: ['احسب الطرف الأيمن أولاً: total القديم 0، و n الآن 2.', 'Work out the right side first: the old total is 0, and n is 2.'] },
      { line: 4, c: 1, v: 4, o: [3, 5], hint: ['n يزيد 2 في كل دورة، وكان 2.', 'n goes up by 2 each round, and it was 2.'] },
      { row: ['الدورة 2', 'Round 2'], line: 3, c: 0, v: 6, o: [4, 8], hint: ['total القديم 2، و n الآن 4. اجمعهما.', 'The old total is 2, and n is 4. Add them.'] },
      { line: 4, c: 1, v: 6, o: [5, 7], hint: ['n كان 4، ويزيد 2.', 'n was 4, and it goes up by 2.'] },
      { row: ['الدورة 3', 'Round 3'], line: 3, c: 0, v: 12, o: [10, 11], hint: ['total القديم 6، و n الآن 6. اجمعهما.', 'The old total is 6, and n is 6. Add them.'] },
      { line: 4, c: 1, v: 8, o: [7, 9], hint: ['n كان 6، ويزيد 2.', 'n was 6, and it goes up by 2.'] },
      { line: 2, q: ['`n` صار 8. هل `8 <= 6`؟', 'n is now 8. Is `8 <= 6`?'], opts: [[['لا، نخرج من الحلقة', 'No, we leave the loop'], true], [['نعم، ندخل دورة رابعة', 'Yes, we start a fourth round'], false]],
        hint: ['8 أكبر من 6، فليست أصغر منه ولا تساويه.', '8 is bigger than 6, so it is neither less than 6 nor equal to it.'], ok: ['صحيح: الجواب لا، فتتوقف الحلقة. الرقم 8 لا يُجمع.', 'Correct: the answer is no, so the loop stops. The 8 is never added.'] },
      { row: ['النهاية', 'End'], line: 6, c: 2, v: 12, q: ['ما الناتج؟ ماذا يظهر على الشاشة؟ اكتبه.', 'What is the output? What appears on the screen? Type it.'],
        hint: ['`OUTPUT total` يعرض آخر قيمة في عمود `total`.', '`OUTPUT total` shows the last value in the total column.'], ok: ['الناتج 12، لأن 2 + 4 + 6 = 12.', 'The output is 12, because 2 + 4 + 6 = 12.'] },
    ] },
];
L13_RUN.t4 = (ctx, o) => {
  const D = L13_TRACE[o.v], msg = h('p', { class: 'say' });
  const T = l13Trace(ctx, Object.assign({}, D, { msg, end: (clean, parts) => l13Later(ctx, () => o.end(l13Marks(18, clean, parts), T.el, msg), 1200) }));
  o.root.append(h('p', { class: 'mission l13-mission' }, L('أكمل الجدول (complete the table): نفّذ الكود سطراً سطراً. ثم: ما الناتج (what is the output)؟', 'Complete the table (أكمل الجدول): run the code line by line. Then: what is the output (ما الناتج)?')),
    T.el, h('div', { class: 'l13-ctl' }, T.ask, msg));
};

/* ---------- task 5: find and correct the error (a wrong comparison sign, then a line that is missing) ---------- */
const L13_FIX = [
  [
    { goal: ['المطلوب أن يظهر مجموع ' + l13M('1 + 2 + 3 + 4 = 10') + '. لكن الشاشة تُظهر 6. اضغط السطر الخاطئ.', 'It should show the sum 1 + 2 + 3 + 4 = 10. But the screen shows 6. Tap the wrong line.'],
      code: ['SET total ← 0', 'SET n ← 1', 'WHILE n < 4', '  SET total ← total + n', '  SET n ← n + 1', 'ENDWHILE', 'OUTPUT total'], bad: 2,
      found: ['وجدته! حين يصير n يساوي 4 تسأل الحلقة: هل ' + l13M('4 < 4') + '؟ لا، فتتوقف قبل أن تجمع 4.', 'Found it! When n becomes 4 the loop asks: is 4 < 4? No, so it stops before adding 4.'],
      fixes: [['WHILE n <= 4', true], ['WHILE n > 4', false, ['n يبدأ من 1، و 1 ليس أكبر من 4: الحلقة لن تعمل أبداً، والناتج 0.', 'n starts at 1, and 1 is not more than 4: the loop never runs, and the output is 0.']],
        ['WHILE n <= 3', false, ['هذا يجمع 1 و 2 و 3 فقط: الناتج 6 مرة أخرى.', 'This only adds 1, 2 and 3: the output is 6 again.']]],
      fixed: ['صحيح: ' + l13M('n <= 4') + ' يُدخل الرقم 4 أيضاً. الناتج الآن 10 ✓', 'Correct: n <= 4 lets the 4 in too. The output is now 10 ✓'] },
    { goal: ['المطلوب أن يظهر 3 ثم 2 ثم 1، ثم يتوقف. لكن الشاشة تُظهر ' + l13M('3 3 3 3 …') + ' ولا تتوقف أبداً.', 'It should show 3, then 2, then 1, then stop. But the screen shows 3 3 3 3 … and never stops.'],
      code: ['SET count ← 3', 'WHILE count > 0', '  OUTPUT count', 'ENDWHILE'], at: 3,
      why: [[['لأن count لا يتغيّر داخل الحلقة، فجواب سؤالها «نعم» دائماً', 'Because count never changes inside the loop, so the answer to its question is always “yes”'], true],
        [['لأن OUTPUT يجب أن يكون قبل WHILE', 'Because OUTPUT must come before WHILE'], false], [['لأن الرقم 3 كبير جداً', 'Because the number 3 is too big'], false]],
      whyHint: ['تتبّعها: count = 3. هل ' + l13M('3 > 0') + '؟ نعم. نعرض 3. نرجع إلى السؤال… هل تغيّر count؟', 'Trace it: count = 3. Is 3 > 0? Yes. Show 3. Back to the question… did count change?'],
      missQ: ['أيّ سطر ينقص داخل الحلقة، بعد `OUTPUT count`؟', 'Which line is missing inside the loop, after `OUTPUT count`?'],
      miss: [['  SET count ← count - 1', true], ['  SET count ← 3', false, ['هذا يعيد count إلى 3 في كل دورة: الحلقة ما زالت لا تنتهي.', 'This puts count back to 3 on every round: the loop still never ends.']],
        ['  INPUT count', false, ['INPUT يطلب رقماً من المستخدم. نريد أن ينقص count وحده في كل دورة.', 'INPUT asks the user for a number. We want count to go down by itself on every round.']]],
      done: ['صحيح: العدّاد ينقص في كل دورة حتى يصير 0، فتتوقف الحلقة. الشاشة: ' + l13M('3 2 1') + ' ✓', 'Correct: the counter goes down every round until it is 0, and the loop stops. The screen: 3 2 1 ✓'] },
  ],
  [
    { goal: ['المطلوب أن يظهر مجموع ' + l13M('1 + 2 + 3 = 6') + '. لكن الشاشة تُظهر 3. اضغط السطر الخاطئ.', 'It should show the sum 1 + 2 + 3 = 6. But the screen shows 3. Tap the wrong line.'],
      code: ['SET total ← 0', 'SET n ← 1', 'WHILE n < 3', '  SET total ← total + n', '  SET n ← n + 1', 'ENDWHILE', 'OUTPUT total'], bad: 2,
      found: ['وجدته! حين يصير n يساوي 3 تسأل الحلقة: هل ' + l13M('3 < 3') + '؟ لا، فتتوقف قبل أن تجمع 3.', 'Found it! When n becomes 3 the loop asks: is 3 < 3? No, so it stops before adding 3.'],
      fixes: [['WHILE n <= 3', true], ['WHILE n > 3', false, ['n يبدأ من 1، و 1 ليس أكبر من 3: الحلقة لن تعمل أبداً، والناتج 0.', 'n starts at 1, and 1 is not more than 3: the loop never runs, and the output is 0.']],
        ['WHILE n <= 2', false, ['هذا يجمع 1 و 2 فقط: الناتج 3 مرة أخرى.', 'This only adds 1 and 2: the output is 3 again.']]],
      fixed: ['صحيح: ' + l13M('n <= 3') + ' يُدخل الرقم 3 أيضاً. الناتج الآن 6 ✓', 'Correct: n <= 3 lets the 3 in too. The output is now 6 ✓'] },
    { goal: ['المطلوب مجموع ' + l13M('1 + 2 + 3 = 6') + '. لكن البرنامج يدور ولا يتوقف أبداً.', 'It should show the sum 1 + 2 + 3 = 6. But the program goes round and never stops.'],
      code: ['SET total ← 0', 'SET n ← 1', 'WHILE n <= 3', '  SET total ← total + n', 'ENDWHILE', 'OUTPUT total'], at: 4,
      why: [[['لأن n لا يتغيّر داخل الحلقة، فجواب سؤالها «نعم» دائماً', 'Because n never changes inside the loop, so the answer to its question is always “yes”'], true],
        [['لأن total يبدأ من 0', 'Because total starts at 0'], false], [['لأن OUTPUT في آخر البرنامج', 'Because OUTPUT is at the end of the program'], false]],
      whyHint: ['تتبّعها: n = 1. هل ' + l13M('1 <= 3') + '؟ نعم. نجمع. نرجع إلى السؤال… هل تغيّر n؟', 'Trace it: n = 1. Is 1 <= 3? Yes. Add. Back to the question… did n change?'],
      missQ: ['أيّ سطر ينقص داخل الحلقة، بعد `SET total ← total + n`؟', 'Which line is missing inside the loop, after `SET total ← total + n`?'],
      miss: [['  SET n ← n + 1', true], ['  SET total ← 0', false, ['هذا يمحو المجموع في كل دورة، و n ما زال لا يتغيّر.', 'This wipes the sum on every round, and n still never changes.']],
        ['  INPUT n', false, ['INPUT يطلب رقماً من المستخدم. نريد أن يزيد n وحده في كل دورة.', 'INPUT asks the user for a number. We want n to go up by itself on every round.']]],
      done: ['صحيح: n يزيد في كل دورة حتى يصير 4، فتتوقف الحلقة. الناتج 6 ✓', 'Correct: n goes up every round until it is 4, and the loop stops. The output is 6 ✓'] },
  ],
];
L13_RUN.t5 = (ctx, o) => {
  const [A, B] = L13_FIX[o.v], stage = h('div', { class: 'l13-fix' }), msg = h('p', { class: 'say' });
  let clean = 0;
  /* a question whose options are lines of code (strings) or Arabic sentences ([ar, en] pairs); opt = [label, right, hint] */
  const pickOne = (q, list, hint, ok) => {
    let slip = false;
    const L2 = shuffle(list);
    const box = options(L2.map(x => [typeof x[0] === 'string' ? l13C(x[0].trim()) : L(...x[0]), x[1]]), (right, b) => {
      if (!right) { slip = true; say(msg, L(...(L2[[...box.children].indexOf(b)][2] || hint)), 'no'); return; }
      if (!slip) clean++;
      ok();
    });
    return [h('p', { class: 'q-text' }, l13Mix(L(...q))), box];
  };
  const partB = () => {
    const code = l13Code(B.code), ask = h('div', { class: 'q-wrap' });
    stage.replaceChildren(h('div', { class: 'kicker' }, L('الخطأ 2 من 2', 'Error 2 of 2')), h('p', { class: 'mission l13-mission' }, L(...B.goal)), code.el, ask);
    ask.append(...pickOne(['لماذا لا تتوقف الحلقة؟', 'Why does the loop never stop?'], B.why, B.whyHint, () => {
      say(msg, L('صحيح: شيء يجب أن يتغيّر داخل الحلقة حتى يصير جوابها «لا».', 'Correct: something must change inside the loop so that its answer becomes “no”.'), 'ok');
      l13Later(ctx, () => {
        ask.replaceChildren(...pickOne(B.missQ, B.miss, B.whyHint, () => {
          const right = B.miss.find(x => x[1])[0];
          code.insert(B.at, right, 'l13-fixed'); Snd.play('good');
          say(msg, L(...B.done), 'ok');
          ask.replaceChildren();
          l13Later(ctx, () => o.end(clean * 4, code.el, msg), 1500);
        }));
        l13Show(ask);
      }, 1400);
    }));
  };
  const partA = () => {
    let slip = false, found = false;
    const ask = h('div', { class: 'q-wrap' });
    const code = l13Code(A.code, (i, b) => {
      if (found) return;
      if (i !== A.bad) { slip = true; replay(b, 'shake'); Snd.play('bad'); say(msg, L('هذا السطر سليم. الناتج ناقص رقماً واحداً: أيّ سطر يقرّر متى تتوقف الحلقة؟', 'This line is fine. The output is one number short: which line decides when the loop stops?'), 'no'); return; }
      found = true; if (!slip) clean++;
      b.classList.add('l13-bad'); Snd.play('good'); say(msg, L(...A.found), 'ok');
      ask.replaceChildren(...pickOne(['اختر السطر الصحيح مكانه:', 'Choose the right line to put in its place:'], A.fixes, A.found, () => {
        code.set(A.bad, A.fixes.find(x => x[1])[0], 'l13-fixed'); Snd.play('good'); say(msg, L(...A.fixed), 'ok');
        ask.replaceChildren();
        l13Later(ctx, () => { msg.textContent = ''; partB(); }, 1800);
      }));
      l13Show(ask);
    });
    stage.replaceChildren(h('div', { class: 'kicker' }, L('الخطأ 1 من 2', 'Error 1 of 2')), h('p', { class: 'mission l13-mission' }, L(...A.goal)), code.el, ask);
  };
  o.root.append(stage, msg);
  partA();
};

/* ---------- task 6: two numbers to binary with the bulbs, then lesson 4's truth table ---------- */
/* rows = [weekday, holiday] for each row of the truth table */
const L13_BIN = [{ nums: [21, 14], rows: [[1, 0], [1, 1], [0, 0], [0, 1]] }, { nums: [27, 11], rows: [[0, 1], [1, 0], [0, 0], [1, 1]] }];
L13_RUN.t6 = (ctx, o) => {
  const D = L13_BIN[o.v], V = [16, 8, 4, 2, 1], stage = h('div', { class: 'q-wrap l13-bin' }), msg = h('p', { class: 'say' });
  let clean = 0;
  const yn = x => (x ? L('نعم ✓', 'Yes ✓') : L('لا ✗', 'No ✗'));
  const table = () => {
    const body = h('tbody'), ask = h('div', { class: 'l13-ask' });
    const trs = D.rows.map(r => h('tr', {}, h('td', {}, yn(r[0])), h('td', {}, yn(r[1])), h('td', { class: 'l13-res' }, '?')));
    body.append(...trs);
    let r = 0;
    const show = () => {
      if (!ctx.alive) return;
      trs.forEach((t, i) => t.classList.toggle('l13-cur', i === r));
      if (r === D.rows.length) {
        ask.replaceChildren();
        say(msg, L('يرنّ في حالة واحدة فقط من أربع: يوم دوام وليس إجازة. AND تحتاج الشرطين معاً، و NOT تقلب الجواب.', 'It rings in only one case out of four: a weekday that is not a holiday. AND needs both conditions, and NOT flips the answer.'), 'ok');
        l13Later(ctx, () => o.end(clean * 3, stage, msg), 1800);
        return;
      }
      const [work, hol] = D.rows[r], want = !!(work && !hol);
      let slip = false, locked = false;
      const pick = (ans, b) => {
        if (locked) return;
        if (ans !== want) {
          slip = true; replay(b, 'shake'); Snd.play('bad');
          say(msg, want ? L('يوم دوام، وليس إجازة: الشرط الأول نعم، و NOT إجازة نعم. AND تحقّق.', 'A weekday, and not a holiday: the first condition is yes, and NOT holiday is yes. AND is met.')
            : hol && work ? L('اليوم إجازة، فصارت NOT إجازة «لا». و AND تحتاج الشرطين معاً.', 'Today is a holiday, so NOT holiday is “no”. And AND needs both conditions.')
              : L('ليس يوم دوام، فالشرط الأول «لا». و AND تحتاج الشرطين معاً.', 'It is not a weekday, so the first condition is “no”. And AND needs both conditions.'), 'no');
          return;
        }
        locked = true; if (!slip) clean++;
        const cell = trs[r].lastChild;
        cell.textContent = want ? L('🔔 يرنّ', '🔔 rings') : L('🔕 لا يرنّ', '🔕 silent'); cell.className = 'l13-res ' + (want ? 'l13-rings' : 'l13-silent'); replay(cell, 'l13-in');
        Snd.play('good'); say(msg, L('صحيح!', 'Correct!'), 'ok');
        r++; l13Later(ctx, show, 800);
      };
      ask.replaceChildren(h('p', { class: 'q-text' }, L(`الصف ${r + 1}: هل يرنّ المنبّه؟`, `Row ${r + 1}: does the alarm ring?`)),
        h('div', { class: 'row' }, l13Btn(L('🔔 يرنّ', '🔔 It rings'), e => pick(true, e.currentTarget), 'l13-ring'), l13Btn(L('🔕 لا يرنّ', '🔕 It stays silent'), e => pick(false, e.currentTarget), 'ghost l13-quiet')));
    };
    stage.replaceChildren(h('div', { class: 'kicker' }, L('الجزء 2: جدول الصواب (truth table)', 'Part 2: the truth table (جدول الصواب)')),
      h('p', { class: 'q-text l13-rule' }, l13Mix(L('المنبّه يرنّ إذا كان اليوم يوم دوام `AND NOT` إجازة.', 'The alarm rings if today is a weekday `AND NOT` a holiday.'))),
      h('p', { class: 'hint' }, L('يوم الدوام: يوم عادي فيه عمل أو مدرسة. والإجازة: يوم لا دوام فيه.', 'A weekday is a normal day of work or study; a holiday is a day off.')),
      h('table', { class: 'l13-truth' }, h('thead', {}, h('tr', {}, h('th', {}, L('يوم دوام؟', 'Weekday?')), h('th', {}, L('إجازة؟', 'Holiday?')), h('th', {}, L('المنبّه', 'The alarm')))), body), ask);
    show();
    l13Show(stage);
  };
  const binary = k => {
    const target = D.nums[k], bits = V.map(() => 0);
    let slip = false, done = false;
    const line = h('div', { class: 'bin-total small l13-bits' }, '00000');
    const bulbs = h('div', { class: 'bulbs l13-bulbs' }, V.map((v, i) => h('button', { class: 'bulb', type: 'button', 'aria-label': String(v), onclick: e => {
      if (done) return;
      const b = e.currentTarget; bits[i] ^= 1; b.classList.toggle('on', !!bits[i]); b.lastChild.textContent = bits[i];
      Snd.play(bits[i] ? 'pick' : 'click'); line.textContent = bits.join('');
    } }, h('span', { class: 'bulb-v' }, v), h('span', { class: 'bulb-g' }), h('span', { class: 'bulb-b' }, 0))));
    const chk = l13Btn(L('تحقّق ✓', 'Check ✓'), () => {
      if (done) return;
      const s = V.reduce((a, v, i) => a + v * bits[i], 0);
      if (s !== target) { slip = true; Snd.play('bad'); say(msg, L(`مصابيحك تساوي ${s}، والمطلوب ${target}. ابدأ من المصباح الأكبر واسأل: هل يدخل في الرقم؟`, `Your bulbs add up to ${s}, and ${target} is wanted. Start from the biggest bulb and ask: does it fit in the number?`), 'no'); return; }
      done = true; if (!slip) clean++;
      chk.disabled = true; Snd.play('good'); line.textContent = target + ' = ' + bits.join(''); FX.burst(...center(line), 14);
      say(msg, L('صحيح: ', 'Correct: ') + l13M(target + ' = ' + bits.join('')) + L(' بالنظام الثنائي.', ' in binary.'), 'ok');
      l13Later(ctx, () => { msg.textContent = ''; if (k === 0) binary(1); else table(); }, 1700);
    }, 'l13-check');
    stage.replaceChildren(h('div', { class: 'kicker' }, L(`الجزء 1: الرقم ${k + 1} من 2`, `Part 1: number ${k + 1} of 2`)),
      h('p', { class: 'mission' }, L('حوِّل ', 'Convert '), h('b', {}, target), L(' إلى النظام الثنائي (binary)', ' to binary (النظام الثنائي)')), bulbs, line, h('div', { class: 'row' }, chk));
  };
  o.root.append(stage, msg);
  binary(0);
};

/* ---------- the six task stations: the paper. Each one keeps its first marks in S.paper and hides them until the marking ---------- */
function l13TaskScene(n, mins, notes, title, sub) {
  const T = L13_TASKS[n - 1];
  SCENES.push({ id: T[0], star: true, name: [`المهمة ${n} · ${T[2]}`, `Task ${n} · ${T[3]}`], mins, notes,
    render(root, ctx) {
      head(root, this, L(...title), L(...sub));
      if (!S.t0) { S.t0 = Date.now(); save(); }
      root.append(h('div', { class: 'l13-paperbar' }, h('span', { class: 'chip' }, L(`📝 ${n} من 6 · ${T[4]} درجة`, `📝 ${n} of 6 · ${T[4]} marks`)), l13Clock(ctx, () => S.t0, '45:00')));
      const box = h('div', { class: 'l13-task' });
      root.append(box);
      L13_RUN[T[0]](ctx, { root: box, v: 0, end: (marks, el, msg) => {
        if (S.paper[T[0]] == null) { S.paper[T[0]] = marks; save(); }
        say(msg, n < 6 ? L(`✅ انتهت المهمة ${n}. درجتها تُكشف في محطة التصحيح. التالي: المهمة ${n + 1}.`, `✅ Task ${n} is done. Its marks are shown at the marking station. Next: task ${n + 1}.`)
          : L('✅ انتهت المهمة 6، آخر مهمة في الورقة! التالي: التصحيح.', '✅ Task 6 is done, the last task on the paper! Next: the marking.'), 'gold');
        ctx.done(el);
      } });
    } });
}
const L13_SILENT = ['الأستاذ صامت: لا تلميح، ولا إشارة بالعين. التلميح الأحمر على الشاشة هو المساعدة الوحيدة.', 'The tutor stays silent: no hints, not even with your eyes. The red hint on the screen is the only help.'];

l13TaskScene(1, 5, [
  L13_SILENT,
  ['الأدوات بأسماء الدرس التاسع: التفكيك، التعرّف على النمط، التجريد، الخوارزمية.', 'The tools use lesson 9’s names: decomposition, pattern recognition, abstraction, algorithm.'],
  ['كل قصة 4 درجات، وتُحسب فقط إذا أصاب من أول محاولة. لا تخبره بذلك أثناء الحلّ.', 'Each story is worth 4 marks, counted only if he is right on the first try. Do not tell him this while he works.'],
], ['سمِّ أداة التفكير في كل قصة', 'Name the thinking tool in each story'], ['أربع قصص قصيرة. اقرأ كل قصة واختر الأداة التي استُخدمت فيها.', 'Four short stories. Read each one and choose the tool that was used in it.']);

l13TaskScene(2, 8, [
  L13_SILENT,
  ['يقرأ الفقرة أولاً. ثم يختار رمز كل خطوة، ثم يحدّد أين يرجع سهم الحلقة.', 'He reads the paragraph first. Then he picks the symbol of each step, then says where the loop’s arrow goes back to.'],
  ['بعد المحطة: يرسم المخطط نفسه بيده على ورقة. الواجب الأخير مخطط مثله يصوّره ويرفعه.', 'After the station: he draws the same chart by hand on paper. The last homework is a chart like it that he photographs and uploads.'],
], ['ارسم مخططاً انسيابياً من فقرة', 'Draw a flowchart from a paragraph'], ['اقرأ الفقرة، ثم اختر الرمز الصحيح لكل خطوة.', 'Read the paragraph, then choose the right symbol for each step.']);

l13TaskScene(3, 8, [
  L13_SILENT,
  ['المخطط فيه معيّن بلا سهم راجع، إذن اختيار: IF … THEN … ELSE … ENDIF.', 'The chart has a diamond with no arrow coming back, so it is selection: IF … THEN … ELSE … ENDIF.'],
  ['ثلاثة سطور زائدة للتمويه. الدرجة من أول ضغطة على «تحقّق»: سطران لكل سطر في مكانه.', 'Three extra lines are decoys. The marks come from the first press of “Check”: two for each line in its place.'],
], ['اكتب الشيفرة الزائفة لمخطط', 'Write the pseudocode for a flowchart'], ['اضغط السطور بالترتيب لتبني الشيفرة، ثم تحقّق.', 'Tap the lines in order to build the pseudocode, then check.']);

l13TaskScene(4, 8, [
  L13_SILENT,
  ['الصف الأول مكتوب له. بعده يملأ خانة خانة، ثم يجيب: هل تستمر الحلقة؟ ثم يكتب الناتج.', 'The first row is filled in for him. Then he fills one cell at a time, answers whether the loop goes on, and types the output.'],
  ['هذا السؤال يشبه السؤال 13 في الواجب: حلقة يزيد فيها n بمقدار 2.', 'This question is like question 13 of the homework: a loop where n goes up by 2.'],
], ['أكمل جدول التتبّع', 'Complete the trace table'], ['أنت الحاسوب. املأ كل خانة، ثم اكتب ما يظهر على الشاشة.', 'You are the computer. Fill in each cell, then type what appears on the screen.']);

l13TaskScene(5, 7, [
  L13_SILENT,
  ['خطآن: رمز مقارنة خاطئ (مثل الدرس 11)، وسطر ناقص يجعل الحلقة لا تنتهي (مثل آلة المشروبات في الدرس 10).', 'Two errors: a wrong comparison sign (like lesson 11), and a missing line that makes the loop never end (like the drinks machine in lesson 10).'],
  ['الخطأ الثاني هو فكرة السؤال 7 في الواجب.', 'The second error is the idea of question 7 of the homework.'],
], ['جد الخطأ وصحّحه', 'Find and correct the error'], ['البرنامج لا يعطي المطلوب. جد السطر الخاطئ، ثم اختر الإصلاح.', 'The program does not give what is wanted. Find the wrong line, then choose the fix.']);

l13TaskScene(6, 7, [
  L13_SILENT,
  ['المجموع مخفيّ: يرى الأصفار والآحاد فقط، كما في الامتحان. إن أخطأ يظهر له مجموع مصابيحه.', 'The total is hidden: he sees only the zeros and ones, as in an exam. If he is wrong, the sum of his bulbs is shown to him.'],
  ['جدول الصواب هو منبّه الدرس الرابع، بالكلمات نفسها: «يوم دوام» و«إجازة». والسؤال 9 في الواجب هو الصف الثاني من الجدول.', 'The truth table is lesson 4’s alarm, in the same words: “weekday” and “holiday”. Question 9 of the homework is the second row of the table.'],
], ['حوِّل إلى النظام الثنائي، وأكمل جدول الصواب', 'Convert to binary, and complete the truth table'], ['أضئ المصابيح 16 8 4 2 1، ثم املأ جدول المنبّه.', 'Light the 16 8 4 2 1 bulbs, then fill in the alarm table.']);
