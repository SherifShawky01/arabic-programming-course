/* ===== lesson 5 helpers: every top-level name starts with l5 or L5, so nothing clashes with the shared files ===== */
/* text with `english` parts: whatever sits between backticks keeps its own direction inside an Arabic sentence */
const l5Mix = s => s.split('`').map((p, i) => (i % 2 ? h('bdi', { class: 'l5-en' }, p) : p));
/* a term with its twin beside it: «التفكيك (decomposition)» in Arabic, «Decomposition (التفكيك)» in English */
const l5Term = (ar, en) => h('span', {}, L(ar, en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l5-en' }, '(' + L(en, ar) + ')'));
/* numbers and sums stay left-to-right inside an Arabic sentence (isolate marks, so it also works in plain textContent) */
const l5M = s => '⁦' + s + '⁩';
/* reads a typed number, in Western or Arabic-Indic digits */
const l5Num = s => { const t = String(s).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)); return /^\d{1,4}$/.test(t) ? +t : NaN; };
function l5Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
function l5Float(el, ch, dx, dy) { if (REDUCE || !el.isConnected) return; const [x, y] = center(el); floatEmoji(x, y, ch, dx || 0, dy == null ? -80 : dy); }
const l5Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
/* a small box for a typed number with a Check button; onsubmit(number or NaN, input) */
function l5NumRow(onsubmit) {
  const inp = h('input', { class: 'field l5-num', type: 'text', inputmode: 'numeric', maxlength: 4, dir: 'ltr', autocomplete: 'off', placeholder: '?', 'aria-label': L('اكتب الرقم', 'Type the number') });
  const fire = () => onsubmit(l5Num(inp.value), inp);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') fire(); });
  return h('div', { class: 'row' }, inp, h('button', { class: 'btn', type: 'button', onclick: fire }, L('تحقّق ✓', 'Check ✓')));
}
/* build a program by tapping: a line in the pool is added to the program, a line in the program goes back.
   o = { lines: { id: [ar, en] }, pool: [ids], seq: [] (filled here), max, busy: () => bool, change: () => {}, body: seq => Set of indented rows } */
function l5Builder(o) {
  const pool = h('div', { class: 'steps' }), prog = h('div', { class: 'steps prog-list' });
  const full = () => !!o.max && o.seq.length >= o.max;
  const line = id => h('span', {}, rich(L(...o.lines[id])));
  const draw = () => {
    const body = o.body ? o.body(o.seq) : null;
    pool.replaceChildren(...o.pool.filter(id => !o.seq.includes(id)).map(id => h('button', { class: 'step' + (full() ? ' l5-dim' : ''), type: 'button', onclick: () => {
      if (o.busy() || full()) return;
      o.seq.push(id); Snd.play('pick'); draw(); o.change();
    } }, line(id))));
    prog.replaceChildren(...o.seq.map((id, k) => h('button', { class: 'step' + (body && body.has(k) ? ' l5-in' : ''), type: 'button', title: L('اضغط للإزالة', 'Tap to remove'), onclick: () => {
      if (o.busy()) return;
      o.seq.splice(k, 1); Snd.play('click'); draw(); o.change();
    } }, line(id))));
    if (!pool.children.length) pool.append(h('p', { class: 'hint' }, L('كل السطور صارت في برنامجك.', 'Every line is in your program now.')));
    if (!o.seq.length) prog.append(h('p', { class: 'hint' }, L('برنامجك فارغ. اضغط سطراً لتضيفه.', 'Your program is empty. Tap a line to add it.')));
  };
  const el = h('div', { class: 'tea' },
    h('div', { class: 'panel' }, h('h3', { class: 'col-title' }, L('السطور المتاحة: اضغط لتضيف', 'Available lines: tap to add')), pool),
    h('div', { class: 'panel' }, h('h3', { class: 'col-title' }, L('برنامجك بالترتيب: اضغط لتزيل', 'Your program, in order: tap to remove')), prog));
  draw();
  return { el, draw, rows: () => [...prog.querySelectorAll('.step')] };
}
/* the cup and the kettle are drawn in SVG so the water level and the tea colour can move */
const L5_CUP = '<svg viewBox="0 0 64 64" aria-hidden="true"><path class="l5c-h" d="M47 26h5a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6h-5"/><rect class="l5c-l" x="14" y="18" width="32" height="40" rx="7"/><g class="l5c-g"><path d="M30 8v24"/><rect x="24" y="30" width="12" height="14" rx="2"/><rect class="l5c-t" x="26" y="3" width="8" height="6" rx="1"/></g><path class="l5c-b" d="M12 16h36v36a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z"/></svg><span class="l5-steam l5-st-c"><i></i><i></i><i></i></span><span class="l5-spoon">🥄</span>';
const L5_KETTLE = '<svg viewBox="0 0 64 64" aria-hidden="true"><path class="l5k-h" d="M20 18Q32 2 44 18"/><path class="l5k-s" d="M49 28l12-7-2 11-9 5z"/><path class="l5k-b" d="M14 18h36l4 40H10z"/><rect class="l5k-w0" x="28" y="26" width="8" height="26" rx="3"/><rect class="l5k-w" x="28" y="26" width="8" height="26" rx="3"/><rect class="l5k-f" x="8" y="58" width="48" height="5" rx="2.5"/></svg><span class="l5-steam l5-st-k"><i></i><i></i><i></i></span>';

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['كل شيء هنا يعمل بالضغط على الجوال، ومعه أحياناً رقم قصير يكتبه. لا حاجة إلى كمبيوتر.', 'Everything here works by tapping on a phone, with a short number to type now and then. No computer is needed.'],
    ['الجوال بيد مازن طوال الدرس. أنت تقرأ هذه الملاحظات من زر الورقة في الأعلى.', 'The phone stays in Mazen’s hands all lesson. You read these notes from the sheet button at the top.'],
    ['إن استطعت أحضر كوباً وكيس شاي حقيقيين: بعد محطة الشاي تمثّل أنت الروبوت وهو يملي عليك.', 'If you can, bring a real cup and a tea bag: after the tea station you play the robot and he dictates to you.'],
    ['هذا درس «الزعيم»: في محطة الزعيم يعمل وحده 20 دقيقة وأنت صامت. نجمة المنصة تُمنح إذا نجح فيها بلا مساعدة.', 'This is a boss lesson: at the boss station he works alone for 20 minutes while you stay silent. The platform star is earned if he passes it without help.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('الروبوت', 'The robot'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الخامسة · دبلوم برمجة الويب', 'Lecture five · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً من جديد يا مازن. خصمك اليوم', 'Welcome back, Mazen. Today you face')),
      slot,
      h('p', { class: 'w-line' }, L('ينفّذ كلامك حرفياً ولا يخمّن شيئاً. فهل كلامك دقيق؟', 'It does exactly what you say and guesses nothing. So, are your words exact?')),
      h('div', { class: 'w-promise' }, [L('أربع أدوات للتفكير', 'Four thinking tools'), L('مخطط ترسمه بيدك', 'A chart you draw yourself'), L('🚩 معركة الزعيم', '🚩 A boss fight')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('واجه الروبوت ✦', 'Face the robot ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 4 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الدرس الماضي: قيم المصابيح، البايت، و AND. دعه يجيب وحده.', 'Three questions from last lesson: the bulb values, the byte, and AND. Let him answer alone.'],
    ['إن أخطأ في سؤال فلا تشرح من جديد. المصابيح تعود اليوم مرتين: في محطة النمط وفي معركة الزعيم.', 'If he misses one, do not re-teach. The bulbs come back twice today: in the pattern station and in the boss fight.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الروبوت: ماذا بقي من لغة المفاتيح؟', 'Before the robot: what stayed from the language of switches?'), L('ثلاثة أسئلة سريعة من الدرس الماضي.', 'Three quick questions from last lesson.'));
    const en = t => h('span', { class: 'ltr' }, t);
    const bulbs = h('span', { class: 'bulbs small l5-qbulbs' }, [0, 1, 2, 3, 4].map(() => h('span', { class: 'bulb on' }, h('span', { class: 'bulb-v' }, '?'), h('span', { class: 'bulb-g' }))));
    const QS = [
      { q: h('span', {}, L('خمسة مصابيح مضاءة. ما قيمها من اليسار إلى اليمين؟', 'Five bulbs, all lit. What are they worth, from left to right?'), bulbs),
        opts: [[en('16  8  4  2  1'), true], [en('5  4  3  2  1'), false], [en('10  8  6  4  2'), false]],
        ok: L('صحيح! كل مصباح ضعف الذي على يمينه، ومجموعها 31.', 'Correct! Each bulb is double the one on its right, and together they make 31.'),
        no: L('تذكّر: أصغر مصباح قيمته 1، وكل مصباح ضعف الذي على يمينه.', 'Remember: the smallest bulb is worth 1, and each bulb is double the one on its right.') },
      { q: L('كم بتاً (bit) في البايت (byte) الواحد؟', 'How many bits are in one byte?'), opts: [['8', true], ['2', false], ['10', false]],
        ok: L('نعم: 8 بتات تصنع بايتاً واحداً.', 'Yes: 8 bits make one byte.'),
        no: L('تذكّر المصابيح الثمانية التي تعطي 256 قيمة.', 'Remember the eight bulbs that give 256 values.') },
      { q: L('«أخرج إذا أنهيت واجبي AND (و) معي السيارة». أنهيت الواجب، لكن السيارة ليست معي. هل أخرج؟', '“I go out if my homework is done AND I have the car.” The homework is done, but I do not have the car. Do I go out?'),
        opts: [[L('لا: AND تحتاج الشرطين معاً', 'No: AND needs both conditions'), true], [L('نعم: شرط واحد يكفي', 'Yes: one condition is enough'), false], [L('نعم: السيارة غير مهمة', 'Yes: the car does not matter'), false]],
        ok: L('صحيح. AND (و) لا ترضى إلا بالشرطين معاً.', 'Correct. AND is only satisfied by both conditions together.'),
        no: L('انظر إلى كلمة AND: معناها «و». هل تحقّق الشرطان معاً؟', 'Look at the word AND. Are both conditions true together?') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. عرفت كيف يحفظ الحاسوب البيانات. اليوم: كيف نقول له ماذا يفعل.', 'Your memory is working. You know how a computer keeps data. Today: how we tell it what to do.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: the literal robot makes tea ===== */
SCENES.push({ id: 'robot', star: true, name: ['الروبوت يصنع الشاي', 'The robot makes tea'], mins: 10,
  notes: [
    ['قبل أن يضغط «شغّل» اسأله: ماذا سيفعل الروبوت برأيك؟ ثم دعه يرى الماء على الطاولة.', 'Before he presses Run, ask: what do you think the robot will do? Then let him see the water on the table.'],
    ['اتركه يجرّب التعليمات الغامضة عمداً. الضحك هنا جزء من الدرس، والروبوت لا يوبّخ أحداً.', 'Let him try the vague instructions on purpose. The laughter is part of the lesson, and the robot never scolds.'],
    ['الجملة التي تبقى: الحاسوب ينفّذ الكلام حرفياً ولا يخمّن.', 'The sentence that must stay: a computer does exactly what the words say and never guesses.'],
    ['بعد المحطة: مثّل أنت الروبوت بكوب حقيقي، ودعه يملي عليك التعليمات بصوته. نفّذ كلامه بغباء مقصود.', 'After the station: you play the robot with a real cup while he dictates the instructions aloud. Follow his words with deliberate stupidity.'],
  ],
  render(root, ctx) {
    head(root, this, L('الروبوت ينفّذ كلامك حرفياً', 'The robot does exactly what you say'));
    const SPOT = { kettle: '18%', mid: '40%', cup: '62%', home: '84%' }, STATE = ['k-water', 'k-hot', 'c-bag', 'c-full c-tea', 'c-spoon c-steam'];
    const bot = h('div', { class: 'l5-bot' }, '🤖'), cup = h('div', { class: 'l5-cup', html: L5_CUP });
    const kitchen = h('div', { class: 'l5-kitchen' }, h('i', { class: 'l5-stream' }), bot, h('div', { class: 'l5-kettle', html: L5_KETTLE }), cup, h('i', { class: 'l5-tabletop' }), h('i', { class: 'l5-puddle' }));
    const bubble = h('div', { class: 'bubble l5-talk' }), mission = h('p', { class: 'mission' }), choices = h('div', { class: 'l5-choices' }), msg = h('p', { class: 'say' });
    const prog = h('div', { class: 'steps prog-list way' });
    const progWrap = h('div', { class: 'panel l5-prog', hidden: true }, h('h3', { class: 'col-title' }, L('خوارزمية الشاي (كتبتها أنت)', 'The tea algorithm (written by you)')), prog);
    let busy = false;
    const wait = ms => sleep(REDUCE ? 60 : ms);
    const tell = (ar, en) => { bubble.textContent = L(ar, en); replay(bubble, 'reveal'); };
    const apply = n => { kitchen.className = ['l5-kitchen'].concat(STATE.slice(0, n)).join(' '); };
    const px = spot => kitchen.style.setProperty('--px', SPOT[spot]);
    /* a gag: show some classes for a moment, then take them away again */
    const tmp = async (cls, ms) => { const c = cls.split(' '); kitchen.classList.add(...c); await wait(ms); if (ctx.alive) kitchen.classList.remove(...c); };
    /* every round has two vague instructions and one exact one */
    const R = [
      { goal: ['ضع ماءً في الغلاية', 'Get water into the kettle'], at: 'kettle', opts: [
        { t: ['ضع الماء.', 'Put the water.'], say: ['أين أضعه؟ لم تقل. صببته على رأسي. 🚿', 'Put it where? You did not say. I poured it over my head. 🚿'], fx: () => l5Float(bot, '💦', 0, 60) },
        { t: ['جهّز الماء.', 'Get the water ready.'], say: ['ما معنى «جهّز»؟ لا أعرف. وقفت أنظر إلى الماء. 👀', 'What does “get ready” mean? I do not know. I stood and stared at the water. 👀'], fx: () => l5Float(bot, '👀', 0, -50) },
        { ok: true, t: ['املأ الغلاية بالماء من الصنبور.', 'Fill the kettle with water from the tap.'], say: ['ملأت الغلاية بالماء.', 'I filled the kettle with water.'] },
      ] },
      { goal: ['اغلِ الماء', 'Boil the water'], at: 'kettle', opts: [
        { t: ['سخّن الماء.', 'Heat the water.'], say: ['سخّنته ثانية واحدة ثم توقّفت. لم تقل إلى متى. 🥶', 'I heated it for one second and stopped. You did not say until when. 🥶'], fx: () => tmp('k-hot', 900) },
        { t: ['شغّل الغلاية.', 'Switch the kettle on.'], say: ['شغّلتها… وانتقلت فوراً إلى الخطوة التالية. الماء ما زال بارداً! 🥶', 'I switched it on… and went straight to the next step. The water is still cold! 🥶'], fx: () => tmp('k-hot', 600) },
        { ok: true, t: ['شغّل الغلاية وانتظر حتى يغلي الماء.', 'Switch the kettle on and wait until the water boils.'], say: ['انتظرت حتى غلى الماء. ♨️', 'I waited until the water boiled. ♨️'], fx: async () => { kitchen.classList.add('k-hot'); await wait(1100); } },
      ] },
      { goal: ['ضع الشاي في الكوب', 'Get the tea into the cup'], at: 'cup', opts: [
        { t: ['ضع الشاي.', 'Put the tea.'], at: 'mid', say: ['أين أضعه؟ لم تقل. وضعت الكيس على الطاولة بجانب الكوب.', 'Put it where? You did not say. I put the bag on the table, next to the cup.'], fx: () => l5Float(bot, '🍃', 0, 90) },
        { t: ['أحضر الشاي.', 'Bring the tea.'], say: ['أحضرت علبة الشاي كلها ووقفت أحملها. وماذا بعد؟ 📦', 'I brought the whole box of tea and stood holding it. Now what? 📦'], fx: () => l5Float(bot, '📦', 0, -50) },
        { ok: true, t: ['ضع كيس شاي واحداً في الكوب.', 'Put one tea bag in the cup.'], say: ['كيس واحد، في الكوب.', 'One bag, in the cup.'] },
      ] },
      { goal: ['صبّ الماء', 'Pour the water'], at: 'cup', opts: [
        { t: ['صبّ الماء.', 'Pour the water.'], at: 'mid', say: ['على الطاولة مرة أخرى! لم تقل «في الكوب». 💦', 'On the table again! You did not say “into the cup”. 💦'], fx: () => { px('mid'); return tmp('pour spill', 2400); } },
        { t: ['صبّ الماء في الكوب.', 'Pour the water into the cup.'], say: ['صببت في الكوب… ولم تقل متى أتوقف. فاض الكوب! 🌊', 'I poured into the cup… and you did not say when to stop. The cup overflowed! 🌊'], fx: () => { px('cup'); return tmp('pour c-full c-over spill', 2800); } },
        { ok: true, t: ['صبّ الماء المغلي في الكوب حتى يمتلئ، ثم توقّف.', 'Pour the boiled water into the cup until it is full, then stop.'], say: ['امتلأ الكوب فتوقّفت. انظر: صار شاياً!', 'The cup was full, so I stopped. Look: it is tea now!'],
          fx: async () => { px('cup'); kitchen.classList.add('pour', 'c-full', 'c-tea'); await wait(1300); kitchen.classList.remove('pour'); } },
      ] },
      { goal: ['حرّك الشاي', 'Stir the tea'], at: 'cup', opts: [
        { t: ['حرّك الشاي.', 'Stir the tea.'], say: ['أحرّك… وأحرّك… وأحرّك… لم تقل كم مرة! أوقفني! 🌀', 'Stirring… and stirring… and stirring… you did not say how many times! Stop me! 🌀'], fx: () => tmp('c-spoon c-spin', 3000) },
        { t: ['حرّك الشاي قليلاً.', 'Stir the tea a little.'], say: ['كم هو «قليلاً»؟ حرّكته نصف مرة فقط.', 'How much is “a little”? I stirred it just half a turn.'], fx: () => tmp('c-spoon', 1300) },
        { ok: true, t: ['حرّك الشاي بالملعقة خمس مرات.', 'Stir the tea with the spoon five times.'], say: ['خمس مرات بالضبط، ثم توقّفت.', 'Exactly five times, then I stopped.'],
          fx: async () => { kitchen.classList.add('c-spoon', 'c-spin'); for (let i = 1; i <= 5; i++) { bubble.textContent = '🥄 ' + i; Snd.play('step'); await wait(430); if (!ctx.alive) return; } kitchen.classList.remove('c-spin'); } },
      ] },
    ];
    const drawProg = () => {
      progWrap.hidden = !S.tea;
      prog.replaceChildren(...R.slice(0, S.tea || 0).map(r => h('div', { class: 'step okd' }, h('span', {}, L(...r.opts.find(o => o.ok).t)))));
    };
    const pick = async (o, btn) => {
      if (busy) return;
      busy = true; Snd.play('pick'); msg.textContent = ''; bot.textContent = '🤖';
      tell('«' + o.t[0] + '»…', '“' + o.t[1] + '”…');
      bot.style.left = SPOT[o.at || R[S.tea].at];
      await wait(650); if (!ctx.alive) return;
      if (!o.ok) {
        bot.textContent = '😵'; Snd.play('bad'); tell(...o.say); btn.classList.add('bad'); btn.disabled = true;
        say(msg, L('الروبوت لم يخطئ: نفّذ المكتوب بالضبط. اختر تعليمة أدقّ.', 'The robot made no mistake: it did exactly what was written. Pick a more exact instruction.'), 'no');
        await o.fx(); if (!ctx.alive) return;
        bot.textContent = '🤖'; busy = false; return;
      }
      if (o.fx) await o.fx();
      if (!ctx.alive) return;
      S.tea++; save(); apply(S.tea); drawProg(); Snd.play('good'); FX.burst(...center(bot), 12); tell(...o.say);
      await wait(1400); if (!ctx.alive) return;
      busy = false;
      if (S.tea === R.length) finish(true); else round();
    };
    const round = () => {
      const r = R[S.tea];
      bot.textContent = '🤖'; bot.style.left = SPOT.home;
      mission.replaceChildren(L(`الخطوة ${S.tea + 1} من ${R.length}: `, `Step ${S.tea + 1} of ${R.length}: `), h('span', { class: 'gold' }, L(...r.goal)), L('. أيّ تعليمة تعطيها للروبوت؟', '. Which instruction do you give the robot?'));
      choices.replaceChildren(...shuffle(r.opts).map(o => h('button', { class: 'step', type: 'button', onclick: e => pick(o, e.currentTarget) }, h('span', {}, L('«' + o.t[0] + '»', '“' + o.t[1] + '”')))));
    };
    const finish = fresh => {
      apply(R.length); drawProg(); bot.textContent = '🥳'; bot.style.left = SPOT.cup;
      mission.textContent = L('الشاي جاهز! ☕', 'The tea is ready! ☕');
      tell('تفضّل، شاي مضبوط! أنا لم أتغيّر… كلامك هو الذي صار دقيقاً.', 'Here you are, a perfect tea! I did not change… your words became exact.');
      choices.replaceChildren(h('div', { class: 'row' }, h('button', { class: 'btn ghost', type: 'button', onclick: () => { S.tea = null; save(); go(S.i); } }, L('↺ العب من جديد', '↺ Play again'))));
      say(msg, L('خمس خطوات مرتبة ودقيقة: هذه خوارزمية (algorithm). والبرمجة أن تكتب مثلها للحاسوب.', 'Five exact steps in order: that is an algorithm. Programming is writing steps like these for a computer.'), 'gold');
      if (fresh) { Snd.play('win'); FX.confetti(90); }
      ctx.done(kitchen);
    };
    /* the opening: one vague instruction somebody else wrote, and the water lands on the table */
    const why = () => {
      mission.textContent = L('الماء على الطاولة! لماذا فعل الروبوت ذلك؟', 'The water is on the table! Why did the robot do that?');
      choices.replaceChildren(options(shuffle([
        [L('لأن الروبوت معطّل', 'Because the robot is broken'), false],
        [L('لأنه ينفّذ الكلام حرفياً، والتعليمة لم تقل «في الكوب»', 'Because it does exactly what the words say, and the instruction never said “into the cup”'), true],
        [L('لأن الماء كان كثيراً', 'Because there was too much water'), false],
      ]), ok => {
        if (!ok) { say(msg, L('الروبوت سليم، والماء ليس كثيراً. اقرأ التعليمة مرة أخرى: هل قالت أين يصبّ؟', 'The robot is fine and the water is not too much. Read the instruction again: did it say where to pour?'), 'no'); return; }
        say(msg, L('بالضبط. الحاسوب لا يخمّن أبداً. الآن اكتب أنت التعليمات، من أول خطوة.', 'Exactly. A computer never guesses. Now you write the instructions, from the very first step.'), 'ok');
        S.tea = 0; save();
        l5Later(ctx, () => { apply(0); tell('نظّفت الطاولة. أنا جاهز من جديد.', 'I wiped the table. I am ready again.'); round(); }, 1700);
      }));
    };
    const demo = () => {
      apply(2);
      tell('أنا جاهز. أنفّذ ما يُكتب لي بالضبط، لا أكثر ولا أقل.', 'Ready. I do exactly what is written for me, nothing more and nothing less.');
      mission.textContent = L('شخص مستعجل كتب للروبوت تعليمة واحدة فقط:', 'Someone in a hurry wrote the robot just one instruction:');
      choices.replaceChildren(h('div', { class: 'l5-order' }, L('«صبّ الماء.»', '“Pour the water.”')),
        h('div', { class: 'row' }, h('button', { class: 'btn big', type: 'button', onclick: async e => {
          if (busy) return;
          busy = true; e.currentTarget.disabled = true; Snd.play('pick');
          bot.style.left = SPOT.mid; await wait(650); if (!ctx.alive) return;
          px('mid'); kitchen.classList.add('pour', 'spill'); Snd.play('bad');
          await wait(1400); if (!ctx.alive) return;
          kitchen.classList.remove('pour');
          tell('نفّذت التعليمة بالضبط: صببت الماء. لم يقل أحد أين!', 'I did exactly what it said: I poured the water. Nobody said where!');
          busy = false; why();
        } }, L('▶ شغّل', '▶ Run'))));
    };
    root.append(h('div', { class: 'l5-stagewrap' }, kitchen, bubble), mission, choices, msg, progWrap);
    if (S.tea == null) demo();
    else if (S.tea >= R.length) finish(false);
    else { apply(S.tea); drawProg(); tell('أنا جاهز. أنفّذ ما يُكتب لي بالضبط.', 'Ready. I do exactly what is written for me.'); round(); }
  } });

/* ===== 3 · the four tools of computational thinking ===== */
/* [icon, front ar, front en, name ar, name en, the tea ar, the tea en] */
const L5_TOOLS = [
  ['🧩', 'قسّم المهمة الكبيرة', 'Break the big job up', 'التفكيك', 'decomposition', 'الشاي = ماء + غلي + كيس + صبّ. كل جزء مهمة صغيرة.', 'Tea = water + boiling + bag + pouring. Each part is a small job.'],
  ['🔁', 'لاحظ ما يتكرّر', 'Notice what repeats', 'النمط', 'pattern', 'الشاي والقهوة يبدآن بالخطوة نفسها: اغلِ الماء.', 'Tea and coffee start with the same step: boil the water.'],
  ['🙈', 'أهمل ما لا يهمّ', 'Ignore what does not matter', 'التجريد', 'abstraction', 'لون الكوب لا يغيّر الشاي، فلا نكتبه.', 'The cup’s colour does not change the tea, so we leave it out.'],
  ['📋', 'اكتب الخطوات بدقة', 'Write the steps exactly', 'الخوارزمية', 'algorithm', 'خطوات مرتبة ودقيقة ينفّذها الروبوت بلا تخمين.', 'Exact, ordered steps the robot follows without guessing.'],
];
SCENES.push({ id: 'tools', star: true, name: ['أربع أدوات', 'Four tools'], mins: 6,
  notes: [
    ['اقرأ اسم كل أداة بالعربية ثم بالإنجليزية، ودعه يكرّر الإنجليزية بصوت مسموع.', 'Read each tool’s name in Arabic, then in English, and have him repeat the English aloud.'],
    ['لا تشرح الأدوات الآن شرحاً طويلاً: كل أداة لها محطة كاملة بعد قليل. هنا الأسماء والصورة فقط.', 'Do not explain the tools at length now: each one gets a whole station shortly. Here only the names and the picture.'],
    ['الخوارزمية (algorithm) كلمة يعرفها من الدرس الأول: اسم الخوارزمي.', 'He knows the word algorithm from lesson 1: al-Khwarizmi’s name.'],
  ],
  render(root, ctx) {
    head(root, this, L('أربع أدوات تفكّر بها قبل أن تكتب', 'Four tools to think with before you write'),
      [L('اسمها معاً التفكير الحسابي ', 'Together they are called computational thinking '), h('b', { class: 'ltr gold' }, L('Computational thinking', 'التفكير الحسابي')), L('. اقلب البطاقات الأربع: استخدمنا كل أداة في الشاي.', '. Flip the four cards: we used every tool on the tea.')]);
    const seen = new Set(), msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    let started = false;
    const pickTool = right => L5_TOOLS.map((t, k) => [l5Term(t[3], t[4]), k === right]);
    const QS = [
      { q: L('قسّمت «اصنع الشاي» إلى مهام صغيرة: الماء، الغلي، الكيس، الصبّ. أيّ أداة استخدمت؟', 'You broke “make tea” into small jobs: water, boiling, bag, pouring. Which tool did you use?'), opts: pickTool(0), no: L('تقسيم مهمة كبيرة إلى أجزاء صغيرة. أيّ بطاقة قالت ذلك؟', 'Breaking a big job into small parts. Which card said that?') },
      { q: L('قلت: لون الكوب غير مهم، فلن أكتبه. أيّ أداة؟', 'You said: the cup’s colour does not matter, so I will not write it. Which tool?'), opts: pickTool(2), no: L('إهمال تفصيل لا يغيّر النتيجة. أيّ بطاقة قالت ذلك؟', 'Ignoring a detail that does not change the result. Which card said that?') },
      { q: L('لاحظت أن الشاي والقهوة يبدآن بغلي الماء. أيّ أداة؟', 'You noticed that tea and coffee both start by boiling water. Which tool?'), opts: pickTool(1), no: L('شيء يتكرّر في أكثر من مكان. أيّ بطاقة قالت ذلك؟', 'Something that repeats in more than one place. Which card said that?') },
      { q: L('كتبت الخطوات بالترتيب وبدقة حتى لا يخطئ الروبوت. ماذا كتبت؟', 'You wrote the steps in order, exactly, so the robot cannot go wrong. What did you write?'), opts: pickTool(3), no: L('خطوات مرتبة ودقيقة. ما اسمها؟', 'Exact steps in order. What are they called?') },
      { q: L('كم أداة في التفكير الحسابي (computational thinking)؟', 'How many tools are there in computational thinking?'), opts: [['4', true], ['3', false], ['10', false]],
        ok: L('أربع: التفكيك، النمط، التجريد، الخوارزمية.', 'Four: decomposition, pattern, abstraction, algorithm.'), no: L('عُدّ البطاقات التي قلبتها.', 'Count the cards you flipped.') },
    ];
    root.append(h('div', { class: 'tiles l5-tools' }, L5_TOOLS.map((t, k) => h('button', { class: 'tile', type: 'button', onclick: e => {
      const on = e.currentTarget.classList.toggle('on'); Snd.play(on ? 'pick' : 'click'); seen.add(k);
      if (seen.size < 4 || started) return;
      started = true; card.hidden = false;
      say(msg, L('والآن بلا نظر: أيّ أداة؟', 'Now without peeking: which tool?'), 'gold');
      runQuiz(ctx, card, msg, QS, (n, el) => {
        say(msg, L('أربع أدوات، وستستخدمها في كل برنامج تكتبه. الآن تجرّب كل واحدة بيدك.', 'Four tools, and you will use them in every program you write. Now you try each one yourself.'), 'gold');
        ctx.done(el);
      });
      l5Show(msg);       // the hints sit under the card: bring the card and its hint line onto a phone screen together
    } }, h('span', { class: 'tile-in' },
      h('span', { class: 'tile-f' }, h('i', {}, t[0]), h('b', {}, L(t[1], t[2]))),
      h('span', { class: 'tile-b' }, h('b', {}, '= ' + L(t[3], t[4])), h('em', { class: 'ltr' }, L(t[4], t[3])), h('span', {}, L(t[5], t[6]))))))), card, msg);
    extras(root, ['arKhw']);
  } });

/* ===== 4 · decomposition: organise a football match ===== */
SCENES.push({ id: 'decomp', star: true, name: ['التفكيك', 'Decomposition'], mins: 5,
  notes: [
    ['اسأله أولاً: لو قلت لك «نظّم مباراة» فمن أين تبدأ؟ دعه يحتار لحظة، ثم يقسّم.', 'Ask first: if I told you “organise a match”, where would you start? Let him feel stuck for a moment, then break it up.'],
    ['بعد أن يجد الخمس اسأله: أيّها يجب أن يكون أولاً؟ لا يُحجز الملعب قبل معرفة اليوم.', 'Once he finds the five, ask: which must come first? You cannot book the pitch before you know the day.'],
    ['المهمة الصغيرة يمكن تفكيكها أكثر. «ادعُ الأصدقاء» سيفكّكها وحده في معركة الزعيم.', 'A small job can be broken up further. He will break up “invite the friends” alone in the boss fight.'],
  ],
  render(root, ctx) {
    head(root, this, L('مهمة كبيرة؟ قسّمها', 'A big job? Break it up'),
      [L('التفكيك ', 'Decomposition '), h('b', { class: 'ltr gold' }, L('Decomposition', 'التفكيك')), L(': اضغط المهام الصغيرة الخمس التي تتكوّن منها المباراة، واترك ما لا علاقة له بها.', ': tap the five small jobs the match is made of, and leave what has nothing to do with it.')]);
    const JOBS = [
      ['📅', 'اختر اليوم والساعة', 'Choose the day and time', true], ['📍', 'احجز الملعب', 'Book the pitch', true], ['💬', 'ادعُ الأصدقاء', 'Invite the friends', true],
      ['⚽', 'أحضر الكرة والماء', 'Bring the ball and water', true], ['👥', 'قسّم اللاعبين فريقين', 'Split the players into two teams', true],
      ['📺', 'شاهد مباراة في التلفاز', 'Watch a match on TV', false], ['🚗', 'اغسل السيارة', 'Wash the car', false], ['🎮', 'العب بلايستيشن', 'Play PlayStation', false],
    ];
    let found = 0;
    const face = h('div', { class: 'robot-face' }, '🤖');
    const bubble = h('div', { class: 'bubble' }, L('«نظّم مباراة كرة مع الأصدقاء»؟ هذه مهمة كبيرة جداً! من أين أبدأ؟', '“Organise a football match with friends”? That job is far too big! Where do I start?'));
    const slots = h('div', { class: 'l5-slots' }, [0, 1, 2, 3, 4].map(() => h('div', { class: 'l5-slot' }, '؟')));
    const big = h('div', { class: 'l5-big' }, h('b', {}, L('⚽ نظّم مباراة كرة مع الأصدقاء', '⚽ Organise a football match with friends')), slots);
    const msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    const pool = h('div', { class: 'l5-jobs' }, shuffle(JOBS).map(j => h('button', { class: 'step', type: 'button', onclick: e => {
      const b = e.currentTarget;
      if (found >= 5) return;
      if (!j[3]) { replay(b, 'shake'); Snd.play('bad'); say(msg, L('هذا شيء آخر. اسأل نفسك: هل تتعطّل مباراتك بدونه؟', 'That is something else. Ask yourself: would your match fail without it?'), 'no'); l5Show(msg); return; }
      const slot = slots.children[found++];
      slot.className = 'l5-slot on'; slot.replaceChildren(h('i', {}, j[0]), h('span', {}, L(j[1], j[2]))); replay(slot, 'flip');
      b.hidden = true; Snd.play('good'); FX.burst(...center(slot), 12);
      if (found < 5) { say(msg, L(`نعم، مهمة صغيرة يستطيع الروبوت تنفيذها. بقي ${5 - found}.`, `Yes, a small job the robot can do. ${5 - found} to go.`), 'ok'); return; }
      face.textContent = '🥳'; big.classList.add('done'); pool.hidden = true;
      bubble.textContent = L('الآن أفهم! خمس مهام صغيرة، وأنفّذها واحدة واحدة.', 'Now I get it! Five small jobs, and I do them one at a time.');
      say(msg, L('المهمة الكبيرة لم تتغيّر. أنت قسّمتها فصارت سهلة.', 'The big job did not change. You broke it up, and it became easy.'), 'ok');
      fin.hidden = false;
      fin.replaceChildren(h('p', { class: 'q-text' }, L('قسّمت مهمة كبيرة إلى خمس مهام صغيرة. ما اسم هذه الأداة؟', 'You broke a big job into five small ones. What is this tool called?')),
        options(shuffle([[l5Term('التفكيك', 'decomposition'), true], [l5Term('التجريد', 'abstraction'), false], [l5Term('النمط', 'pattern'), false]]), (ok, el) => {
          if (!ok) { say(msg, L('ليس هذا. الكلمة التي تعني «التقسيم إلى أجزاء».', 'Not that one. The word that means “breaking into parts”.'), 'no'); return; }
          say(msg, L('نعم: التفكيك (decomposition). وكل مهمة صغيرة تُفكَّك أكثر: «ادعُ الأصدقاء» = افتح واتساب + اكتب الرسالة + أرسلها.', 'Yes: decomposition. And every small job breaks up further: “invite the friends” = open WhatsApp + write the message + send it.'), 'gold');
          ctx.done(el);
        }));
      l5Show(fin);
    } }, h('i', {}, j[0]), h('span', {}, L(j[1], j[2])))));
    root.append(h('div', { class: 'robot-line' }, face, bubble), big, pool, msg, fin);
  } });

/* ===== 5 · pattern: 2 4 8 16, and last lesson's bulbs ===== */
SCENES.push({ id: 'pattern', star: true, name: ['النمط', 'The pattern'], mins: 5,
  notes: [
    ['لا تقل له «اضرب في 2». دعه ينظر إلى الأعمدة وهي تكبر ويقولها بكلامه.', 'Do not tell him “multiply by 2”. Let him look at the bars growing and say it in his own words.'],
    ['لحظة المصابيح هي الهدف: الأرقام نفسها من الدرس الماضي. من يعرف النمط لا يحتاج إلى الحفظ.', 'The bulb moment is the point: the very same numbers as last lesson. Whoever knows the pattern has no need to memorise.'],
    ['النمط الأخير (أضف 5) مقصود: ليست كل الأنماط ضرباً.', 'The last pattern (add 5) is deliberate: not every pattern is a multiplication.'],
  ],
  render(root, ctx) {
    head(root, this, L('ما الذي يتكرّر؟', 'What repeats?'),
      [L('النمط ', 'A pattern '), h('b', { class: 'ltr gold' }, L('Pattern', 'النمط')), L(' شيء يتكرّر. من يراه يعرف ما سيأتي بعده.', ' is something that repeats. Whoever sees it knows what comes next.')]);
    const seq = h('div', { class: 'l5-seq' }), stage = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' });
    const drawSeq = (vals, last) => seq.replaceChildren(...vals.concat(last == null ? ['?'] : [last]).map((v, i) =>
      h('div', { class: 'l5-n' + (i < vals.length ? '' : last == null ? ' ask' : ' new') }, h('i', { style: `height:${v === '?' ? 10 : v * 3}px` }), h('b', {}, v))));
    const step3 = () => {
      drawSeq([5, 10, 15, 20], null);
      stage.replaceChildren(h('p', { class: 'q-text' }, L('نمط آخر. ما الرقم التالي؟', 'Another pattern. What number comes next?')),
        options(shuffle([['25', true], ['30', false], ['40', false]]), ok => {
          if (!ok) { say(msg, L('انظر كم يزيد الرقم في كل خطوة: من 5 إلى 10، ومن 10 إلى 15.', 'Look how much the number grows each step: 5 to 10, then 10 to 15.'), 'no'); return; }
          drawSeq([5, 10, 15, 20], 25);
          say(msg, L('هنا النمط «أضف 5». ليست كل الأنماط ضرباً: المهم أن تجد ما يتكرّر.', 'Here the pattern is “add 5”. Not every pattern is a multiplication: what matters is finding what repeats.'), 'gold');
          ctx.done(seq);
        }));
    };
    const step2 = () => {
      const sixth = h('span', { class: 'bulb-v' }, '?');
      stage.replaceChildren(
        h('div', { class: 'bulbs small' }, [0, 16, 8, 4, 2, 1].map(v => h('div', { class: 'bulb on' }, v ? h('span', { class: 'bulb-v' }, v) : sixth, h('span', { class: 'bulb-g' })))),
        h('p', { class: 'q-text' }, L('هذه مصابيح الدرس الماضي. ما قيمة المصباح السادس؟', 'These are last lesson’s bulbs. What is the sixth bulb worth?')),
        options(shuffle([['20', false], ['32', true], ['64', false]]), ok => {
          if (!ok) { say(msg, L('اقرأ القيم من اليمين: 1 ثم 2 ثم 4 ثم 8 ثم 16. ما الذي يتكرّر؟', 'Read the values from the right: 1, then 2, then 4, then 8, then 16. What repeats?'), 'no'); return; }
          sixth.textContent = '32';
          say(msg, L('النمط نفسه! كل مصباح ضعف الذي على يمينه. من عرف النمط لا يحتاج أن يحفظ.', 'The very same pattern! Each bulb is double the one on its right. Whoever knows the pattern has no need to memorise.'), 'ok');
          l5Later(ctx, step3, 2600);
        }));
    };
    const step1 = () => stage.replaceChildren(h('p', { class: 'q-text' }, L('ما الذي يتكرّر في كل خطوة؟', 'What repeats at every step?')),
      options(shuffle([[L('نضيف 2', 'We add 2'), false], [L('نضرب في 2 (الضعف)', 'We multiply by 2 (double)'), true], [L('نضيف 4', 'We add 4'), false]]), ok => {
        if (!ok) { say(msg, L('جرّبها على كل الأرقام: من 8 إلى 16، هل هذه إضافة 2 أو 4؟', 'Test it on every number: from 8 to 16, is that adding 2 or 4?'), 'no'); return; }
        say(msg, L('هذا هو النمط (pattern): كل رقم ضعف الذي قبله.', 'That is the pattern: each number is double the one before it.'), 'ok');
        l5Later(ctx, step2, 1500);
      }));
    const step0 = () => {
      drawSeq([2, 4, 8, 16], null);
      stage.replaceChildren(h('p', { class: 'q-text' }, L('ما الرقم التالي؟ اكتبه.', 'What number comes next? Type it.')), l5NumRow((v, inp) => {
        if (v !== 32) {
          Snd.play('bad'); replay(inp, 'shake');
          say(msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : L('ليس تماماً. انظر: من 2 إلى 4، ومن 4 إلى 8، ومن 8 إلى 16. كم مرة يكبر الرقم؟', 'Not quite. Look: 2 to 4, 4 to 8, 8 to 16. How many times bigger does the number get?'), 'no');
          return;
        }
        Snd.play('good'); drawSeq([2, 4, 8, 16], 32); FX.burst(...center(seq.lastChild), 12);
        say(msg, L('نعم، 32!', 'Yes, 32!'), 'ok');
        step1();
      }));
    };
    root.append(seq, stage, msg);
    step0();
  } });
