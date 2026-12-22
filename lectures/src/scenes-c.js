/* ===== 13 · which developer are you? ===== */
const PERSONA = () => ({
  F: ['🎨', L('مطوّر واجهات', 'Front-End Developer'), 'Front-End', L('أنت عين الفريق. تحوّل الأفكار إلى شاشات يحبها الناس.', 'You are the team’s eye. You turn ideas into screens people love.')],
  B: ['⚙️', L('مطوّر الخلفية', 'Back-End Developer'), 'Back-End', L('أنت عقل الفريق. تبني المنطق الذي يشغّل كل شيء من الداخل.', 'You are the team’s brain. You build the logic that runs everything inside.')],
  D: ['🗄️', L('مهندس بيانات', 'Database Engineer'), 'Database', L('أنت ذاكرة الفريق. تحفظ المعلومات منظّمة وآمنة.', 'You are the team’s memory. You keep information organised and safe.')],
  X: ['🏆', L('مطوّر شامل', 'Full-Stack Developer'), 'Full-Stack', L('تميل إلى كل شيء! أنت من النوع الذي يبني التطبيق من أوله إلى آخره.', 'You lean towards everything! You are the type who builds an app from end to end.')],
});
SCENES.push({ id: 'persona', star: true, name: ['أي مبرمج أنت؟', 'Which developer are you?'], mins: 4,
  notes: [
    ['لا توجد نتيجة أفضل من أخرى. كل الأدوار مطلوبة في أي فريق.', 'No result is better than another. Every role is needed on a team.'],
    ['اسأله: هل النتيجة تشبهك؟ ولماذا؟', 'Ask: does the result sound like you? Why?'],
  ],
  render(root, ctx) {
    head(root, this, L('أي نوع من المبرمجين أنت؟', 'What kind of developer are you?'), L('أربعة أسئلة سريعة. أجب بما يشبهك، بلا تفكير طويل.', 'Four quick questions. Answer with what sounds like you, no overthinking.'));
    const Q = [
      [L('في مشروع جماعي، أنت الذي…', 'In a group project, you are the one who…'), [[L('يهتم بشكل العرض وألوانه', 'cares how the slides look'), 'F'], [L('يحل المشكلة التي علق فيها الجميع', 'cracks the problem everyone is stuck on'), 'B'], [L('ينظّم الملفات ويوزّع المهام', 'organises the files and the tasks'), 'D']]],
      [L('ما أكثر ما يزعجك في تطبيق؟', 'What annoys you most in an app?'), [[L('تصميم قبيح وأزرار غير واضحة', 'Ugly design and confusing buttons'), 'F'], [L('بطء وتعليق مستمر', 'Slowness and constant freezing'), 'B'], [L('أن يضيّع بياناتي', 'When it loses my data'), 'D']]],
      [L('في وقت فراغك تميل إلى…', 'In your free time you lean towards…'), [[L('التصوير أو الرسم أو المونتاج', 'Photography, drawing or video editing'), 'F'], [L('الألغاز وألعاب الإستراتيجية', 'Puzzles and strategy games'), 'B'], [L('متابعة إحصائيات فريقك المفضّل', 'Tracking your favourite team’s stats'), 'D']]],
      [L('لو بنيت تطبيقاً، ما أول ما تفكر فيه؟', 'If you built an app, what would you think about first?'), [[L('كيف سيبدو', 'How it looks'), 'F'], [L('كيف سيعمل من الداخل', 'How it works inside'), 'B'], [L('ما المعلومات التي سيحفظها', 'What information it stores'), 'D']]],
    ];
    const box = h('div', { class: 'q-wrap' });
    let picks = [];
    const result = (fresh, from) => {
      const r = PERSONA()[S.persona];
      box.replaceChildren(h('div', { class: 'result' },
        h('div', { class: 'badge' }, r[0]), h('div', { class: 'kicker' }, L('شخصيتك البرمجية', 'Your developer personality')),
        h('h2', {}, r[1]), h('div', { class: 'chip ltr' }, r[2]), h('p', {}, r[3]),
        h('p', { class: 'dim' }, L('وكل هذه الأدوار موجودة في دبلومك، وستجرّبها جميعاً:', 'All of these roles are in your diploma, and you will try every one:')),
        h('div', { class: 'row' }, [L('مطوّر واجهات', 'Front-end developer'), L('مطوّر خلفية', 'Back-end developer'), L('مطوّر شامل', 'Full-stack developer'), L('مصمّم تجربة المستخدم UX', 'UX designer'), L('مختبِر تطبيقات', 'App tester'), L('مستقل (Freelancer)', 'Freelancer'), L('صاحب مشروع تقني', 'Tech founder')].map(c => h('span', { class: 'chip' }, c))),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => { picks = []; ask(); } }, L('أعد الاختبار', 'Retake'))));
      if (fresh) { Snd.play('win'); FX.confetti(80); ctx.done(from); }
    };
    const ask = () => {
      const k = picks.length, q = Q[k];
      box.replaceChildren(h('div', { class: 'panel q-card' },
        h('div', { class: 'film-dots' }, Q.map((_, j) => h('i', { class: j <= k ? 'on' : '' }))),
        h('p', { class: 'q-text' }, q[0]),
        h('div', { class: 'q-opts' }, shuffle(q[1]).map(o => h('button', { class: 'opt', type: 'button', onclick: e => {
          picks.push(o[1]); Snd.play('pick');
          if (picks.length < Q.length) return ask();
          const c = { F: 0, B: 0, D: 0 }; picks.forEach(p => c[p]++);
          const max = Math.max(c.F, c.B, c.D), top = Object.keys(c).filter(x => c[x] === max);
          S.persona = top.length > 1 ? 'X' : top[0]; save(); result(true, e.currentTarget);
        } }, o[0])))));
    };
    root.append(box);
    S.persona ? result(false) : ask();
  } });

/* ===== 14 · your dream app ===== */
SCENES.push({ id: 'dream', star: true, name: ['تطبيق أحلامك', 'Your dream app'], mins: 6,
  notes: [
    ['أعطه وقتاً ليفكّر في تطبيق يتمنى وجوده فعلاً. لا تقترح عليه.', 'Give him time to think of an app he truly wishes existed. Do not suggest one.'],
    ['قل له: هذه الفكرة يمكن أن تكون مشروع تخرّجك.', 'Tell him: this idea could be your graduation project.'],
  ],
  render(root, ctx) {
    head(root, this, L('لو استطعت بناء أي تطبيق في العالم… ما هو؟', 'If you could build any app in the world… what would it be?'), L('صمّمه الآن، وسنحتفظ به في شهادتك.', 'Design it now, and we will keep it on your certificate.'));
    const CATS = {
      food: ['🍔', 'توصيل طعام', 'Food delivery', ['أقرب المطاعم', 'طلباتي', 'تتبّع المندوب'], ['Nearby restaurants', 'My orders', 'Track the driver'], 'الطلبات', 'orders'],
      game: ['🎮', 'ألعاب', 'Games', ['العب الآن', 'المتصدّرون', 'متجر الشخصيات'], ['Play now', 'Leaderboard', 'Skins shop'], 'النتائج', 'scores'],
      sport: ['⚽', 'رياضة', 'Sports', ['مباريات اليوم', 'فريقي', 'الترتيب'], ['Today’s matches', 'My team', 'Standings'], 'المباريات', 'matches'],
      shop: ['🛍️', 'متجر', 'Store', ['عروض اليوم', 'السلة', 'طلباتي'], ['Today’s deals', 'Cart', 'My orders'], 'المنتجات', 'products'],
      learn: ['📚', 'تعليم', 'Learning', ['دروسي', 'اختبار سريع', 'إنجازاتي'], ['My lessons', 'Quick quiz', 'Achievements'], 'الدروس', 'lessons'],
      car: ['🚗', 'سيارات', 'Cars', ['سيارات قريبة', 'حجز صيانة', 'المفضّلة'], ['Cars nearby', 'Book a service', 'Favourites'], 'السيارات', 'cars'],
      other: ['💡', 'فكرة أخرى', 'Something else', ['الرئيسية', 'الإشعارات', 'حسابي'], ['Home', 'Notifications', 'My account'], 'البيانات', 'data'],
    };
    const GR = ['linear-gradient(160deg,#f39c3d,#e0457b)', 'linear-gradient(160deg,#1fb5a3,#2b6fd6)', 'linear-gradient(160deg,#7b5cff,#d94fd0)', 'linear-gradient(160deg,#18a55b,#9dbb2c)', 'linear-gradient(160deg,#20263f,#55629a)'];
    const ICONS = ['🚀', '⚡', '🦅', '🐪', '🌴', '⭐', '🔥', '💎'];
    const a = Object.assign({ name: '', cat: 'food', col: 0, ico: '🚀' }, S.app || {});
    const msg = h('p', { class: 'say' });
    const ico = h('div', { class: 'app-ico' }), nm = h('div', { class: 'app-name' }), top = h('div', { class: 'app-top' }, ico, nm, h('div', { class: 'app-by' }, L('صُنع بواسطة مازن', 'Made by Mazen'))), list = h('div', { class: 'app-list' });
    const phone = h('div', { class: 'phone' }, h('div', { class: 'screen' }, top, list, h('div', { class: 'app-tabbar' }, ['🏠', '🔍', '❤️', '👤'].map(x => h('span', {}, x)))));
    const needs = h('div', { class: 'needs', hidden: true });
    const draw = () => {
      const c = CATS[a.cat];
      ico.textContent = a.ico; nm.textContent = a.name.trim() || L('اسم تطبيقك', 'Your app name'); top.style.background = GR[a.col];
      list.replaceChildren(...L(c[3], c[4]).map(x => h('div', { class: 'app-item' }, h('span', {}, x), h('span', {}, '›'))));
      S.app = a; save();
    };
    const picks = (cls, arr, key, label) => h('div', { class: 'picks' }, arr.map(([val, kid, style]) => h('button', { class: 'pick ' + cls + (a[key] === val ? ' on' : ''), type: 'button', style, 'aria-label': label + ' ' + val, onclick: e => {
      a[key] = val; [...e.currentTarget.parentNode.children].forEach(p => p.classList.remove('on')); e.currentTarget.classList.add('on'); Snd.play('click'); draw();
    } }, kid)));
    const showNeeds = from => {
      const c = CATS[a.cat];
      needs.replaceChildren(
        ...[['🎨', L('الشاشات والأزرار والألوان', 'Screens, buttons and colours'), 'Front-End'], ['⚙️', L('تسجيل الدخول ومنطق التطبيق', 'Sign-in and the app’s logic'), 'Back-End'], ['🗄️', L('حفظ المستخدمين و' + c[5], 'Storing users and ' + c[6]), 'Database']]
          .map((n, k) => h('div', { class: 'need reveal', style: `animation-delay:${k * 160}ms` }, h('i', {}, n[0]), h('span', {}, n[1]), h('b', { class: 'ltr' }, n[2]))),
        h('p', { class: 'dim' }, L('كل هذه المهارات موجودة في دبلومك. والفكرة التي كتبتها الآن يمكن أن تصبح مشروع تخرّجك.', 'Every one of these skills is in your diploma. And the idea you just typed could become your graduation project.')));
      needs.hidden = false; Snd.play('good'); ctx.done(from);
    };
    root.append(h('div', { class: 'dream' },
      h('div', { class: 'form' },
        h('div', {}, h('label', { class: 'lbl', for: 'app-name' }, L('اسم التطبيق', 'App name')), h('input', { class: 'field wide', id: 'app-name', type: 'text', maxlength: 22, dir: 'auto', value: a.name, placeholder: L('مثال: وصّلني', 'e.g. RideNow'), oninput: e => { a.name = e.target.value; draw(); } })),
        h('div', {}, h('span', { class: 'lbl' }, L('ماذا يفعل؟', 'What does it do?')), picks('', Object.keys(CATS).map(k => [k, CATS[k][0] + ' ' + L(CATS[k][1], CATS[k][2])]), 'cat', 'category')),
        h('div', {}, h('span', { class: 'lbl' }, L('اللون', 'Colour')), picks('col', GR.map((g, k) => [k, '', 'background:' + g]), 'col', 'colour')),
        h('div', {}, h('span', { class: 'lbl' }, L('الأيقونة', 'Icon')), picks('ico', ICONS.map(i => [i, i]), 'ico', 'icon')),
        h('button', { class: 'btn', type: 'button', onclick: e => {
          if (!a.name.trim()) { say(msg, L('اكتب اسم تطبيقك أولاً.', 'Give your app a name first.'), 'no'); $('#app-name').focus(); return; }
          msg.textContent = ''; showNeeds(e.currentTarget);
        } }, L('ماذا أحتاج لأبنيه؟', 'What do I need to build it?')),
        msg, needs),
      phone));
    draw();
  } });

/* ===== 15 · myth busters ===== */
SCENES.push({ id: 'myths', star: true, name: ['خرافة أم حقيقة؟', 'Myth or fact?'], mins: 6,
  notes: [
    ['قبل كل بطاقة اسأله: ما رأيك أنت؟ ولماذا؟', 'Before each card ask: what do you think, and why?'],
    ['احكِ له خطأً حقيقياً وقعت فيه أنت وكيف أصلحته.', 'Tell him about a real mistake you made and how you fixed it.'],
  ],
  render(root, ctx) {
    head(root, this, L('خرافة أم حقيقة؟', 'Myth or fact?'), L('سبع جمل يردّدها الناس عن البرمجة. احكم عليها أنت.', 'Seven things people say about programming. You be the judge.'));
    const M = [
      [L('يجب أن أكون عبقرياً في الرياضيات لأصبح مبرمجاً.', 'I must be a maths genius to become a programmer.'), false, L('برمجة الويب تحتاج جمعاً وطرحاً ومنطقاً بسيطاً. الأهم هو الصبر والفضول.', 'Web programming needs adding, subtracting and simple logic. Patience and curiosity matter far more.')],
      [L('المبرمجون المحترفون يحفظون كل الأكواد.', 'Professional programmers memorise all the code.'), false, L('لا أحد يحفظ. المحترفون يبحثون كل يوم. المهارة هي أن تعرف كيف تبحث وتفهم.', 'Nobody memorises. Professionals look things up every day. The skill is knowing how to search and understand.')],
      [L('ظهور خطأ في الكود معناه أنني فاشل.', 'An error in my code means I am failing.'), false, L('الأخطاء جزء من يوم كل مبرمج في العالم. رسالة الخطأ تساعدك، ولا تحكم عليك.', 'Errors are part of every programmer’s day, everywhere. An error message helps you; it does not judge you.')],
      [L('كل مبرمج محترف كان يوماً مبتدئاً لا يعرف شيئاً.', 'Every professional programmer was once a beginner who knew nothing.'), true, L('بلا استثناء. الجميع بدأ من المكان الذي تقف فيه الآن.', 'No exceptions. Everyone started exactly where you are standing now.')],
      [L('يجب أن تكون لغتي الإنجليزية ممتازة من اليوم الأول.', 'My English must be excellent from day one.'), false, L('لغات البرمجة تستخدم عشرات الكلمات البسيطة مثل if و print. والمصطلحات تتعلمها واحدة واحدة، وفي دبلومك مواد إنجليزية تساعدك.', 'Programming languages use a few dozen simple words such as if and print. You pick up the terms one at a time, and your diploma has English courses to help.')],
      [L('الذكاء الاصطناعي سيجعل تعلّم البرمجة بلا فائدة.', 'AI will make learning to program pointless.'), false, L('الذكاء الاصطناعي يكتب كوداً، لكنه يحتاج إنساناً يفهم المطلوب ويراجع ويصلّح. من يفهم الأساسيات يستخدمه كقوة إضافية.', 'AI can write code, but it needs a human who understands the goal, reviews and fixes. People who know the fundamentals use it as extra power.')],
      [L('أستطيع بناء أول صفحة ويب لي خلال أسابيع من بداية التعلّم.', 'I can build my first web page within weeks of starting.'), true, L('وأنت كتبت جزءاً منها اليوم فعلاً!', 'And you already wrote part of one today!')],
    ];
    let k = 0, hits = 0;
    const box = h('div', { class: 'q-wrap' });
    const show = () => {
      if (k >= M.length) {
        box.replaceChildren(h('div', { class: 'result' }, h('div', { class: 'badge' }, '🛡️'), h('h2', {}, L('محطّم الخرافات', 'Myth buster')), h('p', {}, L(`أصبت في ${hits} من ${M.length}. الأهم: لا شيء من هذه المخاوف يمنعك من أن تصبح مبرمجاً.`, `You got ${hits} of ${M.length}. What matters: none of these fears can stop you from becoming a programmer.`))));
        Snd.play('win'); ctx.done(box); return;
      }
      const m = M[k], card = h('div', { class: 'myth' }, h('div', { class: 'kicker' }, `${k + 1} / ${M.length}`), h('q', {}, m[0]));
      const answer = (guess, btn) => {
        const right = guess === m[1]; if (right) hits++;
        Snd.play(right ? 'good' : 'bad'); if (right) FX.burst(...center(btn), 14);
        card.classList.add(m[1] ? 't' : 'f');
        row.replaceWith(
          h('div', { class: 'verdict' }, (m[1] ? L('حقيقة ✓', 'Fact ✓') : L('خرافة ✗', 'Myth ✗')) + ' · ' + (right ? L('أصبت!', 'You got it!') : L('مفاجأة!', 'Surprise!'))),
          h('p', { class: 'film-cap reveal' }, m[2]),
          h('button', { class: 'btn', type: 'button', onclick: () => { k++; show(); } }, k === M.length - 1 ? L('النتيجة', 'Result') : L('البطاقة التالية', 'Next card')));
      };
      const row = h('div', { class: 'row' },
        h('button', { class: 'btn ghost myth-f', type: 'button', onclick: e => answer(false, e.currentTarget) }, L('خرافة ✗', 'Myth ✗')),
        h('button', { class: 'btn ghost myth-t', type: 'button', onclick: e => answer(true, e.currentTarget) }, L('حقيقة ✓', 'Fact ✓')));
      card.append(row); box.replaceChildren(card); replay(card, 'flip');
    };
    root.append(box);
    show();
  } });

/* ===== 16 · bug hunt ===== */
SCENES.push({ id: 'bugs', star: true, name: ['صيّاد الأخطاء', 'Bug hunter'], mins: 5,
  notes: [
    ['دعه يقرأ الأسطر بصوت عالٍ. القراءة الهادئة نصف مهارة اكتشاف الأخطاء.', 'Let him read the lines aloud. Calm reading is half of debugging.'],
    ['الجولة الثالثة لا تحتوي خطأً إملائياً، بل خطأً في المنطق.', 'Round three has no typo; the bug is in the logic.'],
  ],
  render(root, ctx) {
    head(root, this, L('صيّاد الأخطاء', 'Bug hunter'), L('عام 1947 وجد مهندسون في جامعة هارفارد عثّة حقيقية عالقة داخل حاسوبهم، فألصقوها في دفتر السجل. ومنذ ذلك اليوم اشتهرت كلمة bug (حشرة) اسماً لأخطاء البرامج.', 'In 1947 engineers at Harvard found a real moth stuck inside their computer and taped it into the logbook. Ever since, “bug” has been the famous name for errors in programs.'));
    const R = [
      { tag: 'HTML', dir: 'ltr', bug: 1, lines: L(['<h1>مرحباً</h1>', '<p>أحب البرمجة<p>', '<p>أنا مازن</p>'], ['<h1>Hello</h1>', '<p>I love coding<p>', '<p>I am Mazen</p>']),
        why: L('الوسم الأخير في هذا السطر ينقصه الخط المائل. كل وسم يُفتح يجب أن يُغلق هكذا: </p>', 'The last tag on this line is missing its slash. Every tag you open must be closed like this: </p>') },
      { tag: 'CSS', dir: 'ltr', bug: 2, lines: ['color: gold;', 'font-size: 20px;', 'backgruond: navy;'],
        why: L('حرفان تبادلا مكانيهما: backgruond بدل background. الكمبيوتر لا يخمّن قصدك، لذلك نقرأ بهدوء.', 'Two letters swapped places: backgruond instead of background. The computer never guesses what you meant, so we read calmly.') },
      { tag: L('برنامج إشارة المرور', 'Traffic-light program'), dir: L('rtl', 'ltr'), bug: 2, lines: L(['أحمر ← قف', 'أصفر ← استعد', 'أخضر ← قف'], ['red → stop', 'yellow → get ready', 'green → stop']),
        why: L('لا يوجد خطأ إملائي، والبرنامج يعمل… لكن النتيجة خاطئة! الأخضر يجب أن يكون «انطلق». هذا خطأ منطقي، وهو الأصعب اكتشافاً.', 'No typo, and the program runs… but the result is wrong! Green should be “go”. This is a logic bug, the hardest kind to spot.') },
    ];
    let k = 0;
    const box = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' });
    const show = () => {
      const r = R[k];
      const nextBtn = h('button', { class: 'btn', type: 'button', hidden: true, onclick: () => { k++; msg.textContent = ''; show(); } }, L('الجولة التالية', 'Next round'));
      const lines = h('div', { class: 'bug-code', dir: r.dir }, r.lines.map((ln, i) => h('button', { class: 'bug-line', type: 'button', onclick: e => {
        const b = e.currentTarget;
        if (lines.dataset.done) return;
        if (i !== r.bug) { replay(b, 'miss'); Snd.play('bad'); say(msg, L('هذا السطر سليم. اقرأ كل حرف بهدوء.', 'This line is fine. Read every character calmly.'), 'no'); return; }
        lines.dataset.done = 1; b.classList.add('hit'); b.append(h('span', { class: 'squash' }, '🐛')); Snd.play('good'); FX.burst(...center(b), 22);
        say(msg, r.why, 'ok');
        if (k < R.length - 1) nextBtn.hidden = false;
        else { root.append(h('p', { class: 'say gold in' }, L('صيد الأخطاء لعبة ألغاز يلعبها المبرمج كل يوم. الخطأ ليس فشلاً، بل جزء من العمل.', 'Bug hunting is a puzzle game programmers play every day. A bug is not failure; it is part of the job.'))); Snd.play('win'); ctx.done(b); }
      } }, h('span', { class: 'ln' }, i + 1), h('span', {}, ln))));
      box.replaceChildren(h('div', { class: 'kicker center' }, L(`الجولة ${k + 1} من ${R.length} · `, `Round ${k + 1} of ${R.length} · `) + r.tag), h('p', { class: 'q-text center' }, L('أحد هذه الأسطر فيه خطأ. اضغط عليه.', 'One of these lines has a bug. Tap it.')), lines, h('div', { class: 'row' }, nextBtn));
    };
    root.append(box, msg);
    show();
  } });

/* ===== 17 · the diploma roadmap ===== */
SCENES.push({ id: 'road', name: ['طريقك في الدبلوم', 'Your diploma path'], mins: 4,
  notes: [
    ['اربط كل مستوى بما جرّبه اليوم. المستوى الأول يشبه كثيراً ما فعلناه الآن.', 'Link each level to what he tried today. Level one looks a lot like what we just did.'],
    ['أسماء المواد من صفحة الدبلوم الرسمية. لغة مادة «البرمجة والترميز» غير منشورة.', 'Course names come from the official diploma page. The language used in “Programming and Coding” is not published.'],
    ['لا تشرح المواد واحدة واحدة. نظرة سريعة على كل مستوى تكفي.', 'Do not explain the courses one by one. A quick look at each level is enough.'],
  ],
  render(root, ctx) {
    head(root, this, L('طريقك في الدبلوم: 4 مستويات', 'Your path through the diploma: 4 levels'), L('اضغط كل مستوى لترى ما ستتعلمه وما ستقدر على بنائه.', 'Tap each level to see what you learn and what you will be able to build.'));
    const LV = [
      [L('الأساس', 'Foundations'), L('تفكّر كما يفكّر المبرمج', 'You think the way a programmer thinks'), L(['أساسيات تقنية المعلومات', 'التفكير الحسابي', 'اللغة الإنجليزية لعلوم الحاسب (1)', 'قراءة وكتابة', 'استماع ومحادثة'], ['IT Fundamentals', 'Computational Thinking', 'English for Computer Science 1', 'Reading and Writing', 'Listening and Conversation']), L('جرّبته اليوم: الكمبيوتر، الثنائي، الخوارزمي، الروبوت', 'Tried today: the computer, binary, al-Khwarizmi, the robot')],
      [L('أول موقع', 'Your first website'), L('تبني موقعاً كاملاً يحفظ بياناته', 'You build a complete site that stores its data'), L(['البرمجة والترميز', 'برمجة الواجهة الأمامية (1)', 'برمجة البنية التحتية (1)', 'مبادئ قواعد البيانات', 'مقدمة في هندسة البرمجيات', 'اللغة الإنجليزية لعلوم الحاسب (2)', 'مهارات التواصل باللغة الإنجليزية'], ['Programming and Coding', 'Front End Programming 1', 'Infrastructure Programming 1', 'Database Principles', 'Intro to Software Engineering', 'English for Computer Science 2', 'English Communication Skills']), L('جرّبته اليوم: أول كود، المطعم، HTML و CSS و JavaScript', 'Tried today: first code, the restaurant, HTML, CSS and JavaScript')],
      [L('تطبيقات حقيقية', 'Real applications'), L('تبني تطبيقات يحبها الناس وتعمل على الإنترنت', 'You build apps people enjoy, running live on the internet'), L(['البرمجة والترميز المتقدمة', 'برمجة الواجهة الأمامية (2)', 'برمجة البنية التحتية (2)', 'قواعد البيانات المتقدمة', 'أسس تجربة المستخدم', 'أساسيات الحوسبة السحابية', 'مشروع تطبيقي'], ['Advanced Programming and Coding', 'Front End Programming 2', 'Infrastructure Programming 2', 'Advanced Databases', 'User Experience Foundations', 'Cloud Computing Basics', 'Applied Project']), L('جرّبته اليوم: تطبيق أحلامك', 'Tried today: your dream app')],
      [L('الاحتراف', 'Going pro'), L('مشروع تخرّج باسمك، وأعمال تعرضها على أي شركة', 'A graduation project with your name on it, and work you can show any company'), L(['برمجة الواجهة الأمامية (3)', 'برمجة البنية التحتية (3)', 'تطوير واجهة التطبيقات البرمجية للويب (Web API)', 'تطبيقات الويب المتقدمة', 'اختبار تطبيقات الويب', 'نظام إدارة إصدارات الأكواد البرمجية (Git)', 'مشروع تخرّج'], ['Front End Programming 3', 'Infrastructure Programming 3', 'Web API Development', 'Advanced Web Applications', 'Web Application Testing', 'Version Control (Git)', 'Graduation Project']), L('جرّبته اليوم: صيد الأخطاء', 'Tried today: bug hunting')],
    ];
    let opened = 0;
    const fin = h('p', { class: 'say gold', hidden: true }, L('أربعة مستويات، 26 مادة، 80 ساعة معتمدة، ثم: مطوّر ويب. وكل ما رأيته اليوم كان لمحة صغيرة منها.', 'Four levels, 26 courses, 80 credit hours, then: web developer. Everything you saw today was a small taste of it.'));
    root.append(h('div', { class: 'road' }, LV.map((lv, k) => h('button', { class: 'lvl', type: 'button', onclick: e => {
      const el = e.currentTarget;
      if (el.classList.contains('open')) return;
      el.classList.add('open'); Snd.play('good'); FX.burst(...center(el), 14);
      el.querySelector('.tap').replaceWith(h('p', { class: 'can reveal' }, '✓ ' + lv[1]), h('div', { class: 'courses reveal' }, lv[2].map(c => h('span', {}, c))), h('div', { class: 'today reveal' }, '✦ ' + lv[3]));
      if (++opened === LV.length) { fin.hidden = false; replay(fin, 'in'); Snd.play('win'); ctx.done(el); }
    } }, h('div', { class: 'lvl-n' }, k + 1), h('h3', {}, lv[0]), h('div', { class: 'tap' }, L('اضغط لتكتشف', 'Tap to reveal'))))), fin);
  } });

/* ===== 18 · final challenge ===== */
SCENES.push({ id: 'quiz', name: ['التحدّي الأخير', 'The final challenge'], mins: 4,
  notes: [
    ['لا درجات هنا. إذا أخطأ فاسأله: أي محطة نرجع إليها؟', 'No grades here. If he misses one, ask which station to revisit.'],
  ],
  render(root, ctx) {
    head(root, this, L('التحدّي الأخير: 6 أسئلة سريعة', 'The final challenge: 6 quick questions'), L('كل الإجابات مرّت عليك اليوم.', 'You met every answer today.'));
    const Q = [
      [L('أي جزء في الكمبيوتر يقوم بالمعالجة؟', 'Which part of the computer does the processing?'), 'CPU', [L('الشاشة', 'The screen'), L('لوحة المفاتيح', 'The keyboard')]],
      [L('كيف يُكتب الرقم 5 بالنظام الثنائي؟', 'How is 5 written in binary?'), '101', ['111', '55']],
      [L('من أي اسم جاءت كلمة Algorithm؟', 'Whose name gave us the word “algorithm”?'), L('الخوارزمي', 'Al-Khwarizmi'), [L('أينشتاين', 'Einstein'), L('ابن سينا', 'Ibn Sina')]],
      [L('الجزء الذي يراه المستخدم من الموقع يسمى…', 'The part of a site the user sees is called…'), 'Front-End', ['Back-End', 'Database']],
      [L('أي لغة تعطي الصفحة ألوانها وشكلها؟', 'Which language gives a page its colours and style?'), 'CSS', ['HTML', 'PHP']],
      [L('ظهر خطأ في الكود. ماذا يعني ذلك؟', 'An error shows up in your code. What does it mean?'), L('شيء طبيعي: أقرؤه وأصلحه', 'Normal: I read it and fix it'), [L('أنني لا أصلح للبرمجة', 'I am not cut out for this'), L('يجب أن أحذف كل شيء', 'I must delete everything')]],
    ];
    let k = 0, score = 0, first = true;
    const box = h('div', { class: 'q-wrap' });
    const show = () => {
      if (k >= Q.length) {
        S.quiz = score; save();
        box.replaceChildren(h('div', { class: 'result' }, h('div', { class: 'badge' }, score === 6 ? '🚀' : score >= 4 ? '💪' : '🌱'), h('div', { class: 'bin-total' }, score + ' / 6'),
          h('h2', {}, score === 6 ? L('مبرمج صاعد بامتياز', 'A rising programmer, with honours') : score >= 4 ? L('بداية قوية', 'A strong start') : L('بداية جميلة، والباقي يأتي بالتكرار', 'A good start; the rest comes with practice')),
          h('p', {}, L('قبل ساعتين لم تكن تعرف أياً من هذه الإجابات.', 'Two hours ago you knew none of these answers.'))));
        Snd.play('win'); FX.confetti(); ctx.done(box); return;
      }
      const q = Q[k]; first = true;
      const msg = h('p', { class: 'say' });
      box.replaceChildren(h('div', { class: 'panel q-card' },
        h('div', { class: 'film-dots' }, Q.map((_, j) => h('i', { class: j <= k ? 'on' : '' }))),
        h('p', { class: 'q-text' }, q[0]),
        options(shuffle([[q[1], true], ...q[2].map(w => [w, false])]), (ok, el) => {
          if (!ok) { first = false; say(msg, L('ليست هذه. جرّب مرة أخرى.', 'Not that one. Try again.'), 'no'); return; }
          if (first) score++;
          FX.burst(...center(el), 16);
          setTimeout(() => { if (ctx.alive) { k++; show(); } }, 750);
        }), msg));
    };
    root.append(box);
    show();
  } });

/* ===== 19 · finale: constellation, certificate, explore ===== */
SCENES.push({ id: 'finale', name: ['كوكبتك', 'Your constellation'], mins: 5,
  notes: [
    ['اسأله: ما أكثر محطة أعجبتك؟ وما الذي تريد أن نجرّبه في المرة القادمة؟', 'Ask: which station did you like most? What do you want to try next time?'],
    ['أرسل له الرابط ليعيد اللعب في البيت، واختر له رابطاً واحداً من «استكشف أكثر» كواجب خفيف.', 'Send him the link to replay at home, and pick one item from “Explore more” as light homework.'],
  ],
  render(root, ctx) {
    const n = starCount(), full = n === 16;
    head(root, this, L('انظر ماذا صنعت يا مازن', 'Look what you made, Mazen'));
    const after = h('div', { class: 'before-after', hidden: true }), msg = h('p', { class: 'say' });
    const showMood = () => {
      if (S.mood1 == null) return;
      const b = S.mood0 == null ? null : MOODS[S.mood0], a = MOODS[S.mood1];
      after.replaceChildren(...(b ? [h('div', {}, b[0], h('small', {}, L('في البداية', 'At the start'))), h('span', { class: 'arr' }, L('←', '→'))] : []), h('div', {}, a[0], h('small', {}, L('الآن', 'Now'))));
      after.hidden = false;
      say(msg, S.mood0 != null && S.mood1 > S.mood0 ? L('هذا ما تفعله جلسة واحدة من التجربة. تخيّل ما ستفعله سنتان.', 'That is what one session of trying can do. Imagine what two years will do.') : L('شكراً لصراحتك. الطريق نمشيه خطوة خطوة، وأنا معك فيه.', 'Thank you for being honest. We walk this road one step at a time, and I am with you.'), 'gold');
    };
    const badges = [];
    if (S.persona) { const p = PERSONA()[S.persona]; badges.push(p[0] + ' ' + p[1]); }
    if (S.app && S.app.name && S.app.name.trim()) badges.push(S.app.ico + ' ' + L('صاحب فكرة «', 'Creator of “') + S.app.name.trim() + L('»', '”'));
    if (S.quiz != null) badges.push('🏅 ' + L('التحدّي الأخير ', 'Final challenge ') + S.quiz + '/6');
    let date = '';
    try { date = new Date().toLocaleDateString(L('ar-SA-u-ca-gregory-nu-latn', 'en-GB'), { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { date = new Date().toDateString(); }
    const links = Object.values(LINKS);
    root.append(
      h('div', { class: 'const big', html: constSVG() }),
      h('p', { class: 'sc-sub center' }, full
        ? [L('هذه كوكبتك: ', 'This is your constellation: '), h('b', { class: 'ltr gold' }, '</>'), L(' الرمز الذي تُكتب به كل صفحات الويب في العالم.', ' the symbol every web page in the world is written with.')]
        : L(`جمعت ${n} من 16 نجمة. ارجع إلى المحطات الناقصة من الخريطة لتكتمل كوكبتك.`, `You have ${n} of 16 stars. Open the map and revisit the missing stations to complete your constellation.`)),
      h('p', { class: 'sec-label' }, L('والآن… كيف تشعر تجاه البرمجة؟', 'And now… how do you feel about programming?')),
      moodRow(S.mood1, k => { S.mood1 = k; save(); showMood(); if (S.mood0 != null && k > S.mood0) FX.confetti(90); }),
      after, msg,
      h('div', { class: 'cert' },
        h('div', { class: 'cert-k' }, L('✦ شهادة الرحلة الأولى ✦', '✦ First Journey Certificate ✦')),
        h('div', { class: 'cert-name' }, NAME()),
        h('p', {}, L(`أتمّ رحلته الأولى في عالم البرمجة، وجمع ${n} من 16 نجمة.`, `completed his first journey into programming and collected ${n} of 16 stars.`)),
        badges.length ? h('div', { class: 'cert-badges' }, badges.map(b => h('span', { class: 'chip' }, b))) : null,
        h('div', { class: 'cert-date' }, date)),
      links.length ? h('h2', { class: 'sec-title' }, L('استكشف أكثر', 'Explore more')) : null,
      links.length ? h('div', { class: 'hub' }, links.map(k => h('a', { href: k.url, target: '_blank', rel: 'noopener' }, h('em', {}, k.kind === 'v' ? L('🎬 فيديو', '🎬 Video') : L('🧭 جرّب بنفسك', '🧭 Try it yourself')), h('b', {}, L(k.ar, k.en)), h('small', {}, k.by)))) : null,
      h('p', { class: 'say gold' }, L('في المرة القادمة: نبدأ البناء الحقيقي.', 'Next time: we start building for real.')));
    showMood();
    if (full) { Snd.play('win'); FX.confetti(200); }
  } });
