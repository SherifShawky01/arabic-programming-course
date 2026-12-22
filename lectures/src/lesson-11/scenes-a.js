/* ===== lesson 11 helpers: every top-level name starts with l11 or L11, so nothing clashes with the shared files ===== */
/* text with `english` parts: whatever sits between backticks keeps its own direction inside an Arabic sentence */
const l11Mix = s => s.split('`').map((p, i) => (i % 2 ? h('bdi', { class: 'l11-en' }, p) : p));
/* a term with its twin beside it: «البحث الخطّي (linear search)» in Arabic, «Linear search (البحث الخطّي)» in English; mid = the term is not at the start of the sentence */
const l11Term = (ar, en, mid) => h('span', {}, L(ar, mid ? en : en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l11-en' }, '(' + L(en, ar) + ')'));
/* numbers and code stay left-to-right inside an Arabic sentence (isolate marks, so it also works in plain textContent) */
const l11M = s => '⁦' + s + '⁩';
const l11Fmt = n => Number(n).toLocaleString('en-US');
/* reads a typed number, in Western or Arabic-Indic digits; spaces and thousands separators are ignored */
const l11Num = s => { const t = String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s,٬،.]/g, ''); return /^\d{1,7}$/.test(t) ? +t : NaN; };
function l11Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, REDUCE ? Math.min(ms, 80) : ms); ctx.off.push(() => clearTimeout(t)); }
const l11Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
/* a small box for a typed number with a Check button; onsubmit(number or NaN, input) */
function l11NumRow(onsubmit) {
  const inp = h('input', { class: 'field l11-num', type: 'text', inputmode: 'numeric', maxlength: 9, dir: 'ltr', autocomplete: 'off', placeholder: '?', 'aria-label': L('اكتب الرقم', 'Type the number') });
  const fire = () => onsubmit(l11Num(inp.value), inp);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') fire(); });
  return h('div', { class: 'row l11-numrow' }, inp, h('button', { class: 'btn l11-check', type: 'button', onclick: fire }, L('تحقّق ✓', 'Check ✓')));
}
/* a typed-number question that keeps asking until the number is right. o = { q, want, hint: [ar, en], ok: () => {} } */
function l11AskNum(box, msg, o) {
  box.replaceChildren(h('p', { class: 'q-text' }, o.q), l11NumRow((v, inp) => {
    if (box.dataset.locked) return;
    if (v !== o.want) {
      Snd.play('bad'); replay(inp, 'shake');
      say(msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : L(...o.hint), 'no');
      return;
    }
    box.dataset.locked = 1; inp.disabled = true; inp.classList.add('okd'); Snd.play('good'); o.ok(inp);
  }));
  delete box.dataset.locked;
}
/* pseudocode, always left-to-right. With onTap every line is a button. Returns { el, lines, mark(i) } (mark(-1) clears) */
function l11Code(src, onTap) {
  const lines = src.map((t, i) => h(onTap ? 'button' : 'div', { class: 'l11-ln', type: onTap ? 'button' : null, onclick: onTap ? e => onTap(i, e.currentTarget) : null }, h('i', {}, i + 1), h('span', {}, t)));
  const el = h('div', { class: 'l11-code' + (onTap ? ' pick' : ''), dir: 'ltr' }, lines);
  return { el, lines, mark(i) { lines.forEach((l, k) => l.classList.toggle('on', k === i)); } };
}
/* the trace table: one column per variable, one row per step. Returns { el, row(label), cell(tr, c), set(tr, c, text, cls) } */
function l11Table(cols) {
  const body = h('tbody');
  const el = h('table', { class: 'l11-tt', dir: 'ltr' }, h('thead', {}, h('tr', {}, h('th', { class: 'l11-step' }, L('الخطوة', 'Step')), cols.map(c => h('th', {}, c)))), body);
  const cell = (tr, c) => tr.children[c + 1];
  return { el, cell,
    row(label) { const tr = h('tr', {}, h('td', { class: 'l11-step' }, label), cols.map(() => h('td'))); body.append(tr); return tr; },
    set(tr, c, text, cls) { const td = cell(tr, c); td.textContent = text; td.className = cls || ''; if (cls === 'new') replay(td, 'in'); } };
}
/* he fills a trace table one cell at a time.
   o = { code: [lines], cols: [names], vars: how many leading columns are variables (their value is carried down to a new row),
         steps: [{ row: [ar, en] (starts a new row), line, c: column (none = a plain question), v: the value (number or [ar, en]),
                   o: wrong values to offer (none = he types the number), opts: [[label, right]] for a plain question,
                   q: [ar, en] (optional question with `code` parts), hint: [ar, en], ok: [ar, en] }],
         msg, end: () => {} }. Returns { el, code, tb, cur } */
function l11Trace(ctx, o) {
  const code = l11Code(o.code), tb = l11Table(o.cols), ask = h('div', { class: 'l11-ask' }), cur = {};
  const txt = v => (Array.isArray(v) ? L(...v) : String(v));
  let k = 0, tr = null;
  const next = () => {
    if (!ctx.alive) return;
    if (k === o.steps.length) { code.mark(-1); ask.replaceChildren(); o.end(); return; }
    const s = o.steps[k];
    if (s.row) { tr = tb.row(L(...s.row)); for (let c = 0; c < o.vars; c++) if (cur[c] != null) tb.set(tr, c, cur[c], 'old'); }
    code.mark(s.line);
    const lit = h('div', { class: 'l11-lit', dir: 'ltr' }, o.code[s.line].trim());
    const good = el => {
      if (s.c != null) { cur[s.c] = txt(s.v); tb.set(tr, s.c, txt(s.v), 'new'); }
      say(o.msg, s.ok ? L(...s.ok) : L('صحيح!', 'Correct!'), 'ok');
      k++; l11Later(ctx, next, s.ok ? 1500 : 600);
    };
    const bad = () => say(o.msg, L(...s.hint), 'no');
    if (s.c != null) { const td = tb.cell(tr, s.c); td.textContent = '?'; td.className = 'ask'; }
    const q = h('p', { class: 'q-text' }, s.q ? l11Mix(L(...s.q)) : [L('ما قيمة ', 'What is the value of '), h('bdi', { class: 'l11-en' }, o.cols[s.c]), L(' بعد هذا السطر؟', ' after this line?')]);
    if (s.opts || s.o) {
      const list = s.opts ? s.opts.map(x => [L(...x[0]), x[1]])
        : Array.isArray(s.v) ? [[txt(s.v), true]].concat(s.o.map(x => [txt(x), false]))
          : [s.v].concat(s.o).sort((a, b) => a - b).map(x => [h('span', { class: 'ltr' }, x), x === s.v]);
      const box = options(list, ok => (ok ? good() : bad()));
      if (!s.opts && !Array.isArray(s.v)) box.dir = 'ltr';   /* number chips read small to large, left to right */
      ask.replaceChildren(lit, q, box);
    } else {
      ask.replaceChildren(lit, q, l11NumRow((v, inp) => {
        if (ask.dataset.locked) return;
        if (v !== s.v) { Snd.play('bad'); replay(inp, 'shake'); say(o.msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : L(...s.hint), 'no'); return; }
        ask.dataset.locked = 1; Snd.play('good'); good();
      }));
      delete ask.dataset.locked;
    }
    if (k) l11Show(o.msg);
  };
  const el = h('div', { class: 'l11-trace' }, code.el, tb.el, ask);
  next();
  return { el, code, tb, cur };
}
/* a row of number cards, always left-to-right. vals = what is under each card, tap(i, button) runs on a tap.
   Returns { el, cards, open(i, v), out(i), hit(i) } */
function l11Cards(vals, cls, tap) {
  const cards = vals.map((v, i) => h('button', { class: 'l11-card', type: 'button', 'aria-label': L('البطاقة ', 'Card ') + (i + 1), onclick: e => tap(i, e.currentTarget) },
    h('b', {}, '?'), h('small', {}, i + 1)));
  const el = h('div', { class: 'l11-cards ' + cls, dir: 'ltr' }, cards);
  return { el, cards,
    open(i, v) { cards[i].classList.add('open'); cards[i].firstChild.textContent = v == null ? vals[i] : v; replay(cards[i], 'flip'); },
    out(i) { cards[i].classList.add('out'); },
    hit(i) { cards[i].classList.add('hit'); } };
}
const l11Counter = (ar, en) => { const b = h('b', {}, '0'); return { el: h('div', { class: 'chip l11-count' }, L(ar, en) + ' ', b), set(n) { b.textContent = n; replay(b, 'in'); } }; };

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['كل شيء هنا يعمل بالضغط على الجوال، ومعه أحياناً رقم قصير يكتبه. لا حاجة إلى كمبيوتر.', 'Everything here works by tapping on a phone, with a short number to type now and then. No computer is needed.'],
    ['الجوال بيد مازن طوال الدرس. أنت تقرأ هذه الملاحظات من زر الورقة في الأعلى.', 'The phone stays in Mazen’s hands all lesson. You read these notes from the sheet button at the top.'],
    ['إن استطعت أحضر عشر بطاقات ورقية مكتوب عليها أرقام، أو ورق لعب: كل لعبة على الشاشة يمكن إعادتها باليد.', 'If you can, bring ten paper cards with numbers on them, or playing cards: every game on the screen can be replayed by hand.'],
    ['دفتره وقلمه أمامه: جدول التتبّع يُرسم باليد في الاختبار، فليرسمه اليوم أيضاً.', 'His notebook and pen are in front of him: a trace table is drawn by hand in the exam, so he draws one today too.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('المحقّق', 'The detective'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الحادية عشرة · دبلوم برمجة الويب', 'Lecture eleven · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً من جديد يا مازن. أنت اليوم', 'Welcome back, Mazen. Today you are')),
      slot,
      h('p', { class: 'w-line' }, L('تتتبّع الكود سطراً سطراً، وتبحث عن رقم مخبّأ، وترتّب البطاقات.', 'You follow code line by line, hunt for a hidden number, and put cards in order.')),
      h('div', { class: 'w-promise' }, [L('🔎 جدول التتبّع', '🔎 The trace table'), L('🃏 بحثان مشهوران', '🃏 Two famous searches'), L('🫧 ترتيب بالفقاعات', '🫧 Bubble sort')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ابدأ التحقيق ✦', 'Start the case ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 10 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الدرس الماضي: رمز القرار، المتغيّر، والإسناد. دعه يجيب وحده.', 'Three questions from last lesson: the decision symbol, the variable, and assignment. Let him answer alone.'],
    ['إن أخطأ في سؤال فلا تشرح من جديد: المتغيّر والإسناد يعودان اليوم في كل جدول تتبّع.', 'If he misses one, do not re-teach: the variable and assignment come back today in every trace table.'],
    ['دعه يقرأ السطر الإنجليزي بصوت مسموع: «SET total» ثم «يأخذ» ثم «zero».', 'Have him read the English line aloud: “SET total”, then “gets”, then “zero”.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل التحقيق: ماذا بقي من درس المخططات؟', 'Before the case: what stayed from the flowchart lesson?'), L('ثلاثة أسئلة سريعة من الدرس الماضي.', 'Three quick questions from last lesson.'));
    const QS = [
      { q: L('أيّ شكل في المخطط الانسيابي هو رمز القرار (decision symbol)؟', 'Which shape in a flowchart is the decision symbol?'),
        opts: [[L('◇ المعيّن', '◇ The diamond'), true], [L('▭ المستطيل', '▭ The rectangle'), false], [L('⬭ الشكل البيضاوي', '⬭ The oval'), false]],
        ok: L('صحيح! المعيّن فيه سؤال، ويخرج منه طريقان.', 'Correct! The diamond holds a question, and two ways leave it.'),
        no: L('تذكّر: الشكل الذي فيه سؤال ويخرج منه طريقان، نعم و لا.', 'Remember: the shape that holds a question and has two ways out, yes and no.') },
      { q: L('ما المتغيّر (variable)؟', 'What is a variable?'),
        opts: [[L('اسم يحفظ قيمة', 'A name that holds a value'), true], [L('سهم في المخطط', 'An arrow in the chart'), false], [L('خطأ في الكود', 'A mistake in the code'), false]],
        ok: L('نعم: المتغيّر صندوق له اسم، وفيه قيمة واحدة.', 'Yes: a variable is a box with a name, holding one value.'),
        no: L('تذكّر الصندوق الذي له اسم، ونضع فيه قيمة.', 'Remember the box that has a name, where we put a value.') },
      { q: h('span', {}, L('ماذا يفعل هذا السطر؟', 'What does this line do?'), h('span', { class: 'l11-lit', dir: 'ltr' }, 'SET total ← 0')),
        opts: [[L('يضع القيمة 0 في المتغيّر total', 'It puts the value 0 into the variable total'), true], [L('يُظهر الرقم 0 على الشاشة', 'It shows the number 0 on the screen'), false], [L('يسأل المستخدم عن رقم', 'It asks the user for a number'), false]],
        ok: L('صحيح. هذا هو الإسناد (assignment): وضع قيمة في متغيّر.', 'Correct. That is assignment: putting a value into a variable.'),
        no: L('السهم ← يعني: ضع القيمة التي على اليمين في المتغيّر الذي على اليسار.', 'The arrow ← means: put the value on the right into the variable on the left.') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. تعرف كيف يُكتب الكود. اليوم تتتبّعه مثل المحقّق.', 'Your memory is working. You know how code is written. Today you follow it like a detective.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: ten cards face down, find 37 ===== */
SCENES.push({ id: 'cards', star: true, name: ['ابحث عن 37', 'Find 37'], mins: 7,
  notes: [
    ['لا تشرح شيئاً قبل اللعب. قل فقط: «جد الرقم 37»، وعُدّ معه القلبات بصوت مسموع.', 'Explain nothing before he plays. Just say: “Find 37”, and count the turns aloud with him.'],
    ['في الجولة الثانية قل: «البطاقات الآن مرتّبة من الأصغر إلى الأكبر». لا تقل له من أين يبدأ. دعه يكتشف الوسط.', 'In round two say: “The cards are now in order from smallest to largest.” Do not tell him where to start. Let him discover the middle.'],
    ['إن فتح البطاقات من الأولى بالترتيب فلا بأس: اسأله بعدها «هل تستطيع أن تجده في أربع قلبات؟» ودعه يعيد.', 'If he opens the cards from the first in order, fine: then ask “Can you find it in four turns?” and let him replay.'],
    ['الجملة التي تبقى: الترتيب يجعل البحث أسرع، لأن كل بطاقة ترمي بطاقات كثيرة.', 'The sentence that must stay: order makes searching faster, because each card throws many cards away.'],
  ],
  render(root, ctx) {
    head(root, this, L('عشر بطاقات مقلوبة. أين الرقم 37؟', 'Ten cards face down. Where is 37?'));
    const SORTED = [4, 9, 15, 21, 26, 30, 37, 42, 48, 55], T = 37;
    const mission = h('p', { class: 'mission' }), board = h('div', { class: 'l11-board' }), msg = h('p', { class: 'say' }), after = h('div', { class: 'film-quiz' });
    let turnsA = 0;
    const why = turnsB => {
      after.replaceChildren(h('p', { class: 'q-text' }, L(`القلبات في الأولى: ${turnsA}. وفي الثانية: ${turnsB}. ما الذي جعل البحث في المرتّبة أذكى؟`, `${turnsA} turns the first time, ${turnsB} the second. What made the search in the sorted cards smarter?`)),
        options(shuffle([
          [L('البطاقات مرتّبة: كل بطاقة أفتحها ترمي كل ما قبلها أو كل ما بعدها', 'The cards are in order: each card I open throws away everything before it or everything after it'), true],
          [L('الأرقام في الجولة الثانية أصغر', 'The numbers in round two are smaller'), false],
          [L('عدد البطاقات في الجولة الثانية أقل', 'There are fewer cards in round two'), false],
        ]), (ok, el) => {
          if (!ok) { say(msg, L('الأرقام نفسها والعدد نفسه: عشر بطاقات. الذي تغيّر شيء واحد: الترتيب.', 'The same numbers and the same count: ten cards. Only one thing changed: the order.'), 'no'); return; }
          say(msg, L('قابلت الآن خوارزميتين مشهورتين: البحث الخطّي (linear search) واحداً واحداً، والبحث الثنائي (binary search) نصفاً ثم نصفاً. اليوم تتقنهما.', 'You have just met two famous algorithms: linear search, one by one, and binary search, half then half. Today you master both.'), 'gold');
          ctx.done(el);
        }));
      l11Show(after);
    };
    const roundB = () => {
      let turns = 0, lo = 0, hi = 9, over = false;
      const count = l11Counter('القلبات:', 'Turns:');
      mission.replaceChildren(L('الجولة 2: البطاقات الآن ', 'Round 2: the cards are now '), h('span', { class: 'gold' }, L('مرتّبة من الأصغر (البطاقة 1) إلى الأكبر (البطاقة 10)', 'in order from the smallest (card 1) to the largest (card 10)')), L('. جد 37 بأقل عدد من القلبات.', '. Find 37 in as few turns as you can.'));
      const C = l11Cards(SORTED, 'c5', i => {
        if (over || C.cards[i].classList.contains('open') || C.cards[i].classList.contains('out')) return;
        turns++; count.set(turns); C.open(i); Snd.play('pick');
        const v = SORTED[i];
        if (v === T) {
          over = true; C.hit(i); Snd.play('good'); FX.burst(...center(C.cards[i]), 14);
          for (let k = lo; k <= hi; k++) if (k !== i) C.out(k);
          if (turns <= 4) say(msg, L(`وجدته! عدد القلبات: ${turns} فقط.`, `Found! Turns: only ${turns}.`), 'ok');
          else say(msg, L(`وجدته بعد ${turns} قلبات. لو فتحت بطاقة الوسط كل مرة لكفتك 4 قلبات على الأكثر.`, `Found after ${turns} turns. Opening the middle card each time would take 4 turns at most.`), 'ok');
          after.replaceChildren(h('div', { class: 'row' }, turns > 4 ? h('button', { class: 'btn ghost', type: 'button', onclick: () => { msg.textContent = ''; after.replaceChildren(); roundB(); } }, L('↺ أعد الجولة من الوسط', '↺ Replay from the middle')) : null,
            h('button', { class: 'btn l11-go', type: 'button', onclick: () => why(turns) }, L('لماذا كانت أسرع؟', 'Why was it faster?'))));
          l11Show(after);
          return;
        }
        if (v < T) { for (let k = lo; k <= i; k++) C.out(k); lo = i + 1; say(msg, L(`${v} أصغر من 37. البطاقات مرتّبة، فكل ما قبلها أصغر أيضاً: رميناه كله!`, `${v} is smaller than 37. The cards are in order, so everything before it is smaller too: all thrown away!`), 'ok'); }
        else { for (let k = i; k <= hi; k++) C.out(k); hi = i - 1; say(msg, L(`${v} أكبر من 37. البطاقات مرتّبة، فكل ما بعدها أكبر أيضاً: رميناه كله!`, `${v} is bigger than 37. The cards are in order, so everything after it is bigger too: all thrown away!`), 'ok'); }
      });
      board.replaceChildren(count.el, C.el);
    };
    const roundA = () => {
      /* the cards are dealt as he turns them, so 37 always takes a while: it comes out on turn 6 to 9 */
      const deal = shuffle(SORTED.filter(v => v !== T));
      deal.splice(5 + Math.floor(Math.random() * 4), 0, T);
      const count = l11Counter('القلبات:', 'Turns:');
      mission.replaceChildren(L('الجولة 1: البطاقات ', 'Round 1: the cards are '), h('span', { class: 'gold' }, L('مخلوطة بلا ترتيب', 'mixed up, in no order')), L('. اقلب بطاقة بعد بطاقة حتى تجد 37.', '. Turn card after card until you find 37.'));
      const C = l11Cards(SORTED, 'c5', i => {
        if (turnsA < 0 || C.cards[i].classList.contains('open')) return;
        const v = deal[turnsA++]; count.set(turnsA); C.open(i, v); Snd.play('pick');
        if (v !== T) { say(msg, L(`${v}: ليس هو. والبطاقات الباقية؟ لا نعرف عنها شيئاً.`, `${v}: not it. And the other cards? We know nothing about them.`), ''); return; }
        const n = turnsA; turnsA = -1;
        C.hit(i); Snd.play('good'); FX.burst(...center(C.cards[i]), 14);
        say(msg, L(`وجدته بعد ${n} قلبات.`, `Found after ${n} turns.`), 'ok');
        after.replaceChildren(h('div', { class: 'row' }, h('button', { class: 'btn l11-go', type: 'button', onclick: () => { turnsA = n; msg.textContent = ''; after.replaceChildren(); roundB(); } }, L('الجولة 2: البطاقات مرتّبة ←', 'Round 2: sorted cards →'))));
        l11Show(after);
      });
      board.replaceChildren(count.el, C.el);
    };
    root.append(mission, board, msg, after);
    roundA();
  } });

/* ===== 3 · the trace table: a tiny program with no loop ===== */
SCENES.push({ id: 'trace', star: true, name: ['جدول التتبّع', 'The trace table'], mins: 7,
  notes: [
    ['هذه أهم مهارة في الدرس: في الاختبار يُسأل «ما الناتج؟» وجدول التتبّع هو الطريقة التي يجيب بها دون تخمين.', 'This is the key skill of the lesson: the exam asks “what is the output?” and the trace table is how he answers without guessing.'],
    ['دعه يرسم الجدول نفسه في دفتره وهو يملؤه على الشاشة: عمود لكل متغيّر، وصف لكل خطوة.', 'Have him draw the same table in his notebook as he fills it on screen: a column for each variable, a row for each step.'],
    ['السطر الثالث هو الفخ: المتغيّر a يأخذ قيمة جديدة، والقديمة تختفي. اسأله: «أين ذهبت الـ 2؟».', 'Line three is the trap: the variable a gets a new value and the old one is gone. Ask him: “Where did the 2 go?”'],
    ['dry run تُنطق «دراي رَن»: تنفيذ جافّ، بالقلم والورقة بلا حاسوب.', 'A dry run is run “dry”: with pen and paper, no computer.'],
  ],
  render(root, ctx) {
    head(root, this, L('المحقّق يكتب كل شيء في جدول', 'A detective writes everything in a table'),
      [L('جدول التتبّع ', 'A trace table '), h('b', { class: 'ltr gold' }, L('Trace table', 'جدول التتبّع')), L(': قيم المتغيّرات خطوة بخطوة. هكذا ينفّذ المبرمج الكود على الورق بلا حاسوب، وهذا التنفيذ اسمه ', ': the values of the variables, step by step. This is how a programmer runs code on paper with no computer, and running it that way is called a '), h('bdi', { class: 'l11-en' }, 'dry run'), '.']);
    const msg = h('p', { class: 'say' }), box = h('div', { class: 'l11-wrap' }), fin = h('div', { class: 'film-quiz' });
    const CODE = ['SET a ← 2', 'SET b ← 5', 'SET a ← a + b', 'OUTPUT a'];
    const last = () => {
      fin.replaceChildren(h('p', { class: 'q-text' }, L('نفّذت الكود كله بيدك، بلا حاسوب. ما اسم هذا بالإنجليزية؟', 'You ran the whole code by hand, with no computer. What is that called?')),
        options(shuffle([['dry run', true], ['loop', false], ['input', false]]).map(x => [h('span', { class: 'ltr l11-mono' }, x[0]), x[1]]), (ok, el) => {
          if (!ok) { say(msg, L('ليس هذا: loop حلقة تكرار، و input إدخال. الكلمة المطلوبة تعني تنفيذاً «جافّاً»، وهي مكتوبة تحت عنوان المحطة.', 'Not that one: a loop repeats, and input goes in. The word we want means a “dry” run, and it is written under the station’s title.'), 'no'); return; }
          say(msg, L('نعم: dry run، أي تنفيذ على الورق بلا حاسوب. وجدول التتبّع (trace table) هو أداته. في الاختبار ارسمه دائماً قبل أن تجيب.', 'Yes: a dry run. And the trace table is its tool. In the exam, always draw one before you answer.'), 'gold');
          ctx.done(el);
        }));
      l11Show(fin);
    };
    const table = () => {
      const T = l11Trace(ctx, { code: CODE, cols: ['a', 'b', 'OUTPUT'], vars: 2, msg, end: last, steps: [
        { row: ['السطر 1', 'Line 1'], line: 0, c: 0, v: 2, o: [0, 5], hint: ['اقرأ السطر: ما القيمة التي يضعها في a؟', 'Read the line: which value does it put into a?'] },
        { row: ['السطر 2', 'Line 2'], line: 1, c: 1, v: 5, o: [2, 7], hint: ['اقرأ السطر: ما القيمة التي يضعها في b؟', 'Read the line: which value does it put into b?'],
          ok: ['صحيح. وانظر: a بقي 2، فنسخناه في الصف الجديد.', 'Correct. And look: a is still 2, so we copied it into the new row.'] },
        { row: ['السطر 3', 'Line 3'], line: 2, c: 0, v: 7, o: [2, 5, 10], hint: ['احسب الطرف الأيمن أولاً: a + b. انظر إلى قيمتيهما في الصف السابق.', 'Work out the right side first: a + b. Look at their values in the row above.'],
          ok: ['نعم: ⁦2 + 5 = 7⁩. القيمة القديمة 2 اختفت، وصار a يساوي 7.', 'Yes: 2 + 5 = 7. The old value 2 is gone, and a is now 7.'] },
        { row: ['السطر 4', 'Line 4'], line: 3, c: 2, v: 7, q: ['`OUTPUT` معناها: أظهِر على الشاشة. ماذا يظهر؟ اكتب الرقم.', '`OUTPUT` means: show on the screen. What appears? Type the number.'],
          hint: ['السطر يُظهر قيمة a. ما قيمة a الآن في الجدول؟', 'The line shows the value of a. What is a in the table now?'] },
      ] });
      box.replaceChildren(T.el);
    };
    box.append(h('div', { class: 'film-quiz' },
      l11Code(CODE).el,
      h('p', { class: 'q-text' }, L('سنرسم جدول تتبّع لهذا الكود. ماذا نكتب في أعلى كل عمود؟', 'We will draw a trace table for this code. What do we write at the top of each column?')),
      options(shuffle([[L('اسم متغيّر (variable)', 'The name of a variable'), true], [L('اسم طالب', 'The name of a student'), false], [L('اسم شكل من أشكال المخطط', 'The name of a flowchart shape'), false]]), ok => {
        if (!ok) { say(msg, L('الجدول يتتبّع ما يتغيّر في الكود. ما الذي تتغيّر قيمته؟', 'The table follows what changes in the code. What is it whose value changes?'), 'no'); return; }
        say(msg, L('صحيح: عمود لكل متغيّر، وصف لكل خطوة. ونضيف عموداً لما يظهر على الشاشة: OUTPUT.', 'Correct: a column for each variable, a row for each step. And we add a column for what appears on the screen: OUTPUT.'), 'ok');
        l11Later(ctx, table, 1700);
      })));
    root.append(box, msg, fin);
  } });

/* ===== 4 · trace the loop that adds 1 to 5 ===== */
const L11_SUM = ['SET total ← 0', 'SET n ← 1', 'WHILE n <= 5', '  SET total ← total + n', '  SET n ← n + 1', 'ENDWHILE', 'OUTPUT total'];
SCENES.push({ id: 'sum', star: true, name: ['اجمع من 1 إلى 5', 'Add 1 to 5'], mins: 9,
  notes: [
    ['هذا تمرين الاختبار الكلاسيكي. لا تساعده في الحساب: الجدول هو الذي يساعده.', 'This is the classic exam exercise. Do not help with the sums: the table is his help.'],
    ['بعد كل دورة اسأله: «هل ندخل الحلقة مرة أخرى؟» ودعه يقرأ الشرط بقيمة n الجديدة.', 'After each round ask him: “Do we enter the loop again?” and have him read the condition with the new value of n.'],
    ['انتبه للنهاية: n يصير 6 ولا يُجمع أبداً. الحلقة تسأل قبل أن تدخل.', 'Watch the ending: n becomes 6 and is never added. The loop asks before it enters.'],
    ['<= تُقرأ «أصغر من أو يساوي». الفرق بينها وبين < هو موضوع المحطة التالية.', '<= is read “less than or equal to”. The difference between it and < is the next station’s subject.'],
  ],
  render(root, ctx) {
    head(root, this, L('حلقة تجمع الأرقام من 1 إلى 5', 'A loop that adds the numbers 1 to 5'),
      l11Mix(L('املأ الجدول خانة خانة. الرمز `<=` معناه: أصغر من أو يساوي.', 'Fill the table cell by cell. The sign `<=` means: less than or equal to.')));
    const msg = h('p', { class: 'say' }), steps = [
      { row: ['البداية', 'Start'], line: 0, c: 0, v: 0, o: [1, 5], hint: ['اقرأ السطر: ما القيمة التي يضعها في total؟', 'Read the line: which value does it put into total?'] },
      { line: 1, c: 1, v: 1, o: [0, 5], hint: ['اقرأ السطر: ما القيمة التي يضعها في n؟', 'Read the line: which value does it put into n?'],
        ok: ['صحيح. الآن ⁦n = 1⁩، و ⁦1 <= 5⁩ صحيح: ندخل الحلقة.', 'Correct. Now n = 1, and 1 <= 5 is true: we enter the loop.'] },
    ];
    let total = 0;
    for (let n = 1; n <= 5; n++) {
      const old = total; total += n;
      steps.push({ row: ['الدورة ' + n, 'Round ' + n], line: 3, c: 0, v: total, o: [...new Set([old, total + 1, total + n])].filter(x => x !== total),
        hint: [`total القديم ${old}، ونضيف إليه n الذي يساوي ${n}. كم يصير؟`, `The old total is ${old}, and we add n, which is ${n}. What does it become?`] });
      steps.push({ line: 4, c: 1, v: n + 1, o: [n, n + 2], hint: [`n القديم ${n}، ونضيف إليه 1.`, `The old n is ${n}, and we add 1.`],
        ok: n < 5 ? [`الآن ⁦n = ${n + 1}⁩، و ⁦${n + 1} <= 5⁩ صحيح: دورة أخرى.`, `Now n = ${n + 1}, and ${n + 1} <= 5 is true: another round.`] : null });
    }
    steps.push({ line: 2, q: ['الآن `n = 6`. نرجع إلى سطر الحلقة ونسأل: هل `6 <= 5`؟', 'Now `n = 6`. We go back to the loop line and ask: is `6 <= 5`?'],
      opts: [[['لا: الحلقة تتوقف', 'No: the loop stops'], true], [['نعم: دورة أخرى', 'Yes: another round'], false]],
      hint: ['6 أكبر من 5، فالشرط خطأ. ماذا تفعل الحلقة حين يصير شرطها خطأ؟', '6 is bigger than 5, so the condition is false. What does a loop do when its condition is false?'],
      ok: ['صحيح. الرقم 6 لا يُجمع أبداً: الحلقة تسأل قبل أن تدخل.', 'Correct. The 6 is never added: the loop asks before it enters.'] });
    steps.push({ row: ['النهاية', 'End'], line: 6, c: 2, v: 15, q: ['الحلقة انتهت. ماذا يُظهر السطر الأخير؟ اكتب الرقم.', 'The loop is over. What does the last line show? Type the number.'],
      hint: ['السطر يُظهر قيمة total. انظر إلى آخر قيمة في عمود total.', 'The line shows the value of total. Look at the last value in the total column.'] });
    const T = l11Trace(ctx, { code: L11_SUM, cols: ['total', 'n', 'OUTPUT'], vars: 2, msg, steps, end: () => {
      say(msg, L('⁦1 + 2 + 3 + 4 + 5 = 15⁩. لم تخمّن: الجدول أعطاك الجواب. خمس دورات، وصف لكل دورة.', '1 + 2 + 3 + 4 + 5 = 15. You did not guess: the table gave you the answer. Five rounds, one row for each.'), 'gold');
      Snd.play('win'); ctx.done(T.tb.el);
    } });
    root.append(T.el, msg);
  } });

/* ===== 5 · the planted mistake: the loop stops one step early ===== */
SCENES.push({ id: 'bug', star: true, name: ['السطر المتّهم', 'The guilty line'], mins: 7,
  notes: [
    ['قل له: «زميلك كتب الكود نفسه، لكن الناتج 10 بدل 15. أنت المحقّق: جد السطر المتّهم».', 'Tell him: “A classmate wrote the same code, but the output is 10 instead of 15. You are the detective: find the guilty line.”'],
    ['لا تدلّه على السطر. الدليل في الجدول: آخر قيمة لـ n هي 5، ولم تُجمع.', 'Do not point at the line. The clue is in the table: the last value of n is 5, and it was never added.'],
    ['هذا أشهر خطأ في البرمجة: الحلقة تتوقف خطوة واحدة قبل النهاية، بسبب رمز واحد.', 'This is the most famous mistake in programming: the loop stops one step early, because of a single sign.'],
  ],
  render(root, ctx) {
    head(root, this, L('الكود يجب أن يجمع من 1 إلى 5، لكنه يُظهر 10', 'The code should add 1 to 5, but it shows 10'),
      L('نفّذه دورة دورة وراقب الجدول. الدليل هناك.', 'Run it round by round and watch the table. The clue is there.'));
    const BAD = L11_SUM.map(l => l.replace('<=', '<'));
    const msg = h('p', { class: 'say' }), ask = h('div', { class: 'l11-ask' });
    const HINTS = [
      ['total يبدأ من 0: هذا صحيح، فالمجموع يبدأ فارغاً.', 'total starts at 0: that is right, a sum starts empty.'],
      ['n يبدأ من 1: هذا صحيح، فنحن نجمع من 1.', 'n starts at 1: that is right, we add from 1.'],
      null,
      ['هذا السطر يجمع، وهو سليم. المشكلة أنه لم يُنفَّذ مرة خامسة. من الذي منعه؟', 'This line does the adding, and it is fine. The problem is that it never ran a fifth time. Who stopped it?'],
      ['n يزيد 1 في كل دورة: هذا صحيح.', 'n goes up by 1 each round: that is right.'],
      ['هذا السطر يغلق الحلقة فقط. ابحث عن السطر الذي يقرّر متى تتوقف.', 'This line only closes the loop. Look for the line that decides when it stops.'],
      ['هذا السطر يُظهر total كما هو. الخطأ وقع قبله: ابحث عن السطر الذي يقرّر متى تتوقف الحلقة.', 'This line shows total as it is. The mistake happened before it: look for the line that decides when the loop stops.'],
    ];
    let stage = 0;
    const code = l11Code(BAD, (i, b) => {
      if (stage !== 2) return;
      if (i !== 2) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(...HINTS[i]), 'no'); return; }
      stage = 3; b.classList.add('bad'); Snd.play('good');
      say(msg, L('وجدته! حين صار ⁦n = 5⁩ سأل السطر: هل ⁦5 < 5⁩؟ الجواب لا، فتوقفت الحلقة قبل أن تجمع 5.', 'Found it! When n became 5 the line asked: is 5 < 5? The answer is no, so the loop stopped before adding 5.'), 'ok');
      l11Later(ctx, fix, 1200);
    });
    const tb = l11Table(['total', 'n', 'OUTPUT']);
    const rowOf = (label, t, n, cls) => { const tr = tb.row(label); tb.set(tr, 0, t, cls || 'new'); tb.set(tr, 1, n, cls || 'new'); return tr; };
    const fix = () => {
      ask.replaceChildren(h('p', { class: 'q-text' }, L('كيف نصلح هذا السطر حتى يُجمع الرقم 5 أيضاً؟', 'How do we repair this line so that 5 is added too?')),
        options([['WHILE n <= 5', true], ['WHILE n < 4', false], ['WHILE n > 5', false]].map(x => [h('span', { class: 'ltr l11-mono' }, x[0]), x[1]]), (ok, el) => {
          if (!ok) { say(msg, L('جرّبه في رأسك حين ⁦n = 5⁩: هل يدخل الحلقة؟ نريد شرطاً يقبل 5 ويرفض 6.', 'Try it in your head when n = 5: does it enter the loop? We want a condition that accepts 5 and refuses 6.'), 'no'); return; }
          code.lines[2].lastChild.textContent = 'WHILE n <= 5'; code.lines[2].className = 'l11-ln fix';
          tb.el.querySelector('tbody').lastChild.remove();
          rowOf(L('الدورة 5', 'Round 5'), 15, 6);
          tb.set(rowOf(L('النهاية', 'End'), 15, 6, 'old'), 2, 15, 'new');
          say(msg, L('الآن الناتج 15. رمز واحد صغير غيّر النتيجة، والجدول هو الذي دلّك على السطر المتّهم.', 'Now the output is 15. One small sign changed the result, and the table is what led you to the guilty line.'), 'gold');
          Snd.play('win'); ctx.done(el);
        }));
      l11Show(msg);
    };
    const pickLine = () => {
      stage = 2;
      ask.replaceChildren(h('p', { class: 'q-text' }, L('الآن اضغط في الكود على السطر المتّهم: السطر الذي أوقف الحلقة مبكراً.', 'Now tap the guilty line in the code: the line that stopped the loop too early.')));
      code.el.after(ask, msg);   /* the question and its hints sit right under the code while he picks a line */
      code.el.classList.add('hot'); l11Show(msg); l11Show(code.el);
    };
    const missing = () => {
      stage = 1;
      ask.replaceChildren(h('p', { class: 'q-text' }, L('المطلوب 15 والناتج 10. انظر إلى الجدول: أيّ رقم لم يُجمع؟', 'We wanted 15 and got 10. Look at the table: which number was never added?')),
        options([1, 4, 5].map(x => [h('span', { class: 'ltr' }, x), x === 5]), ok => {
          if (!ok) { say(msg, L('اجمع بنفسك: ⁦1 + 2 + 3 + 4 = 10⁩. ما الذي ينقص حتى نصل إلى 15؟', 'Add it yourself: 1 + 2 + 3 + 4 = 10. What is missing to reach 15?'), 'no'); return; }
          say(msg, L('نعم: الرقم 5. آخر صف فيه ⁦n = 5⁩، لكن الحلقة لم تدخل لتجمعه.', 'Yes: the number 5. The last row has n = 5, but the loop never went in to add it.'), 'ok');
          l11Later(ctx, pickLine, 1300);
        }));
      l11Show(msg);
    };
    const RUN = [[1, 2], [3, 3], [6, 4], [10, 5]];
    let k = 0;
    const runBtn = h('button', { class: 'btn l11-run', type: 'button', onclick: () => {
      if (stage) return;
      Snd.play('step');
      if (k < RUN.length) {
        code.mark(3); rowOf(L('الدورة ', 'Round ') + (k + 1), RUN[k][0], RUN[k][1]); k++;
        say(msg, k < RUN.length ? L(`⁦n = ${RUN[k - 1][1]}⁩، و ⁦${RUN[k - 1][1]} < 5⁩ صحيح: دورة أخرى.`, `n = ${RUN[k - 1][1]}, and ${RUN[k - 1][1]} < 5 is true: another round.`)
          : L('⁦n = 5⁩. والآن يسأل السطر 3: هل ⁦5 < 5⁩؟', 'n = 5. And now line 3 asks: is 5 < 5?'), '');
        if (k === RUN.length) runBtn.textContent = L('▶ اسأل الشرط', '▶ Ask the condition');
        l11Show(msg); return;
      }
      stage = 1; runBtn.disabled = true;
      code.mark(6); tb.set(rowOf(L('النهاية', 'End'), 10, 5, 'old'), 2, 10, 'bad');
      Snd.play('bad');
      say(msg, L('⁦5 < 5⁩ خطأ، فتوقفت الحلقة. الناتج 10!', '5 < 5 is false, so the loop stopped. The output is 10!'), 'no');
      l11Later(ctx, missing, 1200);
    } }, L('▶ نفّذ دورة', '▶ Run one round'));
    rowOf(L('البداية', 'Start'), 0, 1, 'old');
    ask.append(h('div', { class: 'row' }, runBtn));
    root.append(code.el, tb.el, ask, msg);
  } });
