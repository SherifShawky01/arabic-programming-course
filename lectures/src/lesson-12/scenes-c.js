/* ===== 12 · 🚩 the boss: a mock paper of 30 questions ===== */
const L12_TF = [['True', 'صح'], ['False', 'خطأ']];
/* five questions from each of lessons 2, 3, 4, 6, 7 and 8. l = lesson, o = options [en, ar] (true-or-false questions use L12_TF), a = the right option, why = the hint when he fixes it */
const L12_PAPER = [
  /* lesson 2 */
  { l: 2, en: 'Which part is emptied when the power goes off?', ar: 'أيّ قطعة تُفرَّغ عند انقطاع الكهرباء؟', o: [['ROM', 'ذاكرة للقراءة فقط'], ['RAM', 'الذاكرة المؤقتة'], ['Storage', 'التخزين']], a: 1,
    why: ['الرام طاولة الشغل: تُفرَّغ إذا انطفأ الجهاز. أمّا التخزين و ROM فيبقيان.', 'RAM is the work table: it is emptied when the device turns off. Storage and ROM stay.'] },
  { l: 2, en: 'True or false: the CPU is the part that works and calculates.', ar: 'صح أو خطأ: المعالج (CPU) هو القطعة التي تشتغل وتحسب.', o: L12_TF, a: 0,
    why: ['المعالج هو النجّار في الورشة: هو الذي يشتغل ويحسب.', 'The CPU is the carpenter in the workshop: it does the work and the sums.'] },
  { l: 2, en: 'OS is short for:', ar: 'الاختصار OS معناه:', o: [['Operating System', 'نظام التشغيل'], ['Online Storage', 'تخزين على الإنترنت'], ['Office Software', 'برامج المكتب']], a: 0,
    why: ['O = Operating و S = System: نظام التشغيل، مدير الجهاز. نظام التشغيل من الدرس 2، أمّا الاختصار OS نفسه فراجعه في سباق الاختصارات في هذا الدرس.', 'O = Operating and S = System: the manager of the device. The operating system is from lesson 2; for the abbreviation OS itself, revise the abbreviation race in this lesson.'] },
  { l: 2, en: 'True or false: WhatsApp is hardware.', ar: 'صح أو خطأ: واتساب عتاد (hardware).', o: L12_TF, a: 1,
    why: ['العتاد ما تلمسه بيدك. واتساب لا يُلمس، فهو برمجيات (software).', 'Hardware is what you can touch. WhatsApp cannot be touched: it is software.'] },
  { l: 2, en: 'Which shortcut saves your work?', ar: 'أيّ اختصار يحفظ عملك؟', o: [['Ctrl + Z'], ['Ctrl + S'], ['Ctrl + V']], a: 1,
    why: ['Ctrl + S احفظ، و Ctrl + Z تراجع، و Ctrl + V الصق.', 'Ctrl + S saves, Ctrl + Z undoes, Ctrl + V pastes.'] },
  /* lesson 3 */
  { l: 3, en: 'Which one turns a domain name into an IP address?', ar: 'ما الذي يحوّل اسم النطاق إلى عنوان IP؟', o: [['HTTPS', 'بروتوكول'], ['Router', 'الراوتر'], ['DNS', 'دليل الأسماء'], ['Browser', 'المتصفح']], a: 2,
    why: ['DNS دليل الأسماء: مثل جهات الاتصال في جوالك، يحوّل الاسم إلى رقم.', 'DNS is the name directory: like the contacts on your phone, it turns a name into a number.'] },
  { l: 3, en: 'Which protocol is encrypted and safe (the lock icon)?', ar: 'أيّ بروتوكول مشفّر وآمن (علامة القفل)؟', o: [['HTTP', 'بروتوكول'], ['HTTPS', 'بروتوكول'], ['DNS', 'دليل الأسماء']], a: 1,
    why: ['HTTPS مثل ظرف مختوم: مشفّر وعليه القفل 🔒. و HTTP بطاقة بريدية مكشوفة.', 'HTTPS is a sealed envelope: encrypted, with the lock 🔒. HTTP is an open postcard.'] },
  { l: 3, en: 'True or false: the client is the computer that answers requests.', ar: 'صح أو خطأ: العميل (client) هو الحاسوب الذي يردّ على الطلبات.', o: L12_TF, a: 1,
    why: ['العميل جهازك، وهو الذي يطلب. والخادم (server) هو الذي يردّ.', 'The client is your device: it asks. The server is the one that answers.'] },
  { l: 3, en: 'In https://example.com/menu, which part is the domain?', ar: 'في العنوان ' + l12M('https://example.com/menu') + ' أيّ جزء هو اسم النطاق؟', o: [['https://'], ['example.com'], ['/menu']], a: 1,
    why: ['https:// البروتوكول، و example.com اسم النطاق (اسم الموقع)، و /menu المسار.', 'https:// is the protocol, example.com is the domain (the site’s name), /menu is the path.'] },
  { l: 3, en: 'True or false: code 404 means the page you asked for is not there.', ar: 'صح أو خطأ: الرقم 404 معناه أن الصفحة التي طلبتها ليست موجودة.', o: L12_TF, a: 0,
    why: ['200 معناه تمام، و 404 معناه: الصفحة التي طلبتها ليست عندي.', '200 means OK, and 404 means: the page you asked for is not here.'] },
  /* lesson 4 */
  { l: 4, en: 'True or false: a bit is 0 or 1.', ar: 'صح أو خطأ: البت (bit) إمّا 0 أو 1.', o: L12_TF, a: 0,
    why: ['البت خانة واحدة: 0 أو 1، مثل مصباح واحد.', 'A bit is one place: 0 or 1, like one bulb.'] },
  { l: 4, en: 'Which one is the largest?', ar: 'أيّ واحد من هذه هو الأكبر؟', o: [['kilobyte', 'كيلوبايت'], ['megabyte', 'ميغابايت'], ['gigabyte', 'غيغابايت']], a: 2,
    why: ['كيلو ثم ميغا ثم غيغا، وكل درجة أكبر من التي قبلها بألف مرة تقريباً.', 'Kilo, then mega, then giga: each step is about a thousand times bigger.'] },
  { l: 4, en: 'How many bits are in one byte?', ar: 'كم بت (bit) في البايت (byte) الواحد؟', o: [['2'], ['8'], ['10']], a: 1,
    why: ['البايت 8 بتات: ثمانية مصابيح تصنع 256 قيمة.', 'A byte is 8 bits: eight bulbs make 256 values.'] },
  { l: 4, en: 'True or false: AND needs only one condition to be true.', ar: 'صح أو خطأ: AND يكفيه أن يتحقّق شرط واحد.', o: L12_TF, a: 1,
    why: ['AND يحتاج الشرطين معاً. الذي يكفيه شرط واحد هو OR.', 'AND needs both conditions. The one that needs only one is OR.'] },
  { l: 4, en: 'What is the binary number 00101 in decimal?', ar: 'ما قيمة الرقم الثنائي ' + l12M('00101') + ' بالنظام العشري؟', o: [['5'], ['3'], ['101']], a: 0,
    why: ['المصابيح 16 8 4 2 1. المضيء منها 4 و 1، ومجموعهما 5.', 'The bulbs are 16 8 4 2 1. The lit ones are 4 and 1, which make 5.'] },
  /* lesson 6 */
  { l: 6, en: 'Which one is system software?', ar: 'أيّ واحد من هذه برمجيات نظام؟', o: [['A game', 'لعبة'], ['A driver', 'برنامج تعريف'], ['Word', 'برنامج Word'], ['A browser', 'متصفح']], a: 1,
    why: ['برنامج التعريف يخدم الجهاز نفسه: يجعل النظام يفهم قطعة عتاد. والباقي برمجيات تطبيقية.', 'A driver serves the machine itself: it lets the system understand a piece of hardware. The rest are application software.'] },
  { l: 6, en: 'True or false: when you troubleshoot, change many things at the same time.', ar: 'صح أو خطأ: حين تشخّص عطلاً، غيّر أشياء كثيرة في الوقت نفسه.', o: L12_TF, a: 1,
    why: ['غيّر شيئاً واحداً في كل مرة. لو غيّرت خمسة معاً فلن تعرف أيّها حلّ المشكلة.', 'Change one thing at a time. Change five together and you will not know which one fixed it.'] },
  { l: 6, en: 'Which one is an input device?', ar: 'أيّ واحد من هذه جهاز إدخال؟', o: [['Keyboard', 'لوحة المفاتيح'], ['Printer', 'الطابعة'], ['Speaker', 'السمّاعة']], a: 0,
    why: ['بجهاز الإدخال تعطي الحاسوب شيئاً: تكتب بلوحة المفاتيح. والطابعة والسمّاعة جهازا إخراج.', 'With an input device you give the computer something: you type on a keyboard. A printer and a speaker are output devices.'] },
  { l: 6, en: 'True or false: open source software has its code open to everyone.', ar: 'صح أو خطأ: البرنامج مفتوح المصدر (open source) كوده متاح للجميع.', o: L12_TF, a: 0,
    why: ['مفتوح المصدر: كوده متاح للجميع، مثل Linux و VS Code و Firefox.', 'Open source: the code is open to all, like Linux, VS Code and Firefox.'] },
  { l: 6, en: 'Which port carries picture and sound to a TV?', ar: 'أيّ منفذ ينقل الصورة والصوت إلى التلفاز؟', o: [['USB', 'منفذ توصيل'], ['HDMI', 'منفذ توصيل'], ['RAM', 'الذاكرة المؤقتة']], a: 1,
    why: ['HDMI للتلفاز والشاشات، وينقل الصورة والصوت. و USB للفأرة ولوحة المفاتيح والفلاشة.', 'HDMI is for TVs and screens, and carries picture and sound. USB is for the mouse, the keyboard and the USB stick.'] },
  /* lesson 7 */
  { l: 7, en: 'A fake message with a strange link asks for your password. What is this attack called?', ar: 'رسالة مزيّفة فيها رابط غريب تطلب كلمة المرور. ما اسم هذا الهجوم؟', o: [['Phishing', 'التصيّد'], ['Firewall', 'جدار الحماية'], ['Encryption', 'التشفير'], ['Backup', 'النسخ الاحتياطي']], a: 0,
    why: ['التصيّد (phishing) رسالة مزيّفة تسرق بياناتك. والثلاثة الباقية حرّاس يحمونك.', 'Phishing is a fake message that steals your data. The other three are guards that protect you.'] },
  { l: 7, en: 'The exam site is down on exam day. Which one of the CIA triad is broken?', ar: 'موقع الامتحان متوقف يوم الامتحان. أيّ واحد من الثلاثة (CIA triad) انكسر؟', o: [['Confidentiality', 'السرّية'], ['Integrity', 'سلامة البيانات'], ['Availability', 'التوفّر']], a: 2,
    why: ['التوفّر: الخدمة تعمل حين تحتاجها. الموقع لا يعمل، فانكسر التوفّر.', 'Availability: the service works when you need it. The site is down, so availability is broken.'] },
  { l: 7, en: 'True or false: a bank never asks for your password in a message.', ar: 'صح أو خطأ: البنك لا يطلب كلمة المرور في رسالة أبداً.', o: L12_TF, a: 0,
    why: ['لا بنك يطلب كلمة المرور أو رمز التحقق في رسالة. اتصل أنت بالبنك على رقمه الرسمي.', 'No bank asks for your password or a code in a message. Call the bank yourself on its official number.'] },
  { l: 7, en: 'Which malware locks your files and asks for money?', ar: 'أيّ برنامج خبيث يقفل ملفاتك ويطلب مالاً ليفتحها؟', o: [['Virus', 'فيروس'], ['Ransomware', 'برنامج الفدية'], ['Worm', 'دودة']], a: 1,
    why: ['برنامج الفدية (ransomware) يقفل الملفات ويطلب مالاً. الفيروس ينسخ نفسه، والدودة تنتشر عبر الشبكة.', 'Ransomware locks files and asks for money. A virus copies itself, and a worm spreads over the network.'] },
  { l: 7, en: 'True or false: using one password for every site is safe.', ar: 'صح أو خطأ: كلمة مرور واحدة لكل المواقع آمنة.', o: L12_TF, a: 1,
    why: ['كلمة مرور مختلفة لكل موقع: إذا سُرقت واحدة بقيت البقية سليمة.', 'A different password for every site: if one is stolen, the rest stay safe.'] },
  /* lesson 8 */
  { l: 8, en: 'True or false: every formula starts with the = sign.', ar: 'صح أو خطأ: كل معادلة تبدأ بعلامة =', o: L12_TF, a: 0,
    why: ['كل معادلة تبدأ بـ = لتقول للجدول: احسب.', 'Every formula starts with = to tell the sheet: calculate.'] },
  { l: 8, en: 'Which file is an Excel spreadsheet?', ar: 'أيّ ملف هو جدول بيانات Excel؟', o: [['marks.docx'], ['marks.xlsx'], ['marks.pptx'], ['marks.pdf']], a: 1,
    why: ['.docx مستند Word، و .xlsx جدول Excel، و .pptx عرض PowerPoint، و .pdf صيغة ثابتة.', '.docx is a Word document, .xlsx an Excel sheet, .pptx a PowerPoint show, .pdf a fixed format.'] },
  { l: 8, en: 'Cells B2, C2 and D2 hold 70, 80 and 90. What does =SUM(B2:D2) show?', ar: 'في الخلايا B2 و C2 و D2 الأرقام 70 و 80 و 90. ماذا تعرض المعادلة ' + l12M('=SUM(B2:D2)') + '؟', o: [['240'], ['80'], ['90']], a: 0,
    why: ['SUM دالة المجموع: 70 + 80 + 90 = 240. أمّا 80 فهو المتوسط، و 90 هو الأكبر.', 'SUM adds: 70 + 80 + 90 = 240. 80 is the average, and 90 is the largest.'] },
  { l: 8, en: 'True or false: =AVERAGE(B2:D2) shows the largest number.', ar: 'صح أو خطأ: المعادلة ' + l12M('=AVERAGE(B2:D2)') + ' تعرض أكبر رقم.', o: L12_TF, a: 1,
    why: ['AVERAGE تعرض المتوسط. والدالة التي تختار أكبر رقم هي MAX.', 'AVERAGE shows the average. The function that picks the largest number is MAX.'] },
  { l: 8, en: 'The cell in column C and row 4 is called:', ar: 'الخلية التي في العمود C والصف 4 اسمها:', o: [['C4'], ['4C'], ['CR4']], a: 0,
    why: ['اسم الخلية: حرف العمود أولاً، ثم رقم الصف: C4.', 'A cell’s name: the column letter first, then the row number: C4.'] },
];
/* the first paper mixes the lessons: one question from each lesson in turn (the items inside each lesson are ordered so true-or-false is spread through the paper) */
const L12_ORDER = [0, 1, 2, 3, 4].flatMap(j => [0, 1, 2, 3, 4, 5].map(g => g * 5 + j));
/* the order of each question's answers for one sitting: multiple-choice answers are shuffled, True always stays before False */
const l12Perm = () => L12_PAPER.map(q => (q.o === L12_TF ? [0, 1] : shuffle(q.o.map((_, j) => j))));

SCENES.push({ id: 'paper', star: true, name: ['🚩 ورقة الامتحان', '🚩 The mock paper'], mins: 35,
  notes: [
    ['هذه المحطة له وحده: 30 دقيقة، وأنت صامت. لا تلميح، ولا إشارة بالعين. ابتعد قليلاً إن استطعت.', 'This station is his alone: 30 minutes, and you stay silent. No hints, not even with your eyes. Step away a little if you can.'],
    ['لا تصحيح أثناء الورقة، مثل الامتحان الحقيقي. التصحيح وقائمة الضعف يظهران بعد السؤال الثلاثين.', 'No marking during the paper, as in a real exam. The marks and the weak list appear after question 30.'],
    ['بعد التصحيح اجلسا معاً: يصحّح كل خطأ في قائمة الضعف، ثم أعد شرح أضعف درسين نحو 20 دقيقة من صفحات الشرح على المنصة.', 'After the marking, sit together: he fixes every item on the weak list, then re-teach the two weakest lessons for about 20 minutes from the platform’s notes pages.'],
    ['النجمة بـ 24 من 30 أو أكثر. إن لم يصل: يصحّح القائمة ثم يجلس للورقة الثانية (الأسئلة نفسها بترتيب جديد، والأجوبة في أماكن جديدة)، اليوم أو في بداية الدرس القادم.', 'The star needs 24 of 30 or more. If he falls short: he fixes the list, then sits the second paper (the same questions in a new order, with the answers in new places), today or at the start of next lesson.'],
  ],
  render(root, ctx) {
    head(root, this, L('ورقة امتحان تجريبي: أساسيات التقنية', 'Mock paper: IT Fundamentals'),
      L('30 سؤالاً من نوعين: اختيار من متعدد، وصح أو خطأ. 30 دقيقة، وحدك. تنجح بـ 24 صحيحاً (80%).', '30 questions of two kinds: multiple choice, and true or false. 30 minutes, on your own. You pass with 24 correct (80%).'));
    const N = L12_PAPER.length, PASS = 24, LIMIT = 30 * 60000;
    const pane = h('div', { class: 'l12-pane' }), msg = h('p', { class: 'say' }), clock = h('span', { class: 'chip ltr l12-timer' });
    root.append(pane, msg);
    const tick = () => {
      const e = S.exam;
      if (!e || e.score != null) return;
      const left = LIMIT - (Date.now() - e.t0);
      clock.textContent = left > 0 ? '⏱ ' + l12Clock(left) : L('⏰ انتهى الوقت: أكمل بهدوء', '⏰ Time is up: finish calmly');
      clock.classList.toggle('l12-late', left <= 0);
    };
    const iv = setInterval(tick, 1000);
    ctx.off.push(() => clearInterval(iv));
    const intro = () => {
      pane.replaceChildren(h('div', { class: 'promises' }, [
        ['🧍', L('وحدك', 'On your own'), L('الأستاذ صامت. لا تلميح أثناء الورقة.', 'Your tutor stays silent. No hints during the paper.')],
        ['⏱', L('30 دقيقة', '30 minutes'), L('الساعة للتنظيم فقط. لا تخسر إذا تأخّرت.', 'The clock is only for pacing. You do not lose if you run over.')],
        ['🎯', L('24 من 30', '24 of 30'), L('تنجح بـ 80%. وكل خطأ يذهب إلى «قائمة الضعف» مع رقم درسه.', 'You pass with 80%. Every mistake goes on the weak list with its lesson number.')],
      ].map(r => h('div', { class: 'panel promise' }, h('i', {}, r[0]), h('b', {}, r[1]), h('span', {}, r[2])))),
      h('div', { class: 'row' }, h('button', { class: 'btn big l12-start', type: 'button', onclick: () => {
        S.exam = { r: 1, o: L12_ORDER.slice(), p: l12Perm(), a: [], t0: Date.now(), score: null, wrong: [], fx: [], best: null, pass: false };
        save(); Snd.play('win'); draw();
      } }, L('ابدأ الورقة 📝', 'Start the paper 📝'))));
    };
    /* one question at a time: tap an answer, then Next. Nothing is marked until the end */
    const paper = () => {
      const e = S.exam, i = e.a.length, q = L12_PAPER[e.o[i]];
      let sel = null;
      const bar = h('i'); bar.style.width = (i / N * 100) + '%';
      const go12 = h('button', { class: 'btn l12-go', type: 'button', disabled: true, onclick: () => {
        if (sel == null) return;
        e.a.push(sel); save(); Snd.play('click'); msg.textContent = '';
        if (e.a.length === N) mark(); else { paper(); l12Show(pane); }
      } }, i === N - 1 ? L('أنهِ الورقة وصحّحها ✓', 'Finish and mark ✓') : L('التالي ←', 'Next →'));
      /* the answers in this sitting's order; sel keeps the answer's own number, so the marking does not depend on the order */
      const picks = h('div', { class: 'l12-picks' }, e.p[e.o[i]].map(j => h('button', { class: 'l12-pick', type: 'button', onclick: e2 => {
        sel = j; picks.querySelectorAll('.l12-pick').forEach(b => b.classList.toggle('l12-sel', b === e2.currentTarget));
        go12.disabled = false; Snd.play('pick');
      } }, l12Opt(q.o[j][0], q.o[j][1]))));
      tick();
      pane.replaceChildren(
        h('div', { class: 'l12-ptop' }, h('b', {}, (e.r > 1 ? L(`الورقة ${e.r} · `, `Paper ${e.r} · `) : '') + L(`السؤال ${i + 1} من ${N}`, `Question ${i + 1} of ${N}`)), clock),
        h('div', { class: 'rtrack l12-track' }, bar),
        h('div', { class: 'panel l12-sheet' }, h('div', { class: 'kicker' }, q.o === L12_TF ? L('صح أو خطأ (true or false)', 'True or false (صح أو خطأ)') : L('اختيار من متعدد (multiple choice)', 'Multiple choice (اختيار من متعدد)')), l12Q(q.en, q.ar), picks),
        h('div', { class: 'row' }, go12),
        h('p', { class: 'hint center' }, L('اختر جواباً ثم اضغط «التالي». التصحيح في النهاية، مثل الامتحان الحقيقي.', 'Choose an answer, then press Next. The marking comes at the end, as in a real exam.')));
    };
    const mark = () => {
      const e = S.exam;
      e.score = e.a.reduce((s, v, j) => s + (v === L12_PAPER[e.o[j]].a ? 1 : 0), 0);
      e.wrong = e.o.filter((qi, j) => e.a[j] !== L12_PAPER[qi].a);
      e.fx = []; e.best = Math.max(e.best || 0, e.score);
      if (e.score >= PASS) e.pass = true;
      save();
      if (e.score >= PASS) { Snd.play('win'); FX.confetti(160); } else Snd.play('pick');
      draw(); l12Show(pane);
    };
    /* the marks, the weak list with each mistake's lesson number, and fixing the mistakes one by one */
    const result = () => {
      const e = S.exam, passed = e.score >= PASS, left = e.wrong.filter(qi => !e.fx.includes(qi));
      const score = h('div', { class: 'l12-score' + (passed ? ' l12-pass' : '') }, h('b', { dir: 'ltr' }, e.score + ' / ' + N),
        h('span', {}, passed ? L('نجحت في الورقة! ✓', 'You passed the paper! ✓') : L(`تحتاج ${PASS}. بقي لك ${PASS - e.score} فقط.`, `You need ${PASS}. Only ${PASS - e.score} to go.`)));
      const count = {};
      e.wrong.forEach(qi => { const l = L12_PAPER[qi].l; count[l] = (count[l] || 0) + 1; });
      const top = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 2);
      const weak = h('div', { class: 'panel l12-weak' }, h('h3', { class: 'col-title' }, l12Mix(L('قائمة الضعف `(weak list)`', 'The weak list `(قائمة الضعف)`'))),
        e.wrong.length ? e.wrong.map(qi => { const q = L12_PAPER[qi], ok = e.fx.includes(qi);
          return h('div', { class: 'l12-wrow' + (ok ? ' l12-okd' : '') }, h('span', { class: 'l12-les' }, L('الدرس ', 'Lesson ') + q.l), h('span', { class: 'l12-wq', dir: 'ltr' }, q.en), h('i', {}, ok ? '✓' : '✗')); })
          : h('p', { class: 'hint' }, L('القائمة فارغة: لا خطأ واحد! 🎉', 'The list is empty: not one mistake! 🎉')),
        top.length ? h('p', { class: 'l12-weakest' }, (top.length > 1 ? L('أضعف درسين: ', 'Your weakest lessons: ') : L('أضعف درس: ', 'Your weakest lesson: ')) + top.map(([l, c]) => L(`الدرس ${l} (${c})`, `lesson ${l} (${c})`)).join(L(' و', ' and '))
          + (top.length > 1 ? L('. راجعهما مع أستاذك.', '. Revise them with your tutor.') : L('. راجعه مع أستاذك.', '. Revise it with your tutor.'))) : null);
      const fix = h('div', { class: 'panel q-card l12-fix' });
      fix.style.alignSelf = 'center';
      if (left.length) {
        const qi = left[0], q = L12_PAPER[qi];
        fix.append(h('div', { class: 'kicker' }, L(`صحّح الخطأ ${e.fx.length + 1} من ${e.wrong.length} · الدرس ${q.l}`, `Fix mistake ${e.fx.length + 1} of ${e.wrong.length} · lesson ${q.l}`)), l12Q(q.en, q.ar),
          options(e.p[qi].map(j => [l12Opt(q.o[j][0], q.o[j][1]), j === q.a]), ok => {
            if (!ok) { say(msg, L(...q.why), 'no'); return; }
            e.fx.push(qi); save();
            say(msg, L('صحيح! اكتبه في دفترك: السؤال، والجواب الصحيح، وسطر واحد: لماذا.', 'Correct! Write it in your notebook: the question, the right answer, and one line of why.'), 'ok');
            l12Later(ctx, () => { draw(); l12Show(fix); }, 1500);
          }));
        fix.querySelector('.opts').classList.add('l12-stackopts');
      } else if (passed || e.pass) {
        fix.append(h('p', { class: 'q-text' }, L('🏆 نجحت في الامتحان التجريبي!', '🏆 You passed the mock exam!')),
          h('p', {}, e.wrong.length ? L('وصحّحت كل خطأ في قائمة الضعف. هذا ما يفعله الطالب الذكي قبل الامتحان الحقيقي.', 'And you fixed every mistake on the weak list. That is what a smart student does before the real exam.') : L('بلا خطأ واحد. أنت جاهز لهذه الأسئلة.', 'Without a single mistake. You are ready for these questions.')),
          h('button', { class: 'btn ghost', type: 'button', onclick: again }, L('↺ اجلس لورقة جديدة', '↺ Sit a new paper')));
      } else {
        fix.append(h('p', { class: 'q-text' }, L('صحّحت كل الأخطاء. الآن الورقة الثانية.', 'You fixed every mistake. Now the second paper.')),
          h('p', {}, L('الأسئلة نفسها، لكن بترتيب جديد وأجوبة مرتّبة من جديد: اقرأ كل جواب. إن تعبت فاجلس لها في بداية الدرس القادم: النجمة تنتظرك.', 'The same questions, but in a new order and with the answers moved around: read every answer. If you are tired, sit it at the start of next lesson: the star is waiting.')),
          h('button', { class: 'btn big l12-again', type: 'button', onclick: again }, L('اجلس للورقة الثانية 📝', 'Sit the second paper 📝')));
      }
      pane.replaceChildren(score, weak, fix);
      if (passed || e.pass) ctx.done(score);
      if (!msg.textContent) say(msg, passed ? L(`${e.score} من ${N}: نجحت! الآن صحّح ما في قائمة الضعف، فكل خطأ تصحّحه اليوم درجة يوم الامتحان.`, `${e.score} of ${N}: you passed! Now fix the weak list: every mistake you fix today is a mark on exam day.`)
        : L(`${e.score} من ${N}. هذا طبيعي في أول ورقة. صحّح كل خطأ في القائمة، ثم اجلس للورقة الثانية.`, `${e.score} of ${N}. That is normal for a first paper. Fix every mistake on the list, then sit the second paper.`), passed ? 'gold' : '');
    };
    const again = () => {
      const e = S.exam;
      Object.assign(e, { r: e.r + 1, o: shuffle(L12_ORDER), p: l12Perm(), a: [], t0: Date.now(), score: null, wrong: [], fx: [] });
      save(); msg.textContent = ''; Snd.play('win'); draw(); l12Show(pane);
    };
    /* a paper saved by an earlier build has no answer order yet: give it one (the saved answers are the answers' own numbers, so they still mark right) */
    if (S.exam && !S.exam.p) { S.exam.p = l12Perm(); save(); }
    const draw = () => { if (!S.exam) intro(); else if (S.exam.score == null) paper(); else result(); };
    draw();
  } });

/* ===== 13 · the English corner: the definition sentence ===== */
SCENES.push({ id: 'english', star: true, name: ['ركن الإنجليزية', 'The English corner'], mins: 8,
  notes: [
    ['القالب: X is a ___ that ___. الفراغ الأول نوع الشيء، والثاني ماذا يفعل.', 'The frame: X is a ___ that ___. The first blank is the kind of thing, the second is what it does.'],
    ['بعد كل جملة يقرؤها بصوت مسموع مرتين، ثم يكتبها في دفتره.', 'After each sentence he reads it aloud twice, then writes it in his notebook.'],
    ['ثلاث من هذه الجمل (RAM و a browser و malware) هي سؤال الكتابة في الواجب. لا بأس أن يكتبها من ذاكرته بكلماته.', 'Three of these sentences (RAM, a browser, malware) are the written question of the homework. It is fine if he writes them from memory in his own words.'],
  ],
  render(root, ctx) {
    head(root, this, L('جملة التعريف', 'The definition sentence'),
      [L('جملة واحدة تعرّف أيّ شيء: ', 'One sentence defines anything: '), h('bdi', { class: 'l12-en gold' }, 'X is a ___ that ___'), L('. ما نوعه؟ وماذا يفعل؟ اضغط القطع بالترتيب لتبني خمس جمل، واقرأ كل جملة بصوت مسموع.', '. What kind of thing is it? What does it do? Tap the pieces in order to build five sentences, and read each one aloud.')]);
    const SENT = [
      { s: 'RAM', t: ['is a', 'memory', 'that', 'holds the programs you have open now'], x: ['printer', 'answers requests'], ar: 'الرام ذاكرة تحمل البرامج المفتوحة الآن.' },
      { s: 'A server', t: ['is a', 'computer', 'that', 'answers requests'], x: ['memory', 'is made to harm'], ar: 'الخادم حاسوب يردّ على الطلبات.' },
      { s: 'A browser', t: ['is a', 'program', 'that', 'shows web pages'], x: ['computer', 'holds the programs you have open now'], ar: 'المتصفح برنامج يعرض صفحات الويب.' },
      { s: 'Malware', t: ['is a', 'program', 'that', 'is made to harm'], x: ['memory', 'shows web pages'], ar: 'البرمجيات الخبيثة برنامج صُنع ليؤذي.' },
      { s: 'An operating system', t: ['is a', 'program', 'that', 'runs the device'], x: ['printer', 'answers requests'], ar: 'نظام التشغيل برنامج يشغّل الجهاز.' },
    ];
    const POS = [
      ['ابدأ بـ is a، أي: «هو…».', 'Start with is a.'],
      ['الآن نوع الشيء: ذاكرة (memory)؟ حاسوب (computer)؟ برنامج (program)؟', 'Now the kind of thing: a memory? a computer? a program?'],
      ['ثم كلمة that (الذي) تربط النوع بعمله.', 'Then the word that, which joins the kind to what it does.'],
      ['وأخيراً: ماذا يفعل؟ اختر العمل الذي يناسبه.', 'Last: what does it do? Choose the job that fits it.'],
    ];
    const card = h('div', { class: 'panel q-card' }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    let k = 0;
    const show = () => {
      if (!ctx.alive) return;
      const S5 = SENT[k];
      let pos = 0;
      const sent = h('p', { class: 'l12-sent', dir: 'ltr' }), ar = h('p', { class: 'l12-qar', hidden: true }, S5.ar), nextRow = h('div', { class: 'row' });
      /* only the word just placed pops in; the full stop rides on the last word so it never wraps alone */
      const paint = () => sent.replaceChildren(h('b', { class: 'gold' }, S5.s), ...S5.t.map((t, j) => (j < pos ? h('span', { class: 'l12-put' + (j === pos - 1 ? ' l12-new' : '') }, t + (j === 3 ? '.' : '')) : h('span', { class: 'l12-blank' }, j === 0 ? 'is a' : j === 2 ? 'that' : '___'))));
      const tiles = h('div', { class: 'l12-tiles', dir: 'ltr' }, shuffle(S5.t.concat(S5.x)).map(t => h('button', { class: 'l12-tile', type: 'button', onclick: e => {
        const b = e.currentTarget;
        if (pos >= 4 || b.disabled) return;
        if (t !== S5.t[pos]) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(...POS[pos]), 'no'); return; }
        b.disabled = true; b.classList.add('l12-used'); pos++; Snd.play('good'); paint();
        if (pos < 4) { msg.textContent = ''; return; }
        sent.classList.add('l12-done'); ar.hidden = false; tiles.classList.add('l12-spent');
        say(msg, L('جملة صحيحة! اقرأها بصوت مسموع مرتين.', 'A correct sentence! Read it aloud twice.'), 'ok');
        if (k < SENT.length - 1) nextRow.replaceChildren(h('button', { class: 'btn l12-nexts', type: 'button', onclick: () => { k++; msg.textContent = ''; show(); } }, L('الجملة التالية ←', 'Next sentence →')));
        else { say(msg, L('خمس جمل تعريف بإنجليزية صحيحة. في الواجب تكتب ثلاثاً منها بيدك.', 'Five definition sentences in correct English. In the homework you write three of them by hand.'), 'gold'); ctx.done(sent); }
      } }, t)));
      paint();
      card.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + SENT.length), sent, ar, tiles, nextRow);
      replay(card, 'flip');
    };
    root.append(card, msg);
    show();
  } });

/* ===== 14 · dictionary, 15 · teach-back, 16 · finale ===== */
dictStation({ title: ['عشر كلمات للامتحان', 'Ten words for the exam'], terms: [
  ['multiple choice', 'اختيار من متعدد', 'تختار جواباً واحداً من عدّة أجوبة', 'You pick one answer from several'],
  ['true or false', 'صح أو خطأ', 'كلمة واحدة خاطئة تجعل الجملة خطأ', 'One wrong word makes the sentence false'],
  ['define', 'عرِّف', 'قل ما هو الشيء: X is a ___ that ___', 'Say what the thing is: X is a ___ that ___'],
  ['compare', 'قارن', 'الاثنان والفرق بينهما، بكلمة but', 'Both things and the difference, with but'],
  ['explain', 'اشرح', 'قل لماذا أو كيف، بكلمة because', 'Say why or how, with because'],
  ['give an example', 'اذكر مثالًا', 'اسم واحد يكفي', 'One name is enough'],
  ['abbreviation', 'اختصار', 'كلمة قصيرة، غالباً من الحروف الأولى، مثل CPU', 'A short word, usually from first letters, like CPU'],
  ['ROM', 'ذاكرة للقراءة فقط', 'تحفظ تعليمات تشغيل الجهاز ولا تُفرَّغ', 'Keeps the start-up instructions and is not emptied'],
  ['LAN', 'شبكة محلية', 'في بيت أو مبنى واحد', 'In one home or one building'],
  ['WAN', 'شبكة واسعة', 'بين المدن والدول، وأكبرها الإنترنت', 'Between cities and countries; the internet is the largest'],
] });

teachStation({
  qs: [
    [['كيف تقرأ سؤال امتحان بالإنجليزية؟ وماذا تفعل أولاً في سؤال الاختيار من متعدد `multiple choice`؟', 'How do you read an English exam question? And what do you do first in a `multiple choice` question?'],
      ['أضع خطّاً تحت كلمة الأمر مثل `define` أو `compare`، وخطّاً تحت كلمة الموضوع، وأجيب عن المطلوب فقط. وفي الاختيار من متعدد أشطب أولاً الجوابين الخاطئين بوضوح، ثم أختار من الاثنين الباقيين.', 'I underline the command word, such as `define` or `compare`, and the topic word, and I answer only what was asked. In multiple choice I first cross out the two clearly wrong answers, then choose between the two that are left.']],
    [['ما الفرق بين `RAM` و `ROM`؟ وما الفرق بين `LAN` و `WAN`؟', 'What is the difference between `RAM` and `ROM`? And between a `LAN` and a `WAN`?'],
      ['`RAM` تُفرَّغ حين تنقطع الكهرباء، و `ROM` تحفظ تعليمات تشغيل الجهاز ولا تُفرَّغ. و `LAN` شبكة في مكان واحد مثل بيت أو مبنى، و `WAN` تجمع أماكن بعيدة بين المدن والدول، وأكبرها الإنترنت.', '`RAM` is emptied when the power goes off; `ROM` keeps the start-up instructions and is not emptied. A `LAN` is a network in one place, such as a home or a building; a `WAN` joins places far apart, between cities and countries, and the internet is the largest.']],
  ],
  sents: ['I underline the command word.', 'ROM keeps the start-up instructions.', 'A LAN is a network in one place.'],
});

finaleStation({
  title: ['أنهيت الامتحان التجريبي يا مازن', 'You finished the mock exam, Mazen'],
  shape: ['هذه كوكبة اليوم: مربّع امتحان عليه علامة صح ☑. هكذا ستبدو ورقتك يوم الامتحان الحقيقي.', 'This is today’s constellation: an exam box with a tick ☑. That is how your paper will look on the real exam day.'],
  certK: ['✦ الدرس الثاني عشر: امتحان تجريبي في أساسيات التقنية ✦', '✦ Lesson twelve: mock exam, IT Fundamentals ✦'],
  cert: ['قرأ أسئلة الامتحان بالإنجليزية، وفتح أربعة عشر اختصاراً، وجلس لورقة من 30 سؤالاً.', 'read exam questions in English, opened fourteen abbreviations, and sat a 30-question paper.'],
  badges: () => (S.exam && S.exam.best != null ? ['📝 ' + L(`أفضل درجة: ${S.exam.best} من 30`, `Best score: ${S.exam.best} of 30`)] : []),
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['18 سؤالاً تحلّها على منصة مازن. تُصحَّح فوراً وترى درجتك من 26.', '18 questions you solve on Mazen’s platform. They are marked at once and you see your score out of 26.']],
    ['✍️', ['ثلاث جمل تعريف', 'Three definition sentences'], ['اكتب ثلاث جمل تعريف بالإنجليزية البسيطة على هذا الشكل: `X is a ___ that ___` ثم عرّف بها: `RAM` و `a browser` و `malware`. وهذا مثال يساعدك: `A server is a computer that answers requests`', 'Write three definition sentences in simple English in this form: `X is a ___ that ___`, and define with them: `RAM`, `a browser` and `malware`. An example to help you: `A server is a computer that answers requests`']],
    ['📷', ['عشرة أسئلة من عندك · على ورقة', 'Ten questions of your own · on paper'], ['على ورقة: اكتب عشرة أسئلة امتحان من عندك عن دروس أساسيات تقنية المعلومات (الدروس 2 و 3 و 4 و 6 و 7 و 8)، واكتب تحت كل سؤال إجابته. صوّر الورقة وارفع الصورة في السؤال الأخير.', 'On paper: write ten exam questions of your own about the IT Fundamentals lessons (lessons 2, 3, 4, 6, 7 and 8), and write the answer under each question. Photograph the sheet and upload the photo in the last question.']],
  ],
  next: ['في المرة القادمة: امتحان تجريبي في التفكير الحسابي (computational thinking).', 'Next time: a mock exam on Computational Thinking.'],
  notes: [
    ['نجمة الدرس الثاني عشر على المنصة تُمنح إذا نجح في الورقة (24 من 30 أو أكثر) وحده.', 'Star 12 on the platform is earned if he passed the paper (24 of 30 or more) on his own.'],
    ['إن لم ينجح بعد: قل له بخفّة إن النجمة تنتظره. الورقة الثانية في بداية الدرس القادم، بعد مراجعة قائمة الضعف.', 'If he has not passed yet: say lightly that the star is waiting. The second paper comes at the start of next lesson, after revising the weak list.'],
    ['من الخطة أيضاً: يعيد كتابة كل خطأ من قائمة الضعف صحيحاً في دفتره، مع سطر واحد يقول لماذا.', 'Also from the plan: he rewrites every mistake from the weak list correctly in his notebook, with one line of why.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس الثالث عشر.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 13.'],
  ],
});
