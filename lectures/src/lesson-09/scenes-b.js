/* ===== 6 · abstraction makes a model: a map from home to the nearest shop ===== */
SCENES.push({ id: 'model', star: true, name: ['خريطة لغريب', 'A map for a stranger'], mins: 7,
  notes: [
    ['السؤال عند كل بطاقة: هل يحتاجه الغريب ليصل؟ إن لم يحتجه فهو خارج الخريطة، ولو كان حقيقياً.', 'The question on every card: does the stranger need it to arrive? If not, it stays off the map, even though it is real.'],
    ['التجريد (abstraction) اختيار: ماذا نُبقي؟ والنتيجة اسمها نموذج (model): صورة مبسّطة للواقع.', 'Abstraction is a choice: what do we keep? The result is called a model: a simplified picture of reality.'],
    ['بعد المحطة، على ورقة: يرسم خريطة حقيقية من بيته إلى أقرب بقالة، ثم يكتب خمسة أشياء حقيقية أهملها ولماذا.', 'After the station, on paper: he draws a real map from his home to the nearest shop, then lists five real things he left out and why.'],
  ],
  render(root, ctx) {
    head(root, this, L('ارسم خريطة لشخص غريب', 'Draw a map for a stranger'), L('غريب يريد أن يمشي من بيتك إلى أقرب بقالة. اقرأ كل شيء في شارعك، وقرّر: ترسمه على الخريطة أو تهمله؟', 'A stranger wants to walk from your home to the nearest shop. Read each thing in your street and decide: do you draw it on the map, or leave it out?'));
    /* [icon, ar, en, keep, why ar, why en] */
    const IT = shuffle([
      ['🏠', 'بيتك: نقطة البداية', 'Your home: the starting point', 'home', 'الغريب يحتاج أن يعرف من أين يبدأ.', 'The stranger needs to know where to start.'],
      ['🛣️', 'الشارع، وأين تنعطف', 'The street, and where you turn', 'road', 'هذا هو الطريق نفسه.', 'This is the way itself.'],
      ['🕌', 'المسجد عند الزاوية', 'The mosque at the corner', 'mosque', 'علامة ثابتة يعرف عندها أين ينعطف.', 'A fixed landmark that tells him where to turn.'],
      ['🏪', 'البقالة: نقطة الوصول', 'The shop: the arrival point', 'shop', 'من دونها لا يعرف أين ينتهي الطريق.', 'Without it he does not know where the way ends.'],
      ['🚗', 'السيارات الواقفة في الشارع', 'The cars parked in the street', '', 'تتغيّر كل ساعة، فلا تفيد الغريب.', 'They change every hour, so they are no use to the stranger.'],
      ['🎨', 'لون أبواب البيوت', 'The colour of the house doors', '', 'اللون لا يغيّر الطريق.', 'The colour does not change the way.'],
      ['🌳', 'عدد الأشجار على الرصيف', 'The number of trees on the pavement', '', 'لن يعدّ الغريب الأشجار ليصل.', 'The stranger will not count trees to arrive.'],
      ['🐈', 'القطة النائمة عند الباب', 'The cat asleep by the door', '', 'قد لا تكون هناك غداً.', 'It may not be there tomorrow.'],
      ['🪟', 'عدد نوافذ كل بيت', 'The number of windows on each house', '', 'تفصيل حقيقي، لكنه لا يساعد على الوصول.', 'A real detail, but it does not help him arrive.'],
    ]);
    let k = 0;
    const map = h('div', { class: 'l9-mapbox', html: '<svg viewBox="0 0 300 150" aria-hidden="true"><rect width="300" height="150" rx="12" fill="#f4f0e4"/>'
      + '<g data-m="road"><path d="M236 116H92V46" fill="none" stroke="#8a8f9c" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M236 116H92V46" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="7 7"/><path d="M112 96l-14 0 0 -14" fill="none" stroke="#e5484d" stroke-width="3" stroke-linecap="round"/></g>'
      + '<text data-m="home" x="258" y="126" font-size="30" text-anchor="middle">🏠</text><text data-m="mosque" x="58" y="132" font-size="30" text-anchor="middle">🕌</text><text data-m="shop" x="92" y="36" font-size="30" text-anchor="middle">🏪</text></svg>' });
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'sort-card l9-card' }), left = h('div', { class: 'l9-left', hidden: true }), fin = h('div', { class: 'film-quiz', hidden: true });
    const show = () => {
      if (k < IT.length) { card.replaceChildren(h('i', {}, IT[k][0]), h('span', {}, L(IT[k][1], IT[k][2]), h('small', {}, ` ${k + 1} / ${IT.length}`))); replay(card, 'in'); return; }
      card.replaceChildren(h('i', {}, '✅'), h('span', {}, L('الخريطة جاهزة.', 'The map is ready.'))); btns.hidden = true; Snd.play('win'); map.classList.add('done');
      left.hidden = false;
      left.replaceChildren(h('span', { class: 'hint' }, L('خمسة أشياء حقيقية أهملتها:', 'Five real things you left out:')), ...IT.filter(x => !x[3]).map(x => h('span', { class: 'chip' }, x[0] + ' ' + L(x[1], x[2]))));
      fin.hidden = false;
      fin.replaceChildren(h('p', { class: 'q-text' }, L('في التجريد نختار ما نُبقيه ونهمل الباقي. ماذا نسمّي النتيجة؟', 'In abstraction we choose what to keep and leave out the rest. What do we call the result?')),
        options(shuffle([[l9Term('نموذج', 'model'), true], [l9Term('مشكلة فرعية', 'sub-problem'), false], [l9Term('مدخلات', 'input'), false]]), (ok, el) => {
          if (!ok) { say(msg, L('ليس هذا. خريطتك صورة مبسّطة للواقع. ما اسم الصورة المبسّطة؟', 'Not that one. Your map is a simplified picture of reality. What is a simplified picture called?'), 'no'); return; }
          say(msg, L('نعم: نموذج (model)، أي صورة مبسّطة للواقع. خريطتك نموذج مبسّط للواقع، وخريطة المترو نموذج أيضاً.', 'Yes: a model, a simplified picture of reality. Your map is a simplified model of reality, and the metro map is a model too.'), 'gold');
          ctx.done(el);
        }));
      l9Show(fin);
    };
    const act = keep => e => {
      if (k >= IT.length) return;
      const it = IT[k], b = e.currentTarget;
      if (!!it[3] !== keep) {
        replay(b, 'shake'); Snd.play('bad');
        say(msg, (it[3] ? L('الغريب يضيع من دونه. ', 'The stranger gets lost without it. ') : L('اسأل: هل يحتاجه الغريب ليصل؟ ', 'Ask: does the stranger need it to arrive? ')) + L(it[4], it[5]), 'no');
        return;
      }
      Snd.play('good');
      if (it[3]) { const m = map.querySelector(`[data-m="${it[3]}"]`); m.classList.add('on'); FX.burst(...center(map), 10); }
      say(msg, (keep ? L('على الخريطة. ', 'On the map. ') : L('أهملته. ', 'Left out. ')) + L(it[4], it[5]), 'ok');
      k++; show();
    };
    const btns = h('div', { class: 'l9-two' },
      h('button', { class: 'l9-act l9-keep', type: 'button', onclick: act(true) }, h('i', {}, '✏️'), h('b', {}, L('ارسمه على الخريطة', 'Draw it on the map'))),
      h('button', { class: 'l9-act l9-drop', type: 'button', onclick: act(false) }, h('i', {}, '🗑️'), h('b', {}, L('أهمله', 'Leave it out'))));
    root.append(map, card, btns, msg, left, fin);
    show();
  } });

/* ===== 7 · three more input-process-output tables: a grade average, a traffic light, a morning alarm ===== */
SCENES.push({ id: 'ipo4', star: true, name: ['ثلاثة جداول', 'Three tables'], mins: 8,
  notes: [
    ['الصرّاف الآلي كان الجدول الأول. هذه ثلاث مسائل أخرى، والأعمدة هي نفسها.', 'The cash machine was the first table. Here are three more problems, and the columns are the same.'],
    ['لا تساعده في البطاقات. إن تردّد اسأله فقط: هل هذا يدخل، أو يحدث في الداخل، أو يخرج؟', 'Do not help with the cards. If he hesitates, only ask: does this go in, happen inside, or come out?'],
    ['انتبه لمتوسط الدرجات: «جمع الدرجات ثم قسمتها على عددها» عمل، فهو معالجة (process)، وليس نتيجة.', 'Watch the grade average: “adding the marks, then dividing by how many there are” is work, so it is process, not a result.'],
    ['بعد المحطة: يرسم جدول المنبّه على ورقة من الذاكرة.', 'After the station: he redraws the alarm table on paper from memory.'],
  ],
  render(root, ctx) {
    head(root, this, L('الأعمدة نفسها، ومسائل جديدة', 'The same columns, new problems'), L('ثلاث مسائل من يومك. لكل مسألة: ماذا يدخل، ماذا يحدث، ماذا يخرج؟', 'Three problems from your day. For each one: what goes in, what happens, what comes out?'));
    const PROBS = [
      { title: ['متوسط الدرجات 📊', 'The grade average 📊'], items: [
        ['الدرجات: 80 و 90 و 70', 'The marks: 80, 90 and 70', 'in'], ['جمع الدرجات ثم قسمتها على عددها', 'Adding the marks, then dividing by how many there are', 'proc'], ['المتوسط: 80', 'The average: 80', 'out']],
        q: true },
      { title: ['إشارة المرور 🚦', 'The traffic light 🚦'], items: [
        ['المؤقّت: كم ثانية مرّت', 'The timer: how many seconds have passed', 'in'], ['تسأل: هل انتهى وقت اللون الحالي؟', 'It asks: is the time for this colour over?', 'proc'], ['يضيء اللون التالي', 'The next colour lights up', 'out']] },
      { title: ['منبّه الصباح ⏰', 'The morning alarm ⏰'], items: [
        ['وقت المنبّه الذي ضبطته: 5:00', 'The alarm time you set: 5:00', 'in'], ['الساعة الآن', 'The time right now', 'in'], ['يقارن الساعة الآن بوقت المنبّه', 'It compares the time now with the alarm time', 'proc'], ['الرنين 🔔', 'The ringing 🔔', 'out']] },
    ];
    let p = 0;
    const kick = h('div', { class: 'kicker' }), wrap = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    const next = el => {
      p++;
      if (p < PROBS.length) { l9Later(ctx, () => { msg.textContent = ''; fin.hidden = true; show(); }, 1500); return; }
      say(msg, L('أربع مسائل مختلفة، وجدول واحد. لأي مسألة جديدة: ابدأ بجدول المدخلات والمعالجة والمخرجات (input, process, output).', 'Four different problems, one table. For any new problem: start with the input, process, output table.'), 'gold');
      ctx.done(el);
    };
    const show = () => {
      const P = PROBS[p];
      kick.textContent = (p + 1) + ' / ' + PROBS.length;
      wrap.replaceChildren(l9Ipo(P, msg, table => {
        if (!P.q) { next(table); return; }
        fin.hidden = false;
        fin.replaceChildren(h('p', { class: 'q-text' }, L('في مسألة «متوسط الدرجات»: جمع الدرجات ثم قسمتها على عددها هو:', 'In the “grade average” problem: adding the marks, then dividing by how many there are, is:')),
          options(shuffle([[l9Term('مدخلات', 'input'), false], [l9Term('معالجة', 'process'), true], [l9Term('مخرجات', 'output'), false]]), (ok, el) => {
            if (!ok) { say(msg, L('الجمع والقسمة عمل نقوم به على الدرجات. ما اسم العمل الذي يحدث في الداخل؟', 'Adding and dividing is work done on the marks. What do we call the work that happens inside?'), 'no'); return; }
            say(msg, L('صحيح: معالجة (process). الدرجات مدخلات، والمتوسط مخرجات.', 'Correct: process. The marks are the input, and the average is the output.'), 'ok');
            next(el);
          }));
        l9Show(fin);
      }));
    };
    root.append(kick, wrap, msg, fin);
    show();
  } });

/* ===== 8 · evaluation: is it correct, and is it efficient? ===== */
function l9Route(path) {
  const X = c => 15 + c * 20, Y = r => 15 + r * 20;
  let dots = '', steps = '', n = 0;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) dots += `<circle cx="${X(c)}" cy="${Y(r)}" r="1.4" fill="rgba(255,255,255,.28)"/>`;
  for (let i = 1; i < path.length; i++) {
    let [c, r] = path[i - 1];
    const [c2, r2] = path[i];
    while (c !== c2 || r !== r2) { c += Math.sign(c2 - c); r += Math.sign(r2 - r); n++; steps += `<circle cx="${X(c)}" cy="${Y(r)}" r="2.8" fill="#ffc65c"/>`; }
  }
  const at = (c, r, ch) => `<text x="${X(c)}" y="${Y(r) + 5}" font-size="14" text-anchor="middle">${ch}</text>`;
  return { n, svg: `<svg viewBox="0 0 130 90" aria-hidden="true"><rect width="130" height="90" rx="8" fill="#0d1330"/>${dots}<polyline points="${path.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="none" stroke="#ffc65c" stroke-width="2.4" stroke-linejoin="round"/>${steps}${at(2, 0, '🛍️')}${at(4, 1, '🎓')}${at(0, 3, '🏠')}</svg>` };
}
SCENES.push({ id: 'judge', star: true, name: ['قيّم الحل', 'Judge the solution'], mins: 6,
  notes: [
    ['تقييم الحل (evaluate) سؤالان بالترتيب: هل هو صحيح؟ ثم: هل هو كفء، أي بأقل خطوات؟', 'Evaluating a solution is two questions, in order: is it correct? Then: is it efficient, with the fewest steps?'],
    ['الحل «أ» هو الأقصر، لكنه لا يصل. دعه يكتشف ذلك بإصبعه على الخط.', 'Solution A is the shortest, but it does not arrive. Let him find that out with his finger on the line.'],
    ['الجملة التي تبقى: الصحيح أولاً، ثم الأكفأ. حلّ سريع لا يصل لا ينفع.', 'The sentence that must stay: correct first, then efficient. A fast solution that does not arrive is no use.'],
  ],
  render(root, ctx) {
    head(root, this, L('ثلاثة حلول. أيّها الأفضل؟', 'Three solutions. Which is best?'),
      [L('المشكلة: اذهب من البيت 🏠 إلى الجامعة 🎓. تقييم الحل ', 'The problem: go from home 🏠 to the university 🎓. To evaluate a solution '), h('b', { class: 'ltr gold' }, L('evaluate', 'تقييم الحل')), L(': هل هو صحيح؟ وهل هو سريع؟', ': is it correct? And is it fast?')]);
    const SOL = [
      { nm: ['أ', 'A'], path: [[0, 3], [2, 3], [2, 0]], ok: false },
      { nm: ['ب', 'B'], path: [[0, 3], [0, 0], [5, 0], [5, 2], [4, 2], [4, 1]], ok: true },
      { nm: ['ج', 'C'], path: [[0, 3], [4, 3], [4, 1]], ok: true },
    ].map(s => Object.assign(s, l9Route(s.path)));
    const steps = s => L(s.n === 12 ? `${s.n} خطوة` : `${s.n} خطوات`, `${s.n} steps`), label = s => L('الحل ' + s.nm[0], 'Solution ' + s.nm[1]) + ': ' + steps(s);
    let k = 0;
    const pic = h('div', { class: 'l9-route' }), cap = h('p', { class: 'mission' }), board = h('div', { class: 'l9-board' }), stage = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' });
    const two = () => stage.replaceChildren(h('p', { class: 'q-text' }, L('عند تقييم الحل (evaluate) نسأل سؤالين. ما هما؟', 'When we evaluate a solution we ask two questions. What are they?')),
      options(shuffle([
        [L('هل هو صحيح؟ وهل هو كفء، أي بأقل خطوات؟', 'Is it correct? And is it efficient, with the fewest steps?'), true],
        [L('هل هو طويل؟ وهل هو صعب؟', 'Is it long? And is it hard?'), false],
        [L('هل هو جديد؟ وهل هو مشهور؟', 'Is it new? And is it famous?'), false],
      ]), (ok, el) => {
        if (!ok) { say(msg, L('تذكّر ما سألته الآن: هل يصل إلى الجامعة؟ ثم: كم خطوة؟', 'Remember what you just asked: does it reach the university? Then: how many steps?'), 'no'); return; }
        say(msg, L('نعم. الصحيح أولاً، ثم الكفاءة (efficiency): الحلّ بأقل خطوات.', 'Yes. Correct first, then efficiency: the solution with the fewest steps.'), 'gold');
        ctx.done(el);
      }));
    const best = () => {
      pic.hidden = true; cap.textContent = L('الحلّان ب و ج صحيحان. والآن السؤال الثاني.', 'Solutions B and C are both correct. Now the second question.');
      stage.replaceChildren(h('p', { class: 'q-text' }, L('أيّ حلّ أكفأ (efficient)، أي يصل بخطوات أقل؟', 'Which solution is more efficient (كفء): it arrives in fewer steps?')),
        options(SOL.map(s => [label(s), s === SOL[2]]), (ok, b) => {
          if (!ok) { say(msg, b.textContent === label(SOL[0]) ? L('«أ» أقصر، لكنه غير صحيح: لا يصل إلى الجامعة. الصحيح أولاً.', 'A is shorter, but it is not correct: it does not reach the university. Correct comes first.') : L('«ب» صحيح، لكن قارن عدد الخطوات: 12 أم 6؟', 'B is correct, but compare the step counts: 12 or 6?'), 'no'); return; }
          say(msg, L('نعم: «ج» صحيح، ويصل بـ 6 خطوات بدل 12. هذا هو الحل الأكفأ.', 'Yes: C is correct, and it arrives in 6 steps instead of 12. That is the more efficient solution.'), 'ok');
          l9Later(ctx, two, 1700);
        }));
    };
    const round = () => {
      const s = SOL[k];
      pic.innerHTML = s.svg; replay(pic, 'flip');
      cap.replaceChildren(h('span', { class: 'gold' }, label(s)));
      stage.replaceChildren(h('p', { class: 'q-text' }, L('السؤال الأول: هل هذا الحل صحيح؟ هل يصل إلى الجامعة 🎓؟', 'The first question: is this solution correct? Does it reach the university 🎓?')),
        options([[L('نعم، يصل', 'Yes, it arrives'), s.ok], [L('لا، لا يصل', 'No, it does not'), !s.ok]], ok => {
          if (!ok) { say(msg, L('تتبّع الخط الأصفر بإصبعك من البيت 🏠. أين ينتهي؟', 'Follow the yellow line with your finger from home 🏠. Where does it end?'), 'no'); return; }
          board.append(h('span', { class: 'chip' + (s.ok ? ' best' : '') }, (s.ok ? '✓ ' : '✗ ') + label(s)));
          say(msg, s.ok ? L('صحيح: يصل إلى الجامعة.', 'Correct: it reaches the university.') : L('غير صحيح: انتهى عند السوق 🛍️. خطواته قليلة، لكنه لا يحلّ المشكلة.', 'Not correct: it ended at the market 🛍️. Few steps, but it does not solve the problem.'), 'ok');
          k++;
          l9Later(ctx, () => { msg.textContent = ''; if (k < SOL.length) round(); else best(); }, 1500);
        }));
    };
    root.append(pic, cap, board, stage, msg);
    round();
  } });

/* ===== 9 · efficiency: one by one, or open in the middle, in a sorted list of 32 names ===== */
const L9_NAMES = ['أحمد', 'أسامة', 'أنس', 'بدر', 'بندر', 'تركي', 'ثامر', 'جابر', 'حسن', 'حمد', 'خالد', 'راشد', 'ريان', 'زياد', 'سالم', 'سعد',
  'سلطان', 'صالح', 'طلال', 'عادل', 'عمر', 'فهد', 'فيصل', 'ماجد', 'مازن', 'محمد', 'منصور', 'ناصر', 'نايف', 'هاني', 'وليد', 'ياسر'];
SCENES.push({ id: 'search', star: true, name: ['32 اسماً', '32 names'], mins: 9,
  notes: [
    ['القائمة مرتّبة على حروف الهجاء، و«ياسر» آخر اسم فيها: أسوأ حالة للقراءة واحداً واحداً.', 'The list is in alphabetical order and “Yasser” is its last name: the worst case for reading one by one.'],
    ['دعه يضغط «اقرأ الاسم التالي» بنفسه مرات قليلة حتى يشعر بالملل. هذا الملل هو الدرس.', 'Let him press “Read the next name” himself a few times until he feels bored. The boredom is the lesson.'],
    ['في الطريقة الثانية اسأله بعد كل تقسيم: كم اسماً بقي؟ 32 ثم 16 ثم 8 ثم 4 ثم 2 ثم 1: خمسة تقسيمات.', 'In the second way, ask after each split: how many names are left? 32, 16, 8, 4, 2, 1: five splits.'],
    ['في الطريقة 2 لا ننظر إلى الاسم الأخير: بقي اسم واحد، وهو في القائمة، إذن هو ياسر. لذلك 5 نظرات.', 'In way 2 we never look at the last name: one name is left and he is in the list, so it is Yasser. That is why it is 5 looks.'],
    ['طريقة المنتصف تعمل فقط إذا كانت القائمة مرتّبة. جرّباها معاً في جهات الاتصال على جواله.', 'The middle method only works when the list is sorted. Try it together in the contacts on his phone.'],
  ],
  render(root, ctx) {
    const N = L9_NAMES.length, WHO = L9_NAMES[N - 1];
    head(root, this, L('ابحث عن «ياسر» بطريقتين', 'Find “Yasser” in two ways'), L('قائمة الفصل فيها 32 اسماً مرتّبة على حروف الهجاء، والأسماء مقلوبة. عُدّ كم مرة تنظر إلى اسم في كل طريقة.', 'The class list has 32 names in Arabic alphabetical order, face down. Count how many times you look at a name in each way.'));
    const cells = L9_NAMES.map((n, i) => h('span', { class: 'l9-cell' }, i + 1));
    const grid = h('div', { class: 'l9-grid' }, cells), name = h('div', { class: 'l9-name' }, '؟'), looks = h('b', {}, '0');
    const way = h('p', { class: 'mission' }), ctl = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' }), score = h('div', { class: 'l9-board' });
    let n = 0, busy = false;
    const count = v => { n = v; looks.textContent = v; };
    const see = (i, cls) => { cells[i - 1].classList.add(cls); name.textContent = i + ' · ' + L9_NAMES[i - 1]; replay(name, 'in'); };
    const btn = (label, fn, ghost) => h('button', { class: 'btn' + (ghost ? ' ghost' : ''), type: 'button', onclick: fn }, label);

    /* the questions after both ways */
    const ask2 = () => ctl.replaceChildren(h('p', { class: 'q-text' }, L('تبحث عن اسم في قائمة مرتّبة فيها 32 اسماً. أيّ طريقة أكفأ، أي بخطوات أقل؟', 'You are looking for a name in a sorted list of 32 names. Which way is more efficient, with fewer steps?')),
      options(shuffle([
        [L('تقرأ الأسماء واحداً واحداً من الأول', 'You read the names one by one from the start'), false],
        [L('تفتح في المنتصف كل مرة وتترك النصف الذي لا تحتاجه', 'You open in the middle each time and drop the half you do not need'), true],
        [L('تقرأ الأسماء واحداً واحداً، وتقرأ كل اسم مرتين لتتأكد', 'You read the names one by one, and read each name twice to be sure'), false],
      ]), (ok, el) => {
        if (!ok) { say(msg, L('واحداً واحداً قد يحتاج 32 نظرة أو أكثر. أيّ طريقة احتاجت 5 فقط؟', 'One by one can take 32 looks or more. Which way needed only 5?'), 'no'); return; }
        say(msg, L('نعم. الطريقتان صحيحتان، لكن المنتصف أكفأ: 5 بدل 32. هذه هي الكفاءة (efficiency). وتذكّر: طريقة المنتصف تحتاج قائمة مرتّبة.', 'Yes. Both ways are correct, but the middle is more efficient: 5 instead of 32. That is efficiency. And remember: the middle way needs a sorted list.'), 'gold');
        ctx.done(el);
      }));
    const ask1 = () => ctl.replaceChildren(
      h('div', { class: 'l9-chain' }, '32 → 16 → 8 → 4 → 2 → 1'),
      h('p', { class: 'q-text' }, L('في كل مرة قسمت القائمة نصفين وأبقيت نصفاً واحداً. كم مرة قسمت حتى بقي اسم واحد؟ اكتب الرقم.', 'Each time you split the list in two and kept one half. How many times did you split until one name was left? Type the number.')),
      l9NumRow((v, inp) => {
        if (v !== 5) { Snd.play('bad'); replay(inp, 'shake'); say(msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : L('عُدّ الأسهم في السطر: كل سهم تقسيم واحد.', 'Count the arrows in the line: each arrow is one split.'), 'no'); return; }
        Snd.play('good'); say(msg, L('صحيح: 5 تقسيمات فقط، مهما كان الاسم الذي تبحث عنه.', 'Correct: only 5 splits, whichever name you look for.'), 'ok');
        l9Later(ctx, ask2, 1500);
      }));

    /* way 2: open in the middle, keep the half the name is in */
    const way2 = () => {
      let lo = 1, hi = N, mid = 0;
      cells.forEach(c => { c.className = 'l9-cell'; }); count(0); name.textContent = '؟'; msg.textContent = '';
      way.replaceChildren(h('span', { class: 'gold' }, L('الطريقة 2: ', 'Way 2: ')), L('افتح في المنتصف، واترك النصف الذي لا تحتاجه.', 'open in the middle, and drop the half you do not need.'));
      const open = () => ctl.replaceChildren(h('p', { class: 'hint' }, L(`الباقي: الأسماء من ${lo} إلى ${hi} (عددها ${hi - lo + 1}).`, `Left: names ${lo} to ${hi} (${hi - lo + 1} of them).`)), h('div', { class: 'row' }, btn(L('افتح في المنتصف 📖', 'Open in the middle 📖'), () => {
        mid = (lo + hi - 1) / 2; count(n + 1); see(mid, 'mid'); Snd.play('pick');
        const m = L9_NAMES[mid - 1];
        ctl.replaceChildren(h('p', { class: 'q-text' }, L(`الاسم رقم ${mid} هو «${m}». أين «${WHO}»؟`, `Name number ${mid} is «${m}». Where is «${WHO}»?`)),
          h('div', { class: 'opts' },
            h('button', { class: 'opt', type: 'button', onclick: () => {
              Snd.play('good');
              for (let i = lo; i <= mid; i++) cells[i - 1].className = 'l9-cell out';
              const gone = mid - lo + 1; lo = mid + 1;
              if (lo < hi) { say(msg, L(`تركت نصف الباقي دفعة واحدة: ${gone} من الأسماء!`, `You dropped half of what was left in one go: ${gone} names!`), 'ok'); open(); return; }
              see(hi, 'found'); name.textContent += ' ✓'; Snd.play('win'); FX.burst(...center(cells[hi - 1]), 16);
              score.append(h('span', { class: 'chip best' }, L(`الطريقة 2: ${n} نظرات`, `Way 2: ${n} looks`)));
              way.textContent = L('بقي اسم واحد: هو «ياسر». لا تحتاج أن تبحث أكثر.', 'One name is left: it is “Yasser”. No more searching needed.');
              say(msg, L(`${n} نظرات فقط بدل 32!`, `Only ${n} looks instead of 32!`), 'ok');
              ask1();
            } }, L(`بعد «${m}»`, `After «${m}»`)),
            h('button', { class: 'opt', type: 'button', onclick: e => {
              replay(e.currentTarget, 'wrong'); Snd.play('bad');
              say(msg, L(`«${WHO}» يبدأ بحرف الياء، آخر حروف الهجاء. إذن هو بعد «${m}»، والنصف الأول لا نحتاجه.`, `«${WHO}» starts with ي, the last letter of the Arabic alphabet. So it comes after «${m}», and we do not need the first half.`), 'no');
            } }, L(`قبل «${m}»`, `Before «${m}»`))));
      })));
      open();
    };

    /* way 1: one by one from the start */
    const found1 = () => {
      busy = false; cells[N - 1].classList.add('found'); name.textContent += ' ✓'; Snd.play('win');
      score.append(h('span', { class: 'chip' }, L(`الطريقة 1: ${N} نظرة`, `Way 1: ${N} looks`)));
      say(msg, L('وجدته، لكن بعد 32 نظرة! الحل صحيح، فهل هو كفء؟', 'Found, but after 32 looks! The solution is correct, but is it efficient?'), 'ok');
      ctl.replaceChildren(h('div', { class: 'row' }, btn(L('جرّب الطريقة 2 ▶', 'Try way 2 ▶'), () => { Snd.play('click'); way2(); })));
    };
    const read = () => { count(n + 1); see(n, 'seen'); Snd.play('step'); if (n === N) found1(); };
    const fast = () => {
      if (busy) return;
      busy = true; ctl.replaceChildren(h('p', { class: 'hint' }, L('ما زلت أقرأ…', 'Still reading…')));
      const tick = () => { if (!ctx.alive || n >= N) return; read(); if (n < N) l9Later(ctx, tick, REDUCE ? 10 : 70); };
      tick();
    };
    const way1 = () => {
      way.replaceChildren(h('span', { class: 'gold' }, L('الطريقة 1: ', 'Way 1: ')), L('اقرأ الأسماء واحداً واحداً من الأول.', 'read the names one by one from the start.'));
      const more = h('div', { class: 'row' });
      ctl.replaceChildren(h('div', { class: 'row' }, btn(L('اقرأ الاسم التالي 👆', 'Read the next name 👆'), () => {
        if (busy || n >= N) return;
        read();
        if (n === 4) { say(msg, L('هذا بطيء… بقي 28 اسماً!', 'This is slow… 28 names to go!'), 'gold'); more.replaceChildren(btn(L('⏩ أكمل القراءة حتى تجده', '⏩ Keep reading until you find it'), fast, true)); }
      })), more);
    };
    root.append(way, h('div', { class: 'l9-top' }, name, h('span', { class: 'chip l9-looks' }, L('عدد النظرات: ', 'Looks: '), looks)), grid, score, ctl, msg);
    way1();
  } });

/* ===== 10 · generalise: the tea algorithm becomes "make any hot drink" ===== */
SCENES.push({ id: 'general', star: true, name: ['أي مشروب ساخن', 'Any hot drink'], mins: 7,
  notes: [
    ['هذه خوارزمية الشاي التي كتبها في الدرس الخامس. اسأله: ماذا لو أراد الضيف قهوة؟ هل نكتب خوارزمية جديدة؟', 'This is the tea algorithm he wrote in lesson 5. Ask: what if the guest wants coffee? Do we write a new algorithm?'],
    ['النمط بين مسألتين: الشاي والقهوة يبدوان مختلفين، لكن ثلاث خطوات من خمس هي نفسها.', 'The pattern between two problems: tea and coffee look different, but three steps out of five are the same.'],
    ['التعميم (generalise): حلّ واحد لمسائل متشابهة. نضع فراغاً مكان ما يتغيّر.', 'To generalise: one solution for similar problems. We put a blank where things change.'],
    ['بعد المحطة: يقول بصوته خوارزمية «أي مشروب ساخن» لمشروب يحبّه هو.', 'After the station: he says the “any hot drink” algorithm aloud for a drink he likes.'],
  ],
  render(root, ctx) {
    head(root, this, L('خوارزمية واحدة لكل المشروبات', 'One algorithm for every drink'), L('هذه خوارزمية الشاي من الدرس الخامس. الضيف يريد قهوة هذه المرة. اضغط كل خطوة يجب أن تتغيّر.', 'This is the tea algorithm from lesson 5. This time the guest wants coffee. Tap every step that has to change.'));
    /* a step with g changes with the drink: g = [before, after] around the blank, slot = which word of the drink fills it */
    const ST = [
      { t: ['املأ الغلاية بالماء من الصنبور.', 'Fill the kettle with water from the tap.'], why: ['القهوة أيضاً تحتاج ماءً في الغلاية. هذه الخطوة لا تتغيّر.', 'Coffee needs water in the kettle too. This step does not change.'] },
      { t: ['شغّل الغلاية وانتظر حتى يغلي الماء.', 'Switch the kettle on and wait until the water boils.'], why: ['كل مشروب ساخن يحتاج ماءً مغلياً. هذه الخطوة لا تتغيّر.', 'Every hot drink needs boiled water. This step does not change.'] },
      { t: ['ضع كيس شاي واحداً في الكوب.', 'Put one tea bag in the cup.'], g: [['ضع ', ' في الكوب.'], ['Put ', ' in the cup.']], slot: 3, blank: ['المكوّن', 'the ingredient'] },
      { t: ['صبّ الماء المغلي في الكوب حتى يمتلئ، ثم توقّف.', 'Pour the boiled water into the cup until it is full, then stop.'], why: ['نصبّ الماء في الكوب مهما كان المشروب. هذه الخطوة لا تتغيّر.', 'We pour the water into the cup whatever the drink. This step does not change.'] },
      { t: ['حرّك الشاي بالملعقة خمس مرات.', 'Stir the tea with the spoon five times.'], g: [['حرّك ', ' بالملعقة خمس مرات.'], ['Stir ', ' with the spoon five times.']], slot: 1, blank: ['المشروب', 'the drink'] },
    ];
    /* [icon, name ar, name en, what goes in the cup ar, en] */
    const DR = { coffee: ['☕', 'القهوة', 'the coffee', 'ملعقة قهوة سريعة التحضير', 'one spoonful of instant coffee'], choc: ['🍫', 'الشوكولاتة الساخنة', 'the hot chocolate', 'ملعقتين من مسحوق الشوكولاتة', 'two spoonfuls of chocolate powder'], tea: ['🍵', 'الشاي', 'the tea', 'كيس شاي واحداً', 'one tea bag'] };
    const gen = new Set(), tried = new Set();
    let drink = null, asked = false;
    const title = h('h3', { class: 'col-title' }), list = h('div', { class: 'steps prog-list l9-algo' }), msg = h('p', { class: 'say' }), drinks = h('div', { class: 'q-wrap', hidden: true }), fin = h('div', { class: 'film-quiz', hidden: true });
    const draw = () => {
      title.textContent = gen.size < 2 ? L('خوارزمية: اصنع الشاي 🍵', 'Algorithm: make tea 🍵') : L('خوارزمية: اصنع أي مشروب ساخن ♨️', 'Algorithm: make any hot drink ♨️');
      list.replaceChildren(...ST.map((s, i) => h('button', { class: 'step' + (gen.has(i) ? ' okd' : ''), type: 'button', onclick: e => tap(i, e.currentTarget) },
        h('span', {}, !gen.has(i) ? L(...s.t) : [L(s.g[0][0], s.g[1][0]), h('b', { class: 'l9-blank' + (drink ? ' fill' : '') }, drink ? L(DR[drink][s.slot], DR[drink][s.slot + 1]) : '⟨' + L(...s.blank) + '⟩'), L(s.g[0][1], s.g[1][1])]))));
    };
    const tap = (i, b) => {
      if (gen.size === 2 || gen.has(i)) return;
      const s = ST[i];
      if (!s.g) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(...s.why), 'no'); return; }
      gen.add(i); Snd.play('good'); draw();
      if (gen.size < 2) { say(msg, L('نعم، هذه تتغيّر. وضعنا فراغاً مكان ما يتغيّر. بقيت خطوة واحدة.', 'Yes, this one changes. We put a blank where it changes. One more step to find.'), 'ok'); return; }
      say(msg, L('خطوتان فقط تتغيّران، وثلاث تبقى كما هي. الآن اختر مشروباً واملأ الفراغين.', 'Only two steps change, and three stay as they are. Now choose a drink and fill the two blanks.'), 'gold');
      drinks.hidden = false; l9Show(drinks);
    };
    drinks.append(h('p', { class: 'q-text' }, L('جرّب مشروبين مختلفين:', 'Try two different drinks:')),
      h('div', { class: 'opts' }, Object.keys(DR).map(id => h('button', { class: 'opt l9-drink', type: 'button', onclick: e => {
        drink = id; tried.add(id); Snd.play('pick'); draw();
        [...e.currentTarget.parentNode.children].forEach(c => c.classList.remove('right')); e.currentTarget.classList.add('right');
        if (tried.size < 2) { say(msg, L('الخوارزمية نفسها تعمل. جرّب مشروباً آخر.', 'The same algorithm works. Try another drink.'), 'ok'); return; }
        if (asked) return;
        asked = true; say(msg, L('خوارزمية واحدة، ومشروبات كثيرة.', 'One algorithm, many drinks.'), 'ok');
        fin.hidden = false; l9Show(fin);
      } }, DR[id][0] + ' ' + L(DR[id][1], DR[id][2])))));
    fin.append(h('p', { class: 'q-text' }, L('حوّلتَ خوارزمية «اصنع الشاي» إلى «اصنع أي مشروب ساخن». ما اسم ما فعلته؟', 'You turned the “make tea” algorithm into “make any hot drink”. What is the name for what you did?')),
      options(shuffle([[l9Term('التقييم', 'evaluate'), false], [l9Term('التفكيك', 'decomposition'), false], [l9Term('التعميم', 'generalise'), true]]), (ok, el) => {
        if (!ok) { say(msg, L('ليس هذا. جعلت حلاً واحداً يصلح لمسائل متشابهة. ما الكلمة التي تعني ذلك؟', 'Not that one. You made one solution fit similar problems. Which word means that?'), 'no'); return; }
        say(msg, L('نعم: التعميم (generalise): حلّ واحد لمسائل متشابهة. رأيت النمط بين الشاي والقهوة، فكتبت خوارزمية واحدة للاثنين.', 'Yes: to generalise means one solution for similar problems. You saw the pattern between tea and coffee, so you wrote one algorithm for both.'), 'gold');
        ctx.done(el);
      }));
    root.append(h('div', { class: 'panel l9-algobox' }, title, list), msg, drinks, fin);
    draw();
  } });
