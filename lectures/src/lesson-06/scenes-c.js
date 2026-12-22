/* a trouble case: he taps the first three checks in order. c = { t: [ar, en], o: [[ar, en, place 1-3 (0 = a bad move), hint ar, hint en], ...] }; cb(list) runs when the three are in place */
function l6Case(box, msg, c, cb) {
  let k = 0;
  const list = h('div', { class: 'steps prog-list way l6-picked' }), pool = h('div', { class: 'steps l6-pool' });
  const EARLY = [
    L('فحص صحيح، لكن ليس أولاً. الخطوة الأولى: سمِّ المشكلة بالضبط.', 'A good check, but not first. Step one: name the problem exactly.'),
    L('فحص صحيح، لكن قبله اسأل: ما الذي تغيّر؟', 'A good check, but before it ask: what changed?'),
  ];
  const NEXT = [L('سمّيت المشكلة بالضبط. وبعدها؟', 'You named the problem exactly. And next?'), L('سألت ما الذي تغيّر. والآن؟', 'You asked what changed. And now?')];
  pool.append(...shuffle(c.o).map(o => h('button', { class: 'step', type: 'button', onclick: e => {
    const b = e.currentTarget;
    if (k >= 3) return;
    if (o[2] !== k + 1) { replay(b, 'shake'); Snd.play('bad'); say(msg, o[2] ? EARLY[k] : L(o[3], o[4]), 'no'); return; }
    b.hidden = true; list.append(h('div', { class: 'step okd' }, h('span', {}, L(o[0], o[1])))); Snd.play('good'); k++;
    if (k < 3) { say(msg, NEXT[k - 1], 'ok'); return; }
    pool.hidden = true; cb(list);
  } }, h('span', {}, L(o[0], o[1])))));
  box.replaceChildren(h('p', { class: 'q-text' }, L(...c.t)), h('p', { class: 'hint' }, L('اضغط أول ثلاثة أشياء تفحصها، بالترتيب.', 'Tap the first three things you check, in order.')), list, pool);
}

/* ===== 11 · five trouble cases: the first three checks ===== */
SCENES.push({ id: 'cases', star: true, name: ['خمس حالات', 'Five cases'], mins: 9,
  notes: [
    ['في كل حالة ثلاثة فحوص صحيحة وتصرّف واحد متهوّر. يقرأ الأربعة بصوت مسموع قبل أن يضغط.', 'Each case has three good checks and one rash move. He reads all four aloud before tapping.'],
    ['الترتيب هو الدرس: سمِّ المشكلة، ثم ما الذي تغيّر، ثم أبسط شيء.', 'The order is the lesson: name the problem, then what changed, then the simplest thing.'],
    ['بعد كل حالة اسأله: وما الفحص الرابع لو لم ينفع الأبسط؟ (شيء واحد في كل مرة، ثم رسالة الخطأ.)', 'After each case ask: and the fourth check, if the simplest thing fails? (One thing at a time, then the error message.)'],
  ],
  render(root, ctx) {
    head(root, this, L('خمسة أعطال، والطريقة نفسها', 'Five faults, one method'), L('لكل عطل: ما أول ثلاثة أشياء تفحصها؟ اضغطها بالترتيب، واترك التصرّف المتهوّر.', 'For each fault: what are the first three things you check? Tap them in order, and leave the rash move alone.'));
    const BUY = ['حلّ غالٍ جداً، وقد يكون السبب شيئاً بسيطاً. افحص أولاً.', 'A very expensive fix, and the cause may be something simple. Check first.'];
    const FIVE = ['لو غيّرت خمسة أشياء معاً فلن تعرف أيّها السبب. شيء واحد في كل مرة.', 'Change five things together and you will never know which was the cause. One thing at a time.'];
    const CASES = [
      { t: ['🖨️ الطابعة لا تطبع', '🖨️ The printer does not print'], o: [
        ['هل هي مضاءة؟ وهل تظهر رسالة؟', 'Is it on? Does a message show?', 1], ['ما الذي تغيّر منذ آخر مرة طبعت؟', 'What changed since it last printed?', 2],
        ['أتأكد من الكابل والورق', 'I check the cable and the paper', 3], ['أشتري طابعة جديدة', 'I buy a new printer', 0, ...BUY]] },
      { t: ['📡 لا يوجد إنترنت', '📡 There is no internet'], o: [
        ['كل المواقع لا تفتح أم موقع واحد؟', 'Do all sites fail, or just one?', 1], ['ما الذي تغيّر؟ هل انتهت الباقة؟', 'What changed? Has the data plan run out?', 2],
        ['أعيد تشغيل الراوتر (restart)', 'I restart the router', 3], ['أغيّر خمسة إعدادات معاً', 'I change five settings together', 0, ...FIVE]] },
      { t: ['🧊 برنامج متجمّد لا يستجيب', '🧊 A frozen program that does not respond'], o: [
        ['برنامج واحد متجمّد أم الجهاز كله؟', 'Is one program frozen, or the whole machine?', 1], ['ما الذي تغيّر؟ ماذا فعلت قبل أن يتجمّد؟', 'What changed? What did I do before it froze?', 2],
        ['أغلق البرنامج وأفتحه من جديد', 'I close the program and open it again', 3], ['أزيل كل البرامج من الجهاز', 'I uninstall every program on the machine', 0, 'كثير جداً! المشكلة في برنامج واحد. ابدأ بالأبسط.', 'Far too much! The problem is in one program. Start with the simplest thing.']] },
      { t: ['🐢 الحاسوب بطيء', '🐢 The computer is slow'], o: [
        ['بطيء دائماً أم مع برنامج معيّن؟', 'Is it always slow, or with one program?', 1], ['ما الذي تغيّر؟ هل ثبّتّ برنامجاً جديداً؟', 'What changed? Did I install a new program?', 2],
        ['أعيد تشغيل الحاسوب (restart)', 'I restart the computer', 3], ['أشتري حاسوباً جديداً', 'I buy a new computer', 0, ...BUY]] },
      { t: ['🔇 لا يوجد صوت في الحاسوب', '🔇 The computer has no sound'], o: [
        ['لا صوت في كل شيء أم في برنامج واحد؟', 'No sound anywhere, or in one program?', 1], ['ما الذي تغيّر؟ هل وصّلت سمّاعة جديدة؟', 'What changed? Did I plug in a new speaker?', 2],
        ['أتأكد من مستوى الصوت وكابل السمّاعة', 'I check the volume and the speaker cable', 3], ['أغيّر خمسة أشياء معاً', 'I change five things together', 0, ...FIVE]] },
    ];
    let c = 0;
    const kick = h('div', { class: 'kicker' }), box = h('div', { class: 'q-wrap l6-case' }), msg = h('p', { class: 'say' });
    const show = () => {
      kick.textContent = (c + 1) + ' / ' + CASES.length; msg.textContent = '';
      l6Case(box, msg, CASES[c], list => {
        FX.burst(...center(list), 12);
        if (c < CASES.length - 1) {
          say(msg, L('ثلاثة فحوص بالترتيب الصحيح ✓', 'Three checks in the right order ✓'), 'ok');
          l6Later(ctx, () => { c++; show(); l6Show(kick); }, 1400); return;
        }
        say(msg, L('خمسة أعطال مختلفة، والبداية واحدة: سمِّ المشكلة، اسأل ما الذي تغيّر، جرّب الأبسط.', 'Five different faults, one way to begin: name the problem, ask what changed, try the simplest thing.'), 'gold');
        Snd.play('win'); ctx.done(list);
      });
      replay(box, 'flip');
    };
    root.append(kick, box, msg);
    kick.style.textAlign = 'center';
    show();
  } });

/* ===== 12 · on a real phone: version, storage, the three biggest apps ===== */
SCENES.push({ id: 'myphone', star: true, name: ['جوالك أنت', 'Your own phone'], mins: 6,
  notes: [
    ['مهمة على جوال حقيقي. إن كان الدرس مفتوحاً على جواله فأعطه جوالك، أو دعه يخرج من المتصفح ويعود.', 'A task on a real phone. If the lesson is open on his phone, lend him yours, or let him leave the browser and come back.'],
    ['أسماء القوائم تختلف من جوال إلى آخر. ساعده أن يجد «حول الهاتف» و«التخزين»، ولا تجدها بدلاً منه.', 'Menu names differ from phone to phone. Help him find “About phone” and “Storage”, but do not find them for him.'],
    ['هو يقول لك ما وجده بصوته، ثم يعلّم على السطر. لا يكتب شيئاً هنا.', 'He tells you aloud what he found, then ticks the line. Nothing is typed here.'],
    ['سؤال النهاية هو المهم: أيّ تطبيق يزيله؟ ولماذا لا يزيل تطبيقاً يستخدمه كل يوم؟', 'The closing question is the point: which app would he uninstall? And why not one he uses every day?'],
  ],
  render(root, ctx) {
    head(root, this, L('افحص جوالاً حقيقياً', 'Examine a real phone'), L('افتح «الإعدادات» في جوالك أو جوال الأستاذ. ابحث عن «حول الهاتف» وعن «التخزين». قل للأستاذ ما وجدته، ثم علّم على السطر.', 'Open Settings on your phone or your tutor’s. Look for “About phone” and for “Storage”. Tell your tutor what you found, then tick the line.'));
    const T = [
      ['📱', 'وجدت نظام التشغيل ورقم إصداره، مثل Android 14 أو iOS 17.', 'I found the operating system and its version number, such as Android 14 or iOS 17.'],
      ['💽', 'وجدت مساحة التخزين المستخدمة: كم GB من كم.', 'I found the storage used: how many GB out of how many.'],
      ['📊', 'وجدت أكثر ثلاثة تطبيقات تأخذ مساحة، وقلت أسماءها.', 'I found the three apps that take the most space, and said their names.'],
    ];
    const ok = T.map(() => 0), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    let asked = false;
    const ticks = h('div', { class: 'steps l6-ticks' }, T.map((t, i) => h('button', { class: 'step chk', type: 'button', onclick: e => {
      ok[i] = ok[i] ? 0 : 1; e.currentTarget.classList.toggle('okd', !!ok[i]); Snd.play(ok[i] ? 'good' : 'click');
      if (asked || !ok.every(Boolean)) return;
      asked = true; fin.hidden = false; l6Show(fin);
    } }, h('span', { class: 'tick' }), h('span', {}, t[0] + ' ' + L(t[1], t[2])))));
    fin.append(h('p', { class: 'q-text' }, L('التخزين يكاد يمتلئ. أيّ تطبيق تزيله (uninstall)؟', 'Storage is nearly full. Which app do you uninstall (تزيله)?')),
      options(shuffle([[L('تطبيق كبير لا أستخدمه', 'A big app I do not use'), true], [L('نظام التشغيل', 'The operating system'), false], [L('تطبيق أستخدمه كل يوم', 'An app I use every day'), false]]), (ok2, el) => {
        if (!ok2) { say(msg, L('لا: هذا تحتاجه. نظام التشغيل يشغّل الجوال نفسه، وتطبيقك اليومي تستخدمه. ابحث عمّا لا تحتاجه.', 'No: you need that one. The operating system runs the phone itself, and your daily app is in use. Look for what you do not need.'), 'no'); return; }
        say(msg, L('صحيح: تزيل (uninstall) تطبيقاً كبيراً لا تستخدمه. الآن عرفت جوالك مثلما يعرفه الطبيب.', 'Correct: you uninstall a big app you do not use. Now you know your phone the way a doctor would.'), 'gold');
        ctx.done(el);
      }));
    root.append(ticks, msg, fin);
  } });

/* ===== 13 · About this device: which lines are hardware, which are system software ===== */
SCENES.push({ id: 'about', star: true, name: ['حول الجهاز', 'About this device'], mins: 6,
  notes: [
    ['في الدرس الثاني فتح هذه الشاشة في حاسوب التدريب. اليوم يقرؤها بعين جديدة: عتاد أم برمجيات نظام؟', 'In lesson two he opened this screen in the practice computer. Today he reads it with new eyes: hardware or system software?'],
    ['العتاد (hardware) ما تلمسه بيدك. Windows لا تلمسه: هو نظام تشغيل، أي من برمجيات النظام.', 'Hardware is what you can touch. You cannot touch Windows: it is an operating system, so it is system software.'],
    ['يقرأ اسم كل سطر بالإنجليزية بصوت مسموع قبل أن يجيب.', 'He reads each line’s English name aloud before answering.'],
  ],
  render(root, ctx) {
    head(root, this, L('عتاد أم برمجيات نظام؟', 'Hardware or system software?'), L('هذه إعدادات حاسوب. افتح System (النظام) ثم About (حول الجهاز)، واقرأ السطور.', 'These are a computer’s settings. Open System, then About, and read the lines.'));
    /* [label, arabic, value, kind] */
    const SPEC = [
      ['Processor', 'المعالج', 'Intel Core i5', 'hw'], ['Installed RAM', 'الذاكرة', '8 GB', 'hw'], ['Storage', 'التخزين', '256 GB', 'hw'],
      ['Edition', 'نسخة نظام التشغيل', 'Windows 11 Home', 'sw'], ['Version', 'رقم إصدار النظام', '23H2', 'sw'],
    ];
    const ORDER = [0, 3, 1, 4, 2];
    const KIND = { hw: [L('🔩 عتاد (hardware)', '🔩 Hardware (عتاد)'), L('عتاد', 'hardware')], sw: [L('⚙️ برمجيات النظام (system software)', '⚙️ System software (برمجيات النظام)'), L('برمجيات نظام', 'system software')] };
    const HINT = { hw: L('هذه قطعة داخل الجهاز تستطيع أن تلمسها بيدك.', 'This is a part inside the machine that you could touch.'), sw: L('هذا لا تلمسه: هو نظام التشغيل أو رقم إصداره.', 'You cannot touch this: it is the operating system or its version number.') };
    const crumb = h('span', {}), body = h('div', { class: 'l6-win-body' }), ctl = h('div', { class: 'film-quiz' }), msg = h('p', { class: 'say' });
    const win = h('div', { class: 'l6-win' }, h('div', { class: 'l6-win-bar' }, crumb, h('span', {}, '✕')), body);
    const item = (icon, en, ar, fn) => h('button', { class: 'l6-item', type: 'button', onclick: fn }, h('i', {}, icon), h('b', {}, en), h('small', {}, ar));
    const lost = e => { replay(e.currentTarget, 'shake'); Snd.play('bad'); say(msg, L('ليس هنا. نبحث عن معلومات الجهاز نفسه: System (النظام) ثم About (حول الجهاز).', 'Not here. We want the facts about the machine itself: System, then About.'), 'no'); };
    const sort = () => {
      let k = 0;
      const rows = SPEC.map(s => h('div', { class: 'l6-spec' }, h('span', {}, h('b', {}, s[0]), h('small', {}, s[1])), h('em', {}, s[2]), h('u', {})));
      body.replaceChildren(h('div', { class: 'l6-pcname' }, '💻 MAZEN-PC'), ...rows);
      const ask = () => {
        rows.forEach(r => r.classList.remove('cur'));
        if (k >= ORDER.length) {
          ctl.replaceChildren(h('p', { class: 'q-text' }, L('✅ خمسة سطور في مكانها', '✅ Five lines in place')));
          say(msg, L('المعالج والذاكرة والتخزين عتاد (hardware) تلمسه. و Windows نظام تشغيل: من برمجيات النظام (system software) التي تشغّل ذلك العتاد.', 'The processor, the memory and the storage are hardware you can touch. Windows is an operating system: system software that runs that hardware.'), 'gold');
          ctx.done(win); return;
        }
        const s = SPEC[ORDER[k]], row = rows[ORDER[k]];
        row.classList.add('cur'); l6Show(row);
        ctl.replaceChildren(h('p', { class: 'q-text' }, [L('السطر المضيء ', 'The lit line '), h('b', { class: 'ltr gold' }, s[0]), ' (' + s[1] + ') ', L('يصف ماذا؟', 'describes what?')]),
          h('div', { class: 'opts' }, ['hw', 'sw'].map(id => h('button', { class: 'opt l6-kind', type: 'button', 'data-kind': id, onclick: e => {
            if (s[3] !== id) { replay(e.currentTarget, 'wrong'); Snd.play('bad'); say(msg, HINT[s[3]], 'no'); return; }
            row.classList.add(id); row.lastChild.textContent = KIND[id][1]; Snd.play('good');
            say(msg, s[0] + ' = ' + KIND[id][1] + ' ✓', 'ok');
            k++; ask();
          } }, KIND[id][0]))));
      };
      ask();
    };
    const sys = () => {
      crumb.textContent = 'Settings › System';
      body.replaceChildren(item('🖥️', 'Display', 'الشاشة', lost), item('🔊', 'Sound', 'الصوت', lost), item('🔋', 'Power & battery', 'الطاقة والبطارية', lost),
        item('ℹ️', 'About', 'حول الجهاز', () => { Snd.play('pick'); crumb.textContent = 'Settings › System › About'; say(msg, L('هذه شاشة «حول الجهاز». السطر المضيء هو السؤال.', 'This is the About screen. The lit line is the question.'), 'ok'); sort(); }));
    };
    crumb.textContent = 'Settings (الإعدادات)';
    body.replaceChildren(item('💻', 'System', 'النظام', () => { Snd.play('pick'); msg.textContent = ''; sys(); }), item('🔵', 'Bluetooth & devices', 'البلوتوث والأجهزة', lost), item('🌐', 'Network & internet', 'الشبكة والإنترنت', lost), item('📦', 'Apps', 'التطبيقات', lost));
    root.append(win, ctl, msg);
  } });

/* ===== 14 · alone: ten new cards, then a fault he has not seen ===== */
SCENES.push({ id: 'alone', star: true, name: ['وحدك', 'On your own'], mins: 10,
  notes: [
    ['هذه المحطة يحلّها وحده. اسكت: لا تلميح، ولا إشارة بالعين. تلميح الصفحة يكفيه.', 'He solves this station alone. Stay silent: no hints, not even with your eyes. The page’s hint is enough.'],
    ['نجمة الدرس السادس على المنصة تُمنح إذا فرز 8 بطاقات على الأقل من أول محاولة، وأعطى الفحوص الثلاثة بلا مساعدة منك.', 'Star 6 on the platform is earned if he sorts at least 8 cards on the first try and gives the three checks with no help from you.'],
    ['النتيجة «من أول محاولة» تظهر بعد البطاقة العاشرة. إن كانت أقل من 8 فأعد المحطة في بداية الدرس القادم.', 'The “first try” score shows after the tenth card. If it is under 8, repeat the station at the start of next lesson.'],
  ],
  render(root, ctx) {
    head(root, this, L('وحدك: عشر بطاقات وعطل جديد', 'On your own: ten cards and a new fault'), L('برامج وأجهزة لم ترها في هذا الدرس، ثم مشكلة جديدة. الأستاذ صامت.', 'Programs and devices you have not seen in this lesson, then a new problem. Your tutor stays silent.'));
    const FAM = right => [[l6Term('برمجيات النظام', 'system software'), right === 's'], [l6Term('البرمجيات التطبيقية', 'application software'), right === 'a']];
    const DEV = right => [[l6Term('جهاز إدخال', 'input device'), right === 'i'], [l6Term('جهاز إخراج', 'output device'), right === 'o'], [L('إدخال وإخراج معاً', 'Input and output'), right === 'b'], [L('تخزين', 'Storage'), right === 't']];
    const card = (icon, ar, en) => h('span', { class: 'l6-qcard' }, h('i', {}, icon), h('span', {}, L(ar, en)));
    const NOF = L('اسأل نفسك: هل أستخدمه لعملي أنا (أكتب، أتصفّح، ألعب)، أم هو يخدم الجهاز نفسه (يشغّله أو يعتني به)؟', 'Ask yourself: do I use it for my own work (writing, browsing, playing), or does it serve the machine itself (running it or looking after it)?');
    const NOD = L('اسأل نفسك: هل أعطي به الحاسوب شيئاً، أم يعطيني هو النتيجة، أم يحفظ الملفات؟', 'Ask yourself: do I give the computer something with it, does it give me the result, or does it keep files?');
    const QS = shuffle([
      { q: card('🍏', 'نظام التشغيل macOS', 'The macOS operating system'), opts: FAM('s'), no: NOF },
      { q: card('📊', 'برنامج Excel للجداول', 'Excel, for spreadsheets'), opts: FAM('a'), no: NOF },
      { q: card('✈️', 'تطبيق تيليجرام', 'The Telegram app'), opts: FAM('a'), no: NOF },
      { q: card('🖱️', 'برنامج تعريف الفأرة (driver)', 'The mouse driver (برنامج تعريف)'), opts: FAM('s'), no: NOF },
      { q: card('🧭', 'متصفح Safari', 'The Safari browser'), opts: FAM('a'), no: NOF },
      { q: card('📑', 'الماسح الضوئي (scanner): يصوّر الورقة ويرسلها إلى الحاسوب', 'A scanner: it photographs a sheet and sends it to the computer'), opts: DEV('i'), no: NOD },
      { q: card('🎮', 'ذراع الألعاب (game controller)', 'A game controller (ذراع الألعاب)'), opts: DEV('i'), no: NOD },
      { q: card('🔈', 'سمّاعة بلوتوث (Bluetooth speaker): تسمع منها الصوت', 'A Bluetooth speaker (سمّاعة بلوتوث): you hear the sound from it'), opts: DEV('o'), no: NOD },
      { q: card('🎧', 'سمّاعة الرأس (headphones)', 'Headphones (سمّاعة الرأس)'), opts: DEV('o'), no: NOD },
      { q: card('🗂️', 'بطاقة الذاكرة (memory card)', 'A memory card (بطاقة الذاكرة)'), opts: DEV('t'), no: NOD },
    ]);
    const TV = { t: ['📺 تطبيق يوتيوب في التلفاز الذكي لا يفتح', '📺 The YouTube app on the smart TV will not open'], o: [
      ['ماذا يحدث بالضبط؟ هل تظهر رسالة؟', 'What exactly happens? Does a message show?', 1], ['ما الذي تغيّر؟ هل كان يعمل أمس؟', 'What changed? Did it work yesterday?', 2],
      ['أطفئ التلفاز وأشغّله (restart)', 'I turn the TV off and on (restart)', 3], ['أشتري تلفازاً جديداً', 'I buy a new TV', 0, 'حلّ غالٍ جداً، وقد يكون السبب شيئاً بسيطاً. افحص أولاً.', 'A very expensive fix, and the cause may be something simple. Check first.']] };
    const msg = h('p', { class: 'say' }), box = h('div', { class: 'panel q-card' }), fault = h('div', { class: 'q-wrap l6-case', hidden: true });
    box.style.alignSelf = 'center';
    root.append(box, fault, msg);
    runQuiz(ctx, box, msg, QS, n => {
      say(msg, L('والآن العطل الجديد: ما أول ثلاثة أشياء تفحصها؟', 'And now the new fault: what are the first three things you check?'), 'gold');
      fault.hidden = false;
      l6Case(fault, msg, TV, list => {
        say(msg, n >= 8 ? L(`فرزت ${n} من 10 من أول محاولة، وشخّصت عطلاً لم تره من قبل. هذا عمل طبيب حقيقي!`, `You sorted ${n} of 10 on the first try and diagnosed a fault you had never seen. That is a real doctor’s work!`)
          : L(`أنهيتها وحدك: ${n} من 10 من أول محاولة. أعد المحطة مرة أخرى لترفع رقمك.`, `You finished it alone: ${n} of 10 on the first try. Play the station again to raise your number.`), 'gold');
        Snd.play('win'); FX.confetti(90); ctx.done(list);
      });
      l6Show(fault);
    });
  } });

/* ===== 15 · dictionary, 16 · teach-back, 17 · finale ===== */
dictStation({ title: ['خمس عشرة كلمة صارت لك', 'Fifteen words are now yours'], terms: [
  ['system software', 'برمجيات النظام', 'تشغّل الجهاز نفسه', 'It runs the machine itself'],
  ['application software', 'البرمجيات التطبيقية', 'برامج يستخدمها الناس', 'Programs people use'],
  ['driver', 'برنامج تعريف', 'يجعل النظام يفهم قطعة عتاد', 'It makes the system understand a piece of hardware'],
  ['install', 'تثبيت', 'إضافة برنامج إلى الجهاز', 'Adding a program to the device'],
  ['uninstall', 'إزالة', 'حذف برنامج من الجهاز', 'Removing a program from the device'],
  ['update', 'تحديث', 'نسخة أحدث تصلح الأخطاء', 'A newer version that fixes errors'],
  ['licence', 'رخصة الاستخدام', 'شروط استخدام البرنامج', 'The terms for using a program'],
  ['open source', 'مفتوح المصدر', 'كوده متاح للجميع', 'Its code is open to everyone'],
  ['freeware', 'برنامج مجاني', 'لا تدفع ثمنه، وكوده مغلق', 'It costs no money, and its code is closed'],
  ['input device', 'جهاز إدخال', 'مثل لوحة المفاتيح والميكروفون', 'Such as a keyboard or a microphone'],
  ['output device', 'جهاز إخراج', 'مثل الشاشة والطابعة', 'Such as a screen or a printer'],
  ['peripheral', 'جهاز طرفي', 'يُوصَل بالحاسوب', 'It is plugged into the computer'],
  ['port', 'منفذ توصيل', 'مثل USB و HDMI', 'Such as USB and HDMI'],
  ['troubleshooting', 'تشخيص الأعطال وحلّها', 'ست خطوات مرتبة', 'Six steps in order'],
  ['restart', 'إعادة التشغيل', 'تطفئ الجهاز ثم تشغّله', 'Turning the device off, then on again'],
] });

teachStation({
  qs: [
    [['ما الفرق بين برمجيات النظام `system software` والبرمجيات التطبيقية `application software`؟ أعطِ مثالاً لكل واحدة.', 'What is the difference between `system software` and `application software`? Give one example of each.'], ['برمجيات النظام تشغّل الجهاز نفسه، مثل نظام التشغيل Windows أو برنامج التعريف `driver`. والبرمجيات التطبيقية برامج يستخدمها الناس، مثل المتصفح Chrome أو لعبة.', 'System software runs the machine itself, such as the Windows operating system or a `driver`. Application software is the programs people use, such as the Chrome browser or a game.']],
    [['جوال صديقك صار بطيئاً. ما الخطوات الست لتشخيص الأعطال `troubleshooting`؟', 'Your friend’s phone has become slow. What are the six steps of `troubleshooting`?'], ['سمِّ المشكلة بالضبط، اسأل ما الذي تغيّر، جرّب أبسط شيء أولاً مثل إعادة التشغيل `restart`، غيّر شيئاً واحداً في كل مرة، ابحث عن نص رسالة الخطأ بالضبط، واكتب ما الذي حلّ المشكلة.', 'Name the problem exactly, ask what changed, try the simplest thing first such as a `restart`, change one thing at a time, search for the exact error message, and write down what fixed it.']],
  ],
  sents: ['A browser is application software.', 'I restart the phone first.', 'A keyboard is an input device.'],
});

finaleStation({
  title: ['صرت طبيب الجوالات يا مازن', 'You are the phone doctor now, Mazen'],
  shape: ['هذه كوكبة اليوم: جوال على طاولة الطبيب 📱. على شاشته علامة الطبيب، وتحتها خط النبض: الجوال بخير.', 'This is today’s constellation: a phone on the doctor’s table 📱. On its screen the doctor’s cross, and under it the pulse line: the phone is well.'],
  certK: ['✦ الدرس السادس: طبيب الجوالات ✦', '✦ Lesson six: the phone doctor ✦'],
  cert: ['فرز البرامج والأجهزة، وعرف المنافذ والرخص، وشخّص الأعطال بالخطوات الست.', 'sorted programs and devices, learned the ports and the licences, and diagnosed faults with the six steps.'],
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن. تُصحَّح فوراً وترى درجتك من 21.', '15 questions you solve on Mazen’s platform. They are marked at once and you see your score out of 21.']],
    ['🔧', ['مشكلة حقيقية في بيتك', 'A real problem at home'], ['اختر مشكلة حقيقية في بيتك (جوال بطيء، تطبيق في التلفاز، الواي فاي…) وشخّصها بالخطوات الست. اكتب ما جرّبته بالترتيب، وما الذي حلّ المشكلة.', 'Choose a real problem at home (a slow phone, a TV app, the Wi-Fi…) and diagnose it with the six steps. Write what you tried, in order, and what fixed the problem.']],
    ['✏️', ['الخطوات الست · في دفترك', 'The six steps · in your notebook'], ['اكتب بخط يدك في دفترك الخطوات الست لتشخيص الأعطال `troubleshooting` من الذاكرة، بدون أن تنظر في الدرس. ثم صوّر الصفحة وارفعها في السؤال الأخير.', 'Write the six steps of `troubleshooting` in your notebook by hand, from memory, without looking at the lesson. Then photograph the page and upload it in the last question.']],
  ],
  next: ['في المرة القادمة: كيف تحمي نفسك وأجهزتك من اللصوص والبرامج الخبيثة.', 'Next time: staying safe, and how to protect yourself and your devices from thieves and bad software.'],
  notes: [
    ['نجمة الدرس السادس على المنصة تُمنح إذا أنهى محطة «وحدك» بلا مساعدة: 8 بطاقات على الأقل من أول محاولة، وثلاثة فحوص لعطل جديد.', 'Star 6 on the platform is earned if he finished the “On your own” station without help: at least 8 cards on the first try, and three checks for a new fault.'],
    ['الواجب ثلاثة أجزاء: 15 سؤالاً على المنصة، تشخيص مشكلة حقيقية في البيت (جواب مكتوب)، وصورة الخطوات الست من الذاكرة.', 'The homework has three parts: 15 questions on the platform, diagnosing a real problem at home (a written answer), and a photo of the six steps from memory.'],
    ['اتفق معه الآن على المشكلة التي سيشخّصها في البيت، حتى لا يحتار لاحقاً.', 'Agree with him now on the problem he will diagnose at home, so he is not stuck later.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس السابع.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 7.'],
  ],
});
