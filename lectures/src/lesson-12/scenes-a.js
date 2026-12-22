/* ===== lesson 12 helpers: every top-level name starts with l12 or L12, so nothing clashes with the shared files ===== */
/* text with `english` parts: whatever sits between backticks keeps its own direction inside an Arabic sentence */
const l12Mix = s => s.split('`').map((p, i) => (i % 2 ? h('bdi', { class: 'l12-en' }, p) : p));
/* numbers, code and addresses stay left-to-right inside an Arabic sentence (isolate marks), for plain-text places */
const l12M = s => '⁦' + s + '⁩';
/* the same for Arabic inside an English sentence (right-to-left isolate) */
const l12R = s => '⁧' + s + '⁩';
/* a term with its twin beside it: «شبكة محلية (LAN)» in Arabic, «LAN (شبكة محلية)» in English; mid = the term is not at the start of the sentence */
const l12Term = (ar, en, mid) => h('span', {}, L(ar, mid ? en : en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l12-en' }, '(' + L(en, ar) + ')'));
function l12Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, REDUCE ? Math.min(ms, 80) : ms); ctx.off.push(() => clearTimeout(t)); }
const l12Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
/* an exam question: the English line first (always left-to-right), the Arabic under it */
const l12Q = (en, ar) => h('div', { class: 'l12-q' }, h('p', { class: 'l12-qen', dir: 'ltr' }, en), h('p', { class: 'l12-qar', dir: 'rtl' }, ar));
/* an answer label: the English on top, its Arabic under it */
const l12Opt = (en, ar, k) => h('span', { class: 'l12-o', 'data-k': k || null }, h('b', { dir: 'ltr' }, en), ar ? h('small', { dir: 'rtl' }, ar) : null);
const l12Clock = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
/* a sentence cut into word chips, always left-to-right. w = [[text, kind], ...]; tap(i, button) runs on a tap */
function l12Words(w, tap, end) {
  return h('div', { class: 'l12-words', dir: 'ltr' }, w.map((x, i) => h('button', { class: 'l12-w', type: 'button', onclick: e => tap(i, e.currentTarget) }, x[0])), end ? h('span', { class: 'l12-end' }, end) : null);
}

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['كل شيء هنا يعمل باللمس على الجوال. لا حاجة إلى كمبيوتر.', 'Everything here works by tapping on a phone. No computer is needed.'],
    ['الجوال بيد مازن طوال الدرس. أنت تقرأ هذه الملاحظات من زر الورقة في الأعلى.', 'The phone stays in Mazen’s hands all lesson. You read these notes from the sheet button at the top.'],
    ['هذا درس «الزعيم»: في المحطة 12 يجلس وحده لورقة من 30 سؤالاً، 30 دقيقة، وأنت صامت. النجمة إذا أجاب 24 صحيحاً أو أكثر.', 'This is a boss lesson: at station 12 he sits a 30-question paper alone, 30 minutes, while you stay silent. The star comes with 24 correct or more.'],
    ['قل له من البداية: الامتحان التجريبي تدريب. كل خطأ اليوم درجة يربحها يوم الامتحان الحقيقي.', 'Tell him from the start: a mock exam is a rehearsal. Every mistake today is a mark he wins on the real day.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('الامتحان', 'The exam'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الثانية عشرة · دبلوم برمجة الويب', 'Lecture twelve · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً من جديد يا مازن. اليوم تتدرّب على', 'Welcome back, Mazen. Today you rehearse')),
      slot,
      h('p', { class: 'w-line' }, L('امتحان تجريبي في أساسيات التقنية. كل ما فيه درسته من قبل، واليوم تتعلّم كيف تجيب.', 'A mock exam on IT Fundamentals. You have studied all of it before; today you learn how to answer.')),
      h('div', { class: 'w-promise' }, [L('اقرأ السؤال كالمحترفين', 'Read questions like a pro'), L('سباق الاختصارات', 'The abbreviation race'), L('🚩 ورقة من 30 سؤالاً', '🚩 A 30-question paper')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ابدأ الاستعداد ✦', 'Start getting ready ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 11 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الدرس الماضي: البحث الثنائي، الترتيب بالفقاعات، وعدّ النظرات. دعه يجيب وحده.', 'Three questions from last lesson: binary search, bubble sort, and counting the looks. Let him answer alone.'],
    ['إن أخطأ فلا تشرح الدرس من جديد. التفكير الحسابي له امتحانه التجريبي في الدرس القادم.', 'If he slips, do not re-teach. Computational thinking has its own mock exam next lesson.'],
    ['بعد المحطة قل له: اليوم لا جديد تقريباً. نتعلّم كيف نجيب، لا ماذا نحفظ.', 'After the station, tell him: almost nothing new today. We learn how to answer, not what to memorise.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الامتحان: ماذا بقي من المحقّق؟', 'Before the exam: what stayed from the detective?'), L('ثلاثة أسئلة سريعة من الدرس الماضي.', 'Three quick questions from last lesson.'));
    const QS = [
      { q: l12Mix(L('البحث الثنائي `(binary search)` يعمل فقط على قائمة…', 'Binary search only works on a list that is…')),
        opts: [[l12Term('مرتّبة', 'sorted'), true], [L('طويلة', 'Long'), false], [L('فيها أرقام زوجية فقط', 'Full of even numbers only'), false]],
        ok: L('صحيح. في القائمة المرتّبة نرمي نصفها ونحن مطمئنون.', 'Correct. In a sorted list we can throw half away safely.'),
        no: L('تذكّر البطاقات: متى استطعنا أن نفتح الوسط ونرمي النصف؟', 'Remember the cards: when could we open the middle and throw half away?') },
      { q: l12Mix(L('في الترتيب بالفقاعات `(bubble sort)`، متى نتوقف؟', 'In bubble sort, when do we stop?')),
        opts: [[L('حين تمرّ جولة كاملة بلا أي تبديل', 'When a whole pass makes no swap'), true], [L('بعد أول تبديل', 'After the first swap'), false], [L('بعد جولة واحدة دائماً', 'Always after one pass'), false]],
        ok: L('نعم: جولة (pass) بلا تبديل (swap) معناها أن القائمة مرتّبة.', 'Yes: a pass with no swap means the list is sorted.'),
        no: L('كيف نعرف أن القائمة صارت مرتّبة؟ حين لا نجد جارين نبدّلهما.', 'How do we know the list is sorted? When we find no neighbours to swap.') },
      { q: L('قائمة مرتّبة فيها 1000 عنصر. كم نظرة يحتاج البحث الثنائي في أسوأ حالة؟', 'A sorted list of 1000 items. How many looks does binary search need in the worst case?'),
        opts: [['10', true], ['500', false], ['1000', false]],
        ok: L('صحيح: 10 نظرات فقط، لأن كل نظرة ترمي نصف الباقي.', 'Correct: only 10 looks, because every look throws away half of what is left.'),
        no: L('كل نظرة ترمي النصف: 1000 ثم 500 ثم 250… عُدّ النظرات.', 'Every look throws half away: 1000, then 500, then 250… count the looks.') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. اليوم لا درس جديد تقريباً: نتدرّب على الامتحان نفسه.', 'Your memory works. Today there is almost no new lesson: we train for the exam itself.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: one fact asked four ways ===== */
SCENES.push({ id: 'four', star: true, name: ['معلومة بأربع طرق', 'One fact, four ways'], mins: 7,
  notes: [
    ['اقرأ كل سؤال بالإنجليزية بصوتك، ثم يقرؤه هو. لا تترجم قبل أن يحاول.', 'Read each question in English aloud, then he reads it. Do not translate before he tries.'],
    ['الأجوبة الأربعة كلها صحيحة كمعلومات. الخطأ الوحيد الممكن هنا: جواب صحيح عن سؤال آخر.', 'All four answers are true facts. The only mistake possible here: a true answer to a different question.'],
    ['الجملة التي تبقى: الدرجات تضيع على كلمة السؤال أكثر مما تضيع على المعلومة.', 'The sentence that must stay: more marks are lost on the question word than on the subject.'],
  ],
  render(root, ctx) {
    head(root, this, L('المعلومة نفسها… وأربعة أسئلة مختلفة', 'The same fact… four different questions'),
      L('الدرجات تضيع على كلمة السؤال أكثر مما تضيع على المعلومة. لكل سؤال جواب واحد يناسبه: اختره.', 'More marks are lost on the question word than on the subject. Each question has one answer that fits it: choose it.'));
    /* the four answers: every one is a true fact about RAM, each in the shape of a different question */
    const A = {
      def: ['RAM is a memory that is emptied when the power goes off.', 'الرام ذاكرة تُفرَّغ عند انقطاع الكهرباء.'],
      cmp: ['RAM is emptied when the power goes off, but storage keeps your files.', 'الرام تُفرَّغ عند انقطاع الكهرباء، لكن التخزين يحفظ ملفاتك.'],
      ex: ['A printer.', 'الطابعة.'],
      tf: ['False.', 'خطأ.'],
    };
    const KIND = { def: ['تعريف (define)', 'a definition (define)'], cmp: ['مقارنة (compare)', 'a comparison (compare)'], ex: ['مثال (give an example)', 'an example (give an example)'], tf: ['جواب «صح أو خطأ» (true or false)', 'a true-or-false answer'] };
    const QS = [
      { k: 'def', w: 'Define', en: 'Define RAM.', ar: 'عرِّف الرام (RAM).', shape: ['تعريف: جملة تقول ما هو الشيء.', 'A definition: a sentence that says what the thing is.'] },
      { k: 'cmp', w: 'Compare', en: 'Compare RAM and storage.', ar: 'قارن بين الرام (RAM) والتخزين (storage).', shape: ['مقارنة: الاثنان معاً والفرق بينهما، بكلمة but (لكن).', 'A comparison: both things and the difference, with the word but.'] },
      { k: 'ex', w: 'Give an example', en: 'Give an example of an output device.', ar: 'اذكر مثالًا على جهاز إخراج (output device).', shape: ['مثال: اسم واحد يكفي.', 'An example: one name is enough.'] },
      { k: 'tf', w: 'True or false', en: 'True or false: RAM keeps data when the power is off.', ar: 'صح أو خطأ: الرام تحفظ البيانات عند انقطاع الكهرباء.', shape: ['صح أو خطأ: كلمة واحدة.', 'True or false: one word.'] },
    ];
    const order = shuffle(Object.keys(A));
    const card = h('div', { class: 'panel q-card' }), msg = h('p', { class: 'say' }), kinds = h('div', { class: 'l12-kinds' }), fin = h('div', { class: 'film-quiz', hidden: true });
    card.style.alignSelf = 'center';
    let k = 0;
    const show = () => {
      if (!ctx.alive) return;
      if (k === QS.length) { card.hidden = true; ending(); return; }
      const q = QS[k];
      card.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + QS.length), l12Q(q.en, q.ar),
        h('p', { class: 'hint' }, L('أيّ جواب يناسب هذا السؤال؟', 'Which answer fits this question?')),
        options(order.map(id => [l12Opt(A[id][0], A[id][1], id), id === q.k]), (ok, b) => {
          if (!ok) {
            const got = b.querySelector('[data-k]').dataset.k;
            say(msg, L(`هذا الجواب صحيح، لكنه ${KIND[got][0]}. اقرأ أول كلمة في السؤال: ماذا تطلب؟`, `That answer is true, but it is ${KIND[got][1]}. Read the first word of the question: what does it ask for?`), 'no');
            return;
          }
          say(msg, L(...q.shape), 'ok');
          kinds.append(h('div', { class: 'l12-kind' }, h('b', { dir: 'ltr' }, q.w), h('span', {}, L(...q.shape))));
          k++; l12Later(ctx, show, 1500);
        }));
      replay(card, 'flip');
    };
    const ending = () => {
      fin.hidden = false;
      fin.replaceChildren(h('p', { class: 'q-text' }, L('المعلومة واحدة في الأسئلة الأربعة. فما الذي غيّر شكل الجواب؟', 'The fact was the same in all four questions. So what changed the shape of the answer?')),
        options(shuffle([
          [L('كلمة الأمر في السؤال: define أو compare…', 'The command word in the question: define, compare…'), true],
          [L('طول السؤال', 'How long the question is'), false],
          [L('المعلومة نفسها', 'The fact itself'), false],
        ]), (ok, el) => {
          if (!ok) { say(msg, L('المعلومة لم تتغيّر، وطول السؤال لا يهم. انظر إلى الكلمة الأولى في كل سؤال.', 'The fact never changed, and the length does not matter. Look at the first word of each question.'), 'no'); return; }
          say(msg, L('بالضبط. كلمة الأمر (command word) تقرّر شكل جوابك. هذه أول مهارة امتحان اليوم.', 'Exactly. The command word decides the shape of your answer. That is today’s first exam skill.'), 'gold');
          ctx.done(el);
        }));
      l12Show(fin);
    };
    root.append(card, msg, kinds, fin);
    show();
  } });

/* ===== 3 · read the question: the command word and the topic word ===== */
SCENES.push({ id: 'read', star: true, name: ['اقرأ السؤال', 'Read the question'], mins: 6,
  notes: [
    ['على الورق في الامتحان: يضع خطّاً تحت كلمة الأمر وخطّاً تحت الموضوع قبل أن يكتب أيّ شيء.', 'On paper in the exam: he underlines the command word and the topic before he writes anything.'],
    ['كلمة الأمر تقول «ماذا أفعل»، وتأتي غالباً أول السؤال. الموضوع يقول «عن ماذا».', 'The command word says “what do I do”, and it usually comes first. The topic says “about what”.'],
    ['السؤال الثاني له موضوعان: RAM و storage. في المقارنة يكون الموضوع شيئين دائماً.', 'The second question has two topics: RAM and storage. A comparison always has two things.'],
  ],
  render(root, ctx) {
    head(root, this, L('خطّان تحت كلمتين', 'Underline two words'),
      L('في كل سؤال: اضغط أولاً كلمة الأمر (ماذا أفعل؟)، ثم كلمة الموضوع (عن ماذا؟). ثم اختر معنى كلمة الأمر.', 'In every question: tap the command word first (what do I do?), then the topic word (about what?). Then choose what the command word means.'));
    const MEAN = ['عرِّف', 'قارن', 'اشرح', 'اذكر مثالًا'];
    const RQ = [
      { w: [['Define', 'c'], ['the word'], ['malware', 't']], ar: 'عرِّف كلمة malware (البرمجيات الخبيثة).', m: 0 },
      { w: [['Compare', 'c'], ['RAM', 't'], ['and'], ['storage', 't']], ar: 'قارن بين الرام (RAM) والتخزين (storage).', m: 1 },
      { w: [['Explain', 'c'], ['what'], ['DNS', 't'], ['does']], ar: 'اشرح ماذا يفعل دليل الأسماء (DNS).', m: 2 },
      { w: [['Give an example', 'c'], ['of an'], ['input device', 't']], ar: 'اذكر مثالًا على جهاز إدخال (input device).', m: 3 },
    ];
    const box = h('div', { class: 'panel q-card' }), msg = h('p', { class: 'say' });
    box.style.alignSelf = 'center';
    let k = 0;
    const show = () => {
      if (!ctx.alive) return;
      const q = RQ[k], need = q.w.filter(x => x[1] === 't').length;
      let phase = 'c', found = 0;
      const step = h('p', { class: 'l12-step' }), after = h('div', { class: 'film-quiz' });
      const paintStep = () => { step.textContent = phase === 'c' ? L('1) اضغط كلمة الأمر: ماذا يطلب منك السؤال؟', '1) Tap the command word: what does the question ask you to do?') : L(`2) اضغط كلمة الموضوع: عن ماذا يسأل؟ (${found} / ${need})`, `2) Tap the topic word: what is it about? (${found} / ${need})`); };
      const words = l12Words(q.w, (i, b) => {
        const kind = q.w[i][1];
        if (phase === 'c') {
          if (kind !== 'c') { replay(b, 'shake'); Snd.play('bad'); say(msg, L('ليست هذه. كلمة الأمر تقول لك ماذا تفعل، وتأتي غالباً أول السؤال.', 'Not that one. The command word tells you what to do, and it usually comes first.'), 'no'); return; }
          b.classList.add('l12-cmd'); Snd.play('good'); phase = 't'; paintStep();
          say(msg, L('كلمة الأمر! الآن عرفت ماذا تفعل.', 'The command word! Now you know what to do.'), 'ok');
          return;
        }
        if (phase !== 't' || b.classList.contains('l12-cmd') || b.classList.contains('l12-top')) return;
        if (kind !== 't') { replay(b, 'shake'); Snd.play('bad'); say(msg, L('هذه كلمة صغيرة تربط الجملة. الموضوع هو الشيء الذي يسأل عنه السؤال.', 'That is a small linking word. The topic is the thing the question asks about.'), 'no'); return; }
        b.classList.add('l12-top'); found++; Snd.play('good'); paintStep();
        if (found < need) { say(msg, L('موضوع! وفي هذا السؤال موضوع آخر.', 'A topic! This question has one more.'), 'ok'); return; }
        phase = 'm'; step.textContent = L('3) ماذا تطلب كلمة الأمر؟', '3) What does the command word ask for?');
        say(msg, L('خطّان تحت كلمتين. الآن تعرف ماذا تفعل، وعن ماذا.', 'Two words underlined. Now you know what to do, and about what.'), 'ok');
        after.replaceChildren(h('p', { class: 'l12-qar' }, q.ar), h('p', { class: 'q-text' }, [L('ما معنى ', 'What does '), h('bdi', { class: 'l12-en gold' }, q.w[0][0]), L(' بالعربية؟', ' mean in Arabic?')]),
          options(shuffle(MEAN.map((m, j) => [m, j === q.m])), ok => {
            if (!ok) { say(msg, L('اقرأ السؤال المترجم فوق الخيارات: كلمته الأولى هي الجواب.', 'Read the Arabic question above the choices: its first word is the answer.'), 'no'); return; }
            say(msg, L(`صحيح: ${q.w[0][0]} = ${MEAN[q.m]}.`, `Correct: ${q.w[0][0]} = ${MEAN[q.m]}.`), 'ok');
            if (k < RQ.length - 1) { k++; l12Later(ctx, show, 1400); return; }
            say(msg, L('كلمة الأمر تقول: ماذا أفعل. والموضوع يقول: عن ماذا. وما سواهما لا تجب عنه.', 'The command word says what to do. The topic says about what. Anything else, you do not answer.'), 'gold');
            ctx.done(words);
          }));
        l12Show(after);
      }, '.');
      box.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + RQ.length), step, words, after);
      paintStep(); replay(box, 'flip');
    };
    root.append(box, msg);
    show();
  } });

/* ===== 4 · answer only what was asked: five short questions ===== */
SCENES.push({ id: 'answer', star: true, name: ['أجب عن المطلوب', 'Answer only what was asked'], mins: 6,
  notes: [
    ['في كل سؤال جواب واحد فقط يجيب عن كلمة الأمر وعن الموضوع معاً. الباقي يجيب عن سؤال آخر، أو ليس جواباً أصلاً.', 'In each question only one answer fits both the command word and the topic. The others answer a different question, or are not an answer at all.'],
    ['بعد كل سؤال يقرأ الجواب الإنجليزي بصوت مسموع. هذه هي «الأسئلة القصيرة بجمل إنجليزية بسيطة».', 'After each question he reads the English answer aloud. These are the “short questions answered in simple English sentences”.'],
    ['ثلاث علامات تسهّل الأمر: compare تحتاج but، و explain تحتاج because، و define تحتاج is a… that…', 'Three signs make it easy: compare needs but, explain needs because, define needs is a… that…'],
  ],
  render(root, ctx) {
    head(root, this, L('خمسة أسئلة قصيرة', 'Five short questions'),
      L('جواب واحد فقط يجيب عن كلمة الأمر وعن الموضوع معاً. ضع عينك عليهما.', 'Only one answer fits both the command word and the topic. Keep your eye on both.'));
    const Q5 = [
      { q: ['Give an example of malware.', 'اذكر مثالًا على البرمجيات الخبيثة (malware).'], o: [['A virus.', 'الفيروس.', 1], ['Malware is a program that is made to harm.', 'البرمجيات الخبيثة برنامج صُنع ليؤذي.'], ['A firewall.', 'جدار الحماية.']],
        ok: ['صحيح: المثال اسم واحد. والفيروس (virus) نوع من البرمجيات الخبيثة.', 'Correct: an example is one name. A virus is a kind of malware.'],
        no: ['المطلوب مثال: اسم واحد، والموضوع برنامج خبيث. الجملة الطويلة تعريف، وجدار الحماية حارس لا برنامج خبيث.', 'An example is wanted: one name, and the topic is malware. The long sentence is a definition, and a firewall is a guard, not malware.'] },
      { q: ['Define a server.', 'عرِّف الخادم (server).'], o: [['A server is a computer that answers requests.', 'الخادم حاسوب يردّ على الطلبات.', 1], ['A client asks, but a server answers.', 'العميل يطلب، لكن الخادم يردّ.'], ['Google has many servers.', 'عند Google خوادم كثيرة.']],
        ok: ['صحيح: التعريف يقول ما هو الشيء وماذا يفعل.', 'Correct: a definition says what the thing is and what it does.'],
        no: ['Define تطلب جملة تقول ما هو الخادم: X is a ___ that ___.', 'Define wants a sentence that says what a server is: X is a ___ that ___.'] },
      { q: ['Compare HTTP and HTTPS.', 'قارن بين HTTP و HTTPS.'], o: [['HTTP is not encrypted, but HTTPS is encrypted.', 'HTTP غير مشفّر، لكن HTTPS مشفّر.', 1], ['HTTPS has the lock icon.', 'على HTTPS علامة القفل.'], ['https://example.com', 'عنوان موقع يبدأ بـ https']],
        ok: ['صحيح: المقارنة تذكر الاثنين، والفرق بينهما بكلمة but.', 'Correct: a comparison names both, and the difference with but.'],
        no: ['Compare تطلب الاثنين معاً والفرق بينهما، بكلمة but (لكن).', 'Compare wants both things together and the difference, with but.'] },
      { q: ['Explain why we press Ctrl + S.', 'اشرح لماذا نضغط Ctrl + S.'], o: [['Because saving moves our work from RAM to storage, so it stays when the power goes off.', 'لأن الحفظ ينقل عملنا من الرام إلى التخزين، فيبقى إذا انقطعت الكهرباء.', 1], ['Ctrl + S is a shortcut.', 'Ctrl + S اختصار.'], ['Ctrl + Z.', 'اختصار آخر: التراجع.']],
        ok: ['صحيح: الشرح يعطي السبب، والسبب يبدأ بـ Because (لأن).', 'Correct: an explanation gives the reason, and a reason starts with Because.'],
        no: ['Explain why تطلب السبب، والسبب يبدأ بكلمة Because (لأن).', 'Explain why wants the reason, and a reason starts with Because.'] },
      { q: ['True or false: HTTPS has the lock icon.', 'صح أو خطأ: على HTTPS علامة القفل.'], o: [['True.', 'صح.', 1], ['HTTPS is encrypted, but HTTP is not.', 'HTTPS مشفّر، لكن HTTP غير مشفّر.'], ['False.', 'خطأ.']],
        ok: ['صحيح: كلمة واحدة تكفي. والقفل 🔒 معناه HTTPS.', 'Correct: one word is enough. The lock 🔒 means HTTPS.'],
        no: ['True or false تطلب كلمة واحدة: True أو False. والقفل 🔒 معناه HTTPS.', 'True or false wants one word: True or False. And the lock 🔒 means HTTPS.'] },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    const QS = Q5.map(x => ({ q: l12Q(...x.q), opts: x.o.map(o => [l12Opt(o[0], o[1]), !!o[2]]), ok: L(...x.ok), no: L(...x.no) }));
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('خمسة أجوبة قصيرة بإنجليزية بسيطة. الجواب الطويل لا ينفع إن كان يجيب عن سؤال آخر.', 'Five short answers in simple English. A long answer is no use if it answers a different question.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 5 · multiple choice: cross out two, then choose ===== */
SCENES.push({ id: 'cross', star: true, name: ['اختيار من متعدد', 'Multiple choice'], mins: 6,
  notes: [
    ['على الورق: يضع خطّاً على الجوابين الخاطئين بوضوح قبل أن يختار. هنا يضغطهما.', 'On paper: he strikes through the two clearly wrong answers before he chooses. Here he taps them.'],
    ['إن ضغط الجواب الصحيح في مرحلة الشطب فلا تقل له إنه صحيح: قل فقط «لست متأكداً أنه خطأ، فلا تشطبه».', 'If he taps the right answer while crossing out, do not say it is right: just say “you are not sure it is wrong, so do not strike it”.'],
    ['الفكرة: بعد الشطب يصير الاختيار بين اثنين فقط، وفرصته أكبر حتى لو خمّن.', 'The idea: after crossing out, it is a choice between two, and his chance is better even if he guesses.'],
  ],
  render(root, ctx) {
    head(root, this, L('اشطب اثنين، ثم اختر', 'Cross out two, then choose'),
      [L('في سؤال ', 'In a '), l12Term('الاختيار من متعدد', 'multiple choice', true), L(': اشطب أولاً جوابين خاطئين بوضوح، فيبقى أمامك اثنان فقط.', ' question: first cross out two clearly wrong answers, so only two are left.')]);
    const CQ = [
      { en: 'Which one is an output device?', ar: 'أيّ واحد من هذه جهاز إخراج؟', o: [['Keyboard', 'لوحة المفاتيح'], ['Microphone', 'الميكروفون'], ['Mouse', 'الفأرة'], ['Printer', 'الطابعة']], a: 3,
        no: ['جهاز الإخراج يعطيك به الحاسوب النتيجة. أيّهما يخرج منه شيء إليك؟', 'An output device gives you the result. Which of the two brings something out to you?'], ok: ['صحيح: الطابعة جهاز إخراج (output device).', 'Correct: a printer is an output device.'] },
      { en: 'Which one turns a domain name into an IP address?', ar: 'ما الذي يحوّل اسم النطاق إلى عنوان IP؟', o: [['HTTPS', 'البروتوكول المشفّر'], ['Router', 'الراوتر'], ['DNS', 'دليل الأسماء'], ['Browser', 'المتصفح']], a: 2,
        no: ['تذكّر قائمة جهات الاتصال في جوالك: من يحوّل الاسم إلى رقم؟', 'Remember the contacts list on your phone: what turns a name into a number?'], ok: ['صحيح: DNS هو دليل الأسماء للإنترنت كله.', 'Correct: DNS is the name directory of the whole internet.'] },
      { en: 'Which one is system software?', ar: 'أيّ واحد من هذه برمجيات نظام؟', o: [['A game', 'لعبة'], ['A driver', 'برنامج تعريف'], ['Word', 'برنامج Word'], ['A browser', 'متصفح']], a: 1,
        no: ['برمجيات النظام تخدم الجهاز نفسه. أيّهما يجعل النظام يفهم الطابعة؟', 'System software serves the machine itself. Which one makes the system understand a printer?'], ok: ['صحيح: برنامج التعريف (driver) من برمجيات النظام (system software).', 'Correct: a driver is system software.'] },
    ];
    const card = h('div', { class: 'panel q-card' }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    let k = 0;
    const show = () => {
      if (!ctx.alive) return;
      const q = CQ[k];
      let struck = 0, done = false;
      const step = h('p', { class: 'l12-step' });
      const paint = () => { step.textContent = struck < 2 ? L(`1) اشطب جوابين خاطئين بوضوح (${struck} / 2)`, `1) Cross out two clearly wrong answers (${struck} / 2)`) : L('2) بقي اثنان. اختر الصحيح.', '2) Two are left. Choose the right one.'); };
      const list = h('div', { class: 'l12-mc' }, q.o.map((o, i) => h('button', { class: 'l12-c', type: 'button', onclick: e => {
        const b = e.currentTarget;
        if (done || b.classList.contains('l12-x')) return;
        if (struck < 2) {
          if (i === q.a) { replay(b, 'shake'); Snd.play('bad'); say(msg, L('انتبه! لست متأكداً أن هذا خطأ، فلا تشطبه. اشطب فقط ما تعرف أنه خطأ.', 'Careful! You are not sure this one is wrong, so do not strike it. Strike only what you know is wrong.'), 'no'); return; }
          b.classList.add('l12-x'); struck++; Snd.play('click'); paint();
          say(msg, struck < 2 ? L('شطبت واحداً. اشطب واحداً آخر.', 'One struck out. Strike one more.') : L('رائع: صار الاختيار بين اثنين فقط.', 'Great: now it is a choice between two.'), 'ok');
          return;
        }
        if (i !== q.a) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(...q.no), 'no'); return; }
        done = true; b.classList.add('right'); Snd.play('good'); say(msg, L(...q.ok), 'ok');
        if (k < CQ.length - 1) { k++; l12Later(ctx, show, 1600); return; }
        l12Later(ctx, () => { say(msg, L('اشطب اثنين، فيصير السؤال اختياراً بين اثنين. حتى لو خمّنت، صارت فرصتك أكبر.', 'Cross out two, and the question becomes a choice between two. Even if you guess, your chance is better.'), 'gold'); ctx.done(list); }, 900);
      } }, l12Opt(o[0], o[1]))));
      card.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + CQ.length), l12Q(q.en, q.ar), step, list);
      paint(); replay(card, 'flip');
    };
    root.append(card, msg);
    show();
  } });
