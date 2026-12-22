/* a logic gate to play with: switches, a result lamp, and a truth table that fills itself as he tries each case.
   o = { ins: [[icon, ar, en], ...] (one or two), fn(a, b), rule: nodes, on: [icon, ar, en], off: [icon, ar, en], all(lamp) } */
function l4Gate(o) {
  const st = o.ins.map(() => false), seen = new Set();
  const combos = o.ins.length === 2 ? ['00', '01', '10', '11'] : ['0', '1'];
  const key = () => st.map(Number).join('');
  const yn = v => h('span', { class: v ? 'l4-y' : 'l4-n' }, v ? '✓ 1' : '✗ 0');
  const lamp = h('div', { class: 'l4-lamp' }), prog = h('p', { class: 'hint center' });
  const rows = combos.map(() => h('div', { class: 'l4-tr' }));
  const sws = o.ins.map((inp, k) => h('button', { class: 'l4-sw', type: 'button', onclick: () => { st[k] = !st[k]; Snd.play(st[k] ? 'pick' : 'click'); draw(true); } },
    h('i', {}, inp[0]), h('span', {}, L(inp[1], inp[2])), h('small'), h('span', { class: 'l4-knob' })));
  const draw = tapped => {
    const out = !!o.fn(...st), was = seen.size, res = out ? o.on : o.off;
    seen.add(key());
    sws.forEach((b, k) => { b.classList.toggle('on', st[k]); b.children[2].textContent = st[k] ? L('نعم ✓', 'Yes ✓') : L('لا ✗', 'No ✗'); });
    lamp.className = 'l4-lamp' + (out ? ' on' : '');
    lamp.replaceChildren(h('i', {}, res[0]), h('span', {}, L(res[1], res[2])));
    rows.forEach((row, i) => {
      const c = combos[i], bits = c.split('').map(x => x === '1');
      row.className = 'l4-tr' + (seen.has(c) ? ' seen' : '') + (c === key() ? ' cur' : '');
      row.replaceChildren(...bits.map(yn), seen.has(c) ? yn(!!o.fn(...bits)) : h('span', { class: 'l4-q' }, '?'));
    });
    prog.textContent = L(`جرّبت ${seen.size} من ${combos.length} احتمالات`, `${seen.size} of ${combos.length} cases tried`);
    if (tapped && out) FX.burst(...center(lamp), 10);
    if (tapped && was < combos.length && seen.size === combos.length) o.all(lamp);
  };
  const el = h('div', { class: 'l4-gate' }, h('p', { class: 'l4-rule' }, o.rule), sws, lamp,
    h('p', { class: 'sec-label' }, L('جدول الصواب ', 'Truth table '), l4ltr(L('truth table', 'جدول الصواب'))),
    h('div', { class: 'l4-tt' }, h('div', { class: 'l4-tr l4-th' }, o.ins.map(i => h('span', {}, i[0])), h('span', {}, '💡')), rows), prog);
  draw(false);
  return el;
}
const l4op = t => h('b', { class: 'l4-op' }, t);

/* ===== 11 · logic: AND ===== */
SCENES.push({ id: 'and', star: true, name: ['المنطق: AND', 'Logic: AND'], mins: 6,
  notes: [
    ['اقرأ الجملة معه بصوت مسموع، وانطق AND بالإنجليزية.', 'Read the sentence aloud with him, and say AND in English.'],
    ['دعه يجرّب الاحتمالات الأربعة كلها قبل السؤال. الجدول يمتلئ وحده: صح = 1 وخطأ = 0، مثل المصابيح.', 'Let him try all four cases before the question. The table fills itself: true = 1 and false = 0, just like the bulbs.'],
    ['اطلب منه مثالاً من يومه فيه «و». في الواجب سؤال يطلب ثلاثة قرارات كهذه.', 'Ask him for an example from his own day that uses “and”. A homework question asks for three decisions like this.'],
  ],
  render(root, ctx) {
    head(root, this, L('متى أخرج مع أصحابي؟', 'When do I go out with my friends?'),
      [L('المنطق ', 'Logic '), l4term('logic', 'المنطق'), L(' هو قواعد الصواب والخطأ. الكلمة ', ' is the rules of true and false. The word '), h('b', { class: 'ltr gold' }, 'AND'), L(' معناها «و». شغّل المفتاحين وجرّب كل الاحتمالات.', ' means “و” (and). Flip the two switches and try every case.')]);
    const msg = h('p', { class: 'say' }), quiz = h('div', { class: 'film-quiz', hidden: true });
    quiz.append(h('p', { class: 'q-text' }, L('خلّصت الواجب، لكن السيارة ليست معك. هل تخرج؟', 'Your homework is done, but you do not have the car. Do you go out?')),
      options(shuffle([[L('لا: AND يحتاج الشرطين معاً', 'No: AND needs both conditions together'), true], [L('نعم: يكفي شرط واحد', 'Yes: one condition is enough'), false], [L('لا يمكن أن نعرف', 'We cannot know'), false]]), (ok, el) => {
        if (ok) { say(msg, L('بالضبط. AND لا يكفيه شرط واحد: لا بدّ من الاثنين. انظر إلى الجدول: سطر واحد فقط نتيجته 1.', 'Exactly. One condition is not enough for AND: it needs both. Look at the table: only one row ends in 1.'), 'gold'); ctx.done(el); }
        else say(msg, L('ارجع إلى المفتاحين: شغّل «الواجب» وأطفئ «السيارة»، وانظر إلى النتيجة.', 'Go back to the switches: turn “homework” on and “the car” off, and look at the result.'), 'no');
      }));
    root.append(l4Gate({
      ins: [['📚', 'خلّصت الواجب', 'My homework is done'], ['🚗', 'معي السيارة', 'I have the car']], fn: (a, b) => a && b,
      rule: [L('أخرج إذا خلّصت الواجب ', 'I go out if my homework is done '), l4op('AND'), L(' معي السيارة', ' I have the car')],
      on: ['🚗', 'أخرج!', 'I go out!'], off: ['🏠', 'أبقى في البيت', 'I stay at home'],
      all: () => {
        quiz.hidden = false;
        say(msg, L('جرّبت الاحتمالات الأربعة. كم مرة خرجت؟ مرة واحدة فقط.', 'You tried all four cases. How many times did you go out? Only once.'), 'ok');
        l4see(quiz);
      },
    }), msg, quiz);
  } });

/* ===== 12 · logic: OR and NOT ===== */
SCENES.push({ id: 'ornot', star: true, name: ['OR و NOT', 'OR and NOT'], mins: 7,
  notes: [
    ['OR: يكفي شرط واحد. قارنها معه بـ AND: في جدول AND سطر واحد نتيجته 1، وفي جدول OR ثلاثة أسطر.', 'OR: one condition is enough. Compare it with AND together: the AND table has one row ending in 1, the OR table has three.'],
    ['NOT أسهل الثلاثة: تقلب الجواب فقط. جرّبها معه بالكلام: «NOT جائع» ماذا تعني؟', 'NOT is the easiest of the three: it only flips the answer. Try it aloud with him: what does “NOT hungry” mean?'],
    ['اطلب منه جملة من يومه فيها «أو».', 'Ask him for a sentence from his own day that uses “or”.'],
  ],
  render(root, ctx) {
    head(root, this, L('«أو»… و«ليس»', '“Or”… and “not”'),
      [h('b', { class: 'ltr gold' }, 'OR'), L(' معناها «أو»: يكفي شرط واحد. و ', ' means “أو” (or): one condition is enough. And '), h('b', { class: 'ltr gold' }, 'NOT'), L(' معناها «ليس»: تقلب الجواب. جرّب الاثنتين.', ' means “ليس” (not): it flips the answer. Try them both.')]);
    const msg = h('p', { class: 'say' }), slot = h('div'), quiz = h('div', { class: 'panel q-card', hidden: true });
    quiz.style.alignSelf = 'center';
    const seen = { or: false, not: false };
    let started = false;
    const tabs = h('div', { class: 'tabs l4-tabs' }, ['or', 'not'].map(id => h('button', { class: 'tab ltr', type: 'button', 'data-g': id, onclick: () => { Snd.play('click'); show(id); } })));
    const check = () => {
      paintTabs();
      if (!seen.or || !seen.not || started) return;
      started = true; quiz.hidden = false;
      runQuiz(ctx, quiz, msg, [
        { q: L('المباراة على الجوال فقط، وليست على التلفاز. القاعدة: تلفاز OR جوال. هل أشاهدها؟', 'The match is on my phone only, not on TV. The rule: TV OR phone. Do I watch it?'),
          opts: [[L('نعم: OR يكفيه شرط واحد', 'Yes: one condition is enough for OR'), true], [L('لا: لا بدّ من الاثنين', 'No: it needs both'), false]],
          no: L('«لا بدّ من الاثنين» هي قاعدة AND. وماذا عن OR؟', '“It needs both” is the AND rule. What about OR?') },
        { q: L('اليوم إجازة. فما قيمة «NOT إجازة»؟', 'Today is a holiday. So what is “NOT holiday”?'),
          opts: [[L('خطأ (0)', 'False (0)'), true], [L('صح (1)', 'True (1)'), false]],
          no: L('NOT تقلب الجواب. «إجازة» صح، فما عكسها؟', 'NOT flips the answer. “Holiday” is true, so what is its opposite?') },
      ], (n, el) => {
        say(msg, L('ثلاث كلمات صغيرة: AND و OR و NOT. بها يأخذ كل برنامج في العالم قراراته.', 'Three small words: AND, OR and NOT. Every program in the world makes its decisions with them.'), 'gold');
        ctx.done(el);
      });
      l4see(quiz);
    };
    const GATES = {
      or: () => l4Gate({
        ins: [['📺', 'المباراة على التلفاز', 'The match is on TV'], ['📱', 'المباراة على الجوال', 'The match is on my phone']], fn: (a, b) => a || b,
        rule: [L('أشاهد المباراة إذا كانت على التلفاز ', 'I watch the match if it is on TV '), l4op('OR'), L(' على الجوال', ' on my phone')],
        on: ['⚽', 'أشاهد المباراة!', 'I watch the match!'], off: ['😴', 'لا مباراة اليوم', 'No match today'],
        all: () => {
          seen.or = true;
          say(msg, L('OR يكفيه شرط واحد: ثلاثة أسطر نتيجتها 1.', 'One condition is enough for OR: three rows end in 1.'), 'ok');
          if (!seen.not) slot.append(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => { Snd.play('pick'); show('not'); } }, L('التالي: NOT ←', 'Next: NOT →'))));
          check();
        },
      }),
      not: () => l4Gate({
        ins: [['🏖️', 'اليوم إجازة', 'Today is a holiday']], fn: a => !a,
        rule: [l4op('NOT'), L(' إجازة', ' holiday')],
        on: ['💼', 'ليس إجازة: يوم عادي', 'Not a holiday: a normal day'], off: ['🏖️', 'إجازة', 'A holiday'],
        all: () => {
          seen.not = true;
          say(msg, L('NOT تقلب الجواب: الصح يصير خطأ، والخطأ يصير صحاً.', 'NOT flips the answer: true becomes false, and false becomes true.'), 'ok');
          if (!seen.or) slot.append(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => { Snd.play('pick'); show('or'); } }, L('ارجع إلى OR ←', 'Back to OR →'))));
          check();
        },
      }),
    };
    let cur = 'or';
    const paintTabs = () => [...tabs.children].forEach(b => { b.classList.toggle('on', b.dataset.g === cur); b.textContent = b.dataset.g.toUpperCase() + (seen[b.dataset.g] ? ' ✓' : ''); });
    const show = id => { cur = id; paintTabs(); slot.replaceChildren(GATES[id]()); replay(slot, 'flip'); };
    root.append(tabs, slot, msg, quiz);
    show('or');
  } });

/* ===== 13 · the alarm truth table ===== */
SCENES.push({ id: 'alarm', star: true, name: ['جدول المنبّه', 'The alarm table'], mins: 6,
  notes: [
    ['هنا يجتمع AND مع NOT في جملة واحدة. اقرأها معه ببطء: «يوم دوام» ثم «ليس إجازة».', 'Here AND and NOT meet in one sentence. Read it slowly with him: “a weekday”, then “not a holiday”.'],
    ['السطر الأهم هو الثاني: يوم دوام لكنه إجازة العيد. الواجب يسأل عنه بالضبط.', 'The row that matters most is the second: a weekday, but it is the Eid holiday. The homework asks exactly this.'],
    ['بعد الجدول: يرسمه في دفتره بأربعة أسطر، ويكتب فوقه الجملة بالإنجليزية.', 'After the table: he draws it in his notebook with its four rows, and writes the sentence above it in English.'],
  ],
  render(root, ctx) {
    head(root, this, L('متى يرنّ المنبّه؟', 'When does the alarm ring?'),
      [L('املأ جدول الصواب ', 'Fill in the truth table '), l4term('truth table', 'جدول الصواب'), L(': في كل سطر اختر 🔔 يرنّ أو 🔕 لا يرنّ.', ': on each row choose 🔔 rings or 🔕 stays silent.')]);
    /* weekday?, holiday?, the day in words */
    const R = [[true, false, 'يوم أحد عادي', 'An ordinary Sunday'], [true, true, 'يوم أحد في إجازة العيد', 'A Sunday in the Eid holiday'], [false, false, 'يوم جمعة عادي', 'An ordinary Friday'], [false, true, 'يوم جمعة في إجازة العيد', 'A Friday in the Eid holiday']];
    const clock = h('div', { class: 'l4-alarm' }, '⏰'), msg = h('p', { class: 'say' });
    let left = R.length;
    const why = r => (r[0] && !r[1] ? L('يوم دوام = صح، و «NOT إجازة» = صح. الشرطان معاً، فيرنّ!', 'Weekday = true, and “NOT holiday” = true. Both together, so it rings!')
      : r[0] ? L('يوم دوام = صح، لكنه إجازة، فشرط «NOT إجازة» = خطأ. و AND يحتاج الشرطين، فلا يرنّ.', 'Weekday = true, but it is a holiday, so “NOT holiday” = false. AND needs both, so it stays silent.')
      : L('ليس يوم دوام، فالشرط الأول خطأ. و AND يحتاج الشرطين، فلا يرنّ.', 'It is not a weekday, so the first condition is false. AND needs both, so it stays silent.'));
    const fact = (label, v) => h('span', { class: 'l4-fact ' + (v ? 'y' : 'n') }, label + (v ? ' ✓' : ' ✗'));
    const rows = h('div', { class: 'l4-rows' }, R.map(r => {
      const want = r[0] && !r[1], row = h('div', { class: 'l4-row' });
      const pick = (v, b) => {
        if (row.classList.contains('ok')) return;
        if (v !== want) {
          replay(row, 'shake'); Snd.play('bad');
          say(msg, want ? L('يوم دوام؟ نعم. ليس إجازة؟ نعم. الشرطان تحقّقا، فماذا يفعل المنبّه؟', 'A weekday? Yes. Not a holiday? Yes. Both conditions hold, so what does the alarm do?')
            : r[0] ? L('انتبه: اليوم إجازة. فما قيمة «NOT إجازة»؟', 'Careful: today is a holiday. So what is “NOT holiday”?')
            : L('هل اليوم يوم دوام؟ تذكّر: AND يحتاج الشرطين معاً.', 'Is today a weekday? Remember: AND needs both conditions together.'), 'no');
          return;
        }
        row.classList.remove('shake'); row.classList.add('ok'); b.classList.add('right'); Snd.play('good');
        if (want) { replay(clock, 'ring'); FX.burst(...center(clock), 14); }
        left--;
        say(msg, why(r) + (left ? '' : ' ' + L('الجدول اكتمل: المنبّه يرنّ في سطر واحد فقط.', 'The table is complete: the alarm rings on one row only.')), left ? 'ok' : 'gold');
        if (!left) ctx.done(clock);
      };
      row.append(
        h('div', {}, h('b', {}, L(r[2], r[3])), h('div', { class: 'l4-facts' }, fact(L('يوم دوام', 'Weekday'), r[0]), fact(L('إجازة', 'Holiday'), r[1]))),
        h('div', { class: 'l4-ans' }, [['🔔', true], ['🔕', false]].map(a => h('button', { type: 'button', 'aria-label': a[1] ? L('يرنّ', 'Rings') : L('لا يرنّ', 'Stays silent'), onclick: e => pick(a[1], e.currentTarget) }, a[0]))));
      return row;
    }));
    root.append(clock,
      h('p', { class: 'l4-rule' }, L('المنبّه يرنّ إذا كان اليوم يوم دوام ', 'The alarm rings if today is a weekday '), l4op('AND'), ' ', l4op('NOT'), L(' إجازة', ' a holiday')),
      rows, msg);
  } });

/* ===== 14 · the star challenge: any number under 32, both ways ===== */
SCENES.push({ id: 'challenge', star: true, name: ['تحدّي النجمة', 'The star challenge'], mins: 8,
  notes: [
    ['هذا شرط نجمة الدرس: يحوّل أي رقم أقل من 32 في الاتجاهين بلا مساعدة. لا تلمّح، ولا تذكّره بالقيم.', 'This is the lesson’s star condition: he converts any number under 32 both ways without help. No hints, and do not remind him of the values.'],
    ['الورقة والقلم مسموحان: يكتب القيم الخمس بنفسه إن أراد (16 ثم 8 ثم 4 ثم 2 ثم 1).', 'Paper and pen are allowed: he may write the five values himself if he likes (16, 8, 4, 2, 1).'],
    ['الجواب الخاطئ لا يُطفئ مصباحاً. يأخذ رقماً جديداً فقط. ستة مصابيح تكفي.', 'A wrong answer never switches a bulb off. He simply gets a new number. Six bulbs are enough.'],
  ],
  render(root, ctx) {
    head(root, this, L('ستة أرقام… بلا مساعدة', 'Six numbers… with no help'), L('أرقام عشوائية أقل من 32: مرة تقرأ الثنائي، ومرة تكتبه. كل جواب صحيح يضيء مصباحاً.', 'Random numbers under 32: sometimes you read binary, sometimes you write it. Every right answer lights a bulb.'));
    const NEED = 6;
    const lamps = h('div', { class: 'l4-lamps' }, Array.from({ length: NEED }, () => h('i', {}, '💡'))), box = h('div', { class: 'panel q-card' }), msg = h('p', { class: 'say' });
    box.style.alignSelf = 'center';
    let last = 0, turn = 0;
    const again = h('div', { class: 'row', hidden: true }, h('button', { class: 'btn', type: 'button', onclick: () => { again.hidden = true; Snd.play('pick'); msg.textContent = ''; show(); } }, L('رقم جديد ←', 'A new number →')));
    const paintLamps = () => [...lamps.children].forEach((l, i) => l.classList.toggle('on', i < S.chal));
    const pickN = () => { let n; do n = 3 + Math.floor(Math.random() * 29); while (n === last); last = n; return n; };
    const after = (ok, text) => {
      l4lock(ctx, box); turn++;
      if (!ok) { Snd.play('bad'); say(msg, text, 'no'); again.hidden = false; l4see(again); return; }
      S.chal++; save(); paintLamps(); Snd.play('good'); FX.burst(...center(lamps), 14); say(msg, text, 'ok');
      setTimeout(() => { if (ctx.alive) show(); }, 1200);
    };
    const win = quiet => {
      box.replaceChildren(h('div', { class: 'badge' }, '🏆'), h('p', { class: 'q-text' }, L('ستة من ستة! تحوّل أي رقم أقل من 32 في الاتجاهين.', 'Six out of six! You convert any number under 32, both ways.')),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => { S.chal = 0; save(); paintLamps(); msg.textContent = ''; Snd.play('pick'); show(); } }, L('العب مرة أخرى', 'Play again')));
      say(msg, L('هذه نجمة الدرس. أرِ معلّمك أنك تفعلها وحدك.', 'This is the lesson’s star. Show your tutor you can do it alone.'), 'gold');
      if (quiet) return;
      Snd.play('win'); ctx.done(box);
    };
    const show = () => {
      if (S.chal >= NEED) { win(false); return; }
      const n = pickN();
      if (turn % 2 === 0) l4AskDec(ctx, box, n, false, (ok, typed) => after(ok, ok ? L('صحيح! ', 'Correct! ') + l4bits(n) + ' = ' + n
        : L(`كتبت ${typed}، والصحيح ${n}: المصابيح المضيئة ${l4lit(n).join(' و ')}. لا بأس، خذ رقماً جديداً.`, `You typed ${typed}; it is ${n}: the lit bulbs are ${l4lit(n).join(' and ')}. No problem, take a new number.`)));
      else l4AskBin(ctx, box, n, false, (ok, got, text) => after(ok, ok ? L('صحيح! ', 'Correct! ') + n + ' = ' + text
        : L(`كتبت ${text} وهو يساوي ${got}. الصحيح: ${l4bits(n)}. لا بأس، خذ رقماً جديداً.`, `You wrote ${text}, which equals ${got}. It should be ${l4bits(n)}. No problem, take a new number.`)));
    };
    root.append(lamps, box, msg, again);
    paintLamps();
    if (S.chal >= NEED) win(true); else show();
  } });

/* ===== 15 · dictionary, 16 · teach-back, 17 · finale (the shared closing stations from kit.js) ===== */
dictStation({ title: ['إحدى عشرة كلمة صارت لك', 'Eleven words are now yours'], terms: [
  ['data', 'بيانات', 'كل ما يحفظه الحاسوب: أرقام وحروف وصور', 'Everything a computer stores: numbers, letters, pictures'],
  ['bit', 'بت: خانة واحدة، 0 أو 1', 'مصباح واحد: أصغر قطعة بيانات', 'One bulb: the smallest piece of data'],
  ['byte', 'بايت: 8 بتات', 'ثمانية مصابيح معاً: 256 قيمة', 'Eight bulbs together: 256 values'],
  ['binary', 'النظام الثنائي', 'العدّ برقمين فقط: 0 و 1', 'Counting with two digits only: 0 and 1'],
  ['decimal', 'النظام العشري', 'عدّنا المعتاد: من 0 إلى 9', 'Our everyday counting: 0 to 9'],
  ['kilobyte · megabyte · gigabyte', 'كيلوبايت · ميغابايت · غيغابايت', 'وحدات الحجم: كل واحدة أكبر بألف مرة تقريباً', 'Units of size: each about a thousand times bigger'],
  ['logic', 'المنطق', 'قواعد الصواب والخطأ', 'The rules of true and false'],
  ['AND', 'و', 'لا بدّ من الشرطين معاً', 'Both conditions are needed'],
  ['OR', 'أو', 'يكفي شرط واحد', 'One condition is enough'],
  ['NOT', 'ليس (النفي)', 'تقلب الجواب', 'It flips the answer'],
  ['truth table', 'جدول الصواب', 'كل الاحتمالات ونتيجة كل واحد', 'Every case and its result'],
] });

teachStation({
  qs: [
    [['لماذا يستخدم الحاسوب 0 و 1 فقط؟ وكيف تقرأ الرقم `01101`؟', 'Why does a computer use only 0 and 1? And how do you read the number `01101`?'],
      ['لأنه مصنوع من مفاتيح، والمفتاح له حالتان فقط: شغّال (1) أو مطفأ (0). كل خانة مصباح قيمته ضعف الذي على يمينه، وأجمع المضيء فقط: 8 + 4 + 1 = 13.', 'Because it is built from switches, and a switch has only two states: on (1) or off (0). Each place is a bulb worth double the one on its right, and I add only the lit ones: 8 + 4 + 1 = 13.']],
    [['ما الفرق بين `AND` و `OR`؟ أعطِ مثالاً من يومك لكل واحدة.', 'What is the difference between `AND` and `OR`? Give an example from your day for each.'],
      ['`AND` يحتاج الشرطين معاً: أخرج إذا خلّصت الواجب `AND` معي السيارة. و `OR` يكفيه شرط واحد: أشاهد المباراة على التلفاز `OR` على الجوال.', '`AND` needs both conditions: I go out if my homework is done `AND` I have the car. One is enough for `OR`: I watch the match on TV `OR` on my phone.']],
  ],
  sents: ['A bit is zero or one.', 'A byte has eight bits.', 'AND needs both. OR needs one.'],
});

finaleStation({
  title: ['صرت تقرأ لغة الحاسوب يا مازن', 'You can read the computer’s language now, Mazen'],
  shape: ['هذه كوكبة اليوم: مصباح 💡. مفتاح واحد صغير، شغّال أو مطفأ، ومنه يُبنى كل ما في الحاسوب.', 'This is today’s constellation: a light bulb 💡. One small switch, on or off, and everything in a computer is built from it.'],
  certK: ['✦ الدرس الرابع: اللغة السرّية للمفاتيح ✦', '✦ Lesson four: the secret language of switches ✦'],
  cert: ['عدّ بالنظام الثنائي بيد واحدة، وفكّ رسالة سرّية، وملأ جدول الصواب.', 'counted in binary on one hand, cracked a secret message, and filled in a truth table.'],
  badges: () => {
    const b = [];
    if (S.age) b.push(['✋ ' + L('رقمه باليد: ', 'His number by hand: '), l4ltr(l4bits(S.age) + ' = ' + S.age)]);
    if (S.word) b.push(['🔐 ' + L('شفّر الكلمة: ', 'He encoded: '), l4ltr(S.word)]);
    if (S.chal >= 6) b.push('🏆 ' + L('تحدّي النجمة: 6 من 6', 'Star challenge: 6 of 6'));
    return b;
  },
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن. تُصحَّح فوراً، وترى درجتك من 21.', '15 questions you solve on Mazen’s platform. They are marked at once, and you see your score out of 21.']],
    ['✍️', ['مهمة الورقة', 'The paper task'], ['على ورقة: حوّل الرقمين `18` و `30` إلى النظام الثنائي وارسم المصابيح الخمسة لكل رقم. ثم اختر كلمة إنجليزية من 4 حروف واكتبها بشيفرة الخمس خانات (`A=1` حتى `Z=26`)، كل حرف في سطر. صوّر الورقة وارفعها في السؤال الأخير.', 'On paper: convert `18` and `30` to binary and draw the five bulbs for each number. Then choose a 4-letter English word and write it in five-bit code (`A=1` to `Z=26`), one letter per line. Photograph the page and upload it in the last question.']],
  ],
  next: ['في المرة القادمة: الروبوت الحرفي 🤖. تكتب له خطوات الشاي، فينفّذها حرفاً حرفاً… ويسكب الماء على الطاولة!', 'Next time: the literal robot 🤖. You write it the steps for making tea, and it follows them to the letter… and pours the water on the table!'],
  notes: [
    ['نجمة الدرس الرابع على المنصة تُمنح إذا حوّل أي رقم أقل من 32 في الاتجاهين بلا مساعدة. اختبره برقمين من عندك على الورق.', 'Star 4 on the platform is earned if he converts any number under 32 both ways without help. Test him with two numbers of your own on paper.'],
    ['إن احتاج مساعدة قل له بخفّة: النجمة تنتظرك المرة القادمة.', 'If he needed help, say lightly: the star is waiting for you next time.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس الخامس.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 5.'],
  ],
});
