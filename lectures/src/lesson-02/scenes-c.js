/* ===== 12 · build the workshop (inside the simulated computer) ===== */
SCENES.push({ id: 'build', star: true, name: ['ابنِ ورشتك', 'Build your workshop'], mins: 20,
  notes: [
    ['كل شيء هنا داخل الكمبيوتر التجريبي. لا تلمس الشاشة: هو من يضغط ويكتب الأسماء.', 'Everything here happens inside the practice computer. Do not touch the screen: he taps and types the names.'],
    ['الأسماء بحروف صغيرة وبلا مسافات. إن كتب Phase1 فدعه يرى التنبيه ويصلحه بـ Rename.', 'Names are in small letters with no spaces. If he types Phase1, let him see the warning and fix it with Rename.'],
    ['إن غيّر الاسم إلى hello.html قبل أن يكتب الكود: يعيده إلى .txt، يكتب، يحفظ، ثم يغيّره من جديد. هذا أول bug له، فسمِّه كذلك.', 'If he renames to hello.html before writing the code: he renames back to .txt, types, saves, then renames again. That is his first bug, so call it one.'],
    ['حين يصير عنده كمبيوتر: يبني المجلدات نفسها فيه، ومعها phase2 إلى phase10. نصف ساعة تكفي.', 'When he gets a computer: he builds the same folders on it, plus phase2 to phase10. Half an hour is enough.'],
  ],
  render(root, ctx) {
    head(root, this, L('ابنِ ورشتك بيدك', 'Build your workshop by hand'), L('هذا كمبيوتر تجريبي يعمل مثل الحقيقي. افتح مستكشف الملفات وابنِ مجلدات الدبلوم خطوة خطوة.', 'This is a practice computer that behaves like a real one. Open File Explorer and build your diploma folders step by step.'));
    const DESK = HOME.concat('Desktop'), tree = JSON.parse(JSON.stringify(TREE));
    const desk = tree.Users.Mazen.Desktop = S.fs || (S.fs = {});
    const WANT = ['mazen-code', 'phase1', 'site', 'images', 'notes.md', 'bug-jar.md', 'hello.txt', 'hello.html'];
    const CODE = /<h1>[^<]+<\/h1>/i;
    const TASKS = [
      L('افتح `File Explorer` 📁 ثم `New` ← `Folder` وسمِّه `mazen-code`', 'Open `File Explorer` 📁, then `New` → `Folder`, and name it `mazen-code`'),
      L('ادخله بضغطتين واصنع ثلاثة مجلدات: `phase1` و `site` و `images`', 'Go inside with two taps and make three folders: `phase1`, `site` and `images`'),
      L('واصنع ملفين: `New` ← `Text Document` بالاسمين `notes.md` و `bug-jar.md`', 'And make two files: `New` → `Text Document`, named `notes.md` and `bug-jar.md`'),
      L('ادخل `phase1` واصنع `hello.txt`، افتحه واكتب `<h1>Mazen</h1>` ثم `Save`', 'Go into `phase1`, make `hello.txt`, open it, type `<h1>Mazen</h1>`, then `Save`'),
      L('أغلق Notepad، حدّد الملف، ثم `Rename`: غيّر اسمه إلى `hello.html`', 'Close Notepad, select the file, then `Rename`: change its name to `hello.html`'),
      L('افتح `hello.html` بضغطتين وانظر ماذا تغيّر', 'Open `hello.html` with two taps and see what changed'),
    ];
    let seen = !!S.done.build, count = -1, asked = null;
    const msg = h('p', { class: 'say' }), steps = h('div', { class: 'steps way' });
    const state = () => {
      const mc = desk['mazen-code'], p1 = isDir(mc) && mc.phase1, hello = isDir(p1) && Object.keys(p1).find(k => /^hello\.(txt|html)$/.test(k));
      const st = [isDir(mc), isDir(mc) && ['phase1', 'site', 'images'].every(n => isDir(mc[n])), isDir(mc) && ['notes.md', 'bug-jar.md'].every(n => n in mc && !isDir(mc[n])),
        !!hello && CODE.test(p1[hello]), isDir(p1) && 'hello.html' in p1 && !isDir(p1['hello.html'])];
      return st.concat(st[3] && st[4] && seen);
    };
    const paint = () => {
      const st = state(), cur = st.indexOf(false), n = st.filter(Boolean).length;
      steps.replaceChildren(...TASKS.map((t, i) => h('div', { class: 'step chk' + (st[i] ? ' okd' : i === cur ? ' run' : '') }, h('span', { class: 'tick' }), h('span', {}, rich(t)))));
      if (count >= 0 && n > count) Snd.play('good');
      if (cur < 0 && count < TASKS.length) {
        if (count >= 0) say(msg, L('ورشتك مبنية، وفتحت أول صفحة ويب بيدك. كل ما ستبنيه في هذا الدبلوم سيسكن في مجلد كهذا.', 'Your workshop is built, and you opened your first web page yourself. Everything you build in this diploma will live in a folder like this.'), 'gold');
        ctx.done(pc.el);
      }
      count = n;
    };
    const F = { msg, tree, edit: true,
      changed(name) {
        save();
        const low = (name || '').toLowerCase().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)), fix = WANT.find(w => w === low.replace(/\s+/g, '') || w === low.replace(/\s+/g, '-'));
        if (fix && fix !== name) {
          if (/[٠-٩]/.test(name)) say(msg, L('اكتب الأرقام بالإنجليزية، مثل 1 لا ١. حدّده واضغط Rename واكتب: ', 'Write the digits in English, like 1, not ١. Select it, press Rename and type: '), 'no');
          else say(msg, L('قاعدة المبرمج: حروف صغيرة وبلا مسافات. حدّده واضغط Rename واكتب: ', 'A programmer’s rule: small letters and no spaces. Select it, press Rename and type: '), 'no');
          msg.append(h('code', { class: 'kb' }, fix)); asked = fix;
        } else if (name && name === asked) { asked = null; msg.textContent = ''; msg.className = 'say'; }   // fixed: the hint must not stay on screen
        paint();
      },
      opened(name, text) {
        if (name !== 'hello.html') return;
        if (CODE.test(text)) { seen = true; say(msg, L('المتصفح فهم الوسم <h1> وحوّله إلى عنوان كبير. المحتوى نفسه، والامتداد فقط تغيّر.', 'The browser understood the <h1> tag and turned it into a big heading. Same content; only the extension changed.'), 'ok'); }
        else say(msg, L('الصفحة بلا عنوان كبير لأن الكود ناقص. أعد الاسم إلى hello.txt، اكتب الكود واحفظ، ثم غيّره من جديد.', 'The page has no big heading because the code is missing. Rename it back to hello.txt, type the code and save, then rename it again.'), 'no');
        paint();
      } };
    const explorer = at => simFiles(Object.assign({ at }, F));
    const pc = F.pc = simPC({
      apps: [{ id: 'files', icon: '📁', en: 'File Explorer', ar: 'مستكشف الملفات', bar: true, make: () => explorer(DESK) }].concat(SIM_EXTRA()),
      desk: () => Object.keys(desk).map(n => ({ name: n, icon: isDir(desk[n]) ? '📁' : FICON[extOf(n)] || '📄', open: () => (isDir(desk[n]) ? pc.win('files', '📁', 'File Explorer', explorer(DESK.concat(n))) : simOpenFile(F, desk, n, DESK)) })),
    });
    root.append(h('div', { class: 'lab simlab' }, h('div', {}, steps), h('div', {}, pc.el, msg)),
      h('div', { class: 'row' }, h('button', { class: 'btn ghost', type: 'button', onclick: () => { Object.keys(desk).forEach(k => delete desk[k]); save(); go(S.i); } }, L('🧹 امسح الورشة وابدأ من جديد', '🧹 Wipe the workshop and start again'))));
    paint();
  } });

/* ===== 13 · VS Code and Live Server (inside the simulated computer) ===== */
SCENES.push({ id: 'live', star: true, name: ['محرّر الأكواد', 'The code editor'], mins: 12,
  notes: [
    ['هذا VS Code داخل الكمبيوتر التجريبي. الأزرار في الأماكن نفسها التي سيجدها في البرنامج الحقيقي.', 'This is VS Code inside the practice computer. The buttons sit where he will find them in the real program.'],
    ['بعد Go Live: دعه يكتب ولا يحفظ، وانتظر حتى يسأل هو: لماذا لم تتغيّر الصفحة؟', 'After Go Live: let him type without saving, and wait until he asks: why did the page not change?'],
    ['بلا لوحة مفاتيح يحفظ من File ثم Save. قل له: على الكمبيوتر هذا هو Ctrl+S.', 'Without a keyboard he saves from File, then Save. Tell him: on a computer this is Ctrl+S.'],
    ['حين يصير عنده كمبيوتر: يثبّت VS Code و Live Server بالخطوات نفسها. إن لم تظهر «Open with Live Server» فقد فتح ملفاً واحداً لا المجلد.', 'When he gets a computer: he installs VS Code and Live Server with the same steps. If “Open with Live Server” is missing, he opened one file, not the folder.'],
  ],
  render(root, ctx) {
    head(root, this, L('اكتب، احفظ، وشاهد', 'Type, save, watch'), [L('محرّر الأكواد ', 'A code editor '), h('b', { class: 'ltr gold' }, L('Editor', 'محرّر الأكواد')), L(' هو البرنامج الذي نكتب فيه الكود. أشهرها VS Code، وهذا هو داخل الكمبيوتر التجريبي: جهّزه خطوة خطوة.', ' is the program we write code in. The best known is VS Code, and here it is inside the practice computer: set it up step by step.')]);
    const files = { 'hello.html': '<h1>Mazen</h1>', 'notes.md': 'My dictionary', 'bug-jar.md': 'Bugs I have fixed: 0' };
    const M = [0, 0, 0, 0, 0];
    let saves = 0;
    const goals = h('ul', { class: 'missions' }), msg = h('p', { class: 'say' }), prev = h('div', {});
    const paint = () => {
      const GOALS = [L('افتح `VS Code`', 'Open `VS Code`'), L('`File` ← `Open Folder` ← `mazen-code`', '`File` → `Open Folder` → `mazen-code`'), L('`Extensions` 🧩 ← `Live Server` ← `Install`', '`Extensions` 🧩 → `Live Server` → `Install`'),
        L('افتح `hello.html` ثم اضغط `Go Live`', 'Open `hello.html`, then press `Go Live`'), L(`غيّر النص واحفظ: ${Math.min(saves, 3)} من 3`, `Change the text and save: ${Math.min(saves, 3)} of 3`)];
      goals.replaceChildren(...GOALS.map((g, i) => h('li', { class: M[i] ? 'ok' : '' }, rich(g))));
      prev.replaceChildren(M[3] ? fakeBrowser('http://127.0.0.1:5500/phase1/hello.html', miniPage(files['hello.html'])) : h('div', { class: 'panel waitlive' }, h('i', {}, '🌐'), h('span', { class: 'hint' }, L('المتصفح يظهر هنا بعد Go Live', 'The browser appears here after Go Live'))));
    };
    const code = simCode({ msg, files, on(ev, name) {
      if (ev === 'folder') { M[1] = 1; say(msg, L('هذه ورشتك داخل VS Code: المجلدات والملفات نفسها على اليسار.', 'This is your workshop inside VS Code: the same folders and files, on the left.'), 'ok'); }
      else if (ev === 'ext') { M[2] = 1; say(msg, L('تم التثبيت. انظر إلى أسفل النافذة: ظهر زر Go Live.', 'Installed. Look at the bottom of the window: a Go Live button appeared.'), 'ok'); }
      else if (ev === 'live') { M[3] = 1; say(msg, L('Live Server فتح صفحتك في المتصفح. الآن غيّر كلمة Mazen إلى اسمك الكامل.', 'Live Server opened your page in the browser. Now change the word Mazen to your full name.'), 'ok'); }
      else if (ev === 'dirty') { if (M[3] && name === 'hello.html') say(msg, L('المتصفح لم يتغيّر… لأنك لم تحفظ بعد. اضغط Ctrl+S، أو File ثم Save.', 'The browser did not change… because you have not saved yet. Press Ctrl+S, or File then Save.'), 'no'); return; }
      else if (ev === 'save' && M[3] && name === 'hello.html') {
        saves++;
        if (saves < 3) say(msg, L('حُفظ، والمتصفح تحدّث وحده. هذا ما يفعله Live Server. غيّر النص مرة أخرى.', 'Saved, and the browser updated by itself. That is what Live Server does. Change the text again.'), 'ok');
        else if (!M[4]) { M[4] = 1; say(msg, L('أنت الآن تعمل كما يعمل المبرمجون: محرّر، حفظ، ومتصفح يتحدّث وحده.', 'You now work the way programmers work: an editor, a save, and a browser that updates by itself.'), 'gold'); }
      }
      paint();
      if (ev === 'save' || ev === 'live') replay(prev, 'flip');
      if (M[4]) ctx.done(prev);
    } });
    onKey(ctx, e => { if (isSave(e)) { e.preventDefault(); code.save(); } });
    const pc = simPC({ apps: [{ id: 'vscode', icon: '🧑‍💻', en: 'VS Code', ar: 'محرّر الأكواد', desk: true, bar: true, make: () => { M[0] = 1; paint(); return code.el; } }].concat(SIM_EXTRA()) });
    pc.el.classList.add('short');
    root.append(goals, h('div', { class: 'lab' }, h('div', {}, pc.el), h('div', {}, prev)), msg);
    paint();
    extras(root, ['vscode', 'live']);
  } });

/* ===== 14 · the shortcut race ===== */
const KEYS = [['KeyS', 'S', 'احفظ', 'Save'], ['KeyZ', 'Z', 'تراجع', 'Undo'], ['KeyC', 'C', 'انسخ', 'Copy'], ['KeyV', 'V', 'الصق', 'Paste'], ['KeyA', 'A', 'حدّد الكل', 'Select all']];
SCENES.push({ id: 'keys', star: true, name: ['سباق الاختصارات', 'The shortcut race'], mins: 6,
  notes: [
    ['في الجولة الأولى المعاني مكتوبة تحت الأزرار. في الثانية والثالثة تختفي.', 'In round one the meanings are written under the keys. In rounds two and three they disappear.'],
    ['أضف أنت اختصاراً سادساً بالكلام: «بدّل النافذة» = Alt + Tab. المتصفح لا يستطيع التقاطه، فجرّباه خارج الصفحة.', 'Add a sixth shortcut yourself, aloud: “switch window” = Alt + Tab. The browser cannot capture it, so try it outside the page.'],
    ['بلا لوحة مفاتيح يضغط الأزرار المرسومة. المهم أن يحفظ أيّ حرف لأيّ فعل؛ سرعة الأصابع تأتي حين يصير عنده كمبيوتر.', 'Without a keyboard he taps the drawn keys. What matters is knowing which letter does what; finger speed comes when he has a computer.'],
  ],
  render(root, ctx) {
    head(root, this, L('يداك أسرع من الفأرة', 'Your hands are faster than the mouse'), L('أقول لك الفعل بالعربية، وأنت تضغط الاختصار: على لوحة المفاتيح، أو على الأزرار المرسومة هنا. ثلاث جولات، كل واحدة أسرع.', 'I say the action, you press the shortcut: on a keyboard, or on the keys drawn here. Three rounds, each one faster.'));
    let q = [], t0 = 0, active = false;
    const times = [];
    const big = h('div', { class: 'keyprompt' }, '⌨️'), left = h('p', { class: 'mission' }), msg = h('p', { class: 'say' }), log = h('div', { class: 'w-promise' });
    const pad = h('div', { class: 'row keypad' });
    const paintPad = () => pad.replaceChildren(...KEYS.map(k => h('button', { class: 'keycap', type: 'button', onclick: () => press(k[0]) }, 'Ctrl + ' + k[1], times.length === 0 && h('small', {}, L(k[2], k[3])))));
    const go1 = h('button', { class: 'btn big', type: 'button', onclick: () => startRound() }, L('ابدأ الجولة 1', 'Start round 1'));
    const next = () => {
      if (!q.length) {
        active = false; times.push((performance.now() - t0) / 1000); Snd.play('win');
        const n = times.length, best = Math.min(...times);
        log.replaceChildren(...times.map((t, i) => h('span', { class: 'chip' + (t === best ? ' best' : '') }, L(`الجولة ${i + 1}: ${t.toFixed(1)} ث`, `Round ${i + 1}: ${t.toFixed(1)} s`))));
        big.textContent = n < 3 ? '⏱ ' + times[n - 1].toFixed(1) : '🏁';
        left.textContent = '';
        if (n < 3) { go1.textContent = L(`ابدأ الجولة ${n + 1} (بلا تلميح)`, `Start round ${n + 1} (no hints)`); go1.hidden = false; say(msg, L('هل تستطيع أسرع؟', 'Can you go faster?'), 'gold'); }
        else { S.keys = +best.toFixed(1); save(); say(msg, L(`أفضل وقت: ${best.toFixed(1)} ثانية. هذه الاختصارات الخمسة ستضغطها آلاف المرات في هذا الدبلوم.`, `Best time: ${best.toFixed(1)} seconds. You will press these five shortcuts thousands of times in this diploma.`), 'ok'); ctx.done(big); }
        paintPad(); return;
      }
      big.textContent = L(q[0][2], q[0][3]); replay(big, 'morph');
      left.textContent = L(`بقي ${q.length}`, `${q.length} left`);
    };
    const startRound = () => { go1.hidden = true; msg.textContent = ''; q = shuffle(KEYS); t0 = performance.now(); active = true; Snd.play('pick'); paintPad(); next(); };
    const press = code => {
      if (!active) return;
      if (code === q[0][0]) { Snd.play('good'); const [x, y] = center(big); floatEmoji(x, y, '✓'); q.shift(); next(); }
      else { Snd.play('bad'); replay(big, 'shake'); }
    };
    onKey(ctx, e => { if (active && (e.ctrlKey || e.metaKey) && /^Key[SZCVA]$/.test(e.code)) { e.preventDefault(); press(e.code); } });
    root.append(big, left, pad, h('div', { class: 'row' }, go1), log, msg);
    paintPad();
    extras(root, ['typing']);
  } });

/* ===== 15 · today's dictionary ===== */
const TERMS = [
  ['hardware', 'العتاد', 'كل ما تلمسه بيدك', 'Everything you can touch'],
  ['software', 'البرمجيات', 'البرامج، لا تُلمس', 'Programs; you cannot touch them'],
  ['operating system', 'نظام التشغيل', 'المدير بين البرامج والجهاز', 'The manager between programs and the machine'],
  ['processor (CPU)', 'المعالج', 'النجّار الذي يحسب', 'The carpenter who calculates'],
  ['memory (RAM)', 'الذاكرة المؤقتة', 'طاولة الشغل', 'The workbench'],
  ['storage', 'التخزين', 'الدولاب الذي يحفظ', 'The cupboard that keeps'],
  ['file', 'ملف', 'ورقة واحدة', 'A single sheet'],
  ['folder', 'مجلد', 'يجمع الأوراق', 'Holds the sheets together'],
  ['extension', 'امتداد الملف', 'الحروف بعد النقطة', 'The letters after the dot'],
  ['path', 'مسار', 'عنوان الملف خطوة خطوة', 'The address of a file, step by step'],
  ['editor', 'محرّر الأكواد', 'البرنامج الذي نكتب فيه الكود', 'The program we write code in'],
];
SCENES.push({ id: 'dict', star: true, name: ['قاموس اليوم', 'Today’s dictionary'], mins: 6,
  notes: [
    ['يقرأ الكلمة الإنجليزية بصوت مسموع قبل أن يختار. النطق جزء من التمرين.', 'He reads the English word aloud before choosing. Saying it is part of the practice.'],
    ['بعد الجدول: ينقل الكلمات الإحدى عشرة إلى دفتره بخط يده. حين يصير عنده كمبيوتر ينقلها إلى notes.md.', 'After the table: he copies the eleven words into his notebook by hand. When he has a computer he moves them into notes.md.'],
  ],
  render(root, ctx) {
    head(root, this, L('إحدى عشرة كلمة صارت لك', 'Eleven words are now yours'), L('اقرأ الكلمة الإنجليزية بصوت مسموع، ثم اختر معناها.', 'Read the English word aloud, then choose its meaning.'));
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' }), table = h('div', { class: 'terms', hidden: true }, TERMS.map(t => h('div', { class: 'term' }, h('b', {}, t[0]), h('span', {}, t[1]), h('small', {}, L(t[2], t[3])))));
    card.style.alignSelf = 'center';
    const qs = shuffle(TERMS).map(t => ({
      q: h('span', { class: 'bigen' }, t[0]),
      opts: [[t[1], true]].concat(shuffle(TERMS.filter(x => x !== t)).slice(0, 2).map(x => [x[1], false])),
      ok: t[1] + ' = ' + t[0] + ' · ' + L(t[2], t[3]),
    }));
    root.append(card, msg, table);
    runQuiz(ctx, card, msg, qs, (n, el) => {
      table.hidden = false;
      say(msg, L('هذا قاموسك. انقله الآن إلى دفترك بخط يدك.', 'This is your dictionary. Copy it into your notebook by hand now.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 16 · teach-back ===== */
SCENES.push({ id: 'teach', star: true, name: ['اشرحها أنت', 'You explain it'], mins: 5,
  notes: [
    ['لا تحذف هذه المحطة أبداً، حتى لو تأخّر الوقت. من يشرح يفهم.', 'Never drop this station, even when time is short. Whoever explains, understands.'],
    ['دعه يشرح بكلامه هو كأنه يكلّم أخاه الصغير. لا تقاطعه. بعد أن ينتهي اضغط «أظهر الجواب».', 'Let him explain in his own words, as if to a younger brother. Do not interrupt. When he finishes, press “Show the answer”.'],
    ['أنت من يعلّم على «شرحها بكلامه». إن احتاج مساعدة فلا بأس: النجمة تنتظره في بداية الدرس القادم.', 'You are the one who ticks “He explained it”. If he needed help, fine: the star waits for the start of next lesson.'],
  ],
  render(root, ctx) {
    head(root, this, L('الآن أنت الأستاذ', 'Now you are the teacher'), L('اشرح كل سؤال بصوت مسموع وبكلامك أنت، كأنك تشرح لأخيك الصغير.', 'Explain each question aloud in your own words, as if to your younger brother.'));
    const QS = [
      [L('ما الفرق بين الرام والتخزين؟', 'What is the difference between RAM and storage?'), L('الرام طاولة الشغل: سريعة، وتُمسح حين ينطفئ الجهاز. التخزين هو الدولاب: يحفظ الأشياء حتى لو انطفأ.', 'RAM is the workbench: fast, and wiped when the power goes off. Storage is the cupboard: it keeps things even with the power off.')],
      [L('ما هو امتداد الملف؟ وماذا تغيّر حين صار `.txt` هو `.html`؟', 'What is a file extension? What changed when `.txt` became `.html`?'), L('الامتداد هو الحروف بعد النقطة، ويقول للجهاز أيّ برنامج يفتح الملف. المحتوى لم يتغيّر: تغيّر من يفتحه فقط.', 'The extension is the letters after the dot; it tells the computer which program opens the file. The content did not change: only who opens it.')],
    ];
    const SENT = ['RAM is memory.', 'A folder has files.', 'I save with Control S.'];
    const ok = [0, 0], msg = h('p', { class: 'say' });
    const check = el => { if (ok[0] && ok[1] && S.sent != null) { say(msg, L('شرحت بكلامك، وقلت جملة بالإنجليزية. هذا ما يفعله المبرمجون كل يوم.', 'You explained in your own words and said a sentence in English. That is what programmers do every day.'), 'gold'); ctx.done(el); } };
    const sents = h('div', { class: 'opts' }, SENT.map((s, k) => h('button', { class: 'opt ltr' + (S.sent === k ? ' right' : ''), type: 'button', onclick: e => {
      [...sents.children].forEach(c => c.classList.remove('right')); e.currentTarget.classList.add('right');
      S.sent = k; save(); Snd.play('pick'); check(e.currentTarget);
    } }, s)));
    root.append(h('div', { class: 'teach' }, QS.map((q, i) => {
      const ans = h('p', { class: 'ans', hidden: true }, q[1]);
      const tick = h('button', { class: 'step chk', type: 'button', hidden: true, onclick: e => { ok[i] = ok[i] ? 0 : 1; e.currentTarget.classList.toggle('okd', !!ok[i]); Snd.play(ok[i] ? 'good' : 'click'); check(e.currentTarget); } }, h('span', { class: 'tick' }), h('span', {}, L('شرحها بكلامه (يعلّم عليها الأستاذ)', 'He explained it in his own words (the tutor ticks this)')));
      return h('div', { class: 'panel teachcard' }, h('div', { class: 'kicker' }, L('السؤال ', 'Question ') + (i + 1)), h('p', { class: 'q-text' }, rich(q[0])),
        h('button', { class: 'btn ghost', type: 'button', onclick: e => { ans.hidden = false; tick.hidden = false; e.currentTarget.hidden = true; Snd.play('click'); } }, L('أظهر الجواب بعد أن يشرح', 'Show the answer after he explains')), ans, tick);
    })),
    h('p', { class: 'sec-label' }, L('جملة واحدة بالإنجليزية: اخترها وقلها بصوت مسموع', 'One sentence in English: choose it and say it aloud')), sents, msg);
  } });

/* ===== 17 · finale: constellation, homework, star check ===== */
SCENES.push({ id: 'finale', name: ['كوكبة اليوم', 'Today’s constellation'], mins: 5,
  notes: [
    ['نجمة الدرس الثاني على المنصة تُمنح إذا فعل الأمرين بلا مساعدة: فتح صفحته بـ Live Server داخل الكمبيوتر التجريبي، وقال ما الرام وما التخزين.', 'Star 2 on the platform is earned if he did both without help: opened his page with Live Server inside the practice computer, and said what RAM and storage are.'],
    ['إن احتاج مساعدة قل له بخفّة: النجمة تنتظرك المرة القادمة.', 'If he needed help, say lightly: the star is waiting for you next time.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس الثالث.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 3.'],
  ],
  render(root, ctx) {
    const n = starCount(), total = STARS().length, full = n === total;
    head(root, this, L('ورشتك جاهزة يا مازن', 'Your workshop is ready, Mazen'));
    const HW = [
      ['🔁', L('أ · أعد البناء', 'A · Rebuild'), L('افتح هذه المحاضرة في البيت، وفي محطة «ابنِ ورشتك» اضغط «امسح الورشة» وابنِها من جديد بلا مساعدة حتى تفتح `hello.html`. سلّم صورة للشاشة.', 'Open this lecture at home. In the “Build your workshop” station press “Wipe the workshop” and build it again without help, until `hello.html` opens. Hand in a screenshot.')],
      ['🎯', L('ب · اختر موضوعك', 'B · Choose your topic'), L('اختر الشيء الذي تحبّه وسيكون موضوع كل تمارينك. احفظ 5 صور له في جوالك، واكتب لكل صورة اسم ملف إنجليزياً واضحاً مثل `stadium.jpg`.', 'Pick the one thing you love; every exercise will be about it. Save 5 pictures of it on your phone, and write a clear English file name for each, like `stadium.jpg`.')],
      ['📖', L('القاموس · 10 دقائق', 'Dictionary · 10 minutes'), L('غطِّ العمود العربي في دفترك واختبر نفسك في الكلمات الإحدى عشرة. ثم قل اختصارات `Ctrl` الخمسة من الذاكرة.', 'Cover the Arabic column in your notebook and test yourself on the eleven words. Then say the five `Ctrl` shortcuts from memory.')],
    ];
    let date = '';
    try { date = new Date().toLocaleDateString(L('ar-SA-u-ca-gregory-nu-latn', 'en-GB'), { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { date = new Date().toDateString(); }
    const badges = [];
    if (S.race) badges.push('⏱ ' + L(`السباق: ${S.race.t1.toFixed(0)} ث ثم ${S.race.t2.toFixed(0)} ث`, `Race: ${S.race.t1.toFixed(0)} s, then ${S.race.t2.toFixed(0)} s`));
    if (S.keys) badges.push('⌨️ ' + L(`الاختصارات في ${S.keys} ث`, `Shortcuts in ${S.keys} s`));
    const links = Object.values(LINKS);
    root.append(
      h('div', { class: 'const big', html: constSVG() }),
      h('p', { class: 'sc-sub center' }, full
        ? L('هذه كوكبة اليوم: لابتوب 💻. الجهاز الذي صرت تعرف ما بداخله، وعليه ستبني كل شيء.', 'This is today’s constellation: a laptop 💻. The machine you now know from the inside, and on which you will build everything.')
        : L(`جمعت ${n} من ${total} نجمة. ارجع إلى المحطات الناقصة من الخريطة لتكتمل كوكبتك.`, `You have ${n} of ${total} stars. Open the map and revisit the missing stations to complete your constellation.`)),
      h('div', { class: 'cert' },
        h('div', { class: 'cert-k' }, L('✦ الدرس الثاني: ورشتك ✦', '✦ Lesson two: your workshop ✦')),
        h('div', { class: 'cert-name' }, NAME()),
        h('p', {}, L(`عرف ما بداخل الكمبيوتر، ورتّب ملفاته، وفتح أول صفحة بيده. جمع ${n} من ${total} نجمة.`, `learned what is inside a computer, organised his files, and opened his first page himself. ${n} of ${total} stars.`)),
        badges.length ? h('div', { class: 'cert-badges' }, badges.map(b => h('span', { class: 'chip' }, b))) : null,
        h('div', { class: 'cert-date' }, date)),
      h('h2', { class: 'sec-title' }, L('واجبك قبل الدرس القادم', 'Your homework before next lesson')),
      h('div', { class: 'hw' }, HW.map(w => h('div', { class: 'panel promise' }, h('i', {}, w[0]), h('b', {}, w[1]), h('span', {}, rich(w[2]))))),
      h('div', { class: 'row' }, h('a', { class: 'btn', href: PLATFORM, target: '_blank', rel: 'noopener' }, L('سلّم واجبك على منصة مازن ↗', 'Hand in on Mazen’s platform ↗'))),
      h('h2', { class: 'sec-title' }, L('شاهد في البيت', 'Watch at home')),
      h('div', { class: 'hub' }, links.map(k => h('a', { href: k.url, target: '_blank', rel: 'noopener' }, h('em', {}, k.kind === 'v' ? L('🎬 فيديو', '🎬 Video') : L('🧭 جرّب بنفسك', '🧭 Try it yourself')), h('b', {}, L(k.ar, k.en)), h('small', {}, k.by)))),
      h('p', { class: 'say gold' }, L('في المرة القادمة: الشبكات، ورحلة الضغطة من جهازك إلى العالم.', 'Next time: networks, and the trip of a click from your computer to the world.')));
    if (full) { Snd.play('win'); FX.confetti(200); }
  } });
