/* ===== 11 · logical reasoning: a sure conclusion from known facts ===== */
SCENES.push({ id: 'logic', star: true, name: ['إذن…', 'So…'], mins: 5,
  notes: [
    ['الاستدلال المنطقي (logical reasoning): نصل إلى نتيجة أكيدة من حقائق نعرفها، بلا تخمين.', 'Logical reasoning: we reach a sure conclusion from facts we know, without guessing.'],
    ['اطلب منه أن يقول كلمة «إذن» بصوته قبل كل جواب.', 'Have him say the word “so” aloud before each answer.'],
    ['السؤال الثالث فخّ مقصود: أحياناً الجواب الصحيح هو «لا نستطيع أن نعرف».', 'The third question is a deliberate trap: sometimes the right answer is “we cannot know”.'],
    ['استخدمه قبل قليل: «ياسر بعد سعد، إذن النصف الأول لا نحتاجه». هذا استدلال منطقي.', 'He used it a moment ago: “Yasser is after Saad, so we do not need the first half.” That is logical reasoning.'],
  ],
  render(root, ctx) {
    head(root, this, L('من حقيقتين إلى نتيجة أكيدة', 'From two facts to a sure conclusion'),
      [L('الاستدلال المنطقي ', 'Logical reasoning '), h('b', { class: 'ltr gold' }, L('logical reasoning', 'الاستدلال المنطقي')), L(': نصل إلى نتيجة أكيدة من حقائق نعرفها، بلا تخمين. اقرأ الحقيقتين ثم قل: إذن…', ': we reach a sure conclusion from facts we know, without guessing. Read the two facts, then say: so…')]);
    const facts = (a, b, q) => h('span', { class: 'l9-facts' }, h('span', {}, '① ' + L(...a)), h('span', {}, '② ' + L(...b)), h('b', {}, L(...q)));
    const QS = [
      { q: facts(['كل طلاب الدبلوم يدرسون مادة HTML.', 'Every diploma student studies the HTML course.'], ['مازن طالب دبلوم.', 'Mazen is a diploma student.'], ['إذن:', 'So:']),
        opts: [[L('مازن يدرس مادة HTML', 'Mazen studies the HTML course'), true], [L('مازن لا يدرس مادة HTML', 'Mazen does not study the HTML course'), false], [L('لا نستطيع أن نعرف', 'We cannot know'), false]],
        ok: L('نتيجة أكيدة: القاعدة تشمل كل الطلاب، ومازن واحد منهم.', 'A sure conclusion: the rule covers every student, and Mazen is one of them.'),
        no: L('القاعدة تقول «كل». هل مازن داخل هذه «الكل»؟', 'The rule says “every”. Is Mazen inside that “every”?') },
      { q: facts(['في القائمة المرتّبة: «ياسر» يأتي بعد «سعد».', 'In the sorted list: “Yasser” comes after “Saad”.'], ['«أنس» يأتي قبل «سعد».', '“Anas” comes before “Saad”.'], ['إذن:', 'So:']),
        opts: [[L('«ياسر» يأتي بعد «أنس»', '“Yasser” comes after “Anas”'), true], [L('«أنس» يأتي بعد «ياسر»', '“Anas” comes after “Yasser”'), false], [L('لا نستطيع أن نعرف', 'We cannot know'), false]],
        ok: L('صحيح: أنس ثم سعد ثم ياسر. هكذا تركت نصف القائمة بلا قراءة.', 'Correct: Anas, then Saad, then Yasser. That is how you dropped half the list without reading it.'),
        no: L('رتّب الثلاثة في رأسك: من قبل «سعد»؟ ومن بعده؟', 'Line the three up in your head: who is before “Saad”? Who is after?') },
      { q: facts(['كل طلاب الدبلوم عندهم حساب جامعي.', 'Every diploma student has a university account.'], ['خالد عنده حساب جامعي.', 'Khalid has a university account.'], ['هل خالد طالب دبلوم بالتأكيد؟', 'Is Khalid a diploma student for sure?']),
        opts: [[L('لا نستطيع أن نعرف: قد يكون موظفاً أو طالباً في قسم آخر', 'We cannot know: he may be a member of staff or a student in another department'), true], [L('نعم، بالتأكيد', 'Yes, for sure'), false], [L('لا، بالتأكيد', 'No, for sure'), false]],
        ok: L('أحسنت. القاعدة لم تقل إن الحساب للطلاب فقط. الاستدلال المنطقي لا يخمّن.', 'Well done. The rule never said the account is only for students. Logical reasoning does not guess.'),
        no: L('القاعدة تقول: كل طالب عنده حساب. هل قالت: كل من عنده حساب طالب دبلوم؟', 'The rule says: every student has an account. Did it say: everyone with an account is a diploma student?') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('هذا هو الاستدلال المنطقي (logical reasoning): نتيجة أكيدة من حقائق نعرفها. وإذا لم تكفِ الحقائق نقول: لا نعرف.', 'That is logical reasoning: a sure conclusion from facts we know. And when the facts are not enough we say: we do not know.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 12 · which tool is this? eight moments from an ordinary day ===== */
SCENES.push({ id: 'which', star: true, name: ['أيّ أداة؟', 'Which tool?'], mins: 6,
  notes: [
    ['هذه المحطة تمرين على واجب «مثال من يومك لكل أداة». دعه يقرأ البطاقة بصوته ثم يختار.', 'This station rehearses the “an example from your day for each tool” homework. Let him read the card aloud, then choose.'],
    ['يقرأ اسم الأداة بالإنجليزية بصوت مسموع عند كل ضغطة.', 'He reads the tool’s English name aloud at every tap.'],
    ['بعد المحطة اسأله: أعطني مثالاً من يومك أنت لكل أداة. هذا هو السؤال المكتوب في الواجب.', 'After the station ask: give me an example from your own day for each tool. That is the written homework question.'],
  ],
  render(root, ctx) {
    head(root, this, L('أيّ أداة استخدمت؟', 'Which tool did you use?'), L('ثماني لحظات من يوم عادي. اقرأ البطاقة واضغط الأداة التي تراها فيها.', 'Eight moments from an ordinary day. Read the card and tap the tool you see in it.'));
    const HINT = {
      l9a: ['هنا مهمة كبيرة قُسّمت إلى مهام أصغر.', 'Here a big job was broken into smaller jobs.'], l9b: ['هنا شيء يتكرر، ومنه تعرف ما سيأتي.', 'Here something repeats, and from it you know what is coming.'],
      l9c: ['هنا أبقينا المهم فقط وأهملنا الباقي.', 'Here we kept only what matters and left out the rest.'], l9g: ['هنا خطوات مرتبة تُنفَّذ واحدة بعد واحدة.', 'Here are ordered steps, done one after another.'],
    };
    sortGame(root, ctx, {
      cls: 'l9-four',
      bins: {
        l9a: ['التفكيك', 'decomposition', 'تقسيم المهمة الكبيرة', 'breaking the big job up'], l9b: ['التعرّف على النمط', 'pattern recognition', 'القاعدة التي تتكرر', 'the rule that repeats'],
        l9c: ['التجريد', 'abstraction', 'نُبقي المهم ونهمل الباقي', 'keep what matters'], l9g: ['الخوارزمية', 'algorithm', 'خطوات مرتبة ودقيقة', 'exact steps in order'],
      },
      items: [
        ['🧹', 'تنظيف البيت: قسّمته إلى غرف، وكل غرفة وحدها', 'Cleaning the house: you split it into rooms, one room at a time', 'l9a'],
        ['📚', 'مذاكرة مادة كاملة: قسّمتها إلى فصول صغيرة', 'Revising a whole course: you split it into small chapters', 'l9a'],
        ['🚗', 'كل خميس زحمة بعد العصر، فتخرج مبكراً', 'Every Thursday the roads jam after mid-afternoon, so you leave early', 'l9b'],
        ['📱', 'فاتورة الجوال تأتي أول كل شهر، فتنتظرها', 'The phone bill comes at the start of every month, so you expect it', 'l9b'],
        ['🧭', 'تصف الطريق لصديقك: «يمين عند المسجد»، ولا تذكر لون البيوت', 'You give a friend directions: “right at the mosque”, and never mention the colour of the houses', 'l9c'],
        ['🔋', 'أيقونة البطارية تريك النسبة فقط، لا ما يحدث داخل البطارية', 'The battery icon shows only the percentage, not what happens inside the battery', 'l9c'],
        ['🍚', 'طريقة عمل الكبسة: خطوات مرتبة، واحدة بعد واحدة', 'The kabsa recipe: ordered steps, one after another', 'l9g'],
        ['🪑', 'تعليمات تركيب الطاولة: خطوات مرقّمة بالترتيب', 'The instructions for building the table: numbered steps in order', 'l9g'],
      ],
      hint: it => L(...HINT[it[3]]),
      end: (card, msg) => {
        say(msg, L('الأدوات الأربع موجودة في يومك قبل أن تكتب أي كود. واجبك: مثال من يومك أنت لكل أداة.', 'The four tools are in your day before you write any code. Your homework: an example from your own day for each tool.'), 'gold');
        ctx.done(card);
      },
    });
  } });

/* ===== 13 · alone: a new problem, from the table to the algorithm ===== */
SCENES.push({ id: 'alone', star: true, name: ['🚩 وحدك', '🚩 On your own'], mins: 10,
  notes: [
    ['هذه المحطة يحلّها وحده. اسكت: لا تلميح ولا إشارة بالعين. التلميح الوحيد هو ما يظهر على الشاشة.', 'He solves this station alone. Stay silent: no hints, not even with your eyes. The only hint is what shows on the screen.'],
    ['نجمة الدرس على المنصة تُمنح إذا ملأ جدول المدخلات والمعالجة والمخرجات وحده، وقال أيّ أداة يستخدم في كل خطوة.', 'The platform star is earned if he fills the input, process, output table alone and says which tool he is using at each step.'],
    ['اطلب منه أن يقول اسم الأداة بصوته قبل أن يضغط جوابها.', 'Have him say the tool’s name aloud before he taps its answer.'],
    ['إن احتاج مساعدة فلا بأس: النجمة تنتظره في بداية الدرس القادم.', 'If he needed help, fine: the star waits for the start of next lesson.'],
  ],
  render(root, ctx) {
    head(root, this, L('مسألة جديدة، وأنت وحدك', 'A new problem, on your own'), L('ثلاث خطوات والأستاذ صامت: الجدول، ثم الأدوات، ثم الخوارزمية.', 'Three steps while your tutor stays silent: the table, then the tools, then the algorithm.'));
    const tabs = h('div', { class: 'tabs' }), pane = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' });
    const NAMES = [['الجدول', 'The table'], ['الأدوات', 'The tools'], ['الخوارزمية', 'The algorithm']];
    const stage = k => { tabs.replaceChildren(...NAMES.map((n, i) => h('span', { class: 'tab' + (i === k ? ' on' : '') }, (i < k ? '✓ ' : '') + (i + 1) + ' · ' + L(...n)))); msg.textContent = ''; };
    /* step 3: put the five steps in order by tapping the next one */
    const s3 = () => {
      stage(2);
      const ST = [['افتح تطبيق التذاكر.', 'Open the tickets app.'], ['اختر المباراة.', 'Choose the match.'], ['اختر المقعد.', 'Choose the seat.'], ['ادفع ثمن التذكرة.', 'Pay for the ticket.'], ['احفظ التذكرة التي ظهرت على الشاشة.', 'Save the ticket that appears on the screen.']];
      let k = 0;
      const prog = h('div', { class: 'steps prog-list way l9-order' }), pool = h('div', { class: 'steps l9-pool' }, shuffle(ST.map((s, i) => i)).map(i => h('button', { class: 'step', type: 'button', onclick: e => {
        const b = e.currentTarget;
        if (i !== k) { replay(b, 'shake'); Snd.play('bad'); say(msg, L('ليس الآن: قبلها خطوة أخرى. اسأل نفسك: ماذا يجب أن يحدث أولاً؟', 'Not yet: another step comes before it. Ask yourself: what has to happen first?'), 'no'); return; }
        b.remove(); prog.append(h('div', { class: 'step okd' }, h('span', {}, L(...ST[i])))); Snd.play('good'); k++;
        if (k < ST.length) { say(msg, L(`الخطوة ${k} في مكانها.`, `Step ${k} is in place.`), 'ok'); return; }
        stage(3); pool.hidden = true; Snd.play('win'); FX.confetti(90);
        say(msg, L('خمس خطوات مرتبة ودقيقة: هذه خوارزمية (algorithm). بدأت بالجدول، واستخدمت الأدوات الأربع، وكل ذلك وحدك.', 'Five exact steps in order: that is an algorithm. You started with the table and used all four tools, all on your own.'), 'gold');
        ctx.done(prog);
      } }, h('span', {}, L(...ST[i])))));
      pane.replaceChildren(h('p', { class: 'mission' }, L('رتّب خطوات الحجز: اضغط الخطوة الأولى، ثم الثانية، حتى الخامسة.', 'Put the booking steps in order: tap the first step, then the second, up to the fifth.')), prog, pool);
    };
    /* step 2: name the tool behind each move */
    const s2 = () => {
      stage(1);
      const card = h('div', { class: 'panel q-card' });
      pane.replaceChildren(card);
      runQuiz(ctx, card, msg, [
        { q: L('قسّمت «احجز تذكرة» إلى: اختر المباراة، اختر المقعد، ادفع. أيّ أداة استخدمت؟', 'You broke “book a ticket” into: choose the match, choose the seat, pay. Which tool did you use?'), opts: l9Tools(0),
          no: L('مهمة كبيرة صارت مهام أصغر. ما اسم ذلك؟', 'A big job became smaller jobs. What is that called?') },
        { q: L('لاحظت أن حجز تذكرة مباراة يشبه حجز تذكرة طيران: تختار، ثم تختار المقعد، ثم تدفع. أيّ أداة؟', 'You noticed that booking a match ticket is like booking a plane ticket: you choose, then pick a seat, then pay. Which tool?'), opts: l9Tools(1),
          no: L('رأيت القاعدة نفسها تتكرر في مسألتين. ما اسم ذلك؟', 'You saw the same rule repeat in two problems. What is that called?') },
        { q: L('في الجدول لم تكتب لون قميص الفريق، لأنه لا يغيّر الحجز. أيّ أداة؟', 'In the table you did not write the colour of the team’s shirt, because it does not change the booking. Which tool?'), opts: l9Tools(2, [1, 2, 3]),
          no: L('أبقيت المهم وأهملت تفصيلاً لا يغيّر النتيجة. ما اسم ذلك؟', 'You kept what matters and left out a detail that does not change the result. What is that called?') },
      ], () => l9Later(ctx, s3, 1300));
    };
    /* step 1: the input, process, output table */
    stage(0);
    pane.replaceChildren(l9Ipo({ title: ['احجز تذكرة مباراة من تطبيق 🎟️', 'Book a match ticket with an app 🎟️'], items: [
      ['المباراة التي اخترتها وعدد التذاكر', 'The match you chose and the number of tickets', 'in'], ['بيانات الدفع', 'The payment details', 'in'],
      ['يتحقق أن المقاعد متاحة', 'It checks that the seats are free', 'proc'], ['يخصم ثمن التذكرة', 'It takes the ticket price', 'proc'],
      ['التذكرة على شاشة الجوال', 'The ticket on the phone screen', 'out'], ['رسالة تأكيد الحجز', 'The booking confirmation message', 'out'],
    ] }, msg, () => l9Later(ctx, s2, 1500)));
    root.append(tabs, pane, msg);
  } });

/* ===== 14 · dictionary, 15 · teach-back, 16 · finale ===== */
dictStation({ title: ['إحدى عشرة كلمة صارت لك', 'Eleven words are now yours'], terms: [
  ['problem', 'مشكلة، مسألة', 'ما نريد حلّه', 'What we want solved'],
  ['solution', 'حلّ', 'طريقة حلّ المشكلة', 'The way to solve the problem'],
  ['input', 'مدخلات', 'ما يدخل', 'What goes in'],
  ['process', 'معالجة', 'ما يحدث في الداخل', 'What happens inside'],
  ['output', 'مخرجات', 'ما يخرج في النهاية', 'What comes out at the end'],
  ['sub-problem', 'مشكلة فرعية', 'مهمة أصغر داخل المهمة الكبيرة', 'A smaller job inside the big job'],
  ['model', 'نموذج', 'صورة مبسّطة للواقع', 'A simplified picture of reality'],
  ['generalise', 'التعميم', 'حلّ واحد لمسائل متشابهة', 'One solution for similar problems'],
  ['efficiency', 'الكفاءة', 'الحلّ بأقل خطوات', 'The solution with the fewest steps'],
  ['evaluate', 'تقييم الحل', 'هل هو صحيح وسريع؟', 'Is it correct and fast?'],
  ['logical reasoning', 'الاستدلال المنطقي', 'نتيجة أكيدة من حقائق نعرفها', 'A sure conclusion from facts we know'],
] });

teachStation({
  qs: [
    [['لماذا خريطة المترو أنفع للراكب من صورة القمر الصناعي؟ وما اسم هذه الأداة؟', 'Why is the metro map more useful to a rider than the satellite photo? And what is this tool called?'], ['لأنها أهملت المباني والشوارع والمسافات الحقيقية، وأبقت الخطوط والمحطات فقط. هذا هو التجريد `abstraction`، والنتيجة نموذج `model`.', 'Because it left out the buildings, the streets and the real distances, and kept only the lines and the stations. That is `abstraction`, and the result is a `model`.']],
    [['تبحث عن اسم في قائمة مرتّبة فيها 32 اسماً. لماذا «افتح في المنتصف» أكفأ من القراءة واحداً واحداً؟', 'You are looking for a name in a sorted list of 32 names. Why is “open in the middle” more efficient than reading one by one?'], ['واحداً واحداً قد تحتاج 32 نظرة. في المنتصف تترك نصف القائمة كل مرة: 32 ثم 16 ثم 8 ثم 4 ثم 2 ثم 1، أي 5 تقسيمات فقط. هذه هي الكفاءة `efficiency`: الحلّ بأقل خطوات.', 'One by one can take 32 looks. In the middle you drop half the list each time: 32, 16, 8, 4, 2, 1, so only 5 splits. That is `efficiency`: the solution with the fewest steps.']],
  ],
  sents: ['A metro map is a model.', 'Input, then process, then output.', 'I break a big problem into small ones.'],
});

finaleStation({
  title: ['الأدوات الأربع في يدك يا مازن', 'The four tools are in your hands, Mazen'],
  shape: ['هذه كوكبة اليوم: شجرة تفكيك 🌳. المهمة الكبيرة فوق، والمهام الأصغر تحتها.', 'This is today’s constellation: a decomposition tree 🌳. The big job on top, the smaller jobs under it.'],
  certK: ['✦ الدرس التاسع: أدوات التفكير الأربع ✦', '✦ Lesson nine: the four thinking tools ✦'],
  cert: ['رسم شجرة تفكيك، ووجد القاعدة في خمسة أنماط، وصنع نموذجاً، وملأ جدول المدخلات والمعالجة والمخرجات وحده.', 'drew a decomposition tree, found the rule in five patterns, made a model, and filled the input, process, output table on his own.'],
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن. تُصحَّح فوراً وترى درجتك من 21.', '15 questions you solve on Mazen’s platform. They are marked at once and you see your score out of 21.']],
    ['✍️', ['أربعة أمثلة من يومك', 'Four examples from your day'], ['ابحث في يومك عن مثال حقيقي واحد لكل أداة من الأدوات الأربع (`decomposition`، `pattern recognition`، `abstraction`، `algorithm`). اكتب كل مثال بالعربية ومعه الاسم الإنجليزي للأداة.', 'Find one real example in your day for each of the four tools (`decomposition`, `pattern recognition`, `abstraction`, `algorithm`). Write each example in Arabic with the tool’s English name.']],
    ['📷', ['جدول وشجرة · على ورقة', 'A table and a tree · on paper'], ['على ورقة، لمسألة «اطلب طعاماً من تطبيق»: ارسم جدول المدخلات والمعالجة والمخرجات (`input, process, output`)، ثم ارسم شجرة التفكيك (`decomposition tree`): المهمة الكبيرة فوق والمهام الأصغر تحتها. صوّر الورقة وارفعها في السؤال الأخير.', 'On paper, for the problem “order food with an app”: draw the input, process, output table, then draw the decomposition tree: the big job on top and the smaller jobs under it. Photograph the sheet and upload it in the last question.']],
  ],
  next: ['في المرة القادمة: الشيفرة الزائفة والمخططات الانسيابية التي تقرّر وتكرّر.', 'Next time: pseudocode and flowcharts that decide and repeat.'],
  notes: [
    ['نجمة الدرس التاسع على المنصة تُمنح إذا ملأ جدول المدخلات والمعالجة والمخرجات وحده في محطة «وحدك»، وقال أيّ أداة يستخدم في كل خطوة.', 'Star 9 on the platform is earned if he filled the input, process, output table alone at the “On your own” station and said which tool he was using at each step.'],
    ['ذكّره بالورقة: جدول وشجرة تفكيك لمسألة «اطلب طعاماً من تطبيق»، ويرفع صورتها في السؤال الأخير من الواجب.', 'Remind him of the paper task: a table and a decomposition tree for “order food with an app”, with a photo uploaded in the last homework question.'],
    ['السؤال المكتوب: مثال من يومه لكل أداة، بالعربية ومعه الاسم الإنجليزي.', 'The written question: an example from his day for each tool, in Arabic with the English name.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس العاشر.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 10.'],
  ],
});
