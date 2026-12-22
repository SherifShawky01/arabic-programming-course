/* ===== 6 · abstraction: which details matter for the tea ===== */
SCENES.push({ id: 'abstract', star: true, name: ['التجريد', 'Abstraction'], mins: 5,
  notes: [
    ['اسأله عند كل تفصيل: لو غيّرناه، هل يتغيّر الشاي؟ هذا هو السؤال الذي يصنع التجريد.', 'Ask at each detail: if we changed it, would the tea change? That is the question behind abstraction.'],
    ['مثال من حياته: خريطة قوقل لا ترسم كل شجرة ولا كل سيارة. تُبقي الشوارع فقط.', 'An example from his life: Google Maps does not draw every tree or every car. It keeps only the streets.'],
    ['كلمة «التجريد» ثقيلة. قلها ببساطة: نهمل ما لا يهمّ.', 'The word “abstraction” is heavy. Say it simply: we ignore what does not matter.'],
  ],
  render(root, ctx) {
    head(root, this, L('ليس كل شيء مهماً', 'Not everything matters'),
      [L('التجريد ', 'Abstraction '), h('b', { class: 'ltr gold' }, L('Abstraction', 'التجريد')), L(': نهمل التفاصيل التي لا تغيّر النتيجة. اضغط كل تفصيل لا يحتاجه الروبوت ليصنع الشاي.', ': we ignore the details that do not change the result. Tap every detail the robot does not need to make the tea.')]);
    /* [icon, ar, en, can be ignored, why ar, why en] */
    const DET = [
      ['🎨', 'لون الكوب', 'The cup’s colour', true, 'كوب أحمر أو أزرق: الشاي هو نفسه.', 'A red cup or a blue one: the tea is the same.'],
      ['🏷️', 'ماركة الغلاية', 'The kettle’s brand', true, 'أيّ غلاية تغلي الماء تكفي.', 'Any kettle that boils water will do.'],
      ['👕', 'لون قميصك', 'The colour of your shirt', true, 'الروبوت لا يحتاج هذه المعلومة أبداً.', 'The robot never needs to know this.'],
      ['📺', 'ما يُعرض في التلفاز', 'What is on TV', true, 'لا علاقة له بالشاي.', 'It has nothing to do with the tea.'],
      ['💧', 'كمية الماء', 'The amount of water', false], ['♨️', 'هل غلى الماء؟', 'Has the water boiled?', false],
      ['🍃', 'كيس الشاي', 'The tea bag', false], ['🥄', 'عدد ملاعق السكر', 'How many spoons of sugar', false],
    ];
    let left = DET.filter(d => d[3]).length, asked = false;
    const cup = h('div', { class: 'l5-cup l5-solo c-bag c-full c-tea c-steam', html: L5_CUP });
    const msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    const kept = h('div', { class: 'w-promise', hidden: true }, h('span', { class: 'hint' }, L('بقي المهم فقط:', 'Only what matters is left:')), DET.filter(d => !d[3]).map(d => h('span', { class: 'chip' }, d[0] + ' ' + L(d[1], d[2]))));
    const colors = h('div', { class: 'q-wrap', hidden: true }, h('p', { class: 'q-text' }, L('جرّب بنفسك: غيّر لون الكوب. هل يتغيّر الشاي؟', 'Try it yourself: change the cup’s colour. Does the tea change?')),
      h('div', { class: 'row' }, ['#ff7d92', '#86bdff', '#4fd8c4', '#ffc65c'].map(c => h('button', { class: 'l5-sw', type: 'button', style: 'background:' + c, 'aria-label': L('لون', 'colour'), onclick: () => {
        cup.style.setProperty('--l5cup', c); Snd.play('pick'); replay(cup, 'bump');
        if (asked) return;
        asked = true; say(msg, L('تغيّر الكوب، والشاي هو نفسه.', 'The cup changed, and the tea is the same.'), 'ok');
        fin.hidden = false; l5Show(fin);
      } }))));
    fin.append(h('p', { class: 'q-text' }, L('أهملنا لون الكوب لأنه لا يغيّر الشاي. ما اسم هذه الأداة؟', 'We ignored the cup’s colour because it does not change the tea. What is this tool called?')),
      options(shuffle([[l5Term('التجريد', 'abstraction'), true], [l5Term('التفكيك', 'decomposition'), false], [l5Term('النمط', 'pattern'), false]]), (ok, el) => {
        if (!ok) { say(msg, L('ليس هذا. الكلمة التي تعني «إهمال التفاصيل غير المهمة».', 'Not that one. The word that means “ignoring the details that do not matter”.'), 'no'); return; }
        say(msg, L('نعم: التجريد (abstraction). خريطة المدينة تفعل الشيء نفسه: لا ترسم كل شجرة، وتُبقي الشوارع فقط.', 'Yes: abstraction. A city map does the same: it does not draw every tree, it keeps only the streets.'), 'gold');
        ctx.done(el);
      }));
    const grid = h('div', { class: 'l5-details' }, shuffle(DET).map(d => h('button', { class: 'l5-det', type: 'button', onclick: e => {
      const b = e.currentTarget;
      if (b.classList.contains('gone')) return;
      if (!d[3]) { replay(b, 'shake'); Snd.play('bad'); say(msg, L('هذا مهم: لو أهملناه لفشل الشاي. اتركه.', 'This one matters: ignore it and the tea fails. Leave it.'), 'no'); return; }
      b.classList.add('gone'); Snd.play('good'); left--;
      say(msg, L(d[4], d[5]) + (left ? L(` بقي ${left}.`, ` ${left} to go.`) : ''), 'ok');
      if (left) return;
      l5Later(ctx, () => { grid.hidden = true; kept.hidden = false; colors.hidden = false; l5Show(colors); }, 1200);
    } }, h('i', {}, d[0]), h('span', {}, L(d[1], d[2])))));
    root.append(cup, grid, kept, msg, colors, fin);
  } });

/* ===== 7 · the three building blocks: sequence, condition, repetition ===== */
SCENES.push({ id: 'blocks', star: true, name: ['ثلاث قطع بناء', 'Three building blocks'], mins: 6,
  notes: [
    ['اقرأ أسماء الصناديق بالإنجليزية معه: sequence و condition و repetition. يكرّرها بصوته.', 'Read the bin names in English with him: sequence, condition, repetition. He repeats them aloud.'],
    ['مفتاح الشرط كلمة «إذا». مفتاح التكرار عدد المرات أو كلمة «حتى». وما عداهما تسلسل.', 'The key to a condition is the word “if”. The key to repetition is a count or the word “until”. Everything else is a sequence.'],
    ['اربطها بالشاي: «حتى يمتلئ» شرط للتوقف، و«خمس مرات» تكرار.', 'Tie it to the tea: “until it is full” is a stopping condition, and “five times” is repetition.'],
  ],
  render(root, ctx) {
    head(root, this, L('كل خوارزمية من ثلاث قطع فقط', 'Every algorithm is made of just three blocks'), L('أكبر برنامج في العالم مبني من هذه الثلاث. اقرأ الجملة وضعها في قطعتها.', 'The biggest program in the world is built from these three. Read the sentence and put it in its block.'));
    const NAME5 = { l5s: L('تسلسل (sequence)', 'a sequence (تسلسل)'), l5c: L('شرط (condition)', 'a condition (شرط)'), l5r: L('تكرار (repetition)', 'repetition (تكرار)') };
    const HINT = {
      l5s: L('لا يوجد «إذا» ولا عدد مرات. فقط خطوة بعد خطوة.', 'There is no “if” and no count. Just one step after another.'),
      l5c: L('ابحث عن كلمة «إذا»: فيها سؤال، ثم قرار.', 'Look for the word “if”: there is a question, then a decision.'),
      l5r: L('شيء يُعاد أكثر من مرة: كم مرة، أو حتى متى؟', 'Something is done more than once: how many times, or until when?'),
    };
    const fin = h('div', { class: 'film-quiz', hidden: true });
    sortGame(root, ctx, {
      cls: 'l5-three',
      bins: { l5s: ['التسلسل', 'Sequence', 'خطوة بعد خطوة', 'One step after another'], l5c: ['الشرط', 'Condition', 'إذا… فـ…', 'If… then…'], l5r: ['التكرار', 'Repetition', 'أعد الخطوة', 'Do it again'] },
      items: [
        ['☕', 'ضع الكيس، ثم صبّ الماء، ثم قدّم الشاي', 'Put the bag in, then pour the water, then serve the tea', 'l5s'],
        ['☔', 'إذا كانت السماء تمطر فخذ المظلة', 'If it is raining, take the umbrella', 'l5c'],
        ['🥄', 'حرّك الشاي بالملعقة خمس مرات', 'Stir the tea with the spoon five times', 'l5r'],
        ['🚦', 'إذا كانت الإشارة حمراء فتوقّف', 'If the light is red, stop', 'l5c'],
        ['👟', 'البس الجورب، ثم البس الحذاء', 'Put on the sock, then put on the shoe', 'l5s'],
        ['🏃', 'اركض حول الملعب ثلاث مرات', 'Run around the pitch three times', 'l5r'],
        ['🔋', 'إذا كانت البطارية أقل من 20% فاشحن الجوال', 'If the battery is under 20%, charge the phone', 'l5c'],
        ['📖', 'كرّر قراءة الكلمة حتى تحفظها', 'Read the word again and again until you know it', 'l5r'],
        ['🚪', 'افتح الباب، ادخل، ثم أغلق الباب', 'Open the door, go in, then close the door', 'l5s'],
      ],
      yes: it => L('صحيح! هذه ', 'Correct! This is ') + NAME5[it[3]] + '.',
      hint: it => HINT[it[3]],
      end: (card, msg) => {
        fin.hidden = false;
        fin.replaceChildren(h('p', { class: 'q-text' }, L('كل خوارزمية (algorithm) تُبنى من ثلاثة أشياء فقط. ما هي؟', 'Every algorithm is built from just three things. What are they?')),
          options(shuffle([
            [h('span', {}, l5Mix(L('التسلسل `(sequence)` والشرط `(condition)` والتكرار `(repetition)`', 'Sequence `(تسلسل)`, condition `(شرط)` and repetition `(تكرار)`'))), true],
            [L('العتاد والبرمجيات والبيانات', 'Hardware, software and data'), false],
            [L('الواجهة الأمامية والخلفية وقاعدة البيانات', 'Front end, back end and database'), false],
          ]), (ok, el) => {
            if (!ok) { say(msg, L('هذه أشياء من دروس أخرى. انظر إلى أسماء الصناديق الثلاثة أمامك.', 'Those belong to other lessons. Look at the names of the three bins in front of you.'), 'no'); return; }
            say(msg, L('خطوة بعد خطوة، وقرار، وإعادة. بهذه الثلاث يُكتب كل برنامج في العالم.', 'Step after step, a decision, and doing it again. Every program in the world is written with these three.'), 'gold');
            ctx.done(el);
          }));
        l5Show(fin);
      },
    });
    root.append(fin);
  } });

/* ===== 8 · flowchart shapes, and “should I take an umbrella?” ===== */
SCENES.push({ id: 'flow', star: true, name: ['المخطط الانسيابي', 'The flowchart'], mins: 8,
  notes: [
    ['ثلاثة أشكال فقط: البيضاوي للبداية والنهاية، المستطيل للفعل، المعيّن للسؤال. دعه يقولها بصوته بعد كل ضغطة.', 'Just three shapes: the oval for start and end, the rectangle for an action, the diamond for a question. Have him say it aloud after each tap.'],
    ['المعيّن هو الشكل الوحيد الذي يخرج منه سهمان: نعم و لا.', 'The diamond is the only shape with two arrows leaving it: yes and no.'],
    ['بعد التشغيل مرتين اسأله: أين الشرط (condition) في هذا الرسم؟', 'After the two runs, ask: where is the condition in this drawing?'],
    ['إن وُجدت ورقة: يرسم المخطط نفسه بيده الآن. الرسم باليد يثبّت الأشكال.', 'If there is paper: he draws the same chart by hand now. Drawing by hand fixes the shapes.'],
  ],
  render(root, ctx) {
    head(root, this, L('ارسم القرار: هل آخذ المظلة؟', 'Draw the decision: should I take an umbrella?'),
      [L('المخطط الانسيابي ', 'A flowchart '), h('b', { class: 'ltr gold' }, L('Flowchart', 'المخطط الانسيابي')), L(' يرسم الخطوات بثلاثة أشكال فقط. ضع كل جملة في شكلها.', ' draws the steps with just three shapes. Put each sentence in its shape.')]);
    const N = [['oval', 'البداية', 'Start'], ['dia', 'هل تمطر؟', 'Is it raining?'], ['box', 'خذ المظلة ☂️', 'Take the umbrella ☂️'], ['box', 'اخرج بلا مظلة', 'Go out without one'], ['oval', 'النهاية', 'End']];
    const SH = { oval: ['بيضاوي', 'Oval', 'بداية ونهاية', 'Start and end'], box: ['مستطيل', 'Rectangle', 'فعل', 'An action'], dia: ['معيّن', 'Diamond', 'سؤال', 'A question'] };
    const WHY = {
      oval: ['البداية والنهاية لهما شكل واحد: البيضاوي.', 'The start and the end share one shape: the oval.'],
      box: ['هذا فعل ينفّذه الروبوت. والفعل مكانه المستطيل.', 'This is an action the robot carries out. An action goes in the rectangle.'],
      dia: ['هذه جملة تنتهي بعلامة استفهام. والسؤال مكانه المعيّن.', 'This sentence ends with a question mark. A question goes in the diamond.'],
    };
    const OKS = {
      oval: ['صحيح: البداية والنهاية في البيضاوي.', 'Correct: the start and the end go in the oval.'],
      box: ['صحيح: الفعل في المستطيل.', 'Correct: an action goes in the rectangle.'],
      dia: ['صحيح: السؤال في المعيّن، ويخرج منه طريقان.', 'Correct: a question goes in the diamond, and two paths leave it.'],
    };
    let k = 0, busy = false;
    const tried = {};
    const nodes = N.map(() => h('div', { class: 'l5-node l5-ph' }, h('span', {}, '…')));
    const yes = h('span', { class: 'l5-lab' }, L('نعم ↓', 'Yes ↓')), no = h('span', { class: 'l5-lab' }, L('لا ↓', 'No ↓'));
    const arr = () => h('span', { class: 'l5-arr' }, '↓'), wide = el => h('div', { class: 'l5-wide' }, el);
    const chart = h('div', { class: 'l5-chart' }, wide(nodes[0]), wide(arr()), wide(nodes[1]), yes, no, nodes[2], nodes[3], arr(), arr(), wide(nodes[4]));
    const card = h('div', { class: 'l5-flowcard' }), msg = h('p', { class: 'say' });
    const run = async rain => {
      if (busy) return;
      busy = true; msg.textContent = '';
      yes.classList.remove('on'); no.classList.remove('on');
      for (const i of [0, 1, rain ? 2 : 3, 4]) {
        nodes.forEach((n, j) => n.classList.toggle('run', j === i)); l5Show(nodes[i]); Snd.play('step');
        if (i === 1) { await sleep(REDUCE ? 80 : 700); if (!ctx.alive) return; (rain ? yes : no).classList.add('on'); }
        await sleep(REDUCE ? 80 : 800); if (!ctx.alive) return;
      }
      tried[rain ? 'y' : 'n'] = 1; busy = false;
      if (tried.y && tried.n) {
        Snd.play('win');
        say(msg, L('سؤال واحد صنع طريقين. هذا هو الشرط (condition)، ومكانه دائماً المعيّن.', 'One question made two paths. That is a condition, and its place is always the diamond.'), 'gold');
        ctx.done(chart);
      } else say(msg, rain ? L('تمطر ← نعم ← أخذت المظلة. الآن جرّب الطريق الآخر.', 'Raining → yes → you took the umbrella. Now try the other path.') : L('لا تمطر ← لا ← خرجت بلا مظلة. الآن جرّب الطريق الآخر.', 'Not raining → no → you went out without one. Now try the other path.'), 'ok');
    };
    const runPanel = () => card.replaceChildren(
      h('p', { class: 'q-text' }, L('المخطط جاهز. شغّله مرتين: مرة والسماء تمطر، ومرة وهي صافية.', 'The chart is ready. Run it twice: once in the rain, once under a clear sky.')),
      h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => run(true) }, L('🌧️ تمطر', '🌧️ It is raining')), h('button', { class: 'btn', type: 'button', onclick: () => run(false) }, L('☀️ لا تمطر', '☀️ It is not raining'))));
    const choose = (id, b) => {
      const n = N[k];
      if (!n) return;
      if (id !== n[0]) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(...WHY[n[0]]), 'no'); return; }
      const el = nodes[k];
      el.className = 'l5-node l5-' + id; el.firstChild.textContent = L(n[1], n[2]); replay(el, 'flip'); l5Show(el);
      Snd.play('good'); FX.burst(...center(el), 12); say(msg, L(...OKS[id]), 'ok');
      k++;
      if (k < N.length) ask(); else runPanel();
    };
    const ask = () => card.replaceChildren(
      h('div', { class: 'kicker' }, (k + 1) + ' / ' + N.length),
      h('p', { class: 'q-text' }, L('«' + N[k][1] + '»', '“' + N[k][2] + '”')),
      h('p', { class: 'hint' }, L('في أيّ شكل نكتبها؟', 'Which shape does it go in?')),
      h('div', { class: 'l5-shapes' }, ['oval', 'box', 'dia'].map(id => h('button', { class: 'l5-shape', type: 'button', onclick: e => choose(id, e.currentTarget) },
        h('i', { class: 'l5-mini l5-m-' + id }), h('b', {}, L(SH[id][0], SH[id][1])), h('small', {}, L(SH[id][2], SH[id][3]))))));
    /* the chart is on top and the question stays pinned under it, so on a phone he sees each shape land in the chart */
    root.append(chart, h('div', { class: 'l5-ctl' }, card, msg));
    ask();
  } });

/* ===== 9 · the largest of three numbers: he walks the chart with real numbers ===== */
SCENES.push({ id: 'max3', star: true, name: ['أكبر ثلاثة أرقام', 'The largest of three'], mins: 8,
  notes: [
    ['هذا المخطط هو واجب الورقة: سيرسمه من الذاكرة ويرفع صورته. دعه يتأمله جيداً.', 'This chart is the paper homework: he will redraw it from memory and upload a photo. Let him study it well.'],
    ['فكرة الصندوق 📦: الروبوت يحفظ رقماً واحداً فقط، وهو أكبر ما رآه حتى الآن. لاحقاً سنسمّي هذا الصندوق «متغيّراً».', 'The box 📦 idea: the robot keeps a single number, the largest it has seen so far. Later we will call this box a “variable”.'],
    ['السهم الجانبي بعد «نعم» يرجع إلى الخط الرئيسي. أشر إليه بإصبعك.', 'The side arrow after “yes” comes back to the main line. Point at it with your finger.'],
    ['اسأله بعد الجولتين: كم معيّناً في المخطط؟ اثنان. ولماذا لا نحتاج ثلاثة؟', 'After both rounds, ask: how many diamonds are in the chart? Two. And why do we not need three?'],
  ],
  render(root, ctx) {
    head(root, this, L('أيّ الأرقام الثلاثة أكبر؟', 'Which of three numbers is the largest?'), L('الروبوت لا يرى الأرقام الثلاثة معاً. عنده صندوق 📦 يحفظ فيه رقماً واحداً، ثم يقارن. أنت تجيب عن كل سؤال في المعيّن.', 'The robot cannot see three numbers at once. It has a box 📦 that keeps one number, then it compares. You answer every question in a diamond.'));
    const T = [
      ['oval', 'البداية', 'Start'], ['box', 'اقرأ A و B و C', 'Read A, B and C'], ['box', 'ضع A في الصندوق 📦', 'Put A in the box 📦'],
      ['dia', 'هل B أكبر مما في الصندوق؟', 'Is B bigger than the box?'], ['box', 'ضع B في الصندوق', 'Put B in the box'],
      ['dia', 'هل C أكبر مما في الصندوق؟', 'Is C bigger than the box?'], ['box', 'ضع C في الصندوق', 'Put C in the box'],
      ['box', 'اعرض ما في الصندوق', 'Show what is in the box'], ['oval', 'النهاية', 'End'],
    ];
    const n = T.map((t, i) => h('div', { class: 'l5-node l5-' + t[0] + (i === 4 || i === 6 ? '' : ' l5-main') }, h('span', {}, L(t[1], t[2]))));
    const arr = t => h('span', { class: 'l5-arr l5-main' }, t || '↓');
    const side = i => h('div', { class: 'l5-side' }, h('span', { class: 'l5-lab' }, L('نعم ←', 'Yes →')), n[i]);
    const back = () => h('span', { class: 'l5-arr l5-side' }, L('↘', '↙'));
    const chart = h('div', { class: 'l5-vchart' }, n[0], arr(), n[1], arr(), n[2], arr(), n[3], side(4), arr(L('لا ↓', 'No ↓')), back(), n[5], side(6), arr(L('لا ↓', 'No ↓')), back(), n[7], arr(), n[8]);
    const mem = h('div', { class: 'l5-mem' }), ask = h('div', { class: 'l5-ask' }), msg = h('p', { class: 'say' });
    let vals = [7, 12, 5], box = null, rounds = 0, busy = false;
    const wait = ms => sleep(REDUCE ? 100 : ms);
    const paintMem = hot => mem.replaceChildren(...['A', 'B', 'C'].map((c, i) => h('span', { class: 'chip' + (hot === i ? ' best' : '') }, c + ' = ' + vals[i])), h('span', { class: 'chip l5-membox' }, '📦 = ' + (box == null ? '?' : box)));
    const hl = i => { n.forEach((x, j) => x.classList.toggle('run', j === i)); n[i].scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'center' }); Snd.play('step'); };
    const walking = () => ask.replaceChildren(h('p', { class: 'hint' }, L('الروبوت يمشي على المخطط…', 'The robot is walking the chart…')));
    /* stop at a diamond and wait for his answer */
    const question = i => new Promise(res => {
      const v = vals[i], c = 'ABC'[i], want = v > box;
      const btn = (ans, label) => h('button', { class: 'btn' + (ans ? '' : ' ghost'), type: 'button', onclick: e => {
        if (ans !== want) {
          replay(e.currentTarget, 'shake'); Snd.play('bad');
          say(msg, v === box ? L(`الرقمان متساويان: ${v} و ${box}. المتساوي ليس أكبر.`, `The two are equal: ${v} and ${box}. Equal is not bigger.`) : L(`قارن الرقمين: ${c} = ${v}، وفي الصندوق ${box}. أيّهما أكبر؟`, `Compare the two: ${c} = ${v}, and the box holds ${box}. Which is bigger?`), 'no');
          return;
        }
        Snd.play('good'); res(ans);
      } }, label);
      ask.replaceChildren(h('p', { class: 'q-text' }, L(`${c} = ${v}، وفي الصندوق ${box}. هل ${c} أكبر؟`, `${c} = ${v}, and the box holds ${box}. Is ${c} bigger?`)), h('div', { class: 'row' }, btn(true, L('نعم', 'Yes')), btn(false, L('لا', 'No'))));
    });
    const trace = async () => {
      if (busy) return;
      busy = true; box = null; msg.textContent = ''; paintMem(); walking();
      hl(0); await wait(700); if (!ctx.alive) return;
      hl(1); await wait(900); if (!ctx.alive) return;
      hl(2); box = vals[0]; paintMem(0); await wait(1100); if (!ctx.alive) return;
      for (const [d, s, i] of [[3, 4, 1], [5, 6, 2]]) {
        hl(d); paintMem(i);
        const yes = await question(i); if (!ctx.alive) return;
        walking();
        if (yes) { hl(s); box = vals[i]; paintMem(i); say(msg, L(`نعم، فصار في الصندوق ${box}.`, `Yes, so the box now holds ${box}.`), 'ok'); await wait(1200); }
        else { say(msg, L('لا، فالصندوق يبقى كما هو.', 'No, so the box stays as it is.'), 'ok'); await wait(900); }
        if (!ctx.alive) return;
      }
      hl(7); paintMem(); ask.replaceChildren(h('div', { class: 'bin-total small' }, '📦 ' + box)); Snd.play('good');
      await wait(1300); if (!ctx.alive) return;
      hl(8); await wait(600); if (!ctx.alive) return;
      busy = false; rounds++;
      say(msg, L(`الأكبر هو ${box}. `, `The largest is ${box}. `) + (rounds === 1 ? L('الآن جرّب بأرقامك أنت.', 'Now try it with your own numbers.') : L('المخطط نفسه نجح مع أرقام مختلفة. انظر إليه جيداً: سترسمه من الذاكرة في الواجب.', 'The same chart worked with different numbers. Look at it closely: you will redraw it from memory for homework.')), rounds === 1 ? 'ok' : 'gold');
      setup();
      if (rounds >= 2) ctx.done(chart);
    };
    const setup = () => {
      n.forEach(x => x.classList.remove('run'));
      const go5 = fn => h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: fn }, L('▶ شغّل المخطط', '▶ Run the chart')));
      if (!rounds) { ask.replaceChildren(h('p', { class: 'q-text' }, L('الأرقام: 7 و 12 و 5. شغّل المخطط وأجب عن أسئلته.', 'The numbers: 7, 12 and 5. Run the chart and answer its questions.')), go5(trace)); return; }
      const inps = [3, 9, 15].map((v, i) => h('input', { class: 'field l5-num', type: 'text', inputmode: 'numeric', maxlength: 2, dir: 'ltr', autocomplete: 'off', value: v, 'aria-label': 'ABC'[i] }));
      ask.replaceChildren(h('p', { class: 'q-text' }, L('اكتب ثلاثة أرقام من عندك (من 0 إلى 99):', 'Type three numbers of your own (0 to 99):')),
        h('div', { class: 'row l5-abc' }, inps.map((inp, i) => h('label', {}, h('b', {}, 'ABC'[i] + ' ='), inp))),
        go5(() => {
          const v = inps.map(x => l5Num(x.value));
          if (v.some(isNaN)) { Snd.play('bad'); say(msg, L('اكتب رقماً في كل خانة.', 'Type a number in every box.'), 'no'); return; }
          vals = v; trace();
        }));
    };
    root.append(chart, h('div', { class: 'l5-ctl' }, mem, ask, msg));
    paintMem(); setup();
  } });

/* ===== 10 · pseudocode: count down from 10, then launch ===== */
SCENES.push({ id: 'pseudo', star: true, name: ['الشيفرة الزائفة', 'Pseudocode'], mins: 8,
  notes: [
    ['الشيفرة الزائفة (pseudocode) كلام عادي مرتّب، ليست لغة برمجة. لا توجد فيها أخطاء إملائية تكسرها.', 'Pseudocode is ordinary words in order, not a programming language. No spelling mistake can break it.'],
    ['السطور المُزاحة تحت «كرّر» هي التي تتكرّر. إن وضع سطراً خارجها فدع الروبوت يريه النتيجة.', 'The lines indented under “Repeat” are the ones that repeat. If he leaves a line outside, let the robot show him the result.'],
    ['أجمل خطأ: أن ينسى «أنقص العدّاد». الروبوت يعدّ 10 و 10 و 10 بلا نهاية. اضحكا ثم اسأله: لماذا؟', 'The best mistake: forgetting “take 1 off”. The robot counts 10, 10, 10 for ever. Laugh, then ask him why.'],
    ['هنا التكرار والشرط معاً: «ما دام العدّاد أكبر من 0».', 'Repetition and a condition meet here: “while counter is more than 0”.'],
  ],
  render(root, ctx) {
    head(root, this, L('عدٌّ تنازلي… ثم انطلاق', 'A countdown… then launch'),
      [L('الشيفرة الزائفة ', 'Pseudocode '), h('b', { class: 'ltr gold' }, L('Pseudocode', 'الشيفرة الزائفة')), L(' خطوات الحل بكلام عادي، قبل أن نكتب الكود. رتّب السطور ليعدّ الروبوت من 10 إلى 1 ثم ينطلق الصاروخ.', ' is the steps of a solution in plain words, before we write the code. Order the lines so the robot counts from 10 down to 1 and then the rocket launches.')]);
    const LINES = {
      set: ['ضع العدّاد = 10', 'Set counter = 10'], loop: ['كرّر ما دام العدّاد أكبر من 0:', 'Repeat while counter is more than 0:'],
      show: ['اعرض العدّاد على الشاشة', 'Show counter on the screen'], dec: ['أنقص العدّاد 1', 'Take 1 off counter'], launch: ['اعرض «انطلاق!» 🚀', 'Show “Launch!” 🚀'],
    };
    const ids = Object.keys(LINES), seq = [], inLoop = id => id === 'show' || id === 'dec';
    let order = shuffle(ids);
    while (order.join() === ids.join()) order = shuffle(ids);
    let busy = false;
    const screen = h('div', { class: 'l5-count' }, '–'), rocket = h('div', { class: 'l5-rocket' }, '🚀'), memo = h('span', { class: 'chip' });
    const pad = h('div', { class: 'l5-pad' }, h('div', { class: 'l5-screen' }, h('small', {}, L('الشاشة', 'Screen')), screen), rocket, h('i', { class: 'l5-ground' }));
    const msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    const setMemo = v => { memo.textContent = L('📦 العدّاد = ', '📦 counter = ') + v; };
    /* the lines that sit right under “Repeat” are its body */
    const body = s => { const set = new Set(); for (let j = s.indexOf('loop') + 1; j > 0 && j < s.length && inLoop(s[j]); j++) set.add(j); return set; };
    /* run the lines literally and return what happened: set, show, dec, launch, undef (counter used before it has a value), inf (the repeat never ends) */
    const simulate = () => {
      const ev = [];
      let c = null;
      for (let i = 0; i < seq.length; i++) {
        const id = seq[i];
        if (id === 'set') { c = 10; ev.push({ i, t: 'set', c }); continue; }
        if (id === 'launch') { ev.push({ i, t: 'launch' }); return ev; }
        if (c == null) { ev.push({ i, t: 'undef' }); return ev; }
        if (id === 'show') ev.push({ i, t: 'show', c });
        else if (id === 'dec') ev.push({ i, t: 'dec', c: --c });
        else {
          let j = i + 1;
          while (j < seq.length && inLoop(seq[j])) j++;
          const inner = seq.slice(i + 1, j);
          for (let turns = 0; c > 0; turns++) {
            if (turns === 3 && !inner.includes('dec')) { ev.push({ i, t: 'inf' }); return ev; }
            inner.forEach((b, x) => ev.push(b === 'show' ? { i: i + 1 + x, t: 'show', c } : { i: i + 1 + x, t: 'dec', c: --c }));
            if (!inner.length) ev.push({ i, t: 'idle' });
          }
          i = j - 1;
        }
      }
      return ev;
    };
    const run = async () => {
      if (busy || seq.length < ids.length) return;
      busy = true; runBtn.disabled = true; msg.textContent = '';
      const ev = simulate(), rows = B.rows(), shown = [];
      rows.forEach(r => r.classList.remove('run', 'okd', 'bad'));
      rocket.classList.remove('go'); screen.textContent = '–'; setMemo('?'); l5Show(pad);
      let end = '';
      for (const e of ev) {
        rows.forEach((r, j) => r.classList.toggle('run', j === e.i));
        if (e.t === 'set' || e.t === 'dec') setMemo(e.c);
        if (e.t === 'show') { shown.push(e.c); screen.textContent = e.c; replay(screen, 'bump'); Snd.play('step'); }
        if (e.t === 'launch' || e.t === 'undef' || e.t === 'inf') { end = e.t; break; }
        await sleep(REDUCE ? 30 : e.t === 'show' ? 380 : e.t === 'dec' ? 170 : 600); if (!ctx.alive) return;
      }
      const won = end === 'launch' && shown.join() === '10,9,8,7,6,5,4,3,2,1', last = ev[ev.length - 1];
      if (end === 'launch') { screen.textContent = '🚀'; rocket.classList.add('go'); Snd.play('whoosh'); await sleep(REDUCE ? 80 : 1500); if (!ctx.alive) return; }
      rows.forEach(r => r.classList.remove('run'));
      busy = false; runBtn.disabled = false;
      if (won) {
        rows.forEach(r => r.classList.add('okd')); Snd.play('win'); FX.confetti(80);
        say(msg, L('من 10 إلى 1 ثم انطلاق! 🚀 لم تكتب كوداً حقيقياً، بل خطوات بكلام عادي.', '10 down to 1, then launch! 🚀 You wrote no real code, just steps in plain words.'), 'ok');
        fin.hidden = false; l5Show(fin);
        return;
      }
      if (last) rows[last.i].classList.add('bad');
      Snd.play('bad');
      const list = l5M(shown.length > 4 ? shown.slice(0, 3).join(' ') + ' … ' + shown[shown.length - 1] : shown.join(' ')), goal = l5M('10 9 8 … 1');
      say(msg, end === 'undef' ? L('توقّف الروبوت: «ما هو العدّاد؟ لم تعطني قيمته قبل هذا السطر».', 'The robot stopped: “What is counter? You gave it no value before this line.”')
        : end === 'inf' ? L('لا شيء تحت «كرّر» يُنقص العدّاد، فالروبوت لن يتوقف أبداً! انظر: أيّ السطور مُزاحة تحت «كرّر»؟', 'Nothing under “Repeat” makes counter smaller, so the robot would never stop! Look: which lines are indented under “Repeat”?')
        : !shown.length ? L('انطلق الصاروخ بلا عدّ! «انطلاق» جاء قبل أوانه.', 'The rocket left with no countdown! “Launch” came too early.')
        : L(`ظهر على الشاشة: ${list} ثم انطلاق. المطلوب: ${goal} ثم انطلاق. عدّل الترتيب وشغّل من جديد.`, `The screen showed: ${list}, then launch. Wanted: ${goal}, then launch. Fix the order and run again.`), 'no');
      l5Show(msg);       // the hint is under the launch pad, below a phone screen
      l5Later(ctx, () => { if (!busy) rocket.classList.remove('go'); }, 900);
    };
    const runBtn = h('button', { class: 'btn', type: 'button', disabled: true, onclick: run }, L('▶ شغّل', '▶ Run'));
    const B = l5Builder({ lines: LINES, pool: order, seq, busy: () => busy, body, change: () => { runBtn.disabled = seq.length < ids.length; } });
    fin.append(h('p', { class: 'q-text' }, L('ما كتبته اسمه شيفرة زائفة (pseudocode). ما هي؟', 'What you wrote is called pseudocode. What is it?')),
      options(shuffle([
        [L('خطوات الحل مكتوبة بكلام عادي قبل كتابة الكود', 'The steps of a solution in plain words, before writing the code'), true],
        [L('كود فيه أخطاء كثيرة', 'Code with many mistakes in it'), false],
        [L('رسم بالأشكال والأسهم', 'A drawing with shapes and arrows'), false],
      ]), (ok, el) => {
        if (!ok) { say(msg, L('تذكّر ما فعلته الآن: كتبت جملاً عادية، لا رسماً ولا كوداً. والرسم بالأشكال اسمه المخطط الانسيابي (flowchart).', 'Remember what you just did: you wrote ordinary sentences, not a drawing and not code. The drawing with shapes is the flowchart.'), 'no'); return; }
        say(msg, L('نعم. طريقتان نكتب بهما الخوارزمية قبل الكود: مخطط انسيابي بالرسم، وشيفرة زائفة بالكلام.', 'Yes. Two ways to write an algorithm before the code: a flowchart in drawings, and pseudocode in words.'), 'gold');
        ctx.done(el);
      }));
    setMemo('?');
    root.append(B.el, h('div', { class: 'row' }, runBtn, h('button', { class: 'btn ghost', type: 'button', onclick: () => { if (busy) return; seq.length = 0; B.draw(); runBtn.disabled = true; Snd.play('click'); } }, L('مسح', 'Clear')), memo), pad, msg, fin);
  } });

/* ===== 11 · trace: run it in your head ===== */
SCENES.push({ id: 'trace', star: true, name: ['نفّذ في رأسك', 'Run it in your head'], mins: 6,
  notes: [
    ['قاعدة البيت: توقّع ثم شغّل. لا يضغط «تحقّق» قبل أن يقول الرقم بصوته.', 'House rule: predict, then run. He does not press Check before saying the number aloud.'],
    ['إن أخطأ فدعه ينفّذ بإصبعه سطراً سطراً، ويقول قيمة الرقم بعد كل سطر.', 'If he slips, have him run it with his finger, line by line, saying the number’s value after every line.'],
    ['المسألة الأولى ستأتي في واجب المنصة كما هي تقريباً.', 'The first problem appears in the platform homework almost as it is.'],
    ['هذه المهارة اسمها التتبّع (trace)، وسنعود إليها كثيراً.', 'This skill is called tracing, and we will come back to it often.'],
  ],
  render(root, ctx) {
    head(root, this, L('أنت الروبوت الآن', 'Now you are the robot'), L('اقرأ الخطوات ونفّذها في رأسك حرفياً. اكتب الرقم الأخير، ثم نشغّلها لنتأكد.', 'Read the steps and run them in your head, literally. Type the final number, then we run them to check.'));
    const T = [
      { code: [[0, 'ابدأ بالرقم 3', 'Start with the number 3'], [0, 'كرّر مرتين:', 'Repeat twice:'], [1, 'اضرب الرقم في 2', 'multiply the number by 2']], chain: [3, '× 2', 6, '× 2', 12],
        hint: v => (v === 6 ? L('6 هو الرقم بعد مرة واحدة. التعليمة تقول: مرتين.', '6 is the number after one turn. The instruction says: twice.') : L('ببطء: المرة الأولى ' + l5M('3 × 2 = 6') + '. والمرة الثانية؟', 'Slowly: the first turn is 3 × 2 = 6. And the second?')) },
      { code: [[0, 'ابدأ بالرقم 5', 'Start with the number 5'], [0, 'كرّر ثلاث مرات:', 'Repeat three times:'], [1, 'أضف 2 إلى الرقم', 'add 2 to the number']], chain: [5, '+ 2', 7, '+ 2', 9, '+ 2', 11],
        hint: v => (v === 7 ? L('7 هو الرقم بعد مرة واحدة. بقيت مرتان.', '7 is the number after one turn. Two turns are left.') : L('المرة الأولى ' + l5M('5 + 2 = 7') + '. بقيت مرتان.', 'The first turn is 5 + 2 = 7. Two turns are left.')) },
      { code: [[0, 'ابدأ بالرقم 10', 'Start with the number 10'], [0, 'إذا كان الرقم أكبر من 8:', 'If the number is more than 8:'], [1, 'اطرح منه 4', 'take 4 off it'], [0, 'اضرب الرقم في 3', 'Multiply the number by 3']], chain: [10, '− 4', 6, '× 3', 18],
        hint: v => (v === 30 ? L('نسيت الشرط: 10 أكبر من 8، فالطرح يُنفَّذ قبل الضرب.', 'You skipped the condition: 10 is more than 8, so the subtraction runs before the multiplication.') : L('أولاً الشرط: هل 10 أكبر من 8؟ نعم، إذن ' + l5M('10 − 4 = 6') + '. ثم اضرب 6 في 3.', 'First the condition: is 10 more than 8? Yes, so 10 − 4 = 6. Then multiply 6 by 3.')) },
    ];
    let k = 0;
    const box = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' });
    const show = () => {
      const t = T[k], want = t.chain[t.chain.length - 1], chain = h('div', { class: 'l5-chain' });
      const next = h('button', { class: 'btn', type: 'button', hidden: true, onclick: () => { k++; msg.textContent = ''; show(); } }, L('المسألة التالية ▶', 'Next one ▶'));
      let solved = false;
      const row = l5NumRow(async (v, inp) => {
        if (solved) return;
        if (v !== want) { Snd.play('bad'); replay(inp, 'shake'); say(msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : t.hint(v), 'no'); return; }
        solved = true; inp.disabled = true; Snd.play('good');
        say(msg, L('صحيح! هكذا نفّذها الروبوت خطوة خطوة:', 'Correct! This is how the robot ran it, step by step:'), 'ok');
        for (let i = 0; i < t.chain.length; i++) {
          chain.append(h('span', { class: i % 2 ? 'l5-op' : 'l5-val' + (i === t.chain.length - 1 ? ' end' : '') }, t.chain[i]));
          if (!(i % 2)) Snd.play('step');
          await sleep(REDUCE ? 30 : 450); if (!ctx.alive) return;
        }
        FX.burst(...center(chain.lastChild), 12);
        if (k < T.length - 1) { next.hidden = false; return; }
        say(msg, L('نفّذت ثلاثة برامج في رأسك. هذا اسمه التتبّع (trace): به يكتشف المبرمج الخطأ قبل أن يشغّل الكود.', 'You ran three programs in your head. This is called tracing: it is how a programmer finds a mistake before running the code.'), 'gold');
        ctx.done(chain);
      });
      box.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + T.length),
        h('div', { class: 'l5-pcode' }, t.code.map(c => h('div', { class: c[0] ? 'l5-ind' : '' }, L(c[1], c[2])))),
        h('p', { class: 'q-text' }, L('ما الرقم في النهاية؟', 'What is the number at the end?')), row, chain, h('div', { class: 'row' }, next));
    };
    root.append(box, msg);
    show();
    extras(root, ['blockly', 'hoc']);
  } });
