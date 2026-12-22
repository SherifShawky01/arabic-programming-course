/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['مازن ليس عنده كمبيوتر الآن، فهذه المحاضرة لا تحتاج واحداً: فيها كمبيوتر تجريبي يضغط فيه ويفتح ويسمّي كما في الحقيقي.', 'Mazen has no computer for now, so this lecture needs none: it carries a practice computer where he taps, opens and names things as on a real one.'],
    ['تعمل على الجوال والتابلت. الشاشة الأكبر أريح، خاصة في محطتي «ابنِ ورشتك» و«محرّر الأكواد».', 'It works on a phone or tablet. A bigger screen is more comfortable, especially for the “Build your workshop” and “Code editor” stations.'],
    ['الجهاز بيد مازن طوال الدرس. N للملاحظات و M للخريطة، أو من الأزرار في الأعلى.', 'The device stays in Mazen’s hands all lesson. N for notes and M for the map, or use the buttons at the top.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('ورشتك', 'Your workshop'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الثانية · دبلوم برمجة الويب', 'Lecture two · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً من جديد يا مازن. اليوم نبني', 'Welcome back, Mazen. Today we build')),
      slot,
      h('p', { class: 'w-line' }, L('نفتح الكمبيوتر من الداخل، ونرتّب ملفاتك، وتفتح أول صفحة بيدك', 'We open the computer up, tidy your files, and you open your first page yourself')),
      h('div', { class: 'w-promise' }, [L('4 قطع فقط', 'Just 4 parts'), L('ملفات ومجلدات', 'Files and folders'), L('VS Code و Live Server', 'VS Code and Live Server')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('افتح الورشة ✦', 'Open the workshop ✦')),
      h('p', { class: 'w-hint' }, L('16 نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.', '16 new stars. Collect them all to reveal today’s constellation.')));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 4,
  notes: [
    ['المحطة التي يختارها تلمّح إلى موضوعه المفضّل. دوّنها: ستفيدك في واجب اليوم (اختر موضوعك).', 'The station he picks hints at his favourite topic. Note it: it helps with today’s homework (choose your topic).'],
    ['إن أخطأ في سؤال فلا تشرح من جديد. قل: سنمرّ عليها مرة ثانية في مكانها.', 'If he misses a question, do not re-teach. Say: we will meet it again in its place.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الورشة: ماذا بقي معك من الرحلة؟', 'Before the workshop: what stayed with you from the journey?'), L('اختر المحطة التي أعجبتك أكثر، ثم ثلاثة أسئلة سريعة.', 'Pick the station you liked most, then three quick questions.'));
    const FAV = [['💡', 'المصابيح 0 و 1', 'The 0 and 1 bulbs'], ['🎩', 'الساحر', 'The magician'], ['🤖', 'برمجة الروبوت', 'Programming the robot'], ['⌨️', 'أول كود', 'First code'], ['🌍', 'رحلة الضغطة', 'Journey of a click'], ['🍽️', 'الموقع مطعم', 'The site as a restaurant'], ['📱', 'تطبيق أحلامك', 'Your dream app'], ['🐞', 'صيّاد الأخطاء', 'Bug hunter']];
    const QS = [
      { q: L('الكمبيوتر يفهم شيئين فقط. ما هما؟', 'A computer understands only two things. What are they?'), opts: [[L('الحروف والأرقام', 'Letters and numbers'), false], ['0 ' + L('و', 'and') + ' 1', true], [L('الصور والأصوات', 'Pictures and sounds'), false]], ok: L('صحيح! مطفأ ومضيء.', 'Correct! Off and on.') },
      { q: L('كلمة Algorithm جاءت من اسم عالِم. من هو؟', 'The word “algorithm” comes from a scholar’s name. Who?'), opts: [[L('الخوارزمي', 'Al-Khwarizmi'), true], [L('ابن سينا', 'Ibn Sina'), false], [L('نيوتن', 'Newton'), false]], ok: L('نعم: خطوات مرتّبة لحل مشكلة.', 'Yes: ordered steps that solve a problem.') },
      { q: L('في «مطعم» الموقع، من هو المطبخ الذي لا يراه الزبون؟', 'In the website “restaurant”, which part is the kitchen the customer never sees?'), opts: [[L('الواجهة الأمامية Front end', 'The front end'), false], [L('الواجهة الخلفية Back end', 'The back end'), true], [L('المتصفح Browser', 'The browser'), false]], ok: L('ممتاز! الواجهة الخلفية (Back end).', 'Excellent! The back end.') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    let started = false;
    const start = () => {
      if (started) return;
      started = true; card.hidden = false;
      runQuiz(ctx, card, msg, QS, (n, el) => { say(msg, L('ذاكرتك شغّالة. الآن نبني فوقها.', 'Your memory is working. Now we build on it.'), 'gold'); ctx.done(el); });
    };
    const picks = h('div', { class: 'moods' }, FAV.map((f, k) => h('button', { class: 'mood' + (S.fav === k ? ' on' : ''), type: 'button', onclick: e => {
      [...picks.children].forEach(c => c.classList.remove('on')); e.currentTarget.classList.add('on');
      S.fav = k; save(); Snd.play('pick'); start();
    } }, h('span', { class: 'mood-face' }, f[0]), h('span', {}, L(f[1], f[2])))));
    card.style.alignSelf = 'center';
    root.append(picks, card, msg);
    if (S.fav != null) start();
  } });

/* ===== 2 · the messy desktop race ===== */
const MESSY = ['123.txt', 'FILE2.txt', 'New Text Document (2).txt', 'New Text Document.txt', 'Untitled (2).txt', 'Untitled.txt', 'a1.txt', 'aaa.txt', 'asdf.txt', 'b.txt', 'copy of copy.txt', 'copy.txt', 'doc.txt', 'doc1.txt', 'file.txt', 'final.txt', 'final2.txt', 'final_final.txt', 'important!!.txt', 'important.txt', 'last.txt', 'mmm.txt', 'new1.txt', 'real final.txt', 'stuff.txt', 'temp.txt', 'test.txt', 'test2.txt', 'x.txt', 'zzz.txt'];
const JUNK = [['قائمة مشتريات قديمة: خبز، حليب، تمر', 'An old shopping list: bread, milk, dates'], ['أرقام بلا عنوان: 4471 و 9920', 'Numbers with no title: 4471 and 9920'], ['مسودّة لم تكتمل…', 'A draft that was never finished…'], ['ملاحظة: اتصل بخالد', 'Note: call Khalid'], ['ملف فارغ', 'An empty file'], ['جدول مباريات الموسم الماضي', 'Last season’s match schedule'], ['asdf asdf asdf', 'asdf asdf asdf'], ['نسخة من نسخة من ملف آخر', 'A copy of a copy of another file']];
/* each folder: [Arabic meaning, ...files] */
const TIDY = {
  football: ['كرة القدم', 'goals-this-season.txt', 'match-schedule.txt', 'my-top-5-players.txt', 'stadium-address.txt', 'team-colors.txt', 'ticket-prices.txt'],
  family: ['العائلة', 'birthdays.txt', 'eid-visits.txt', 'grandmother-recipe.txt', 'shopping-list.txt', 'trip-plan.txt', 'wifi-name.txt'],
  money: ['المال', 'car-fuel-log.txt', 'monthly-budget.txt', 'phone-bill.txt', 'savings-goal.txt', 'things-to-buy.txt'],
  personal: ['شخصي', 'books-to-read.txt', 'daily-routine.txt', 'favorite-quotes.txt', 'goals-2027.txt', 'gym-plan.txt', 'movies-list.txt'],
  university: ['الجامعة', 'english-words.txt', 'exam-dates.txt', 'lesson-01-notes.txt', 'lesson-02-homework.txt', 'student-number.txt', 'teacher-emails.txt', 'weekly-timetable.txt'],
};
SCENES.push({ id: 'race', star: true, name: ['سباق سطح المكتب', 'The desktop race'], mins: 10,
  notes: [
    ['لا تساعده في الجولة الأولى. الإحباط الخفيف مقصود: هو الذي يجعل الجولة الثانية مقنعة.', 'Do not help in round one. The mild frustration is the point: it is what makes round two convincing.'],
    ['بعد السؤال اسأله: كيف يبدو سطح مكتبك أنت؟', 'After the question, ask: what does your own desktop look like?'],
    ['حين يصير عنده كمبيوتر: مجلدا messy-desktop و tidy-desktop جاهزان لإعادة السباق عليه.', 'When he gets a computer: the messy-desktop and tidy-desktop folders are ready for rerunning the race on it.'],
  ],
  render(root, ctx) {
    head(root, this, L('ثلاثون ملفاً… وواجب واحد ضائع', 'Thirty files… and one lost homework'), L('في أحد هذه الملفات «واجب الدرس الثاني». اعثر عليه بأسرع ما تستطيع.', 'One of these files holds “lesson 2 homework”. Find it as fast as you can.'));
    const clock = h('b', { class: 'timer' }, '0.0'), info = h('p', { class: 'mission' }), win = h('div', { class: 'desk' }), view = h('div', { class: 'viewer' }), msg = h('p', { class: 'say' }), res = h('div', { class: 'q-wrap', hidden: true });
    let t0 = 0, iv = 0, opened = 0;
    const R = {};
    const stop = () => { clearInterval(iv); iv = 0; return (performance.now() - t0) / 1000; };
    const startClock = () => { t0 = performance.now(); opened = 0; clearInterval(iv); iv = setInterval(() => { clock.textContent = ((performance.now() - t0) / 1000).toFixed(1); }, 100); };
    ctx.off.push(() => clearInterval(iv));
    const peek = (name, text, good) => {
      view.className = 'viewer' + (good ? ' good' : '');
      view.replaceChildren(h('div', { class: 'viewer-bar' }, name ? name + ' · Notepad' : 'Notepad'), h('p', {}, text));
      if (name) replay(view, 'in');
    };
    const fileBtn = (name, onopen) => h('button', { class: 'fico', type: 'button', onclick: onopen }, h('i', {}, '📄'), h('span', { class: 'ltr' }, name));
    const intro = () => {
      info.replaceChildren(L('الجولة 1: سطح مكتب فوضوي', 'Round 1: a messy desktop'));
      peek('', L('اضغط أي ملف لتفتحه وترى ما بداخله.', 'Tap any file to open it and see what is inside.'));
      win.replaceChildren(h('div', { class: 'row' }, h('button', { class: 'btn big', type: 'button', onclick: round1 }, L('ابدأ السباق ⏱', 'Start the race ⏱'))));
    };
    const round1 = () => {
      Snd.play('pick');
      info.replaceChildren(L('الجولة 1: سطح مكتب فوضوي · ', 'Round 1: a messy desktop · '), clock, L(' ث', ' s'));
      const next = h('div', { class: 'row', hidden: true }, h('button', { class: 'btn', type: 'button', onclick: round2 }, L('الجولة 2 ←', 'Round 2 →')));
      win.replaceChildren(h('div', { class: 'files' }, shuffle(MESSY).map((n, i) => fileBtn(n, e => {
        if (!iv) return;
        opened++; e.currentTarget.classList.add('seen');
        if (n !== 'mmm.txt') { Snd.play('click'); const j = JUNK[i % JUNK.length]; peek(n, L(j[0], j[1])); return; }
        R.t1 = stop(); R.n1 = opened; Snd.play('good');
        peek(n, L('هذا هو الملف المطلوب: واجب الدرس الثاني ✓', 'This is the one: lesson 2 homework ✓'), true);
        say(msg, L(`وجدته بعد ${R.t1.toFixed(1)} ثانية، وفتحت ${opened} ملفاً. اسمه mmm.txt! الآن الملفات نفسها وهي مرتّبة.`, `Found after ${R.t1.toFixed(1)} seconds and ${opened} files opened. It was called mmm.txt! Now the same files, tidy.`), 'gold');
        next.hidden = false; next.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
      }))), next);
      startClock();
    };
    const round2 = () => {
      Snd.play('pick'); msg.textContent = '';
      info.replaceChildren(L('الجولة 2: الملفات نفسها في مجلدات · ', 'Round 2: the same files in folders · '), clock, L(' ث', ' s'));
      peek('', L('أين تتوقع أن تجد واجب الدرس؟', 'Where would you expect to find lesson homework?'));
      const home = () => win.replaceChildren(h('div', { class: 'files big' }, Object.keys(TIDY).map(f => h('button', { class: 'fico dir', type: 'button', onclick: () => { if (!iv) return; Snd.play('click'); openDir(f); } },
        h('i', {}, '📁'), h('span', { class: 'ltr' }, f), S.lang === 'ar' && h('small', {}, TIDY[f][0])))));
      const openDir = f => win.replaceChildren(
        h('div', { class: 'row crumbs' }, h('button', { class: 'btn ghost', type: 'button', onclick: home }, L('→ سطح المكتب', '← Desktop')), h('span', { class: 'ltr dim' }, 'Desktop \\ ' + f)),
        h('div', { class: 'files' }, TIDY[f].slice(1).map(n => fileBtn(n, e => {
          if (!iv) return;
          opened++;
          if (n !== 'lesson-02-homework.txt') { Snd.play('click'); e.currentTarget.classList.add('seen'); peek(n, L('ليس هذا. اقرأ الأسماء: واحد منها يقول ما بداخله بوضوح.', 'Not this one. Read the names: one of them says clearly what is inside.')); return; }
          R.t2 = stop(); R.n2 = opened; finish();
        }))));
      home(); startClock();
    };
    const finish = () => {
      S.race = { t1: R.t1, t2: R.t2 }; save(); Snd.play('win');
      peek('lesson-02-homework.txt', L('هذا هو الملف المطلوب: واجب الدرس الثاني ✓', 'This is the one: lesson 2 homework ✓'), true);
      const max = Math.max(R.t1, R.t2, 1);
      res.hidden = false;
      res.replaceChildren(
        h('div', { class: 'racebars' }, [[L('فوضى', 'Messy'), R.t1, R.n1, 'rose'], [L('مرتّب', 'Tidy'), R.t2, R.n2, 'teal']].map(r => h('div', { class: 'rbar' },
          h('span', {}, r[0]), h('div', { class: 'rtrack' }, h('i', { style: `width:${Math.max(3, r[1] / max * 100)}%;background:var(--${r[3]})` })),
          h('b', {}, L(`${r[1].toFixed(1)} ث · ${r[2]} ملف`, `${r[1].toFixed(1)} s · ${r[2]} files`))))),
        h('p', { class: 'q-text' }, L('الملفات نفسها، ثلاثون ملفاً. ما الذي تغيّر؟', 'The same thirty files. What changed?')),
        options([[L('عدد الملفات', 'The number of files'), false], [L('الأسماء والمجلدات', 'The names and the folders'), true], [L('سرعة الجهاز', 'The speed of the computer'), false]], (ok, el) => {
          if (ok) { say(msg, L('بالضبط. المبرمج يعمل على مئات الملفات، وأول مهارة عنده أن يعرف أين كل شيء. اليوم نبني ورشتك.', 'Exactly. A programmer works with hundreds of files, and the first skill is knowing where everything is. Today we build your workshop.'), 'ok'); ctx.done(el); }
          else say(msg, L('فكّر: العدد لم يتغيّر، والجهاز هو نفسه.', 'Think: the count did not change, and it is the same computer.'), 'no');
        }));
      res.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
    };
    root.append(info, view, win, res, msg);
    intro();
  } });

/* ===== 3 · hardware or software ===== */
SCENES.push({ id: 'hwsw', star: true, name: ['عتاد أم برمجيات؟', 'Hardware or software?'], mins: 8,
  notes: [
    ['قل الكلمتين بالعربية أولاً، ثم بالإنجليزية، ودعه يكرّر الإنجليزية بصوت مسموع.', 'Say both words in Arabic first, then in English, and have him repeat the English aloud.'],
    ['البطاقة الأخيرة (لعبة) فخّ: قد يضعها في العتاد بسبب جهاز البلايستيشن. اسأله: الجهاز تلمسه، لكن اللعبة نفسها؟', 'The last card (a game) is a trap: he may call it hardware because of the console. Ask: you can touch the console, but the game itself?'],
    ['إن طبعت البطاقات الورقية (cards.html) فأعد الفرز بها على الطاولة.', 'If you printed the paper cards (cards.html), repeat the sorting with them on the table.'],
  ],
  render(root, ctx) {
    head(root, this, L('ما تلمسه… وما لا تلمسه', 'What you can touch… and what you cannot'),
      [L('العتاد ', 'Hardware '), h('b', { class: 'ltr gold' }, L('Hardware', 'العتاد')), L(' كل ما تلمسه بيدك. البرمجيات ', ' is everything you can touch. Software '), h('b', { class: 'ltr gold' }, L('Software', 'البرمجيات')), L(' برامج لا تُلمس.', ' is programs you cannot touch.')]);
    const fin = h('div', { class: 'film-quiz', hidden: true });
    sortGame(root, ctx, {
      cls: 'two',
      bins: { hw: ['العتاد', 'Hardware', 'تلمسه بيدك', 'You can touch it'], sw: ['البرمجيات', 'Software', 'برامج لا تُلمس', 'Programs you cannot touch'] },
      items: [['⌨️', 'لوحة المفاتيح', 'Keyboard', 'hw'], ['🧩', 'الذاكرة RAM', 'Memory (RAM)', 'hw'], ['🖥️', 'الشاشة', 'Screen', 'hw'], ['💾', 'القرص SSD', 'Disk (SSD)', 'hw'], ['🖱️', 'الفأرة', 'Mouse', 'hw'], ['🌐', 'Chrome', 'Chrome', 'sw'], ['🪟', 'Windows', 'Windows', 'sw'], ['💬', 'واتساب', 'WhatsApp', 'sw'], ['🧑‍💻', 'VS Code', 'VS Code', 'sw']],
      last: [['🎮', 'لعبة', 'A game', 'sw']],
      hint: it => it[3] === 'hw' ? L('فكّر: هل تستطيع أن تمسك هذا بيدك؟', 'Think: can you hold this in your hand?') : it[2] === 'A game' ? L('جهاز اللعب تلمسه، لكن اللعبة نفسها برنامج.', 'You can touch the console, but the game itself is a program.') : L('فكّر: هذا برنامج يعمل داخل الجهاز. هل تلمسه؟', 'Think: this is a program running inside the machine. Can you touch it?'),
      end: (card, msg) => {
        fin.hidden = false;
        fin.replaceChildren(h('p', { class: 'q-text' }, L('واحد من هذه البرمجيات هو «نظام تشغيل»: المدير الذي تعمل فوقه كل البرامج. أيّها؟', 'One of these programs is an “operating system”: the manager every other program runs on. Which?')),
          options([['Chrome', false], ['Windows', true], [L('واتساب', 'WhatsApp'), false], ['VS Code', false]], (ok, el) => {
            if (ok) { say(msg, L('صحيح! Windows نظام تشغيل (Operating System). سنقابله بعد قليل باسم مدير الورشة.', 'Correct! Windows is an operating system. We meet it soon as the workshop manager.'), 'ok'); ctx.done(el); }
            else say(msg, L('هذا برنامج عادي يعمل فوق النظام. من الذي يشغّل كل البرامج؟', 'That is an ordinary program running on top of the system. Which one runs all the others?'), 'no');
          }));
      },
    });
    root.append(fin);
    extras(root, ['parts']);
  } });

/* ===== 4 · the carpenter's workshop ===== */
const PARTS = [
  ['🧑‍🔧', 'النجّار', 'The carpenter', 'المعالج', 'Processor (CPU)', 'هو الذي يعمل ويحسب. كل أمر يمرّ عليه.', 'He does the work and the calculating. Every instruction passes through him.'],
  ['🪵', 'طاولة الشغل', 'The workbench', 'الذاكرة المؤقتة', 'Memory (RAM)', 'ما يعمل عليه الآن. كلما كبرت فتح أشياء أكثر معاً. تُمسح عند إطفاء الجهاز.', 'What he is working on right now. The bigger it is, the more he can have open at once. It is wiped when the power goes off.'],
  ['🗄️', 'الدولاب', 'The cupboard', 'التخزين', 'Storage', 'ما تضعه فيه يبقى، حتى لو أطفأت الجهاز.', 'What you put in it stays, even with the power off.'],
  ['📋', 'مدير الورشة', 'The workshop manager', 'نظام التشغيل', 'Operating system (OS)', 'ينظّم من يستخدم الطاولة ومتى، ويصل البرامج بالجهاز.', 'Decides who uses the bench and when, and connects programs to the machine.'],
];
SCENES.push({ id: 'shop', star: true, name: ['ورشة النجّار', 'The carpenter’s workshop'], mins: 8,
  notes: [
    ['هذه الصورة هي الدرس كله. قلها بهدوء: المعالج هو النجّار، الرام طاولة الشغل، التخزين الدولاب، ونظام التشغيل مدير الورشة.', 'This picture is the whole lesson. Say it slowly: the processor is the carpenter, RAM is the workbench, storage is the cupboard, the operating system is the manager.'],
    ['لا تدخل في اللوحة الأم وكرت الشاشة. مقرر الجامعة سيفعل. اليوم أربع قطع وصورة واحدة.', 'Do not go into motherboards and graphics cards. His university course will. Today: four parts and one picture.'],
  ],
  render(root, ctx) {
    head(root, this, L('الكمبيوتر ورشة نجّار', 'A computer is a carpenter’s workshop'), L('اقلب البطاقات الأربع لتعرف من هو من، ثم وصّل كل شيء بقرينه.', 'Flip the four cards to learn who is who, then match each thing with its twin.'));
    const seen = new Set(), msg = h('p', { class: 'say' }), game = h('div', { class: 'match', hidden: true });
    let pickL = null, pickR = null, matched = 0;
    const tryPair = () => {
      if (!pickL || !pickR) return;
      const a = pickL, b = pickR; pickL = pickR = null;
      if (a.dataset.k === b.dataset.k) {
        [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('lock', 'k' + a.dataset.k); });
        Snd.play('good'); FX.burst(...center(b), 12);
        if (++matched === 4) { say(msg, L('الصورة اكتملت: نجّار، طاولة، دولاب، ومدير. هذا كل كمبيوتر في العالم.', 'The picture is complete: carpenter, bench, cupboard, manager. That is every computer in the world.'), 'ok'); ctx.done(b); }
        else say(msg, L('صحيح!', 'Correct!'), 'ok');
      } else { [a, b].forEach(x => { x.classList.remove('sel'); replay(x, 'shake'); }); Snd.play('bad'); say(msg, L('ليس قرينه. تذكّر ما كان خلف البطاقة.', 'Not its twin. Remember what was behind the card.'), 'no'); }
    };
    const item = (k, left) => h('button', { class: 'm-item', type: 'button', 'data-k': k, onclick: e => {
      const b = e.currentTarget, col = b.parentNode;
      [...col.children].forEach(c => c.classList.remove('sel')); b.classList.add('sel'); Snd.play('pick');
      root.querySelectorAll('.tile.on').forEach(t => t.classList.remove('on'));
      if (left) pickL = b; else pickR = b;
      tryPair();
    } }, left ? [h('i', {}, PARTS[k][0]), h('span', {}, h('b', {}, L(PARTS[k][1], PARTS[k][2])))] : h('span', {}, h('b', {}, L(PARTS[k][3], PARTS[k][4])), h('small', {}, h('bdi', {}, L(PARTS[k][4], PARTS[k][3])))));
    game.append(h('div', { class: 'match-col' }, [0, 1, 2, 3].map(k => item(k, true))), h('div', { class: 'match-col' }, shuffle([0, 1, 2, 3]).map(k => item(k, false))));
    root.append(h('div', { class: 'tiles shop4' }, PARTS.map((p, k) => h('button', { class: 'tile', type: 'button', onclick: e => {
      const on = e.currentTarget.classList.toggle('on'); Snd.play(on ? 'pick' : 'click'); seen.add(k);
      if (seen.size === 4 && game.hidden) { game.hidden = false; say(msg, L('والآن بدون نظر: وصّل كل شيء في الورشة بقرينه في الكمبيوتر.', 'Now without peeking: match each thing in the workshop with its twin in the computer.'), 'gold'); }
    } }, h('span', { class: 'tile-in' },
      h('span', { class: 'tile-f' }, h('i', {}, p[0]), h('b', {}, L(p[1], p[2]))),
      h('span', { class: 'tile-b' }, h('b', {}, '= ' + L(p[3], p[4])), h('em', { class: 'ltr' }, L(p[4], p[3])), h('span', {}, L(p[5], p[6]))))))), game, msg);
    extras(root, ['inside']);
  } });

/* ===== 5 · the power cut: RAM against storage ===== */
SCENES.push({ id: 'power', star: true, name: ['انقطاع الكهرباء', 'The power cut'], mins: 8,
  notes: [
    ['اسأله قبل قطع الكهرباء: برأيك ماذا سيبقى؟ دعه يتوقّع ثم يجرّب.', 'Before he cuts the power, ask: what do you think will remain? Let him predict, then try.'],
    ['اربطها بحياته: لو كتبت في الوورد وانطفأ الجهاز قبل الحفظ، أين ذهب ما كتبت؟ كان على الطاولة فقط.', 'Tie it to his life: if you typed in Word and the machine died before saving, where did it go? It was only on the bench.'],
    ['من اليوم: Ctrl+S عادة، لا قرار.', 'From today: Ctrl+S is a habit, not a decision.'],
  ],
  render(root, ctx) {
    head(root, this, L('الطاولة تُمسح… والدولاب يحفظ', 'The bench gets wiped… the cupboard keeps'), L('افتح برامج على الطاولة، اكتب جملة، ثم اقطع الكهرباء وانظر ماذا يبقى.', 'Open programs on the bench, type a sentence, then cut the power and see what remains.'));
    const APPS = [['🌐', 'Chrome', 3], ['💬', 'WhatsApp', 1], ['🎮', L('لعبة', 'Game'), 4], ['🧑‍💻', 'VS Code', 2], ['🎵', L('موسيقى', 'Music'), 1]];
    const M = [0, 0, 0, 0], GOALS = [L('افتح 3 برامج معاً', 'Open 3 programs at once'), L('املأ الطاولة حتى ترفض', 'Fill the bench until it refuses'), L('اكتب جملة واقطع الكهرباء بلا حفظ', 'Type a sentence and cut the power without saving'), L('اكتب، احفظ، ثم اقطع الكهرباء', 'Type, save, then cut the power')];
    let cap = 8, open = [], on = true, saved = null;
    const bench = h('div', { class: 'bench' }), meter = h('span', { class: 'ltr dim' }), cup = h('div', { class: 'cup' }), goals = h('ul', { class: 'missions' }), msg = h('p', { class: 'say' });
    const doc = h('input', { class: 'field wide', type: 'text', maxlength: 60, dir: 'auto', placeholder: L('اكتب جملة هنا: هذا مستند مفتوح على الطاولة', 'Type a sentence here: this is a document open on the bench'), oninput: () => paintAll() });
    const pc = h('div', { class: 'pc' });
    const used = () => open.reduce((a, k) => a + APPS[k][2], 0);
    const check = el => { if (M.every(Boolean)) { say(msg, L('لهذا يضغط المبرمج Ctrl+S كل دقيقة: الرام سريعة لكنها تنسى، والتخزين أبطأ لكنه يحفظ.', 'This is why a programmer presses Ctrl+S every minute: RAM is fast but forgets, storage is slower but keeps.'), 'gold'); ctx.done(el); } };
    const paintAll = () => {
      const u = used();
      bench.replaceChildren(...open.map(k => h('div', { class: 'blk', style: `flex:${APPS[k][2]} 0 0` }, h('i', {}, APPS[k][0]), APPS[k][1])), ...(u < cap ? [h('div', { style: `flex:${cap - u} 0 0` })] : []));
      meter.textContent = u + ' / ' + cap + ' GB';
      appRow.querySelectorAll('.pick').forEach((b, k) => b.classList.toggle('on', open.includes(k)));
      sizes.querySelectorAll('.tab').forEach(b => b.classList.toggle('on', +b.dataset.c === cap));
      const dirty = on && doc.value.trim() && doc.value !== saved;
      state.textContent = !on ? L('الجهاز مطفأ', 'The computer is off') : dirty ? L('● لم يُحفظ: الجملة على الطاولة فقط', '● Not saved: the sentence is only on the bench') : doc.value.trim() ? L('✓ محفوظ في الدولاب', '✓ Saved in the cupboard') : '';
      state.className = 'hint ' + (dirty ? 'warn' : '');
      cup.replaceChildren(h('b', {}, L('🗄️ الدولاب (التخزين Storage)', '🗄️ The cupboard (storage)')), saved == null ? h('span', { class: 'hint' }, L('فارغ. لم تحفظ شيئاً بعد.', 'Empty. Nothing saved yet.')) : h('button', { class: 'cupfile', type: 'button', title: L('افتح الملف', 'Open the file'), onclick: () => {
        if (!on) return;
        doc.value = saved; Snd.play('pick'); paintAll(); say(msg, L('فتح الملف = نسخه من الدولاب إلى الطاولة.', 'Opening a file = copying it from the cupboard onto the bench.'), 'ok');
      } }, '📄 ', h('span', { class: 'ltr' }, 'note.txt'), h('small', { dir: 'auto' }, saved)));
      goals.replaceChildren(...GOALS.map((g, i) => h('li', { class: M[i] ? 'ok' : '' }, g)));
      pc.classList.toggle('off', !on);
      doc.disabled = !on; btnSave.disabled = !on; btnCut.hidden = !on; btnOn.hidden = on;
    };
    const saveDoc = () => {
      if (!on) return;
      if (!doc.value.trim()) { say(msg, L('اكتب جملة أولاً.', 'Type a sentence first.'), 'no'); return; }
      saved = doc.value; Snd.play('good');
      const [x0, y0] = center(doc), [x1, y1] = center(cup); floatEmoji(x0, y0, '📄', x1 - x0, y1 - y0);
      say(msg, L('نزلت الجملة من الطاولة إلى الدولاب. الآن هي في أمان.', 'The sentence moved from the bench into the cupboard. Now it is safe.'), 'ok'); paintAll();
    };
    const cut = e => {
      if (!on) return;
      const text = doc.value.trim(), lost = text && doc.value !== saved, kept = text && doc.value === saved;
      on = false; open = []; doc.value = ''; Snd.play('bad');
      document.body.append(h('div', { class: 'blackout', onanimationend: ev => ev.currentTarget.remove() }));
      if (lost) M[2] = 1; if (kept) M[3] = 1;
      say(msg, lost ? L('ضاعت الجملة! كانت على الطاولة (RAM) فقط، ولم تنزل إلى الدولاب.', 'The sentence is gone! It was only on the bench (RAM) and never reached the cupboard.') : kept ? L('الطاولة فارغة، لكن الملف ما زال في الدولاب. شغّل الجهاز وافتحه.', 'The bench is empty, but the file is still in the cupboard. Turn the computer on and open it.') : L('انمسحت الطاولة كلها. شغّل الجهاز.', 'The whole bench was wiped. Turn the computer on.'), lost ? 'no' : 'gold');
      paintAll(); check(e.currentTarget);
    };
    const appRow = h('div', { class: 'picks' }, APPS.map((a, k) => h('button', { class: 'pick', type: 'button', onclick: e => {
      if (!on) return;
      if (open.includes(k)) { open = open.filter(x => x !== k); Snd.play('click'); }
      else if (used() + a[2] > cap) { M[1] = 1; replay(bench, 'shake'); Snd.play('bad'); say(msg, L('الطاولة امتلأت! أغلق برنامجاً، أو كبّر الطاولة.', 'The bench is full! Close a program, or get a bigger bench.'), 'no'); }
      else { open.push(k); Snd.play('pick'); if (open.length >= 3) M[0] = 1; }
      paintAll(); check(e.currentTarget);
    } }, a[0] + ' ' + a[1] + ' · ', h('span', { class: 'ltr' }, a[2] + ' GB'))));
    const sizes = h('div', { class: 'tabs' }, [4, 8, 16].map(c => h('button', { class: 'tab ltr', type: 'button', 'data-c': c, onclick: () => { if (!on || used() > c) { replay(bench, 'shake'); return; } cap = c; Snd.play('click'); paintAll(); } }, c + ' GB')));
    const state = h('span', { class: 'hint' });
    const btnSave = h('button', { class: 'btn', type: 'button', onclick: saveDoc }, L('💾 احفظ · Ctrl+S', '💾 Save · Ctrl+S'));
    const btnCut = h('button', { class: 'btn ghost danger', type: 'button', onclick: cut }, L('⚡ اقطع الكهرباء', '⚡ Cut the power'));
    const btnOn = h('button', { class: 'btn', type: 'button', hidden: true, onclick: () => { on = true; Snd.play('win'); paintAll(); } }, L('⏻ شغّل الجهاز', '⏻ Turn the computer on'));
    onKey(ctx, e => { if (isSave(e)) { e.preventDefault(); saveDoc(); } });
    pc.append(
      h('div', {}, h('div', { class: 'row between' }, h('b', {}, L('🪵 طاولة الشغل (الذاكرة RAM)', '🪵 The workbench (RAM)')), meter), bench, h('div', { class: 'row' }, h('span', { class: 'hint' }, L('حجم الطاولة:', 'Bench size:')), sizes), appRow, doc, state),
      h('div', {}, cup));
    root.append(goals, pc, h('div', { class: 'row' }, btnSave, btnCut, btnOn), msg);
    paintAll();
  } });
