/* ===== lesson 11, part three: the guessing game, one million, the do-it-alone station, and the three closing stations ===== */

/* ===== 12 · guess my number: binary search in his own hands ===== */
SCENES.push({ id: 'guess', star: true, name: ['خمّن رقمي', 'Guess my number'], mins: 6,
  notes: [
    ['لعبة «أكبر أو أصغر» التي يعرفها كل طفل هي بحث ثنائي. دعه يلعب أولاً بطريقته، ثم اسأله: أيّ تخمين يرمي أكثر؟', 'The “higher or lower” game every child knows is binary search. Let him play his own way first, then ask: which guess throws away the most?'],
    ['الوسط بين رقمين: اجمعهما واقسم على 2. بين 51 و 100 الوسط 75.', 'The middle between two numbers: add them and divide by 2. Between 51 and 100 the middle is 75.'],
    ['من يخمّن الوسط كل مرة لا يحتاج أكثر من 7 تخمينات لأيّ رقم من 1 إلى 100.', 'Whoever guesses the middle every time never needs more than 7 guesses for any number from 1 to 100.'],
    ['بعد المحطة: العب معه اللعبة بالكلام. أنت تفكّر في رقم، وهو يخمّن.', 'After the station: play the game with him out loud. You think of a number, he guesses.'],
  ],
  render(root, ctx) {
    head(root, this, L('أنا أفكّر في رقم من 1 إلى 100', 'I am thinking of a number from 1 to 100'), L('خمّن، وسأقول لك: رقمي أكبر أو أصغر. المحقّق الذكي يخمّن الوسط كل مرة.', 'Guess, and I will tell you: my number is higher or lower. A smart detective guesses the middle every time.'));
    const msg = h('p', { class: 'say' }), box = h('div', { class: 'l11-wrap' });
    const start = () => {
      const target = 1 + Math.floor(Math.random() * 100);
      let lo = 1, hi = 100, n = 0, over = false;
      const bLo = h('b', { class: 'l11-lo ltr' }, lo), bHi = h('b', { class: 'l11-hi ltr' }, hi), count = l11Counter('التخمينات:', 'Guesses:'), trail = h('div', { class: 'l11-trail', dir: 'ltr' }), after = h('div', { class: 'row' });
      const numRow = l11NumRow((v, inp) => {
        if (over) return;
        if (isNaN(v) || v < 1 || v > 100) { Snd.play('bad'); replay(inp, 'shake'); say(msg, L('اكتب رقماً من 1 إلى 100.', 'Type a number from 1 to 100.'), 'no'); return; }
        n++; count.set(n); inp.value = '';
        if (v === target) {
          over = true; inp.disabled = true; trail.append(h('span', { class: 'hit' }, v + ' 🎯')); Snd.play('win'); FX.burst(...center(inp), 16);
          bLo.textContent = bHi.textContent = v;
          if (n <= 7) say(msg, L(`وجدته: ${v}! عدد التخمينات: ${n}. هذا بحث ثنائي: من يخمّن الوسط كل مرة لا يحتاج أكثر من 7 تخمينات لأيّ رقم من 1 إلى 100.`, `Found it: ${v}! Guesses: ${n}. This is binary search: whoever guesses the middle every time never needs more than 7 guesses for any number from 1 to 100.`), 'gold');
          else say(msg, L(`وجدته: ${v}! عدد التخمينات: ${n}. جرّب مرة أخرى وخمّن الوسط كل مرة: لن تحتاج أكثر من 7.`, `Found it: ${v}! Guesses: ${n}. Try again and guess the middle every time: you will not need more than 7.`), 'ok');
          after.replaceChildren(h('button', { class: 'btn ghost', type: 'button', onclick: () => { msg.textContent = ''; start(); } }, L('↺ رقم جديد', '↺ A new number')));
          ctx.done(inp); return;
        }
        Snd.play('pick');
        if (v < target) { lo = Math.max(lo, v + 1); trail.append(h('span', {}, v + ' ⬆')); say(msg, L(`رقمي أكبر من ${v} ⬆`, `My number is higher than ${v} ⬆`), ''); }
        else { hi = Math.min(hi, v - 1); trail.append(h('span', {}, v + ' ⬇')); say(msg, L(`رقمي أصغر من ${v} ⬇`, `My number is lower than ${v} ⬇`), ''); }
        bLo.textContent = lo; bHi.textContent = hi; replay(range, 'in');
      });
      const range = h('p', { class: 'mission l11-range' }, L('الرقم بين ', 'The number is between '), bLo, L(' و ', ' and '), bHi);
      box.replaceChildren(range, count.el, numRow, trail, after);
    };
    root.append(box, msg);
    start();
  } });

/* ===== 13 · ⭐ one million: 20 guesses ===== */
SCENES.push({ id: 'million', star: true, name: ['⭐ مليون رقم', '⭐ A million numbers'], mins: 5,
  notes: [
    ['دعه يتوقّع أولاً ولا تصحّح توقّعه. معظم الناس يقولون رقماً كبيراً جداً.', 'Let him predict first and do not correct the prediction. Most people say a very large number.'],
    ['20 ضغطة، وكل ضغطة ترمي نصف الباقي. دعه يعدّ بصوت مسموع.', '20 taps, and every tap throws away half of what is left. Have him count aloud.'],
    ['الحقيقة التي تبقى: البحث الثنائي يحتاج 20 تخميناً فقط لرقم من 1 إلى 1,000,000، لأن النصف يصغر بسرعة.', 'The fact that must stay: binary search needs only 20 guesses for a number from 1 to 1,000,000, because halving shrinks fast.'],
  ],
  render(root, ctx) {
    head(root, this, L('رقم من 1 إلى 1,000,000: كم تخميناً؟', 'A number from 1 to 1,000,000: how many guesses?'), L('اللعبة نفسها، لكن الرقم الآن من 1 إلى مليون. كل تخمين في الوسط يرمي نصف الباقي.', 'The same game, but the number is now from 1 to a million. Each guess in the middle throws away half of what is left.'));
    const msg = h('p', { class: 'say' }), box = h('div', { class: 'l11-wrap' }), fin = h('div', { class: 'film-quiz' });
    let guess = '';
    const run = () => box.replaceChildren(l11Halve(ctx, { n: 1000000, unit: ['رقم باقٍ', 'numbers left'], msg, end: () => {
      say(msg, L('وجدناه! حتى في أسوأ حالة.', 'Found it! Even in the worst case.'), 'ok');
      l11AskNum(fin, msg, { q: L('كم تخميناً يحتاج البحث الثنائي لرقم من 1 إلى 1,000,000؟ اكتب الرقم.', 'How many guesses does binary search need for a number from 1 to 1,000,000? Type the number.'), want: 20,
        hint: ['انظر إلى عدّاد النظرات: كل نظرة تخمين واحد.', 'Look at the looks counter: every look is one guess.'],
        ok: el => {
          say(msg, L(`20 تخميناً فقط لمليون رقم! ${guess === '20' ? 'وتوقّعك كان صحيحاً. ' : ''}والبحث الخطّي قد يحتاج 1,000,000 نظرة.`, `Only 20 guesses for a million numbers! ${guess === '20' ? 'And your prediction was right. ' : ''}Linear search may need 1,000,000 looks.`), 'gold');
          Snd.play('win'); FX.confetti(80); ctx.done(el);
        } });
      l11Show(fin);
    } }));
    box.append(h('div', { class: 'film-quiz' }, h('p', { class: 'q-text' }, L('قبل أن نعدّ: ما توقّعك؟ (لا يوجد جواب خاطئ هنا)', 'Before we count: what is your prediction? (there is no wrong answer here)')),
      h('div', { class: 'opts' }, ['20', '1,000', '500,000'].map(t => h('button', { class: 'opt l11-pred', type: 'button', onclick: () => {
        guess = t; Snd.play('pick');
        say(msg, L(`توقّعك: ${l11M(t)}. لنعدّ معاً: اضغط حتى نجد الرقم.`, `Your prediction: ${t}. Let us count together: tap until we find the number.`), '');
        run();
      } }, h('span', { class: 'ltr' }, t))))));
    root.append(box, msg, fin);
  } });

/* ===== 14 · do it alone: a loop with a decision inside, then binary search ===== */
SCENES.push({ id: 'alone', star: true, name: ['وحدك يا محقّق', 'On your own, detective'], mins: 10,
  notes: [
    ['هذه محطة النجمة: حلقة وفي داخلها قرار، يملأ جدولها وحده بلا خطأ، ثم يُريك البحث الثنائي على البطاقات.', 'This is the star station: a loop with a decision inside it, traced alone without a mistake, then he shows you binary search on the cards.'],
    ['ابقَ صامتاً. إن توقّف فقل فقط: «اقرأ السطر المضيء بصوت مسموع».', 'Stay silent. If he stalls, say only: “Read the lit line aloud.”'],
    ['الفخ: حين يكون جواب IF «لا» نقفز فوق سطر الجمع، و total لا يتغيّر.', 'The trap: when the IF answers “no” we jump over the adding line, and total does not change.'],
    ['نجمة المنصة تُمنح إذا أكمل الجدول بلا مساعدة منك.', 'The platform star is earned if he completes the table with no help from you.'],
  ],
  render(root, ctx) {
    head(root, this, L('وحدك: حلقة وفي داخلها قرار', 'On your own: a loop with a decision inside'), L('الأستاذ صامت الآن. املأ جدول التتبّع خانة خانة، ثم ابحث في البطاقات.', 'The tutor is silent now. Fill the trace table cell by cell, then search the cards.'));
    const CODE = ['SET total ← 0', 'SET n ← 1', 'WHILE n <= 4', '  IF n > 2 THEN', '    SET total ← total + n', '  ENDIF', '  SET n ← n + 1', 'ENDWHILE', 'OUTPUT total'];
    const msg = h('p', { class: 'say' }), box = h('div', { class: 'l11-wrap' }), fin = h('div', { class: 'film-quiz' });
    const steps = [
      { row: ['البداية', 'Start'], line: 0, c: 0, v: 0, o: [1, 4], hint: ['اقرأ السطر: ما القيمة التي يضعها في total؟', 'Read the line: which value does it put into total?'] },
      { line: 1, c: 1, v: 1, o: [0, 4], hint: ['اقرأ السطر: ما القيمة التي يضعها في n؟', 'Read the line: which value does it put into n?'] },
    ];
    let total = 0;
    for (let n = 1; n <= 4; n++) {
      const yes = n > 2, old = total;
      steps.push({ row: ['الدورة ' + n, 'Round ' + n], line: 3, c: 2, v: yes ? ['نعم', 'yes'] : ['لا', 'no'], q: [`الآن \`n = ${n}\`. هل \`${n} > 2\`؟`, `Now \`n = ${n}\`. Is \`${n} > 2\`?`],
        opts: [[['نعم', 'Yes'], yes], [['لا', 'No'], !yes]], hint: [`قارن ${n} بالرقم 2: هل ${n} أكبر من 2؟`, `Compare ${n} with 2: is ${n} bigger than 2?`],
        ok: yes ? null : ['صحيح: الجواب لا، فنقفز فوق سطر الجمع. total لا يتغيّر.', 'Correct: the answer is no, so we jump over the adding line. total does not change.'] });
      if (yes) {
        total += n;
        steps.push({ line: 4, c: 0, v: total, o: [...new Set([old, total + 1, total + n])].filter(x => x !== total),
          hint: [`total القديم ${old}، ونضيف إليه n الذي يساوي ${n}.`, `The old total is ${old}, and we add n, which is ${n}.`] });
      }
      steps.push({ line: 6, c: 1, v: n + 1, o: [n, n + 2], hint: [`n القديم ${n}، ونضيف إليه 1.`, `The old n is ${n}, and we add 1.`],
        ok: n < 4 ? null : ['صحيح. الآن ⁦n = 5⁩، و ⁦5 <= 4⁩ خطأ: الحلقة تتوقف.', 'Correct. Now n = 5, and 5 <= 4 is false: the loop stops.'] });
    }
    steps.push({ row: ['النهاية', 'End'], line: 8, c: 3, v: 7, q: ['ماذا يُظهر السطر الأخير؟ اكتب الرقم.', 'What does the last line show? Type the number.'],
      hint: ['السطر يُظهر قيمة total. انظر إلى آخر قيمة في عمود total.', 'The line shows the value of total. Look at the last value in the total column.'] });
    const cards = () => {
      const mission = h('p', { class: 'mission' }, L('المهمة الثانية: سبع بطاقات مرتّبة. ابحث عن ', 'Second task: seven sorted cards. Look for '), h('b', {}, 44), L(' بالبحث الثنائي.', ' with binary search.'));
      fin.replaceChildren(mission, l11Binary(ctx, { vals: [2, 6, 13, 19, 25, 31, 44], target: 44, msg, end: looks => {
        say(msg, L(`وجدته! عدد النظرات: ${looks}. تتبّعت حلقة فيها قرار، وبحثت بالبحث الثنائي، وكل ذلك وحدك.`, `Found! Looks: ${looks}. You traced a loop with a decision in it and searched with binary search, all on your own.`), 'gold');
        Snd.play('win'); FX.confetti(90); ctx.done(mission);
      } }));
      root.append(msg);   /* the hints now belong under the cards */
      l11Show(fin);
    };
    const T = l11Trace(ctx, { code: CODE, cols: ['total', 'n', 'n > 2?', 'OUTPUT'], vars: 2, msg, steps, end: () => {
      say(msg, L('الناتج 7: الكود جمع فقط الأرقام الأكبر من 2، أي ⁦3 + 4⁩. جدولك بلا خطأ!', 'The output is 7: the code only added the numbers bigger than 2, that is 3 + 4. Your table has no mistake!'), 'ok');
      fin.replaceChildren(h('div', { class: 'row' }, h('button', { class: 'btn l11-go', type: 'button', onclick: cards }, L('المهمة الثانية: البطاقات ←', 'Second task: the cards →'))));
      l11Show(fin);
    } });
    box.append(T.el);
    root.append(box, msg, fin);
  } });

/* ===== 15, 16 and the finale: the three closing stations from kit.js ===== */
dictStation({ title: ['تسع كلمات صارت لك', 'Nine words are now yours'], terms: [
  ['trace table', 'جدول التتبّع', 'قيم المتغيّرات خطوة بخطوة', 'The values of the variables, step by step'],
  ['dry run', 'تنفيذ على الورق بلا حاسوب', 'ننفّذ الكود بالقلم والورقة', 'We run the code with pen and paper'],
  ['linear search', 'البحث الخطّي', 'نفحص واحداً واحداً', 'We check one by one'],
  ['binary search', 'البحث الثنائي', 'نصف ثم نصف، في قائمة مرتّبة', 'Half, then half, in a sorted list'],
  ['sorted', 'مرتَّب', 'من الأصغر إلى الأكبر', 'From the smallest to the largest'],
  ['bubble sort', 'الترتيب بالفقاعات', 'نبدّل الجارين حتى تترتّب القائمة', 'We swap neighbours until the list is in order'],
  ['swap', 'تبديل قيمتين', 'كل قيمة تأخذ مكان الأخرى', 'Each value takes the other’s place'],
  ['pass', 'جولة كاملة على القائمة', 'من أول القائمة إلى آخرها', 'From the start of the list to its end'],
  ['worst case', 'أسوأ حالة', 'حين نحتاج أكبر عدد من الخطوات', 'When we need the largest number of steps'],
] });

teachStation({
  qs: [
    [['لماذا يحتاج البحث الثنائي `binary search` إلى قائمة مرتّبة؟', 'Why does `binary search` need a sorted list?'], ['لأنه يفتح بطاقة الوسط ثم يرمي نصف القائمة. في القائمة المرتّبة `sorted` نعرف أن كل ما قبل الوسط أصغر وكل ما بعده أكبر. في قائمة غير مرتّبة قد يكون الرقم في أيّ مكان، فلا نستطيع أن نرمي شيئاً.', 'Because it opens the middle card and then throws away half the list. In a `sorted` list we know everything before the middle is smaller and everything after it is bigger. In an unsorted list the number could be anywhere, so we cannot throw anything away.']],
    [['كيف يعمل الترتيب بالفقاعات `bubble sort`؟ ومتى يتوقف؟', 'How does `bubble sort` work? And when does it stop?'], ['يقارن كل جارين من اليسار، ويبدّلهما `swap` إذا كان الأكبر على اليسار. يعيد ذلك جولة `pass` بعد جولة، ويتوقف حين تمرّ جولة كاملة بلا أي تبديل.', 'It compares each pair of neighbours from the left and does a `swap` if the bigger one is on the left. It repeats that `pass` after pass, and stops when a full pass goes by with no swap at all.']],
  ],
  sents: ['A trace table has one column for each variable.', 'Binary search needs a sorted list.', 'Bubble sort swaps two neighbours.'],
});

finaleStation({
  title: ['أغلقت القضية يا مازن', 'Case closed, Mazen'],
  shape: ['هذه كوكبة اليوم: عدسة المحقّق 🔎. بها تتتبّع الكود سطراً سطراً وتجد الخطأ.', 'This is today’s constellation: a detective’s magnifying glass 🔎. With it you follow code line by line and find the mistake.'],
  certK: ['✦ الدرس الحادي عشر: مازن المحقّق ✦', '✦ Lesson eleven: Mazen the detective ✦'],
  cert: ['ملأ جدول التتبّع، ووجد السطر الخاطئ، وبحث بالبحث الخطّي والبحث الثنائي، ورتّب البطاقات بالفقاعات.', 'filled a trace table, found the wrong line, searched with linear and binary search, and bubble sorted the cards.'],
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن. تُصحَّح فوراً وترى درجتك من 20.', '15 questions you solve on Mazen’s platform. They are marked at once and you see your score out of 20.']],
    ['✍️', ['اشرح بكلماتك', 'Explain in your own words'], ['في سطرين أو ثلاثة: لماذا يحتاج البحث الثنائي `binary search` إلى قائمة مرتّبة؟ تكتب الجواب في السؤال قبل الأخير.', 'In two or three lines: why does `binary search` need a sorted list? You write the answer in the second-to-last question.']],
    ['📄', ['جدول تتبّع · على ورقة', 'A trace table · on paper'], ['ارسم جدول التتبّع `trace table` للعدّ التنازلي من 5 المكتوب في السؤال الأخير: عمود للمتغيّر `n` وعمود لما يظهر `OUTPUT`، وصف لكل خطوة. صوّر الورقة وارفع الصورة هناك.', 'Draw the `trace table` for the countdown from 5 written in the last question: a column for the variable `n` and a column for what appears, `OUTPUT`, with a row for each step. Photograph the sheet and upload the photo there.']],
  ],
  next: ['في المرة القادمة: 🚩 اختبار تجريبي في أساسيات تقنية المعلومات.', 'Next time: 🚩 a mock exam in IT Fundamentals.'],
  notes: [
    ['نجمة الدرس الحادي عشر على المنصة تُمنح إذا أكمل محطة «وحدك يا محقّق» بلا مساعدة: جدول لحلقة فيها قرار، ثم البحث الثنائي على البطاقات.', 'Star 11 on the platform is earned if he finished the “On your own, detective” station without help: a table for a loop with a decision in it, then binary search on the cards.'],
    ['إن احتاج مساعدة فقل له بخفّة: النجمة تنتظرك. أعد المحطة في بداية الدرس القادم.', 'If he needed help, say lightly: the star is waiting for you. Redo the station at the start of next lesson.'],
    ['ذكّره بالورقة: جدول تتبّع للعدّ التنازلي من 5، يصوّره ويرفعه في السؤال الأخير من الواجب.', 'Remind him of the paper task: a trace table for the countdown from 5, photographed and uploaded in the last homework question.'],
    ['تمرين إضافي للبيت إن أحبّ: يرتّب ثماني ورقات لعب بالفقاعات ويعدّ التبديلات، ثم يشرح لأحد أفراد أسرته لماذا يحتاج البحث الثنائي إلى قائمة مرتّبة.', 'An extra for home if he likes: bubble sort eight playing cards and count the swaps, then explain to a family member why binary search needs a sorted list.'],
  ],
});
