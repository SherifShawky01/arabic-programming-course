/* ===== 11 · practice 5: read marks until -1, then show the average ===== */
SCENES.push({ id: 'avg', star: true, name: ['حتى يكتب ⁦-1⁩', 'Until -1'], mins: 7,
  notes: [
    ['هنا لا نعرف كم مرة ستدور الحلقة: المستخدم هو الذي يقرّر متى يتوقف، حين يكتب ⁦-1⁩.', 'Here we do not know how many times the loop will turn: the user decides when to stop, by typing -1.'],
    ['⁦-1⁩ ليست درجة. هي إشارة توقّف فقط، ولذلك لا تدخل في المجموع.', '-1 is not a mark. It is only a stop signal, which is why it is never added to the total.'],
    ['متغيّران من جديد: total يجمع، و count عدّاد يعدّ الدرجات. والمتوسط = المجموع ÷ العدد، كما في درس الجداول.', 'Two variables again: total adds up, and count is a counter of the marks. The average = total ÷ count, as in the spreadsheet lesson.'],
    ['بعد الأسئلة يظهر مخطط الشيفرة نفسها، ويختار رمز ثلاثة من سطورها. كم معيّناً فيه؟ واحد، ويرجع إليه سهم. ثم يرسمه بيده على ورقة.', 'After the questions the chart of the same pseudocode appears, and he chooses the symbol for three of its lines. How many diamonds? One, with an arrow coming back to it. Then he draws it by hand on paper.'],
  ],
  render(root, ctx) {
    head(root, this, L('اقرأ الدرجات حتى يكتب المستخدم ⁦-1⁩', 'Read marks until the user types -1'), L('أنت المستخدم هذه المرة. أدخل الدرجات الثلاث واحدة واحدة، ثم أدخل ⁦-1⁩ لتقول: انتهيت.', 'You are the user this time. Enter the three marks one at a time, then enter -1 to say: I am done.'));
    const C = l10Code([
      [0, 'START'],
      [0, 'SET total ← 0', 'المجموع يبدأ من 0', 'The total starts at 0'],
      [0, 'SET count ← 0', 'العدّاد يبدأ من 0', 'The counter starts at 0'],
      [0, 'INPUT mark', 'اقرأ أول درجة', 'Read the first mark'],
      [0, 'WHILE mark <> -1', 'ما دامت الدرجة لا تساوي ⁦-1⁩', 'As long as the mark is not equal to -1'],
      [1, 'SET total ← total + mark', 'أضف الدرجة إلى المجموع', 'Add the mark to the total'],
      [1, 'SET count ← count + 1', 'زِد العدّاد بمقدار 1', 'Add 1 to the counter'],
      [1, 'INPUT mark', 'اقرأ الدرجة التالية', 'Read the next mark'],
      [0, 'ENDWHILE', 'ارجع إلى السؤال', 'Go back to the question'],
      [0, 'OUTPUT total / count', 'اعرض المتوسط: المجموع ÷ العدد', 'Show the average: total ÷ count'],
      [0, 'END'],
    ]);
    /* the same algorithm as a chart: three of its symbols start empty, and he chooses them near the end */
    const F = l10Flow([
      { id: 'start', t: 'oval', code: 'START' }, { t: 'arr' },
      { id: 's1', t: 'box', code: 'SET total ← 0' }, { t: 'arr' },
      { id: 's2', t: 'box', code: 'SET count ← 0' }, { t: 'arr' },
      { id: 'in', t: 'para', code: 'INPUT mark' }, { t: 'arr' },
      { id: 'q', t: 'dia', code: 'mark <> -1 ?', ph: true, side: { drop: true, lab: ['لا ↓', 'No ↓'] } },
      { t: 'arr', ar: 'نعم ↓', en: 'Yes ↓' },
      { id: 'add', t: 'box', code: 'SET total ← total + mark', ph: true }, { t: 'arr' },
      { id: 'inc', t: 'box', code: 'SET count ← count + 1' }, { t: 'arr' },
      { id: 'in2', t: 'para', code: 'INPUT mark', ph: true },
      { t: 'arr', ar: '', en: '', ret: true },
      { t: 'arr', ar: '', en: '', side: { t: 'arr', ar: '↘', en: '↙' } },
      { id: 'out', t: 'para', code: 'OUTPUT total / count' }, { t: 'arr' },
      { id: 'end', t: 'oval', code: 'END' },
    ]);
    F.rail(15, 7); F.pipe(9, 15); F.el.hidden = true;
    const B = l10Boxes(['mark', 'total', 'count']), ask = h('div', { class: 'l10-ask' }), msg = h('p', { class: 'say' });
    let total = 0, count = 0, busy = false;
    const last = () => ask.replaceChildren(h('p', { class: 'q-text' }, L('أيّ متغيّر هنا هو العدّاد (counter)؟', 'Which variable here is the counter (عدّاد)?')),
      options(shuffle([[l10C('count'), true], [l10C('total'), false], [l10C('mark'), false]]), (ok, el) => {
        if (!ok) { say(msg, L('العدّاد يزيد 1 في كل دورة ليعدّ. أيّ سطر فيه «+ 1»؟', 'A counter goes up by 1 on each round, to count. Which line has “+ 1” in it?'), 'no'); return; }
        say(msg, L('نعم: count عدّاد (counter) يعدّ الدرجات، و total يجمعها. والحلقة هنا يوقفها المستخدم نفسه.', 'Yes: count is a counter of the marks, and total adds them up. And here the user is the one who stops the loop.'), 'gold');
        ctx.done(el);
      }));
    /* [node, the line of pseudocode, its row in the code box, the shape] */
    const PICK = [['q', 'WHILE mark <> -1', 4, 'dia'], ['add', 'SET total ← total + mark', 5, 'box'], ['in2', 'INPUT mark', 7, 'para']];
    const WHY = {
      dia: ['WHILE تسأل سؤالاً جوابه نعم أو لا في كل دورة. أيّ رمز نكتب فيه السؤال؟', 'WHILE asks a yes-or-no question on every round. Which symbol holds a question?'],
      box: ['SET ليست سؤالاً، ولا إدخالاً من المستخدم. هي عملية (process) ينفّذها الحاسوب.', 'SET is not a question, and not input from the user. It is a process the computer carries out.'],
      para: ['INPUT: قيمة تدخل من المستخدم. أيّ رمز للإدخال والإخراج؟', 'INPUT: a value comes in from the user. Which symbol is for input and output?'],
    };
    const OKS = {
      dia: ['صحيح: سؤال الحلقة في المعيّن، والسهم يرجع إليه من الأسفل.', 'Correct: the loop’s question goes in the diamond, and the arrow comes back to it from below.'],
      box: ['صحيح: كل سطر SET عملية، ومكانه المستطيل.', 'Correct: every SET line is a process, and it goes in the rectangle.'],
    };
    const chart = k => {
      const [id, line, row, want] = PICK[k];
      F.el.hidden = false; C.run(row); F.run(id);
      ask.replaceChildren(h('div', { class: 'kicker' }, L('مخطط الشيفرة نفسها', 'The same pseudocode as a chart') + ' · ' + (k + 1) + ' / ' + PICK.length), h('p', { class: 'q-text' }, l10C(line), L(' في أيّ رمز نرسمه؟', ' goes in which symbol?')),
        l10Shapes((s, b) => {
          if (s !== want) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(...WHY[want]), 'no'); return; }
          F.reveal(id); Snd.play('good');
          if (k + 1 < PICK.length) { say(msg, L(...OKS[want]), 'ok'); chart(k + 1); return; }
          C.run(-1); F.run(null);
          ask.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L('المخطط كامل', 'The chart is complete')));
          say(msg, L('معيّن واحد يرجع إليه سهم، وطريق «لا» يذهب إلى OUTPUT ثم END. خوارزمية واحدة، بطريقتين.', 'One diamond with an arrow coming back to it, and the “no” path goes to OUTPUT, then END. One algorithm, two ways.'), 'ok');
          l10Later(ctx, last, 2200);
        }));
    };
    const why = () => ask.replaceChildren(h('p', { class: 'q-text' }, L('لماذا لم تدخل ⁦-1⁩ في المجموع؟', 'Why was -1 not added to the total?')),
      options(shuffle([
        [L('لأن الحلقة تتوقف حين يكون mark يساوي ⁦-1⁩', 'Because the loop stops when mark equals -1'), true],
        [L('لأن ⁦-1⁩ رقم صغير جداً', 'Because -1 is a very small number'), false],
        [L('لأن الحاسوب لا يعرف الأرقام السالبة', 'Because a computer does not know negative numbers'), false],
      ]), ok => {
        if (!ok) { say(msg, L('اقرأ سطر WHILE: ما دامت الدرجة لا تساوي ⁦-1⁩. فماذا يحدث حين تساوي ⁦-1⁩؟', 'Read the WHILE line: as long as the mark is not equal to -1. So what happens when it does equal -1?'), 'no'); return; }
        say(msg, L('صحيح: ⁦-1⁩ إشارة توقّف، وليست درجة.', 'Correct: -1 is a stop signal, not a mark.'), 'ok');
        l10Later(ctx, () => { msg.textContent = ''; chart(0); }, 1400);
      }));
    const output = () => {
      C.run(9);
      const want = total / count;
      ask.replaceChildren(h('p', { class: 'q-text' }, L('الحلقة توقفت. ', 'The loop stopped. '), l10C('total = ' + total), ' ', l10C('count = ' + count), L(' · ماذا يعرض السطر الأخير؟ اكتب الرقم.', ' · what does the last line show? Type the number.')),
        l10Field((raw, inp) => {
          const v = l10Num(raw);
          if (v !== want) { Snd.play('bad'); replay(inp, 'shake'); say(msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : L(`المتوسط = المجموع ÷ العدد. اقسم ${total} على ${count}.`, `The average = total ÷ count. Divide ${total} by ${count}.`), 'no'); return; }
          Snd.play('good'); inp.disabled = true;
          say(msg, L(`صحيح: ⁦${total} ÷ ${count} = ${want}⁩. هذا هو المتوسط.`, `Correct: ${total} ÷ ${count} = ${want}. That is the average.`), 'ok');
          l10Later(ctx, why, 1500);
        }));
    };
    const enter = async (v, btn) => {
      if (busy) return;
      if (v === -1 && !count) { replay(btn, 'shake'); Snd.play('bad'); say(msg, L('أدخل درجة واحدة على الأقل قبل ⁦-1⁩. بلا درجات لا يوجد متوسط.', 'Enter at least one mark before -1. With no marks there is no average.'), 'no'); return; }
      busy = true; Snd.play('pick'); B.set('mark', v); btn.disabled = true;
      C.run(4); await l10Wait(600); if (!ctx.alive) return;
      if (v === -1) { say(msg, L('mark يساوي ⁦-1⁩: الشرط لم يعد صحيحاً، فخرجنا من الحلقة.', 'mark equals -1: the condition is no longer true, so we left the loop.'), 'ok'); output(); return; }
      C.run(5); total += v; B.set('total', total); await l10Wait(550); if (!ctx.alive) return;
      C.run(6); count++; B.set('count', count); await l10Wait(550); if (!ctx.alive) return;
      C.run(7); busy = false;
      say(msg, L(`${v} لا تساوي ⁦-1⁩، فدارت الحلقة: ⁦total = ${total}⁩ و ⁦count = ${count}⁩. والآن تنتظر الدرجة التالية.`, `${v} is not -1, so the loop turned: total = ${total} and count = ${count}. Now it waits for the next mark.`), 'ok');
    };
    ask.append(h('p', { class: 'q-text' }, L('ماذا يكتب المستخدم؟', 'What does the user type?')),
      h('div', { class: 'l10-bank l10-four', dir: 'ltr' }, [80, 60, 70, -1].map(v => h('button', { class: 'l10-key', type: 'button', 'data-v': v, onclick: e => enter(v, e.currentTarget) }, String(v)))));
    root.append(C.el, F.el, h('div', { class: 'l10-ctl' }, B.el, ask, msg));
    B.set('total', 0); B.set('count', 0); C.run(3);
  } });

/* ===== 12 · practice 6: repair the drinks machine ===== */
SCENES.push({ id: 'fix', star: true, name: ['أصلح الآلة', 'Repair it'], mins: 6,
  notes: [
    ['هذه آلة أول الدرس. الخط الأحمر هو السهم الخاطئ. دعه يقرّر وحده إلى أين يجب أن يذهب.', 'This is the machine from the start of the lesson. The red line is the wrong arrow. Let him decide alone where it should go.'],
    ['كل اختيار خاطئ له نتيجة مكتوبة. دعه يقرؤها: هكذا يفكّر المبرمج قبل أن يغيّر شيئاً.', 'Every wrong choice has its result written out. Have him read it: this is how a programmer thinks before changing anything.'],
    ['بعد الإصلاح ما زالت حلقة: السهم يرجع إلى أعلى. الفرق أن المال يتغيّر في كل دورة، فتنتهي.', 'After the repair it is still a loop: the arrow goes back up. The difference is that the money changes on every round, so it ends.'],
    ['الجملة التي تبقى: الحلقة تنتهي إذا تغيّر في داخلها شيء يسأل عنه السؤال.', 'The sentence that must stay: a loop ends if something the question asks about changes inside it.'],
  ],
  render(root, ctx) {
    head(root, this, L('أصلح آلة المشروبات', 'Repair the drinks machine'), L('السهم الأحمر هو الخطأ: يرجع إلى السؤال نفسه. اضغط في المخطط الشكل الذي يجب أن يرجع إليه السهم.', 'The red arrow is the mistake: it goes back to the same question. In the chart, tap the shape the arrow should go back to.'));
    const F = l10Machine(), chips = h('div', { class: 'l10-chips' }), ask = h('div', { class: 'l10-ask' }), msg = h('p', { class: 'say' });
    F.rail(7, 3, 'bad');
    const WRONG = {
      start: ['لا يدخل سهم إلى رمز البداية: البداية تُنفَّذ مرة واحدة. اختر الشكل الذي يُدخل فيه الزبون المال.', 'No arrow goes into the start symbol: the start runs once. Pick the shape where the customer puts money in.'],
      q: ['هذا هو الخطأ نفسه: السهم يرجع إلى السؤال، والمال لم يتغيّر. حلقة لا تنتهي.', 'That is the very same mistake: the arrow goes back to the question, and the money has not changed. An infinite loop.'],
      give: ['هكذا تعطي الآلة مشروباً والمال لا يكفي! صاحب الآلة سيخسر.', 'That way the machine gives a drink when the money is not enough! Its owner would lose.'],
      end: ['هكذا تنتهي الآلة، ولا يأخذ الزبون فرصة ليضيف مالاً. نريده أن يكمل المبلغ.', 'That way the machine ends, and the customer gets no chance to add money. We want him to make up the amount.'],
    };
    const done = () => {
      F.run(null);
      ask.replaceChildren(h('p', { class: 'q-text' }, L('🥤 الآلة تعمل! أصلحتها بسهم واحد.', '🥤 The machine works! You repaired it with one arrow.')));
      Snd.play('win'); FX.confetti(90);
      say(msg, L('ما زالت حلقة تكرار (loop): السهم يرجع إلى أعلى. لكن المال يتغيّر في كل دورة، فتنتهي. الحلقة التي لا يتغيّر فيها شيء لا تنتهي.', 'It is still a loop: the arrow goes back up. But the money changes on every round, so it ends. A loop in which nothing changes never ends.'), 'gold');
      ctx.done(F.n.give);
    };
    ask.append(h('p', { class: 'q-text' }, L('بعد «المال لا يكفي»: إلى أين يجب أن يذهب السهم؟ اضغط الشكل في المخطط.', 'After “not enough money”: where should the arrow go? Tap the shape in the chart.')));
    F.pick(['start', 'in', 'q', 'give', 'end'], (id, el) => {
      if (id !== 'in') { replay(el, 'shake'); Snd.play('bad'); say(msg, L(...WRONG[id]), 'no'); return; }
      F.pick(null); F.rail(7, 1, 'ok'); Snd.play('good'); FX.burst(...center(el), 16);
      say(msg, L('نعم: يرجع إلى «أدخل المال»، فيضيف الزبون ما ينقص. الآن جرّب الآلة بعد الإصلاح.', 'Yes: back to “Insert money”, so the customer adds what is missing. Now try the machine after the repair.'), 'ok');
      l10Later(ctx, () => { msg.textContent = ''; l10Walk(F, { chips, ask, msg }, true, done); }, 1700);
    });
    root.append(F.el, h('div', { class: 'l10-ctl' }, chips, ask, msg));
  } });

/* ===== 13 · alone: letters A to F, a decision inside a decision ===== */
SCENES.push({ id: 'alone', star: true, name: ['⭐ وحدك', '⭐ Alone'], mins: 12,
  notes: [
    ['هذه المحطة يحلّها وحده. اسكت: لا تلميح، ولا إشارة بالعين. التلميح الأحمر على الشاشة يكفيه.', 'He solves this station alone. Stay silent: no hints, not even with your eyes. The red hint on the screen is enough for him.'],
    ['الجديد هنا: معيّن داخل طريق «لا» لمعيّن آخر. السؤال الثاني لا يُسأل إلا إذا كان جواب الأول «لا».', 'What is new here: a diamond inside the “no” path of another diamond. The second question is only asked if the answer to the first was “no”.'],
    ['الرمز ⁦>=⁩ معناه «أكبر من أو يساوي». الدرجة 70 تأخذ C لأن ⁦70 >= 70⁩ صحيحة.', 'The sign >= means “more than or equal to”. A mark of 70 gets C because 70 >= 70 is true.'],
    ['نجمة الدرس العاشر على المنصة: يحوّل شيفرة فيها قرار واحد وحلقة واحدة إلى مخطط صحيح، ثم العكس، بلا مساعدة. اختبره على ورقة بعد هذه المحطة.', 'Star 10 on the platform: he turns pseudocode with one decision and one loop into a correct chart, and back again, without help. Test him on paper after this station.'],
  ],
  render(root, ctx) {
    head(root, this, L('وحدك: من الدرجة إلى الحرف', 'On your own: from a mark to a letter'), L('هذه المحطة لك وحدك، والأستاذ صامت. في المخطط أربعة أسئلة، كل سؤال داخل طريق «لا» للسؤال الذي قبله.', 'This station is yours alone, and your tutor stays silent. The chart has four questions, each one inside the “no” path of the one before it.'));
    const T = [[90, 'A'], [80, 'B'], [70, 'C'], [60, 'D']];
    const rows = [{ id: 'start', t: 'oval', code: 'START' }, { t: 'arr' }, { id: 'in', t: 'para', code: 'INPUT mark' }];
    T.forEach(([t, l], i) => rows.push({ t: 'arr', ar: i ? 'لا ↓' : '↓', en: i ? 'No ↓' : '↓' }, { id: 'q' + t, t: 'dia', code: 'mark >= ' + t + ' ?', side: { id: l, t: 'para', code: 'OUTPUT "' + l + '"', out: true, lab: ['نعم ←', 'Yes →'] } }));
    rows.push({ t: 'arr', ar: 'لا ↓', en: 'No ↓' }, { id: 'F', t: 'para', code: 'OUTPUT "F"' }, { t: 'arr', side: { t: 'arr', ar: '↘', en: '↙', inn: true } }, { id: 'end', t: 'oval', code: 'END' });
    const F = l10Flow(rows), B = l10Boxes(['mark']), scr = l10Screen(), ask = h('div', { class: 'l10-ask' }), msg = h('p', { class: 'say' }), codeSlot = h('div', { class: 'q-wrap' });
    /* every OUTPUT has a flow line to END: the four side ones join a line down the far edge (rows 5 to 12), which turns in above END */
    F.far(5, 12);
    const MARKS = [85, 62];
    let r = 0;
    const walking = () => ask.replaceChildren(h('p', { class: 'hint' }, L('الحاسوب يمشي على المخطط…', 'The computer is walking the chart…')));
    const question = (mark, t) => new Promise(res => {
      const want = mark >= t;
      const yn = (ans, label) => h('button', { class: 'btn' + (ans ? '' : ' ghost'), type: 'button', onclick: e => {
        if (ans !== want) { replay(e.currentTarget, 'shake'); Snd.play('bad'); say(msg, L(`قارن الرقمين: ${mark} و ${t}. الرمز ⁦>=⁩ معناه «أكبر من أو يساوي».`, `Compare the two numbers: ${mark} and ${t}. The sign >= means “more than or equal to”.`), 'no'); return; }
        Snd.play('good'); msg.textContent = ''; res(ans);
      } }, label);
      ask.replaceChildren(h('p', { class: 'q-text' }, l10C('mark = ' + mark), L(' · هل ', ' · is '), l10C('mark >= ' + t), L('؟', '?')), h('div', { class: 'row' }, yn(true, L('نعم', 'Yes')), yn(false, L('لا', 'No'))));
    });
    const last = () => {
      const C = l10Code([
        [0, 'START'], [0, 'INPUT mark'], [0, 'IF mark >= 90 THEN','⁦>=⁩ أكبر من أو يساوي', '>= more than or equal to'], [1, 'OUTPUT "A"'], [0, 'ELSE', 'وإلّا: سؤال جديد', 'Otherwise: a new question'],
        [1, 'IF mark >= 80 THEN'], [2, 'OUTPUT "B"'], [1, 'ELSE'],
        [2, 'IF mark >= 70 THEN'], [3, 'OUTPUT "C"'], [2, 'ELSE'],
        [3, 'IF mark >= 60 THEN'], [4, 'OUTPUT "D"'], [3, 'ELSE'], [4, 'OUTPUT "F"'], [3, 'ENDIF'],
        [2, 'ENDIF'], [1, 'ENDIF'], [0, 'ENDIF', 'لكل IF كلمة ENDIF تغلقها', 'Every IF has an ENDIF that closes it'], [0, 'END'],
      ]);
      codeSlot.replaceChildren(h('p', { class: 'sec-label' }, L('وهذه شيفرة المخطط نفسه', 'And this is the same chart as pseudocode')), C.el);
      ask.replaceChildren(h('p', { class: 'q-text' }, L('معيّن داخل طريق «لا» لمعيّن آخر. كيف نكتبه في الشيفرة؟', 'A diamond inside the “no” path of another diamond. How do we write it in pseudocode?')),
        options(shuffle([[L('IF جديدة داخل ELSE', 'A new IF inside the ELSE'), true], [L('WHILE داخل WHILE', 'A WHILE inside a WHILE'), false], [L('START جديدة', 'A new START'), false]]), (ok, el) => {
          if (!ok) { say(msg, L('لا يتكرّر شيء هنا، فلا WHILE. والخوارزمية لها START واحدة. المعيّن سؤال: أيّ كلمة تسأل؟', 'Nothing repeats here, so no WHILE. And an algorithm has only one START. A diamond is a question: which word asks?'), 'no'); return; }
          Snd.play('win'); FX.confetti(120);
          say(msg, L('نعم: قرار داخل قرار. مشيت على المخطط وحدك، وقرأت شيفرته. هذا ما يطلبه الاختبار.', 'Yes: a decision inside a decision. You walked the chart alone and read its pseudocode. This is what an exam asks for.'), 'gold');
          ctx.done(el);
        }));
      l10Show(codeSlot);
    };
    /* two marks with no chart walking: he types the letter */
    const TYPED = [
      [70, 'C', v => (v === 'D' ? L('هل ⁦70 >= 70⁩؟ نعم: الرمز ⁦>=⁩ يقبل التساوي. فلا نصل إلى سؤال 60.', 'Is 70 >= 70? Yes: the sign >= accepts equal. So we never reach the question about 60.') : L('امشِ على الأسئلة بالترتيب: ⁦70 >= 90⁩؟ لا. ⁦70 >= 80⁩؟ لا. ⁦70 >= 70⁩؟', 'Walk the questions in order: 70 >= 90? No. 70 >= 80? No. 70 >= 70?'))],
      [59, 'F', v => (v === 'D' ? L('هل ⁦59 >= 60⁩؟ لا. فلم يبقَ إلا الطريق الأخير.', 'Is 59 >= 60? No. So only the last path is left.') : L('59 أصغر من 90 ومن 80 ومن 70 ومن 60. جواب كل سؤال «لا». ماذا في آخر طريق؟', '59 is less than 90, 80, 70 and 60. Every answer is “no”. What is at the end of the last path?'))],
    ];
    const typed = k => {
      const [mark, want, hint] = TYPED[k];
      F.run(null); B.set('mark', mark); scr.set('?');
      ask.replaceChildren(h('p', { class: 'q-text' }, L(`الآن في رأسك، بلا ضغط: الدرجة ${mark}. أيّ حرف يظهر؟ اكتب الحرف.`, `Now in your head, with no tapping: the mark is ${mark}. Which letter appears? Type the letter.`)),
        l10Field((raw, inp) => {
          const v = String(raw).trim().toUpperCase();
          if (v !== want) { Snd.play('bad'); replay(inp, 'shake'); say(msg, /^[A-F]$/.test(v) ? hint(v) : L('اكتب حرفاً واحداً بالإنجليزية: A أو B أو C أو D أو F.', 'Type one English letter: A, B, C, D or F.'), 'no'); return; }
          Snd.play('good'); inp.disabled = true; scr.set(want); F.run(want);
          say(msg, L(`صحيح: الدرجة ${mark} تأخذ ${want}.`, `Correct: a mark of ${mark} gets ${want}.`), 'ok');
          l10Later(ctx, () => { msg.textContent = ''; if (k + 1 < TYPED.length) typed(k + 1); else last(); }, 1500);
        }, { text: true, max: 1 }));
    };
    const walk = async () => {
      const mark = MARKS[r];
      walking(); scr.set('');
      F.run('start'); await l10Wait(500); if (!ctx.alive) return;
      F.run('in'); B.set('mark', mark); await l10Wait(800); if (!ctx.alive) return;
      let letter = 'F';
      for (const [t, l] of T) {
        F.run('q' + t);
        const yes = await question(mark, t); if (!ctx.alive) return;
        walking();
        if (yes) { letter = l; break; }
      }
      F.run(letter); scr.set(letter); Snd.play('good'); await l10Wait(900); if (!ctx.alive) return;
      F.run('end'); await l10Wait(500); if (!ctx.alive) return;
      r++;
      say(msg, L(`الدرجة ${mark} تأخذ الحرف ${letter}.`, `A mark of ${mark} gets the letter ${letter}.`), 'ok');
      if (r < MARKS.length) setup(); else l10Later(ctx, () => { msg.textContent = ''; typed(0); }, 1500);
    };
    const setup = () => { F.run(null); ask.replaceChildren(h('p', { class: 'q-text' }, L(`المستخدم كتب الدرجة ${MARKS[r]}. امشِ على المخطط وأجب عن أسئلته.`, `The user typed the mark ${MARKS[r]}. Walk the chart and answer its questions.`)), h('div', { class: 'row' }, l10Btn(L(`▶ شغّل بالدرجة ${MARKS[r]}`, `▶ Run with ${MARKS[r]}`), () => { Snd.play('pick'); msg.textContent = ''; walk(); }))); };
    root.append(F.el, h('p', { class: 'hint center' }, L('بعد كل حرف يذهب سهم إلى النهاية (END): الخط الجانبي يجمع الأسهم الأربعة.', 'After every letter an arrow goes to the end (END): the line at the side collects the four arrows.')), codeSlot, h('div', { class: 'l10-ctl' }, h('div', { class: 'row' }, B.el, scr.el), ask, msg));
    setup();
  } });

/* ===== 14 · dictionary, 15 · teach-back, 16 · finale ===== */
dictStation({ title: ['عشر كلمات صارت لك', 'Ten words are now yours'],
  notes: [
    ['يقرأ الكلمة الإنجليزية بصوت مسموع قبل أن يختار. النطق جزء من التمرين.', 'He reads the English word aloud before choosing. Saying it is part of the practice.'],
    ['الأسماء الخمسة الأولى أسماء رموز. سؤال «صِل الاسم بمعناه» في واجب المنصة يستخدم هذه الكلمات نفسها.', 'The first five names are symbol names. The “match the name to its meaning” question in the platform homework uses these very words.'],
    ['بعد الجدول: ينقل الكلمات إلى دفتره بخط يده، ويرسم بجانب كل اسم رمز شكله.', 'After the table: he copies the words into his notebook by hand, and draws each symbol’s shape beside its name.'],
  ],
  terms: [
  ['terminator', 'رمز البداية والنهاية', 'الشكل البيضاوي: كل مخطط يبدأ به وينتهي به', 'The oval: every chart starts and ends with it'],
  ['process symbol', 'رمز العملية', 'المستطيل: عملية ينفّذها الحاسوب', 'The rectangle: something the computer does'],
  ['decision symbol', 'رمز القرار', 'المعيّن: سؤال يخرج منه طريقان', 'The diamond: a question with two paths leaving it'],
  ['input and output symbol', 'رمز الإدخال والإخراج', 'متوازي الأضلاع: قيمة تدخل أو تُعرض', 'The parallelogram: a value goes in or is shown'],
  ['flow line', 'سهم الاتجاه', 'السهم الذي يدلّ على الخطوة التالية', 'The arrow that points to the next step'],
  ['variable', 'متغيّر', 'اسم يحفظ قيمة', 'A name that holds a value'],
  ['assignment', 'الإسناد', 'وضع قيمة في متغيّر', 'Putting a value in a variable'],
  ['selection', 'الاختيار', 'تنفيذ طريق من طريقين', 'Running one path out of two'],
  ['loop', 'حلقة تكرار', 'خطوات تُعاد ما دام الشرط صحيحاً', 'Steps repeated as long as the condition is true'],
  ['counter', 'عدّاد', 'متغيّر يعدّ المرات', 'A variable that counts the rounds'],
] });

teachStation({
  qs: [
    [['ما الرموز الخمسة في المخطط الانسيابي `flowchart`؟ وماذا نرسم في كل رمز؟', 'What are the five symbols in a `flowchart`? And what do we draw in each one?'],
      ['البيضاوي `terminator` للبداية والنهاية. المستطيل `process symbol` للعملية. المعيّن `decision symbol` للسؤال. متوازي الأضلاع `input and output symbol` للإدخال والإخراج. والسهم `flow line` يدلّ على الخطوة التالية.', 'The oval, the `terminator`, for the start and the end. The rectangle, the `process symbol`, for a process. The diamond, the `decision symbol`, for a question. The parallelogram, the `input and output symbol`, for input and output. And the arrow, the `flow line`, points to the next step.']],
    [['ما الفرق بين الاختيار `selection` وحلقة التكرار `loop`؟ ولماذا علقت آلة المشروبات؟', 'What is the difference between `selection` and a `loop`? And why did the drinks machine get stuck?'],
      ['الاختيار ينفّذ طريقاً واحداً من طريقين، مرة واحدة، ونكتبه `IF`. الحلقة تعيد الخطوات ما دام الشرط صحيحاً، ونكتبها `WHILE`، وفي المخطط سهم يرجع إلى أعلى. الآلة علقت لأن السهم رجع إلى السؤال نفسه ولم يتغيّر شيء: حلقة لا تنتهي `infinite loop`.', 'Selection runs one path out of two, once, and we write it with `IF`. A loop repeats its steps as long as the condition is true, we write it with `WHILE`, and in a chart an arrow goes back up. The machine got stuck because the arrow went back to the same question and nothing changed: an `infinite loop`.']],
  ],
  sents: ['A variable is a box with a name.', 'A diamond is a decision.', 'A loop goes back up.'],
});

finaleStation({
  title: ['كتبت ورسمت بالطريقتين يا مازن', 'You wrote it and drew it both ways, Mazen'],
  shape: ['هذه كوكبة اليوم: مخطط انسيابي صغير. في وسطه معيّن، وسهم يرجع إليه من الأسفل: حلقة تكرار.', 'This is today’s constellation: a small flowchart. A diamond in the middle, with an arrow coming back up to it: a loop.'],
  certK: ['✦ الدرس العاشر: مخططات تقرّر وتكرّر ✦', '✦ Lesson ten: charts that decide and repeat ✦'],
  cert: ['سمّى الرموز الخمسة، وكتب الشيفرة الزائفة بكلمات الاختبار، وحوّل الشيفرة إلى مخطط والمخطط إلى شيفرة، وأصلح حلقة لا تنتهي.', 'named the five symbols, wrote pseudocode in exam words, turned pseudocode into a chart and a chart into pseudocode, and repaired an infinite loop.'],
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن. تُصحَّح فوراً وترى درجتك من 21.', '15 questions you solve on Mazen’s platform. They are marked at once and you see your score out of 21.']],
    ['✍️', ['الفرق بكلماتك · سؤال مكتوب', 'The difference in your words · a written answer'], ['اكتب بكلماتك: ما الفرق بين الاختيار `selection` وحلقة التكرار `loop`؟ ثم اذكر مثالاً واحداً لكل منهما من يومك.', 'Write in your own words: what is the difference between `selection` and a `loop`? Then give one example of each from your own day.']],
    ['📱', ['قفل الهاتف · على ورقة', 'The phone lock · on paper'], ['على ورقة واحدة: اكتب خوارزمية «فتح قفل الهاتف: ثلاث محاولات خاطئة تقفله 30 ثانية» بالشكلين. أولاً الشيفرة الزائفة `pseudocode`، ثم المخطط الانسيابي `flowchart` بالرموز الصحيحة. صوّر الورقة وارفع الصورة في السؤال الأخير.', 'On one sheet of paper: write the algorithm “unlock a phone: three wrong tries lock it for 30 seconds” in both forms. First `pseudocode`, then a `flowchart` with the correct symbols. Photograph the sheet and upload the photo in the last question.']],
  ],
  next: ['في المرة القادمة: التتبّع والبحث والترتيب. تصير محقّقاً يتتبّع الخوارزمية خطوة خطوة.', 'Next time: trace, search and sort. You become a detective who follows an algorithm step by step.'],
  notes: [
    ['نجمة الدرس العاشر على المنصة تُمنح إذا حوّل شيفرة فيها قرار واحد وحلقة واحدة إلى مخطط صحيح، ثم العكس، بلا مساعدة.', 'Star 10 on the platform is earned if he turns pseudocode with one decision and one loop into a correct chart, and back again, without help.'],
    ['واجب الورقة (قفل الهاتف) قريب جداً من محطة الصرّاف: ثلاث محاولات، وعدّاد، وحلقة. لا تحلّه معه.', 'The paper homework (the phone lock) is very close to the cash machine station: three tries, a counter, and a loop. Do not solve it with him.'],
    ['ذكّره: في الواجب يكتب pseudocode أولاً، ثم يرسم flowchart بالرموز الصحيحة، ثم يصوّر الورقة ويرفعها في السؤال الأخير.', 'Remind him: for homework he writes the pseudocode first, then draws the flowchart with the correct symbols, then photographs the sheet and uploads it in the last question.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة إن استحقّها، اكتب سطراً عمّا أحسن فيه، وافتح الدرس الحادي عشر.', 'After the lesson: enter the platform as admin, tick the star if he earned it, write one line on what he did well, and open lesson 11.'],
  ],
});
