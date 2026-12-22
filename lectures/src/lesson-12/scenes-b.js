/* ===== 6 · true or false: one wrong word is enough ===== */
SCENES.push({ id: 'tf', star: true, name: ['صح أو خطأ', 'True or false'], mins: 6,
  notes: [
    ['القاعدة: جملة «صح أو خطأ» تكون صحيحة فقط إذا كانت كل كلماتها صحيحة.', 'The rule: a true-or-false sentence is true only if every word in it is true.'],
    ['حين يختار «خطأ» يضغط الكلمة الخاطئة. كل كلمة يصحّ بتغييرها المعنى مقبولة (مثل RAM → ROM أو keeps → loses). في الامتحان الورقي يكتب فوقها الكلمة الصحيحة: هذا يثبّت الحقيقة.', 'When he picks “false” he taps the wrong word. Any word whose change makes the sentence true is accepted (RAM → ROM, or keeps → loses). On a paper exam he writes the right word above it: that fixes the fact in his head.'],
    ['انتبه معه للكلمات الصغيرة: input و output، و HTTP و HTTPS. حرف واحد يقلب المعنى.', 'Watch the small words with him: input and output, HTTP and HTTPS. One letter flips the meaning.'],
  ],
  render(root, ctx) {
    head(root, this, L('كلمة واحدة خاطئة تكفي', 'One wrong word is enough'),
      [L('في سؤال ', 'In a '), l12Term('صح أو خطأ', 'true or false', true), L(' اقرأ الجملة كلها: كلمة واحدة خاطئة تجعلها كلها خطأ. وإن كانت خطأ فاضغط الكلمة الخاطئة.', ' question, read the whole sentence: one wrong word makes all of it false. If it is false, tap the wrong word.')]);
    /* fix = { index of a word: [the word that makes the sentence true, the corrected sentence ar, en] }. Every word whose change makes the sentence true is accepted. No fix = the sentence is true */
    const TF = [
      { w: ['RAM', 'keeps', 'its data', 'when the power', 'goes off'], ar: 'الرام تحفظ بياناتها عند انقطاع الكهرباء.', fix: {
        1: ['loses', 'الصحيح: الرام تفقد بياناتها عند انقطاع الكهرباء.', 'Right: RAM loses its data when the power goes off.'],
        0: ['ROM', 'وهذا صحيح أيضاً: ROM تحفظ بياناتها عند انقطاع الكهرباء. أمّا الرام فتفقدها.', 'That is true too: ROM keeps its data when the power goes off. RAM loses it.'],
        4: ['is on', 'وهذا صحيح أيضاً: الرام تحفظ بياناتها ما دامت الكهرباء موصولة. فإذا انقطعت فرغت.', 'That is true too: RAM keeps its data while the power is on. When it goes off, RAM is emptied.'] } },
      { w: ['A byte', 'has', '8', 'bits'], ar: 'البايت فيه 8 بتات.' },
      { w: ['HTTP', 'has', 'the lock icon'], ar: 'على HTTP علامة القفل 🔒.', fix: {
        0: ['HTTPS', 'الصحيح: على HTTPS علامة القفل 🔒.', 'Right: HTTPS has the lock icon 🔒.'],
        1: ['has no', 'وهذا صحيح أيضاً: ليس على HTTP علامة القفل، لأنه غير مشفّر. القفل 🔒 لـ HTTPS.', 'That is true too: HTTP has no lock icon, because it is not encrypted. The lock 🔒 is for HTTPS.'] } },
      { w: ['A printer', 'is an', 'input', 'device'], ar: 'الطابعة جهاز إدخال.', fix: {
        2: ['output', 'الصحيح: الطابعة جهاز إخراج (output device).', 'Right: a printer is an output device.'],
        0: ['A keyboard', 'وهذا صحيح أيضاً: لوحة المفاتيح جهاز إدخال. أمّا الطابعة فجهاز إخراج.', 'That is true too: a keyboard is an input device. A printer is an output device.'],
        1: ['is not an', 'وهذا صحيح أيضاً: الطابعة ليست جهاز إدخال، بل جهاز إخراج.', 'That is true too: a printer is not an input device; it is an output device.'] } },
      { w: ['DNS', 'turns', 'a domain name', 'into', 'an IP address'], ar: 'DNS يحوّل اسم النطاق إلى عنوان IP.' },
    ];
    const card = h('div', { class: 'panel q-card' }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    let k = 0;
    const next = () => {
      if (k < TF.length - 1) { k++; l12Later(ctx, show, 1700); return; }
      l12Later(ctx, () => { say(msg, L('كلمة واحدة تكفي لتجعل الجملة خطأ. اقرأ كل كلمة، وخاصة الكلمات الصغيرة.', 'One word is enough to make a sentence false. Read every word, especially the small ones.'), 'gold'); ctx.done(card); }, 1200);
    };
    const show = () => {
      if (!ctx.alive) return;
      const t = TF[k], isTrue = !t.fix;
      let phase = 'tf';
      const step = h('p', { class: 'l12-step' }, L('هل الجملة صحيحة؟', 'Is the sentence true?'));
      const words = l12Words(t.w.map(x => [x]), (i, b) => {
        if (phase !== 'word') return;
        const f = t.fix[i];
        if (!f) { replay(b, 'shake'); Snd.play('bad'); say(msg, L('تغيير هذه الكلمة لا يجعل الجملة صحيحة. أيّ كلمة تخالف ما تعلّمناه؟', 'Changing this word does not make the sentence true. Which word goes against what we learned?'), 'no'); return; }
        phase = 'done'; Snd.play('good');
        b.classList.add('l12-fixed'); b.replaceChildren(h('s', {}, t.w[i]), ' ', h('b', {}, f[0]));
        say(msg, L(f[1], f[2]), 'ok'); next();
      }, '.');
      words.classList.add('l12-quiet');
      const tfRow = h('div', { class: 'row l12-tfrow' },
        h('button', { class: 'btn ghost l12-true', type: 'button', onclick: e => pick(true, e.currentTarget) }, 'True · صح'),
        h('button', { class: 'btn ghost l12-false', type: 'button', onclick: e => pick(false, e.currentTarget) }, 'False · خطأ'));
      const pick = (said, b) => {
        if (phase !== 'tf') return;
        if (said !== isTrue) {
          replay(b, 'shake'); Snd.play('bad');
          say(msg, isTrue ? L('اقرأها مرة أخرى كلمة كلمة: كل كلمة فيها صحيحة.', 'Read it again word by word: every word in it is right.') : L('انتبه: فيها كلمة واحدة خاطئة. اقرأها كلمة كلمة.', 'Careful: one word in it is wrong. Read it word by word.'), 'no');
          return;
        }
        b.classList.add('l12-sel'); Snd.play('good');
        if (isTrue) { phase = 'done'; words.classList.add('l12-allok'); say(msg, L('صحيح: كل كلمة فيها صحيحة، فالجملة صحيحة (True).', 'Correct: every word is right, so the sentence is True.'), 'ok'); next(); return; }
        phase = 'word'; words.classList.remove('l12-quiet');
        step.textContent = L('نعم، خطأ. الآن اضغط الكلمة الخاطئة.', 'Yes, false. Now tap the wrong word.');
        say(msg, L('أحسنت. أين الكلمة التي أفسدت الجملة؟', 'Well done. Where is the word that spoiled the sentence?'), 'ok');
      };
      card.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + TF.length), words, h('p', { class: 'l12-qar' }, t.ar), step, tfRow);
      replay(card, 'flip');
    };
    root.append(card, msg);
    show();
  } });

/* ===== 7 · six lessons on one map ===== */
SCENES.push({ id: 'lessons', star: true, name: ['خريطة الدروس', 'Six lessons on one map'], mins: 6,
  notes: [
    ['الامتحان يغطّي الدروس 2 و 3 و 4 و 6 و 7 و 8. الدرس 5 من مادة التفكير الحسابي، وله امتحانه في الدرس القادم.', 'The exam covers lessons 2, 3, 4, 6, 7 and 8. Lesson 5 belongs to Computational Thinking, which has its own mock exam next lesson.'],
    ['اسأله مع كل بطاقة: ماذا تتذكّر من هذا الدرس؟ جملة واحدة تكفي.', 'Ask him with each card: what do you remember from that lesson? One sentence is enough.'],
    ['هذه الخريطة أساس «قائمة الضعف»: بعد الورقة يُكتب بجانب كل خطأ رقم درسه.', 'This map is the backbone of the weak list: after the paper, each mistake gets its lesson number.'],
  ],
  render(root, ctx) {
    head(root, this, L('من أيّ درس هذا؟', 'Which lesson is this from?'), L('الامتحان من ستة دروس. ضع كل موضوع في درسه، فتعرف ماذا تراجع إن أخطأت فيه.', 'The exam comes from six lessons. Put each topic in its lesson, so you know what to revise if you miss it.'));
    const HINT = {
      l12b2: ['فكّر: هل هو عن الجهاز من الداخل؟ القطع والملفات.', 'Think: is it about the inside of the machine? The parts and the files.'],
      l12b3: ['فكّر: هل هو عن الرحلة من جهازك إلى الخادم؟', 'Think: is it about the trip from your device to the server?'],
      l12b4: ['فكّر: هل هو عن الأصفار والآحاد والأحجام؟', 'Think: is it about zeros, ones and sizes?'],
      l12b6: ['فكّر: هل هو عن البرامج والأجهزة التي توصلها؟', 'Think: is it about programs and the devices you plug in?'],
      l12b7: ['فكّر: هل هو عن الحماية من الخطر؟', 'Think: is it about staying safe?'],
      l12b8: ['فكّر: هل هو عن المستندات والجداول والعروض؟', 'Think: is it about documents, sheets and slides?'],
    };
    const fin = h('div', { class: 'film-quiz', hidden: true });
    sortGame(root, ctx, {
      cls: 'l12-six',
      bins: {
        l12b2: ['الدرس 2', 'Lesson 2', 'داخل الحاسوب', 'Inside the computer'], l12b3: ['الدرس 3', 'Lesson 3', 'الشبكات', 'Networks'],
        l12b4: ['الدرس 4', 'Lesson 4', 'البيانات', 'Data'], l12b6: ['الدرس 6', 'Lesson 6', 'البرامج والأجهزة', 'Software and devices'],
        l12b7: ['الدرس 7', 'Lesson 7', 'الأمان', 'Staying safe'], l12b8: ['الدرس 8', 'Lesson 8', 'أدوات المكتب', 'Office tools'],
      },
      items: [
        /* the other language's words are isolated (l12M in Arabic, l12R in English) so they keep their order and do not stick to the card's "k / 12" counter;
             keeps a bracketed English group on one line */
        ['🧠', 'الرام: طاولة الشغل ' + l12M('(RAM)'), 'RAM, the work table ' + l12R('(الرام)'), 'l12b2'],
        ['📁', 'الملف والمجلد ' + l12M('(file, folder)'), 'Files and folders ' + l12R('(الملف والمجلد)'), 'l12b2'],
        ['🌐', 'دليل الأسماء ' + l12M('DNS') + ' وعنوان ' + l12M('IP'), 'DNS and the IP address ' + l12R('(دليل الأسماء والعنوان)'), 'l12b3'],
        ['🔒', 'HTTP و HTTPS وعلامة القفل', 'HTTP, HTTPS and the lock ' + l12R('(القفل)'), 'l12b3'],
        ['💡', 'النظام الثنائي ' + l12M('(binary)') + ': الصفر والواحد', 'Binary ' + l12R('(النظام الثنائي)') + ': zeros and ones', 'l12b4'],
        ['📏', 'البت والبايت والغيغابايت ' + l12M('(bit, byte, GB)'), 'Bit, byte and gigabyte ' + l12R('(البت والبايت)'), 'l12b4'],
        ['🖨️', 'أجهزة الإدخال والإخراج ' + l12M('(input, output)'), 'Input and output devices ' + l12R('(الإدخال والإخراج)'), 'l12b6'],
        ['⚙️', 'برمجيات النظام وبرنامج التعريف ' + l12M('(driver)'),'System software and drivers ' + l12R('(برمجيات النظام)'), 'l12b6'],
        ['🦠', 'البرمجيات الخبيثة (malware) وبرنامج الفدية', 'Malware and ransomware ' + l12R('(البرمجيات الخبيثة)'), 'l12b7'],
        ['🛡️', 'السرّية والسلامة والتوفّر ' + l12M('(CIA)'),'The CIA triad ' + l12R('(السرّية والسلامة والتوفّر)'), 'l12b7'],
        ['📊', 'جدول البيانات ' + l12M('Excel') + ' ' + l12M('(spreadsheet)'),'The Excel spreadsheet ' + l12R('(جدول البيانات)'), 'l12b8'],
        ['➕', 'المعادلة ' + l12M('=SUM') + ' والخلية ' + l12M('B2'), 'The formula =SUM and cell B2 ' + l12R('(المعادلة والخلية)'), 'l12b8'],
      ],
      yes: it => L('صحيح! الدرس ', 'Correct! Lesson ') + it[3].slice(4) + '.',
      hint: it => L(...HINT[it[3]]),
      end: (card, msg) => {
        fin.hidden = false;
        fin.replaceChildren(h('p', { class: 'q-text' }, l12Mix(L('بعد الورقة نكتب كل خطأ في «قائمة الضعف» `(weak list)`، وبجانبه رقم درسه. لماذا الرقم؟', 'After the paper, every mistake goes on the weak list with its lesson number. Why the number?'))),
          options(shuffle([
            [L('لأعرف أيّ درس أراجع', 'So I know which lesson to revise'), true],
            [L('لأن المعلّم يحب الأرقام', 'Because the tutor likes numbers'), false],
            [L('ليس له فائدة', 'It has no use'), false],
          ]), (ok, el) => {
            if (!ok) { say(msg, L('فكّر: إذا أخطأت ثلاث مرات في الدرس 3، فماذا تفعل قبل الامتحان الحقيقي؟', 'Think: if you missed three questions from lesson 3, what do you do before the real exam?'), 'no'); return; }
            say(msg, L('بالضبط. رقم الدرس يقول لك أين تراجع. هكذا يصير كل خطأ خطة.', 'Exactly. The lesson number tells you where to revise. That turns every mistake into a plan.'), 'gold');
            ctx.done(el);
          }));
        l12Show(fin);
      },
    });
    root.append(fin);
  } });

/* ===== 8 · new fact 1: ROM ===== */
SCENES.push({ id: 'rom', star: true, name: ['جديد 1: ROM', 'New fact 1: ROM'], mins: 7,
  notes: [
    ['صورة الورشة من الدرس الثاني: الرام طاولة الشغل، والتخزين الدولاب. و ROM ورقة التعليمات المثبّتة على باب الورشة: أول ما يُقرأ في الصباح.', 'The workshop picture from lesson 2: RAM is the work table, storage the cupboard. ROM is the instruction sheet fixed to the workshop door: the first thing read every morning.'],
    ['اسم ROM معناه ذاكرة للقراءة فقط: الجهاز يقرأ منها، وملفاتك لا تُحفظ فيها.', 'The name ROM means read-only memory: the device reads from it, and your files are not saved in it.'],
    ['السؤالان الأولان في الاختبار هنا كما هما في واجب المنصة.', 'The first two quiz questions here appear as they are in the platform homework.'],
  ],
  render(root, ctx) {
    head(root, this, L('ذاكرة لا يمسحها انقطاع الكهرباء', 'A memory a power cut cannot wipe'),
      [l12Term('ذاكرة للقراءة فقط', 'ROM'), L(' تحفظ تعليمات تشغيل الجهاز. اقطع الكهرباء وانظر: ما الذي يُفرَّغ، وما الذي يبقى؟', ' keeps the start-up instructions of the device. Cut the power and watch: what is emptied, and what stays?')]);
    const box = (id, title, sub, items) => {
      const list = h('div', { class: 'l12-mitems' }, items.map(t => h('span', { class: 'l12-mitem' }, t)));
      const el = h('div', { class: 'l12-mem l12-' + id }, h('b', { dir: 'ltr' }, title), h('small', {}, sub), list);
      return { el, list };
    };
    const ram = box('ram', 'RAM', L('الذاكرة المؤقتة · طاولة الشغل', 'Temporary memory · the work table'), ['💬 WhatsApp', '🌐 Chrome', '📝 ' + L('واجبي', 'homework')]);
    const sto = box('sto', 'Storage', L('التخزين · الدولاب', 'Storage · the cupboard'), ['📷 photo.jpg', '📄 notes.txt']);
    const rom = box('rom', 'ROM', L('ذاكرة للقراءة فقط', 'Read-only memory'), ['⚙️ ' + L('تعليمات التشغيل', 'start-up instructions')]);
    const mems = h('div', { class: 'l12-mems' }, ram.el, sto.el, rom.el);
    const bubble = h('div', { class: 'bubble l12-bub' }, L('الجهاز شغّال: الرام فيها ما فتحته الآن.', 'The device is on: RAM holds what you have open now.'));
    const ctl = h('div', { class: 'row' }), msg = h('p', { class: 'say' }), quiz = h('div', { class: 'panel q-card', hidden: true });
    quiz.style.alignSelf = 'center';
    let busy = false;
    const wait = ms => sleep(REDUCE ? 60 : ms);
    const off = h('button', { class: 'btn l12-off', type: 'button', onclick: async () => {
      if (busy) return;
      busy = true; off.disabled = true; Snd.play('bad');
      mems.classList.add('l12-dark'); ram.list.querySelectorAll('.l12-mitem').forEach(x => x.classList.add('l12-gone'));
      bubble.textContent = L('🔌 انقطعت الكهرباء…', '🔌 The power went off…');
      await wait(1100); if (!ctx.alive) return;
      ram.list.replaceChildren(h('span', { class: 'l12-empty' }, L('فارغة', 'Empty')));
      [sto, rom].forEach(b => b.el.classList.add('l12-kept'));
      bubble.textContent = L('الرام فرغت. التخزين و ROM لم يُفرَّغا.', 'RAM is empty. Storage and ROM were not emptied.');
      say(msg, L('الرام تُفرَّغ. أمّا ROM فتبقى تعليماتها كما هي، مثل ملفاتك في التخزين.', 'RAM is emptied. ROM keeps its instructions as they are, like your files in storage.'), 'ok');
      busy = false; ctl.replaceChildren(on); l12Show(ctl);
    } }, L('🔌 اقطع الكهرباء', '🔌 Cut the power'));
    const on = h('button', { class: 'btn l12-on', type: 'button', onclick: async () => {
      if (busy) return;
      busy = true; on.disabled = true; Snd.play('pick');
      mems.classList.remove('l12-dark'); [sto, rom].forEach(b => b.el.classList.remove('l12-kept'));
      rom.el.classList.add('l12-run');
      bubble.textContent = L('⚡ أول شيء: الجهاز يقرأ تعليمات التشغيل من ROM.', '⚡ First thing: the device reads the start-up instructions from ROM.');
      await wait(1600); if (!ctx.alive) return;
      rom.el.classList.remove('l12-run'); sto.el.classList.add('l12-run');
      ram.list.replaceChildren(h('span', { class: 'l12-mitem l12-new' }, '🪟 Windows'));
      bubble.textContent = L('ثم تحمّل التعليمات نظام التشغيل من التخزين إلى الرام.', 'Then the instructions load the operating system from storage into RAM.');
      Snd.play('good');
      await wait(1600); if (!ctx.alive) return;
      sto.el.classList.remove('l12-run'); ctl.replaceChildren();
      quiz.hidden = false; l12Show(quiz);
      runQuiz(ctx, quiz, msg, [
        { q: l12Q('Which memory keeps the start-up instructions of the device?', 'أيّ ذاكرة تحفظ تعليمات تشغيل الجهاز؟'),
          opts: [[l12Opt('ROM', 'ذاكرة للقراءة فقط'), true], [l12Opt('RAM', 'الذاكرة المؤقتة'), false], [l12Opt('USB', 'منفذ توصيل'), false]],
          ok: L('صحيح: ROM تحفظ تعليمات التشغيل، والجهاز يقرؤها أول شيء.', 'Correct: ROM keeps the start-up instructions, and the device reads them first.'),
          no: L('ما أول شيء قرأه الجهاز حين شغّلته؟ ومن أين قرأه؟', 'What was the first thing the device read when you switched it on? From where?') },
        { q: l12Q('Which part is emptied when the power goes off?', 'أيّ قطعة تُفرَّغ عند انقطاع الكهرباء؟'),
          opts: [[l12Opt('ROM', 'ذاكرة للقراءة فقط'), false], [l12Opt('RAM', 'الذاكرة المؤقتة'), true], [l12Opt('Storage', 'التخزين'), false]],
          ok: L('صحيح: الرام وحدها صارت فارغة.', 'Correct: only RAM became empty.'),
          no: L('أيّ صندوق صار فارغاً حين قطعت الكهرباء؟', 'Which box became empty when you cut the power?') },
        { q: l12Q('ROM is short for:', 'الاختصار ROM معناه:'),
          opts: [[l12Opt('Read-Only Memory', 'ذاكرة للقراءة فقط'), true], [l12Opt('Random Access Memory', 'الذاكرة المؤقتة'), false], [l12Opt('Remote Online Memory', 'ذاكرة بعيدة على الإنترنت'), false]],
          ok: L('صحيح: Read-Only Memory، ذاكرة للقراءة فقط.', 'Correct: Read-Only Memory.'),
          no: L('Random Access Memory هي RAM. و ROM يبدأ بكلمة Read: قراءة.', 'Random Access Memory is RAM. ROM starts with the word Read.') },
      ], (n, el) => {
        say(msg, L('الرام تُفرَّغ، والتخزين يحفظ ملفاتك، و ROM تحفظ تعليمات التشغيل ولا تُفرَّغ.', 'RAM is emptied, storage keeps your files, and ROM keeps the start-up instructions and is not emptied.'), 'gold');
        ctx.done(el);
      });
    } }, L('⚡ شغّل الجهاز', '⚡ Switch it on'));
    ctl.append(off);
    root.append(mems, bubble, ctl, msg, quiz);
  } });

/* ===== 9 · new fact 2: LAN and WAN ===== */
SCENES.push({ id: 'lanwan', star: true, name: ['جديد 2: الشبكات', 'New fact 2: LAN and WAN'], mins: 6,
  notes: [
    ['المفتاح سؤال واحد: هل الأجهزة في مكان واحد (بيت أو مبنى)؟ إذن LAN. هل تجمع أماكن بعيدة؟ إذن WAN.', 'The key is one question: are the devices in one place (a home or a building)? Then LAN. Does it join places far apart? Then WAN.'],
    ['مثال من بيته: الجوال والتلفاز على الواي فاي نفسه شبكة محلية. والإنترنت أكبر شبكة واسعة في العالم.', 'An example from his home: the phone and the TV on the same Wi-Fi are a LAN. The internet is the largest WAN in the world.'],
    ['السؤال الأول في الاختبار هنا كما هو في واجب المنصة.', 'The first quiz question here appears as it is in the platform homework.'],
  ],
  render(root, ctx) {
    head(root, this, L('شبكة في مكان واحد، أم بين المدن؟', 'A network in one place, or between cities?'),
      [l12Term('شبكة محلية', 'LAN'), L(': في بيت أو مبنى واحد. ', ': in one home or one building. '), l12Term('شبكة واسعة', 'WAN'), L(': تجمع أماكن بعيدة، بين المدن والدول. ضع كل شبكة في مكانها.', ': joins places far apart, between cities and countries. Put each network in its place.')]);
    const fin = h('div', { class: 'panel q-card', hidden: true });
    fin.style.alignSelf = 'center';
    sortGame(root, ctx, {
      cls: 'two l12-two',
      bins: { l12lan: ['شبكة محلية', 'LAN', 'في بيت أو مبنى واحد', 'In one home or one building'], l12wan: ['شبكة واسعة', 'WAN', 'بين المدن والدول', 'Between cities and countries'] },
      items: [
        ['🏠', 'الجوالات والتلفاز على واي فاي بيتك', 'The phones and the TV on your home Wi-Fi', 'l12lan'],
        ['🏫', 'حواسيب معمل واحد في مدرستك', 'The computers in one lab at your school', 'l12lan'],
        ['🏢', 'الحواسيب والطابعة في مكتب داخل مبنى واحد', 'The computers and the printer in one office building', 'l12lan'],
        ['🏦', 'بنك يربط فروعه في الرياض وبريدة وجدة', 'A bank linking its branches in Riyadh, Buraydah and Jeddah', 'l12wan'],
        ['🛒', 'متجر يربط فروعه في عدة دول', 'A shop linking its branches in several countries', 'l12wan'],
      ],
      last: [['🌍', 'الإنترنت', 'The internet', 'l12wan']],
      yes: it => (it[1] === 'الإنترنت' ? L('صحيح! والإنترنت أكبر شبكة واسعة (WAN) في العالم.', 'Correct! The internet is the largest WAN in the world.')
        : it[3] === 'l12lan' ? L('صحيح: مكان واحد، فهي LAN.', 'Correct: one place, so it is a LAN.') : L('صحيح: أماكن بعيدة، فهي WAN.', 'Correct: places far apart, so it is a WAN.')),
      hint: it => (it[3] === 'l12lan' ? L('هل الأجهزة كلها في مكان واحد؟ بيت أو مبنى واحد = LAN.', 'Are all the devices in one place? One home or one building = LAN.') : L('هل تجمع أماكن بعيدة؟ مدن أو دول = WAN.', 'Does it join places far apart? Cities or countries = WAN.')),
      end: (card, msg) => {
        fin.hidden = false; l12Show(fin);
        runQuiz(ctx, fin, msg, [
          { q: l12Q('A network in one home or one building is called a:', 'الشبكة داخل بيت واحد أو مبنى واحد تسمّى:'),
            opts: [[l12Opt('LAN', 'شبكة محلية'), true], [l12Opt('WAN', 'شبكة واسعة'), false], [l12Opt('DNS', 'دليل الأسماء'), false], [l12Opt('URL', 'عنوان الموقع'), false]],
            ok: L('صحيح: LAN، شبكة محلية.', 'Correct: a LAN.'), no: L('مكان واحد صغير. أيّ صندوق وضعت فيه واي فاي بيتك؟', 'One small place. Which bin did your home Wi-Fi go in?') },
          { q: l12Q('Which one is the largest WAN in the world?', 'ما أكبر شبكة واسعة في العالم؟'),
            opts: [[l12Opt('The internet', 'الإنترنت'), true], [l12Opt('Your home Wi-Fi', 'واي فاي بيتك'), false], [l12Opt('One school lab', 'معمل مدرسة واحد'), false]],
            ok: L('صحيح: الإنترنت شبكة الشبكات، وهو أكبر WAN.', 'Correct: the internet is the network of networks, and the largest WAN.'), no: L('أيّها يجمع مدناً ودولاً، بل العالم كله؟', 'Which one joins cities and countries, the whole world even?') },
        ], (n, el) => {
          say(msg, L('LAN في مكان واحد، و WAN بين الأماكن البعيدة. والإنترنت أكبرها.', 'A LAN is in one place, a WAN joins places far apart, and the internet is the largest.'), 'gold');
          ctx.done(el);
        });
      },
    });
    root.append(fin);
  } });

/* ===== 10 and 11 · the abbreviation race ===== */
/* R = [[letters, full words with {marked} first letters, [two fake expansions], arabic meaning, hint [ar, en]], ...] */
function l12Race(root, ctx, R, tail) {
  const strip = s => s.replace(/[{}]/g, '');
  const marked = s => s.split(/\{(.)\}/).map((p, i) => (i % 2 ? h('b', {}, p) : p));
  let k = 0, t1 = 0;
  const t0 = Date.now(), clock = h('span', { class: 'chip ltr l12-clock' }, '⏱ 00:00'), prog = h('span', { class: 'chip ltr' });
  const iv = setInterval(() => { clock.textContent = '⏱ ' + l12Clock((t1 || Date.now()) - t0); }, 500);
  ctx.off.push(() => clearInterval(iv));
  const card = h('div', { class: 'panel l12-race' }), msg = h('p', { class: 'say' }), sum = h('div', { class: 'l12-sum', hidden: true });
  const show = () => {
    if (!ctx.alive) return;
    if (k === R.length) { finish(); return; }
    const r = R[k], fullSlot = h('div', { class: 'l12-fullslot' }), row2 = h('div', { class: 'l12-rrow', hidden: true });
    prog.textContent = (k + 1) + ' / ' + R.length;
    const row1 = h('div', { class: 'l12-rrow' }, h('p', { class: 'l12-step' }, L('1) الكلمات الكاملة', '1) The full words')),
      options(shuffle([[h('span', { class: 'ltr' }, strip(r[1])), true]].concat(r[2].map(f => [h('span', { class: 'ltr' }, f), false]))), ok => {
        if (!ok) { say(msg, L(...r[4]), 'no'); return; }
        fullSlot.replaceChildren(h('p', { class: 'l12-full', dir: 'ltr' }, marked(r[1])));
        say(msg, L('صحيح! الآن معناها بالعربية.', 'Correct! Now its meaning in Arabic.'), 'ok');
        row2.hidden = false; l12Show(row2);
      }));
    row2.append(h('p', { class: 'l12-step' }, L('2) المعنى بالعربية', '2) The meaning in Arabic')),
      options(shuffle([[r[3], true]].concat(shuffle(R.filter(x => x !== r)).slice(0, 2).map(x => [x[3], false]))), ok => {
        if (!ok) { say(msg, L('اقرأ الكلمات الكاملة التي اخترتها: ماذا تعني بالعربية؟', 'Read the full words you chose: what do they mean in Arabic?'), 'no'); return; }
        Snd.play('step'); say(msg, r[0] + ' = ' + strip(r[1]), 'ok');
        k++; l12Later(ctx, show, 1100);
      }));
    card.replaceChildren(h('div', { class: 'l12-abbr', dir: 'ltr' }, r[0]), fullSlot, row1, row2);
    replay(card, 'flip');
  };
  const finish = () => {
    t1 = Date.now(); clock.textContent = '⏱ ' + l12Clock(t1 - t0);
    card.hidden = true; sum.hidden = false; Snd.play('win');
    sum.replaceChildren(...R.map(r => h('div', { class: 'l12-srow' }, h('b', { dir: 'ltr' }, r[0]), h('span', { dir: 'ltr' }, marked(r[1])), h('small', {}, r[3]))));
    say(msg, L(`أنهيت ${R.length} اختصارات في ${l12Clock(t1 - t0)}. `, `You opened ${R.length} abbreviations in ${l12Clock(t1 - t0)}. `) + L(...tail), 'gold');
    ctx.done(sum); l12Show(sum);
  };
  root.append(h('div', { class: 'row' }, clock, prog), card, msg, sum,
    h('div', { class: 'row' }, h('button', { class: 'btn ghost', type: 'button', onclick: () => go(S.i) }, L('↺ سباق جديد', '↺ Race again'))));
  show();
}
const L12_RACE_NOTES = [
  ['أنت تقرأ الحروف بصوتك، وهو يقول الكلمات الكاملة ثم المعنى بالعربية، ثم يضغط. هكذا السباق في الخطة.', 'You read the letters aloud; he says the full words and the Arabic meaning, then taps. That is the race in the plan.'],
  ['الساعة للمتعة فقط. إن أراد أن يكسر رقمه فليضغط «سباق جديد».', 'The clock is just for fun. If he wants to beat his time, he presses “Race again”.'],
  ['الحروف الذهبية في الكلمات الكاملة هي الاختصار نفسه. دعه يلاحظها بنفسه.', 'The gold letters in the full words are the abbreviation itself. Let him notice that himself.'],
];
SCENES.push({ id: 'race1', star: true, name: ['اختصارات الجهاز', 'Abbreviation race 1'], mins: 6, notes: L12_RACE_NOTES,
  render(root, ctx) {
    head(root, this, L('سباق الاختصارات: داخل الجهاز', 'The abbreviation race: the device'),
      [l12Term('الاختصار', 'an abbreviation'), L(' كلمة قصيرة تُصنع غالباً من الحروف الأولى لكلمات أطول. اقرأ الحروف بصوت عالٍ، ثم اختر الكلمات الكاملة، ثم معناها بالعربية.', ' is a short word, usually made from the first letters of longer words. Read the letters aloud, then choose the full words, then their meaning in Arabic.')]);
    l12Race(root, ctx, [
      ['CPU', '{C}entral {P}rocessing {U}nit', ['Computer Power Unit', 'Central Program Utility'], 'المعالج: وحدة المعالجة المركزية', ['P = Processing: المعالجة. إنه القطعة التي تشتغل وتحسب.', 'P = Processing: it is the part that works and calculates.']],
      ['RAM', '{R}andom {A}ccess {M}emory', ['Rapid Access Machine', 'Read And Memorise'], 'الذاكرة المؤقتة: تُفرَّغ عند انقطاع الكهرباء', ['A = Access: الوصول. و M = Memory: ذاكرة.', 'A = Access, and M = Memory.']],
      ['ROM', '{R}ead-{O}nly {M}emory', ['Random Open Memory', 'Run On Monitor'], 'ذاكرة للقراءة فقط: تحفظ تعليمات التشغيل', ['R = Read: قراءة. و O = Only: فقط.', 'R = Read, and O = Only.']],
      ['OS', '{O}perating {S}ystem', ['Office Software', 'Online Storage'], 'نظام التشغيل: مدير الجهاز', ['O = Operating: التشغيل. و S = System: نظام.', 'O = Operating, and S = System.']],
      ['USB', '{U}niversal {S}erial {B}us', ['User Storage Box', 'Universal Screen Button'], 'منفذ توصيل للفأرة ولوحة المفاتيح والفلاشة', ['U = Universal: عام، يصلح لأجهزة كثيرة.', 'U = Universal: it works with many devices.']],
      ['GB', '{G}iga{b}yte', ['Great Byte', 'Global Box'], 'غيغابايت: بحجم فيلم كامل تقريباً', ['G = Giga: الدرجة التي بعد الميغا. و B من byte: بايت.', 'G = Giga, the step after mega. B comes from byte.']],
      ['PDF', '{P}ortable {D}ocument {F}ormat', ['Printed Data File', 'Personal Document Folder'], 'صيغة ملف ثابتة للمشاركة والطباعة', ['D = Document: مستند. و F = Format: صيغة.', 'D = Document, and F = Format.']],
    ], ['هذه سبعة من داخل الجهاز. السبعة الباقية من الشبكة في المحطة التالية.', 'Those are seven from inside the device. The other seven, from the network, are at the next station.']);
  } });

SCENES.push({ id: 'race2', star: true, name: ['اختصارات الشبكة', 'Abbreviation race 2'], mins: 6, notes: L12_RACE_NOTES,
  render(root, ctx) {
    head(root, this, L('سباق الاختصارات: الشبكة', 'The abbreviation race: the network'),
      L('سبعة اختصارات من الإنترنت والشبكات. الحروف أولاً بصوت عالٍ، ثم الكلمات الكاملة، ثم المعنى.', 'Seven abbreviations from the internet and networks. The letters aloud first, then the full words, then the meaning.'));
    l12Race(root, ctx, [
      ['IP', '{I}nternet {P}rotocol', ['Internet Page', 'Info Port'], 'بروتوكول الإنترنت: عنوان IP رقم كل جهاز على الشبكة', ['I = Internet. و P = Protocol: بروتوكول، أي قواعد التخاطب.', 'I = Internet, and P = Protocol: the rules for talking.']],
      ['DNS', '{D}omain {N}ame {S}ystem', ['Digital Network Server', 'Data Name Search'], 'نظام أسماء النطاقات: يحوّل اسم الموقع إلى عنوان IP', ['D = Domain: اسم النطاق. و N = Name: اسم.', 'D = Domain, and N = Name.']],
      ['URL', '{U}niform {R}esource {L}ocator', ['Universal Router Link', 'User Real Location'], 'عنوان الموقع أو الصفحة', ['L = Locator: الذي يحدّد المكان، أي العنوان.', 'L = Locator: what finds the place, the address.']],
      ['HTTP', '{H}yper{T}ext {T}ransfer {P}rotocol', ['High Tech Text Page', 'Home Text Transfer Port'], 'قواعد نقل صفحات الويب، بلا تشفير', ['P = Protocol: البروتوكول، كما في أول العنوان http://', 'P = Protocol, as at the start of an address: http://']],
      ['HTTPS', '{H}yper{T}ext {T}ransfer {P}rotocol {S}ecure', ['HyperText Transfer Protocol Server', 'HyperText Transfer Protocol Speed'], 'النسخة الآمنة المشفّرة: علامة القفل 🔒', ['الحرف الأخير S = Secure: آمن ومشفّر.', 'The last letter S = Secure: safe and encrypted.']],
      ['LAN', '{L}ocal {A}rea {N}etwork', ['Large Area Network', 'Long Access Network'], 'شبكة محلية: في بيت أو مبنى', ['L = Local: محلّي، في مكان واحد.', 'L = Local: in one place.']],
      ['WAN', '{W}ide {A}rea {N}etwork', ['Web Access Name', 'Wireless Area Node'], 'شبكة واسعة: بين المدن والدول', ['W = Wide: واسع، بين أماكن بعيدة.', 'W = Wide: between places far apart.']],
    ], ['مع السباق الأول صارت عندك الأربعة عشر كلها. هذه الاختصارات تفتحها في الامتحان بنظرة واحدة.', 'With the first race you now have all fourteen. In the exam you open these at a glance.']);
  } });
