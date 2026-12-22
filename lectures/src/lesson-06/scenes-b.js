/* ===== 6 · licences: paid, freeware, trial, open source ===== */
SCENES.push({ id: 'licence', star: true, name: ['رخصة الاستخدام', 'The licence'], mins: 6,
  notes: [
    ['الرخصة ليست البرنامج: هي الشروط. اسأله: هل يُسمح لك أن تنسخ كل برنامج مجاني وتغيّره؟', 'A licence is not the program: it is the terms. Ask him: may you copy and change every free program?'],
    ['الفرق الذي يجب أن يبقى: المجاني (freeware) لا تدفع ثمنه، ومفتوح المصدر (open source) كوده متاح للجميع.', 'The difference that must stay: freeware costs no money, and open source means its code is open to everyone.'],
    ['VS Code و Linux و Firefox سيقابلها من جديد. كلها مفتوحة المصدر.', 'He will meet VS Code, Linux and Firefox again. All of them are open source.'],
  ],
  render(root, ctx) {
    head(root, this, L('هل تدفع؟ وهل ترى الكود؟', 'Do you pay? Can you see the code?'),
      [L('رخصة الاستخدام ', 'A licence '), h('b', { class: 'ltr gold' }, L('Licence', 'رخصة الاستخدام')), L(': شروط استخدام البرنامج. لها أربعة أنواع. ضع كل برنامج في نوع رخصته.', ' is the terms for using a program. There are four kinds. Put each program in its kind.')]);
    const fin = h('div', { class: 'film-quiz', hidden: true });
    sortGame(root, ctx, {
      cls: 'l6-four',
      bins: {
        l6paid: ['مدفوع', 'Paid', 'تشتريه بالمال', 'You buy it'],
        l6free: ['برنامج مجاني', 'Freeware', 'بلا مال، وكوده مغلق', 'No money, closed code'],
        l6trial: ['تجريبي', 'Trial', 'مجاني أياماً ثم تدفع', 'Free for days, then you pay'],
        l6open: ['مفتوح المصدر', 'Open source', 'كوده متاح للجميع', 'Its code is open to all'],
      },
      /* the last two fields are the hint for a wrong bin */
      items: [
        ['🪟', 'Windows', 'Windows', 'l6paid', 'تشتري رخصته بالمال، وكوده مغلق.', 'You buy its licence with money, and its code is closed.'],
        ['🎮', 'لعبة سعرها 250 ريالاً', 'A game that costs 250 riyals', 'l6paid', 'لها سعر: لا تلعبها حتى تدفع.', 'It has a price: you cannot play until you pay.'],
        ['🌐', 'Chrome', 'Chrome', 'l6free', 'لا تدفع ثمنه، لكن كوده ليس متاحاً للجميع.', 'You pay nothing for it, but its code is not open to everyone.'],
        ['🧩', 'VS Code', 'VS Code', 'l6open', 'مجاني، وكوده الأساسي منشور على الإنترنت لمن يريد أن يقرأه.', 'It is free, and its core code is published online for anyone to read.'],
        ['🐧', 'Linux', 'Linux', 'l6open', 'نظام تشغيل كوده متاح للجميع، ويطوّره الناس معاً.', 'An operating system whose code is open to everyone, built by people together.'],
        ['🦊', 'Firefox', 'Firefox', 'l6open', 'متصفح كوده متاح للجميع.', 'A browser whose code is open to everyone.'],
        ['⏳', 'برنامج يقول: جرّبه 30 يوماً ثم ادفع', 'A program that says: try it for 30 days, then pay', 'l6trial', 'مجاني لأيام معدودة فقط، وبعدها تدفع.', 'It is free for a set number of days only, then you pay.'],
      ],
      yes: it => L('صحيح! ', 'Correct! ') + L(it[4], it[5]),
      hint: it => L(it[4], it[5]),
      end: (card, msg) => {
        fin.hidden = false;
        fin.replaceChildren(h('p', { class: 'q-text' }, L('برنامج مفتوح المصدر (open source) معناه:', 'An open source program (مفتوح المصدر) means:')),
          options(shuffle([[L('كوده متاح للجميع', 'Its code is open to everyone'), true], [L('لا يعمل إلا مع الإنترنت', 'It only works with the internet'), false], [L('تدفع ثمنه كل شهر', 'You pay for it every month'), false]]), (ok, el) => {
            if (!ok) { say(msg, L('انظر إلى الكلمتين: open مفتوح، و source المصدر، أي الكود.', 'Look at the two words: open, and source, meaning the code.'), 'no'); return; }
            say(msg, L('نعم: مفتوح المصدر (open source) كوده متاح للجميع. والبرنامج المجاني (freeware) لا تدفع ثمنه، لكن كوده مغلق.', 'Yes: open source means its code is open to everyone. Freeware costs no money, but its code is closed.'), 'gold');
            ctx.done(el);
          }));
        l6Show(fin);
      },
    });
    root.append(fin);
  } });

/* ===== 7 · devices: input, output, both, storage ===== */
SCENES.push({ id: 'devices', star: true, name: ['إدخال أم إخراج؟', 'Input or output?'], mins: 7,
  notes: [
    ['سؤال الفرز: هل أعطي به الحاسوب شيئاً (إدخال)، أم يعطيني هو النتيجة (إخراج)؟', 'The sorting question: do I give the computer something with it (input), or does it give me the result (output)?'],
    ['شاشة اللمس هي البطاقة الأخيرة عمداً: جواله الذي في يده يُدخل ويُخرج معاً.', 'The touch screen is the last card on purpose: the phone in his hand takes input and gives output at once.'],
    ['يقرأ الاسم الإنجليزي لكل جهاز بصوت مسموع: keyboard، printer، microphone…', 'He reads each device’s English name aloud: keyboard, printer, microphone…'],
  ],
  render(root, ctx) {
    head(root, this, L('ماذا يدخل، وماذا يخرج؟', 'What goes in, and what comes out?'),
      [L('جهاز الإدخال ', 'An input device '), h('b', { class: 'ltr gold' }, L('Input device', 'جهاز إدخال')), L(' تعطي به الحاسوب شيئاً. جهاز الإخراج ', ' is how you give the computer something. An output device '), h('b', { class: 'ltr gold' }, L('Output device', 'جهاز إخراج')), L(' يعطيك به الحاسوب النتيجة. ضع كل جهاز في نوعه.', ' is how the computer gives you the result. Put each device in its kind.')]);
    const HINT = {
      l6in: L('بهذا تعطي أنت الحاسوب شيئاً: حرفاً، حركة، صوتاً أو صورة.', 'With this one you give the computer something: a letter, a movement, a sound or a picture.'),
      l6out: L('بهذا يعطيك الحاسوب النتيجة: صورة، صوتاً أو ورقة.', 'With this one the computer gives you the result: a picture, a sound or a sheet of paper.'),
      l6both: L('تلمسها فتُدخل، وتعرض لك الصورة فتُخرج. الاثنان معاً.', 'You touch it, so it takes input; it shows you the picture, so it gives output. Both.'),
      l6st: L('هذا لا يُدخل ولا يُخرج: يحفظ الملفات.', 'This one neither takes input nor gives output: it keeps the files.'),
    };
    sortGame(root, ctx, {
      cls: 'l6-four',
      bins: {
        l6in: ['جهاز إدخال', 'Input device', 'منك إلى الحاسوب', 'From you to the computer'],
        l6out: ['جهاز إخراج', 'Output device', 'من الحاسوب إليك', 'From the computer to you'],
        l6both: ['إدخال وإخراج معاً', 'Input and output', 'الاثنان معاً', 'Both at once'],
        l6st: ['تخزين', 'Storage', 'يحفظ الملفات', 'Keeps the files'],
      },
      items: [
        ['⌨️', 'لوحة المفاتيح (keyboard)', 'Keyboard (لوحة المفاتيح)', 'l6in'],
        ['🖱️', 'الفأرة (mouse)', 'Mouse (الفأرة)', 'l6in'],
        ['🎤', 'الميكروفون (microphone)', 'Microphone (الميكروفون)', 'l6in'],
        ['📷', 'الكاميرا (camera)', 'Camera (الكاميرا)', 'l6in'],
        ['🖥️', 'الشاشة (screen)', 'Screen (الشاشة)', 'l6out'],
        ['🔊', 'السمّاعة (speaker)', 'Speaker (السمّاعة)', 'l6out'],
        ['🖨️', 'الطابعة (printer)', 'Printer (الطابعة)', 'l6out'],
        ['💽', 'القرص الصلب (hard disk)', 'Hard disk (القرص الصلب)', 'l6st'],
        ['💾', 'الفلاشة (USB stick)', 'USB stick (الفلاشة)', 'l6st'],
      ],
      last: [['📱', 'شاشة اللمس (touch screen)', 'Touch screen (شاشة اللمس)', 'l6both']],
      hint: it => HINT[it[3]],
      end: (card, msg) => {
        say(msg, L('عشرة أجهزة في مكانها. وجوالك الذي في يدك: شاشة اللمس (touch screen) تُدخل وتُخرج معاً.', 'Ten devices in place. And the phone in your hand: its touch screen takes input and gives output at once.'), 'gold');
        ctx.done(card);
      },
    });
  } });

/* ===== 8 · peripherals and ports: USB and HDMI ===== */
SCENES.push({ id: 'ports', star: true, name: ['المنافذ', 'The ports'], mins: 6,
  notes: [
    ['إن كان في الغرفة تلفاز أو شاحن فأره المنفذ الحقيقي: هذا HDMI وهذا USB.', 'If there is a TV or a charger in the room, show him the real port: this is HDMI and this is USB.'],
    ['القاعدة البسيطة لليوم: ما يعرض صورة يوصَّل بمنفذ HDMI، وأغلب الباقي بمنفذ USB.', 'Today’s simple rule: what shows a picture goes into HDMI, and most of the rest into USB.'],
    ['كلمة peripheral ثقيلة. قلها ببساطة: أي جهاز توصّله بالحاسوب.', 'The word peripheral is heavy. Say it simply: any device you plug into the computer.'],
  ],
  render(root, ctx) {
    head(root, this, L('أين أوصّل هذا؟', 'Where do I plug this in?'),
      [L('الجهاز الطرفي ', 'A peripheral '), h('b', { class: 'ltr gold' }, L('Peripheral', 'جهاز طرفي')), L(' جهاز يُوصَل بالحاسوب. والمنفذ ', ' is a device you plug into the computer. A port '), h('b', { class: 'ltr gold' }, L('Port', 'منفذ توصيل')), L(' هو الفتحة التي توصّله بها. اضغط المنفذ الصحيح لكل جهاز.', ' is the socket you plug it into. Tap the right port for each device.')]);
    /* [icon, ar, en, port] */
    const D = [
      ['🖱️', 'فأرة بسلك', 'A wired mouse', 'usb'], ['📺', 'تلفاز تعرض عليه الشاشة', 'A TV to show the screen on', 'hdmi'], ['💾', 'فلاشة', 'A USB stick', 'usb'],
      ['📽️', 'جهاز عرض (بروجكتر)', 'A projector', 'hdmi'], ['⌨️', 'لوحة مفاتيح بسلك', 'A wired keyboard', 'usb'],
    ];
    const HINT = {
      usb: L('هذا ليس شاشة. الفأرة ولوحة المفاتيح والفلاشة توصَّل بمنفذ USB.', 'This is not a screen. A mouse, a keyboard and a USB stick go into the USB port.'),
      hdmi: L('هذا يعرض صورة. التلفاز والشاشات وأجهزة العرض توصَّل بمنفذ HDMI: ينقل الصورة والصوت.', 'This one shows a picture. TVs, screens and projectors go into the HDMI port: it carries picture and sound.'),
    };
    let k = 0;
    const card = h('div', { class: 'sort-card l6-plug' }), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    const slot = { usb: h('span', { class: 'bin-items' }), hdmi: h('span', { class: 'bin-items' }) };
    const show = () => {
      if (k >= D.length) {
        card.replaceChildren(h('i', {}, '✅'), h('span', {}, L('كل جهاز في منفذه.', 'Every device is in its port.')));
        fin.hidden = false; l6Show(fin); return;
      }
      card.replaceChildren(h('i', {}, D[k][0]), h('span', {}, L(D[k][1], D[k][2]), h('small', {}, ` ${k + 1} / ${D.length}`)));
      replay(card, 'in');
    };
    const port = (id, name) => h('button', { class: 'l6-port l6-' + id, type: 'button', 'data-port': id, onclick: e => {
      if (k >= D.length) return;
      const b = e.currentTarget;
      if (D[k][3] !== id) { replay(b, 'shake'); Snd.play('bad'); say(msg, HINT[D[k][3]], 'no'); return; }
      slot[id].append(h('span', {}, D[k][0])); Snd.play('good'); FX.burst(...center(b), 12);
      say(msg, L('صحيح! منفذ ', 'Correct! The ') + name + L('.', ' port.'), 'ok');
      k++; show();
    } }, h('i'), h('b', { class: 'ltr' }, name), h('small', {}, L('منفذ ' + name, name + ' port')), slot[id]);
    fin.append(h('p', { class: 'q-text' }, L('تعلّمنا منفذين: الأول USB، والثاني يبدأ بحرف H. اكتب اسم الثاني بالحروف الإنجليزية.', 'We learned two ports: the first is USB, and the second starts with the letter H. Type the second one’s name in English letters.')),
      l6Type({ max: 8 }, (v, inp) => {
        if (inp.disabled) return;
        if (v !== 'hdmi') { Snd.play('bad'); replay(inp, 'shake'); say(msg, v ? L('ليس تماماً. أربعة حروف مكتوبة على المنفذ الثاني في الرسم.', 'Not quite. Four letters, written on the second port in the drawing.') : L('اكتب الاسم في الخانة.', 'Type the name in the box.'), 'no'); return; }
        inp.disabled = true; inp.value = 'HDMI'; Snd.play('good');
        say(msg, L('نعم: HDMI. وكل ما وصّلته اليوم اسمه جهاز طرفي (peripheral): جهاز يُوصَل بالحاسوب من منفذ (port).', 'Yes: HDMI. And everything you plugged in today is a peripheral: a device plugged into the computer through a port.'), 'gold');
        ctx.done(inp);
      }));
    root.append(card, h('div', { class: 'l6-laptop' }, h('span', { class: 'hint' }, L('💻 جانب الحاسوب المحمول', '💻 The side of the laptop')), h('div', { class: 'l6-ports' }, port('usb', 'USB'), port('hdmi', 'HDMI'))), msg, fin);
    show();
  } });

/* ===== 9 · the six steps of troubleshooting ===== */
/* [step ar, en, the printer example ar, en] */
const L6_SIX = [
  ['سمِّ المشكلة بالضبط: ماذا يحدث؟', 'Name the problem exactly: what happens?', 'الطابعة مضاءة، لكن الورقة لا تخرج.', 'The printer is on, but no page comes out.'],
  ['اسأل: ما الذي تغيّر؟', 'Ask: what changed?', 'أمس نقلنا الطابعة إلى غرفة أخرى.', 'Yesterday we moved the printer to another room.'],
  ['جرّب أبسط شيء أولاً', 'Try the simplest thing first', 'إعادة التشغيل (restart)، ثم الكابل، ثم التحديث (update).', 'A restart, then the cable, then an update.'],
  ['غيّر شيئاً واحداً في كل مرة', 'Change one thing at a time', 'لو غيّرت خمسة أشياء معاً فلن تعرف أيّها حلّ المشكلة.', 'Change five things together and you will never know which one fixed it.'],
  ['ابحث عن نص رسالة الخطأ بالضبط', 'Search for the exact error message', 'انسخ الرسالة كما هي وابحث عنها في قوقل.', 'Copy the message as it is and search for it on Google.'],
  ['اكتب ما الذي حلّ المشكلة', 'Write down what fixed it', 'في دفترك: «الكابل كان مفصولاً». المرة القادمة تحلّها في دقيقة.', 'In your notebook: “The cable was out.” Next time you fix it in a minute.'],
];
SCENES.push({ id: 'six', star: true, name: ['الخطوات الست', 'The six steps'], mins: 9,
  notes: [
    ['هذه أهم محطة في الدرس، والواجب المصوَّر يطلبها من الذاكرة. لا تستعجل.', 'This is the most important station of the lesson, and the photo homework asks for it from memory. Do not rush.'],
    ['بعد كل خطوة يكشفها اسأله: كيف طبّقناها مع زبون «جوالي بطيء»؟', 'After each step he reveals, ask: how did we use it with the “my phone is slow” customer?'],
    ['تشخيص الأعطال (troubleshooting) خوارزمية: ست خطوات مرتبة، مثل خوارزمية الشاي.', 'Troubleshooting is an algorithm: six steps in order, like the tea algorithm.'],
    ['بعد المحطة: يكتب الخطوات الست في دفتره بخط يده.', 'After the station: he writes the six steps in his notebook by hand.'],
  ],
  render(root, ctx) {
    head(root, this, L('ست خطوات تحلّ أي عطل', 'Six steps that fix any fault'),
      [L('تشخيص الأعطال ', 'Troubleshooting '), h('b', { class: 'ltr gold' }, L('Troubleshooting', 'تشخيص الأعطال وحلّها')), L(': أن تجد سبب العطل وتحلّه بخطوات مرتبة. المثال: الطابعة لا تطبع.', ' is finding the cause of a fault and fixing it with ordered steps. The example: the printer does not print.')]);
    const list = h('div', { class: 'steps prog-list way l6-six' }), pool = h('div', { class: 'steps l6-pool', hidden: true }), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    const row = (s, ex) => h('div', { class: 'step okd' }, h('span', { class: 'l6-st' }, h('b', {}, L(s[0], s[1])), ex ? h('small', {}, L(s[2], s[3])) : null));
    const HINT = [
      L('ليست هذه أولاً. قبل أي شيء: ما المشكلة بالضبط؟', 'Not this one first. Before anything: what exactly is the problem?'),
      L('ليست هذه بعد. سمّيت المشكلة، والآن تسأل عمّا حدث قبلها.', 'Not this one yet. You named the problem; now you ask about what happened before it.'),
      L('ليست هذه بعد. قبل الحلول الصعبة نجرّب شيئاً سهلاً جداً.', 'Not this one yet. Before the hard fixes we try something very easy.'),
      L('ليست هذه بعد. وأنت تجرّب: كم شيئاً تغيّر في المرة الواحدة؟', 'Not this one yet. While you try things: how many do you change at once?'),
      L('ليست هذه بعد. لم ينفع الأبسط؟ على الشاشة رسالة تستطيع أن تبحث عنها.', 'Not this one yet. The simple things did not work? There is a message on the screen you can search for.'),
      '',
    ];
    let k = 0;
    const count = () => {
      fin.hidden = false;
      fin.replaceChildren(h('p', { class: 'q-text' }, L('كم خطوة في تشخيص الأعطال (troubleshooting)؟ اكتب الرقم فقط.', 'How many steps are there in troubleshooting (تشخيص الأعطال)? Type the number only.')),
        l6Type({ num: true, max: 4 }, (v, inp) => {
          if (inp.disabled) return;
          if (!['6', 'six', 'ست', 'ستة'].includes(v)) { Snd.play('bad'); replay(inp, 'shake'); say(msg, v ? L('عُدّ الخطوات المرقّمة فوق.', 'Count the numbered steps above.') : L('اكتب رقماً في الخانة.', 'Type a number in the box.'), 'no'); return; }
          inp.disabled = true; Snd.play('good');
          say(msg, L('ست خطوات: سمِّ، اسأل ما الذي تغيّر، جرّب الأبسط، غيّر شيئاً واحداً، ابحث عن الرسالة، اكتب الحل. احفظها: هي واجبك.', 'Six steps: name it, ask what changed, try the simplest, change one thing, search the message, write the fix. Learn them: they are your homework.'), 'gold');
          ctx.done(inp);
        }));
      l6Show(fin);
    };
    const quiz = () => {
      k = 0; list.replaceChildren(h('p', { class: 'hint' }, L('اضغط الخطوات تحت بالترتيب الصحيح، من الأولى إلى السادسة.', 'Tap the steps below in the right order, from the first to the sixth.')));
      pool.hidden = false;
      pool.replaceChildren(...shuffle(L6_SIX.map((s, i) => i)).map(i => h('button', { class: 'step', type: 'button', onclick: e => {
        const b = e.currentTarget;
        if (i !== k) { replay(b, 'shake'); Snd.play('bad'); say(msg, HINT[k], 'no'); return; }
        if (!k) list.replaceChildren();
        list.append(row(L6_SIX[i], false)); b.hidden = true; k++; Snd.play('good');
        if (k < 6) { say(msg, L(`صحيح! الخطوة ${k} في مكانها.`, `Correct! Step ${k} is in place.`), 'ok'); return; }
        pool.hidden = true; say(msg, L('رتّبتها كلها من الذاكرة!', 'You ordered them all from memory!'), 'ok'); FX.burst(...center(list), 16);
        count();
      } }, h('span', {}, L(L6_SIX[i][0], L6_SIX[i][1])))));
      l6Show(list);
    };
    const more = h('button', { class: 'btn l6-more', type: 'button', onclick: () => {
      if (k < 6) {
        list.append(row(L6_SIX[k], true)); k++; Snd.play('pick'); l6Show(list.lastChild);
        more.textContent = k < 6 ? L(`اكشف الخطوة ${k + 1} ▶`, `Reveal step ${k + 1} ▶`) : L('حفظتها؟ رتّبها من الذاكرة ▶', 'Got them? Order them from memory ▶');
        return;
      }
      more.hidden = true; Snd.play('click'); msg.textContent = ''; quiz();
    } }, L('اكشف الخطوة 1 ▶', 'Reveal step 1 ▶'));
    root.append(list, h('div', { class: 'row' }, more), pool, msg, fin);
  } });

/* ===== 10 · step five by hand: search the exact error message ===== */
SCENES.push({ id: 'search', star: true, name: ['رسالة الخطأ', 'The error message'], mins: 5,
  notes: [
    ['يقرأ الرسالة الإنجليزية بصوت مسموع أولاً، كلمة كلمة.', 'He reads the English message aloud first, word by word.'],
    ['قاعدة البيت من الدرس الماضي: الرسالة الحمراء دليل، لا فشل.', 'The house rule from last lesson: red error text is a clue, not a failure.'],
    ['بعد المحطة: يبحث في قوقل الحقيقي عن أي رسالة خطأ رآها في جواله.', 'After the station: he searches the real Google for any error message he has seen on his phone.'],
  ],
  render(root, ctx) {
    head(root, this, L('الرسالة تقول لك أين تبحث', 'The message tells you where to look'), L('الطابعة ما زالت لا تطبع، وظهرت هذه الرسالة بالإنجليزية. هذه هي الخطوة الخامسة.', 'The printer still will not print, and this message came up in English. This is step five.'));
    const ERR = 'Printer driver is unavailable';
    const dlg = h('div', { class: 'l6-dlg' }, h('div', { class: 'l6-dlg-bar' }, h('span', {}, '⚠️ Error (خطأ)'), h('span', {}, '✕')),
      h('div', { class: 'l6-dlg-body' }, h('i', {}, '🖨️'), h('b', {}, ERR)), h('div', { class: 'l6-dlg-foot' }, h('span', {}, 'OK')));
    const box = h('div', { class: 'film-quiz' }), msg = h('p', { class: 'say' });
    const q = h('span', { class: 'ltr' }), res = h('div', { class: 'l6-res', hidden: true });
    const go2 = h('button', { class: 'btn l6-go', type: 'button' }, L('🔎 ابحث', '🔎 Search'));
    const find = h('div', { class: 'l6-find', hidden: true }, h('div', { class: 'l6-bar' }, q), h('div', { class: 'row' }, go2), res);
    const step3 = () => {
      box.replaceChildren(h('p', { class: 'q-text' }, L('إذن ماذا قالت لك الرسالة؟', 'So what did the message tell you?')),
        options(shuffle([[L('برنامج تعريف الطابعة (driver) غير متاح: أثبّته من جديد', 'The printer driver is unavailable: I install it again'), true], [L('الورق انتهى من الطابعة', 'The printer is out of paper'), false], [L('الإنترنت مقطوع', 'The internet is down'), false]]), (ok, el) => {
          if (!ok) { say(msg, 'Printer = ' + L('الطابعة', 'the printer') + ' · driver = ' + L('برنامج التعريف', 'the driver') + ' · unavailable = ' + L('غير متاح', 'not available'), 'no'); return; }
          say(msg, L('نعم. الرسالة ليست فشلاً: هي نصف الحل. انسخها كما هي وابحث عنها.', 'Yes. The message is not a failure: it is half the fix. Copy it as it is and search for it.'), 'gold');
          ctx.done(el);
        }));
      l6Show(box);
    };
    go2.onclick = () => {
      if (!res.hidden) return;
      go2.disabled = true; res.hidden = false; Snd.play('good');
      res.replaceChildren(
        h('div', { class: 'l6-hit' }, h('b', { class: 'ltr' }, 'Fix: “' + ERR + '”'), h('span', {}, L('الحل: ثبّت برنامج تعريف الطابعة (driver) من جديد من موقع الشركة التي صنعتها.', 'The fix: install the printer driver again from the site of the company that made it.'))),
        h('div', { class: 'l6-hit' }, h('b', { class: 'ltr' }, ERR + ' – forum (منتدى)'), h('span', {}, L('شخص آخر كتب: «عندي الرسالة نفسها، وتثبيت برنامج التعريف حلّها».', 'Someone else wrote: “I had the same message, and installing the driver fixed it.”'))));
      say(msg, L('غيرك قابل المشكلة نفسها وكتب الحل. لهذا نبحث عن النص بالضبط.', 'Others met the very same problem and wrote the fix. That is why we search for the exact text.'), 'ok');
      l6Later(ctx, step3, 900);
    };
    box.append(h('p', { class: 'q-text' }, L('ظهرت رسالة خطأ بالإنجليزية ولم تفهمها. ما التصرّف الصحيح؟', 'An error message came up in English and you did not understand it. What is the right move?')),
      options(shuffle([[L('أبحث عن نص الرسالة بالضبط', 'I search for the exact text of the message'), true], [L('أغلقها وأنساها', 'I close it and forget it'), false], [L('أزيل البرنامج فوراً', 'I uninstall the program at once'), false]]), ok => {
        if (!ok) { say(msg, L('الرسالة تلميح ثمين: لا ترمِه. ماذا قالت الخطوة الخامسة؟', 'The message is a precious hint: do not throw it away. What did step five say?'), 'no'); return; }
        say(msg, L('صحيح. نسخنا لك النص في خانة البحث. اضغط «ابحث».', 'Correct. We copied the text into the search box for you. Tap Search.'), 'ok');
        q.textContent = ERR; find.hidden = false; l6Show(find);
      }));
    root.append(dlg, find, box, msg);
  } });
