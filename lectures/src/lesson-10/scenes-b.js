/* ===== 6 · the pseudocode keywords, and pass or fail ===== */
SCENES.push({ id: 'keys', star: true, name: ['كلمات الشيفرة', 'The keywords'], mins: 8,
  notes: [
    ['في الدرس الخامس كتب الشيفرة الزائفة بالعربية. الاختبار يكتبها بكلمات إنجليزية ثابتة، كلها بحروف كبيرة.', 'In lesson 5 he wrote pseudocode in Arabic. An exam writes it with fixed English words, all in capitals.'],
    ['يقرأ كل كلمة بصوته ثم معناها بالعربية. هذه تسع كلمات، وبعد قليل نضيف كلمتين للتكرار: WHILE و ENDWHILE.', 'He reads each word aloud, then its Arabic meaning. Here are nine words. Soon we add two more for loops: WHILE and ENDWHILE.'],
    ['الإزاحة (المسافة في أول السطر) تقول: هذا السطر داخل IF. أشر إليها بإصبعك.', 'The indent (the space at the start of a line) says: this line is inside the IF. Point at it with your finger.'],
    ['سؤال 60 مقصود: 60 ليست أقل من 60، فالنتيجة pass.', 'The question about 60 is deliberate: 60 is not less than 60, so the result is pass.'],
  ],
  render(root, ctx) {
    head(root, this, L('الشيفرة الزائفة بكلمات الاختبار', 'Pseudocode in exam words'),
      [L('الشيفرة الزائفة ', 'Pseudocode '), h('b', { class: 'ltr gold' }, L('Pseudocode', 'الشيفرة الزائفة')), L(' تُكتب في الاختبار بكلمات إنجليزية ثابتة، دائماً بحروف كبيرة. هذه هي:', ' is written in an exam with fixed English words, always in capitals. Here they are:')]);
    const KEYS = ['START', 'INPUT', 'OUTPUT', 'SET', 'IF', 'THEN', 'ELSE', 'ENDIF', 'END'];
    const msg = h('p', { class: 'say' }), slot = h('div', { class: 'l10-ask' }), scr = l10Screen(), B = l10Boxes(['mark']);
    const view = h('div', { class: 'row', hidden: true }, B.el, scr.el);
    const G = l10Gaps({
      bank: ['IF', 'START', 'ELSE', 'INPUT', 'END', 'ENDIF'],
      lines: [
        [0, '', 'START', '', ['أول سطر في كل خوارزمية', 'The first line of every algorithm']],
        [0, '', 'INPUT', ' mark', ['اقرأ الدرجة من المستخدم وضعها في المتغيّر mark', 'Read the mark from the user and put it in the variable mark'], ['mark = الدرجة', 'mark = the mark']],
        [0, '', 'IF', ' mark < 60 THEN', ['سؤال: إذا كانت الدرجة أقل من 60', 'A question: if the mark is less than 60'], ['⁦<⁩ أقل من', '< less than']],
        [1, 'OUTPUT "fail"', null, '', null, ['اعرض «راسب»', 'Show “fail”']],
        [0, '', 'ELSE', '', ['وإلّا: الطريق الآخر', 'Otherwise: the other path']],
        [1, 'OUTPUT "pass"', null, '', null, ['اعرض «ناجح»', 'Show “pass”']],
        [0, '', 'ENDIF', '', ['هنا ينتهي السؤال «إذا»', 'The IF question ends here']],
        [0, '', 'END', '', ['آخر سطر في كل خوارزمية', 'The last line of every algorithm']],
      ],
      end: () => {
        say(msg, L('الشيفرة كاملة! الآن شغّلها في رأسك.', 'The pseudocode is complete! Now run it in your head.'), 'ok');
        view.hidden = false; predict(45, 'fail', 'pass', L('هل 45 أقل من 60؟ نعم. إذن ننفّذ السطر الذي بعد THEN.', 'Is 45 less than 60? Yes. So we run the line after THEN.'), () => predict(60, 'pass', 'fail', L('هل 60 أقل من 60؟ لا: هما متساويان. إذن ننفّذ السطر الذي بعد ELSE.', 'Is 60 less than 60? No: they are equal. So we run the line after ELSE.'), noElse));
      },
    }, msg);
    const en = t => h('span', { class: 'ltr' }, t);
    /* walk the lines for one mark: the branch that is skipped goes dim */
    const play = async mark => {
      const fail = mark < 60;
      B.set('mark', '?'); scr.set('');
      for (const i of fail ? [0, 1, 2, 3, 6, 7] : [0, 1, 2, 4, 5, 6, 7]) {
        G.rows.forEach((r, j) => { r.classList.toggle('run', j === i); r.classList.toggle('dim', j === (fail ? 5 : 3)); });
        l10Show(G.rows[i]); Snd.play('step');
        if (i === 1) B.set('mark', mark);
        if (i === 3 || i === 5) scr.set(fail ? 'fail' : 'pass');
        await l10Wait(650); if (!ctx.alive) return false;
      }
      G.rows.forEach(r => r.classList.remove('run'));
      return true;
    };
    const predict = (mark, right, wrong, hint, next) => slot.replaceChildren(h('p', { class: 'q-text' }, L(`المستخدم كتب ${mark}. ماذا يظهر على الشاشة؟`, `The user typed ${mark}. What appears on the screen?`)),
      options(shuffle([[en(right), true], [en(wrong), false], [en(String(mark)), false]]), async ok => {
        if (!ok) { say(msg, hint, 'no'); return; }
        say(msg, L('صحيح. انظر كيف يمشي الحاسوب على السطور:', 'Correct. Watch the computer walk the lines:'), 'ok');
        if (await play(mark)) next();
      }));
    /* shown once: ELSE can be left out */
    const S = l10Code([[0, 'START'], [0, 'INPUT mark'], [0, 'IF mark < 60 THEN', 'إذا كانت الدرجة أقل من 60', 'If the mark is less than 60'], [1, 'OUTPUT "study more"', 'اعرض «ذاكر أكثر»', 'Show “study more”'], [0, 'ENDIF', 'بلا ELSE: إذا كان الجواب «لا» لا ننفّذ شيئاً', 'No ELSE: if the answer is “no” we run nothing'], [0, 'END']]);
    const short = h('div', { class: 'q-wrap', hidden: true }, h('p', { class: 'sec-label' }, L('يمكن ترك ELSE', 'ELSE can be left out')), S.el);
    const noElse = () => {
      short.hidden = false; l10Show(S.rows[5]);
      slot.replaceChildren(h('p', { class: 'q-text' }, L('في هذه الشيفرة القصيرة لا توجد ELSE. المستخدم كتب 75. ماذا يظهر على الشاشة؟', 'This short pseudocode has no ELSE. The user typed 75. What appears on the screen?')),
        options(shuffle([[L('لا شيء', 'Nothing'), true], [en('study more'), false], [en('pass'), false]]), ok => {
          if (!ok) { say(msg, L('هل 75 أقل من 60؟ لا. ولا توجد ELSE، فلا يوجد طريق آخر ننفّذه.', 'Is 75 less than 60? No. And there is no ELSE, so there is no other path to run.'), 'no'); return; }
          say(msg, L('صحيح: يمكن ترك ELSE. نكتب ⁦IF … THEN … ENDIF⁩، وإذا كان الجواب «لا» لا ننفّذ شيئاً.', 'Correct: ELSE can be left out. We write IF … THEN … ENDIF, and if the answer is “no” we run nothing.'), 'ok');
          l10Later(ctx, last, 1800);
        }));
    };
    const last = () => slot.replaceChildren(h('p', { class: 'q-text' }, L('في الشيفرة الأولى نفّذنا طريقاً واحداً من طريقين. هذا اسمه الاختيار (selection). بأيّ كلمات نكتبه؟', 'In the first pseudocode we ran one path out of two. This is called selection (الاختيار). Which words do we write it with?')),
      options(shuffle([[en('IF ... THEN ... ELSE ... ENDIF'), true], [en('START ... END'), false], [en('INPUT ... OUTPUT'), false]]), (ok, el) => {
        if (!ok) { say(msg, L('ابحث عن الكلمة التي معناها «إذا»: هي التي تسأل وتختار طريقاً.', 'Look for the word that means “if”: it is the one that asks and chooses a path.'), 'no'); return; }
        say(msg, L('نعم: IF … THEN … ELSE … ENDIF. إذا تحقّق الشرط ننفّذ ما بعد THEN، وإلّا ننفّذ ما بعد ELSE.', 'Yes: IF … THEN … ELSE … ENDIF. If the condition is true we run what follows THEN, otherwise what follows ELSE.'), 'gold');
        ctx.done(el);
      }));
    slot.append(G.ask, G.bank);
    root.append(h('div', { class: 'l10-keys', dir: 'ltr' }, KEYS.map(k => h('div', {}, h('b', {}, k), h('small', { dir: 'auto' }, L(...L10_MEAN[k]))))),
      h('p', { class: 'sec-label' }, L('أكمل الشيفرة: هل الطالب ناجح أم راسب؟', 'Complete the pseudocode: did the student pass or fail?')),
      G.box, view, short, h('div', { class: 'l10-ctl' }, slot, msg));
    G.start();
  } });

/* ===== 7 · practice 2: pseudocode to flowchart (pass or fail) ===== */
SCENES.push({ id: 'p2f', star: true, name: ['إلى مخطط', 'To a flowchart'], mins: 8,
  notes: [
    ['هذا سؤال اختبار معروف: أمامك pseudocode، ارسم له flowchart. كل سطر يأخذ رمزاً.', 'This is a well-known exam question: here is pseudocode, draw its flowchart. Every line takes a symbol.'],
    ['سطر IF يصير معيّناً. والسطران تحت THEN و ELSE يصيران الطريقين الخارجين منه.', 'The IF line becomes a diamond. The lines under THEN and ELSE become the two paths leaving it.'],
    ['ELSE و ENDIF لا يأخذان رمزاً: هما في المخطط الطريق الثاني ومكان التقاء الطريقين.', 'ELSE and ENDIF take no symbol: in the chart they are the second path and the place where the two paths meet.'],
    ['بعد المحطة: يرسم المخطط نفسه بيده على ورقة. هذا هو واجب «ناجح أم راسب» في الخطة.', 'After the station: he draws the same chart by hand on paper. This is the plan’s “pass or fail” homework.'],
  ],
  render(root, ctx) {
    head(root, this, L('حوّل الشيفرة إلى مخطط', 'Turn the pseudocode into a chart'), L('الخوارزمية نفسها تُكتب بطريقتين. اختر الرمز الصحيح لكل سطر، وسيُرسم المخطط أمامك.', 'The same algorithm can be written two ways. Choose the right symbol for each line, and the chart draws itself in front of you.'));
    const C = l10Code([[0, 'START'], [0, 'INPUT mark', 'اقرأ الدرجة', 'Read the mark'], [0, 'IF mark < 60 THEN', 'إذا كانت أقل من 60', 'If it is less than 60'], [1, 'OUTPUT "fail"', 'اعرض «راسب»', 'Show “fail”'], [0, 'ELSE', 'وإلّا', 'Otherwise'], [1, 'OUTPUT "pass"', 'اعرض «ناجح»', 'Show “pass”'], [0, 'ENDIF'], [0, 'END']]);
    const F = l10Flow([
      { id: 'start', t: 'oval', code: 'START', ph: true }, { t: 'arr' },
      { id: 'in', t: 'para', code: 'INPUT mark', ph: true }, { t: 'arr' },
      { id: 'q', t: 'dia', code: 'mark < 60 ?', ph: true, side: { id: 'fail', t: 'para', code: 'OUTPUT "fail"', ph: true, drop: true, lab: ['نعم ←', 'Yes →'] } },
      { t: 'arr', ar: 'لا ↓', en: 'No ↓' },
      { id: 'pass', t: 'para', code: 'OUTPUT "pass"', ph: true },
      { t: 'arr', side: { t: 'arr', ar: '↘', en: '↙' } },
      { id: 'end', t: 'oval', code: 'END', ph: true },
    ]);
    F.pipe(5, 6);
    /* [node, the line of pseudocode, its row in the code box, the shape] */
    const N = [['start', 'START', 0, 'oval'], ['in', 'INPUT mark', 1, 'para'], ['q', 'IF mark < 60', 2, 'dia'], ['fail', 'OUTPUT "fail"', 3, 'para'], ['pass', 'OUTPUT "pass"', 5, 'para'], ['end', 'END', 7, 'oval']];
    const WHY = {
      oval: ['START و END هما البداية والنهاية. رمزهما البيضاوي (terminator).', 'START and END are the start and the end. Their symbol is the oval (terminator).'],
      para: ['INPUT و OUTPUT: قيمة تدخل أو تخرج. رمزهما متوازي الأضلاع.', 'INPUT and OUTPUT: a value goes in or comes out. Their symbol is the parallelogram.'],
      dia: ['IF سؤال جوابه نعم أو لا. رمز القرار هو المعيّن.', 'IF is a yes-or-no question. The decision symbol is the diamond.'],
    };
    const OKS = {
      oval: ['صحيح: البداية والنهاية في البيضاوي.', 'Correct: the start and the end go in the oval.'],
      para: ['صحيح: الإدخال والإخراج في متوازي الأضلاع.', 'Correct: input and output go in the parallelogram.'],
      dia: ['صحيح: السؤال في المعيّن، ويخرج منه طريقان.', 'Correct: the question goes in the diamond, and two paths leave it.'],
    };
    let k = 0, busy = false;
    const tried = {}, card = h('div', { class: 'l10-ask' }), msg = h('p', { class: 'say' });
    const last = () => card.replaceChildren(h('p', { class: 'q-text' }, L('معيّن يخرج منه طريقان، وننفّذ واحداً منهما فقط. ما اسم هذا؟', 'A diamond with two paths leaving it, and we run only one of them. What is this called?')),
      options(shuffle([[l10Term('الاختيار', 'selection'), true], [l10Term('حلقة تكرار', 'loop'), false], [l10Term('الإسناد', 'assignment'), false]]), (ok, el) => {
        if (!ok) { say(msg, L('لم يتكرّر شيء هنا، ولم نضع قيمة في متغيّر. اخترنا طريقاً من طريقين.', 'Nothing repeated here, and we put no value in a variable. We chose one path out of two.'), 'no'); return; }
        say(msg, L('نعم: الاختيار (selection). في الشيفرة هو IF، وفي المخطط هو معيّن يخرج منه طريقان.', 'Yes: selection. In pseudocode it is IF, and in a chart it is a diamond with two paths leaving it.'), 'gold');
        ctx.done(el);
      }));
    const run = async mark => {
      if (busy) return;
      busy = true; msg.textContent = '';
      const fail = mark < 60;
      for (const id of ['start', 'in', 'q', fail ? 'fail' : 'pass', 'end']) {
        F.run(id);
        await l10Wait(750); if (!ctx.alive) return;
      }
      F.run(null); busy = false; tried[fail ? 'f' : 'p'] = 1;
      if (tried.f && tried.p) { Snd.play('win'); last(); return; }
      say(msg, fail ? L('45 أقل من 60 ← نعم ← fail. الآن جرّب الدرجة الأخرى.', '45 is less than 60 → yes → fail. Now try the other mark.') : L('75 ليست أقل من 60 ← لا ← pass. الآن جرّب الدرجة الأخرى.', '75 is not less than 60 → no → pass. Now try the other mark.'), 'ok');
    };
    const runPanel = () => { C.run(-1); card.replaceChildren(
      h('p', { class: 'q-text' }, L('المخطط جاهز. شغّله مرتين: مرة بدرجة 45، ومرة بدرجة 75.', 'The chart is ready. Run it twice: once with a mark of 45, once with 75.')),
      h('div', { class: 'row' }, l10Btn(L('📝 الدرجة 45', '📝 Mark 45'), () => run(45)), l10Btn(L('📝 الدرجة 75', '📝 Mark 75'), () => run(75)))); };
    const ask = () => {
      C.run(N[k][2]);
      card.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + N.length), h('p', { class: 'q-text' }, l10C(N[k][1]), L(' في أيّ رمز نرسمه؟', ' goes in which symbol?')),
        l10Shapes((id, b) => {
          const n = N[k];
          if (!n) return;
          if (id !== n[3]) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(...WHY[n[3]]), 'no'); return; }
          F.reveal(n[0]); F.n[n[0]].scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'center' });
          Snd.play('good'); say(msg, L(...OKS[id]), 'ok');
          k++;
          if (k < N.length) ask(); else runPanel();
        }));
    };
    root.append(C.el, F.el, h('div', { class: 'l10-ctl' }, card, msg));
    ask();
  } });

/* ===== 8 · the loop: WHILE, a counter, and the arrow that goes back up ===== */
SCENES.push({ id: 'loop', star: true, name: ['حلقة التكرار', 'The loop'], mins: 8,
  notes: [
    ['هذا هو العدّ التنازلي من الدرس الخامس، مكتوباً بكلمات الاختبار: WHILE و ENDWHILE.', 'This is the countdown from lesson 5, written in exam words: WHILE and ENDWHILE.'],
    ['دعه يجيب عن السؤال في كل دورة. الملل هنا مفيد: يحسّ أن الحلقة تسأل السؤال نفسه كل مرة.', 'Let him answer the question on every round. The boredom helps: he feels the loop asking the same question each time.'],
    ['اسأله: ما الذي يتغيّر في كل دورة؟ العدّاد count. ولو حذفنا سطره؟ حلقة لا تنتهي مثل آلة المشروبات.', 'Ask: what changes on each round? The counter, count. And if we deleted its line? An infinite loop, like the drinks machine.'],
    ['السهم الذهبي الراجع إلى أعلى هو علامة الحلقة في أي مخطط.', 'The gold arrow going back up is the sign of a loop in any chart.'],
  ],
  render(root, ctx) {
    head(root, this, L('ما دام… كرّر', 'As long as… repeat'),
      [L('حلقة التكرار ', 'A loop '), h('b', { class: 'ltr gold' }, L('Loop', 'حلقة التكرار')), L(' تعيد الخطوات ما دام الشرط صحيحاً. أنت الحاسوب: أجب عن السؤال في كل دورة.', ' repeats its steps as long as the condition is true. You are the computer: answer the question on every round.')]);
    const C = l10Code([
      [0, 'START'],
      [0, 'SET count ← 4', 'العدّاد count يبدأ من 4', 'The counter, count, starts at 4'],
      [0, 'WHILE count > 0', 'ما دام العدّاد أكبر من 0، كرّر:', 'As long as count is more than 0, repeat:'],
      [1, 'OUTPUT count', 'اعرض العدّاد', 'Show count'],
      [1, 'SET count ← count - 1', 'أنقص 1 من العدّاد', 'Take 1 off count'],
      [0, 'ENDWHILE', 'نهاية الحلقة: ارجع إلى السؤال', 'The end of the loop: go back to the question'],
      [0, 'OUTPUT "go!"', 'اعرض «انطلاق»', 'Show “go!”'],
      [0, 'END'],
    ]);
    const F = l10Flow([
      { id: 'start', t: 'oval', code: 'START' }, { t: 'arr' },
      { id: 'set', t: 'box', code: 'SET count ← 4' }, { t: 'arr' },
      { id: 'q', t: 'dia', code: 'count > 0 ?', side: { drop: true, lab: ['لا ↓', 'No ↓'] } },
      { t: 'arr', ar: 'نعم ↓', en: 'Yes ↓' },
      { id: 'out', t: 'para', code: 'OUTPUT count' }, { t: 'arr' },
      { id: 'dec', t: 'box', code: 'SET count ← count - 1' },
      { t: 'arr', ar: '', en: '', ret: true },
      { t: 'arr', ar: '', en: '', side: { t: 'arr', ar: '↘', en: '↙' } },
      { id: 'go', t: 'para', code: 'OUTPUT "go!"' }, { t: 'arr' },
      { id: 'end', t: 'oval', code: 'END' },
    ]);
    F.rail(9, 3); F.pipe(5, 9);
    const B = l10Boxes(['count']), scr = l10Screen(), ask = h('div', { class: 'l10-ask' }), msg = h('p', { class: 'say' });
    let count = null;
    const shown = [];
    const question = () => new Promise(res => {
      const want = count > 0;
      const yn = (ans, label) => h('button', { class: 'btn' + (ans ? '' : ' ghost'), type: 'button', onclick: e => {
        if (ans !== want) { replay(e.currentTarget, 'shake'); Snd.play('bad'); say(msg, want ? L(`count فيه ${count}، و ${count} أكبر من 0.`, `count holds ${count}, and ${count} is more than 0.`) : L('count فيه 0، والصفر ليس أكبر من 0. الحلقة تتوقف هنا.', 'count holds 0, and zero is not more than 0. The loop stops here.'), 'no'); return; }
        Snd.play('good'); msg.textContent = ''; res(ans);
      } }, label);
      ask.replaceChildren(h('p', { class: 'q-text' }, l10C('count = ' + count), L(' · هل ', ' · is '), l10C('count > 0'), L('؟', '?')), h('div', { class: 'row' }, yn(true, L('نعم', 'Yes')), yn(false, L('لا', 'No'))));
    });
    const walking = () => ask.replaceChildren(h('p', { class: 'hint' }, L('الحاسوب يمشي على المخطط…', 'The computer is walking the chart…')));
    const fin2 = () => ask.replaceChildren(h('p', { class: 'q-text' }, L('كيف تعرف حلقة التكرار (loop) حين تراها في المخطط؟', 'How do you spot a loop (حلقة تكرار) when you see one in a chart?')),
      options(shuffle([[L('سهم يرجع إلى أعلى', 'An arrow that goes back up'), true], [L('مستطيلات في خط واحد بلا رجوع', 'Rectangles in one line with no going back'), false], [L('شكل بيضاوي في آخر المخطط', 'An oval at the end of the chart'), false]]), (ok, el) => {
        if (!ok) { say(msg, L('انظر إلى الخط الذهبي في هذا المخطط: من أين يخرج، وإلى أين يذهب؟', 'Look at the gold line in this chart: where does it leave from, and where does it go?'), 'no'); return; }
        say(msg, L('نعم: سهم يرجع إلى أعلى. والمتغيّر count الذي يتغيّر في كل دورة اسمه العدّاد (counter).', 'Yes: an arrow that goes back up. And the variable count, which changes on every round, is called a counter (عدّاد).'), 'gold');
        ctx.done(el);
      }));
    const fin1 = () => ask.replaceChildren(h('p', { class: 'q-text' }, L('كم مرة نُفِّذ السطر ', 'How many times did the line '), l10C('OUTPUT count'), L('؟ اكتب الرقم.', ' run? Type the number.')),
      l10Field((raw, inp) => {
        const v = l10Num(raw);
        if (v !== 4) { Snd.play('bad'); replay(inp, 'shake'); say(msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : L('عُدّ الأرقام التي ظهرت على الشاشة: 4 ثم 3 ثم 2 ثم 1.', 'Count the numbers that appeared on the screen: 4, then 3, then 2, then 1.'), 'no'); return; }
        Snd.play('good'); say(msg, L('صحيح: 4 مرات. وفي المرة الخامسة كان الجواب «لا» فخرجنا من الحلقة.', 'Correct: 4 times. On the fifth time the answer was “no”, so we left the loop.'), 'ok');
        l10Later(ctx, fin2, 1500);
      }));
    const trace = async () => {
      walking();
      F.run('start'); await l10Wait(600); if (!ctx.alive) return;
      F.run('set'); count = 4; B.set('count', 4); await l10Wait(800); if (!ctx.alive) return;
      for (;;) {
        F.run('q');
        const yes = await question(); if (!ctx.alive) return;
        walking();
        if (!yes) break;
        F.run('out'); shown.push(count); scr.set(shown.join(' ')); await l10Wait(650); if (!ctx.alive) return;
        F.run('dec'); count--; B.set('count', count); await l10Wait(650); if (!ctx.alive) return;
      }
      F.run('go'); scr.set(shown.join(' ') + ' go!'); await l10Wait(800); if (!ctx.alive) return;
      F.run('end'); await l10Wait(500); if (!ctx.alive) return;
      F.run(null); fin1();
    };
    ask.append(h('p', { class: 'q-text' }, L('اقرأ الشيفرة، ثم شغّل مخططها.', 'Read the pseudocode, then run its chart.')), h('div', { class: 'row' }, l10Btn(L('▶ شغّل', '▶ Run'), () => { Snd.play('pick'); trace(); })));
    root.append(C.el, F.el, h('div', { class: 'l10-ctl' }, h('div', { class: 'row' }, B.el, scr.el), ask, msg));
    extras(root, ['blockly']);
  } });

/* ===== 9 · practice 4: add the numbers from 1 to n, both ways ===== */
SCENES.push({ id: 'sum', star: true, name: ['اجمع من 1 إلى n', 'Add 1 to n'], mins: 9,
  notes: [
    ['صندوقان يعملان معاً: count يعدّ الدورات، و total يجمع. دعه يقول قيمة كل صندوق بصوته بعد كل دورة.', 'Two boxes work together: count counts the rounds and total adds up. Have him say each box’s value aloud after every round.'],
    ['الرمز ⁦<=⁩ معناه «أصغر من أو يساوي». يُكتب بحرفين لأن لوحة المفاتيح ليس فيها ≤.', 'The sign <= means “less than or equal to”. It is typed with two characters because a keyboard has no ≤.'],
    ['سؤال السهم هو قلب المحطة: إن اختار شكلاً خاطئاً فدعه يقرأ ماذا كان سيحدث.', 'The arrow question is the heart of the station: if he picks a wrong shape, have him read what would have happened.'],
    ['سؤال مشابه جداً يأتي في واجب المنصة: تتبّع total حتى تنتهي الحلقة.', 'A very similar question is in the platform homework: trace total until the loop ends.'],
  ],
  render(root, ctx) {
    head(root, this, L('عدّاد يعدّ، ومجموع يكبر', 'A counter counts, a total grows'), L('هذه الخوارزمية تجمع الأرقام من 1 إلى n. المستخدم كتب 4، فالمطلوب ⁦1 + 2 + 3 + 4⁩. أنت الحاسوب.', 'This algorithm adds the numbers from 1 to n. The user typed 4, so we want 1 + 2 + 3 + 4. You are the computer.'));
    const C = l10Code([
      [0, 'START'],
      [0, 'INPUT n', 'اقرأ n: إلى أيّ رقم نجمع؟', 'Read n: up to which number do we add?'],
      [0, 'SET total ← 0', 'المجموع يبدأ من 0', 'The total starts at 0'],
      [0, 'SET count ← 1', 'العدّاد يبدأ من 1', 'The counter starts at 1'],
      [0, 'WHILE count <= n', 'ما دام العدّاد أصغر من n أو يساويه', 'As long as count is less than or equal to n'],
      [1, 'SET total ← total + count', 'أضف العدّاد إلى المجموع', 'Add count to the total'],
      [1, 'SET count ← count + 1', 'زِد العدّاد بمقدار 1', 'Add 1 to count'],
      [0, 'ENDWHILE', 'ارجع إلى السؤال', 'Go back to the question'],
      [0, 'OUTPUT total', 'اعرض المجموع', 'Show the total'],
      [0, 'END'],
    ]);
    const F = l10Flow([
      { id: 'start', t: 'oval', code: 'START' }, { t: 'arr' },
      { id: 'in', t: 'para', code: 'INPUT n' }, { t: 'arr' },
      { id: 's1', t: 'box', code: 'SET total ← 0' }, { t: 'arr' },
      { id: 's2', t: 'box', code: 'SET count ← 1' }, { t: 'arr' },
      { id: 'q', t: 'dia', code: 'count <= n ?', side: { drop: true, lab: ['لا ↓', 'No ↓'] } },
      { t: 'arr', ar: 'نعم ↓', en: 'Yes ↓' },
      { id: 'add', t: 'box', code: 'SET total ← total + count', ph: true }, { t: 'arr' },
      { id: 'inc', t: 'box', code: 'SET count ← count + 1' },
      { t: 'arr', ar: '', en: '', ret: true },
      { t: 'arr', ar: '', en: '', side: { t: 'arr', ar: '↘', en: '↙' } },
      { id: 'out', t: 'para', code: 'OUTPUT total' }, { t: 'arr' },
      { id: 'end', t: 'oval', code: 'END' },
    ]);
    F.pipe(9, 13); F.el.hidden = true;
    const B = l10Boxes(['n', 'count', 'total']), ask = h('div', { class: 'l10-ask' }), msg = h('p', { class: 'say' });
    let count = 1, total = 0;
    /* part B: the same algorithm as a chart */
    const ARROW = { in: 1, s1: 3, s2: 5 };
    const WRONG = {
      in: ['هكذا يسأل عن n من جديد في كل دورة، ويرجع total إلى 0 و count إلى 1: حلقة لا تنتهي (infinite loop).', 'That way it asks for n again on every round, and total goes back to 0 and count back to 1: an infinite loop.'],
      s1: ['هكذا يرجع total إلى 0 و count إلى 1 في كل دورة: حلقة لا تنتهي (infinite loop).', 'That way total goes back to 0 and count goes back to 1 on every round: an infinite loop.'],
      s2: ['هكذا يرجع count إلى 1 في كل دورة: حلقة لا تنتهي (infinite loop).', 'That way count goes back to 1 on every round: an infinite loop.'],
      out: ['هكذا تُنفَّذ الخطوتان مرة واحدة فقط، ولا يتكرّر شيء. الحلقة تحتاج سهماً يرجع إلى أعلى.', 'That way the two steps run just once and nothing repeats. A loop needs an arrow that goes back up.'],
      end: ['هكذا تنتهي الخوارزمية بعد دورة واحدة، ولا يُعرض المجموع. الحلقة تحتاج سهماً يرجع إلى أعلى.', 'That way the algorithm ends after one round and the total is never shown. A loop needs an arrow that goes back up.'],
    };
    const arrowQ = () => {
      ask.replaceChildren(h('p', { class: 'q-text' }, L('بعد ', 'After '), l10C('SET count ← count + 1'), L(' إلى أين يذهب السهم؟ اضغط الشكل الصحيح في المخطط.', ' where does the arrow go? Tap the right shape in the chart.')));
      F.run('inc');
      F.pick(['in', 's1', 's2', 'q', 'out', 'end'], (id, el) => {
        if (id !== 'q') {
          replay(el, 'shake'); Snd.play('bad');
          if (ARROW[id]) F.rail(13, ARROW[id], 'bad'); else F.norail();
          say(msg, L(...WRONG[id]), 'no'); return;
        }
        F.pick(null); F.run(null); F.rail(13, 7, 'ok'); Snd.play('win'); FX.burst(...center(el), 16);
        ask.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L('السهم يرجع إلى السؤال', 'The arrow goes back to the question')));
        say(msg, L('نعم: السهم يرجع إلى السؤال (رمز القرار). وفي كل دورة يتغيّر count، فتنتهي الحلقة. خوارزمية واحدة، بطريقتين.', 'Yes: the arrow goes back to the question (the decision symbol). And count changes on every round, so the loop ends. One algorithm, two ways.'), 'gold');
        ctx.done(el);
      });
    };
    const shapeQ = () => {
      C.run(5); F.el.hidden = false; F.run('add');
      ask.replaceChildren(h('p', { class: 'q-text' }, L('الآن مخططها. المكان الفارغ للسطر ', 'Now its chart. The empty place is for the line '), l10C('SET total ← total + count'), L('. في أيّ رمز نرسمه؟', '. Which symbol do we draw it in?')),
        l10Shapes((id, b) => {
          if (id !== 'box') { replay(b, 'shake'); Snd.play('bad'); say(msg, L('SET ليست سؤالاً، ولا إدخالاً من المستخدم، ولا بداية. هي عملية (process) ينفّذها الحاسوب.', 'SET is not a question, not input from the user, and not a start. It is a process the computer carries out.'), 'no'); return; }
          F.reveal('add'); Snd.play('good');
          say(msg, L('صحيح: كل سطر SET عملية، ومكانه المستطيل: رمز العملية (process symbol).', 'Correct: every SET line is a process, and it goes in the rectangle: the process symbol.'), 'ok');
          l10Later(ctx, arrowQ, 1400);
        }));
    };
    /* part A: he is the computer and types total after every round */
    const round = () => {
      if (count > 4) {
        C.run(4);
        const yn = (ans, label) => h('button', { class: 'btn' + (ans ? ' ghost' : ''), type: 'button', onclick: e => {
          if (ans) { replay(e.currentTarget, 'shake'); Snd.play('bad'); say(msg, L('count فيه 5 و n فيه 4. هل 5 أصغر من 4 أو يساويه؟', 'count holds 5 and n holds 4. Is 5 less than or equal to 4?'), 'no'); return; }
          Snd.play('good'); C.run(8);
          ask.replaceChildren(h('div', { class: 'bin-total small' }, 'OUTPUT total → 10'));
          say(msg, L('خرجنا من الحلقة، وظهر المجموع: ⁦1 + 2 + 3 + 4 = 10⁩.', 'We left the loop, and the total appeared: 1 + 2 + 3 + 4 = 10.'), 'ok');
          l10Later(ctx, shapeQ, 2200);
        } }, label);
        ask.replaceChildren(h('p', { class: 'q-text' }, l10C('count = 5'), ' ', l10C('n = 4'), L(' · هل ', ' · is '), l10C('count <= n'), L('؟', '?')), h('div', { class: 'row' }, yn(true, L('نعم', 'Yes')), yn(false, L('لا', 'No'))));
        return;
      }
      C.run(5);
      ask.replaceChildren(h('p', { class: 'q-text' }, L(`الدورة ${count}: `, `Round ${count}: `), l10C('count = ' + count), ' ', l10C('total = ' + total), L(' · نفّذ السطر المضيء. كم يصير total؟', ' · run the lit line. What does total become?')),
        l10Field((raw, inp) => {
          const v = l10Num(raw);
          if (v !== total + count) { Snd.play('bad'); replay(inp, 'shake'); say(msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : L(`خذ ما في total (${total})، وأضف إليه ما في count (${count}).`, `Take what total holds (${total}) and add what count holds (${count}).`), 'no'); return; }
          Snd.play('good'); total += count; B.set('total', total); count++; C.run(6); B.set('count', count);
          say(msg, L(`صحيح: ⁦total = ${total}⁩. ثم زاد العدّاد: ⁦count = ${count}⁩.`, `Correct: total = ${total}. Then the counter went up: count = ${count}.`), 'ok');
          round();
        }));
    };
    ask.append(h('p', { class: 'q-text' }, L('اقرأ الشيفرة سطراً سطراً، ثم ابدأ.', 'Read the pseudocode line by line, then start.')), h('div', { class: 'row' }, l10Btn(L('▶ ابدأ: المستخدم كتب 4', '▶ Start: the user typed 4'), () => { Snd.play('pick'); B.set('n', 4); B.set('total', 0); B.set('count', 1); round(); })));
    root.append(C.el, F.el, h('div', { class: 'l10-ctl' }, B.el, ask, msg));
  } });

/* ===== 10 · practice 3: flowchart to pseudocode (a cash machine with three tries) ===== */
SCENES.push({ id: 'atm', star: true, name: ['إلى شيفرة', 'To pseudocode'], mins: 10,
  notes: [
    ['الرقم 1234 رقم تجريبي داخل الدرس فقط. لا يكتب أحد رقمه السري الحقيقي في أي مكان.', 'The number 1234 is a made-up number for this lesson only. Nobody types a real PIN anywhere.'],
    ['الاتجاه المعاكس الآن: أمامه مخطط، ويكتب شيفرته. معيّن يرجع إليه سهم = WHILE. معيّن بطريقين بلا رجوع = IF.', 'The other direction now: he has a chart and writes its pseudocode. A diamond with an arrow coming back to it = WHILE. A diamond with two paths and no going back = IF.'],
    ['الرمز ⁦<>⁩ معناه «لا يساوي». و AND يعرفها من درس المفاتيح: الشرطان معاً.', 'The sign <> means “not equal to”. He knows AND from the switches lesson: both conditions together.'],
    ['هذه المحطة تدريب مباشر على واجب الورقة: قفل الهاتف بثلاث محاولات. لا تحلّ له الواجب، لكن قل له: هي الفكرة نفسها.', 'This station is direct practice for the paper homework: the phone lock with three tries. Do not solve the homework for him, but tell him: it is the same idea.'],
  ],
  render(root, ctx) {
    head(root, this, L('صرّاف يسمح بثلاث محاولات', 'A cash machine with three tries'), L('هذا مخطط صرّاف آلي. الرقم السري الصحيح لهذه البطاقة التجريبية هو 1234. جرّب الآلة أولاً، ثم اكتب شيفرتها.', 'This is the chart of a cash machine. The correct PIN of this practice card is 1234. Try the machine first, then write its pseudocode.'));
    const F = l10Flow([
      { id: 'start', t: 'oval', code: 'START' }, { t: 'arr' },
      { id: 's', t: 'box', code: 'SET tries ← 1' }, { t: 'arr' },
      { id: 'in', t: 'para', code: 'INPUT pin' }, { t: 'arr' },
      { id: 'q', t: 'dia', big: true, code: 'pin <> 1234 AND tries < 3 ?', side: { drop: true, lab: ['لا ↓', 'No ↓'] } },
      { t: 'arr', ar: 'نعم ↓', en: 'Yes ↓' },
      { id: 'inc', t: 'box', code: 'SET tries ← tries + 1' }, { t: 'arr' },
      { id: 'in2', t: 'para', code: 'INPUT pin' },
      { id: 'ret', t: 'arr', ar: '', en: '', ret: true },
      { t: 'arr', ar: '', en: '', side: { t: 'arr', ar: '↘', en: '↙' } },
      { id: 'q2', t: 'dia', code: 'pin = 1234 ?', side: { id: 'blk', t: 'para', code: 'OUTPUT "card blocked"', drop: true, lab: ['لا ←', 'No →'] } },
      { t: 'arr', ar: 'نعم ↓', en: 'Yes ↓' },
      { id: 'ok', t: 'para', code: 'OUTPUT "welcome"' },
      { id: 'meet', t: 'arr', side: { t: 'arr', ar: '↘', en: '↙' } },
      { id: 'end', t: 'oval', code: 'END' },
    ]);
    F.rail(11, 5); F.pipe(7, 11); F.pipe(14, 15);
    const B = l10Boxes(['tries']), scr = l10Screen(), ask = h('div', { class: 'l10-ask' }), msg = h('p', { class: 'say' }), codeSlot = h('div', { class: 'q-wrap' });
    const seen = {};
    let tries = 1, busy = false;
    /* part B: the chart becomes pseudocode */
    const last = () => ask.replaceChildren(h('p', { class: 'q-text' }, L('في هذا المخطط معيّنان. أيّهما حلقة تكرار (loop)؟', 'This chart has two diamonds. Which one is a loop (حلقة تكرار)?')),
      options(shuffle([
        [L('الأول: لأن سهماً يرجع إليه من الأسفل', 'The first: because an arrow comes back to it from below'), true],
        [L('الثاني: لأنه في آخر المخطط', 'The second: because it is at the end of the chart'), false],
        [L('كلاهما: كل معيّن حلقة', 'Both: every diamond is a loop'), false],
      ]), (ok, el) => {
        if (!ok) { say(msg, L('المعيّن وحده سؤال فقط. ما الذي يجعله حلقة؟ ابحث عن السهم الذهبي الراجع إلى أعلى.', 'A diamond alone is only a question. What makes it a loop? Look for the gold arrow going back up.'), 'no'); return; }
        say(msg, L('نعم. معيّن يرجع إليه سهم = حلقة تكرار (WHILE). معيّن بطريقين بلا رجوع = اختيار (IF). بهذا تحوّل أي مخطط إلى شيفرة.', 'Yes. A diamond with an arrow coming back = a loop (WHILE). A diamond with two paths and no going back = selection (IF). That is how you turn any chart into pseudocode.'), 'gold');
        ctx.done(el);
      }));
    const partB = () => {
      F.run(null);
      /* ENDIF has no symbol of its own: for it we light the flow line where the two paths meet */
      const AT = ['q', 'in2', 'ret', 'q2', 'blk', 'meet'];
      const G = l10Gaps({
        bank: ['IF', 'WHILE', 'ELSE', 'INPUT', 'ENDWHILE', 'ENDIF'],
        lines: [
          [0, 'START', null, ''],
          [0, 'SET tries ← 1', null, '', null, ['هذه المحاولة الأولى', 'This is the first try']],
          [0, 'INPUT pin', null, '', null, ['اقرأ الرقم السري', 'Read the PIN']],
          [0, '', 'WHILE', ' pin <> 1234 AND tries < 3', ['المعيّن الأول يرجع إليه سهم من الأسفل. بأيّ كلمة تبدأ الحلقة؟', 'An arrow comes back to the first diamond from below. Which word starts a loop?'], ['⁦<>⁩ لا يساوي · ⁦AND⁩ و', '<> not equal · AND both']],
          [1, 'SET tries ← tries + 1', null, '', null, ['زِد عدّاد المحاولات بمقدار 1', 'Add 1 to the tries counter']],
          [1, '', 'INPUT', ' pin', ['متوازي أضلاع داخل الحلقة: نقرأ الرقم السري من جديد', 'A parallelogram inside the loop: we read the PIN again']],
          [0, '', 'ENDWHILE', '', ['هنا يرجع السهم إلى أعلى. بأيّ كلمة تنتهي الحلقة؟', 'Here the arrow goes back up. Which word ends a loop?']],
          [0, '', 'IF', ' pin = 1234 THEN', ['المعيّن الثاني يخرج منه طريقان بلا رجوع. بأيّ كلمة يبدأ الاختيار؟', 'Two paths leave the second diamond with no going back. Which word starts a selection?']],
          [1, 'OUTPUT "welcome"', null, '', null, ['اعرض «أهلاً بك»', 'Show “welcome”']],
          [0, '', 'ELSE', '', ['طريق «لا» الخارج من المعيّن الثاني', 'The “no” path leaving the second diamond']],
          [1, 'OUTPUT "card blocked"', null, '', null, ['اعرض «البطاقة موقوفة»', 'Show “card blocked”']],
          [0, '', 'ENDIF', '', ['الطريقان يلتقيان هنا. بأيّ كلمة ينتهي الاختيار؟', 'The two paths meet here. Which word ends a selection?']],
          [0, 'END', null, ''],
        ],
        at: k => F.run(AT[k], true),
        end: () => { F.run(null); say(msg, L('حوّلت مخططاً كاملاً إلى شيفرة!', 'You turned a whole chart into pseudocode!'), 'ok'); ask.replaceChildren(); last(); },
      }, msg);
      codeSlot.replaceChildren(h('p', { class: 'sec-label' }, L('الآن اكتب شيفرة هذا المخطط', 'Now write this chart’s pseudocode')), G.box);
      ask.replaceChildren(G.ask, G.bank);
      G.start();
    };
    /* part A: he is the customer; each tap walks the chart */
    const buttons = () => ask.replaceChildren(h('p', { class: 'q-text' }, L(`المحاولة ${tries} من 3. ماذا يكتب الزبون؟`, `Try ${tries} of 3. What does the customer type?`)),
      h('div', { class: 'row' }, l10Btn(L('❌ رقم خاطئ', '❌ A wrong PIN'), () => enter(false), true), l10Btn(L('✅ الرقم 1234', '✅ The PIN 1234'), () => enter(true))));
    const reset = () => { tries = 1; B.set('tries', 1); scr.set(''); F.run('in'); buttons(); };
    const enter = async good => {
      if (busy) return;
      busy = true; Snd.play('pick'); msg.textContent = '';
      ask.replaceChildren(h('p', { class: 'hint' }, L('الآلة تمشي على المخطط…', 'The machine is walking the chart…')));
      F.run('q'); await l10Wait(800); if (!ctx.alive) return;
      if (!good && tries < 3) {
        F.run('inc'); tries++; B.set('tries', tries); await l10Wait(700); if (!ctx.alive) return;
        F.run('in2'); busy = false;
        say(msg, L('الرقم خاطئ وبقيت محاولات: دخلنا الحلقة، وزاد العدّاد، ورجعنا نسأل.', 'The PIN is wrong and tries remain: we entered the loop, the counter went up, and we ask again.'), 'ok');
        buttons(); return;
      }
      F.run('q2'); await l10Wait(800); if (!ctx.alive) return;
      F.run(good ? 'ok' : 'blk'); scr.set(good ? 'welcome' : 'card blocked'); Snd.play(good ? 'good' : 'bad');
      await l10Wait(900); if (!ctx.alive) return;
      F.run('end'); busy = false; seen[good ? 'ok' : 'blk'] = 1;
      if (seen.ok && seen.blk) {
        say(msg, L('رأيت النهايتين: «welcome» (أهلاً بك) و «card blocked» (البطاقة موقوفة).', 'You saw both endings: “welcome” and “card blocked”.'), 'ok');
        ask.replaceChildren(h('div', { class: 'row' }, l10Btn(L('اكتب شيفرتها ▶', 'Write its pseudocode ▶'), () => { Snd.play('pick'); msg.textContent = ''; partB(); })));
        return;
      }
      say(msg, good ? L('الرقم صحيح: خرجنا من الحلقة فوراً. الآن جرّب ببطاقة جديدة: ثلاث محاولات خاطئة.', 'The PIN is right: we left the loop at once. Now try with a new card: three wrong tries.') : L('ثلاث محاولات خاطئة: البطاقة موقوفة. الآن جرّب ببطاقة جديدة الرقم الصحيح.', 'Three wrong tries: the card is blocked. Now try the right PIN with a new card.'), 'ok');
      ask.replaceChildren(h('div', { class: 'row' }, l10Btn(L('↺ بطاقة جديدة', '↺ A new card'), () => { Snd.play('click'); msg.textContent = ''; reset(); })));
    };
    root.append(F.el, codeSlot, h('div', { class: 'l10-ctl' }, h('div', { class: 'row' }, B.el, scr.el), ask, msg));
    B.set('tries', 1); F.run('in', true); buttons();
  } });
