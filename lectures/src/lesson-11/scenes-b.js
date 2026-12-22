/* ===== lesson 11, part two: the two searches, counting looks, and bubble sort ===== */
/* binary search on sorted cards: he must open the middle of what is left, then say which side to keep.
   o = { vals (sorted), target, msg, end: looks => {} }. Returns the element. */
function l11Binary(ctx, o) {
  let lo = 0, hi = o.vals.length - 1, looks = 0, wait = false, over = false;
  const count = l11Counter('النظرات:', 'Looks:'), ask = h('div', { class: 'l11-ask' });
  const side = right => {
    const i = Math.floor((lo + hi) / 2), v = o.vals[i];
    if (right !== (o.target > v)) {
      Snd.play('bad');
      say(o.msg, L(`قارن الرقمين: ${o.target} و ${v}. أيّهما أكبر؟ البطاقات مرتّبة: الأصغر في اليسار والأكبر في اليمين.`, `Compare the two numbers: ${o.target} and ${v}. Which is bigger? The cards are in order: smaller on the left, bigger on the right.`), 'no');
      return;
    }
    const from = right ? lo : i, to = right ? i : hi;
    for (let k = from; k <= to; k++) C.out(k);
    if (right) lo = i + 1; else hi = i - 1;
    wait = false; Snd.play('good');
    say(o.msg, L(`صحيح! عدد البطاقات التي رمتها هذه النظرة: ${to - from + 1}. الآن افتح وسط الباقي.`, `Correct! Cards thrown away by this one look: ${to - from + 1}. Now open the middle of what is left.`), 'ok');
    ask.replaceChildren();
  };
  const C = l11Cards(o.vals, 'c7', (i, b) => {
    if (over || wait || b.classList.contains('out') || b.classList.contains('open')) return;
    if (i !== Math.floor((lo + hi) / 2)) {
      replay(b, 'shake'); Snd.play('bad');
      say(o.msg, L(`البحث الثنائي يفتح بطاقة الوسط دائماً. الباقي من البطاقة ${lo + 1} إلى البطاقة ${hi + 1}: أيّها في الوسط تماماً؟`, `Binary search always opens the middle card. What is left runs from card ${lo + 1} to card ${hi + 1}: which one is exactly in the middle?`), 'no');
      return;
    }
    looks++; count.set(looks); C.open(i); Snd.play('pick');
    const v = o.vals[i];
    if (v === o.target) { over = true; C.hit(i); Snd.play('good'); FX.burst(...center(b), 14); ask.replaceChildren(); o.end(looks); return; }
    wait = true;
    ask.replaceChildren(h('p', { class: 'q-text' }, L(`فتحت ${v}، ونحن نبحث عن ${o.target}. في أيّ جهة نكمل؟`, `You opened ${v}, and we are looking for ${o.target}. Which side do we keep?`)),
      h('div', { class: 'l11-lr', dir: 'ltr' },
        h('button', { class: 'btn ghost l11-left', type: 'button', onclick: () => side(false) }, L('اليسار: الأصغر ⬅', '⬅ Left: the smaller')),
        h('button', { class: 'btn ghost l11-right', type: 'button', onclick: () => side(true) }, L('➡ اليمين: الأكبر', 'Right: the bigger ➡'))));
    l11Show(o.msg);
  });
  return h('div', { class: 'l11-board' }, count.el, C.el, ask);
}
/* "look in the middle, throw half away": each tap is one look in the worst case. o = { n, unit: [ar, en], msg, end: looks => {} } */
function l11Halve(ctx, o) {
  let n = o.n, looks = 0;
  const big = h('b', { class: 'l11-big ltr' }, l11Fmt(n)), count = l11Counter('النظرات:', 'Looks:'), trail = h('div', { class: 'l11-trail', dir: 'ltr' });
  const btn = h('button', { class: 'btn l11-cut', type: 'button', onclick: () => {
    if (!n) return;
    looks++; count.set(looks); Snd.play('step');
    trail.append(h('span', {}, l11Fmt(n)));
    n = Math.floor(n / 2);
    big.textContent = n ? l11Fmt(n) : '🎯'; replay(big, 'in');
    if (n > 1) say(o.msg, L(`النظرة ${looks}: ليس هو. رمينا النصف، وبقي ${l11M(l11Fmt(n))}.`, `Look ${looks}: not it. Half thrown away, ${l11Fmt(n)} left.`), '');
    else if (n === 1) { say(o.msg, L(`النظرة ${looks}: ليس هو. بقي واحد فقط!`, `Look ${looks}: not it. Only one left!`), ''); btn.textContent = L('🎯 افتح الأخير', '🎯 Open the last one'); }
    else { btn.disabled = true; o.end(looks); }
  } }, L('✂ انظر في الوسط وارمِ النصف', '✂ Look in the middle, throw half away'));
  return h('div', { class: 'l11-halve' }, h('div', { class: 'l11-bigbox' }, big, h('small', {}, L(...o.unit))), count.el, h('div', { class: 'row' }, btn), trail);
}
/* one pass of bubble sort, left to right: returns the new row and how many swaps happened */
const l11Pass = a => { a = a.slice(); let swaps = 0; for (let j = 0; j < a.length - 1; j++) if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swaps++; } return { a, swaps }; };
const l11LogLine = (pass, a, swaps) => h('div', { class: 'l11-logline' }, h('span', {}, L('بعد الجولة ', 'After pass ') + pass + ':'), h('b', { class: 'ltr' }, a.join('  ')),
  h('em', { class: swaps ? '' : 'zero' }, L('التبديلات: ', 'Swaps: ') + swaps));
/* bubble sort by hand: for every pair of neighbours he taps swap or do not swap.
   o = { vals, cls, msg, maxPass (optional), log: (pass, row, swaps) => {}, end: (passes, row) => {} }. Returns { el, show(row) } */
function l11Bubble(ctx, o) {
  let a = o.vals.slice(), j = 0, pass = 1, swaps = 0, over = false;
  const row = h('div', { class: 'l11-cards l11-row ' + o.cls, dir: 'ltr' }), kicker = h('div', { class: 'kicker' }), q = h('p', { class: 'q-text' });
  const draw = moved => {
    row.replaceChildren(...a.map((v, i) => h('div', { class: 'l11-card open' + (!over && (i === j || i === j + 1) ? ' pair' : '') + (moved && (i === j - 1 || i === j) ? ' moved' : '') }, h('b', {}, v))));
    if (over) return;
    kicker.textContent = L(`الجولة ${pass} · المقارنة ${j + 1} من ${a.length - 1}`, `Pass ${pass} · comparison ${j + 1} of ${a.length - 1}`);
    q.textContent = L(`${a[j]} ثم ${a[j + 1]}. هل نبدّلهما؟`, `${a[j]} then ${a[j + 1]}. Do we swap them?`);
  };
  const pick = (swap, b) => {
    if (over) return;
    const need = a[j] > a[j + 1];
    if (swap !== need) {
      Snd.play('bad'); replay(b, 'shake');
      say(o.msg, L(`أيّهما أكبر: ${a[j]} أم ${a[j + 1]}؟ الأكبر مكانه اليمين. نبدّل فقط إذا كان الأكبر على اليسار.`, `Which is bigger: ${a[j]} or ${a[j + 1]}? The bigger one belongs on the right. We swap only if the bigger one is on the left.`), 'no');
      return;
    }
    if (need) { say(o.msg, L(`${a[j]} أكبر من ${a[j + 1]}: بدّلناهما.`, `${a[j]} is bigger than ${a[j + 1]}: swapped.`), 'ok'); [a[j], a[j + 1]] = [a[j + 1], a[j]]; swaps++; Snd.play('good'); }
    else { say(o.msg, L(`${a[j]} أصغر من ${a[j + 1]}: مكانهما صحيح.`, `${a[j]} is smaller than ${a[j + 1]}: they are in the right place.`), 'ok'); Snd.play('pick'); }
    j++;
    if (j === a.length - 1) {
      o.log(pass, a.slice(), swaps);
      if (!swaps || pass === o.maxPass) { over = true; draw(need); ctl.hidden = true; o.end(pass, a.slice()); return; }
      pass++; j = 0; swaps = 0; draw(false); return;
    }
    draw(need);
  };
  const ctl = h('div', { class: 'l11-ask' }, kicker, q, h('div', { class: 'row' },
    h('button', { class: 'btn l11-yes', type: 'button', onclick: e => pick(true, e.currentTarget) }, L('⇄ بدّل', '⇄ Swap')),
    h('button', { class: 'btn ghost l11-no', type: 'button', onclick: e => pick(false, e.currentTarget) }, L('✓ لا تبدّل', '✓ Do not swap'))));
  draw(false);
  return { el: h('div', { class: 'l11-board' }, row, ctl), show(r) { a = r.slice(); draw(false); } };
}

/* ===== 6 · linear search: one by one ===== */
SCENES.push({ id: 'linear', star: true, name: ['البحث الخطّي', 'Linear search'], mins: 6,
  notes: [
    ['دعه يقرأ الاسم بصوت مسموع: «linear search». linear من line: خط مستقيم، من الأول إلى الأخير.', 'Have him read the name aloud: “linear search”. Linear comes from line: a straight line, from the first to the last.'],
    ['اللعبة لا تسمح بالقفز: هذا هو البحث الخطّي بالضبط، واحداً واحداً من اليسار.', 'The game does not allow jumping: that is exactly what linear search is, one by one from the left.'],
    ['الجولة الثانية هي أسوأ حالة (worst case): الرقم في آخر بطاقة. اسأله: «وهل يوجد أسوأ من هذا؟» (أن لا يكون الرقم موجوداً: النظرات نفسها).', 'Round two is the worst case: the number is on the last card. Ask him: “Can it get worse?” (the number not being there at all: the same number of looks).'],
  ],
  render(root, ctx) {
    head(root, this, L('واحداً واحداً، من اليسار', 'One by one, from the left'),
      [l11Term('البحث الخطّي', 'linear search'), L(': نفحص البطاقات بالترتيب حتى نجد الرقم. يعمل مع أيّ قائمة، مرتّبة أو غير مرتّبة.', ': we check the cards in order until we find the number. It works on any list, sorted or not.')]);
    const VALS = [12, 45, 7, 23, 31, 18, 9];
    const mission = h('p', { class: 'mission' }), board = h('div', { class: 'l11-board' }), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz' });
    const play = (target, end) => {
      let k = 0;
      const count = l11Counter('النظرات:', 'Looks:');
      mission.replaceChildren(L('ابحث عن ', 'Look for '), h('b', {}, target), L(' بالبحث الخطّي: ابدأ من البطاقة 1.', ' with linear search: start from card 1.'));
      const C = l11Cards(VALS, 'c7', (i, b) => {
        if (k < 0 || b.classList.contains('open')) return;
        if (i !== k) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(`لا تقفز! البحث الخطّي يمشي بالترتيب. دور البطاقة ${k + 1}.`, `No jumping! Linear search goes in order. It is card ${k + 1}’s turn.`), 'no'); return; }
        k++; count.set(k); C.open(i); Snd.play('pick');
        if (VALS[i] !== target) { say(msg, L(`${VALS[i]}: ليس هو. التالية.`, `${VALS[i]}: not it. Next one.`), ''); return; }
        const looks = k; k = -1; C.hit(i); Snd.play('good'); FX.burst(...center(b), 14); end(looks);
      });
      board.replaceChildren(count.el, C.el);
    };
    const q2 = () => fin.replaceChildren(h('p', { class: 'q-text' }, L('ولو كانت البطاقات 1000؟ كم نظرة يحتاج البحث الخطّي في أسوأ حالة؟', 'And with 1000 cards? How many looks does linear search need in the worst case?')),
      options([['10', false], ['500', false], ['1000', true]].map(x => [h('span', { class: 'ltr' }, x[0]), x[1]]), (ok, el) => {
        if (!ok) { say(msg, L('في أسوأ حالة الرقم في آخر بطاقة. كم بطاقة نفتح حتى نفتحها هي أيضاً؟', 'In the worst case the number is on the last card. How many cards do we open, counting that last one too?'), 'no'); return; }
        say(msg, L('نعم: 1000 نظرة. البحث الخطّي بسيط ويعمل دائماً، لكنه بطيء مع القوائم الطويلة.', 'Yes: 1000 looks. Linear search is simple and always works, but it is slow on long lists.'), 'gold');
        ctx.done(el);
      }));
    const q1 = () => {
      l11AskNum(fin, msg, { q: [L('الرقم كان في آخر بطاقة: هذه ', 'The number was on the last card: this is the '), l11Term('أسوأ حالة', 'worst case', true), L('. مع 7 بطاقات، كم نظرة في أسوأ حالة؟ اكتب الرقم.', '. With 7 cards, how many looks in the worst case? Type the number.')],
        want: 7, hint: ['انظر إلى عدّاد النظرات: كم بطاقة فتحت حتى وصلت إلى الأخيرة؟', 'Look at the looks counter: how many cards did you open to reach the last one?'],
        ok: () => { say(msg, L('صحيح: 7 بطاقات، 7 نظرات. في أسوأ حالة نفتح كل البطاقات.', 'Correct: 7 cards, 7 looks. In the worst case we open every card.'), 'ok'); l11Later(ctx, q2, 1300); } });
      l11Show(fin);
    };
    const round2 = () => play(9, looks => { say(msg, L(`وجدته بعد ${looks} نظرات: فتحت كل البطاقات!`, `Found after ${looks} looks: you opened every card!`), 'ok'); q1(); });
    root.append(mission, board, msg, fin);
    play(23, looks => {
      say(msg, L(`وجدته بعد ${looks} نظرات.`, `Found after ${looks} looks.`), 'ok');
      fin.replaceChildren(h('div', { class: 'row' }, h('button', { class: 'btn l11-go', type: 'button', onclick: () => { fin.replaceChildren(); msg.textContent = ''; round2(); } }, L('جولة ثانية: ابحث عن 9 ←', 'Round two: look for 9 →'))));
      l11Show(fin);
    });
  } });

/* ===== 7 · binary search: half, then half ===== */
SCENES.push({ id: 'binary', star: true, name: ['البحث الثنائي', 'Binary search'], mins: 7,
  notes: [
    ['دعه يقرأ الاسم بصوت مسموع: «binary search». binary يعرفها من درس المصابيح: اثنان. هنا نقسم إلى نصفين.', 'Have him read the name aloud: “binary search”. He knows binary from the bulbs lesson: two. Here we split into two halves.'],
    ['اللعبة لا تفتح إلا بطاقة الوسط. إن ضغط غيرها فاسأله: «كم بطاقة بقيت؟ وأيّها في الوسط؟».', 'The game only opens the middle card. If he taps another, ask: “How many cards are left? Which one is in the middle?”'],
    ['بعد كل نظرة اسأله: «كم بطاقة رمينا بنظرة واحدة؟». هذا سرّ السرعة.', 'After each look ask him: “How many cards did we throw away with one look?” That is the secret of the speed.'],
    ['قارن بالمحطة السابقة: 7 بطاقات، أسوأ حالة 7 نظرات هناك و 3 هنا.', 'Compare with the last station: 7 cards, a worst case of 7 looks there and 3 here.'],
  ],
  render(root, ctx) {
    head(root, this, L('افتح الوسط، وارمِ النصف', 'Open the middle, throw half away'),
      [l11Term('البحث الثنائي', 'binary search'), L(': البطاقات هنا ', ': the cards here are '), l11Term('مرتّبة', 'sorted', true), L(' من الأصغر إلى الأكبر. نفتح بطاقة الوسط، ثم نرمي النصف الذي لا يمكن أن يكون فيه الرقم.', ' from the smallest to the largest. We open the middle card, then throw away the half that cannot hold the number.')]);
    const VALS = [5, 11, 18, 24, 32, 40, 47];
    const mission = h('p', { class: 'mission' }), board = h('div', { class: 'l11-wrap' }), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz' });
    const play = (target, end) => {
      mission.replaceChildren(L('ابحث عن ', 'Look for '), h('b', {}, target), L(' بالبحث الثنائي: افتح بطاقة الوسط.', ' with binary search: open the middle card.'));
      board.replaceChildren(l11Binary(ctx, { vals: VALS, target, msg, end }));
    };
    const q1 = () => {
      l11AskNum(fin, msg, { q: L('الرقم 5 كان أبعد ما يكون عن الوسط: هذه أسوأ حالة (worst case). مع 7 بطاقات مرتّبة، كم نظرة يحتاج البحث الثنائي في أسوأ حالة؟ اكتب الرقم.', 'The number 5 was as far from the middle as it gets: this is the worst case. With 7 sorted cards, how many looks does binary search need in the worst case? Type the number.'),
        want: 3, hint: ['انظر إلى عدّاد النظرات: وسط السبع، ثم وسط الثلاث، ثم البطاقة الأخيرة.', 'Look at the looks counter: the middle of seven, then the middle of three, then the last card.'],
        ok: el => { say(msg, L('صحيح: 3 نظرات فقط، والبحث الخطّي قد يحتاج 7. كل نظرة ترمي نصف الباقي.', 'Correct: only 3 looks, where linear search may need 7. Every look throws away half of what is left.'), 'gold'); ctx.done(el); } });
      l11Show(fin);
    };
    root.append(mission, board, msg, fin);
    play(40, looks => {
      say(msg, L(`وجدته! عدد النظرات: ${looks} فقط.`, `Found! Looks: only ${looks}.`), 'ok');
      fin.replaceChildren(h('div', { class: 'row' }, h('button', { class: 'btn l11-go', type: 'button', onclick: () => {
        fin.replaceChildren(); msg.textContent = '';
        play(5, n => { say(msg, L(`وجدته بعد ${n} نظرات.`, `Found after ${n} looks.`), 'ok'); q1(); });
      } }, L('جولة ثانية: ابحث عن 5 ←', 'Round two: look for 5 →'))));
      l11Show(fin);
    });
  } });

/* ===== 8 · why binary search needs a sorted list ===== */
SCENES.push({ id: 'sorted', star: true, name: ['الشرط: قائمة مرتّبة', 'The condition: a sorted list'], mins: 5,
  notes: [
    ['هذا سؤال الواجب المكتوب: «لماذا يحتاج البحث الثنائي إلى قائمة مرتّبة؟». دعه يقول الجواب بكلامه بعد المحطة.', 'This is the written homework question: “Why does binary search need a sorted list?” Have him say the answer in his own words after the station.'],
    ['الفخ مقصود: القاعدة تقول «40 أكبر من 18، اذهب يميناً»، لكن 40 في اليسار. القاعدة تصدق فقط في المرتّب.', 'The trap is deliberate: the rule says “40 is bigger than 18, go right”, but 40 is on the left. The rule only holds when the list is sorted.'],
    ['الخلاصة: في قائمة غير مرتّبة، بطاقة واحدة لا تخبرنا شيئاً عن جاراتها.', 'The takeaway: in an unsorted list, one card tells us nothing about its neighbours.'],
  ],
  render(root, ctx) {
    head(root, this, L('ماذا لو كانت البطاقات غير مرتّبة؟', 'What if the cards are not sorted?'), L('نجرّب البحث الثنائي على بطاقات مخلوطة، ونرى ما يحدث.', 'We try binary search on mixed-up cards and see what happens.'));
    const VALS = [40, 5, 47, 18, 11, 32, 24];
    const mission = h('p', { class: 'mission' }), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz' });
    let stage = 0;
    const cond = () => {
      fin.replaceChildren(h('p', { class: 'q-text' }, L('إذن، ما الشرط حتى يعمل البحث الثنائي (binary search)؟', 'So, what is the condition for binary search to work?')),
        options(shuffle([[L('أن تكون القائمة مرتّبة (sorted)', 'The list must be sorted'), true], [L('أن تكون القائمة قصيرة', 'The list must be short'), false], [L('أن تكون كل الأرقام زوجية', 'All the numbers must be even'), false]]), (ok, el) => {
          if (!ok) { say(msg, L('الطول ونوع الأرقام لا يهمّان. ما الذي كان ينقص هذه البطاقات حتى نثق بقاعدة «الأكبر في اليمين»؟', 'Length and the kind of numbers do not matter. What were these cards missing for us to trust the rule “bigger is on the right”?'), 'no'); return; }
          say(msg, L('نعم: قائمة مرتّبة (sorted). وإن لم تكن مرتّبة؟ نرتّبها أولاً، أو نبحث بالبحث الخطّي.', 'Yes: a sorted list. And if it is not sorted? We sort it first, or we use linear search.'), 'gold');
          ctx.done(el);
        }));
      l11Show(fin);
    };
    const C = l11Cards(VALS, 'c7', (i, b) => {
      if (stage) return;
      if (i !== 3) { replay(b, 'shake'); Snd.play('bad'); say(msg, L('البحث الثنائي يبدأ من الوسط: سبع بطاقات، فالوسط هو البطاقة 4.', 'Binary search starts in the middle: seven cards, so the middle is card 4.'), 'no'); return; }
      stage = 1; C.open(3); Snd.play('pick');
      mission.textContent = L('فتحت 18، ونحن نبحث عن 40. و 40 أكبر من 18.', 'You opened 18, and we are looking for 40. And 40 is bigger than 18.');
      fin.replaceChildren(h('p', { class: 'q-text' }, L('في أيّ جهة هو الرقم 40؟', 'Which side is 40 on?')),
        options([[L('في اليمين بالتأكيد', 'On the right, for sure'), false], [L('في اليسار بالتأكيد', 'On the left, for sure'), false], [L('لا نعرف: البطاقات غير مرتّبة', 'We cannot know: the cards are not sorted'), true]], ok => {
          if (!ok) { say(msg, L('هذا صحيح لو كانت البطاقات مرتّبة. لكنها مخلوطة: هل يخبرنا الرقم 18 شيئاً عن البطاقات الأخرى؟', 'That would be true if the cards were sorted. But they are mixed up: does the number 18 tell us anything about the other cards?'), 'no'); return; }
          VALS.forEach((v, k) => { if (k !== 3) C.open(k); });
          C.hit(0);
          mission.textContent = L('انظر: 40 في أول اليسار! القاعدة «الأكبر في اليمين» كانت سترسلنا إلى الجهة الخطأ.', 'Look: 40 is first on the left! The rule “bigger is on the right” would have sent us the wrong way.');
          say(msg, L('صحيح. في بطاقات غير مرتّبة لا نستطيع أن نرمي أيّ نصف، فقد يكون الرقم في أيّ مكان.', 'Correct. With unsorted cards we cannot throw away either half: the number could be anywhere.'), 'ok');
          l11Later(ctx, cond, 2200);
        }));
      l11Show(fin);
    });
    mission.replaceChildren(L('هذه البطاقات ', 'These cards are '), h('span', { class: 'gold' }, L('غير مرتّبة', 'not sorted')), L('. نبحث عن ', '. We are looking for '), h('b', {}, 40), L('. افتح بطاقة الوسط كما يفعل البحث الثنائي.', '. Open the middle card, as binary search does.'));
    root.append(mission, h('div', { class: 'l11-board' }, C.el), msg, fin);
  } });

/* ===== 9 · counting looks: 1000 items ===== */
SCENES.push({ id: 'count', star: true, name: ['عُدّ النظرات', 'Count the looks'], mins: 5,
  notes: [
    ['قبل أن يضغط اسأله: «1000 بطاقة مرتّبة. كم نظرة يحتاج البحث الثنائي برأيك؟» واكتب توقّعه.', 'Before he taps, ask: “1000 sorted cards. How many looks do you think binary search needs?” and write his guess down.'],
    ['كل ضغطة = نظرة واحدة في أسوأ حالة. دعه يعدّ بصوت مسموع بالإنجليزية: one, two, three…', 'Each tap = one look in the worst case. Have him count aloud in English: one, two, three…'],
    ['الحقيقة التي تبقى: في 1000 عنصر، البحث الخطّي قد يحتاج 1000 نظرة، والثنائي يحتاج 10.', 'The fact that must stay: in 1000 items, linear search may need 1000 looks, binary search needs 10.'],
  ],
  render(root, ctx) {
    head(root, this, L('1000 بطاقة مرتّبة: كم نظرة؟', '1000 sorted cards: how many looks?'),
      L('البحث الخطّي قد يفتح الألف كلها. والبحث الثنائي؟ كل نظرة تفتح بطاقة الوسط وترمي النصف. اضغط وعُدّ.', 'Linear search may open all thousand. And binary search? Every look opens the middle card and throws half away. Tap and count.'));
    const msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz' });
    const q2 = () => {
      fin.replaceChildren(h('p', { class: 'q-text' }, L('في قائمة مرتّبة من 1000 عنصر، كم نظرة يحتاج كل بحث في أسوأ حالة (worst case)؟', 'In a sorted list of 1000 items, how many looks does each search need in the worst case?')),
        options(shuffle([
          [L('البحث الخطّي (linear search) يحتاج 1000 والبحث الثنائي يحتاج 10', 'Linear search needs 1000 and binary search needs 10'), true],
          [L('كلاهما يحتاج 1000 نظرة', 'Both need 1000 looks'), false],
          [L('البحث الخطّي يحتاج 10 والبحث الثنائي يحتاج 1000', 'Linear search needs 10 and binary search needs 1000'), false],
        ]), (ok, el) => {
          if (!ok) { say(msg, L('البحث الخطّي يفتح واحدة واحدة، ففي أسوأ حالة يفتح الكل. والبحث الثنائي عددتَ نظراته الآن.', 'Linear search opens them one by one, so in the worst case it opens them all. And you have just counted the looks of binary search.'), 'no'); return; }
          say(msg, L('1000 مقابل 10. لهذا يحبّ المبرمجون القوائم المرتّبة.', '1000 against 10. That is why programmers love sorted lists.'), 'gold');
          ctx.done(el);
        }));
      l11Show(fin);
    };
    root.append(
      h('div', { class: 'l11-vs' }, h('span', {}, '🐢 ' + L('البحث الخطّي: حتى ', 'Linear search: up to '), h('b', { class: 'ltr' }, '1,000'), L(' نظرة', ' looks')), h('span', {}, '🐇 ' + L('البحث الثنائي: ؟', 'Binary search: ?'))),
      l11Halve(ctx, { n: 1000, unit: ['بطاقة باقية', 'cards left'], msg, end: () => {
        say(msg, L('وجدناه! حتى في أسوأ حالة.', 'Found it! Even in the worst case.'), 'ok');
        l11AskNum(fin, msg, { q: L('كم نظرة احتاج البحث الثنائي في 1000 بطاقة؟ اكتب الرقم.', 'How many looks did binary search need for 1000 cards? Type the number.'), want: 10,
          hint: ['انظر إلى عدّاد النظرات، أو عُدّ الأرقام في الشريط.', 'Look at the looks counter, or count the numbers in the strip.'],
          ok: () => { say(msg, L('نعم: 10 نظرات فقط لألف بطاقة!', 'Yes: only 10 looks for a thousand cards!'), 'ok'); l11Later(ctx, q2, 1200); } });
        l11Show(fin);
      } }), msg, fin);
  } });

/* ===== 10 · bubble sort: swap, pass, and when to stop (four cards) ===== */
SCENES.push({ id: 'swap', star: true, name: ['بدّل الجارين', 'Swap the neighbours'], mins: 7,
  notes: [
    ['ثلاث كلمات جديدة هنا: swap (تبديل قيمتين)، pass (جولة كاملة على القائمة)، bubble sort (الترتيب بالفقاعات).', 'Three new words here: swap (exchanging two values), pass (one full trip along the list), bubble sort.'],
    ['الجولة الأولى يلعبها هو. بعدها الحاسوب يكمل الجولات، وهو يقرأ الصف بعد كل جولة بصوت مسموع.', 'He plays the first pass. Then the computer finishes the passes while he reads the row aloud after each one.'],
    ['اسأله بعد الجولة الثالثة: «القائمة مرتّبة الآن. كيف يعرف الحاسوب ذلك؟» الجواب: يمرّ جولة كاملة ولا يبدّل شيئاً.', 'After pass three ask him: “The list is sorted now. How does the computer know?” The answer: it makes a full pass and swaps nothing.'],
    ['سبب الاسم: الرقم الأكبر يصعد إلى آخر القائمة مثل فقاعة في الماء.', 'Why the name: the biggest number rises to the end of the list like a bubble in water.'],
  ],
  render(root, ctx) {
    head(root, this, L('رتّب البطاقات من الأصغر إلى الأكبر', 'Put the cards in order, smallest to largest'),
      [l11Term('الترتيب بالفقاعات', 'bubble sort'), L(': قارن كل جارين من اليسار. إن كان الأكبر على اليسار فبدّلهما: هذا ', ': compare each pair of neighbours from the left. If the bigger one is on the left, exchange them: that is a '), l11Term('تبديل', 'swap', true), '.']);
    const msg = h('p', { class: 'say' }), log = h('div', { class: 'l11-log' }), fin = h('div', { class: 'film-quiz' });
    let row = null, pass = 1;
    const stopQ = () => {
      fin.replaceChildren(h('p', { class: 'q-text' }, L('الجولة 4 مرّت بلا أي تبديل، فتوقّف الحاسوب. متى يتوقف الترتيب بالفقاعات (bubble sort)؟', 'Pass 4 went by without a single swap, so the computer stopped. When does bubble sort stop?')),
        options(shuffle([
          [L('حين تمرّ جولة (pass) كاملة بلا أي تبديل', 'When a full pass goes by with no swap at all'), true],
          [L('بعد أول تبديل (swap)', 'After the first swap'), false],
          [L('حين نصل إلى وسط القائمة', 'When we reach the middle of the list'), false],
          [L('بعد جولتين دائماً', 'Always after two passes'), false],
        ]), (ok, el) => {
          if (!ok) { say(msg, L('انظر إلى السجل: الحاسوب توقّف بعد الجولة 4 فقط. بماذا تختلف هذه الجولة عن الجولات قبلها؟', 'Look at the log: the computer stopped only after pass 4. How is that pass different from the ones before it?'), 'no'); return; }
          say(msg, L('صحيح: جولة كاملة بلا تبديل معناها أن كل جارين في مكانهما، فالقائمة مرتّبة.', 'Correct: a full pass with no swap means every pair of neighbours is in place, so the list is sorted.'), 'gold');
          ctx.done(el);
        }));
      l11Show(fin);
    };
    const auto = () => {
      const btn = h('button', { class: 'btn l11-go', type: 'button', onclick: () => {
        const r = l11Pass(row); row = r.a; pass++;
        B.show(row); log.append(l11LogLine(pass, row, r.swaps)); Snd.play(r.swaps ? 'step' : 'good');
        if (r.swaps) { say(msg, L(`الجولة ${pass}: الحاسوب قارن كل الجيران. عدد التبديلات: ${r.swaps}.`, `Pass ${pass}: the computer compared all the neighbours. Swaps: ${r.swaps}.`), ''); l11Show(msg); return; }
        btn.disabled = true; stopQ();
      } }, L('▶ الجولة التالية (الحاسوب يلعب)', '▶ Next pass (the computer plays)'));
      fin.replaceChildren(h('div', { class: 'row' }, btn));
      l11Show(fin);
    };
    const B = l11Bubble(ctx, { vals: [6, 3, 9, 2], cls: 'c4', msg, maxPass: 1,
      log: (p, a, s) => log.append(l11LogLine(p, a, s)),
      end: (p, a) => {
        row = a;
        fin.replaceChildren(h('p', { class: 'q-text' }, [L('مررت على القائمة كلها مرة واحدة: هذه ', 'You went along the whole list once: that is a '), l11Term('جولة', 'pass', true), L('. أيّ رقم وصل إلى آخر القائمة (على اليمين)؟', '. Which number reached the end of the list (on the right)?')]),
          options([2, 6, 9].map(x => [h('span', { class: 'ltr' }, x), x === 9]), ok => {
            if (!ok) { say(msg, L('انظر إلى آخر بطاقة على اليمين في الصف.', 'Look at the last card on the right of the row.'), 'no'); return; }
            say(msg, L('نعم: 9، أكبر رقم. صعد إلى آخر القائمة مثل فقاعة (bubble) في الماء. لكن القائمة لم تُرتَّب كلها بعد.', 'Yes: 9, the biggest number. It rose to the end of the list like a bubble in water. But the list is not fully sorted yet.'), 'ok');
            l11Later(ctx, auto, 1500);
          }));
        l11Show(fin);
      } });
    root.append(B.el, msg, log, fin);
  } });

/* ===== 11 · bubble sort six cards, the row after every pass ===== */
SCENES.push({ id: 'bubble', star: true, name: ['ستّ بطاقات', 'Six cards'], mins: 9,
  notes: [
    ['هنا يرتّب وحده. بعد كل جولة يكتب الصف في دفتره كما يظهر في السجل: هكذا يُطلب في الاختبار.', 'Here he sorts on his own. After every pass he writes the row in his notebook as the log shows it: that is how the exam asks for it.'],
    ['لا تقل له متى يبدّل. إن أخطأ فالتلميح يسأله: أيّهما أكبر؟', 'Do not tell him when to swap. If he slips, the hint asks him: which is bigger?'],
    ['الجولة الأخيرة تبدو بلا فائدة، لكنها الدليل: جولة كاملة بلا تبديل = القائمة مرتّبة.', 'The last pass looks useless, but it is the proof: a full pass with no swap = the list is sorted.'],
    ['إن كان معكم ورق لعب: أعد التمرين بستّ ورقات على الطاولة.', 'If you have playing cards: repeat the exercise with six cards on the table.'],
  ],
  render(root, ctx) {
    head(root, this, L('رتّب ستّ بطاقات بالفقاعات', 'Bubble sort six cards'), L('أنت تقرّر عند كل جارين: نبدّل أم لا؟ واكتب الصف في دفترك بعد كل جولة.', 'You decide at every pair of neighbours: swap or not? And write the row in your notebook after every pass.'));
    const msg = h('p', { class: 'say' }), log = h('div', { class: 'l11-log' }), fin = h('div', { class: 'film-quiz' });
    const q2 = () => l11AskNum(fin, msg, { q: L('كم جولة (pass) لعبت حتى توقّفنا؟ عُدّ معها الجولة الأخيرة التي بلا تبديل. اكتب الرقم.', 'How many passes did you play before we stopped? Count the last pass with no swap too. Type the number.'), want: 4,
      hint: ['عُدّ سطور السجل: سطر لكل جولة.', 'Count the lines of the log: one line for each pass.'],
      ok: el => { say(msg, L('صحيح: 4 جولات. ثلاث رتّبت البطاقات، والرابعة أثبتت أنها مرتّبة.', 'Correct: 4 passes. Three put the cards in order, and the fourth proved they are sorted.'), 'gold'); Snd.play('win'); ctx.done(el); } });
    const B = l11Bubble(ctx, { vals: [4, 2, 7, 1, 9, 5], cls: 'c6', msg,
      log: (p, a, s) => { log.append(l11LogLine(p, a, s)); if (s) say(msg, L(`انتهت الجولة ${p}. اكتب الصف في دفترك، ثم ابدأ الجولة ${p + 1} من اليسار.`, `Pass ${p} is over. Write the row in your notebook, then start pass ${p + 1} from the left.`), 'gold'); },
      end: () => {
        say(msg, L('جولة كاملة بلا أي تبديل: البطاقات مرتّبة!', 'A full pass with no swap at all: the cards are sorted!'), 'ok');
        l11AskNum(fin, msg, { q: L('انظر إلى السجل: كم تبديلاً (swap) حدث في الجولة الأولى؟ اكتب الرقم.', 'Look at the log: how many swaps happened in the first pass? Type the number.'), want: 3,
          hint: ['اقرأ السطر الأول في السجل: «بعد الجولة 1».', 'Read the first line of the log: “After pass 1”.'],
          ok: () => { say(msg, L('نعم: 3 تبديلات في الجولة الأولى.', 'Yes: 3 swaps in the first pass.'), 'ok'); l11Later(ctx, q2, 1100); } });
        l11Show(fin);
      } });
    root.append(B.el, msg, log, fin);
  } });
