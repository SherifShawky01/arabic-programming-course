/* ===== 12 · role swap: he is the robot and finds the holes ===== */
SCENES.push({ id: 'swap', star: true, name: ['أنت الروبوت', 'You are the robot'], mins: 5,
  notes: [
    ['الأدوار انقلبت: الخطوات مكتوبة بسرعة وفيها ثغرات مقصودة، وهو الروبوت الذي لا يخمّن.', 'The roles are swapped: the steps were written in a hurry with holes on purpose, and he is the robot that never guesses.'],
    ['الثغرة: خطوة لا تقول ماذا، أو أين، أو كم، أو إلى متى.', 'A hole: a step that does not say what, where, how much, or until when.'],
    ['بعد المحطة: اكتب له أنت على ورقة خطوات غامضة لمهمة «افتح الباب»، ودعه يجد ثغراتها بصوته.', 'After the station: write him vague steps for “open the door” on paper, and let him find the holes aloud.'],
    ['هذه المحطة تمرين على واجب «الخوارزمية من حياتك»: أحد أفراد أسرته سيكون الروبوت.', 'This station rehearses the “real-life algorithm” homework: a family member will be the robot.'],
  ],
  render(root, ctx) {
    head(root, this, L('تبادل الأدوار: أنت الروبوت', 'Role swap: you are the robot'), L('هذه خطوات كُتبت بسرعة. نفّذها في رأسك حرفياً، واضغط كل خطوة فيها ثغرة: خطوة لا تعرف كيف تنفّذها بالضبط.', 'These steps were written in a hurry. Run them in your head, literally, and tap every step with a hole in it: a step you would not know exactly how to carry out.'));
    /* a step with q is a hole: q is what the robot asks, fix is the exact version */
    const PROGS = [
      { title: ['🔋 اشحن الجوال', '🔋 Charge the phone'], steps: [
        { t: ['خذ الشاحن من الدرج.', 'Take the charger from the drawer.'] },
        { t: ['وصّله.', 'Plug it in.'], q: ['أوصّل ماذا؟ وبماذا؟', 'Plug what? Into what?'], fix: ['وصّل الشاحن بمقبس الكهرباء، ثم بالجوال.', 'Plug the charger into the wall socket, then into the phone.'] },
        { t: ['انتظر.', 'Wait.'], q: ['إلى متى أنتظر؟', 'Wait until when?'], fix: ['انتظر حتى تصل البطارية إلى 100%.', 'Wait until the battery reaches 100%.'] },
        { t: ['افصل الشاحن عن الجوال.', 'Unplug the charger from the phone.'] },
      ] },
      { title: ['🥪 اعمل ساندويتش جبن', '🥪 Make a cheese sandwich'], steps: [
        { t: ['خذ قطعتين من الخبز.', 'Take two slices of bread.'] },
        { t: ['ضع الجبن.', 'Put the cheese.'], q: ['أين أضعه؟ وكم؟', 'Put it where? And how much?'], fix: ['ضع شريحة جبن واحدة فوق القطعة الأولى.', 'Put one slice of cheese on top of the first slice of bread.'] },
        { t: ['ضع القطعة الثانية فوق الجبن.', 'Put the second slice on top of the cheese.'] },
        { t: ['سخّنه قليلاً.', 'Heat it a little.'], q: ['كم هو «قليلاً»؟ وأين أسخّنه؟', 'How much is “a little”? And where do I heat it?'], fix: ['سخّنه في المحمصة دقيقة واحدة.', 'Heat it in the toaster for one minute.'] },
        { t: ['قدّمه.', 'Serve it.'], q: ['أقدّمه لمن؟ وفي ماذا؟', 'Serve it to whom? On what?'], fix: ['ضعه في صحن وقدّمه للضيف.', 'Put it on a plate and serve it to the guest.'] },
      ] },
    ];
    let p = 0;
    const wrap = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' });
    const show = () => {
      const P = PROGS[p];
      let left = P.steps.filter(s => s.q).length;
      const count = h('p', { class: 'hint' });
      const paintCount = () => { count.textContent = !left ? L('وجدت كل الثغرات ✓', 'You found every hole ✓') : L(left === 1 ? 'بقيت ثغرة واحدة' : left === 2 ? 'بقيت ثغرتان' : `بقيت ${left} ثغرات`, left === 1 ? '1 hole left' : `${left} holes left`); };
      const next = h('button', { class: 'btn', type: 'button', hidden: true, onclick: () => { p++; msg.textContent = ''; show(); } }, L('البرنامج التالي ▶', 'Next program ▶'));
      const list = h('div', { class: 'steps prog-list l5-swap' }, P.steps.map(s => h('button', { class: 'step', type: 'button', onclick: e => {
        const b = e.currentTarget;
        if (b.classList.contains('okd')) return;
        if (!s.q) { replay(b, 'shake'); Snd.play('bad'); say(msg, L('هذه خطوة واضحة: تعرف ماذا تفعل بالضبط. ابحث عن خطوة ينقصها «ماذا؟» أو «أين؟» أو «كم؟» أو «إلى متى؟».', 'This step is clear: you know exactly what to do. Look for a step missing a “what?”, a “where?”, a “how much?” or an “until when?”.'), 'no'); return; }
        b.classList.add('okd'); left--; Snd.play('good'); FX.burst(...center(b), 12);
        b.replaceChildren(h('span', { class: 'l5-hole' }, h('s', {}, L(...s.t)), h('em', {}, '🤖 ' + L(...s.q)), h('b', {}, '✓ ' + L(...s.fix))));
        paintCount();
        if (left) { say(msg, L('ثغرة! الروبوت توقّف هنا وسأل. تحتها الخطوة بعد إصلاحها.', 'A hole! The robot stopped here and asked. Under it is the step after the fix.'), 'ok'); return; }
        if (p < PROGS.length - 1) { say(msg, L('كل الثغرات مكشوفة. البرنامج صار ينجو من الروبوت.', 'Every hole is exposed. The program now survives the robot.'), 'ok'); next.hidden = false; l5Show(next); return; }
        say(msg, L('كل ثغرة تجدها على الورق هي خطأ (bug) لن يحدث في البرنامج. هكذا يراجع المبرمج خطواته قبل أن يكتب الكود.', 'Every hole you find on paper is a bug that will never happen in the program. This is how a programmer checks the steps before writing code.'), 'gold');
        ctx.done(list);
      } }, h('span', {}, L(...s.t)))));
      wrap.replaceChildren(h('div', { class: 'kicker' }, (p + 1) + ' / ' + PROGS.length), h('p', { class: 'q-text' }, L(...P.title)), count, list, h('div', { class: 'row' }, next));
      paintCount();
    };
    root.append(wrap, msg);
    show();
  } });

/* ===== 13 · the English corner: three real messages ===== */
SCENES.push({ id: 'english', star: true, name: ['ركن الإنجليزية', 'The English corner'], mins: 6,
  notes: [
    ['يقرأ الرسالة الإنجليزية بصوت مسموع أولاً. النطق جزء من التمرين.', 'He reads the English message aloud first. Saying it is part of the practice.'],
    ['مسموح له أن يترجم بأيّ أداة يحبّها: مترجم الجوال مثلاً. المبرمجون يفعلون ذلك كل يوم.', 'He may translate with any tool he likes: his phone’s translator, for example. Programmers do that every day.'],
    ['قاعدة البيت: الرسالة الحمراء دليل، لا فشل. اقرأها بصوت مسموع ثم ترجمها.', 'House rule: red error text is a clue, not a failure. Read it aloud, then translate it.'],
  ],
  render(root, ctx) {
    head(root, this, L('الجهاز يكلّمك بالإنجليزية', 'The machine talks to you in English'), L('ثلاث رسائل حقيقية ستراها كثيراً. اقرأ كل رسالة بصوت مسموع، ترجمها بأيّ أداة تحبّها، ثم قل: ماذا أفعل؟', 'Three real messages you will see a lot. Read each one aloud, translate it with any tool you like, then say: what do I do?'));
    /* in mean and act the first choice is the right one */
    const M = [
      { en: 'File not found', icon: '📄', gloss: 'File = ملف · not = ليس · found = موجود',
        mean: [['الملف غير موجود', 'The file does not exist where it was looked for'], ['الملف ممتلئ', 'The file is full'], ['تم حفظ الملف', 'The file was saved']],
        act: [['أتأكد من اسم الملف ومن مكانه (المسار path)', 'I check the file’s name and its place (the path)'], ['أشتري جهازاً جديداً', 'I buy a new device'], ['أضغط الزر نفسه عشر مرات', 'I press the same button ten times']] },
      { en: 'Access denied', icon: '🔒', gloss: 'Access = الدخول · denied = مرفوض',
        mean: [['الدخول مرفوض: ليس عندك إذن', 'You are not allowed in: you have no permission'], ['الدخول مفتوح للجميع', 'Everyone is allowed in'], ['الإنترنت مقطوع', 'The internet is down']],
        act: [['أتأكد أنني دخلت بحسابي الصحيح، أو أطلب الإذن من صاحب الملف', 'I check I am signed in with the right account, or I ask the owner for permission'], ['أحذف الملف', 'I delete the file'], ['أطفئ الشاشة وأنتظر', 'I turn the screen off and wait']] },
      { en: 'No internet connection', icon: '📡', gloss: 'No = لا يوجد · internet = الإنترنت · connection = اتصال',
        mean: [['لا يوجد اتصال بالإنترنت', 'The device is not connected to the internet'], ['الإنترنت سريع جداً', 'The internet is very fast'], ['الملف غير موجود', 'The file does not exist']],
        act: [['أتأكد من الواي فاي أو بيانات الجوال، ثم أحاول مرة أخرى', 'I check the Wi-Fi or the mobile data, then I try again'], ['أغيّر اسم الملف', 'I rename the file'], ['أحذف التطبيق فوراً', 'I delete the app at once']] },
    ];
    let k = 0;
    const dlg = h('div', { class: 'l5-dlg' }), card = h('div', { class: 'panel q-card' }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const show = () => {
      const m = M[k];
      dlg.replaceChildren(h('div', { class: 'l5-dlg-bar' }, h('span', {}, '⚠️ Message ' + (k + 1) + ' / ' + M.length), h('span', {}, '✕')),
        h('div', { class: 'l5-dlg-body' }, h('i', {}, m.icon), h('b', {}, m.en)), h('div', { class: 'l5-dlg-foot' }, h('span', {}, 'OK')));
      replay(dlg, 'flip');
      runQuiz(ctx, card, msg, [
        { q: L('ما معنى هذه الرسالة؟', 'What does this message mean?'), opts: m.mean.map((o, i) => [L(...o), !i]),
          ok: L('صحيح! ', 'Correct! ') + m.gloss, no: L('ترجمها كلمة كلمة، بأيّ أداة ترجمة تحبّها.', 'Translate it word by word, with any translation tool you like.') },
        { q: L('ماذا تفعل حين تراها؟', 'What do you do when you see it?'), opts: m.act.map((o, i) => [L(...o), !i]),
          ok: L('نعم. الرسالة نفسها قالت لك أين تبحث.', 'Yes. The message itself told you where to look.'), no: L('فكّر: ماذا قالت الرسالة بالضبط؟ الحل يبدأ من هناك.', 'Think: what exactly did the message say? The fix starts there.') },
      ], (n, el) => {
        if (k < M.length - 1) { l5Later(ctx, () => { k++; msg.textContent = ''; show(); }, 1500); return; }
        say(msg, L('ثلاث رسائل حقيقية، وقرأتها أنت بالإنجليزية. الرسالة ليست فشلاً: هي تلميح يقول لك أين المشكلة.', 'Three real messages, and you read them in English yourself. A message is not a failure: it is a hint telling you where the problem is.'), 'gold');
        ctx.done(el);
      });
    };
    root.append(dlg, card, msg);
    show();
  } });

/* ===== 14 · the boss: three rounds, alone ===== */
SCENES.push({ id: 'boss', star: true, name: ['🚩 الزعيم', '🚩 The boss'], mins: 20,
  notes: [
    ['هذه المحطة يحلّها وحده. اسكت 20 دقيقة: لا تلميح، ولا إشارة بالعين. ابتعد قليلاً إن استطعت.', 'He solves this station alone. Stay silent for 20 minutes: no hints, not even with your eyes. Step away a little if you can.'],
    ['الوقت للتنظيم فقط. إن تجاوز 20 دقيقة وهو يحاول فدعه يكمل.', 'The clock is only for pacing. If he passes 20 minutes and is still trying, let him finish.'],
    ['ردّ الروبوت بعد كل هجوم فاشل هو التلميح الوحيد المسموح: يقول أين الثغرة.', 'The robot’s reply after each failed attack is the only hint allowed: it says where the hole is.'],
    ['نجمة الدرس الخامس على المنصة تُمنح إذا أنهى الجولات الثلاث بلا مساعدة.', 'Star 5 on the platform is earned if he finishes all three rounds without help.'],
    ['بعد الفوز: يقرأ جمل الجولة الأولى الخمس بصوت مسموع، مع الكلمات الإنجليزية.', 'After the win: he reads the five sentences of round 1 aloud, English words included.'],
  ],
  render(root, ctx) {
    head(root, this, L('معركة الزعيم: الروبوت الحرفي', 'Boss fight: the literal robot'), L('هذه المحطة لك وحدك. ثلاث جولات، 20 دقيقة، والأستاذ صامت.', 'This station is yours alone. Three rounds, 20 minutes, and your tutor stays silent.'));
    const face = h('div', { class: 'l5-bossface' }, '🤖'), hp = h('i'), clock = h('span', { class: 'chip ltr' }, '⏱ 00:00'), taunt = h('p', { class: 'hint' });
    const pane = h('div', { class: 'l5-pane' }), msg = h('p', { class: 'say' }), tabs = h('div', { class: 'tabs' });
    const setTaunt = (ar, en) => { taunt.textContent = '🤖 ' + L(ar, en); };
    root.append(h('div', { class: 'panel l5-boss' }, face, h('div', { class: 'l5-bossinfo' }, h('div', { class: 'row between' }, h('b', {}, L('الروبوت الحرفي', 'The literal robot')), clock), h('div', { class: 'rtrack' }, hp), taunt)), tabs, pane, msg);
    hp.style.cssText = 'width:100%;background:var(--rose)';
    if (!S.boss) {
      setTaunt('أنا أنفّذ الكلام حرفياً. هل كلامك دقيق بما يكفي لتهزمني؟', 'I do exactly what the words say. Are your words exact enough to beat me?');
      pane.append(h('div', { class: 'promises' }, [
        ['🧍', L('وحدك', 'On your own'), L('تحلّ بلا مساعدة. الأستاذ لا يلمّح.', 'You solve it without help. Your tutor gives no hints.')],
        ['⏱', L('20 دقيقة', '20 minutes'), L('الوقت للتنظيم فقط. لا تخسر إذا تأخّرت.', 'The clock is only for pacing. You do not lose if you run over.')],
        ['💬', L('اقرأ ردّ الروبوت', 'Read the robot’s reply'), L('إذا صدّ ضربتك فردّه يقول لك أين الثغرة.', 'If it blocks your hit, its reply tells you where the hole is.')],
      ].map(r => h('div', { class: 'panel promise' }, h('i', {}, r[0]), h('b', {}, r[1]), h('span', {}, r[2])))),
      h('div', { class: 'row' }, h('button', { class: 'btn big', type: 'button', onclick: () => { S.boss = { p: [0, 0, 0], t0: Date.now(), t1: 0 }; save(); Snd.play('win'); go(S.i); } }, L('ابدأ المعركة ⚔️', 'Start the fight ⚔️'))));
      return;
    }
    const B = S.boss, ROUNDS = [['رحلة العنوان', 'The URL trip'], ['الرقم 37', 'The number 37'], ['رسالة واتساب', 'A WhatsApp message']];
    let cur = B.p.indexOf(0), busy = false;
    const fmt = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
    const tick = () => { clock.textContent = '⏱ ' + fmt((B.t1 || Date.now()) - B.t0); };
    const iv = setInterval(tick, 1000);
    ctx.off.push(() => clearInterval(iv));
    const mission = (ar, en) => h('p', { class: 'mission' }, L(ar, en));
    const attack = fn => h('button', { class: 'btn big', type: 'button', onclick: fn }, L('هاجم ⚔️', 'Attack ⚔️'));
    const blocked = (ar, en) => { Snd.play('bad'); say(msg, L('الروبوت صدّ الضربة. ', 'The robot blocked the hit. ') + L(ar, en), 'no'); l5Show(msg); };
    const paintTop = () => {
      const alive = B.p.filter(x => !x).length;
      hp.style.cssText = `width:${alive / 3 * 100}%;background:var(--rose)`;
      face.textContent = alive ? '🤖' : '🏳️';
      tabs.replaceChildren(...ROUNDS.map((r, k) => h('button', { class: 'tab' + (k === cur ? ' on' : ''), type: 'button', onclick: () => { if (busy || k === cur) return; cur = k; Snd.play('click'); msg.textContent = ''; draw(); } }, (B.p[k] ? '✓ ' : '') + (k + 1) + ' · ' + L(...r))));
    };
    /* a round is won: the boss loses a third of its strength, then the next unfinished round opens */
    const hit = k => {
      const first = !B.p.every(Boolean);
      B.p[k] = 1;
      if (!B.t1 && B.p.every(Boolean)) B.t1 = Date.now();
      save();
      busy = true; Snd.play('good'); replay(face, 'shake'); l5Float(face, '💥'); FX.burst(...center(face), 30);
      const won = B.p.every(Boolean);
      setTaunt(won ? '…لا أجد ثغرة واحدة.' : 'آخ! هذه كانت دقيقة. لكن الجولة القادمة أصعب.', won ? '…I cannot find a single hole.' : 'Ouch! That one was exact. But the next round is harder.');
      cur = -1; paintTop(); l5Show(face);
      l5Later(ctx, () => {
        busy = false; cur = B.p.indexOf(0); msg.textContent = ''; draw();
        if (won && first) { Snd.play('win'); FX.confetti(180); }
      }, 1900);
    };

    /* round 1: lesson 3's trip, five sentences in order */
    const r1 = () => {
      const U = {
        u1: ['أكتب العنوان `URL` في المتصفح `browser` وأضغط Enter.', 'I type the address `URL` in the browser `المتصفح` and press Enter.'],
        u2: ['المتصفح يسأل دليل الأسماء `DNS` عن عنوان الموقع `IP address`.', 'The browser asks the name directory `DNS` for the site’s `IP address`.'],
        u3: ['المتصفح يرسل طلباً `request` إلى الخادم `server`.', 'The browser sends a `request` to the `server` `الخادم`.'],
        u4: ['الخادم يردّ باستجابة `response` فيها ملفات الصفحة.', 'The server answers with a `response` `استجابة` that holds the page’s files.'],
        u5: ['المتصفح يرسم الصفحة، فأراها على الشاشة.', 'The browser draws the page, and I see it on the screen.'],
      };
      const ids = Object.keys(U), seq = [];
      let order = shuffle(ids);
      while (order.join() === ids.join()) order = shuffle(ids);
      const atk = attack(() => {
        if (busy) return;
        const rows = bld.rows();
        let good = 0;
        rows.forEach((r, i) => { const ok = seq[i] === ids[i]; if (ok) good++; r.classList.remove('okd', 'bad'); r.classList.add(ok ? 'okd' : 'bad'); });
        if (good === ids.length) { say(msg, L('الجمل الخمس في مكانها. ضربة مباشرة!', 'All five sentences are in place. A direct hit!'), 'ok'); hit(0); }
        else { setTaunt('رحلتك فيها خطوة قبل أوانها.', 'Your trip has a step that comes too early.'); blocked(`${good} من 5 في مكانها الصحيح (الخضراء). عدّل الباقي وهاجم من جديد.`, `${good} of 5 are in the right place (the green ones). Fix the rest and attack again.`); }
      });
      atk.disabled = true;
      const bld = l5Builder({ lines: U, pool: order, seq, max: ids.length, busy: () => busy, change: () => { atk.disabled = seq.length < ids.length; } });
      setTaunt('الجولة الأولى: ماذا يحدث حين تفتح موقعاً؟ بالترتيب!', 'Round one: what happens when you open a site? In order!');
      pane.replaceChildren(mission('الجولة 1: رتّب الجمل الخمس. ماذا يحدث من كتابة العنوان حتى تظهر الصفحة؟', 'Round 1: order the five sentences. What happens from typing the address until the page appears?'), bld.el, h('div', { class: 'row' }, atk));
    };

    /* round 2: lesson 4's bulbs, with the total hidden */
    const r2 = () => {
      const V = [32, 16, 8, 4, 2, 1], bits = V.map(() => 0), total = h('div', { class: 'bin-total small' }, '000000 = ?');
      const bulbs = h('div', { class: 'bulbs' }, V.map((v, i) => h('button', { class: 'bulb', type: 'button', 'aria-label': String(v), onclick: e => {
        if (busy) return;
        const b = e.currentTarget; bits[i] ^= 1; b.classList.toggle('on', !!bits[i]); b.lastChild.textContent = bits[i];
        Snd.play(bits[i] ? 'pick' : 'click'); total.textContent = bits.join('') + ' = ?';
      } }, h('span', { class: 'bulb-v' }, v), h('span', { class: 'bulb-g' }), h('span', { class: 'bulb-b' }, 0))));
      const atk = attack(() => {
        if (busy) return;
        const s = V.reduce((a, v, i) => a + v * bits[i], 0);
        if (s === 37) { total.textContent = bits.join('') + ' = 37'; say(msg, L('37 بالنظام الثنائي! ضربة مباشرة!', '37 in binary! A direct hit!'), 'ok'); hit(1); }
        else { setTaunt('أنا أحسب بدقة. وأنت؟', 'I count exactly. Do you?'); blocked(`مصابيحك تساوي ${s}، والمطلوب 37.`, `Your bulbs add up to ${s}, and 37 is wanted.`); }
      });
      setTaunt('الجولة الثانية: لغتي أنا. 0 و 1 فقط.', 'Round two: my own language. Only 0 and 1.');
      pane.replaceChildren(mission('الجولة 2: اكتب الرقم 37 بالنظام الثنائي (binary). أضئ المصابيح الصحيحة ثم هاجم. المجموع مخفيّ هذه المرة!', 'Round 2: write the number 37 in binary. Light the right bulbs, then attack. The total is hidden this time!'), bulbs, total, h('div', { class: 'row' }, atk));
    };

    /* round 3: steps for sending a WhatsApp message; four of the nine lines are vague traps */
    const r3 = () => {
      const W = {
        a: ['افتح تطبيق واتساب `WhatsApp`.', 'Open the WhatsApp app.'], b: ['اضغط على اسم «خالد» في قائمة المحادثات.', 'Tap the name “Khalid” in the chat list.'],
        c: ['اضغط على خانة الكتابة في الأسفل.', 'Tap the typing box at the bottom.'], d: ['اكتب: «السلام عليكم».', 'Type: “Salam alaykum”.'], e: ['اضغط زر الإرسال ➤.', 'Tap the send button ➤.'],
        x1: ['افتح التطبيق.', 'Open the app.'], x2: ['اختر شخصاً.', 'Choose someone.'], x3: ['اكتب رسالة.', 'Write a message.'], x4: ['أرسلها.', 'Send it.'],
      };
      const NEED = { a: 0, b: 1, c: 2, d: 3, e: 4 }, seq = [];
      const DONE = {
        a: ['فتحت واتساب. أرى قائمة المحادثات.', 'I opened WhatsApp. I see the chat list.'], b: ['فتحت محادثة خالد.', 'I opened the chat with Khalid.'],
        c: ['ضغطت على خانة الكتابة. ظهرت لوحة المفاتيح. ⌨️', 'I tapped the typing box. The keyboard came up. ⌨️'], d: ['كتبت: السلام عليكم. ظهر زر الإرسال.', 'I typed: Salam alaykum. The send button appeared.'], e: ['أُرسلت الرسالة إلى خالد. ✓✓', 'The message went to Khalid. ✓✓'],
      };
      const EARLY = {
        b: ['أين قائمة المحادثات؟ واتساب مغلق، وأنا أنظر إلى الشاشة الرئيسية.', 'Where is the chat list? WhatsApp is closed, and I am looking at the home screen.'],
        c: ['لا أرى خانة كتابة. لم أفتح محادثة خالد بعد.', 'I see no typing box. I have not opened the chat with Khalid yet.'],
        d: ['أكتب أين؟ لوحة المفاتيح لم تظهر، لأنني لم أضغط على خانة الكتابة.', 'Type where? The keyboard is not up, because I never tapped the typing box.'],
        e: ['لا يوجد ما أرسله. لم أكتب شيئاً، وزر الإرسال لم يظهر.', 'There is nothing to send. I typed nothing, and the send button is not there.'],
      };
      const vague = (id, st) => (id === 'x1' ? ['أيّ تطبيق؟ لم تقل اسمه. فتحت الآلة الحاسبة. 🧮', 'Which app? You did not name it. I opened the calculator. 🧮']
        : id === 'x2' ? (st === 1 ? ['من هو «شخص»؟ لم تقل اسماً. اخترت أول اسم: «مجموعة العائلة». رسالتك ستصل إلى الجميع! 😳', 'Who is “someone”? You gave no name. I chose the first one: “Family group”. Everybody will get your message! 😳'] : ['أختار شخصاً من أين؟ ومن هو؟ لم تقل اسماً.', 'Choose someone from where? And who? You gave no name.'])
        : id === 'x3' ? (st === 3 ? ['ماذا أكتب؟ لم تقل. كتبت كلمة «رسالة» كما هي. 😅', 'Write what? You did not say. I typed the word “message” as it is. 😅'] : ['ماذا أكتب؟ وأين؟ لم تقل.', 'Write what? And where? You did not say.'])
        : ['أرسل ماذا؟ وكيف؟ لا أجد زرّاً اسمه «أرسلها».', 'Send what? And how? I cannot find a button called “Send it”.']);
      /* run the chosen lines literally; stop at the first one the robot cannot carry out */
      const sim = () => {
        const out = [];
        let st = 0;
        for (let i = 0; i < seq.length; i++) {
          const id = seq[i];
          if (!(id in NEED)) { out.push({ i, st, alt: id, fail: vague(id, st) }); break; }
          if (st !== NEED[id]) { out.push({ i, st, fail: EARLY[id] }); break; }
          st++; out.push({ i, st, say: DONE[id] });
        }
        return out;
      };
      const phone = h('div', { class: 'l5-phone' }), bub = h('div', { class: 'bubble' });
      const screen = (st, alt) => {
        const NAMES = [['🏠', L('مجموعة العائلة', 'Family group')], ['👤', L('خالد', 'Khalid')], ['💼', L('العمل', 'Work')]], hello = L('السلام عليكم', 'Salam alaykum');
        phone.replaceChildren(...(alt === 'x1' ? [h('div', { class: 'l5-pbig' }, '🧮'), h('small', {}, L('الآلة الحاسبة', 'Calculator'))]
          : st === 0 ? [h('div', { class: 'l5-apps' }, ['💬', '🧮', '📷', '🎵'].map(a => h('i', {}, a)))]
          : st === 1 ? [h('div', { class: 'l5-phead' }, 'WhatsApp')].concat(NAMES.map((n, i) => h('div', { class: 'l5-prow' + (alt === 'x2' && !i ? ' on' : '') }, h('i', {}, n[0]), h('span', {}, n[1]))))
          : [h('div', { class: 'l5-phead' }, '👤 ' + L('خالد', 'Khalid')), h('div', { class: 'l5-pchat' }, st === 5 ? h('span', { class: 'l5-pmsg' }, hello + ' ✓✓') : null),
            h('div', { class: 'l5-pbox' + (st >= 3 ? ' on' : '') }, h('span', {}, st === 4 ? hello : alt === 'x3' && st === 3 ? L('رسالة', 'message') : L('اكتب رسالة…', 'Type a message…')), st === 4 ? h('b', {}, '➤') : null)]));
      };
      const run = async () => {
        if (busy || seq.length < 5) return;
        busy = true; atk.disabled = true; msg.textContent = '';
        const rows = bld.rows(), out = sim();
        rows.forEach(r => r.classList.remove('run', 'okd', 'bad'));
        screen(0); bub.textContent = '🤖 …'; l5Show(phone);
        let sent = false;
        for (const o of out) {
          rows[o.i].classList.add('run'); Snd.play('step');
          await sleep(REDUCE ? 80 : 850); if (!ctx.alive) return;
          rows[o.i].classList.remove('run');
          screen(o.st, o.alt);
          if (o.fail) { rows[o.i].classList.add('bad'); bub.textContent = '🤖 ' + L(...o.fail); break; }
          rows[o.i].classList.add('okd'); bub.textContent = '🤖 ' + L(...o.say); sent = o.st === 5;
          await sleep(REDUCE ? 80 : 750); if (!ctx.alive) return;
        }
        busy = false; atk.disabled = false;
        if (sent) { say(msg, L('الرسالة وصلت إلى خالد، والروبوت لم يجد ثغرة واحدة. ضربة قاضية!', 'The message reached Khalid, and the robot found not one hole. A knockout!'), 'ok'); hit(2); }
        else blocked('اقرأ ردّه عند الجوال: فيه الثغرة. عدّل خطواتك وهاجم من جديد.', 'Read its reply by the phone: the hole is in there. Fix your steps and attack again.');
      };
      const atk = attack(run);
      atk.disabled = true;
      const bld = l5Builder({ lines: W, pool: shuffle(Object.keys(W)), seq, max: 5, busy: () => busy, change: () => { atk.disabled = seq.length < 5; } });
      setTaunt('الجولة الأخيرة: سأنفّذ خطواتك على جوال حقيقي. كلمة غامضة واحدة وتخسر الضربة.', 'The last round: I will run your steps on a real phone. One vague word and the hit is lost.');
      screen(0); bub.textContent = L('🤖 أنتظر خطواتك الخمس.', '🤖 I am waiting for your five steps.');
      pane.replaceChildren(mission('الجولة 3: أرسل «السلام عليكم» إلى خالد على واتساب. اختر خمس خطوات تنجو من الروبوت الحرفي، ورتّبها.', 'Round 3: send “Salam alaykum” to Khalid on WhatsApp. Choose five steps that survive the literal robot, and put them in order.'), bld.el, h('div', { class: 'row' }, atk), h('div', { class: 'l5-phonewrap' }, phone, bub));
    };

    const victory = () => {
      setTaunt('حرفياً… أنا مهزوم. كلامك صار دقيقاً.', 'Literally… I am beaten. Your words became exact.');
      pane.replaceChildren(h('div', { class: 'result l5-win' }, h('div', { class: 'badge' }, '🏆'), h('h2', {}, L('هزمت الزعيم وحدك!', 'You beat the boss on your own!')),
        h('div', { class: 'chip ltr' }, '⏱ ' + fmt(B.t1 - B.t0)),
        h('p', {}, L('شرحت رحلة العنوان، وكتبت 37 بلغة الحاسوب، وكتبت خطوات لم يجد فيها الروبوت ثغرة.', 'You explained the trip of an address, wrote 37 in the computer’s language, and wrote steps the robot could find no hole in.')),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => { S.boss = null; save(); go(S.i); } }, L('↺ أعد المعركة', '↺ Fight again'))));
      ctx.done(face);
    };
    const draw = () => { paintTop(); if (cur < 0) victory(); else [r1, r2, r3][cur](); };
    tick(); draw();
  } });

/* ===== 15 · dictionary, 16 · teach-back, 17 · finale ===== */
dictStation({ title: ['عشر كلمات صارت لك', 'Ten words are now yours'], terms: [
  ['computational thinking', 'التفكير الحسابي', 'تفكّر في المشكلة بطريقة يستطيع الحاسوب تنفيذها', 'Thinking about a problem in a way a computer can carry out'],
  ['decomposition', 'التفكيك', 'تقسيم المشكلة إلى أجزاء صغيرة', 'Breaking a problem into small parts'],
  ['pattern', 'نمط', 'شيء يتكرّر', 'Something that repeats'],
  ['abstraction', 'التجريد', 'إهمال التفاصيل غير المهمة', 'Ignoring the details that do not matter'],
  ['algorithm', 'خوارزمية', 'خطوات مرتبة ودقيقة', 'Exact steps in order'],
  ['sequence', 'تسلسل', 'خطوة بعد خطوة', 'One step after another'],
  ['condition', 'شرط', 'إذا… فـ…', 'If… then…'],
  ['repetition', 'تكرار', 'إعادة الخطوة أكثر من مرة', 'Doing a step more than once'],
  ['flowchart', 'مخطط انسيابي', 'الخطوات مرسومة بأشكال وأسهم', 'The steps drawn with shapes and arrows'],
  ['pseudocode', 'شيفرة زائفة', 'خطوات بكلام عادي قبل الكود', 'Steps in plain words, before the code'],
] });

teachStation({
  qs: [
    [['لماذا صبّ الروبوت الماء على الطاولة؟ وماذا تعلّمنا من ذلك؟', 'Why did the robot pour the water on the table? And what did we learn from it?'], ['لأن الحاسوب ينفّذ الكلام حرفياً ولا يخمّن، والتعليمة لم تقل «في الكوب». لذلك نكتب خوارزمية `algorithm`: خطوات مرتبة ودقيقة.', 'Because a computer does exactly what the words say and never guesses, and the instruction never said “into the cup”. That is why we write an `algorithm`: exact steps in order.']],
    [['ما الأشكال الثلاثة في المخطط الانسيابي `flowchart`؟ وماذا نكتب في كل شكل؟', 'What are the three shapes in a `flowchart`? And what goes in each one?'], ['البيضاوي للبداية والنهاية، المستطيل للفعل، والمعيّن للسؤال مثل «هل تمطر؟»، ويخرج منه طريقان: نعم و لا.', 'The oval for the start and the end, the rectangle for an action, and the diamond for a question such as “Is it raining?”, with two paths leaving it: yes and no.']],
  ],
  sents: ['An algorithm is steps in order.', 'I break a big job into small jobs.', 'A diamond is a question.'],
});

finaleStation({
  title: ['هزمت الروبوت الحرفي يا مازن', 'You beat the literal robot, Mazen'],
  shape: ['هذه كوكبة اليوم: رأس روبوت 🤖. الروبوت الذي ينفّذ كلامك حرفياً، وقد صرت تعرف كيف تكلّمه.', 'This is today’s constellation: a robot’s head 🤖. The robot that does exactly what you say, and now you know how to talk to it.'],
  certK: ['✦ الدرس الخامس: الروبوت الحرفي ✦', '✦ Lesson five: the literal robot ✦'],
  cert: ['فكّر بالأدوات الأربع، ورسم مخططاً انسيابياً، وكتب خطوات لا يخطئ فيها الروبوت.', 'thought with the four tools, built a flowchart, and wrote steps the robot cannot get wrong.'],
  badges: () => (S.boss && S.boss.t1 ? ['⚔️ ' + L(`هزم الزعيم وحده في ${Math.max(1, Math.round((S.boss.t1 - S.boss.t0) / 60000))} د`, `Beat the boss alone in ${Math.max(1, Math.round((S.boss.t1 - S.boss.t0) / 60000))} min`)] : []),
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن. تُصحَّح فوراً وترى درجتك من 21.', '15 questions you solve on Mazen’s platform. They are marked at once and you see your score out of 21.']],
    ['✏️', ['المخطط · على ورقة', 'The chart · on paper'], ['ارسم من الذاكرة مخطط «أكبر ثلاثة أرقام»: البيضاوي للبداية والنهاية، المستطيل للفعل، والمعيّن للسؤال. صوّر الورقة وارفعها في السؤال الأخير.', 'Redraw the “largest of three” flowchart from memory: the oval for start and end, the rectangle for an action, the diamond for a question. Photograph the sheet and upload it in the last question.']],
    ['🥪', ['خوارزمية من حياتك', 'An algorithm from your life'], ['اكتب خطوات مرقّمة لمهمة حقيقية، مثل عمل ساندويتش. اطلب من أحد أفراد أسرتك أن ينفّذها حرفياً مثل الروبوت، ثم اكتب: في أيّ خطوة تعطّلت، وكيف أصلحتها؟', 'Write numbered steps for a real task, such as making a sandwich. Ask someone in your family to follow them literally, like the robot, then write: at which step did it break, and how did you fix it?']],
  ],
  next: ['في المرة القادمة: البرمجيات والأجهزة، وكيف نشخّص الأعطال ونصلحها.', 'Next time: software, devices, and how to find and fix problems.'],
  notes: [
    ['نجمة الدرس الخامس على المنصة تُمنح إذا هزم الزعيم (الجولات الثلاث) بلا مساعدة.', 'Star 5 on the platform is earned if he beat the boss (all three rounds) without help.'],
    ['إن احتاج مساعدة في الزعيم فقل له بخفّة: النجمة تنتظرك. أعد المعركة في بداية الدرس القادم.', 'If he needed help with the boss, say lightly: the star is waiting for you. Fight again at the start of next lesson.'],
    ['ذكّره بالورقة: يرسم مخطط «أكبر ثلاثة أرقام» من الذاكرة ويرفع صورته في السؤال الأخير من الواجب.', 'Remind him of the paper task: he redraws the “largest of three” chart from memory and uploads a photo in the last homework question.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس السادس.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 6.'],
  ],
});
