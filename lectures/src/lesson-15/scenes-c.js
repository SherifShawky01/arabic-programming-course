/* ===== 10 · three pictures with <img src alt width> ===== */
SCENES.push({ id: 'pictures', star: true, name: ['ثلاث صور', 'Three pictures'], mins: 10,
  notes: [
    ['`<img>` يضع صورة، ولا يُغلق، مثل `<br>`. فيه `src` مصدر الصورة (مسار ملفها)، و `alt` نص بديل يصفها، و `width` عرضها.', '`<img>` places a picture and has no closing tag, like `<br>`. It holds `src`, the picture’s source (the path to its file), `alt`, alternative text that describes it, and `width`, its width.'],
    ['الصور في المجلد images بجانب صفحته، فالمسار يبدأ بـ `images/` ثم اسم الملف كما هو حرفاً حرفاً.', 'The pictures are in the images folder next to his page, so the path starts with `images/` and then the file name exactly, letter by letter.'],
    ['المفاتيح تكتب القطع الصعبة بالترتيب: `<img src="` ثم المسار، ثم `" alt="` ثم الوصف، ثم `">`.', 'The keys type the hard pieces in order: `<img src="`, then the path, then `" alt="`, then the description, then `">`.'],
    ['على الكمبيوتر يضع صوره الحقيقية في المجلد images. هنا الصور رسومات صغيرة جاهزة في مجلد التدريب.', 'On a computer he puts his real pictures in the images folder. Here the pictures are small ready-made drawings in the practice folder.'],
  ],
  render(root, ctx) {
    head(root, this, L('ثلاث صور في صفحتك', 'Three pictures on your page'),
      [L('الصورة ', 'A picture '), l15B('صورة', 'image'), h('span', {}, rich(L(' تُكتب بالوسم `<img>`، ولا يُغلق. فيه `src` مصدر الصورة: مسار ملفها، و `alt` نص بديل يصفها. ضع ثلاث صور من المجلد.', ' is written with the `<img>` tag, which has no closing tag. It holds `src`, the picture’s source: the path to its file, and `alt`, alternative text that describes it. Put three pictures from the folder on the page.')))]);
    const start = l15Page(L('صور النادي', 'Club pictures'), ['<h1>' + L('صور النادي', 'Club pictures') + '</h1>', '']);
    const imgs = d => [...d.querySelectorAll('img')];
    const w = i => parseInt(i.getAttribute('width'), 10);
    /* a picture with no width fills the phone page (the drawings are 480 px wide); below 300 it is really smaller on his screen */
    const SMALL = 300;
    const { ed } = l15Ed({ site: {}, file: 'index.html', start, height: 320, keys: ['<img src="', '" alt="', { label: 'width="', text: ' width="' }, '">'], caret: l15Empty(start),
      goals: [
        l15FrameGoal(),
        { t: L('ثلاث صور `<img>`', 'Three pictures `<img>`'), ok: d => imgs(d).length >= 3,
          hint: d => (imgs(d).length ? L('عندك ' + imgs(d).length + ' من 3. أضف صورة أخرى في سطر جديد.', 'You have ' + imgs(d).length + ' of 3. Add another picture on a new line.')
            : L('في السطر الفارغ: اضغط `<img src="` واكتب `images/` ثم اسم صورة من المجلد، ثم اضغط `" alt="` واكتب كلمات تصفها، ثم `">`.', 'On the empty line: tap `<img src="`, type `images/` and the name of a picture from the folder, then tap `" alt="`, type words that describe it, then `">`.')) },
        { t: L('كل صورة تظهر', 'Every picture shows'), ok: d => imgs(d).every(i => l15Src('index.html', i)),
          hint: d => { const s = imgs(d).find(i => !l15Src('index.html', i)).getAttribute('src');
            return l15Root(s) ? l15RootHint('images/stadium.jpg') : s ? L('الصورة `' + s + '` مكسورة: لا توجد صورة بهذا المسار. قارنه حرفاً حرفاً بالمجلد فوق: `images/` ثم اسم الملف.', 'The picture `' + s + '` is broken: there is no picture at this path. Compare it letter by letter with the folder above: `images/`, then the file name.')
              : L('صورة بلا مصدر: أين ملفها؟ اكتب `src="images/…"`', 'A picture with no source: where is its file? Type `src="images/…"`'); } },
        { t: L('لكل صورة `alt` يصفها', 'Each picture has an `alt` that describes it'), ok: d => imgs(d).every(i => (i.getAttribute('alt') || '').trim().length >= 2),
          hint: L('كل صورة تحتاج نصاً بديلاً يصفها، مثل `alt="ملعب النادي"`. يظهر إذا انكسرت الصورة، ويُقرأ لمن لا يرى.', 'Every picture needs alternative text that describes it, like `alt="The club stadium"`. It shows if the picture breaks, and is read aloud to people who cannot see.') },
        { t: L('علامات التنصيص', 'Quote marks'), ok: (d, c) => ['src', 'alt', 'width'].every(a => l15Quoted(c, 'img', a)),
          hint: L('ضع كل قيمة بين علامتي تنصيص: `src="…"` و `alt="…"` و `width="…"`.', 'Put every value between quote marks: `src="…"`, `alt="…"` and `width="…"`.') },
        { t: L('صورة أصغر: `width="200"`', 'A smaller picture: `width="200"`'), ok: d => !l15BadWidth(d) && imgs(d).some(i => w(i) > 0 && w(i) < SMALL),
          hint: d => { const bad = l15BadWidth(d), big = imgs(d).find(i => w(i) >= SMALL);
            return bad ? l15WidthHint(bad)
              : big ? L('`width="' + big.getAttribute('width').trim() + '"` لا يصغّر الصورة: هذا أعرض من شاشة الجوال، فتظهر الصورة بعرض الشاشة. اكتب رقماً أصغر، مثل 200.', '`width="' + big.getAttribute('width').trim() + '"` does not make the picture smaller: it is wider than the phone’s screen, so the picture shows as wide as the screen. Type a smaller number, like 200.')
                : L('اجعل صورة واحدة أصغر: في صورة جديدة، بعد كلمات `alt` اضغط `"` ثم `width="` واكتب 200 ثم `">`. الرقم عرض الصورة بالبكسل (pixel: نقطة صغيرة على الشاشة).', 'Make one picture smaller: in a new picture, after the `alt` words tap `"`, then `width="`, type 200, then `">`. The number is the picture’s width in pixels (tiny dots on the screen).'); } },
      ],
      onPass: e => {
        ckSay(e.msg, L('ثلاث صور، ولكل صورة نص بديل. و `<img>` مثل `<br>`: لا يُغلق، فلا شيء بداخله.', 'Three pictures, each with alternative text. And `<img>` is like `<br>`: it has no closing tag, because nothing goes inside it.'), 'gold');
        ctx.done(e.el);
      } });
    root.append(l15Folder(L('صفحتك index.html بجانب هذا المجلد', 'Your page index.html sits next to this folder')), ed.el);
  } });

/* ===== 11 · what alt is for, and .jpg or .png ===== */
SCENES.push({ id: 'alt', star: true, name: ['النص البديل', 'The alt text'], mins: 6,
  notes: [
    ['النص البديل (alt) يصف الصورة بالكلام. يظهر مكانها إذا لم تُحمَّل، ويقرؤه قارئ الشاشة (screen reader) بصوت مسموع لمن لا يرى.', 'Alternative text describes the picture in words. It shows in its place if the picture does not load, and a screen reader reads it aloud to people who cannot see.'],
    ['النص البديل الجيد يقول ما في الصورة، كأنك تصفها لصديق على الهاتف. كلمة «صورة» أو اسم الملف لا يفيدان أحداً.', 'Good alt text says what is in the picture, as if you described it to a friend on the phone. The word “picture” or the file name helps nobody.'],
    ['`.jpg` للصور الملتقطة بالكاميرا، و `.png` للشعارات والرسوم، لأن png يحفظ الخلفية الشفافة.', '`.jpg` is for photos taken with a camera, and `.png` for logos and drawings, because png keeps a transparent background.'],
  ],
  render(root, ctx) {
    head(root, this, L('النص البديل: الصورة بالكلام', 'Alt text: the picture in words'),
      [L('النص البديل ', 'Alternative text '), l15B('نص بديل', 'alt'), L(' يصف الصورة. أطفئ الصور، وانظر ماذا يبقى في الصفحة.', ' describes the picture. Switch the pictures off and see what stays on the page.')]);
    const files = { 'index.html': l15Page(L('صور النادي', 'Club pictures'), ['<h1>' + L('صور النادي', 'Club pictures') + '</h1>',
      '<img src="images/stadium.jpg" alt="' + L('ملعب النادي الأخضر، وحوله المدرجات', 'The club’s green pitch, with the stands around it') + '" width="150">',
      '<img src="images/team.jpg" alt="' + L('ثلاثة لاعبين بقمصان خضراء', 'Three players in green shirts') + '" width="150">',
      '<img src="images/logo.png" alt="' + L('شعار النادي: درع ذهبي عليه جناح أخضر', 'The club logo: a gold shield with a green wing') + '" width="80">']) };
    const br = l15Browser({ files: () => files, start: 'index.html', height: 260 });
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    let off = false, started = false;
    const sw = h('button', { class: 'btn l15-off', type: 'button', onclick: () => {
      off = !off; br.setOff(off); Snd.play('pick');
      sw.textContent = off ? L('🖼️ أعد الصور', '🖼️ Pictures back on') : L('🚫 أطفئ الصور', '🚫 Switch the pictures off');
      if (off) say(msg, L('الصور لم تُحمَّل… لكن الزائر ما زال يعرف ما فيها: المتصفح كتب النص البديل مكان كل صورة.', 'The pictures did not load… but the visitor still knows what was in them: the browser wrote the alt text in place of each one.'), 'gold');
      if (!off || started) return;
      started = true; card.hidden = false; l15Later(ctx, () => l15Show(card), 600);
      runQuiz(ctx, card, msg, [
        { q: L('حين لم تُحمَّل الصور، ماذا ظهر مكانها؟', 'When the pictures did not load, what showed in their place?'),
          opts: [[l15Term('النص البديل الذي يصفها', 'alt'), true], [L('لا شيء أبداً', 'Nothing at all'), false], [L('رسالة خطأ حمراء', 'A red error message'), false]],
          ok: L('صحيح. ومن لا يرى يسمع النص البديل نفسه من قارئ الشاشة (screen reader).', 'Correct. And a person who cannot see hears that same alt text from a screen reader.'),
          no: L('انظر إلى الجوال: ما الكلمات التي ظهرت مكان كل صورة؟', 'Look at the phone: which words appeared in place of each picture?') },
        { q: h('span', { class: 'l15-qpic' }, L('أفضل نص بديل لهذه الصورة؟', 'The best alt text for this picture?'), h('img', { src: L15_IMG['images/stadium.jpg'], alt: '' })),
          opts: [[L('ملعب كرة قدم أخضر، وحوله مدرجات فيها جمهور', 'A green football pitch, with crowded stands around it'), true], [L('صورة', 'Picture'), false], ['IMG_2034.jpg', false]],
          ok: L('صحيح: يقول ما في الصورة. كلمة «صورة» أو اسم الملف لا يفيدان من لا يرى.', 'Correct: it says what is in the picture. “Picture” or a file name helps nobody who cannot see.'),
          no: L('تخيّل أنك تصف الصورة لصديق على الهاتف. هل تكفيه هذه الكلمات؟', 'Imagine describing the picture to a friend on the phone. Would these words be enough?') },
        { q: L('شعار النادي: ألوان قليلة وخلفية شفافة. أيّ نوع ملف يناسبه؟', 'The club logo: few colours and a transparent background. Which file type suits it?'),
          opts: [[h('span', {}, rich('`.png`')), true], [h('span', {}, rich('`.jpg`')), false], [h('span', {}, rich('`.html`')), false]],
          ok: l15I(L('صحيح: `.png` للشعارات والرسوم، ويحفظ الخلفية الشفافة.', 'Correct: `.png` is for logos and drawings, and keeps a transparent background.')),
          no: l15I(L('`.html` صفحة، لا صورة. وأيّ النوعين يحفظ الخلفية الشفافة؟', '`.html` is a page, not a picture. Which of the two types keeps a transparent background?')) },
        { q: L('صورة التقطتها بالكاميرا لملعب مليء بالجمهور. أيّ نوع ملف يناسبها؟', 'A photo you took with a camera of a crowded stadium. Which file type suits it?'),
          opts: [[h('span', {}, rich('`.jpg`')), true], [h('span', {}, rich('`.png`')), false], [h('span', {}, rich('`.html`')), false]],
          ok: l15I(L('نعم: `.jpg` للصور الملتقطة بالكاميرا، و `.png` للشعارات.', 'Yes: `.jpg` for photos from a camera, `.png` for logos.')),
          no: L('الشعار كان png. والصورة الملتقطة بالكاميرا؟', 'The logo was png. And a photo from a camera?') },
      ], (n, el) => {
        say(msg, L('اكتب لكل صورة نصاً بديلاً كأنك تصفها لمن لا يرى. هذا جزء من واجبك اليوم.', 'Write alt text for every picture as if describing it to someone who cannot see. That is part of today’s homework.'), 'gold');
        ctx.done(el);
      });
    } }, L('🚫 أطفئ الصور', '🚫 Switch the pictures off'));
    root.append(br.el, h('div', { class: 'row' }, sw), msg, card);
  } });

/* ===== 12 · the broken picture mystery: wrong folder, wrong spelling, wrong extension ===== */
SCENES.push({ id: 'mystery', star: true, name: ['🕵️ لغز الصور', '🕵️ Mystery'], mins: 8,
  notes: [
    ['أحدهم كسر ثلاث صور. في كل صورة خطأ واحد في المسار: مجلد خطأ، أو اسم خطأ، أو امتداد خطأ.', 'Someone broke three pictures. Each has one mistake in its path: a wrong folder, a wrong spelling, or a wrong extension.'],
    ['دعه يضغط «▶ شغّل» أولاً: المتصفح لا يشتكي. يضع مكان كل صورة نصها البديل فقط. هذه فائدة alt.', 'Let him press “▶ Run” first: the browser does not complain. It just puts each picture’s alt text in its place. That is what alt is for.'],
    ['الطريقة: يقارن المسار في الكود بالمجلد، حرفاً حرفاً. لا تقل له أين الخطأ؛ التلميح الأحمر يكفي.', 'The method: he compares the path in the code with the folder, letter by letter. Do not tell him where the mistake is; the red hint is enough.'],
    ['جرّة الأخطاء: يكتب مدخلاً لأصعب الأخطاء الثلاثة: ماذا رأيت، ما الخطأ، كيف أصلحته.', 'The Bug Jar: he writes an entry for the hardest of the three: what I saw, what was wrong, how I fixed it.'],
  ],
  render(root, ctx) {
    head(root, this, L('لغز الصور المكسورة 🕵️', 'The broken picture mystery 🕵️'), L('أحدهم كسر ثلاث صور في صفحة النادي. شغّل الصفحة، ثم قارن كل مسار بالمجلد، وأصلح الصور الثلاث.', 'Someone broke three pictures on the club page. Run the page, then compare each path with the folder and fix all three pictures.'));
    const BUGS = [
      ['img/stadium.jpg', 'images/stadium.jpg', L('ملعب النادي', 'The club stadium'), ['📁 مجلد خطأ: `img` بدل `images`', '📁 Wrong folder: `img` instead of `images`'],
        s => L('صورة الملعب مكسورة: `' + s + '`. قارن اسم المجلد في المسار باسم المجلد فوق، حرفاً حرفاً.', 'The stadium picture is broken: `' + s + '`. Compare the folder name in the path with the folder above, letter by letter.')],
      ['images/teem.jpg', 'images/team.jpg', L('فريق النادي', 'The club team'), ['✏️ اسم خطأ: `teem` بدل `team`', '✏️ Wrong spelling: `teem` instead of `team`'],
        s => L('صورة الفريق مكسورة: `' + s + '`. اقرأ اسم الملف حرفاً حرفاً، وقارنه بالاسم في المجلد.', 'The team picture is broken: `' + s + '`. Read the file name letter by letter and compare it with the name in the folder.')],
      ['images/logo.jpg', 'images/logo.png', L('شعار النادي', 'The club logo'), ['🔚 امتداد خطأ: `.jpg` بدل `.png`', '🔚 Wrong extension: `.jpg` instead of `.png`'],
        s => L('الشعار مكسور: `' + s + '`. انظر إلى آخر الاسم، بعد النقطة. ما امتداد الملف في المجلد؟', 'The logo is broken: `' + s + '`. Look at the end of the name, after the dot. What is the file’s extension in the folder?')],
    ];
    const start = l15Page(L('صور النادي', 'Club pictures'), ['<h1>' + L('صور النادي', 'Club pictures') + '</h1>', ...BUGS.map(b => '<img src="' + b[0] + '" alt="' + b[2] + '" width="150">')]);
    const imgs = d => [...d.querySelectorAll('img')];
    const clues = BUGS.map((b, i) => h('div', { class: 'l15-clue' }, '❓ ' + L('الصورة ', 'Picture ') + (i + 1)));
    const solved = BUGS.map(() => false), count = h('b', {}, '3');
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const fixed = (d, i) => { const im = imgs(d)[i]; return !!im && l15Src('index.html', im) === BUGS[i][1]; };
    const { ed } = l15Ed({ site: {}, file: 'index.html', start, height: 280,
      goals: [l15FrameGoal()].concat(BUGS.map((b, i) => ({
        t: L('تظهر: ', 'Shows: ') + b[2], ok: d => fixed(d, i),
        hint: d => { const im = imgs(d)[i], s = im && l15Src('index.html', im);
          if (!im) return L('صورة «' + b[2] + '» اختفت من الكود. اضغط «↺ من البداية».', 'The picture “' + b[2] + '” is gone from the code. Press “↺ Start over”.');
          if (l15Root(im.getAttribute('src'))) return l15RootHint(b[1]);
          return s && s !== b[1] ? L('هذه صورة أخرى! أرجع المسار إلى صورة «' + b[2] + '».', 'That is a different picture! Point the path back to “' + b[2] + '”.') : b[4](im.getAttribute('src') || ''); } })),
      { t: L('لكل صورة `alt` يصفها', 'Each picture has an `alt` that describes it'), ok: d => imgs(d).every(i => (i.getAttribute('alt') || '').trim().length >= 2),
        hint: L('لا تحذف النص البديل: كل صورة تحتاج `alt` يصفها، مثل `alt="ملعب النادي"`.', 'Do not delete the alternative text: every picture needs an `alt` that describes it, like `alt="The club stadium"`.') }),
      onRun: res => {
        BUGS.forEach((b, i) => {
          if (solved[i] || !fixed(res.doc, i)) return;
          solved[i] = true; clues[i].classList.add('l15-done'); clues[i].replaceChildren(...rich('✅ ' + L(...b[3]))); FX.burst(...center(clues[i]), 12);
        });
        count.textContent = solved.filter(x => !x).length;
      },
      onPass: e => {
        ckSay(e.msg, L('حللت اللغز! الصور الثلاث ظهرت.', 'Mystery solved! All three pictures show.'), 'gold');
        card.hidden = false; l15Later(ctx, () => l15Show(card), 500);
        runQuiz(ctx, card, msg, [{
          q: L('حين تنكسر صورة في صفحتك، ماذا تفحص أولاً؟', 'When a picture on your page breaks, what do you check first?'),
          opts: [[L('المسار: اسم المجلد، واسم الملف، والامتداد', 'The path: the folder name, the file name, and the extension'), true], [L('حجم الشاشة', 'The size of the screen'), false], [L('لون الصفحة', 'The page’s colour'), false]],
          ok: L('صحيح. المتصفح لا يشتكي: يضع النص البديل ويسكت. والمسار يُقرأ حرفاً حرفاً.', 'Correct. The browser does not complain: it puts the alt text there and stays silent. The path is read letter by letter.'),
          no: L('تذكّر الأخطاء الثلاثة التي أصلحتها. أين كانت كلها؟', 'Remember the three mistakes you fixed. Where were they all?') }], (n, el) => {
          ckSay(msg, L('جرّة الأخطاء: اكتب مدخلاً لأصعب الثلاثة. ماذا رأيت؟ ما الخطأ؟ كيف أصلحته؟', 'Bug Jar: write an entry for the hardest of the three. What did you see? What was wrong? How did you fix it?'), 'gold');
          ctx.done(el);
        });
      } });
    root.append(l15Folder(L('صفحتك index.html بجانب هذا المجلد', 'Your page index.html sits next to this folder')),
      h('div', { class: 'l15-case' }, h('div', { class: 'l15-casetop' }, '🕵️ ' + L('الصور المكسورة: ', 'Broken pictures: '), count), clues), ed.el, card, msg);
  } });

/* ===== 13 · ⭐ a picture that is also a link ===== */
SCENES.push({ id: 'piclink', star: true, name: ['⭐ الشعار رابط', '⭐ Logo link'], mins: 6,
  notes: [
    ['في مواقع كثيرة: اضغط الشعار فترجع إلى الصفحة الرئيسية. هذا `<img>` داخل `<a>`.', 'On many sites: tap the logo and you go back to the home page. That is an `<img>` inside an `<a>`.'],
    ['بدل كلمات الرابط نضع صورة بين `<a href="…">` و `</a>`. كل شيء آخر كما هو.', 'Instead of the link’s words we put a picture between `<a href="…">` and `</a>`. Everything else stays the same.'],
    ['المؤشر جاهز في أول سطر الصورة، قبل `<img`. بعد `">` يضغط في آخر السطر نفسه (بعد `width="80">`) ثم `</a>`.', 'The cursor is ready at the start of the picture’s line, before `<img`. After `">` he taps at the end of that same line (after `width="80">`), then `</a>`.'],
    ['في الخطة هذه محطة ⭐ (تحدٍّ إضافي). إن ضاق الوقت فهي أول ما يؤجَّل إلى بداية الدرس القادم.', 'The plan marks this a ⭐ stretch. If time is short, it is the first thing to move to the start of next lesson.'],
  ],
  render(root, ctx) {
    head(root, this, L('صورة… وهي رابط أيضاً', 'A picture… that is also a link'),
      h('span', {}, rich(L('في صفحة الحقائق شعار النادي. اجعله رابطاً إلى `index.html`: ضع `<a href="index.html">` قبل `<img`، و `</a>` بعد آخره. ثم اضغط الشعار في الجوال.', 'The facts page has the club logo. Make it a link to `index.html`: put `<a href="index.html">` before `<img`, and `</a>` after its end. Then tap the logo on the phone.'))));
    const site = { 'index.html': l15Page(l15Club(), ['<h1>' + l15Club() + '</h1>', '<p>' + L('🏠 هذه الصفحة الرئيسية للنادي.', '🏠 This is the club’s home page.') + '</p>']) };
    const start = l15Page(L('حقائق', 'Facts'), ['<img src="images/logo.png" alt="' + L('شعار نادي الصقور', 'The Falcons Club logo') + '" width="80">', '<h1>' + L('حقائق عن النادي', 'Club facts') + '</h1>', '<p>' + L('المباراة القادمة يوم الجمعة في بريدة.', 'The next match is on Friday in Buraydah.') + '</p>']);
    const msg = h('p', { class: 'say' });
    let passed = false, won = false;
    const picLink = d => [...d.querySelectorAll('a[href]')].some(a => a.querySelector('img') && l15Where('facts.html', a.getAttribute('href')).to === 'index.html');
    /* the link that holds the logo, and whether it holds only the logo (</a> right after the picture, not after the heading) */
    const logoA = d => [...d.querySelectorAll('a')].find(a => a.querySelector('img'));
    const onlyImg = a => [...a.childNodes].every(n => n.nodeName === 'IMG' || (n.nodeType === 3 && !n.nodeValue.trim()));
    const { ed } = l15Ed({ site, file: 'facts.html', start, height: 240, keys: ['<a href="', '">', '</a>'], caret: '<img',
      goals: [
        l15FrameGoal(),
        { t: L('الشعار وحده داخل `<a>`', 'The logo alone inside `<a>`'), ok: d => !!logoA(d) && onlyImg(logoA(d)),
          hint: d => { const a = d.querySelector('a'), im = d.querySelector('img'), la = logoA(d);   /* a link that closes before the picture, or after more than the picture */
            return la ? (la.querySelector('h1') ? L('`</a>` جاء بعد العنوان، فصار العنوان جزءاً من الرابط. انقل `</a>` إلى آخر سطر الصورة، بعد `>`.', '`</a>` comes after the heading, so the heading became part of the link. Move `</a>` to the end of the picture’s line, after `>`.')
              : L('في رابطك أشياء غير الشعار. انقل `</a>` إلى آخر سطر الصورة، بعد `>` مباشرة.', 'Your link holds more than the logo. Move `</a>` to the end of the picture’s line, right after `>`.'))
            : a && im && (a.compareDocumentPosition(im) & Node.DOCUMENT_POSITION_FOLLOWING)
            ? L('الشعار ليس داخل رابطك: `</a>` جاء قبل الصورة. احذف `</a>` هذا، واكتبه في آخر سطر الصورة، بعد `>`.', 'The logo is not inside your link: `</a>` comes before the picture. Delete that `</a>` and type it at the end of the picture’s line, after `>`.')
            : L('اضغط في أول سطر الصورة، قبل `<img`، ثم `<a href="` واكتب `index.html` ثم `">`. ثم اضغط في آخر السطر، بعد `>`، ثم `</a>`.', 'Tap at the start of the picture’s line, before `<img`, then `<a href="`, type `index.html`, then `">`. Then tap at the end of the line, after `>`, then `</a>`.'); } },
        { t: L('الرابط يذهب إلى `index.html`', 'The link goes to `index.html`'), ok: picLink,
          hint: d => ([...d.querySelectorAll('a[href]')].some(a => l15Root(a.getAttribute('href'))) ? l15RootHint('index.html')
            : L('اكتب الوجهة في `href`: `href="index.html"`', 'Write the destination in `href`: `href="index.html"`')) },
        { t: L('علامتا التنصيص', 'Quote marks'), ok: (d, c) => l15Quoted(c, 'a', 'href'), hint: L('ضع الوجهة بين علامتي تنصيص: `href="index.html"`', 'Put the destination between quote marks: `href="index.html"`') },
        { t: L('للشعار `alt` يصفه', 'The logo has an `alt` that describes it'), ok: d => [...d.querySelectorAll('img')].every(i => (i.getAttribute('alt') || '').trim().length >= 2),
          hint: L('لا تحذف النص البديل: الشعار يحتاج `alt`. وفي الرابط يصير هو اسم الرابط الذي يسمعه من لا يرى.', 'Do not delete the alternative text: the logo needs an `alt`. Inside a link it becomes the link’s name, which a person who cannot see hears.') },
      ],
      pass: L('الشعار صار رابطاً ✓ والآن اضغط الشعار في الجوال!', 'The logo is a link now ✓ Now tap the logo on the phone!'),
      onPass: () => { passed = true; },
      onNav: i => {
        if (won || i.via !== 'link') return;
        if (!passed || !i.img || i.to !== 'index.html') return;
        won = true; Snd.play('win');
        say(msg, L('ضغطت الصورة فرجعت إلى الصفحة الرئيسية. هكذا يعمل الشعار في مواقع كثيرة.', 'You tapped the picture and went back to the home page. That is how the logo works on many sites.'), 'gold');
        ctx.done(msg);
      } });
    root.append(ed.el, msg);
  } });

/* ===== 14 · alone: the third page, and all three pages linked ===== */
SCENES.push({ id: 'alone', star: true, name: ['الصفحة الثالثة', 'The third page'], mins: 12,
  notes: [
    ['هذه المحطة له وحده: الأستاذ صامت. القائمة تحت الصندوق هي المطلوب، ويُعلَّم على بنودها بعد كل «شغّل». التلميح الأحمر هو المساعدة الوحيدة.', 'This station is his alone: you stay silent. The list under the box is the task, and its items are ticked after every “Run”. The red hint is the only help.'],
    ['index.html و facts.html جاهزتان، وفي أعلى كل منهما الروابط الثلاثة نفسها. صفحته gallery.html تحتاج الروابط نفسها في أعلاها.', 'index.html and facts.html are ready, and each has the same three links at the top. His page gallery.html needs the same links at its top.'],
    ['نجمة الدرس على المنصة: صفحاته الثلاث تتصل ببعضها، ولا صورة مكسورة. الجولة الأخيرة في الجوال تتحقّق من ذلك.', 'The lesson’s platform star: his three pages link to each other and no picture is broken. The last tour on the phone checks exactly that.'],
  ],
  render(root, ctx) {
    head(root, this, L('وحدك: الصفحة الثالثة', 'Alone: the third page'),
      h('span', {}, rich(L('اكتب `gallery.html`: في أعلاها الروابط الثلاثة إلى `index.html` و `facts.html` و `gallery.html`، ثم عنوان، وصورة لها `alt`، وقائمة. ثم تجوّل بين صفحاتك الثلاث بالروابط.', 'Write `gallery.html`: at its top the three links to `index.html`, `facts.html` and `gallery.html`, then a heading, a picture with an `alt`, and a list. Then tour your three pages by their links.'))));
    const PAGES = ['index.html', 'facts.html', 'gallery.html'], WORDS = { 'index.html': L('الرئيسية', 'Home'), 'facts.html': L('حقائق', 'Facts'), 'gallery.html': L('الصور', 'Pictures') };
    const NAV = '<p>' + PAGES.map(p => '<a href="' + p + '">' + WORDS[p] + '</a>').join(' · ') + '</p>';
    const site = {
      'index.html': l15Page(l15Club(), [NAV, '<h1>' + l15Club() + '</h1>', '<p>' + L('أهلاً بك في موقع النادي.', 'Welcome to the club’s website.') + '</p>']),
      'facts.html': l15Page(L('حقائق', 'Facts'), [NAV, '<h1>' + L('حقائق عن النادي', 'Club facts') + '</h1>', '<ul><li>' + L('المباراة القادمة يوم الجمعة في بريدة.', 'The next match is on Friday in Buraydah.') + '</li><li>' + L('نتدرّب كل يوم من 4 إلى 10 مساءً.', 'We train every day from 4 to 10 pm.') + '</li></ul>']),
    };
    const start = l15Page(L('الصور', 'Pictures'), ['']);
    const timer = ckTimer(ctx), msg = h('p', { class: 'say' }), reached = new Set();
    const chips = Object.fromEntries(PAGES.map(p => [p, h('span', { class: 'chip l15-trip' }, h('span', { class: 'ltr' }, p))]));
    const tour = h('div', { class: 'row', hidden: true }, Object.values(chips));
    let passed = false, won = false;
    const imgs = d => [...d.querySelectorAll('img')];
    /* the links to page p (inside his site); a nav link counts when it has words to tap and sits above the heading */
    const navTo = (d, p) => l15Links(d, 'gallery.html').filter(a => a.site && a.to === p);
    const above = (d, a) => { const h1 = d.querySelector('h1'); return !h1 || !!(a.a.compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING); };
    const { ed } = l15Ed({ site, file: 'gallery.html', start, height: 300, keys: ['href', 'img', 'src', 'alt', 'li', '.html', 'images/'], caret: l15Empty(start),
      goals: [
        l15FrameGoal(),
        { t: L('الروابط الثلاثة في الأعلى', 'The three links at the top'), ok: d => PAGES.every(p => navTo(d, p).some(a => a.text.length >= 2 && above(d, a))),
          hint: d => {
            if (l15Links(d, 'gallery.html').some(a => a.root)) return l15RootHint('index.html');
            const miss = PAGES.filter(p => !navTo(d, p).length);
            if (miss.length) return L('ينقص رابط إلى: `' + miss.join('` و `') + '`. الرابط: `<a href="' + miss[0] + '">…</a>`', 'A link is missing to: `' + miss.join('` and `') + '`. A link: `<a href="' + miss[0] + '">…</a>`');
            const mute = PAGES.find(p => !navTo(d, p).some(a => a.text.length >= 2));
            if (mute) return L('رابط بلا كلمات: اكتب كلمات بين `">` و `</a>` في الرابط إلى `' + mute + '`، مثل: ' + WORDS[mute], 'A link with no words: type words between `">` and `</a>` in the link to `' + mute + '`, like: ' + WORDS[mute]);
            return L('الروابط الثلاثة تُكتب في أعلى الصفحة، قبل العنوان `<h1>`. انقلها فوق العنوان.', 'The three links go at the top of the page, before the heading `<h1>`. Move them above the heading.');
          } },
        { t: L('عنوان `<h1>`', 'A heading `<h1>`'), ok: d => ((d.querySelector('h1') || {}).textContent || '').trim().length >= 2,
          hint: L('تحت الروابط اكتب عنواناً: `<h1>` ثم كلمات ثم `</h1>`', 'Under the links write a heading: `<h1>`, words, then `</h1>`') },
        { t: L('صورة تظهر، ولها `alt`', 'A picture that shows, with an `alt`'), ok: d => imgs(d).length > 0 && !l15BadWidth(d) && imgs(d).every(i => l15Src('gallery.html', i) && (i.getAttribute('alt') || '').trim().length >= 2),
          hint: d => (!imgs(d).length ? L('أضف صورة: `<img src="images/…" alt="…">`', 'Add a picture: `<img src="images/…" alt="…">`')
            : imgs(d).some(i => l15Root(i.getAttribute('src'))) ? l15RootHint('images/ball.jpg')
              : imgs(d).some(i => !l15Src('gallery.html', i)) ? L('صورة مكسورة! قارن مسارها حرفاً حرفاً بمجلد `images`: stadium.jpg و team.jpg و ball.jpg و logo.png.', 'A broken picture! Compare its path letter by letter with the `images` folder: stadium.jpg, team.jpg, ball.jpg and logo.png.')
                : l15BadWidth(d) ? l15WidthHint(l15BadWidth(d))
                  : L('كل صورة تحتاج `alt` يصفها.', 'Every picture needs an `alt` that describes it.')) },
        { t: L('قائمة فيها 3 عناصر', 'A list with 3 items'), ok: d => [...d.querySelectorAll('ul, ol')].some(l => l.querySelectorAll(':scope > li').length >= 3),
          hint: L('أضف قائمة: `<ul>` ثم ثلاثة عناصر `<li>…</li>` ثم `</ul>`', 'Add a list: `<ul>`, then three `<li>…</li>` items, then `</ul>`') },
        { t: L('كل `<li>` داخل قائمة', 'Every `<li>` inside a list'), ok: d => d.querySelectorAll('li').length === d.querySelectorAll('ol > li, ul > li').length,
          hint: L('عنصر `<li>` خارج القائمة. ضعه بين `<ul>` و `</ul>`، أو بين `<ol>` و `</ol>`.', 'An `<li>` is outside the list. Put it between `<ul>` and `</ul>`, or between `<ol>` and `</ol>`.') },
        { t: L('علامات التنصيص', 'Quote marks'), ok: (d, c) => l15Quoted(c, 'a', 'href') && ['src', 'alt', 'width'].every(x => l15Quoted(c, 'img', x)),
          hint: L('ضع كل قيمة بين علامتي تنصيص: `href="…"` و `src="…"` و `alt="…"` و `width="…"`', 'Put every value between quote marks: `href="…"`, `src="…"`, `alt="…"` and `width="…"`') },
      ],
      onPass: e => {
        passed = true; tour.hidden = false;
        const t = timer.stop();
        ckSay(e.msg, L('أنهيت صفحتك الثالثة وحدك في ' + ckTime(t) + '. الآن تجوّل: اضغط الروابط في الجوال حتى تصل إلى الصفحات الثلاث.', 'You finished your third page on your own in ' + ckTime(t) + '. Now tour: tap the links on the phone until you reach all three pages.'), 'gold');
        l15Show(tour);
      },
      onNav: i => {
        if (!passed || won || i.via !== 'link' || !chips[i.to]) return;
        reached.add(i.to); chips[i.to].classList.add('l15-done'); Snd.play('good');
        if (PAGES.some(p => !reached.has(p))) { say(msg, L('بقي ' + PAGES.filter(p => !reached.has(p)).length + ' من 3. اضغط رابطاً آخر.', PAGES.filter(p => !reached.has(p)).length + ' of 3 left. Tap another link.'), 'ok'); return; }
        won = true; Snd.play('win'); FX.confetti(90);
        say(msg, L('ثلاث صفحات تتصل ببعضها، ولا صورة مكسورة. هذه نجمة الدرس!', 'Three pages that link to each other, and no broken picture. That is the lesson’s star!'), 'gold');
        ctx.done(msg);
      } });
    root.append(h('div', { class: 'row' }, timer.el), ed.el, tour, msg);
    timer.start();
    extras(root, ['arHtml']);
  } });

/* ===== 15 · dictionary, 16 · teach-back, 17 · finale ===== */
/* the descriptions are plain text: code in them gets the left-to-right marks */
dictStation({ title: ['إحدى عشرة كلمة صارت لك', 'Eleven words are now yours'], terms: [
  ['list', 'قائمة', 'أشياء بعضها تحت بعض، كل واحد داخل `<li>`', 'Things one under another, each inside an `<li>`'],
  ['ordered list', 'قائمة مرتّبة', '`<ol>`: أرقام 1، 2، 3. الترتيب مهم', '`<ol>`: numbers 1, 2, 3. The order matters'],
  ['unordered list', 'قائمة غير مرتّبة', '`<ul>`: نقاط •. الترتيب لا يهم', '`<ul>`: bullets •. The order does not matter'],
  ['list item', 'عنصر في القائمة', '`<li>`: سطر واحد في القائمة', '`<li>`: one line of a list'],
  ['link (hyperlink)', 'رابط', '`<a>` ينقلك إلى صفحة أخرى', '`<a>` takes you to another page'],
  ['href', 'وجهة الرابط', 'أين يذهب الرابط: `href="facts.html"`', 'Where the link goes: `href="facts.html"`'],
  ['image', 'صورة', '`<img>` يضع صورة، ولا يُغلق', '`<img>` places a picture, and has no closing tag'],
  ['source (src)', 'مصدر الصورة', 'مسار ملف الصورة: `src="images/logo.png"`', 'The path to the picture’s file: `src="images/logo.png"`'],
  ['alternative text (alt)', 'نص بديل يصف الصورة', 'يظهر إذا انكسرت الصورة، ويُقرأ لمن لا يرى', 'Shows if the picture breaks, and is read aloud to people who cannot see'],
  ['relative path', 'مسار نسبي', 'بالنسبة لمكان الملف: `images/logo.png`', 'From where the file is: `images/logo.png`'],
  ['absolute path', 'مسار مطلق', 'العنوان كاملاً: `https://…`', 'The full address: `https://…`'],
].map(t => t.map((x, i) => (i > 1 ? l15I(x) : x))) });

teachStation({
  qs: [
    [['ما الفرق بين `<ol>` و `<ul>`؟ وفي أيّ وسم نكتب كل عنصر في القائمة؟', 'What is the difference between `<ol>` and `<ul>`? And which tag holds each item of a list?'],
      ['`<ol>` قائمة مرتّبة: أرقام 1، 2، 3، والترتيب فيها مهم. `<ul>` قائمة غير مرتّبة: نقاط •، والترتيب لا يهم. وكل عنصر يُكتب داخل `<li>`.', '`<ol>` is an ordered list: numbers 1, 2, 3, and the order matters. `<ul>` is an unordered list: bullets •, and the order does not matter. Each item is written inside `<li>`.']],
    [['اشرح هذا السطر: `<img src="images/logo.png" alt="شعار النادي">`. ولماذا قد تنكسر الصورة؟', 'Explain this line: `<img src="images/logo.png" alt="The club logo">`. And why might the picture break?'],
      ['`<img>` يضع صورة ولا يُغلق. `src` مصدر الصورة: مسار ملفها. `alt` نص بديل يصفها: يظهر إذا انكسرت، ويُقرأ لمن لا يرى. وتنكسر الصورة إذا كان المسار خطأ: اسم المجلد، أو اسم الملف، أو الامتداد.', '`<img>` places a picture and has no closing tag. `src` is the picture’s source: the path to its file. `alt` is alternative text that describes it: it shows if the picture breaks, and is read aloud to people who cannot see. The picture breaks if the path is wrong: the folder name, the file name, or the extension.']],
  ],
  sents: ['A link joins two pages.', 'Every picture needs alt text.', 'I fixed a broken picture.'],
});

finaleStation({
  title: ['صفحتك صارت موقعاً يا مازن', 'Your page became a site, Mazen'],
  shape: ['هذه كوكبة اليوم: صورة 🖼️ فيها جبال وشمس، مثل أيقونة الصورة في الجوالات.', 'This is today’s constellation: a picture 🖼️ with mountains and a sun, like the picture icon on phones.'],
  certK: ['✦ الدرس الخامس عشر: القوائم والروابط والصور ✦', '✦ Lesson fifteen: lists, links and pictures ✦'],
  cert: ['سابق بالروابط، وكتب قوائم مرتّبة وغير مرتّبة، وربط صفحاته ببعضها، ووضع صوراً لها نص بديل، وحلّ لغز الصور المكسورة.', 'raced through links, wrote ordered and unordered lists, linked his pages to each other, placed pictures with alt text, and solved the broken picture mystery.'],
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن: 13 منها تُصحَّح فوراً وترى درجتك الآلية من 21، وآخر سؤالين يصحّحهما الأستاذ.', '15 questions you solve on Mazen’s platform: 13 are marked at once and you see your automatic score out of 21; the teacher marks the last two.']],
    ['🔗', ['ثلاث صفحات وثلاث صور', 'Three pages and three pictures'], ['اكتب في السؤال 14 كود الروابط الثلاثة التي تضعها في أعلى صفحاتك الثلاث: `index.html` و `facts.html` وصفحتك الثالثة. ثم اكتب نصاً بديلاً (alt) لثلاث صور من موضوعك، كأنك تصف كل صورة لشخص لا يرى.', 'In question 14, type the code of the three links you put at the top of your three pages: `index.html`, `facts.html` and your third page. Then write alternative text (alt) for three pictures of your topic, as if describing each picture to someone who cannot see.']],
    ['✏️', ['أفضل 5 · على ورقة', 'Your top 5 · on paper'], ['من الذاكرة: اكتب على ورقة بخط يدك قائمة مرتّبة `<ol>` لأفضل 5 في موضوعك، فيها خمسة عناصر `<li>`، ولا تنسَ `</ol>`. صوّر الورقة وارفع الصورة في السؤال الأخير.', 'From memory: write by hand on a sheet of paper an ordered list `<ol>` of the top 5 in your topic, with five `<li>` items, and do not forget `</ol>`. Photograph the sheet and upload it in the last question.']],
  ],
  next: ['في المرة القادمة: الجداول والنماذج.', 'Next time: tables and forms.'],
  notes: [
    ['نجمة الدرس 15 على المنصة: صفحاته الثلاث تتصل ببعضها، ولا صورة مكسورة. محطة «الصفحة الثالثة» تتحقّق من ذلك.', 'Star 15 on the platform: his three pages link to each other and no picture is broken. The “Third page” station checks exactly that.'],
    ['جرّة الأخطاء: ينقل إلى ملاحظة bug-jar في جواله مدخل الصورة المكسورة.', 'The Bug Jar: he copies the broken-picture entry into the bug-jar note on his phone.'],
    ['ذكّره بالورقة: قائمة أفضل 5 من الذاكرة، ويرفع صورتها في السؤال الأخير من الواجب.', 'Remind him of the paper task: the top-5 list from memory, with a photo uploaded in the last homework question.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس 16.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 16.'],
  ],
});

/* presenter notes are plain text: code written between backticks in them gets the left-to-right marks, so `</a>` never shows as <a/> */
SCENES.forEach(sc => { if (sc.notes) sc.notes = sc.notes.map(n => n.map(l15I)); });
