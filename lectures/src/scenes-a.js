const MOODS = [['😰', 'متوتر', 'Nervous'], ['😕', 'غير متأكد', 'Unsure'], ['😐', 'عادي', 'Neutral'], ['🙂', 'فضولي', 'Curious'], ['🤩', 'متحمّس', 'Excited']];
function moodRow(sel, onpick) {
  const row = h('div', { class: 'moods' });
  MOODS.forEach((m, k) => row.append(h('button', { class: 'mood' + (sel === k ? ' on' : ''), type: 'button', onclick: e => {
    [...row.children].forEach(c => c.classList.remove('on')); e.currentTarget.classList.add('on'); Snd.play('pick'); onpick(k, e.currentTarget);
  } }, h('span', { class: 'mood-face' }, m[0]), h('span', {}, L(m[1], m[2])))));
  return row;
}

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['دع مازن يضغط «ابدأ الرحلة» بنفسه. من الآن الفأرة بيده طوال المحاضرة.', 'Let Mazen press “Start the journey” himself. From now on the mouse stays in his hands.'],
    ['قل له: اليوم لا حفظ ولا اختبار. هدف واحد: أن تخرج وأنت تعرف ما هذا المجال ولماذا يستحق.', 'Tell him: no memorizing and no test today. One goal: leave knowing what this field is and why it is worth it.'],
    ['اختصارات: N للملاحظات، M للخريطة، الأسهم للتنقل. زر الخريطة فيه «تصفير التقدّم» بعد تجربتك.', 'Shortcuts: N for notes, M for the map, arrow keys to move. The map has “Reset progress” for after your rehearsal.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, NAME()));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الأولى · دبلوم برمجة الويب', 'Lecture one · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً بك يا', 'Welcome,')),
      slot,
      h('p', { class: 'w-line' }, L('رحلتك في عالم البرمجة تبدأ من هنا', 'Your journey into programming starts here')),
      h('div', { class: 'w-promise' }, [L('بلا حفظ', 'No memorizing'), L('بلا اختبارات', 'No exams'), L('فقط فضول ولعب', 'Just curiosity and play')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ابدأ الرحلة ✦', 'Start the journey ✦')),
      h('p', { class: 'w-hint' }, L('16 نجمة بانتظارك. اجمعها كلها لتكشف كوكبتك السرّية.', '16 stars are waiting. Collect them all to reveal your secret constellation.')));
    Sky.formText(NAME(), slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · mood check ===== */
SCENES.push({ id: 'mood', star: true, name: ['كيف شعورك؟', 'How do you feel?'], mins: 3,
  notes: [
    ['لا تعلّق على اختياره ولا تصحّحه. قل فقط: شكراً لصراحتك.', 'Do not judge or correct his choice. Just say: thanks for being honest.'],
    ['شاركه شعورك أنت في أول يوم برمجة لك. هذا يكسر الحاجز.', 'Share how you felt on your own first day of programming. It breaks the ice.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل أن نبدأ… كيف تشعر تجاه البرمجة؟', 'Before we start… how do you feel about programming?'), L('لا توجد إجابة صحيحة أو خاطئة. اختر ما تشعر به فعلاً.', 'There is no right or wrong answer. Pick what you truly feel.'));
    const msg = h('p', { class: 'say' });
    const promises = h('div', { class: 'promises', hidden: true }, [
      ['🙋', L('لا يوجد سؤال غبي', 'No silly questions'), L('اسأل عن أي شيء، في أي لحظة.', 'Ask about anything, at any moment.')],
      ['🧪', L('الخطأ مسموح… ومطلوب', 'Mistakes are welcome'), L('كل خطأ اليوم يعطيك معلومة جديدة.', 'Every mistake today teaches you something new.')],
      ['🖱️', L('أنت من يجرّب', 'You do the clicking'), L('أنت تضغط وتكتب وتلعب، وأنا أرشدك فقط.', 'You tap, type and play. I only guide.')],
    ].map(p => h('div', { class: 'panel promise' }, h('i', {}, p[0]), h('b', {}, p[1]), h('span', {}, p[2]))));
    const pick = (k, btn) => {
      S.mood0 = k; save();
      say(msg, k <= 1 ? L('شعور طبيعي تماماً. كل مبرمج تعرفه بدأ بهذا الشعور نفسه. سنرى كيف يتغيّر بعد قليل.', 'Completely normal. Every programmer you know started with this exact feeling. Let us see how it changes.')
        : k === 2 ? L('جميل. اليوم سنحرّك هذا المؤشر قليلاً.', 'Fair enough. Let us move that needle today.')
        : L('رائع! لنرفعها أكثر.', 'Love it! Let us push it even higher.'), 'gold');
      promises.hidden = false;
      if (btn) ctx.done(btn);
    };
    root.append(moodRow(S.mood0, pick), msg, h('p', { class: 'sec-label' }, L('ثلاثة وعود لهذه المحاضرة', 'Three promises for this lecture')), promises);
    if (S.mood0 != null) promises.hidden = false;
  } });

/* ===== 2 · code is everywhere ===== */
const USED = [
  ['⏰', 'منبّه الجوال', 'Phone alarm', 'برنامج صغير يسأل كل ثانية: هل حان الوقت؟', 'A tiny program asks every second: is it time yet?'],
  ['💬', 'واتساب وسناب', 'Chat apps', 'رسالتك تتحوّل إلى أصفار وآحاد وتقطع آلاف الكيلومترات في أقل من ثانية.', 'Your message turns into 0s and 1s and crosses thousands of kilometres in under a second.'],
  ['🗺️', 'الخرائط', 'Maps', 'خوارزمية تختار أسرع طريق من بين ملايين الاحتمالات.', 'An algorithm picks the fastest route out of millions of options.'],
  ['🍔', 'تطبيق توصيل', 'Food delivery', 'موقع + قاعدة بيانات + خريطة. هذا بالضبط ما ستتعلّم بناءه.', 'A website + a database + a map. Exactly what you will learn to build.'],
  ['💳', 'الدفع والتحويل', 'Payments', 'كود يتأكد من هويتك ويحمي أموالك بالتشفير.', 'Code checks it is really you and protects your money with encryption.'],
  ['🎮', 'لعبة', 'A game', 'عالم كامل من الكود: الحركة، الفيزياء، وحتى ذكاء الخصم.', 'A whole world made of code: movement, physics, even the opponent’s brain.'],
  ['▶️', 'يوتيوب وتيك توك', 'Video apps', 'خوارزمية تتعلّم ذوقك وتقترح عليك الفيديو التالي.', 'An algorithm learns your taste and suggests the next video.'],
  ['🚗', 'السيارة', 'A car', 'السيارة الحديثة فيها عشرات الحواسيب الصغيرة تدير المحرك والفرامل والشاشة.', 'A modern car has dozens of small computers running the engine, brakes and screen.'],
  ['🚦', 'إشارة المرور', 'Traffic light', 'برنامج بسيط يكرّر الخطوات نفسها طوال اليوم. ستكتب مثله قريباً.', 'A simple program repeating the same steps all day. You will write one like it soon.'],
  ['🏛️', 'أبشر وتوكلنا', 'Government apps', 'موقع وتطبيق مربوطان بقاعدة بيانات ضخمة. من يبنيها؟ مطوّرو ويب.', 'A site and an app tied to a huge database. Who builds them? Web developers.'],
  ['🔎', 'بحث قوقل', 'Google search', 'يفتّش في مليارات الصفحات ويعطيك الجواب في أقل من ثانية.', 'It searches billions of pages and answers in under a second.'],
  ['🛒', 'متجر إلكتروني', 'Online store', 'صفحة منتج + سلة + دفع = موقع ويب كامل.', 'Product page + cart + checkout = a complete website.'],
];
SCENES.push({ id: 'everywhere', star: true, name: ['الكود في كل مكان', 'Code is everywhere'], mins: 5,
  notes: [
    ['اسأله أولاً: ما أول شيء فعلته بجوالك اليوم؟ ثم دعه يضغط.', 'Ask first: what was the first thing you did on your phone today? Then let him tap.'],
    ['توقّف عند بطاقة التوصيل: هذا بالضبط نوع المواقع التي سيبنيها في الدبلوم.', 'Pause on the food-delivery card: this is exactly the kind of site he will build in the diploma.'],
  ],
  render(root, ctx) {
    head(root, this, L('يومك كله يعمل بالكود', 'Your whole day runs on code'), L('اضغط على كل شيء استخدمته اليوم واكتشف ما وراءه.', 'Tap everything you used today and see what is behind it.'));
    const punch = h('p', { class: 'say gold' });
    let n = 0;
    root.append(h('div', { class: 'tiles' }, USED.map(u => h('button', { class: 'tile', type: 'button', onclick: e => {
      const t = e.currentTarget, on = t.classList.toggle('on');
      n += on ? 1 : -1; Snd.play(on ? 'pick' : 'click');
      if (n >= 3) { say(punch, L(`اليوم استخدمت ${n} من هذه الأشياء، وكلها تعمل بالكود. وكل واحد منها بناه أشخاص بدؤوا من الصفر… مثلك تماماً.`, `You used ${n} of these today, and every one runs on code. Each was built by people who started from zero… exactly like you.`), 'gold'); ctx.done(t); }
      else punch.textContent = '';
    } }, h('span', { class: 'tile-in' }, h('span', { class: 'tile-f' }, h('i', {}, u[0]), h('b', {}, L(u[1], u[2]))), h('span', { class: 'tile-b' }, L(u[3], u[4])))))), punch);
    extras(root, ['arProg', 'schools']);
  } });

/* ===== 3 · inside the computer ===== */
SCENES.push({ id: 'computer', star: true, name: ['داخل الكمبيوتر', 'Inside the computer'], mins: 5,
  notes: [
    ['قبل أن يبدأ اسأله: برأيك ماذا يفعل الكمبيوتر بالضبط؟', 'Before he starts, ask: what do you think a computer actually does?'],
    ['آخر عنصر (شاشة اللمس) فخّ جميل: إدخال وإخراج معاً. الإجابتان صحيحتان.', 'The last item (touchscreen) is a nice trap: input and output at once. Both answers are right.'],
  ],
  render(root, ctx) {
    head(root, this, L('كل كمبيوتر في العالم يفعل 4 أشياء فقط', 'Every computer in the world does just 4 things'), L('ضع كل قطعة في مكانها الصحيح.', 'Put each part where it belongs.'));
    const BINS = { in: ['إدخال', 'Input', 'معلومات تدخل', 'Information goes in'], proc: ['معالجة', 'Process', 'تفكير وحساب', 'Thinking and calculating'], store: ['تخزين', 'Storage', 'حفظ وتذكّر', 'Saving and remembering'], out: ['إخراج', 'Output', 'نتيجة تخرج', 'Results come out'] };
    const HINT = { in: L('فكّر: هذه القطعة تُدخل معلومات إلى الكمبيوتر.', 'Think: this part sends information into the computer.'), proc: L('فكّر: هذه القطعة هي التي تحسب وتقرّر.', 'Think: this part does the calculating and deciding.'), store: L('فكّر: هذه القطعة تحفظ الأشياء لوقت لاحق.', 'Think: this part keeps things for later.'), out: L('فكّر: هذه القطعة تعرض لك النتيجة.', 'Think: this part shows you the result.') };
    const items = shuffle([['⌨️', 'لوحة المفاتيح', 'Keyboard', 'in'], ['🎤', 'الميكروفون', 'Microphone', 'in'], ['📷', 'الكاميرا', 'Camera', 'in'], ['🧠', 'المعالج CPU', 'Processor (CPU)', 'proc'], ['💾', 'القرص SSD', 'Disk (SSD)', 'store'], ['🖥️', 'الشاشة', 'Screen', 'out'], ['🔊', 'السماعة', 'Speaker', 'out'], ['🖨️', 'الطابعة', 'Printer', 'out']]);
    items.push(['📱', 'شاشة اللمس', 'Touchscreen', 'in out']);
    let k = 0;
    const card = h('div', { class: 'sort-card' }), msg = h('p', { class: 'say' }), slots = {};
    const fin = h('div', { class: 'panel finale-note', hidden: true },
      h('p', {}, h('b', {}, L('وأنت أيضاً تعمل هكذا: ', 'You work this way too: ')), L('عيناك وأذناك إدخال، دماغك معالجة، ذاكرتك تخزين، وكلامك إخراج.', 'your eyes and ears are input, your brain is the processor, your memory is storage, and your speech is output.')),
      h('p', { class: 'wow' }, L('🚀 الجوال الذي في جيبك أقوى بأكثر من مئة ألف مرة من الحاسوب الذي أوصل الإنسان إلى القمر عام 1969.', '🚀 The phone in your pocket is over a hundred thousand times more powerful than the computer that took humans to the Moon in 1969.')));
    const show = () => {
      if (k >= items.length) { card.replaceChildren(h('i', {}, '✅'), h('span', {}, L('أحسنت! كل شيء في مكانه.', 'Well done! Everything is in place.'))); fin.hidden = false; Snd.play('win'); ctx.done(card); return; }
      const it = items[k];
      card.replaceChildren(h('i', {}, it[0]), h('span', {}, L(it[1], it[2]), h('small', {}, ` ${k + 1} / ${items.length}`)));
      replay(card, 'in');
    };
    const bins = h('div', { class: 'bins' }, Object.keys(BINS).map(id => {
      slots[id] = h('span', { class: 'bin-items' });
      return h('button', { class: 'bin b-' + id, type: 'button', onclick: e => {
        if (k >= items.length) return;
        const it = items[k], b = e.currentTarget;
        if (it[3].split(' ').includes(id)) {
          slots[id].append(h('span', {}, it[0])); Snd.play('good'); FX.burst(...center(b), 12);
          say(msg, it[3].includes(' ') ? L('ذكي! شاشة اللمس إدخال وإخراج في الوقت نفسه.', 'Sharp! A touchscreen is input and output at the same time.') : L('صحيح!', 'Correct!'), 'ok');
          k++; show();
        } else { replay(b, 'shake'); Snd.play('bad'); say(msg, HINT[it[3].split(' ')[0]], 'no'); }
      } }, h('b', {}, L(BINS[id][0], BINS[id][1])), h('em', {}, L(BINS[id][1], BINS[id][0])), h('small', {}, L(BINS[id][2], BINS[id][3])), slots[id]);
    }));
    root.append(card, bins, msg, fin);
    show();
    extras(root, ['howcomp', 'inside']);
  } });

/* ===== 4 · binary bulbs ===== */
SCENES.push({ id: 'binary', star: true, name: ['لغة الأصفار والآحاد', 'The language of 0 and 1'], mins: 7,
  notes: [
    ['دعه يكتشف وحده أن كل مصباح قيمته ضعف الذي على يمينه. لا تشرحها مسبقاً.', 'Let him discover alone that each bulb is worth double the one to its right. Do not explain it first.'],
    ['بعد المهام الثلاث: اطلب منه أن يصنع عمره، ثم يكتب اسم صديق في الخانة.', 'After the three missions: ask him to make his age, then type a friend’s name in the box.'],
  ],
  render(root, ctx) {
    head(root, this, L('الكمبيوتر يفهم شيئين فقط: 0 و 1', 'A computer understands only two things: 0 and 1'), L('مطفأ = 0، مضيء = 1. اضغط المصابيح وراقب الرقم.', 'Off = 0, on = 1. Tap the bulbs and watch the number.'));
    const vals = [32, 16, 8, 4, 2, 1], bits = vals.map(() => 0), targets = [5, 12, 25];
    let ti = 0;
    const total = h('div', { class: 'bin-total' }, '000000 = 0'), mission = h('p', { class: 'mission' }), msg = h('p', { class: 'say' });
    const showMission = () => mission.replaceChildren(...(ti < 3
      ? [L(`المهمة ${ti + 1} من 3: أضئ المصابيح لتصنع الرقم `, `Mission ${ti + 1} of 3: light the bulbs to make `), h('b', {}, targets[ti])]
      : [L('مهمة حرّة: اصنع عمرك بالمصابيح!', 'Free play: make your age with the bulbs!')]));
    const upd = () => {
      const s = vals.reduce((a, v, k) => a + v * bits[k], 0);
      total.textContent = bits.join('') + ' = ' + s;
      if (ti < 3 && s === targets[ti]) {
        ti++; Snd.play('good'); FX.burst(...center(total));
        say(msg, ti < 3 ? L('صحيح! 👏', 'Correct! 👏') : L('أنت الآن تعدّ بالنظام الثنائي! كل صورة وأغنية ورسالة في جوالك مصنوعة من مصابيح كهذه، لكنها بالمليارات وأصغر من ذرّة غبار.', 'You can now count in binary! Every photo, song and message on your phone is made of switches like these, only billions of them, each smaller than a speck of dust.'), 'ok');
        showMission();
        if (ti === 3) ctx.done(total);
      }
    };
    const bulbs = h('div', { class: 'bulbs' }, vals.map((v, k) => h('button', { class: 'bulb', type: 'button', 'aria-label': String(v), onclick: e => {
      const b = e.currentTarget; bits[k] ^= 1; b.classList.toggle('on', !!bits[k]); b.lastChild.textContent = bits[k];
      Snd.play(bits[k] ? 'pick' : 'click'); upd();
    } }, h('span', { class: 'bulb-v' }, v), h('span', { class: 'bulb-g' }), h('span', { class: 'bulb-b' }, 0))));
    const out = h('div', { class: 'bits' }), enc = new TextEncoder();
    const drawName = () => (out.dir = /[֐-ࣿ]/.test(inp.value) ? 'rtl' : 'ltr', out).replaceChildren(...Array.from(inp.value).filter(c => c.trim()).slice(0, 10).map(ch => h('div', { class: 'bit-ch' }, h('b', {}, ch),
      [...enc.encode(ch)].map(b => h('div', { class: 'bit-row' }, b.toString(2).padStart(8, '0').split('').map(x => h('i', { class: x === '1' ? 'on' : '' })))))));
    const inp = h('input', { class: 'field', id: 'bin-name', type: 'text', maxlength: 10, value: NAME(), dir: 'auto', 'aria-label': L('اكتب اسماً', 'Type a name'), oninput: drawName });
    root.append(mission, bulbs, total, msg,
      h('div', { class: 'panel name-bits' }, h('div', { class: 'row' }, h('label', { for: 'bin-name' }, L('هكذا يرى الكمبيوتر اسمك. جرّب أي اسم:', 'This is how a computer sees your name. Try any name:')), inp), out));
    showMission(); drawName();
    extras(root, ['binary']);
  } });

/* ===== 5 · the binary magician ===== */
SCENES.push({ id: 'magic', star: true, name: ['الساحر', 'The magician'], mins: 5,
  notes: [
    ['أنت الساحر هنا. مثّل الدور، ولا تكشف السر قبل أن يطلبه.', 'You are the magician here. Play it up, and do not reveal the secret before he asks.'],
    ['بعد الشرح أعد الخدعة ودعه هو يشرح لك كيف تعمل.', 'After the explanation, run the trick again and let him explain how it works.'],
  ],
  render(root, ctx) {
    head(root, this, L('خدعة قراءة الأفكار', 'The mind-reading trick'), L('سأعرف الرقم الذي في رأسك بخمسة أسئلة فقط.', 'I will find the number in your head with just five questions.'));
    const V = [16, 8, 4, 2, 1], card = h('div', { class: 'magic' });
    let ans = [];
    const think = () => {
      ans = [];
      card.replaceChildren(h('div', { class: 'magic-emoji' }, '🎩'),
        h('p', { class: 'q-text' }, L('اختر رقماً من 1 إلى 31 واحفظه في رأسك. لا تقله لأحد!', 'Pick a number from 1 to 31 and keep it in your head. Tell no one!')),
        h('button', { class: 'btn', type: 'button', onclick: () => { Snd.play('pick'); ask(); } }, L('اخترت رقمي ✓', 'I have my number ✓')));
      replay(card, 'flip');
    };
    const ask = () => {
      const k = ans.length, nums = [];
      for (let n = 1; n <= 31; n++) if (n & V[k]) nums.push(n);
      card.replaceChildren(h('div', { class: 'kicker' }, L(`البطاقة ${k + 1} من 5`, `Card ${k + 1} of 5`)),
        h('div', { class: 'magic-grid' }, nums.map(n => h('span', {}, n))),
        h('p', { class: 'q-text' }, L('هل رقمك موجود في هذه البطاقة؟', 'Is your number on this card?')),
        h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => pick(1) }, L('نعم', 'Yes')), h('button', { class: 'btn ghost', type: 'button', onclick: () => pick(0) }, L('لا', 'No'))));
      replay(card, 'flip');
    };
    const pick = v => { ans.push(v); Snd.play('click'); ans.length < 5 ? ask() : reveal(); };
    const reveal = async () => {
      const n = ans.reduce((a, v, i) => a + v * V[i], 0);
      if (!n) {
        card.replaceChildren(h('div', { class: 'magic-emoji' }, '🤔'), h('p', { class: 'q-text' }, L('أجبت «لا» على كل البطاقات، فرقمك ليس بين 1 و 31. لنجرّب من جديد.', 'You said “no” to every card, so your number is not between 1 and 31. Let us try again.')), h('button', { class: 'btn', type: 'button', onclick: think }, L('من جديد', 'Again')));
        return;
      }
      const num = h('div', { class: 'magic-num' }, '?');
      card.replaceChildren(h('p', { class: 'q-text' }, L('رقمك هو…', 'Your number is…')), num);
      replay(card, 'flip');
      for (let i = 0; i < 16; i++) { if (!ctx.alive) return; num.textContent = 1 + Math.floor(Math.random() * 31); Snd.play('step'); await sleep(60 + i * 9); }
      if (!ctx.alive) return;
      num.textContent = n; Snd.play('win'); FX.burst(...center(num), 60);
      card.append(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => explain(n) }, L('كيف عرفت؟ 🤫', 'How did you know? 🤫')), h('button', { class: 'btn ghost', type: 'button', onclick: think }, L('مرة أخرى', 'Again'))));
    };
    const explain = n => {
      card.replaceChildren(
        h('p', { class: 'q-text' }, L('كل بطاقة كانت مصباحاً! «نعم» = 1 و «لا» = 0', 'Every card was a bulb! “Yes” = 1 and “No” = 0')),
        h('div', { class: 'bulbs small' }, V.map((v, i) => h('div', { class: 'bulb' + (ans[i] ? ' on' : '') }, h('span', { class: 'bulb-v' }, v), h('span', { class: 'bulb-g' }), h('span', { class: 'bulb-b' }, ans[i]), h('span', { class: 'bulb-a' }, ans[i] ? L('نعم', 'Yes') : L('لا', 'No'))))),
        h('div', { class: 'bin-total small' }, V.filter((v, i) => ans[i]).join(' + ') + ' = ' + n),
        h('p', { class: 'film-cap' }, L('أنت كتبت رقمك بالنظام الثنائي دون أن تشعر. لا يوجد سحر… يوجد علم.', 'You wrote your number in binary without noticing. No magic here… just science.')),
        h('button', { class: 'btn ghost', type: 'button', onclick: think }, L('جرّب مع رقم آخر', 'Try another number')));
      replay(card, 'flip');
      ctx.done(card);
    };
    root.append(card);
    think();
  } });

/* ===== 6 · al-Khwarizmi ===== */
SCENES.push({ id: 'khwarizmi', star: true, name: ['الخوارزمي', 'Al-Khwarizmi'], mins: 4,
  notes: [
    ['اقرأ كل مشهد بهدوء كأنك تحكي قصة.', 'Read each beat slowly, like telling a story.'],
    ['الفكرة المهمة: هذا العلم جزء من تاريخه هو. اتركها تستقر لحظة قبل السؤال.', 'The key point: this science is part of his own history. Let it sink in before the question.'],
  ],
  render(root, ctx) {
    head(root, this, L('السرّ المخبّأ في كلمة Algorithm', 'The secret hidden in the word “algorithm”'));
    const beats = [
      { big: L('≈ 820 م', '≈ 820 CE'), cap: L('بغداد، قبل نحو 1200 سنة. في «بيت الحكمة» يجتمع ألمع علماء العالم.', 'Baghdad, about 1,200 years ago. The brightest scholars in the world gather at the House of Wisdom.') },
      { big: L('محمد بن موسى الخوارزمي', 'Muhammad ibn Musa al-Khwarizmi'), cap: L('عالِم كتب كتباً تشرح حلّ المسائل خطوة بخطوة، بطريقة يستطيع أي شخص أن يتبعها.', 'A scholar who wrote books explaining how to solve problems step by step, in a way anyone could follow.') },
      { morph: ['الخوارزمي', 'al-Khwarizmi', 'Algoritmi', 'Algorithm'], cap: L('تُرجمت كتبه إلى اللاتينية، فصار اسمه هناك Algoritmi… ثم أصبح الكلمة التي يستخدمها كل مبرمج اليوم.', 'His books were translated into Latin, where his name became Algoritmi… and then the word every programmer uses today.') },
      { big: L('الجبر ← Algebra', 'al-jabr → Algebra'), cap: L('وحتى كلمة Algebra جاءت من عنوان كتابه «الجبر والمقابلة».', 'Even the word “algebra” comes from the title of his book, “al-Jabr wa-l-Muqabala”.') },
      { big: L('وأنت تكمل الطريق', 'And you continue the path'), cap: L('العلم الذي ستدرسه يحمل اسماً عربياً. أنت لا تدخل عالماً غريباً عنك.', 'The science you are about to study carries an Arabic name. This is not a foreign world to you.') },
    ];
    let b = 0;
    const big = h('div', { class: 'film-big', dir: 'auto' }), cap = h('p', { class: 'film-cap' }), dots = h('div', { class: 'film-dots' }, beats.map(() => h('i'))), msg = h('p', { class: 'say' });
    const btn = h('button', { class: 'btn', type: 'button', onclick: () => { b++; Snd.play('pick'); show(); } }, L('أكمل القصة', 'Continue the story'));
    const quiz = h('div', { class: 'film-quiz', hidden: true }, h('p', { class: 'q-text' }, L('إذن… ما هي الخوارزمية؟', 'So… what is an algorithm?')),
      options([[L('قطعة داخل الكمبيوتر', 'A part inside the computer'), false], [L('خطوات مرتّبة لحل مشكلة', 'Ordered steps that solve a problem'), true], [L('لغة برمجة', 'A programming language'), false]], (ok, el) => {
        if (ok) { say(msg, L('بالضبط! وصفة الطبخ خوارزمية، وطريق الذهاب إلى الجامعة خوارزمية.', 'Exactly! A recipe is an algorithm. So is your route to the university.'), 'ok'); ctx.done(el); }
        else say(msg, L('ليس تماماً. تذكّر: الخوارزمي كان يشرح الحل خطوة بخطوة.', 'Not quite. Remember: al-Khwarizmi explained solutions step by step.'), 'no');
      }));
    const show = async () => {
      const bt = beats[b], my = b;
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k <= b));
      cap.textContent = bt.cap; replay(cap, 'reveal');
      if (b === beats.length - 1) { btn.hidden = true; quiz.hidden = false; }
      if (!bt.morph) { big.textContent = bt.big; replay(big, 'morph'); return; }
      for (const w of bt.morph) {
        if (!ctx.alive || b !== my) return;
        big.textContent = w; replay(big, 'morph'); Snd.play('step');
        await sleep(1300);
      }
    };
    root.append(h('div', { class: 'film' }, dots, big, cap, btn), quiz, msg);
    show();
    extras(root, ['arKhw']);
  } });
