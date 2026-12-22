/* ===== 6 · operating systems ===== */
SCENES.push({ id: 'os', star: true, name: ['مدير الورشة', 'The workshop manager'], mins: 4,
  notes: [
    ['اسأله: جوالك ما نظامه؟ ودعه يريك أين يجد اسم النظام في الإعدادات.', 'Ask: which system is on your phone? Let him show you where the settings name it.'],
    ['معلومة تثير فضوله: أغلب خوادم مواقع العالم تعمل على Linux، وهو مجاني.', 'A fact that sparks curiosity: most of the world’s web servers run Linux, and it is free.'],
  ],
  render(root, ctx) {
    head(root, this, L('المدير له أسماء كثيرة', 'The manager has many names'), [L('نظام التشغيل ', 'The operating system '), h('b', { class: 'ltr gold' }, L('Operating System', 'نظام التشغيل')), L(' هو البرنامج الذي يشغّل كل البرامج الأخرى. هذه أشهر خمسة:', ' is the program that runs every other program. The five best known:')]);
    const OS = [['🪟', 'Windows', 'الكمبيوتر', 'Computers'], ['🍎', 'macOS', 'كمبيوتر أبل', 'Apple computers'], ['🐧', 'Linux', 'الكمبيوتر والخوادم', 'Computers and servers'], ['🤖', 'Android', 'الجوالات', 'Phones'], ['📱', 'iOS', 'الآيفون', 'iPhones']];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(h('div', { class: 'promises os5' }, OS.map(o => h('div', { class: 'panel promise' }, h('i', {}, o[0]), h('b', { class: 'ltr' }, o[1]), h('span', {}, L(o[2], o[3]))))), card, msg);
    runQuiz(ctx, card, msg, [
      { q: L('ما نظام تشغيل الآيفون؟', 'Which operating system runs an iPhone?'), opts: [['Android', false], ['iOS', true], ['Windows', false]] },
      { q: L('وجوال سامسونج؟', 'And a Samsung phone?'), opts: [['Android', true], ['iOS', false], ['macOS', false]] },
      { q: L('أغلب خوادم (Servers) مواقع الإنترنت تعمل على…', 'Most web servers on the internet run…'), opts: [['Linux', true], ['WhatsApp', false], ['Chrome', false]], ok: L('صحيح! Linux مجاني ومفتوح، وستقابله حين ترفع موقعك على الإنترنت.', 'Correct! Linux is free and open, and you will meet it when you put your site online.') },
      { q: L('أيّ واحد من هؤلاء ليس نظام تشغيل؟', 'Which of these is not an operating system?'), opts: [['Windows', false], ['Chrome', true], ['Linux', false]], ok: L('نعم: Chrome برنامج عادي يعمل فوق النظام.', 'Yes: Chrome is an ordinary program that runs on top of the system.'), no: L('هذا نظام تشغيل. ابحث عن البرنامج الذي يحتاج نظاماً ليعمل فوقه.', 'That is an operating system. Look for the program that needs a system to run on.') },
    ], (n, el) => { say(msg, L('كل برنامج تكتبه في حياتك سيعمل فوق واحد من هؤلاء المدراء.', 'Every program you ever write will run on top of one of these managers.'), 'gold'); ctx.done(el); });
  } });

/* ===== 7 · know the machine (inside the simulated computer) ===== */
SCENES.push({ id: 'mypc', star: true, name: ['اعرف الجهاز', 'Know the machine'], mins: 7,
  notes: [
    ['مازن ليس عنده كمبيوتر الآن، فالكمبيوتر هنا داخل الصفحة. لا تلمس الشاشة: قل له الطريق بالكلام فقط.', 'Mazen has no computer for now, so the computer here lives inside the page. Do not touch the screen: tell him the way in words only.'],
    ['ضغطة واحدة تحدّد الأيقونة، والضغطة الثانية تفتحها، مثل الكمبيوتر الحقيقي.', 'One tap selects an icon and the second tap opens it, like a real computer.'],
    ['اسأله: أيّهما الطاولة وأيّهما الدولاب؟ ولماذا الدولاب أكبر بكثير؟', 'Ask: which is the bench and which is the cupboard? Why is the cupboard so much bigger?'],
    ['حين يصير عنده كمبيوتر: يفتح الصفحتين نفسيهما فيه ويقرأ أرقامه هو.', 'When he gets a computer: he opens the same two pages on it and reads his own numbers.'],
  ],
  render(root, ctx) {
    head(root, this, L('كم مقاس هذه الورشة؟', 'How big is this workshop?'), L('هذا كمبيوتر تجريبي يعمل مثل الحقيقي. تجوّل فيه واعثر على ثلاثة أشياء: المعالج، والرام، وحجم القرص C.', 'This is a practice computer that behaves like a real one. Explore it and find three things: the processor, the RAM, and the size of drive C.'));
    const M = [0, 0], GOALS = [L('`Start` ← `Settings` ← `System` ← `About`', '`Start` → `Settings` → `System` → `About`'), L('`File Explorer` ← `This PC`', '`File Explorer` → `This PC`')];
    const en = t => h('span', { class: 'ltr' }, t);
    const QS = [
      { q: L('كم حجم طاولة هذا الجهاز (الرام RAM)؟', 'How big is this machine’s bench (RAM)?'), opts: [[en('8 GB'), true], [en('237 GB'), false], [en('64-bit'), false]], ok: L('نعم: سطر Installed RAM يقول 8 GB.', 'Yes: the Installed RAM line says 8 GB.'), no: L('ارجع إلى صفحة About واقرأ سطر Installed RAM.', 'Go back to the About page and read the Installed RAM line.') },
      { q: L('وكم حجم الدولاب (القرص C)؟', 'And how big is the cupboard (drive C)?'), opts: [[en('237 GB'), true], [en('142 GB'), false], [en('8 GB'), false]], ok: L('صحيح. 142 هي المساحة الفارغة فقط، والحجم كله 237.', 'Correct. 142 is only the free space; the full size is 237.'), no: L('افتح This PC واقرأ السطر تحت القرص C: الحجم هو الرقم بعد كلمة of.', 'Open This PC and read the line under drive C: the size is the number after the word “of”.') },
      { q: L('ما اسم النجّار (المعالج Processor)؟', 'What is the carpenter (the processor) called?'), opts: [[en('Intel Core i5'), true], [en('Windows 11 Home'), false], [en('MAZEN-PC'), false]], ok: L('نعم. Intel هي الشركة التي صنعته.', 'Yes. Intel is the company that made it.'), no: L('هذا ليس المعالج. اقرأ سطر Processor في صفحة About.', 'That is not the processor. Read the Processor line on the About page.') },
    ];
    const goals = h('ul', { class: 'missions' }), msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true }), viz = h('div', { class: 'panel pcviz', hidden: true });
    card.style.alignSelf = 'center';
    const bar = (w, c) => h('div', { class: 'rtrack' }, h('i', { style: `width:${w}%;background:var(--${c})` }));
    const finish = () => {
      viz.hidden = false;
      viz.replaceChildren(
        h('div', { class: 'pcrow' }, h('i', {}, '🧑‍🔧'), h('div', {}, h('b', {}, L('النجّار: المعالج (Processor)', 'The carpenter: the processor')), h('span', { class: 'ltr gold cpu' }, SIM.cpu))),
        h('div', { class: 'pcrow' }, h('i', {}, '🪵'), h('div', {}, h('b', {}, L('الطاولة: الرام ', 'The bench, RAM: '), en(SIM.ram + ' GB')), bar(SIM.ram / SIM.disk * 100, 'gold'))),
        h('div', { class: 'pcrow' }, h('i', {}, '🗄️'), h('div', {}, h('b', {}, L('الدولاب: التخزين ', 'The cupboard, storage: '), en(SIM.disk + ' GB')), bar(100, 'violet'))),
        h('p', { class: 'say gold' }, L(`الدولاب أكبر من الطاولة ${Math.round(SIM.disk / SIM.ram)} مرة. الدولاب يحفظ كل ما في الجهاز، والطاولة فقط لما تعمل عليه الآن.`, `The cupboard is ${Math.round(SIM.disk / SIM.ram)} times bigger than the bench. The cupboard keeps everything on the machine; the bench is only for what you are working on now.`)));
      say(msg, L('حين يصير عندك كمبيوتر، افتح الصفحتين نفسيهما فيه واقرأ أرقامه.', 'When you get a computer, open the same two pages on it and read its numbers.'), 'gold');
      ctx.done(viz);
    };
    const paint = () => goals.replaceChildren(...GOALS.map((g, k) => h('li', { class: M[k] ? 'ok' : '' }, rich(g))));
    const found = (k, ar, en2) => {
      if (M[k]) return;
      M[k] = 1; Snd.play('good'); say(msg, L(ar, en2), 'ok'); paint();
      if (M[0] && M[1]) { card.hidden = false; runQuiz(ctx, card, msg, QS, finish); }
    };
    const seeDisk = () => found(1, 'هذا هو الدولاب: القرص C. اقرأ حجمه كله، لا الفارغ فقط.', 'This is the cupboard: drive C. Read its full size, not only the free part.');
    const pc = simPC({ apps: [
      { id: 'settings', icon: '⚙️', en: 'Settings', ar: 'الإعدادات', make: () => simSettings(msg, page => (page === 'about' ? found(0, 'وصلت. اقرأ بصوت مسموع سطر Processor وسطر Installed RAM.', 'You made it. Read the Processor line and the Installed RAM line aloud.') : seeDisk())) },
      { id: 'files', icon: '📁', en: 'File Explorer', ar: 'مستكشف الملفات', bar: true, make: p => simFiles({ pc: p, msg, tree: TREE, at: HOME.concat('Desktop'), thisPC: true, nav: (path, atPC) => { if (atPC) seeDisk(); } }) },
    ].concat(SIM_EXTRA()) });
    root.append(goals, pc.el, msg, card, viz);
    paint();
  } });

/* ===== 8 · file extensions ===== */
SCENES.push({ id: 'ext', star: true, name: ['الامتداد', 'The extension'], mins: 6,
  notes: [
    ['اقرأ الامتداد بالإنجليزية حرفاً حرفاً: دوت جي بي جي، دوت إتش تي إم إل.', 'Read each extension aloud in English, letter by letter: dot J P G, dot H T M L.'],
    ['الجملة التي تبقى: الامتداد يقول للجهاز أيّ برنامج يفتح الملف.', 'The sentence that sticks: the extension tells the computer which program opens the file.'],
  ],
  render(root, ctx) {
    head(root, this, L('الحروف بعد النقطة تقول كل شيء', 'The letters after the dot say it all'), [L('كل ملف له اسم وامتداد ', 'Every file has a name and an extension '), h('b', { class: 'ltr gold' }, 'extension'), L('. انظر إلى الحروف الذهبية وقل: ما نوع هذا الملف؟', '. Look at the golden letters and say: what kind of file is this?')]);
    const KIND = { img: L('صورة', 'a picture'), med: L('صوت أو فيديو', 'sound or video'), doc: L('نص أو مستند', 'text or a document'), web: L('صفحة ويب', 'a web page') };
    sortGame(root, ctx, {
      file: true,
      bins: { img: ['صورة', 'Picture', '.jpg  .png', '.jpg  .png'], med: ['صوت وفيديو', 'Sound and video', '.mp3  .mp4', '.mp3  .mp4'], doc: ['نص ومستند', 'Text and documents', '.txt  .docx', '.txt  .docx'], web: ['صفحة ويب', 'Web page', '.html', '.html'] },
      items: [['🖼️', 'photo.jpg', '', 'img'], ['🖼️', 'logo.png', '', 'img'], ['🎵', 'song.mp3', '', 'med'], ['🎬', 'clip.mp4', '', 'med'], ['📝', 'notes.txt', '', 'doc'], ['📄', 'homework.docx', '', 'doc'], ['🌐', 'index.html', '', 'web'], ['🌐', 'about.html', '', 'web']],
      yes: it => L(`صحيح! ${it[1].slice(it[1].lastIndexOf('.'))} يعني ${KIND[it[3]]}.`, `Correct! ${it[1].slice(it[1].lastIndexOf('.'))} means ${KIND[it[3]]}.`),
      hint: () => L('انظر تحت كل صندوق: الامتدادات مكتوبة هناك.', 'Look under each box: the extensions are written there.'),
      end: (card, msg) => { say(msg, L('الامتداد يقول للجهاز أيّ برنامج يفتح الملف. وبعد قليل سترى ماذا يحدث حين نغيّره.', 'The extension tells the computer which program opens the file. In a moment you will see what happens when we change it.'), 'gold'); ctx.done(card); },
    });
  } });

/* ===== 9 · the rename trick ===== */
SCENES.push({ id: 'rename', star: true, name: ['خدعة الامتداد', 'The extension trick'], mins: 7,
  notes: [
    ['لا تشرح قبل أن يجرّب. دعه يفتح الملف، يغيّر الاسم، ويفتحه مرة ثانية. الدهشة هي الدرس.', 'Do not explain before he tries. Let him open the file, rename it and open it again. The surprise is the lesson.'],
    ['بعدها اسأل: ما الذي تغيّر داخل الملف؟ لا شيء. الامتداد فقط.', 'Then ask: what changed inside the file? Nothing. Only the extension.'],
    ['سيعيدها بعد قليل داخل الكمبيوتر التجريبي في محطة «ابنِ ورشتك».', 'He will redo it shortly inside the practice computer in the “Build your workshop” station.'],
  ],
  render(root, ctx) {
    head(root, this, L('ثلاثة حروف تغيّر كل شيء', 'Three letters change everything'), L('ملف واحد ومحتوى واحد. افتحه، ثم غيّر الامتداد وافتحه من جديد.', 'One file, one content. Open it, then change the extension and open it again.'));
    const M = [0, 0, 0], GOALS = [L('افتح `hello.txt`', 'Open `hello.txt`'), L('غيّر الاسم إلى `hello.html`', 'Rename it to `hello.html`'), L('افتحه مرة ثانية', 'Open it again')];
    const goals = h('ul', { class: 'missions' }), msg = h('p', { class: 'say' }), view = h('div', { class: 'viewslot' }), quiz = h('div', { class: 'film-quiz', hidden: true });
    const ext = () => { const n = name.value.trim().toLowerCase(), d = n.lastIndexOf('.'); return d > 0 ? n.slice(d + 1) : ''; };
    const isWeb = () => ext() === 'html' || ext() === 'htm';
    const ico = h('i', {}, '📄'), who = h('small', {});
    const paintFile = () => {
      ico.textContent = ext() === 'txt' ? '📄' : isWeb() ? '🌐' : '❓';
      who.textContent = ext() === 'txt' ? L('يفتحه: Notepad', 'Opens with: Notepad') : isWeb() ? L('يفتحه: المتصفح', 'Opens with: the browser') : L('لا يعرف الجهاز من يفتحه', 'The computer does not know what opens it');
      goals.replaceChildren(...GOALS.map((g, i) => h('li', { class: M[i] ? 'ok' : '' }, rich(g))));
    };
    const name = h('input', { class: 'field fname', type: 'text', value: 'hello.txt', dir: 'ltr', spellcheck: 'false', maxlength: 24, 'aria-label': L('اسم الملف', 'File name'), oninput: () => {
      view.replaceChildren();
      if (isWeb() && !M[1]) { M[1] = 1; Snd.play('good'); say(msg, L('تغيّرت الأيقونة! لم نلمس المحتوى. افتح الملف الآن.', 'The icon changed! We did not touch the content. Open the file now.'), 'gold'); }
      paintFile();
    } });
    const body = h('input', { class: 'field wide', type: 'text', value: '<h1>Mazen</h1>', dir: 'ltr', spellcheck: 'false', maxlength: 40, 'aria-label': L('محتوى الملف', 'File content'), oninput: () => view.replaceChildren() });
    const open = () => {
      Snd.play('pick');
      if (ext() === 'txt') {
        M[0] = 1;
        view.replaceChildren(h('div', { class: 'viewer' }, h('div', { class: 'viewer-bar' }, name.value.trim() + ' · Notepad'), h('pre', {}, body.value)));
        say(msg, L('Notepad يعرض الحروف كما هي، مع الأقواس. والآن غيّر `.txt` إلى `.html`.', 'Notepad shows the letters as they are, brackets included. Now change .txt to .html.').replace(/`/g, ''), 'ok');
      } else if (isWeb()) {
        view.replaceChildren(fakeBrowser('file:///C:/Users/Mazen/Desktop/' + name.value.trim(), miniPage(body.value)));
        if (M[1]) { M[2] = 1; FX.burst(...center(view), 30); }
        say(msg, L('المتصفح فهم الوسم <h1> وحوّله إلى عنوان كبير. الأقواس اختفت!', 'The browser understood the <h1> tag and turned it into a big heading. The brackets are gone!'), 'ok');
      } else {
        view.replaceChildren();
        say(msg, L(`الجهاز لا يعرف أيّ برنامج يفتح «.${ext() || '?'}». جرّب .txt أو .html`, `The computer does not know which program opens “.${ext() || '?'}”. Try .txt or .html`), 'no');
      }
      replay(view, 'flip'); paintFile();
      if (M.every(Boolean)) quiz.hidden = false;
    };
    quiz.append(h('p', { class: 'q-text' }, L('ما الذي تغيّر داخل الملف؟', 'What changed inside the file?')),
      options([[L('الكود تغيّر', 'The code changed'), false], [L('لا شيء. تغيّر الامتداد فقط', 'Nothing. Only the extension changed'), true], [L('الملف صار أكبر', 'The file got bigger'), false]], (ok, el) => {
        if (ok) { say(msg, L('بالضبط. الامتداد يقول للجهاز من يفتح الملف: Notepad يعرض النص كما هو، والمتصفح يفهم الوسوم.', 'Exactly. The extension tells the computer who opens the file: Notepad shows the text as it is, the browser understands the tags.'), 'ok'); ctx.done(el); }
        else say(msg, L('انظر إلى خانة المحتوى: هل تغيّر فيها حرف واحد؟', 'Look at the content box: did a single letter in it change?'), 'no');
      }));
    root.append(goals, h('div', { class: 'lab' },
      h('div', {},
        h('button', { class: 'bigfile', type: 'button', onclick: open }, ico, who, h('span', { class: 'hint' }, L('اضغط لتفتح الملف', 'Tap to open the file'))),
        h('label', {}, h('span', { class: 'lbl' }, L('اسم الملف (غيّره من هنا)', 'File name (change it here)')), name),
        h('label', {}, h('span', { class: 'lbl' }, L('ما بداخل الملف', 'What is inside the file')), body)),
      h('div', {}, view)), quiz, msg);
    paintFile();
  } });

/* ===== 10 · paths ===== */
const TREE = { Users: { Mazen: { Desktop: { 'mazen-code': { phase1: { 'hello.html': 0 }, site: { 'index.html': 0, 'about.html': 0 }, images: { 'stadium.jpg': 0, 'logo.png': 0 }, 'notes.md': 0 } }, Documents: { 'cv.docx': 0 }, Downloads: { 'movie.mp4': 0, 'setup.exe': 0 } } }, Windows: { 'explorer.exe': 0 }, 'Program Files': { Chrome: { 'chrome.exe': 0 } } };
const DIR_AR = { Users: 'المستخدمون', Desktop: 'سطح المكتب', Documents: 'المستندات', Downloads: 'التنزيلات', site: 'الموقع', images: 'الصور', 'Program Files': 'البرامج' };
SCENES.push({ id: 'path', star: true, name: ['المسار', 'The path'], mins: 6,
  notes: [
    ['اقرأ المسار معه كوصف طريق: من القرص C ادخل Users ثم Mazen ثم…', 'Read the path with him like directions: from drive C go into Users, then Mazen, then…'],
    ['الشرطة المائلة \\ في ويندوز تفصل بين المجلدات. في مواقع الويب سيراها هكذا / وهذا درس قادم.', 'The backslash \\ separates folders in Windows. On websites he will see / instead, which is a later lesson.'],
  ],
  render(root, ctx) {
    head(root, this, L('كل ملف له عنوان', 'Every file has an address'), [L('المسار ', 'A path '), h('b', { class: 'ltr gold' }, L('Path', 'المسار')), L(' هو عنوان الملف خطوة خطوة. ادخل المجلدات حتى تصل، وراقب العنوان وهو يُكتب.', ' is the address of a file, step by step. Walk into the folders until you arrive, and watch the address being written.')]);
    const GOALS = [['index.html', 'صفحة موقعك الرئيسية', 'your site’s main page'], ['stadium.jpg', 'صورة الملعب', 'the stadium picture'], ['movie.mp4', 'فيلم نزّلته من الإنترنت', 'a film you downloaded']];
    let g = 0, cur = [];
    const mission = h('p', { class: 'mission' }), addr = h('div', { class: 'addr' }), list = h('div', { class: 'files' }), msg = h('p', { class: 'say' });
    const up = h('button', { class: 'btn ghost', type: 'button', onclick: () => { cur.pop(); Snd.play('click'); paint(); } }, L('⬆ مجلد للأعلى', '⬆ Up one folder'));
    const pathOf = extra => 'C:\\' + cur.concat(extra || []).join('\\');
    const paint = () => {
      const here = cur.reduce((n, k) => n[k], TREE), done = g >= GOALS.length;
      mission.replaceChildren(...(done ? [L('وصلت إلى الملفات الثلاثة ✓', 'You reached all three files ✓')] : [L(`المهمة ${g + 1} من 3: اوصل إلى ${GOALS[g][1]} `, `Mission ${g + 1} of 3: reach ${GOALS[g][2]} `), h('code', { class: 'kb' }, GOALS[g][0])]));
      addr.replaceChildren('C:\\', ...cur.flatMap((c, i) => [h('b', {}, c), i < cur.length - 1 ? '\\' : '']));
      up.disabled = !cur.length;
      const names = Object.keys(here).sort((a, b) => (here[a] === 0) - (here[b] === 0));
      list.replaceChildren(...names.map(n => here[n] === 0
        ? h('button', { class: 'fico', type: 'button', onclick: e => {
          if (done) return;
          if (n !== GOALS[g][0]) { Snd.play('bad'); replay(e.currentTarget, 'shake'); say(msg, L('ليس هذا الملف. اقرأ المهمة مرة ثانية.', 'Not this file. Read the mission again.'), 'no'); return; }
          const full = pathOf(n); g++; Snd.play('good'); FX.burst(...center(e.currentTarget), 20);
          say(msg, L('وصلت! عنوانه الكامل: ', 'You made it! Its full address: '), 'ok'); msg.append(h('code', { class: 'kb' }, full));
          if (g === GOALS.length) ctx.done(e.currentTarget); else cur = [];
          paint();
        } }, h('i', {}, '📄'), h('span', { class: 'ltr' }, n))
        : h('button', { class: 'fico dir', type: 'button', onclick: () => { cur.push(n); Snd.play('click'); paint(); } }, h('i', {}, '📁'), h('span', { class: 'ltr' }, n), S.lang === 'ar' && DIR_AR[n] && h('small', {}, DIR_AR[n]))));
    };
    root.append(mission, h('div', { class: 'explorer' }, h('div', { class: 'row between' }, addr, up), h('div', { class: 'desk' }, list)), msg);
    paint();
  } });

/* ===== 11 · good names, bad names ===== */
SCENES.push({ id: 'names', star: true, name: ['اسم مبرمج', 'A programmer’s name'], mins: 5,
  notes: [
    ['بعد كل بطاقة اسأله «لماذا؟» قبل أن يظهر السبب.', 'After each card ask “why?” before the reason shows.'],
    ['السبب العملي: المسافات والحروف العربية تكسر الروابط في صفحات الويب. سيراها بعينه في الدرس 7.', 'The practical reason: spaces and Arabic letters break links in web pages. He will see it himself in lesson 7.'],
  ],
  render(root, ctx) {
    head(root, this, L('اسم مبرمج… أم اسم فوضى؟', 'A programmer’s name… or a messy one?'), L('احكم على كل اسم ملف: هل يصلح لمشروع برمجة؟', 'Judge each file name: is it fit for a programming project?'));
    const N = [
      ['صورة جديدة (2).png', false, 'حروف عربية ومسافات وأقواس: تكسر الروابط في صفحات الويب.', 'Arabic letters, spaces and brackets: they break links in web pages.'],
      ['team-logo.png', true, 'إنجليزي، حروف صغيرة، شرطة بدل المسافة، والاسم يقول ما بداخله.', 'English, small letters, a dash instead of a space, and the name says what is inside.'],
      ['IMG_2231.jpg', false, 'لا يقول ما بداخله. بعد شهر لن تعرف ما هذه الصورة.', 'It does not say what is inside. In a month you will not know what this picture is.'],
      ['My Photo.JPG', false, 'فيه مسافة وحروف كبيرة. اكتبه هكذا: my-photo.jpg', 'It has a space and capital letters. Write it like this: my-photo.jpg'],
      ['stadium.jpg', true, 'قصير وواضح: صورة الملعب.', 'Short and clear: the stadium picture.'],
      ['final final2.html', false, 'مسافة، ولا يقول ما هذه الصفحة. أيّ «final»؟', 'A space, and it does not say what the page is. Which “final”?'],
      ['about.html', true, 'صفحة «عن الموقع». كل مبرمج في العالم يفهمها.', 'The “about” page. Every programmer in the world understands it.'],
      ['lesson-02-homework.txt', true, 'هذا الاسم هو الذي أنقذك في السباق.', 'This is the name that saved you in the race.'],
    ];
    const RULES = [L('حروف إنجليزية', 'English letters'), L('حروف صغيرة', 'Small letters'), L('بلا مسافات: استخدم -', 'No spaces: use -'), L('الاسم يقول ما بداخله', 'The name says what is inside')];
    let k = 0, score = 0;
    const card = h('div', { class: 'myth' });
    card.style.alignSelf = 'center';
    const show = () => {
      if (k === N.length) {
        card.className = 'myth t';
        card.replaceChildren(h('div', { class: 'badge' }, '🏷️'), h('p', { class: 'q-text' }, L(`${score} من ${N.length} صحيحة. قواعد المبرمج أربع:`, `${score} of ${N.length} right. A programmer’s four rules:`)), h('div', { class: 'w-promise' }, RULES.map(r => h('span', { class: 'chip' }, r))));
        Snd.play('win'); ctx.done(card); return;
      }
      card.className = 'myth';
      card.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + N.length), h('q', { class: 'fn', dir: 'auto' }, N[k][0]),
        h('div', { class: 'row' }, h('button', { class: 'btn ghost myth-t', type: 'button', onclick: () => answer(true) }, L('👍 اسم جيد', '👍 Good name')), h('button', { class: 'btn ghost myth-f', type: 'button', onclick: () => answer(false) }, L('👎 اسم سيّئ', '👎 Bad name'))));
      replay(card, 'flip');
    };
    const answer = v => {
      const it = N[k], right = v === it[1];
      if (right) score++;
      Snd.play(right ? 'good' : 'bad');
      card.className = 'myth ' + (it[1] ? 't' : 'f');
      card.replaceChildren(h('q', { class: 'fn', dir: 'auto' }, it[0]),
        h('div', { class: 'verdict' }, (right ? '✓ ' : '✗ ') + (it[1] ? L('اسم جيد', 'A good name') : L('اسم سيّئ', 'A bad name'))),
        h('p', {}, h('bdi', {}, L(it[2], it[3]))),
        h('button', { class: 'btn', type: 'button', onclick: () => { k++; show(); } }, L('التالي', 'Next')));
    };
    root.append(card);
    show();
  } });
