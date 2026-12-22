/* ===== lesson 6 helpers: every top-level name starts with l6 or L6, so nothing clashes with the shared files ===== */
/* a term with its twin beside it: «تحديث (update)» in Arabic, «Update (تحديث)» in English */
const l6Term = (ar, en) => h('span', {}, L(ar, en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l6-en' }, '(' + L(en, ar) + ')'));
function l6Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
const l6Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
/* what he typed, made easy to compare: Arabic-Indic and Persian digits become 0-9, capitals become small, spaces and dashes go */
const l6Norm = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).trim().toLowerCase().replace(/[\s\-_.]+/g, '');
/* a small box for a short typed answer with a Check button; onsubmit(cleaned text, input) */
function l6Type(o, onsubmit) {
  const inp = h('input', { class: 'field l6-in' + (o.num ? ' l6-num' : ''), type: 'text', inputmode: o.num ? 'numeric' : 'text', maxlength: o.max || 14, dir: 'ltr', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', placeholder: '?', 'aria-label': L('اكتب الجواب', 'Type the answer') });
  const fire = () => onsubmit(l6Norm(inp.value), inp);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') fire(); });
  return h('div', { class: 'row' }, inp, h('button', { class: 'btn l6-check', type: 'button', onclick: fire }, L('تحقّق ✓', 'Check ✓')));
}

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['كل شيء هنا يعمل بالضغط على الجوال، ومعه ثلاث كلمات قصيرة يكتبها. لا حاجة إلى كمبيوتر.', 'Everything here works by tapping on a phone, with three short words to type. No computer is needed.'],
    ['الجوال بيد مازن طوال الدرس. أنت تقرأ هذه الملاحظات من زر الورقة في الأعلى.', 'The phone stays in Mazen’s hands all lesson. You read these notes from the sheet button at the top.'],
    ['في محطة «جوالك أنت» يفتح إعدادات جوال حقيقي. إن كان الدرس مفتوحاً على جواله فأعطه جوالك أنت لدقيقتين.', 'At the “Your own phone” station he opens the settings of a real phone. If the lesson is open on his phone, lend him yours for two minutes.'],
    ['قبل أن يبدأ: اسأله عن واجب الدرس الماضي وهنّئه على نتيجته في المنصة.', 'Before he starts: ask about last lesson’s homework and congratulate him on his score on the platform.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('الطبيب', 'The doctor'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة السادسة · دبلوم برمجة الويب', 'Lecture six · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً من جديد يا مازن. اليوم أنت', 'Welcome back, Mazen. Today you are')),
      slot,
      h('p', { class: 'w-line' }, L('طبيب الجوالات: يسأل أولاً، ويخمّن أخيراً.', 'The phone doctor: he asks first and guesses last.')),
      h('div', { class: 'w-promise' }, [L('عائلتا البرمجيات', 'The two software families'), L('أجهزة ومنافذ', 'Devices and ports'), L('ست خطوات تحلّ أي عطل', 'Six steps that fix any fault')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('افتح العيادة ✦', 'Open the clinic ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 5 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من درس الروبوت: التنفيذ الحرفي، التفكيك، والمعيّن. دعه يجيب وحده.', 'Three questions from the robot lesson: literal execution, decomposition, and the diamond. Let him answer alone.'],
    ['إن أخطأ في سؤال فلا تشرح من جديد. قل: سنقابلها مرة ثانية في الدرس التاسع.', 'If he misses one, do not re-teach. Say: we will meet it again in lesson nine.'],
    ['الربط مع اليوم: تشخيص الأعطال خوارزمية أيضاً، ست خطوات مرتبة.', 'The link to today: troubleshooting is an algorithm too, six steps in order.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل العيادة: ماذا بقي من درس الروبوت؟', 'Before the clinic: what stayed from the robot lesson?'), L('ثلاثة أسئلة سريعة من الدرس الماضي.', 'Three quick questions from last lesson.'));
    const QS = [
      { q: L('قلت للروبوت «صبّ الماء» فصبّه على الطاولة. لماذا؟', 'You told the robot “pour the water” and it poured it on the table. Why?'),
        opts: [[L('لأنه ينفّذ الكلام حرفياً ولا يخمّن', 'Because it does exactly what the words say and never guesses'), true], [L('لأن الروبوت معطّل', 'Because the robot is broken'), false], [L('لأن الماء كان كثيراً', 'Because there was too much water'), false]],
        ok: L('صحيح! الحاسوب لا يخمّن أبداً.', 'Correct! A computer never guesses.'),
        no: L('الروبوت سليم. تذكّر: هل قالت التعليمة أين يصبّ؟', 'The robot is fine. Remember: did the instruction say where to pour?') },
      { q: L('قسّمت مهمة كبيرة إلى مهام صغيرة. ما اسم هذه الأداة؟', 'You broke a big job into small jobs. What is this tool called?'),
        opts: [[l6Term('التفكيك', 'decomposition'), true], [l6Term('التجريد', 'abstraction'), false], [l6Term('النمط', 'pattern'), false]],
        ok: L('نعم: التفكيك (decomposition).', 'Yes: decomposition.'),
        no: L('الكلمة التي تعني «التقسيم إلى أجزاء».', 'The word that means “breaking into parts”.') },
      { q: L('في المخطط الانسيابي (flowchart): في أيّ شكل نكتب السؤال؟', 'In a flowchart: which shape holds a question?'),
        opts: [[L('المعيّن ◇', 'The diamond ◇'), true], [L('المستطيل ▭', 'The rectangle ▭'), false], [L('البيضاوي ⬭', 'The oval ⬭'), false]],
        ok: L('صحيح. السؤال مكانه دائماً المعيّن.', 'Correct. A question always goes in the diamond.'),
        no: L('تذكّر «هل تمطر؟»: كان في شكل يخرج منه طريقان.', 'Remember “Is it raining?”: it sat in the shape with two paths leaving it.') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. عرفت كيف تكتب خطوات دقيقة. اليوم: ماذا تفعل حين يتعطّل الجهاز؟', 'Your memory is working. You know how to write exact steps. Today: what do you do when the machine breaks?'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: the phone doctor asks before he suggests ===== */
SCENES.push({ id: 'doctor', star: true, name: ['عيادة الجوالات', 'The phone clinic'], mins: 10,
  notes: [
    ['مثّل أنت دور الزبون بصوتك: اقرأ الشكوى بانفعال، ودعه يقرأ السؤال بصوت مسموع قبل أن يضغطه.', 'Play the customer with your voice: read the complaint with feeling, and have him read each question aloud before he taps it.'],
    ['إن ضغط «اقترح حلاً» مبكراً فلا تعلّق. الصفحة تقول له: اسأل أولاً.', 'If he taps “Suggest a fix” too early, say nothing. The page tells him: ask first.'],
    ['الجملة التي تبقى: الفني الجيد يسأل أولاً ويخمّن أخيراً.', 'The sentence that must stay: a good technician asks first and guesses last.'],
    ['ثلاث كلمات تظهر هنا لأول مرة: restart (إعادة التشغيل)، uninstall (إزالة)، update (تحديث). يقولها بصوته.', 'Three words appear here for the first time: restart, uninstall, update. He says them aloud.'],
  ],
  render(root, ctx) {
    head(root, this, L('اسأل أولاً، وخمّن أخيراً', 'Ask first, guess last'), L('أنت طبيب الجوالات. الزبون يشتكي: اضغط الأسئلة لتسأله، ولا تقترح حلاً قبل أن تسأل ما يكفي.', 'You are the phone doctor. The customer complains: tap the questions to ask them, and suggest no fix before you have asked enough.'));
    /* qs = [question ar, en, the customer's answer ar, en]; in fix the first choice is the right one */
    const C = [
      { face: '👨', need: 5, cry: ['يا دكتور، جوالي صار بطيئاً جداً!', 'Doctor, my phone has become so slow!'],
        qs: [
          ['منذ متى صار بطيئاً؟', 'Since when has it been slow?', 'منذ ثلاثة أيام تقريباً.', 'For about three days.'],
          ['ما الذي تغيّر قبل أن يصير بطيئاً؟', 'What changed before it became slow?', 'ثبّتُّ خمس ألعاب جديدة.', 'I installed five new games.'],
          ['بطيء في كل التطبيقات أم في تطبيق واحد؟', 'Slow in every app, or in one app?', 'في كل شيء، حتى الكاميرا.', 'In everything, even the camera.'],
          ['كم بقي من مساحة التخزين؟', 'How much storage is left?', 'الجوال يقول: التخزين ممتلئ تقريباً.', 'The phone says: storage is almost full.'],
          ['متى آخر مرة أعدت تشغيله؟', 'When did you last restart it?', 'لا أذكر… ربما قبل شهرين.', 'I do not remember… maybe two months ago.'],
          ['هل تظهر رسالة على الشاشة؟', 'Does a message show on the screen?', 'نعم: Storage almost full، أي التخزين ممتلئ تقريباً.', 'Yes: “Storage almost full”.'],
        ],
        fix: [['أعد تشغيل الجوال (restart)، ثم أزِل (uninstall) الألعاب التي لا تلعبها', 'Restart the phone, then uninstall the games you do not play'], ['اشترِ جوالاً جديداً', 'Buy a new phone'], ['امسح كل شيء في الجوال', 'Wipe everything on the phone']],
        hint: ['تذكّر أجوبته: خمس ألعاب جديدة، والتخزين ممتلئ، ولم يُعد التشغيل منذ شهرين. ابدأ بالأبسط.', 'Remember his answers: five new games, storage full, no restart for two months. Start with the simplest thing.'],
        ok: ['الأبسط أولاً: إعادة التشغيل (restart)، ثم إزالة (uninstall) ما لا يحتاجه. الزبون سعيد!', 'The simplest first: a restart, then uninstalling what he does not need. A happy customer!'] },
      { face: '🧕', need: 3, cry: ['يا ولدي، جوالي لا يخرج منه أي صوت!', 'My son, no sound comes out of my phone at all!'],
        qs: [
          ['لا صوت في كل شيء أم في تطبيق واحد؟', 'No sound in everything, or in one app?', 'في كل شيء: الاتصال والفيديو والواتساب.', 'In everything: calls, videos and WhatsApp.'],
          ['منذ متى؟', 'Since when?', 'منذ أمس، بعد أن رجعت من المسجد.', 'Since yesterday, after I came back from the mosque.'],
          ['هل الجوال على الوضع الصامت؟', 'Is the phone on silent mode?', 'الوضع الصامت؟ نعم! وضعته صامتاً في المسجد ونسيت.', 'Silent mode? Yes! I silenced it at the mosque and forgot.'],
          ['هل هناك سمّاعة بلوتوث متصلة؟', 'Is a Bluetooth speaker connected?', 'لا، لا أستخدم السمّاعات.', 'No, I do not use any.'],
        ],
        fix: [['ألغِ الوضع الصامت وارفع مستوى الصوت', 'Turn silent mode off and raise the volume'], ['غيّر السمّاعة في محل الصيانة', 'Replace the speaker at a repair shop'], ['أزِل تطبيق الواتساب', 'Uninstall WhatsApp']],
        hint: ['تذكّر ما قالته: لا صوت في كل شيء، منذ أن رجعت من المسجد. ما أبسط سبب؟', 'Remember what she said: no sound anywhere, since she came back from the mosque. What is the simplest cause?'],
        ok: ['سؤال واحد صحيح وفّر عليها ثمن الصيانة. الجوال سليم!', 'One good question saved her the repair bill. The phone is fine!'] },
      { face: '👦', need: 3, cry: ['تطبيق المباريات يُغلق وحده كلما فتحته!', 'The football app closes by itself every time I open it!'],
        qs: [
          ['أيّ تطبيق بالضبط؟ وهل يحدث في غيره؟', 'Which app exactly? Does it happen in others?', 'تطبيق نتائج المباريات فقط. الباقي يعمل.', 'Only the match-scores app. The rest work.'],
          ['منذ متى؟', 'Since when?', 'منذ يومين.', 'For two days.'],
          ['هل تظهر رسالة قبل أن يُغلق؟', 'Does a message show before it closes?', 'نعم، رسالة سريعة: Update required، أي التحديث مطلوب.', 'Yes, a quick one: “Update required”.'],
          ['متى آخر مرة حدّثت التطبيق؟', 'When did you last update the app?', 'لم أحدّثه أبداً منذ ثبّتّه.', 'Never, since I installed it.'],
        ],
        fix: [['حدّث التطبيق (update) من المتجر', 'Update the app from the store'], ['اشترِ جوالاً أغلى', 'Buy a more expensive phone'], ['أزِل كل التطبيقات', 'Uninstall every app']],
        hint: ['المشكلة في تطبيق واحد فقط، والرسالة قالت: Update required، أي التحديث مطلوب.', 'The problem is in one app only, and the message said: “Update required”.'],
        ok: ['قرأت الرسالة فعرفت الحل: التحديث (update). التطبيق يعمل!', 'You read the message and knew the fix: an update. The app works!'] },
    ];
    const left = n => L(n === 1 ? 'بقي سؤال واحد' : n === 2 ? 'بقي سؤالان' : `بقيت ${n} أسئلة`, n === 1 ? '1 question to go' : `${n} questions to go`);
    let c = 0;
    const face = h('div', { class: 'robot-face' }), bubble = h('div', { class: 'bubble l6-talk' }), count = h('span', { class: 'chip l6-count' });
    const list = h('div', { class: 'steps l6-qs' }), act = h('div', { class: 'row' }), fixBox = h('div', { class: 'film-quiz l6-fix' }), msg = h('p', { class: 'say' });
    const show = () => {
      const P = C[c];
      let asked = 0, open = false;
      face.textContent = P.face; bubble.textContent = L(...P.cry); replay(bubble, 'reveal'); msg.textContent = ''; fixBox.replaceChildren();
      const paint = () => {
        count.textContent = L(`الزبون ${c + 1} من ${C.length} · سألت ${Math.min(asked, P.need)} من ${P.need}`, `Customer ${c + 1} of ${C.length} · asked ${Math.min(asked, P.need)} of ${P.need}`);
        count.classList.toggle('best', asked >= P.need); suggest.classList.toggle('ghost', asked < P.need);
      };
      const suggest = h('button', { class: 'btn l6-suggest', type: 'button', onclick: () => {
        if (open) return;
        if (asked < P.need) { replay(suggest, 'shake'); Snd.play('bad'); say(msg, L('لا تخمّن! الطبيب يسأل أولاً. ', 'Do not guess! A doctor asks first. ') + left(P.need - asked) + '.', 'no'); return; }
        open = true; suggest.hidden = true; Snd.play('pick'); msg.textContent = '';
        fixBox.replaceChildren(h('p', { class: 'q-text' }, L('الآن تعرف ما يكفي. ما الحل؟', 'Now you know enough. What is the fix?')),
          options(shuffle(P.fix.map((f, i) => [L(...f), !i])), (ok, el) => {
            if (!ok) { say(msg, L(...P.hint), 'no'); return; }
            face.textContent = '😄'; FX.burst(...center(face), 14);
            if (c < C.length - 1) {
              say(msg, L(...P.ok), 'ok');
              const next = h('button', { class: 'btn l6-next', type: 'button', onclick: () => { c++; Snd.play('click'); show(); l6Show(face); } }, L('الزبون التالي ▶', 'Next customer ▶'));
              fixBox.append(h('div', { class: 'row' }, next)); l6Show(next); return;
            }
            say(msg, L('ثلاثة زبائن، وثلاثة حلول بسيطة. الفني الجيد يسأل أولاً ويخمّن أخيراً. وهذا العمل اسمه تشخيص الأعطال (troubleshooting).', 'Three customers, three simple fixes. A good technician asks first and guesses last. This work is called troubleshooting.'), 'gold');
            Snd.play('win'); ctx.done(el);
          }));
        l6Show(fixBox);
      } }, L('💡 اقترح حلاً', '💡 Suggest a fix'));
      list.replaceChildren(...P.qs.map(q => h('button', { class: 'step', type: 'button', onclick: e => {
        const b = e.currentTarget;
        if (b.classList.contains('okd')) return;
        b.classList.add('okd'); asked++; Snd.play('pick');
        b.replaceChildren(h('span', { class: 'l6-qa' }, h('b', {}, L(q[0], q[1])), h('em', {}, P.face + ' ' + L(q[2], q[3]))));
        paint();
        if (open) return;
        if (asked < P.need) say(msg, L('جواب مفيد. ', 'A useful answer. ') + left(P.need - asked) + '.', 'ok');
        else if (asked === P.need) { say(msg, L('سألت ما يكفي. الآن اضغط «اقترح حلاً».', 'You have asked enough. Now tap “Suggest a fix”.'), 'gold'); l6Show(suggest); }
      } }, h('span', {}, '❓ ' + L(q[0], q[1])))));
      act.replaceChildren(suggest);
      paint();
    };
    root.append(h('div', { class: 'robot-line' }, face, bubble), h('div', { class: 'row' }, count), list, act, msg, fixBox);
    show();
  } });

/* ===== 3 · the two software families: sort twelve program cards ===== */
SCENES.push({ id: 'families', star: true, name: ['عائلتا البرمجيات', 'The two software families'], mins: 7,
  notes: [
    ['اقرأ اسمي الصندوقين بالإنجليزية معه: system software و application software. يكرّرهما بصوته.', 'Read both bin names in English with him: system software and application software. He repeats them aloud.'],
    ['سؤال واحد يفرز كل البطاقات: هل أستخدمه لعملي أنا (أكتب، أتصفّح، ألعب)، أم هو يخدم الجهاز نفسه (يشغّله أو يعتني به)؟', 'One question sorts every card: do I use it for my own work (writing, browsing, playing), or does it serve the machine itself (running it or looking after it)?'],
    ['برمجيات النظام ثلاثة أنواع: نظام التشغيل، برامج التعريف، وأدوات صغيرة. برنامج التعريف له المحطة القادمة.', 'System software comes in three kinds: the operating system, drivers, and small utilities. The driver gets the next station.'],
  ],
  render(root, ctx) {
    head(root, this, L('للبرمجيات عائلتان', 'Software has two families'),
      [L('برمجيات النظام ', 'System software '), h('b', { class: 'ltr gold' }, L('System software', 'برمجيات النظام')), L(' تشغّل الجهاز نفسه. البرمجيات التطبيقية ', ' runs the machine itself. Application software '), h('b', { class: 'ltr gold' }, L('Application software', 'البرمجيات التطبيقية')), L(' برامج يستخدمها الناس. ضع كل بطاقة في عائلتها.', ' is the programs people use. Put each card in its family.')]);
    sortGame(root, ctx, {
      cls: 'two',
      bins: { l6sys: ['برمجيات النظام', 'System software', 'تشغّل الجهاز نفسه', 'Runs the machine itself'], l6app: ['البرمجيات التطبيقية', 'Application software', 'برامج يستخدمها الناس', 'Programs people use'] },
      items: [
        ['🪟', 'نظام التشغيل Windows', 'The Windows operating system', 'l6sys'],
        ['🤖', 'نظام التشغيل Android', 'The Android operating system', 'l6sys'],
        ['🍎', 'نظام التشغيل iOS', 'The iOS operating system', 'l6sys'],
        ['🖨️', 'برنامج تعريف الطابعة (driver)', 'The printer driver (برنامج تعريف)', 'l6sys'],
        ['🎧', 'برنامج تعريف سمّاعة الرأس (driver)', 'The headphone driver (برنامج تعريف)', 'l6sys'],
        ['🧹', 'أداة تنظيف القرص', 'The disk clean-up tool', 'l6sys'],
        ['🌐', 'متصفح Chrome', 'The Chrome browser', 'l6app'],
        ['📝', 'برنامج Word', 'Word', 'l6app'],
        ['💬', 'واتساب', 'WhatsApp', 'l6app'],
        ['⚽', 'لعبة كرة قدم', 'A football game', 'l6app'],
        ['▶️', 'يوتيوب', 'YouTube', 'l6app'],
        ['📸', 'سناب شات', 'Snapchat', 'l6app'],
      ],
      yes: it => (it[3] === 'l6sys' ? L('صحيح! برمجيات النظام (system software).', 'Correct! System software.') : L('صحيح! برمجيات تطبيقية (application software).', 'Correct! Application software.')),
      hint: it => (it[3] === 'l6sys' ? L('هذا لا تكتب به ولا تلعب به. هو يخدم الجهاز نفسه: يشغّله أو يعتني به.', 'You do not write or play with this one. It serves the machine itself: it runs it or looks after it.') : L('هذا برنامج تستخدمه لعملك أنت: تكتب، تتصفّح، تراسل أو تلعب.', 'This is a program you use for your own work: writing, browsing, chatting or playing.')),
      end: (card, msg) => {
        say(msg, L('برمجيات النظام ثلاثة أنواع: نظام التشغيل (operating system)، برامج التعريف (drivers)، وأدوات صغيرة تعتني بالجهاز. وكل ما تستخدمه لعملك أنت: برمجيات تطبيقية.', 'System software comes in three kinds: the operating system, drivers, and small utilities that look after the machine. Everything you use for your own work is application software.'), 'gold');
        ctx.done(card);
      },
    });
  } });

/* ===== 4 · the driver: the new printer the system cannot talk to ===== */
SCENES.push({ id: 'driver', star: true, name: ['برنامج التعريف', 'The driver'], mins: 5,
  notes: [
    ['قبل أن يضغط «اطبع» اسأله: الطابعة جديدة وموصولة، فهل ستطبع برأيك؟', 'Before he taps Print, ask: the printer is new and plugged in, so will it print, do you think?'],
    ['التشبيه: برنامج التعريف مترجم بين نظام التشغيل والقطعة. بلا مترجم لا يفهم أحدهما الآخر.', 'The picture: a driver is an interpreter between the operating system and the part. Without it, neither understands the other.'],
    ['ذكّره بكلمة العتاد (hardware) من الدرس الثاني: كل ما تلمسه بيدك.', 'Remind him of the word hardware from lesson two: everything you can touch.'],
  ],
  render(root, ctx) {
    head(root, this, L('الطابعة الجديدة لا تفهم', 'The new printer does not understand'),
      [L('برنامج التعريف ', 'A driver '), h('b', { class: 'ltr gold' }, L('Driver', 'برنامج التعريف')), L(': برنامج صغير من برمجيات النظام. اشتريت طابعة جديدة ووصّلتها بالحاسوب. جرّب أن تطبع.', ' is a small piece of system software. You bought a new printer and plugged it into the computer. Try to print.')]);
    let installed = false, busy = false, asked = false;
    const pr = h('div', { class: 'l6-dev' }, '🖨️'), paper = h('span', { class: 'l6-paper', hidden: true }, '📄');
    const link = h('div', { class: 'l6-link' }, h('div', { class: 'l6-dev' }, '💻'), h('i', { class: 'l6-wire' }), h('div', { class: 'l6-prbox' }, pr, paper));
    const bubble = h('div', { class: 'bubble l6-talk' }, L('💻 الطابعة موصولة بالكابل. اضغط «اطبع».', '💻 The printer is plugged in. Tap Print.'));
    const bar = h('i'), track = h('div', { class: 'rtrack l6-track', hidden: true }, bar), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    bar.style.cssText = 'width:0;background:var(--teal)';
    const inst = h('button', { class: 'btn l6-inst', type: 'button', hidden: true, onclick: () => {
      if (busy || installed) return;
      busy = true; inst.disabled = true; track.hidden = false; Snd.play('pick');
      bubble.textContent = L('💻 أثبّت برنامج التعريف…', '💻 Installing the driver…');
      l6Later(ctx, () => { bar.style.width = '100%'; }, 60);
      l6Later(ctx, () => {
        busy = false; installed = true; inst.hidden = true; track.hidden = true; link.classList.add('on'); Snd.play('good');
        bubble.textContent = L('💻 تمّ التثبيت. الآن أعرف كيف أكلّم الطابعة!', '💻 Installed. Now I know how to talk to the printer!');
        say(msg, L('اضغط «اطبع» مرة أخرى.', 'Tap Print again.'), 'ok');
      }, REDUCE ? 200 : 1300);
    } }, L('⬇️ ثبّت برنامج التعريف (install the driver)', '⬇️ Install the driver (ثبّت برنامج التعريف)'));
    const print = h('button', { class: 'btn l6-print', type: 'button', onclick: () => {
      if (busy) return;
      if (!installed) {
        replay(pr, 'shake'); Snd.play('bad'); inst.hidden = false;
        bubble.textContent = L('💻 وصلتني قطعة جديدة، لكني لا أعرف كيف أكلّمها!', '💻 A new part is connected, but I do not know how to talk to it!');
        say(msg, L('الطابعة سليمة والكابل موصول. ينقص شيء واحد: برنامج التعريف (driver).', 'The printer is fine and the cable is in. One thing is missing: the driver.'), 'no');
        return;
      }
      paper.hidden = false; replay(paper, 'flip'); Snd.play('good'); FX.burst(...center(pr), 14);
      bubble.textContent = L('🖨️ طُبعت الصفحة!', '🖨️ The page is printed!');
      if (asked) return;
      asked = true; msg.textContent = ''; fin.hidden = false;
      fin.replaceChildren(h('p', { class: 'q-text' }, L('ما وظيفة برنامج التعريف (driver)؟', 'What is a driver’s job?')),
        options(shuffle([[L('يجعل النظام يفهم قطعة عتاد', 'It makes the system understand a piece of hardware'), true], [L('يحذف البرامج القديمة', 'It deletes old programs'), false], [L('يزيد سرعة الإنترنت', 'It makes the internet faster'), false]]), (ok, el) => {
          if (!ok) { say(msg, L('ليس هذا. تذكّر: قبله لم يعرف الحاسوب كيف يكلّم الطابعة، وبعده عرف.', 'Not that. Remember: before it, the computer could not talk to the printer; after it, it could.'), 'no'); return; }
          say(msg, L('نعم: برنامج التعريف (driver) يجعل النظام يفهم قطعة عتاد (hardware)، مثل الطابعة أو السمّاعة.', 'Yes: a driver makes the system understand a piece of hardware, such as a printer or a speaker.'), 'gold');
          ctx.done(el);
        }));
      l6Show(fin);
    } }, L('🖨️ اطبع', '🖨️ Print'));
    root.append(link, bubble, track, h('div', { class: 'row' }, print, inst), msg, fin);
  } });

/* ===== 5 · install, update, uninstall: the life of an app ===== */
SCENES.push({ id: 'store', star: true, name: ['تثبيت، تحديث، إزالة', 'Install, update, uninstall'], mins: 6,
  notes: [
    ['يقرأ الكلمة الإنجليزية على الزر بصوت مسموع قبل أن يضغطه: install ثم update ثم uninstall.', 'He reads the English word on the button aloud before tapping it: install, then update, then uninstall.'],
    ['اسأله: ماذا يحدّث في جواله هو؟ التحديث نسخة أحدث تصلح الأخطاء.', 'Ask him: what does he update on his own phone? An update is a newer version that fixes errors.'],
    ['السؤال المكتوب في آخر المحطة هو سؤال في الواجب: uninstall. دعه يكتبها حرفاً حرفاً.', 'The typed question at the end of the station is a homework question: uninstall. Let him type it letter by letter.'],
  ],
  render(root, ctx) {
    head(root, this, L('كيف يدخل البرنامج جهازك، وكيف يخرج؟', 'How does a program enter your device, and how does it leave?'), L('ثلاث مهام في المتجر. اقرأ المهمة ثم اضغط الزر الصحيح.', 'Three missions in the store. Read the mission, then tap the right button.'));
    /* [the button it needs, mission ar, en, what happened ar, en] */
    const M = [
      ['install', 'المهمة 1: هذه اللعبة ليست في جوالك. أضفها إليه.', 'Mission 1: this game is not on your phone. Add it.', 'التثبيت (install): أضفت البرنامج إلى جهازك.', 'Install: you added the program to your device.'],
      ['update', 'المهمة 2: وصلت نسخة أحدث من اللعبة تصلح الأخطاء. احصل عليها.', 'Mission 2: a newer version of the game is out and it fixes errors. Get it.', 'التحديث (update): صارت عندك نسخة أحدث تصلح الأخطاء.', 'Update: you now have a newer version that fixes errors.'],
      ['uninstall', 'المهمة 3: لم تعد تلعبها، وتريد مساحة لصورك. احذفها من الجوال.', 'Mission 3: you no longer play it, and you want room for your photos. Remove it from the phone.', 'الإزالة (uninstall): حذفت البرنامج من جهازك، ورجعت المساحة.', 'Uninstall: you removed the program from your device, and the space came back.'],
    ];
    const B = [['install', 'Install', 'تثبيت'], ['update', 'Update', 'تحديث'], ['uninstall', 'Uninstall', 'إزالة']];
    const WRONG = [
      L('اللعبة ليست في جوالك بعد. أولاً أضفها: التثبيت (install).', 'The game is not on your phone yet. First add it: install.'),
      L('اللعبة مثبّتة عندك. المطلوب نسخة أحدث: التحديث (update).', 'The game is already installed. A newer version is wanted: update.'),
      L('المطلوب أن تحذفها من الجوال: الإزالة (uninstall).', 'It has to be removed from the phone: uninstall.'),
    ];
    let k = 0, busy = false;
    const ver = h('small', { class: 'ltr' }), state = h('span', { class: 'chip l6-state' }), used = h('i'), cap = h('small', { class: 'ltr' });
    const app = h('div', { class: 'l6-app' }, h('i', {}, '⚽'), h('div', {}, h('b', {}, L('دوري الحارة', 'Street League')), ver), state);
    const phone = h('div', { class: 'l6-phone' }, h('div', { class: 'l6-phead' }, L('🛍️ المتجر', '🛍️ Store')), app,
      h('div', { class: 'l6-stor' }, h('span', {}, L('التخزين', 'Storage')), h('div', { class: 'rtrack' }, used), cap));
    const mission = h('p', { class: 'mission' }), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    const paint = () => {
      const on = k === 1 || k === 2, gb = on ? 62 : 58;
      ver.textContent = k === 2 ? 'v1.1 · 4 GB' : 'v1.0 · 4 GB';
      state.textContent = k === 0 ? L('غير مثبّتة', 'Not installed') : k === 1 ? L('مثبّتة · تحديث متاح', 'Installed · update available') : k === 2 ? L('مثبّتة · أحدث نسخة', 'Installed · latest version') : L('أُزيلت', 'Removed');
      app.classList.toggle('on', on); app.classList.toggle('gone', k === 3);
      used.style.cssText = `width:${gb / 64 * 100}%;background:${on ? 'var(--rose)' : 'var(--teal)'}`;
      cap.textContent = gb + ' / 64 GB';
      mission.textContent = k < 3 ? L(M[k][1], M[k][2]) : L('أنهيت المهام الثلاث ✓', 'All three missions done ✓');
    };
    const btns = h('div', { class: 'l6-acts' }, B.map(b => h('button', { class: 'l6-act', type: 'button', 'data-act': b[0], onclick: e => {
      if (busy || k > 2) return;
      const el = e.currentTarget;
      if (b[0] !== M[k][0]) { replay(el, 'shake'); Snd.play('bad'); say(msg, WRONG[k], 'no'); return; }
      busy = true; el.classList.add('run'); Snd.play('pick'); say(msg, '⏳ ' + b[1] + '…', '');
      l6Later(ctx, () => {
        busy = false; el.classList.remove('run'); el.classList.add('okd');
        say(msg, L(M[k][3], M[k][4]), 'ok'); Snd.play('good'); FX.burst(...center(app), 12);
        k++; paint(); replay(app, 'flip');
        if (k < 3) return;
        fin.hidden = false; l6Show(fin);
      }, REDUCE ? 150 : 900);
    } }, h('b', { class: 'ltr' }, b[1]), h('small', {}, b[2]))));
    fin.append(h('p', { class: 'q-text' }, [L('عكس ', 'The opposite of '), h('b', { class: 'ltr gold' }, 'install'), L(' (تثبيت) هو «إزالة». اكتب الكلمة الإنجليزية التي معناها «إزالة».', ' (تثبيت) is “remove” (إزالة). Type the English word that means “remove”.')]),
      l6Type({ max: 12 }, (v, inp) => {
        if (inp.disabled) return;
        if (v !== 'uninstall') { Snd.play('bad'); replay(inp, 'shake'); say(msg, v ? L('ليس تماماً. تبدأ بالحرفين un وبعدهما install. انظر إلى الزر الثالث.', 'Not quite. It starts with the letters un, then install. Look at the third button.') : L('اكتب الكلمة في الخانة.', 'Type the word in the box.'), 'no'); return; }
        inp.disabled = true; inp.value = 'uninstall'; Snd.play('good');
        say(msg, L('نعم: uninstall. الحرفان un في أول الكلمة يعكسان معناها: install تثبيت، و uninstall إزالة.', 'Yes: uninstall. The letters un at the start flip the meaning: install adds, uninstall removes.'), 'gold');
        ctx.done(inp);
      }));
    root.append(phone, mission, btns, msg, fin);
    paint();
  } });
