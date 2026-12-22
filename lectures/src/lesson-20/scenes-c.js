/* ===== pictures for the pages: inline SVG as data: URIs (the preview has no files and no internet) ===== */
const l20Img = svg => 'data:image/svg+xml,' + encodeURIComponent(svg);
/* a square player photo, 120 × 120 */
const L20_PHOTO = l20Img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#8fd0f0"/><rect y="86" width="120" height="34" fill="#3fa34d"/>'
  + '<circle cx="60" cy="47" r="21" fill="#e9b98f"/><path d="M39 44a21 21 0 0 1 42 0c-9-7-33-7-42 0z" fill="#3b2a1e"/><path d="M16 120c4-30 22-44 44-44s40 14 44 44z" fill="#0b6b3a"/>'
  + '<text x="60" y="112" font-size="20" font-family="sans-serif" font-weight="700" fill="#ffffff" text-anchor="middle">9</text></svg>');
/* a football pitch, 2 : 1 */
const L20_PITCH = l20Img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><rect width="200" height="100" fill="#2e9e4f"/><g fill="none" stroke="#ffffff" stroke-width="2" opacity=".85">'
  + '<rect x="6" y="6" width="188" height="88"/><line x1="100" y1="6" x2="100" y2="94"/><circle cx="100" cy="50" r="16"/><rect x="6" y="30" width="22" height="40"/><rect x="172" y="30" width="22" height="40"/></g>'
  + '<circle cx="128" cy="60" r="7" fill="#ffffff"/></svg>');

/* ===== 10 · block and inline: div and span ===== */
SCENES.push({ id: 'blockinline', star: true, name: ['كتلي أم سطري؟', 'Block or inline?'], mins: 7,
  notes: [
    ['`<div>` و `<span>` صندوقان عاديّان بلا معنى خاص، نستعملهما لنجمع أشياء وننسّقها. `<div>` عنصر كتلي (block)، و `<span>` عنصر سطري (inline).', '`<div>` and `<span>` are plain boxes with no special meaning; we use them to group things and style them. `<div>` is a block element, `<span>` an inline one.'],
    ['الكتلي يبدأ في سطر جديد ويأخذ عرض السطر كله، ويقبل `width` و `height`. السطري يجلس داخل السطر بعرض كلامه، و `width` و `height` لا يعملان عليه.', 'A block element starts on a new line, takes the whole width of the line, and accepts `width` and `height`. An inline element sits inside the line, as wide as its words, and `width` and `height` do not work on it.'],
    ['للدقة: الصورة `<img>` تجلس في السطر أيضاً، لكنها تقبل العرض والارتفاع لأنها صورة. الكلام هنا عن العناصر السطرية العادية، مثل `<span>` و `<a>` و `<b>`.', 'To be exact: a picture `<img>` also sits in the line, but it accepts width and height because it is a picture. This is about plain inline elements, like `<span>`, `<a>` and `<b>`.'],
    ['بعد التشغيل: زرّا «افحص» يرسمان صندوق كل عنصر في أدوات المطوّر، بحجمه الحقيقي على الشاشة.', 'After the run: the two “Inspect” buttons draw each element’s box in DevTools, at its real size on the screen.'],
  ],
  render(root, ctx) {
    head(root, this, L('صندوق كتلي وصندوق سطري', 'A block box and an inline box'),
      l20R(L('`<div>` و `<span>` صندوقان عاديّان. أعطِ الاثنين `width: 150px;` ثم شغّل: هل يطيعان معاً؟', '`<div>` and `<span>` are two plain boxes. Give both `width: 150px;`, then run: do both obey?')));
    const page = { base: l20Base, body: '<div>⚽ ' + l20Club() + '</div>\n<p>' + L('هدّاف النادي: ', 'The club’s top scorer: ') + '<span>' + L('ناصر', 'Nasser') + '</span>' + L('، رقم 9', ', number 9') + '</p>' };
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    let who = 'div';
    const wHint = (m, c, sel) => {
      const el = m.q(sel), want = sel === 'div' ? 'block' : 'inline';
      if (getComputedStyle(el).display !== want) return L('اترك `display` كما هو في هذه المحطة: نريد أن نرى ما يفعله `' + sel + '` وحده.', 'Leave `display` as it is in this station: we want to see what `' + sel + '` does on its own.');
      return l20On(c, el, 'width').length ? L('اجعل عرض `' + sel + '` بالضبط `width: 150px;` لنقارن بينهما.', 'Make `' + sel + '` exactly `width: 150px;` so we can compare the two.') : l20Where(c, el, sel, 'width', 'width: 150px;');
    };
    /* the span's width as written: a plain inline box ignores it, so only his rules can show it */
    const spanW = (m, c) => { const rs = l20On(c, m.q('span'), 'width'); return rs.length ? rs[rs.length - 1].style.getPropertyValue('width') : ''; };
    const lab = l20Lab(root, { page, start: 'div {\n  background: gold;\n  \n}\nspan {\n  background: skyblue;\n  \n}', caret: '\n}', keys: ['width', 'px'], inspect: () => who, dev: () => ({ tip: true }),
      goals: [
        { t: L('`div` عرضه 150: `width: 150px`', '`div` is 150 wide: `width: 150px`'), ok: m => { const d = m.q('div'); return getComputedStyle(d).display === 'block' && Math.abs(l20Px(d, 'width') - 150) < .01; }, hint: (m, c) => wHint(m, c, 'div') },
        { t: L('و `span` أيضاً: `width: 150px`', 'And `span` too: `width: 150px`'), ok: (m, c) => getComputedStyle(m.q('span')).display === 'inline' && spanW(m, c) === '150px', hint: (m, c) => wHint(m, c, 'span') },
      ],
      pass: L('انظر إلى الجوال: `<div>` صار عرضه 150، و `<span>` بقي بعرض كلامه!', 'Look at the phone: `<div>` became 150 wide, and `<span>` stayed as wide as its words!'),
      onPass: () => {
        insp.hidden = false; card.hidden = false; l20Later(ctx, () => l20Show(card), 500);
        runQuiz(ctx, card, msg, [
          { q: L('أعطيت الاثنين العرض نفسه. أيّهما أطاعه؟', 'You gave both the same width. Which one obeyed?'),
            opts: [[l20R(L('`<div>` فقط', 'Only `<div>`')), true], [l20R(L('`<span>` فقط', 'Only `<span>`')), false], [L('الاثنان', 'Both'), false]],
            ok: l20I(L('صحيح: `<div>` عنصر كتلي (block)، يبدأ في سطر جديد ويقبل العرض والارتفاع.', 'Correct: `<div>` is a block element: it starts on a new line and accepts width and height.')),
            no: L('انظر إلى الجوال: أيّ لون صار عرضه 150؟ الذهبي أم الأزرق؟', 'Look at the phone: which colour became 150 wide, the gold or the blue?') },
          { q: l20I(L('لماذا تجاهل `<span>` العرض؟', 'Why did `<span>` ignore the width?')),
            opts: [[l20R(L('لأنه عنصر سطري (inline): يجلس داخل السطر بعرض كلامه، و `width` لا يعمل عليه', 'Because it is an inline element: it sits inside the line as wide as its words, and `width` does not work on it')), true],
              [L('لأن 150 رقم كبير', 'Because 150 is a big number'), false], [L('لأن لونه أزرق', 'Because it is blue'), false]],
            ok: l20I(L('نعم. و `height` أيضاً لا يعمل على العنصر السطري العادي.', 'Yes. And `height` does not work on a plain inline element either.')),
            no: l20I(L('`<span>` يجلس داخل جملة. هل يستطيع أن يكبر دون أن يكسر السطر؟', '`<span>` sits inside a sentence. Can it grow without breaking the line?')) },
          { q: l20I(L('من أيّ نوع `<p>` و `<h1>`؟', 'What kind are `<p>` and `<h1>`?')),
            opts: [[L('كتليّان (block): كل واحد يبدأ في سطر جديد', 'Block: each one starts on a new line'), true], [L('سطريّان (inline): يجلسان داخل السطر', 'Inline: they sit inside the line'), false]],
            ok: l20I(L('صحيح. و `<a>` و `<b>` و `<span>` سطرية (inline).', 'Correct. And `<a>`, `<b>` and `<span>` are inline.')),
            no: L('هل رأيت فقرتين في سطر واحد من قبل؟', 'Have you ever seen two paragraphs on one line?') },
        ], (n, el) => {
          ckSay(msg, L('`<div>` صندوق كتلي، و `<span>` صندوق سطري. اضغط «افحص» لترى حجم كل واحد في أدوات المطوّر.', '`<div>` is a block box and `<span>` an inline box. Tap “Inspect” to see each one’s size in DevTools.'), 'gold');
          ctx.done(el);
        });
      } });
    const look = sel => { who = sel; const el = lab.M.q(sel); if (el && lab.box) lab.dev.show(l20Box(el), { tip: true }); Snd.play('click'); };
    const insp = h('div', { class: 'row l20-insp', hidden: true },
      ['div', 'span'].map(t => h('button', { class: 'btn ghost', type: 'button', onclick: () => look(t) }, L('🔍 افحص ', '🔍 Inspect '), h('code', { class: 'ltr' }, '<' + t + '>'))));
    root.append(lab.ed.el, insp, card, msg);
  } });

/* ===== 11 · practice 3: a round picture ===== */
SCENES.push({ id: 'radius', star: true, name: ['صورة دائرية', 'A round picture'], mins: 6,
  notes: [
    ['`border-radius` (انحناء الزوايا) يُدوِّر الزوايا. رقم صغير مثل `12px` زوايا ناعمة، و `50%` على صورة مربعة يصنع دائرة.', '`border-radius` rounds the corners. A small number like `12px` gives soft corners, and `50%` on a square picture makes a circle.'],
    ['`50%` تعني نصف العرض ونصف الارتفاع. على مستطيل تصنع شكلاً بيضاوياً، لا دائرة.', '`50%` means half the width and half the height. On a rectangle it makes an oval, not a circle.'],
    ['دعه يجرّب `20px` أولاً، ثم `50%`. أن يرى الزوايا تكبر شيئاً فشيئاً أجمل من أن يُقال له.', 'Let him try `20px` first, then `50%`. Watching the corners grow beats being told.'],
  ],
  render(root, ctx) {
    head(root, this, L('اجعل الصورة دائرة', 'Make the picture a circle'),
      [L('صورة اللاعب مربعة، 120 × 120. انحناء الزوايا ', 'The player’s photo is a square, 120 × 120. Rounding the corners '), l20W('انحناء الزوايا', 'border-radius'), l20R(L(' يُدوِّرها: جرّب `20px`، ثم اجعلها دائرة.', ' does it: try `20px`, then make it a circle.'))]);
    const page = { base: l20Base + '\n.photo { display: block; }',
      body: '<img class="photo" src="' + L20_PHOTO + '" width="120" height="120" alt="' + L('صورة اللاعب ناصر', 'Nasser’s photo') + '">\n<p>⚽ ' + L('ناصر · رقم 9', 'Nasser · number 9') + '</p>' };
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const lab = l20Lab(root, { page, start: '.photo {\n  \n}', caret: '\n}', keys: ['border-radius', '%', 'px'], height: 230,
      goals: [{ t: L('الصورة دائرة', 'The picture is a circle'), ok: m => l20Circle(m.q('.photo')), hint: (m, c) => l20CircleHint(m, c, '.photo') }],
      pass: L('صورة دائرية ✓ هكذا تُصنع كثير من صور الحسابات الدائرية في المواقع.', 'A round picture ✓ Many round profile pictures on websites are made like this.'),
      onPass: () => {
        card.hidden = false; l20Later(ctx, () => l20Show(card), 500);
        runQuiz(ctx, card, msg, [{
          q: l20I(L('`border-radius: 50%` جعل الصورة المربعة دائرة. وعلى صورة مستطيلة، أعرض من ارتفاعها؟', '`border-radius: 50%` made the square picture a circle. And on a rectangle, wider than it is high?')),
          opts: [[L('تصير بيضاوية (oval)', 'It becomes an oval'), true], [L('تصير دائرة أيضاً', 'It becomes a circle too'), false], [L('لا يتغيّر شيء', 'Nothing changes'), false]],
          ok: l20I(L('صحيح: `50%` نصف العرض ونصف الارتفاع، فالمستطيل يصير بيضاوياً. للدائرة تحتاج مربعاً.', 'Correct: `50%` is half the width and half the height, so a rectangle becomes an oval. A circle needs a square.')),
          no: L('50% من العرض و 50% من الارتفاع. هل هما الرقم نفسه في المستطيل؟', '50% of the width and 50% of the height. Are they the same number in a rectangle?') }], (n, el) => {
          ckSay(msg, L('رقم مثل `12px` يعطي زوايا ناعمة، و `50%` على مربع يعطي دائرة.', 'A number like `12px` gives soft corners, and `50%` on a square gives a circle.'), 'gold');
          ctx.done(el);
        });
      } });
    root.append(lab.ed.el, card, msg);
  } });

/* ===== 12 · practice 2: a player card ===== */
SCENES.push({ id: 'card', star: true, name: ['بطاقة لاعب', 'A player card'], mins: 9,
  notes: [
    ['بطاقة كاملة: صورة، واسم، وسطران. يضيف أربعة أشياء تعلّمها: حشوة، وحدّاً، وزوايا مستديرة، وظلاً.', 'A whole card: a picture, a name and two lines. He adds four things he learned: padding, a border, round corners and a shadow.'],
    ['`box-shadow: 0 4px 10px gray` يعني: 0 إلى اليمين، و 4 إلى الأسفل، و 10 نعومة (ضبابية)، ثم اللون.', '`box-shadow: 0 4px 10px gray` means: 0 to the right, 4 down, 10 of blur, then the colour.'],
    ['هذه البطاقة هي الواجب أ: يعيد بناءها من الذاكرة في السؤال 14 على المنصة.', 'This card is homework A: he rebuilds it from memory in question 14 on the platform.'],
  ],
  render(root, ctx) {
    head(root, this, L('بطاقة لاعب بظلّ', 'A player card with a shadow'),
      [L('البطاقة البيضاء لها عرض فقط. أعطها حشوة، وحدّاً، وزوايا مستديرة، وظلاً ', 'The white card only has a width. Give it padding, a border, round corners and a shadow '), l20W('ظلّ', 'box-shadow'), l20R(L(': `box-shadow: 0 4px 10px gray;`', ': `box-shadow: 0 4px 10px gray;`'))]);
    const page = { base: l20Base + '\nbody { background: #e6ecf5; }\n.card img { display: block; width: 100%; height: auto; }\n.card h2 { margin: 8px 0 4px; }\n.card p { margin: 4px 0; }',
      body: '<div class="card">\n<img src="' + L20_PITCH + '" width="200" height="100" alt="' + L('ملعب كرة قدم', 'A football pitch') + '">\n<h2>⚽ ' + L('ناصر', 'Nasser') + '</h2>\n<p>' + L('المهاجم · رقم 9', 'Striker · number 9') + '</p>\n<p>' + L('هدّاف ', 'Top scorer of the ') + l20Club() + '</p>\n</div>' };
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const lab = l20Lab(root, { page, start: '.card {\n  background: white;\n  width: 220px;\n  \n}', caret: '\n}', inspect: '.card', dev: { focus: 'padding' }, height: 310,
      keys: ['padding', 'border', 'border-radius', 'box-shadow', 'px', { label: 'solid', text: ' solid' }, { label: 'gray', text: ' gray' }],
      goals: [
        { t: L('حشوة من الجهات الأربع', 'Padding on all four sides'), ok: m => l20Box(m.q('.card')).p.every(v => v > 0), hint: (m, c) => l20PadHint(m, c, '.card') },
        { t: L('حدّ تراه', 'A border you can see'), ok: m => l20Bordered(m.q('.card')), hint: (m, c) => l20BorderHint(m, c, '.card') },
        { t: L('زوايا مستديرة', 'Round corners'), ok: m => l20Rounded(m.q('.card')), hint: (m, c) => l20RoundHint(m, c, '.card') },
        { t: L('ظلّ تراه', 'A shadow you can see'), ok: m => l20Shadowed(m.q('.card')), hint: (m, c) => l20ShadowHint(m, c, '.card') },
      ],
      pass: L('بطاقة لاعب حقيقية ✓ حشوة، وحدّ، وزوايا مستديرة، وظلّ.', 'A real player card ✓ Padding, a border, round corners and a shadow.'),
      onPass: () => {
        card.hidden = false; l20Later(ctx, () => l20Show(card), 500);
        runQuiz(ctx, card, msg, [{
          q: l20I(L('في `box-shadow: 0 4px 10px gray`، ماذا يعني `4px`؟', 'In `box-shadow: 0 4px 10px gray`, what does `4px` mean?')),
          opts: [[L('كم ينزل الظلّ إلى الأسفل', 'How far down the shadow goes'), true], [L('سُمك الحدّ', 'The border’s thickness'), false], [L('حجم الخط', 'The font size'), false]],
          ok: l20I(L('صحيح: الرقم الأول كم يميناً (`0`)، والثاني كم إلى الأسفل (`4px`)، والثالث النعومة (`10px`)، ثم اللون.', 'Correct: the first number is how far right (`0`), the second how far down (`4px`), the third the blur (`10px`), then the colour.')),
          no: L('جرّب: غيّر 4 إلى 20 وشغّل. ماذا تحرّك؟', 'Try it: change 4 to 20 and run. What moved?') }], (n, el) => {
          say(msg, L('هذه البطاقة هي واجبك الأول: ستكتبها من ذاكرتك على المنصة.', 'This card is your first homework: you will write it from memory on the platform.'), 'gold');
          ctx.done(el);
        });
      } });
    root.append(lab.ed.el, card, msg);
  } });

/* ===== 13 · the ⭐ trick: * { outline: 1px solid red; } shows every box ===== */
SCENES.push({ id: 'outline', star: true, name: ['كل شيء صندوق ⭐', 'All boxes ⭐'], mins: 5,
  notes: [
    ['حيلة المحترفين: `* { outline: 1px solid red; }`. النجمة `*` تختار كل عنصر، فيظهر حول كل صندوق خطّ أحمر.', 'A pro trick: `* { outline: 1px solid red; }`. The star `*` picks every element, so a red line shows around every box.'],
    ['لماذا `outline` لا `border`؟ لأن `outline` (الخط الخارجي) لا يأخذ مكاناً: يُرسم فوق الصفحة، فلا يتحرّك شيء. أما `border` فيكبّر كل صندوق.', 'Why `outline` and not `border`? Because an outline takes no space: it is drawn over the page, so nothing moves. A `border` makes every box bigger.'],
    ['بعد الدرس: حين تضيع في صفحة، أضف هذا السطر لترى الصناديق، ثم احذفه.', 'After the lesson: when a page confuses him, he adds this line to see the boxes, then deletes it.'],
  ],
  render(root, ctx) {
    head(root, this, L('⭐ اكشف كل الصناديق', '⭐ Show every box'),
      l20R(L('صفحة النادي كاملة، ومربّع الكود فارغ. اكتب سطراً واحداً يرسم خطاً حول كل عنصر: `* { outline: 1px solid red; }`', 'The whole club page, and an empty box. Write one line that draws a line around every element: `* { outline: 1px solid red; }`')));
    const page = { base: l20Base + '\nheader { background: #0b6b3a; color: white; }\nheader a { color: #ffd54f; }\nfooter { color: #555; font-size: 13px; }',
      body: ['<header>', '<h1>⚽ ' + l20Club() + '</h1>', '<nav><a href="#">' + L('الرئيسية', 'Home') + '</a> · <a href="#">' + L('اللاعبون', 'Players') + '</a> · <a href="#">' + L('المباريات', 'Matches') + '</a></nav>', '</header>',
        '<main>', '<h2>' + L('آخر الأخبار', 'Latest news') + '</h2>', '<p>' + L('فاز الصقور على النجوم 3 - 1.', 'The Falcons beat the Stars 3 - 1.') + '</p>',
        '<ul><li>🧤 ' + L('سالم', 'Salem') + '</li><li>🛡️ ' + L('فهد', 'Fahad') + '</li><li>⚽ ' + L('ناصر', 'Nasser') + '</li></ul>', '</main>',
        '<footer><p>© 2026 ' + l20Club() + '</p></footer>'].join('\n') };
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const els = m => [...m.body().querySelectorAll('*')];
    const lined = e => { const s = getComputedStyle(e); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0; };
    const lab = l20Lab(root, { page, start: '', caret: 0, keys: ['*', 'outline', 'px', { label: 'solid', text: ' solid' }, { label: 'red', text: ' red' }], height: 340,
      goals: [{ t: L('خطّ حول كل عنصر في الصفحة', 'A line around every element on the page'), ok: m => els(m).every(lined),
        hint: (m, c) => {
          const all = els(m), lack = all.find(e => !lined(e));
          const framed = e => { const s = getComputedStyle(e); return L20_SIDES.every(d => s['border' + d + 'Style'] !== 'none' && parseFloat(s['border' + d + 'Width']) > 0); };
          if (!all.some(lined)) {
            if (all.every(framed)) return L('استعملت `border`: الحدّ يكبّر كل صندوق فيتحرّك كل شيء. `outline` يرسم الخط نفسه ولا يأخذ مكاناً: اكتب `outline` بدلاً منه.', 'You used `border`: a border makes every box bigger, so everything moves. `outline` draws the same line and takes no space: type `outline` instead.');
            const rs = l20Rules(c).filter(r => l20Sets(r, 'outline'));
            if (!rs.length) return L('اكتب قاعدة لكل العناصر: `* { outline: 1px solid red; }`. النجمة `*` تختار كل عنصر في الصفحة.', 'Write a rule for every element: `* { outline: 1px solid red; }`. The star `*` picks every element on the page.');
            /* a rule whose own line can be drawn: then the words are fine and the selector is what is wrong */
            const seen = rs.find(r => !/^(none|initial)?$/.test(r.style.getPropertyValue('outline-style')) &&parseFloat(r.style.getPropertyValue('outline-width') || '1') !== 0);
            if (!seen) return L('`outline` مثل `border`: ثلاث كلمات، السُّمك ونوع الخط واللون: `outline: 1px solid red;`', '`outline` is like `border`: three words, thickness, line style and colour: `outline: 1px solid red;`');
            const sel = seen.sel.trim();
            if (/^(html|body|:root)$/i.test(sel)) return L('`' + sel + '` عنصر واحد: الخط يُرسم حول الصفحة كلها فقط. اكتب النجمة `*` قبل `{` لتختار كل عنصر: `* { outline: 1px solid red; }`', '`' + sel + '` is one element: the line goes only around the whole page. Type the star `*` before `{` to pick every element: `* { outline: 1px solid red; }`');
            return L('قاعدتك لـ `' + sel + '` لا تختار أيّ عنصر في هذه الصفحة. اكتب النجمة `*` قبل `{` لتختار كل عنصر: `* { outline: 1px solid red; }`', 'Your rule for `' + sel + '` picks no element on this page. Type the star `*` before `{` to pick every element: `* { outline: 1px solid red; }`');
          }
          return L('`<' + lack.tagName.toLowerCase() + '>` ما زال بلا خط. النجمة `*` تختار كل العناصر مرة واحدة: `* { outline: 1px solid red; }`', '`<' + lack.tagName.toLowerCase() + '>` has no line yet. The star `*` picks every element at once: `* { outline: 1px solid red; }`');
        } }],
      pass: L('كل شيء صندوق ✓ العناوين، والروابط، وكل سطر في القائمة.', 'Everything is a box ✓ The headings, the links, every line of the list.'),
      onPass: () => {
        card.hidden = false; l20Later(ctx, () => l20Show(card), 500);
        runQuiz(ctx, card, msg, [
          { q: L('ماذا كشف لك الخط الأحمر؟', 'What did the red line show you?'),
            opts: [[L('أن كل عنصر في الصفحة صندوق', 'That every element on the page is a box'), true], [L('أن في الصفحة خطأ', 'That the page has a mistake'), false], [L('أن الصفحة صارت حمراء', 'That the page turned red'), false]],
            ok: L('صحيح: العنوان صندوق، والرابط صندوق، وكل سطر في القائمة صندوق.', 'Correct: a heading is a box, a link is a box, every line of the list is a box.'),
            no: L('انظر حول ماذا رُسم الخط: حول عنصر واحد أم حول كل عنصر؟', 'Look at what the line is drawn around: one element, or every element?') },
          { q: l20I(L('لماذا نستعمل `outline` هنا لا `border`؟', 'Why do we use `outline` here and not `border`?')),
            opts: [[l20R(L('لأن `outline` لا يأخذ مكاناً، فلا يتحرّك شيء في الصفحة', 'Because `outline` takes no space, so nothing on the page moves')), true],
              [l20R(L('لأن `border` لا يقبل اللون الأحمر', 'Because `border` cannot be red')), false], [L('لا فرق بينهما', 'There is no difference'), false]],
            ok: l20I(L('نعم: `border` يكبّر كل صندوق، و `outline` يُرسم فوقه فقط.', 'Yes: `border` makes every box bigger, and `outline` is only drawn on top.')),
            no: l20I(L('تذكّر: الحدّ `border` جزء من عرض الصندوق الحقيقي. وماذا يحدث لو كبر كل صندوق؟', 'Remember: the `border` is part of the box’s real width. And what happens if every box grows?')) },
        ], (n, el) => {
          say(msg, L('حيلة المحترفين: حين تضيع في صفحة، أضف هذا السطر لترى صناديقها، ثم احذفه.', 'A pro trick: when a page confuses you, add this line to see its boxes, then delete it.'), 'gold');
          ctx.done(el);
        });
      } });
    root.append(lab.ed.el, card, msg);
  } });

/* ===== 14 · alone: his business card ===== */
SCENES.push({ id: 'alone', star: true, name: ['وحدك: بطاقة عملك', 'Alone: your card'], mins: 10,
  notes: [
    ['هذه المحطة وحده: الأستاذ صامت. القائمة تحت الصندوق هي المطلوب، وتُعلَّم بعد كل «شغّل».', 'This station is his alone: you stay silent. The list under the box is the task, and it ticks after every “Run”.'],
    ['التلميح الأحمر بعد «شغّل» هو المساعدة الوحيدة المسموحة.', 'The red hint after “Run” is the only help allowed.'],
    ['دائرة الحرف الأول تحتاج ثلاثة أشياء: عرضاً وارتفاعاً متساويين، و `border-radius: 50%`، ولون خلفية.', 'The initial’s circle needs three things: the same width and height, `border-radius: 50%`, and a background colour.'],
    ['الساعة للتنظيم فقط. المحرّر لا يحفظ كوده: للواجب (السؤال الأخير) يفتح المحطة في البيت ويكتبها من جديد، ثم يصوّر الشاشة.', 'The clock is only for pacing. The editor does not save his code: for the homework (the last question) he opens the station at home, types it again, then takes a screenshot.'],
  ],
  render(root, ctx) {
    head(root, this, L('وحدك: بطاقة عملك', 'Alone: your business card'),
      L('بطاقة باسمك، والصفحة جاهزة. نسّقها وحدك: اضغط «▶ شغّل» متى شئت، والقائمة تضع علامة ✓ وحدها.', 'A card with your name; the page is ready. Style it on your own: press “▶ Run” whenever you like, and the list ticks itself.'));
    const timer = ckTimer(ctx);
    const page = { base: l20Base + '\nbody { background: #e6ecf5; }\n.bcard { background: white; width: 240px; text-align: center; }\n.bcard h2 { margin: 8px 0 2px; }\n.bcard p { margin: 2px 0; color: #444; }\n.initials { display: flex; align-items: center; justify-content: center; margin: 0 auto; font-size: 26px; font-weight: bold; }',
      body: '<div class="bcard">\n<div class="initials">' + L('م', 'M') + '</div>\n<h2>' + L('مازن', 'Mazen') + '</h2>\n<p>Web Developer in training</p>\n<p>🎓 ' + L('دبلوم برمجة الويب', 'Web Programming Diploma') + '</p>\n</div>' };
    const ini = m => m.q('.initials');
    const lab = l20Lab(root, { page, start: '.bcard {\n  \n}\n.initials {\n  \n}', caret: '\n}', height: 280,
      keys: ['padding', 'border', 'border-radius', 'box-shadow', 'width', 'height', 'background', 'px', { label: 'solid', text: ' solid' }],
      goals: [
        { t: L('`.bcard`: حشوة', '`.bcard`: padding'), ok: m => l20Box(m.q('.bcard')).p.every(v => v > 0), hint: (m, c) => l20PadHint(m, c, '.bcard') },
        { t: L('`.bcard`: حدّ تراه', '`.bcard`: a border you can see'), ok: m => l20Bordered(m.q('.bcard')), hint: (m, c) => l20BorderHint(m, c, '.bcard') },
        { t: L('`.bcard`: زوايا مستديرة', '`.bcard`: round corners'), ok: m => l20Rounded(m.q('.bcard')), hint: (m, c) => l20RoundHint(m, c, '.bcard') },
        { t: L('`.bcard`: ظلّ', '`.bcard`: a shadow'), ok: m => l20Shadowed(m.q('.bcard')), hint: (m, c) => l20ShadowHint(m, c, '.bcard') },
        { t: L('`.initials`: لون خلفية', '`.initials`: a background colour'), ok: m => { const s = getComputedStyle(ini(m)); return s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.backgroundImage !== 'none'; },
          hint: (m, c) => l20Where(c, ini(m), '.initials', 'background-color', 'background: gold;') },
        { t: L('`.initials`: دائرة', '`.initials`: a circle'), ok: m => l20Circle(ini(m)), hint: (m, c) => l20CircleHint(m, c, '.initials', 64) },
      ],
      pass: L('بطاقة عملك جاهزة ✓', 'Your business card is ready ✓'),
      onPass: e => {
        const t = timer.stop(); S.alone = t; save();
        ckSay(e.msg, L(`بطاقة عمل كاملة، وحدك، في ${ckTime(t)}. أنت الآن تتحكّم في الصناديق.`, `A whole business card, on your own, in ${ckTime(t)}. You control the boxes now.`), 'gold');
        Snd.play('win'); FX.confetti(90);
        ctx.done(e.el);
      } });
    root.append(h('div', { class: 'row' }, timer.el), lab.ed.el);
    timer.start();
  } });

/* ===== 15 · dictionary, 16 · teach-back, 17 · finale ===== */
dictStation({ title: ['عشر كلمات صارت لك', 'Ten words are now yours'], terms: [
  ['box model', 'نموذج الصندوق', 'كل عنصر صندوق بأربع طبقات: المحتوى، والحشوة، والحدّ، والهامش', 'Every element is a box with four layers: content, padding, border, margin'],
  ['content', 'المحتوى', 'الكلام أو الصورة في وسط الصندوق', 'The words or the picture in the middle of the box'],
  ['padding', 'الحشوة', 'المسافة داخل الصندوق، بين المحتوى والحدّ', 'The space inside the box, between the content and the border'],
  ['border', 'الحدّ، الإطار', 'الخط حول الحشوة، مثل `4px solid green`', 'The line around the padding, like `4px solid green`'],
  ['margin', 'الهامش', 'المسافة خارج الصندوق، بينه وبين ما حوله', 'The space outside the box, between it and what is around it'],
  ['width and height', 'العرض والارتفاع', 'حجم المحتوى (في الوضع الأصلي): `width` و `height`', 'The content’s size (by default): `width` and `height`'],
  ['pixel', 'بكسل: نقطة على الشاشة', 'وحدة القياس في CSS: `px`', 'CSS’s unit of size: `px`'],
  ['shadow', 'ظلّ', '`box-shadow` يرسم ظلاً حول الصندوق', '`box-shadow` draws a shadow around the box'],
  ['block', 'عنصر كتلي', 'يبدأ في سطر جديد، مثل `<div>` و `<p>`', 'Starts on a new line, like `<div>` and `<p>`'],
  ['inline', 'عنصر سطري', 'يجلس داخل السطر، مثل `<span>`', 'Sits inside the line, like `<span>`'],
].map(t => t.map(ckIso)) });

teachStation({
  qs: [
    [['ما الفرق بين الحشوة (padding) والهامش (margin)؟ وكيف تعرف أيّهما تنظر إليه؟', 'What is the difference between padding and margin? And how do you tell which one you are looking at?'],
      ['الحشوة مسافة داخل الحدّ، بين المحتوى والحدّ، ولون الخلفية يملؤها. والهامش مسافة خارج الحدّ، بين الصندوق والصناديق حوله، ولا لون له. أنظر أين خطّ الحدّ: الفراغ داخله حشوة، وخارجه هامش.', 'Padding is space inside the border, between the content and the border, and the background colour fills it. Margin is space outside the border, between the box and the boxes around it, and it has no colour. I look for the border line: a gap inside it is padding, a gap outside it is margin.']],
    [['كتبت `width: 200px` و `padding: 20px` و `border: 5px solid green`. كم عرض الصندوق على الشاشة؟ وكيف تجعله 200؟', 'You typed `width: 200px`, `padding: 20px` and `border: 5px solid green`. How wide is the box on the screen? And how do you make it 200?'],
      ['250: `200 + 20 + 20 + 5 + 5`، والهامش لا يدخل. وإذا أضفت `box-sizing: border-box;` صار الصندوق كله 200، والحشوة والحدّ داخله، فيصغر المحتوى إلى 150.', '250: `200 + 20 + 20 + 5 + 5`, and the margin does not count. If I add `box-sizing: border-box;` the whole box becomes 200, with the padding and border inside it, so the content shrinks to 150.']],
  ],
  sents: ['Everything on a web page is a box.', 'Padding is inside, margin is outside.', 'I made a picture into a circle.'],
});

finaleStation({
  title: ['صناديقك صارت تحت أمرك يا مازن', 'Your boxes do what you say now, Mazen'],
  shape: ['هذه كوكبة اليوم: صندوق هدية 🎁 بشريطه وعقدته، مثل الصندوق الذي فتحته في أول الدرس.', 'This is today’s constellation: a gift box 🎁 with its ribbon and bow, like the box you opened at the start of the lesson.'],
  certK: ['✦ الدرس العشرون: نموذج الصندوق ✦', '✦ Lesson twenty: the box model ✦'],
  cert: ['عرف طبقات الصندوق الأربع، وقاس العرض الحقيقي في أدوات المطوّر وجعله 200 بالضبط، وصنع بطاقة لاعب بظلّ وصورة دائرية.', 'learned the four layers of a box, measured the real width in DevTools and made it exactly 200, and built a player card with a shadow and a round picture.'],
  badges: () => (S.alone ? ['⏱ ' + L('بطاقة عملك في ', 'Business card in ') + ckTime(S.alone)] : []),
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن: 13 منها تُصحَّح فوراً وترى درجتك الآلية من 22، وآخر سؤالين يصحّحهما الأستاذ.', '15 questions you solve on Mazen’s platform: 13 are marked at once and you see your automatic score out of 22; the teacher marks the last two.']],
    ['🃏', ['البطاقة من الصفر', 'The card from blank'], ['في السؤال 14 اكتب من ذاكرتك CSS للبطاقة `.card`: حشوة `padding`، وحدّاً بثلاث كلمات `border`، وزوايا مستديرة `border-radius`، وظلاً `box-shadow`.', 'In question 14, write from memory the CSS for the card `.card`: `padding`, a three-word `border`, round corners with `border-radius`, and a `box-shadow`.']],
    ['📸', ['بطاقة عملك · صورة', 'Your business card · a screenshot'], ['في البيت افتح محطة «وحدك: بطاقة عملك» في محاضرة الدرس 20، واكتبها حتى تظهر البطاقة ودائرة الحرف الأول. صوّر الشاشة وارفع الصورة في السؤال الأخير.', 'At home, open the station “Alone: your business card” in the lesson 20 lecture and type it until the card and the initial’s circle show. Take a screenshot and upload it in the last question.']],
  ],
  next: ['في المرة القادمة: Flexbox (الصندوق المرن)، وقائمة تنقّل حقيقية، وبطاقات.', 'Next time: Flexbox, a real navigation bar, and cards.'],
  notes: [
    ['نجمة الدرس 20 على المنصة: يشير إلى أيّ فراغ ويقول: حشوة أم هامش. جرّبها معه على موقعين أو ثلاثة من جواله.', 'Star 20 on the platform: he points at any gap and says whether it is padding or margin. Try it with him on two or three websites on his phone.'],
    ['ذكّره بالواجب: البطاقة من الذاكرة في السؤال 14، وصورة بطاقة عمله في السؤال الأخير. المحرّر لا يحفظ كوده، فسيكتبها من جديد في البيت.', 'Remind him of the homework: the card from memory in question 14, and a screenshot of his business card in the last question. The editor does not save his code, so he types it again at home.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس 21.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 21.'],
  ],
});

/* presenter notes are plain text: isolate the code written between backticks in every note of this lesson */
SCENES.forEach(s => { if (s.notes) s.notes = l20N(s.notes); });
