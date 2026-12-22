/* ===== 10 · the marking, with the weak list ===== */
const l13Total = () => L13_TASKS.reduce((a, t) => a + (S.paper[t[0]] || 0), 0);
/* the tasks that lost marks, weakest first (a task not done yet counts as 0) */
/* «ضاعت …» with the Arabic number agreement: 1 درجة واحدة، 2 درجتان، 3 to 10 درجات، 11 and more درجة */
const l13Lost = n => L(n === 1 ? 'ضاعت درجة واحدة' : n === 2 ? 'ضاعت درجتان' : n <= 10 ? `ضاعت ${n} درجات` : `ضاعت ${n} درجة`, n === 1 ? '1 mark lost' : `${n} marks lost`);
const l13WeakList = () => L13_TASKS.filter(t => (S.paper[t[0]] || 0) < t[4]).sort((a, b) => (S.paper[a[0]] || 0) / a[4] - (S.paper[b[0]] || 0) / b[4]);
SCENES.push({ id: 'mark', star: true, name: ['التصحيح', 'The marking'], mins: 6,
  notes: [
    ['صحّحا معاً. هو يضغط «صحّح» عند كل مهمة، وأنت تقرأ الدرجة معه بصوت هادئ.', 'Mark it together. He taps “Mark” at each task, and you read the marks with him in a calm voice.'],
    ['الدرجة تُحسب من المحاولة الأولى فقط، كما في الامتحان الحقيقي. لكن كل محطة اكتملت، والنجمة لا تتعلّق بالدرجة.', 'The marks count only the first try, as in a real exam. But every station was completed, and the star does not depend on the marks.'],
    ['قائمة الضعف ليست عقاباً: هي خريطة المراجعة. أضعف مهمة نعيدها الآن في المحطة التالية، والمهمتان الأضعف هما الواجب (أ).', 'The weak list is not a punishment: it is the revision map. The weakest task is redone in the next station, and the two weakest are homework A.'],
    ['نجمة الدرس 13 على المنصة تُمنح إذا وصل إلى 70 من 100.', 'The lesson 13 star on the platform is earned if he reaches 70 out of 100.'],
  ],
  render(root, ctx) {
    head(root, this, L('نصحّح الورقة معاً', 'We mark the paper together'), L('اضغط «صحّح» عند كل مهمة لتكشف درجتها. الدرجة من المحاولة الأولى فقط، كما في الامتحان.', 'Tap “Mark” at each task to show its marks. Only the first try counts, as in an exam.'));
    const shown = new Set(), msg = h('p', { class: 'say' }), total = h('div', { class: 'panel l13-total', hidden: true }), weak = h('div', { class: 'panel l13-weak', hidden: true }), fin = h('div', { class: 'film-quiz', hidden: true });
    const finish = () => {
      const T = l13Total(), pass = T >= 70;
      total.hidden = false;
      total.replaceChildren(h('div', { class: 'row between' }, h('b', {}, L('المجموع', 'Total')), h('b', { class: 'ltr l13-sum' }, T + ' / 100')),
        h('div', { class: 'l13-meter' }, h('i', { style: `width:${T}%` }), h('span', { class: 'l13-pass' }, h('small', {}, '70'))));
      fin.hidden = false;
      fin.replaceChildren(h('p', { class: 'q-text' }, L(`حدّ النجاح 70 من 100، ومجموعك ${T}. هل نجحت؟`, `The pass mark is 70 out of 100, and your total is ${T}. Did you pass?`)),
        options([[L('نعم، نجحت ✅', 'Yes, I passed ✅'), pass], [L('ليس بعد', 'Not yet'), !pass]], (ok, el) => {
          if (!ok) { say(msg, L(`قارن ${T} بالرقم 70: هل ${T} يساوي 70 أو أكبر منه؟`, `Compare ${T} with 70: is ${T} equal to 70 or more?`), 'no'); return; }
          const W = l13WeakList();
          weak.hidden = false;
          weak.replaceChildren(h('h3', { class: 'col-title' }, L('📌 قائمة الضعف', '📌 The weak list')),
            W.length ? h('div', { class: 'l13-wlist' }, W.map((t, i) => h('div', { class: 'l13-witem' + (i ? '' : ' l13-top') }, h('span', {}, t[1] + ' ' + L(t[2], t[3])),
              h('small', {}, S.paper[t[0]] == null ? L('لم تُحلّ بعد', 'not done yet') : l13Lost(t[4] - S.paper[t[0]])))))
              : h('p', {}, L('لا شيء! كل مهمة أخذت درجتها كاملة.', 'Nothing! Every task got its full marks.')));
          say(msg, pass ? L('نجحت في الامتحان التجريبي! ومع ذلك نعيد أضعف مهمة الآن: هكذا يصير الضعيف قوياً.', 'You passed the practice exam! Even so, we redo the weakest task now: that is how weak becomes strong.')
            : L('لم تصل إلى 70 بعد، ولا بأس: هذا امتحان تدريب. قائمة الضعف تقول لك ماذا تراجع، وأول شيء نعيد أضعف مهمة الآن.', 'You have not reached 70 yet, and that is fine: this is a practice exam. The weak list tells you what to revise, and first we redo the weakest task now.'), 'gold');
          ctx.done(el);
          l13Show(weak);
        }));
      l13Show(fin);
    };
    const rows = L13_TASKS.map((t, i) => {
      const got = S.paper[t[0]], val = h('b', { class: 'l13-mk ltr' }, '?'), bar = h('i');
      const btn = h('button', { class: 'btn ghost l13-markbtn', type: 'button', onclick: () => {
        if (shown.has(i)) return;
        shown.add(i); btn.hidden = true;
        val.textContent = got == null ? L('لم تُحلّ', 'not done') : got + ' / ' + t[4];
        bar.style.width = ((got || 0) / t[4] * 100) + '%';
        row.classList.add(got === t[4] ? 'l13-full' : 'l13-lost'); replay(val, 'l13-in');
        Snd.play(got === t[4] ? 'good' : 'pick');
        if (shown.size === L13_TASKS.length) finish();
      } }, L('صحّح ✓', 'Mark ✓'));
      const row = h('div', { class: 'l13-mrow' }, h('span', { class: 'l13-mic' }, t[1]), h('span', { class: 'l13-mname' }, h('span', {}, L(t[2], t[3])), h('span', { class: 'l13-mbar' }, bar)), h('span', { class: 'l13-mval' }, val, btn));
      return row;
    });
    root.append(h('div', { class: 'panel l13-marks' }, rows), total, fin, msg, weak);
  } });

/* ===== 11 · redo the weakest task, slowly, with the tutor ===== */
/* how to do each task: [ar, en] with `english` parts */
const L13_TIPS = {
  t1: ['اقرأ القصة وابحث عن الفعل: قسّموا شيئاً كبيراً؟ لاحظوا قاعدة تتكرر؟ أهملوا تفاصيل لا تهمّ؟ كتبوا خطوات مرتبة ودقيقة؟', 'Read the story and look for what they did: split something big? Notice a rule that repeats? Leave out details that do not matter? Write exact steps in order?'],
  t2: ['لكل سطر رمز: `START` و `END` بيضاوي، `SET` مستطيل، السؤال معيّن، `INPUT` و `OUTPUT` متوازي أضلاع. والحلقة سهم يرجع إلى المعيّن.', 'Every line has a symbol: START and END an oval, SET a rectangle, the question a diamond, INPUT and OUTPUT a parallelogram. And a loop is an arrow going back to the diamond.'],
  t3: ['امشِ على المخطط من البداية بإصبعك: كل رمز سطر. المعيّن بلا سهم راجع يصير `IF … THEN`، والطريق الآخر `ELSE`، ثم `ENDIF`.', 'Walk the chart from the start with your finger: each symbol is one line. A diamond with no arrow coming back becomes IF … THEN, the other path ELSE, then ENDIF.'],
  t4: ['عمود لكل متغيّر. نفّذ السطر، واحسب الطرف الأيمن أولاً، واكتب القيمة الجديدة. وقبل كل دورة اسأل سؤال `WHILE`.', 'One column per variable. Run the line, work out the right side first, and write the new value. And before every round, ask the WHILE question.'],
  t5: ['تتبّع الكود حتى ترى أين يختلف عن المطلوب. انظر إلى رمز المقارنة، وإلى العدّاد: هل يتغيّر داخل الحلقة؟', 'Trace the code until you see where it differs from what is wanted. Look at the comparison sign, and at the counter: does it change inside the loop?'],
  t6: ['ابدأ من المصباح الأكبر واسأل: هل يدخل في الرقم؟ وفي جدول الصواب: `AND` تحتاج الشرطين معاً، و `NOT` تقلب الجواب.', 'Start from the biggest bulb and ask: does it fit in the number? And in the truth table: AND needs both conditions, and NOT flips the answer.'],
};
SCENES.push({ id: 'redo', star: true, name: ['أعد الأضعف', 'Redo the weakest'], mins: 10,
  notes: [
    ['الآن معاً وببطء. القلم في يده: يكتب كل خطوة على الورقة قبل أن يضغطها على الجوال.', 'Now together and slowly. The pen is in his hand: he writes each step on paper before he taps it on the phone.'],
    ['النسخة هنا جديدة (أرقام وقصص أخرى)، فلا يكفي أن يتذكّر الجواب: عليه أن يفهم الطريقة.', 'This version is new (other numbers and stories), so remembering the answer is not enough: he has to understand the method.'],
    ['اقرأ معه بطاقة «الطريقة» بصوت مسموع قبل أن يبدأ.', 'Read the “method” card aloud with him before he starts.'],
  ],
  render(root, ctx) {
    let best = null, low = 2;
    L13_TASKS.forEach(t => { const r = (S.paper[t[0]] || 0) / t[4]; if (r < low) { low = r; best = t; } });
    const full = low >= 1, t = full ? L13_TASKS[3] : best, got = S.paper[t[0]];
    head(root, this, L('أعد أضعف مهمة، ببطء', 'Redo your weakest task, slowly'), L('الأستاذ بجانبك والقلم في يدك. اقرأ الطريقة أولاً، ثم حلّ نسخة جديدة من المهمة.', 'Your tutor is beside you and the pen is in your hand. Read the method first, then solve a new version of the task.'));
    root.append(h('div', { class: 'panel l13-tip' },
      h('div', { class: 'kicker' }, full ? L('كل المهام كاملة! نعيد جدول التتبّع للتدريب.', 'Every task is full marks! We redo the trace table for practice.') : L('أضعف مهمة في ورقتك', 'The weakest task on your paper')),
      h('b', { class: 'l13-tname' }, t[1] + ' ' + L(t[2], t[3])),
      h('small', { class: 'hint' }, got == null ? L('لم تحلّها بعد في الورقة.', 'You have not done it on the paper yet.') : L(`درجتك في الورقة: ${got} من ${t[4]}`, `Your marks on the paper: ${got} of ${t[4]}`)),
      h('p', {}, h('b', { class: 'gold' }, L('الطريقة: ', 'The method: ')), l13Mix(L(...L13_TIPS[t[0]])))));
    const box = h('div', { class: 'l13-task' });
    root.append(box);
    L13_RUN[t[0]](ctx, { root: box, v: 1, end: (marks, el, msg) => {
      say(msg, L('أعدتها بنفسك وبالطريقة الصحيحة. في البيت: أعد أضعف مهمتين من ورقة فارغة.', 'You redid it yourself, with the right method. At home: redo your two weakest tasks from a blank sheet.'), 'gold');
      ctx.done(el);
    } });
  } });

/* ===== 12 · on your own: six quick exam questions on everything else in the homework ===== */
/* qs = [{ q: [ar, en] with `code` parts, code: [lines], extra: () => node, opts: [[label, right, hint]] (label: a string = code, or [ar, en]),
          want: number (he types it), hint: [ar, en], ok: [ar, en] }]. done(firstTryCount, el) */
function l13Seq(ctx, card, msg, qs, done) {
  let k = 0, clean = 0;
  const show = () => {
    if (!ctx.alive) return;
    if (k === qs.length) { card.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L(`${clean} من ${qs.length} من أول محاولة`, `${clean} of ${qs.length} on the first try`))); done(clean, card); return; }
    const Q = qs[k];
    let slip = false, locked = false;
    const ok = () => { if (locked) return; locked = true; if (!slip) clean++; Snd.play('good'); say(msg, L(...Q.ok), 'ok'); k++; l13Later(ctx, show, 1700); };
    const kids = [h('div', { class: 'kicker' }, (k + 1) + ' / ' + qs.length), h('p', { class: 'q-text' }, l13Mix(L(...Q.q)))];
    if (Q.code) kids.push(l13Code(Q.code).el);
    if (Q.extra) kids.push(Q.extra());
    if (Q.opts) {
      const list = shuffle(Q.opts);
      const box = options(list.map(x => [typeof x[0] === 'string' ? l13C(x[0]) : L(...x[0]), x[1]]), (right, b) => {
        if (right) { ok(); return; }
        slip = true; say(msg, L(...(list[[...box.children].indexOf(b)][2] || Q.hint)), 'no');
      });
      kids.push(box);
    } else {
      kids.push(l13NumRow((v, inp) => {
        if (locked) return;
        if (v !== Q.want) { if (!isNaN(v)) slip = true; Snd.play('bad'); replay(inp, 'shake'); say(msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : L(...Q.hint), 'no'); return; }
        inp.disabled = true; inp.classList.add('l13-okd'); ok();
      }));
    }
    card.replaceChildren(...kids);
    replay(card, 'flip');
  };
  show();
}
SCENES.push({ id: 'alone', star: true, name: ['🚩 وحدك', '🚩 On your own'], mins: 10,
  notes: [
    ['ستة أسئلة سريعة على ما بقي من الواجب: ناتج IF، البحث الثنائي، المدخلات، الثنائي إلى عشري، الفقاعات، والكفاءة.', 'Six quick questions on the rest of the homework: the output of an IF, binary search, input, binary to decimal, bubble sort, and efficiency.'],
    ['هو وحده، وأنت صامت. الساعة للتنظيم فقط: لا يخسر إذا تأخّر.', 'He is alone, and you stay silent. The clock is only for pacing: he does not lose if he runs over.'],
    ['السؤال الأول فيه فخّ مقصود: 2 ليست أكبر من 2.', 'The first question has a deliberate trap: 2 is not more than 2.'],
  ],
  render(root, ctx) {
    head(root, this, L('ستة أسئلة سريعة، وأنت وحدك', 'Six quick questions, on your own'), L('الأستاذ صامت. الساعة للتنظيم فقط: عشر دقائق تكفي.', 'Your tutor stays silent. The clock is only for pacing: ten minutes is enough.'));
    const t0 = Date.now(), card = h('div', { class: 'panel q-card' }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const bulbs = () => h('div', { class: 'bulbs small l13-static' }, [[16, 1], [8, 1], [4, 0], [2, 1], [1, 0]].map(([v, b]) => h('div', { class: 'bulb' + (b ? ' on' : '') }, h('span', { class: 'bulb-v' }, v), h('span', { class: 'bulb-g' }), h('span', { class: 'bulb-b' }, b))));
    const QS = [
      { q: ['ما الناتج (what is the output)؟', 'What is the output (ما الناتج)?'], code: ['SET goals ← 2', 'IF goals > 2 THEN', '  OUTPUT "win"', 'ELSE', '  OUTPUT "try again"', 'ENDIF'],
        opts: [['try again', true], ['win', false, ['هل 2 أكبر من 2؟ لا، هما متساويان. إذن ننفّذ ما بعد ELSE.', 'Is 2 more than 2? No, they are equal. So we run what comes after ELSE.']], ['2', false, ['OUTPUT يعرض الكلمة التي بين علامتي التنصيص، لا قيمة goals.', 'OUTPUT shows the word between the quote marks, not the value of goals.']]],
        ok: ['صحيح: 2 ليست أكبر من 2، فننفّذ ELSE ويظهر try again.', 'Correct: 2 is not more than 2, so we run ELSE and “try again” appears.'] },
      { q: ['البحث الثنائي (binary search) يعمل فقط إذا كانت القائمة:', 'Binary search (البحث الثنائي) only works if the list is:'],
        opts: [[['مرتّبة (sorted)، من الأصغر إلى الأكبر', 'Sorted (مرتّبة), from the smallest to the largest'], true], [['فيها أرقام زوجية فقط', 'Made of even numbers only'], false], [['فيها 10 عناصر أو أقل', '10 items long or shorter'], false]],
        hint: ['نرمي نصف القائمة لأننا نعرف أن كل ما قبل الوسط أصغر منه. متى نعرف ذلك؟', 'We throw away half the list because we know everything before the middle is smaller. When do we know that?'],
        ok: ['صحيح: البحث الثنائي يحتاج قائمة مرتّبة (sorted).', 'Correct: binary search needs a sorted list.'] },
      { q: ['برنامج يحسب مجموع الفاتورة من أسعار المشتريات. الأسعار التي يكتبها الكاشير هي:', 'A program works out the bill from the prices of the items. The prices the cashier types in are the:'],
        opts: [[['المدخلات (input)', 'Input (المدخلات)'], true], [['المعالجة (process)', 'Process (المعالجة)'], false], [['المخرجات (output)', 'Output (المخرجات)'], false]],
        hint: ['الأسعار تدخل إلى البرنامج قبل أن يحسب. ماذا نسمّي ما يدخل؟', 'The prices go into the program before it works anything out. What do we call what goes in?'],
        ok: ['صحيح: ما يدخل هو المدخلات (input)، والمجموع على الشاشة هو المخرجات (output).', 'Correct: what goes in is the input, and the total on the screen is the output.'] },
      { q: ['حوِّل من النظام الثنائي: ما قيمة `11010` بالنظام العشري؟ اكتبها.', 'Convert from binary: what is `11010` in decimal? Type it.'], extra: bulbs, want: 26,
        hint: ['اجمع قيم المصابيح التي تحتها 1 فقط.', 'Add the values of the bulbs with a 1 under them, and only those.'], ok: ['صحيح: ' + l13M('16 + 8 + 2 = 26') + '.', 'Correct: 16 + 8 + 2 = 26.'] },
      { q: ['الترتيب بالفقاعات (bubble sort) من الأصغر إلى الأكبر للقائمة `3 1 2 5`، ونبدأ من اليسار. كم تبديلاً (swap) في الجولة الأولى؟ اكتب الرقم.', 'Bubble sort (الترتيب بالفقاعات), smallest to largest, on the list `3 1 2 5`, starting from the left. How many swaps (تبديل) in the first pass? Type the number.'], want: 2,
        hint: ['قارن كل جارين من اليسار: 3 و 1، ثم ما بعدهما. نبدّل فقط إذا كان الأكبر على اليسار.', 'Compare each pair of neighbours from the left: 3 and 1, then the next pair. Swap only if the bigger one is on the left.'],
        ok: ['صحيح: 3 مع 1، ثم 3 مع 2. أما 3 و 5 فمرتّبان. صارت القائمة ' + l13M('1 2 3 5') + ' بتبديلين.', 'Correct: 3 with 1, then 3 with 2. 3 and 5 are already in order. The list is now 1 2 3 5 after two swaps.'] },
      { q: ['قائمة مرتّبة فيها 1000 اسم. في أسوأ حالة: البحث الخطّي 1000 نظرة، والبحث الثنائي 10 نظرات. أيّهما أكثر كفاءة (efficiency)؟', 'A sorted list of 1000 names. In the worst case: linear search takes 1000 looks, binary search 10 looks. Which is more efficient (الكفاءة)?'],
        opts: [[['البحث الثنائي', 'Binary search'], true], [['البحث الخطّي', 'Linear search'], false], [['متساويان', 'They are the same'], false]],
        hint: ['الكفاءة = الحلّ بأقل خطوات. أيّهما خطواته أقل؟', 'Efficiency = solving with the fewest steps. Which one has fewer steps?'],
        ok: ['صحيح: 10 نظرات بدل 1000. الكفاءة (efficiency) = الحلّ بأقل خطوات.', 'Correct: 10 looks instead of 1000. Efficiency = solving with the fewest steps.'] },
    ];
    root.append(h('div', { class: 'l13-paperbar' }, l13Clock(ctx, () => t0, '10:00')), card, msg);
    l13Seq(ctx, card, msg, QS, (n, el) => {
      say(msg, L('أنهيت الأسئلة الستة وحدك. هذه هي أفكار الواجب كلها: أنت جاهز له.', 'You finished all six questions on your own. These are all the ideas in the homework: you are ready for it.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 13 · dictionary, 14 · teach-back, 15 · finale ===== */
dictStation({ title: ['اثنتا عشرة كلمة للامتحان', 'Twelve words for the exam'], terms: [
  ['what is the output?', 'ما الناتج؟', 'اكتب ما يظهر على الشاشة في النهاية', 'Write what appears on the screen at the end'],
  ['complete the table', 'أكمل الجدول', 'املأ الخانات الفارغة في جدول التتبّع', 'Fill in the empty cells of the trace table'],
  ['draw', 'ارسم', 'ارسم المخطط بالرموز الصحيحة', 'Draw the chart with the right symbols'],
  ['correct the error', 'صحّح الخطأ', 'جد السطر الخاطئ واكتبه صحيحاً', 'Find the wrong line and write it correctly'],
  ['step by step', 'خطوة بخطوة', 'كل خطوة في سطر، بالترتيب', 'Each step on its own line, in order'],
  ['convert to binary', 'حوِّل إلى النظام الثنائي', 'اكتب الرقم بالأصفار والآحاد', 'Write the number with zeros and ones'],
  ['variable', 'متغيّر', 'صندوق له اسم وفيه قيمة', 'A box with a name that holds a value'],
  ['selection', 'الاختيار', 'IF: طريق واحد من طريقين', 'IF: one path out of two'],
  ['loop', 'حلقة تكرار', 'WHILE: تعيد الخطوات ما دام الشرط صحيحاً', 'WHILE: repeats the steps while the condition is true'],
  ['trace table', 'جدول التتبّع', 'قيم المتغيّرات خطوة بخطوة', 'The values of the variables, step by step'],
  ['swap', 'تبديل قيمتين', 'الأكبر على اليسار؟ نبدّل الجارين', 'Is the bigger one on the left? Swap the two neighbours'],
  ['efficiency', 'الكفاءة', 'الحلّ بأقل خطوات', 'Solving with the fewest steps'],
], notes: [
  ['يقرأ الكلمة الإنجليزية بصوت مسموع قبل أن يختار. أول ست كلمات هي كلمات أسئلة الامتحان.', 'He reads the English word aloud before choosing. The first six are the exam’s question words.'],
  ['الكلمات الست الأخرى من الدروس 9 و 10 و 11، وكلها في السؤال 16 من الواجب.', 'The other six words come from lessons 9, 10 and 11, and all of them are in question 16 of the homework.'],
  ['بعد الجدول: ينقل الكلمات إلى دفتره بخط يده.', 'After the table: he copies the words into his notebook by hand.'],
] });

teachStation({
  qs: [
    [['كيف تحلّ سؤال «أكمل الجدول» (`complete the table`)؟', 'How do you solve a “complete the table” question?'],
      ['أرسم عموداً لكل متغيّر وعموداً لـ `OUTPUT`، وصفاً لكل خطوة. أنفّذ الكود سطراً سطراً، وأحسب الطرف الأيمن أولاً، وأكتب القيمة الجديدة. لا أخمّن.', 'I draw one column for each variable and one for `OUTPUT`, and one row for each step. I run the code line by line, work out the right side first, and write the new value. I never guess.']],
    [['في المخطط، ما الفرق بين الاختيار (`IF`) وحلقة التكرار (`WHILE`)؟', 'In a flowchart, what is the difference between selection (`IF`) and a loop (`WHILE`)?'],
      ['في الاختيار يخرج من المعيّن طريقان، ولا يرجع إليه سهم. في حلقة التكرار يرجع سهم إلى المعيّن من الأسفل، فيُسأل السؤال مرة بعد مرة.', 'In selection two paths leave the diamond and no arrow comes back to it. In a loop an arrow comes back up to the diamond, so the question is asked again and again.']],
  ],
  sents: ['I read the question first.', 'Complete the table step by step.', 'Find and correct the error.'],
});

finaleStation({
  title: ['أنهيت امتحانك التجريبي الثاني يا مازن', 'You finished your second mock exam, Mazen'],
  shape: ['هذه كوكبة اليوم: ورقة امتحان وبجانبها علامة صح ✓. حللت وحدك، وصحّحت، وأعدت الأضعف.', 'This is today’s constellation: an exam paper with a big tick beside it ✓. You worked alone, marked your paper, and redid the weakest task.'],
  certK: ['✦ الدرس الثالث عشر: الامتحان التجريبي ✦', '✦ Lesson thirteen: the mock exam ✦'],
  cert: ['حلّ ورقة من ست مهام في التفكير الحسابي وحده، وصحّحها، وأعاد أضعف مهمة.', 'solved a six-task paper in computational thinking on his own, marked it, and redid the weakest task.'],
  badges: () => (L13_TASKS.every(t => S.paper[t[0]] != null) ? ['📝 ' + L(`درجة الامتحان التجريبي: ${l13Total()} من 100`, `Mock exam: ${l13Total()} out of 100`)] : []),
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['18 سؤالاً تحلّها على منصة مازن. 16 منها تُصحَّح فوراً وترى درجتك من 26، والسؤالان 17 و 18 يصحّحهما الأستاذ.', '18 questions you solve on Mazen’s platform. 16 of them are marked at once and you see your score out of 26; your tutor marks questions 17 and 18.']],
    ['✍️', ['جواب مكتوب · السؤال 17', 'A written answer · question 17'], ['اقرأ هذه الفقرة ثم اكتب خطواتها بالشيفرة الزائفة (pseudocode)، ويمكنك أن تكتب علامة = مكان السهم. الفقرة: نقرأ درجة الحرارة temp. إذا كانت أكبر من 30 نطبع hot، وإلا نطبع nice.', 'Read this paragraph, then write its steps in pseudocode (الشيفرة الزائفة); you may write = instead of the arrow. The paragraph: we read the temperature, temp. If it is more than 30 we print hot, otherwise we print nice.']],
    ['📷', ['صورة الورقة · السؤال 18', 'A photo of your sheet · question 18'], ['على ورقة: ارسم مخططًا انسيابيًا (flowchart) بالرموز الصحيحة لهذه الخوارزمية: نجمع الأرقام من 1 إلى 10 بحلقة (loop) وعدّاد (counter)، ثم نطبع المجموع. صوّر الورقة وارفعها على المنصة.', 'On paper: draw a flowchart (مخطط انسيابي) with the right symbols for this algorithm: we add the numbers from 1 to 10 with a loop and a counter, then print the total. Photograph the sheet and upload it on the platform.']],
    ['📄', ['ملخّص المستوى الأول · صفحة واحدة', 'Level 1 on one page'], ['بخط يدك: صفحة واحدة تجمع المستوى الأول كله: رموز المخطط، وكلمات الشيفرة الزائفة، والأدوات الأربع، وما يحميه الأمن `CIA` (السرّية، وسلامة البيانات، والتوفّر)، والاختصارات. صنعها هو المراجعة نفسها. وأعد أضعف مهمتين من ورقة فارغة.', 'By hand: one page that holds all of level 1: the chart symbols, the pseudocode keywords, the four tools, what security protects, `CIA` (confidentiality, integrity, availability), and the abbreviations. Making it is the revision itself. And redo your two weakest tasks from a blank sheet.']],
  ],
  next: ['في المرة القادمة يبدأ المستوى الثاني: أول صفحة ويب تكتبها بنفسك، «الهيكل» (HTML).', 'Next time level 2 begins: the first web page you write yourself, “the skeleton” (HTML).'],
  notes: [
    ['نجمة الدرس 13 على المنصة تُمنح إذا وصل في الورقة إلى 70 من 100 (انظر محطة التصحيح أو الشارة في الشهادة).', 'The lesson 13 star on the platform is earned if he reached 70 out of 100 on the paper (see the marking station or the badge on the certificate).'],
    ['إن لم يصل إلى 70 فقل له بخفّة: النجمة تنتظرك. نراجع قائمة الضعف ونعيد ورقة جديدة.', 'If he did not reach 70, say lightly: the star is waiting for you. We revise the weak list and sit a new paper.'],
    ['الواجب: 18 سؤالاً على المنصة، آخرها جواب مكتوب وصورة مخطط على ورقة. ومعه صفحة ملخّص المستوى الأول: اطلب أن يريك إياها في الدرس القادم.', 'Homework: 18 questions on the platform, the last ones a written answer and a photo of a chart on paper. Also the level 1 summary page: ask him to show it to you next lesson.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة إن استحقّها، اكتب سطراً عمّا أحسن فيه، وافتح الدرس الرابع عشر.', 'After the lesson: enter the platform as admin, tick the star if he earned it, write one line on what he did well, and open lesson 14.'],
  ],
});
