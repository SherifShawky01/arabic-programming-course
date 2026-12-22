/* ===== lesson 19 · stations 12-17: only that one, DevTools, the night file, alone, dictionary, teach-back, finale ===== */
const L19_PROPS = ['color', 'backgroundColor', 'fontSize', 'fontFamily', 'textAlign'];
const l19Moved = (K, el) => L19_PROPS.some(p => K.changed(el, p));
const L19_CSSN = { color: ['color'], backgroundColor: ['background', 'background-color'], fontSize: ['font-size', 'font'], fontFamily: ['font-family', 'font'], textAlign: ['text-align'] };
/* the rule of his sheet that changed this property of this element (prop: the first one that changed), found on the element
   itself or, for what is inherited, on one of its parents. own = the rule picks the element itself. */
function l19Culprit(K, el, prop) {
  const names = L19_CSSN[prop || L19_PROPS.find(p => K.changed(el, p))] || [];
  for (let e = el; e; e = e.parentElement) { const r = l19For(K, e).filter(x => x.decls.some(([q]) => names.includes(q))).pop(); if (r) return { sel: r.sel, own: e === el }; }
  return null;
}
/* the rule of his sheet whose selector names this class or id (.news, p.news, #top …) and declares one of these properties */
const l19By = (K, el, mark, props) => l19For(K, el).some(r => r.sel.split(',').some(p => p.includes(mark) && el.matches(l19Pseudo(p.trim()))) && r.decls.some(([p]) => props.includes(p)));

/* ===== 12 · only that one: a class for two, an id for one ===== */
SCENES.push({ id: 'drill', star: true, name: ['واحدة فقط', 'Only that one'], mins: 7,
  notes: [
    ['الصفحة جاهزة فيها `class` و `id`. هو يكتب CSS فقط: قاعدة للصنف `.news` وقاعدة للمعرّف `#top`.', 'The page is ready with `class` and `id`. He types only CSS: a rule for the class `.news` and a rule for the id `#top`.'],
    ['أخطاء متوقّعة والتلميح يشرحها: `#news` (الصنف بنقطة)، و `.top` (المعرّف بعلامة #)، و `news` بلا نقطة (يبحث عن وسم `<news>`).', 'Expected slips, and the hint explains each: `#news` (a class takes a dot), `.top` (an id takes #), and `news` with no dot (it looks for a `<news>` tag).'],
    ['السؤال قبل «شغّل»: أيّ الفقرات ستتغيّر؟ الثالثة يجب أن تبقى كما هي.', 'The question before “Run”: which paragraphs will change? The third must stay as it is.'],
  ],
  render(root, ctx) {
    head(root, this, L('واحدة فقط', 'Only that one'),
      h('span', {}, rich(L('لوّن الخبرين معاً بقاعدة للصنف `news`، ثم أعطِ الخبر الأول وحده خلفية بقاعدة للمعرّف `top`. الفقرة الثالثة تبقى كما هي.', 'Colour both stories with a rule for the class `news`, then give the top story alone a background with a rule for the id `top`. The third paragraph stays as it is.'))));
    const body = ['<h1>' + L('أخبار النادي', 'Club news') + '</h1>', '<p class="news" id="top">' + L('فاز فريقنا 2-1.', 'Our team won 2-1.') + '</p>',
      '<p class="news">' + L('المباراة القادمة الجمعة.', 'The next match is on Friday.') + '</p>', '<p>' + L('تدريب الفريق كل يوم.', 'The team trains every day.') + '</p>'].join('\n');
    const HTML = l19Page(body), C = c => l19Calc(HTML, c), P = K => K.qa('p');
    const NEWS = [[0, ['الخبر الأول', 'the top story']], [1, ['الخبر الثاني', 'the second story']]];
    const ed = codeEditor({ mode: 'css', html: HTML, start: '', height: 220, keys: ['news', 'top', 'color', 'background'],
      goals: [
        { t: L('الخبران بلون واحد: قاعدة `.news`', 'Both stories in one colour: a `.news` rule'),
          ok: (d, c) => { const K = C(c), p = P(K); return K.changed(p[0], 'color') && K.changed(p[1], 'color') && l19By(K, p[1], '.news', ['color']) && !NEWS.some(w => l19Unseen(K, p[w[0]], w[1])); },
          hint: (d, c) => {
            const K = C(c), p = P(K);
            if (K.why) return K.why;
            if (!l19For(K, p[1]).some(r => r.sel.includes('.news'))) return L('اكتب قاعدة للصنف `news`، بنقطة قبل اسمه: `.news { color: green; }`', 'Write a rule for the class `news`, with a dot before its name: `.news { color: green; }`');
            if (!l19By(K, p[1], '.news', ['color'])) return L('داخل قاعدة `.news` اكتب `color: green;`', 'Inside the `.news` rule type `color: green;`');
            const u = K.changed(p[1], 'color') && NEWS.map(w => l19Unseen(K, p[w[0]], w[1])).find(Boolean);
            if (u) return u;
            return L('هذا اللون يظهر أسود، وهو لون الكلام من الأصل. اختر لوناً آخر، مثل `green`.', 'This colour shows as black, which is the text’s colour already. Choose another colour, like `green`.');
          } },
        { t: L('الخبر الأول وحده بخلفية: قاعدة `#top`', 'The top story alone on a background: a `#top` rule'),
          ok: (d, c) => { const K = C(c), p = P(K); return K.changed(p[0], 'backgroundColor') && !K.changed(p[1], 'backgroundColor') && l19By(K, p[0], '#top', ['background', 'background-color']) && !l19BgUnseen(K, p[0]); },
          hint: (d, c) => {
            const K = C(c), p = P(K);
            if (K.why) return K.why;
            if (K.changed(p[1], 'backgroundColor')) { const r = l19Culprit(K, p[1], 'backgroundColor'); return L('قاعدة `' + l19Cut(r.sel) + '` تعطي الخبر الثاني خلفية أيضاً. الخلفية للخبر الأول وحده، في قاعدة `#top`.', 'The `' + l19Cut(r.sel) + '` rule gives the second story a background too. The background is for the top story alone, in a `#top` rule.'); }
            if (!l19For(K, p[0]).some(r => r.sel.includes('#top'))) return L('اكتب قاعدة للمعرّف `top`، بعلامة # قبل اسمه: `#top { background: gold; }`', 'Write a rule for the id `top`, with # before its name: `#top { background: gold; }`');
            if (!l19By(K, p[0], '#top', ['background', 'background-color'])) return L('داخل قاعدة `#top` اكتب `background: gold;`', 'Inside the `#top` rule type `background: gold;`');
            return (K.changed(p[0], 'backgroundColor') && l19BgUnseen(K, p[0])) || L('اختر لوناً تراه للخلفية، مثل `gold`.', 'Choose a background colour you can see, like `gold`.');
          } },
        { t: L('العنوان والفقرة الثالثة كما هما', 'The heading and the third paragraph as they were'),
          ok: (d, c) => { const K = C(c); return !l19Moved(K, K.q('h1')) && !l19Moved(K, P(K)[2]); },
          hint: (d, c) => {
            const K = C(c), el = l19Moved(K, P(K)[2]) ? P(K)[2] : K.q('h1'), r = l19Culprit(K, el), what = el.tagName === 'H1' ? ['العنوان', 'the heading'] : ['الفقرة الثالثة', 'the third paragraph'];
            if (!r) return K.why || L('غيّر الخبرين فقط.', 'Change only the two stories.');
            return r.own ? L('قاعدة `' + l19Cut(r.sel) + '` تصل إلى ' + what[0] + ' أيضاً، وليس خبراً. اختر الخبرين بالصنف `.news`.', 'The `' + l19Cut(r.sel) + '` rule reaches ' + what[1] + ' too, which is not a story. Pick the two stories with the class `.news`.')
              : L('تنسيق الكلام الذي كتبته في قاعدة `' + l19Cut(r.sel) + '` يصل إلى كل ما بداخله، ومنه ' + what[0] + '. اكتب ذلك في `.news` بدلاً منها.', what[1][0].toUpperCase() + what[1].slice(1) + ' sits inside `' + l19Cut(r.sel) + '`, so it takes the text styles you wrote in its rule. Write that in `.news` instead.');
          } },
      ],
      check: (d, c) => l19Clean(C(c)),
      pass: L('الخبران تلوّنا، والأول وحده بخلفية ✓', 'Both stories coloured, the top one alone on a background ✓'),
      onPass: e => { ckSay(e.msg, L('`.news` اختار الخبرين، و `#top` اختار الأول وحده، والفقرة الثالثة لم تُلمس.', '`.news` picked both stories, `#top` picked the top one alone, and the third paragraph was not touched.'), 'gold'); ctx.done(e.el); } });
    root.append(h('div', { class: 'l19-sheet' }, h('div', { class: 'l19-sheet-k' }, '📄 news.html'), ckCode(body)), ed.el);
  } });

/* ===== 13 · DevTools: change it live, then refresh ===== */
SCENES.push({ id: 'devtools', star: true, name: ['أدوات المطوّر', 'DevTools'], mins: 6,
  notes: [
    ['في الكمبيوتر: زر الفأرة الأيمن على العنصر ثم Inspect (فحص)، أو المفتاح F12. هنا أدوات المطوّر مرسومة تحت الصفحة.', 'On a computer: right-click the element, then Inspect, or press F12. Here DevTools is drawn under the page.'],
    ['قسم Elements (العناصر) فيه أوسمة الصفحة، وقسم Styles (التنسيقات) فيه القواعد التي تصل إلى الوسم المختار. يغيّر القيمة فتتغيّر الصفحة في اللحظة.', 'The Elements panel holds the page’s tags, and Styles holds the rules that reach the chosen tag. He changes a value and the page changes at once.'],
    ['الدرس في زر التحديث ⟳: التغيير في أدوات المطوّر يعيش في نسخة المتصفح فقط. ملف `style.css` لم يتغيّر، فتعود الصفحة كما كانت.', 'The lesson is in the refresh button ⟳: a change in DevTools lives only in the browser’s copy. The `style.css` file did not change, so the page goes back to how it was.'],
    ['عادة المحترفين: يجرّبون في أدوات المطوّر، ثم ينسخون القيم التي أعجبتهم إلى `style.css`.', 'The professionals’ habit: try things in DevTools, then copy the values they like into `style.css`.'],
  ],
  render(root, ctx) {
    head(root, this, L('جرّب مباشرة في أدوات المطوّر', 'Try it live in DevTools'), L('أدوات المطوّر (DevTools) تغيّر الصفحة وأنت تنظر إليها. اتبع الخطوات تحت الصفحة.', 'DevTools changes the page while you look at it. Follow the steps under the page.'));
    const BASE = { color: '#222222', size: 32 }, SW = ['#0b6b3a', '#c8102e', '#1d4ed8', '#b45309', '#7c3aed'];
    const st = Object.assign({}, BASE);
    let sel = null, step = 0, open = false;
    const STEP = [['اضغط `<h1>` في قسم Elements (العناصر).', 'Tap `<h1>` in the Elements panel.'],
      ['في قسم Styles (التنسيقات) اضغط مربّع اللون بجانب `color`، واختر لوناً.', 'In Styles tap the colour square next to `color`, and choose a colour.'],
      ['كبّر الخط بزر ＋ حتى `40px` أو أكثر.', 'Make the text bigger with ＋ until `40px` or more.'],
      ['أعجبك؟ الآن حدّث الصفحة ⟳ كما يفعل أيّ زائر.', 'Like it? Now refresh the page ⟳, as any visitor does.'],
      ['لماذا ضاع كل شيء؟ أجب تحت.', 'Why did it all go? Answer below.']];
    const ph1 = h('h1', { class: 'l19-mh1' }, l19Club()), pp = h('p', { class: 'l19-mp' }, L('المباراة القادمة الجمعة.', 'The next match is on Friday.'));
    const stepEl = h('p', { class: 'q-text l19-step' }), msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const nodesEl = h('div', { class: 'l19-els' }), styles = h('div', { class: 'l19-styles' });
    const advance = () => {
      if (step === 0 && sel === 'h1') step = 1;
      if (step === 1 && st.color !== BASE.color) step = 2;
      if (step === 2 && st.size >= 40) step = 3;
    };
    const NODES = [['body', '<body>'], ['h1', '<h1>' + l19Club() + '</h1>'], ['p', '<p>…</p>']];
    const btn = (cls, label, fn, aria, n) => h('button', { class: cls, type: 'button', 'aria-label': aria || null, 'data-n': n || null, onclick: fn }, label);
    const size = d => { st.size = Math.max(12, Math.min(60, st.size + d)); Snd.play('click'); advance(); paint(); };
    const paint = () => {
      ph1.style.color = st.color; ph1.style.fontSize = st.size + 'px';
      stepEl.replaceChildren(...rich(L(...STEP[step])));
      nodesEl.replaceChildren(...NODES.map(([n, t]) => btn('l19-node' + (sel === n ? ' l19-on' : ''), h('code', {}, t), () => {
        sel = n; open = false; Snd.play(n === 'h1' || step > 0 ? 'pick' : 'bad');
        if (n !== 'h1' && step === 0) say(msg, l19I(n === 'body' ? L('هذا `<body>`: قواعده تصل إلى الصفحة كلها. المطلوب العنوان `<h1>`.', 'That is `<body>`: its rules reach the whole page. The task is the heading `<h1>`.') : L('هذه الفقرة `<p>`. المطلوب العنوان `<h1>`.', 'That is the paragraph `<p>`. The task is the heading `<h1>`.')), 'no');
        else if (n === 'h1' && step === 0) say(msg, L('هذه قواعد العنوان. القيم هنا تتغيّر في الصفحة مباشرة.', 'These are the heading’s rules. The values here change the page directly.'), 'ok');
        advance(); paint();
      }, null, n)), h('code', { class: 'l19-node-x' }, '</body>'));
      if (sel === 'h1') {
        styles.replaceChildren(...[h('div', {}, h('span', { class: 'ck-t' }, 'h1'), ' {'),
          h('div', { class: 'l19-decl' }, h('span', { class: 'ck-a' }, 'color'), ': ', btn('l19-val', [h('i', { class: 'l19-dot', style: 'background:' + st.color }), st.color], () => { open = !open; Snd.play('click'); paint(); }, L('اختر لوناً', 'Choose a colour')), ';'),
          open ? h('div', { class: 'l19-swatches' }, SW.map(x => btn('l19-swatch', '', () => {
            st.color = x; open = false; Snd.play('good'); advance(); paint();
            say(msg, L('اللون تغيّر في الصفحة في اللحظة!', 'The colour changed on the page at once!'), 'ok');
          }, x))) : null,
          h('div', { class: 'l19-decl' }, h('span', { class: 'ck-a' }, 'font-size'), ': ', btn('l19-minus', '−', () => size(-2), L('أصغر', 'Smaller')), h('span', { class: 'ck-v' }, st.size + 'px'), btn('l19-plus', '＋', () => size(2), L('أكبر', 'Bigger')), ';'),
          h('div', {}, '}')].filter(Boolean));
        styles.querySelectorAll('.l19-swatch').forEach((b, i) => { b.style.background = SW[i]; });
      } else if (sel) styles.replaceChildren(l19CssCode(sel === 'body' ? 'body {\n  font-family: Tahoma, sans-serif;\n}' : 'p {\n  color: #222222;\n}'));
      else styles.replaceChildren(h('p', { class: 'l19-dim' }, L('اختر وسماً من Elements (العناصر) لترى قواعده.', 'Choose a tag in Elements to see its rules.')));
    };
    const reload = btn('l19-reload', '⟳', () => {
      Object.assign(st, BASE); sel = null; open = false; Snd.play('click');
      if (step === 3) {
        step = 4; card.hidden = false; l19Later(ctx, () => l19Show(card), 300);
        say(msg, l19I(L('ضاع كل شيء! اللون والحجم رجعا كما في `style.css`.', 'It all went! The colour and the size went back to what `style.css` says.')), 'no');
        runQuiz(ctx, card, msg, l19Q([
          { q: L('لماذا ضاع تغييرك بعد التحديث؟', 'Why did your change go after the refresh?'),
            opts: [[l19C(L('أدوات المطوّر تغيّر نسخة المتصفح فقط، لا الملف `style.css`', 'DevTools changes only the browser’s copy, not the `style.css` file')), true], [L('لأن الإنترنت انقطع', 'Because the internet cut out'), false], [L('لأن CSS لا تعمل في الجوال', 'Because CSS does not work on a phone'), false]],
            ok: L('صحيح: التحديث يقرأ `style.css` من جديد، وهو لم يتغيّر.', 'Correct: the refresh reads `style.css` again, and it did not change.'), no: L('انظر إلى `style.css` تحت أدوات المطوّر: هل تغيّر فيه شيء؟', 'Look at `style.css` under DevTools: did anything in it change?') },
          { q: L('فكيف تبقى القيم التي أعجبتك؟', 'So how do the values you liked stay?'),
            opts: [[l19C(L('أنسخها إلى ملف `style.css`', 'I copy them into the `style.css` file')), true], [L('أضغط التحديث مرة ثانية', 'I press refresh again'), false], [L('أغلق أدوات المطوّر', 'I close DevTools'), false]],
            ok: L('نعم: جرّب في أدوات المطوّر، ثم انسخ ما أعجبك إلى `style.css`.', 'Yes: try in DevTools, then copy what you like into `style.css`.'), no: L('أين تعيش القيم التي يقرؤها المتصفح عند كل تحديث؟', 'Where do the values the browser reads at every refresh live?') },
        ]), (n, el) => { ckSay(msg, L('أدوات المطوّر مكان للتجربة. ما يعجبك تنسخه إلى `style.css`.', 'DevTools is a place to try things. What you like, you copy into `style.css`.'), 'gold'); ctx.done(el); });
      } else if (step < 3) { step = 0; say(msg, l19I(L('حدّثت الصفحة، فرجع كل شيء كما في `style.css`. ابدأ من جديد: اضغط `<h1>`.', 'You refreshed the page, so everything went back to what `style.css` says. Start again: tap `<h1>`.')), 'ok'); }
      paint();
    }, L('تحديث الصفحة', 'Refresh the page'));
    paint();
    root.append(h('div', { class: 'l19-mock' }, h('div', { class: 'l19-mbar' }, reload, h('span', { class: 'l19-murl' }, 'alsuqur.example')), h('div', { class: 'l19-mpage' }, ph1, pp)),
      stepEl,
      h('div', { class: 'l19-dev', dir: 'ltr' }, h('div', { class: 'l19-devk' }, 'Elements'), nodesEl, h('div', { class: 'l19-devk' }, 'Styles'), styles),
      h('div', { class: 'l19-sheet' }, h('div', { class: 'l19-sheet-k' }, '🎨 style.css · ', L('الملف على الخادم', 'the file on the server')), l19CssCode('body {\n  font-family: Tahoma, sans-serif;\n}\nh1 {\n  color: #222222;\n  font-size: 32px;\n}\np {\n  color: #222222;\n}')),
      msg, card);
  } });

/* ===== 14 · ⭐ the night file: write night.css, then switch by one word in <link> ===== */
SCENES.push({ id: 'night', star: true, name: ['⭐ ملف الليل', '⭐ Night file'], mins: 9,
  notes: [
    ['التحدّي: ملف ثانٍ `night.css` بخلفية غامقة وكلام فاتح. الروابط زرقاء غامقة من الأصل، فلا تُقرأ على الأسود: يحتاج قاعدة `a` أيضاً.', 'The challenge: a second file `night.css` with a dark background and light text. Links are dark blue by default, so they cannot be read on black: he needs an `a` rule too.'],
    ['بعدها يبدّل بكلمة واحدة في `<link>`: يحذف `style` ويكتب `night`. المؤشر ينتظره بعد كلمة `style`.', 'Then he switches with one word in `<link>`: he deletes `style` and types `night`. The caret waits for him right after the word `style`.'],
    ['ثم يرجع إلى `style.css`. هذا ما فعلته أنت في بداية الدرس، والآن يفعله بملفه هو.', 'Then he goes back to `style.css`. That is what you did at the start of the lesson, and now he does it with his own file.'],
  ],
  render(root, ctx) {
    head(root, this, L('⭐ ملف الليل', '⭐ The night file'),
      h('span', {}, rich(L('اكتب ملفاً ثانياً `night.css`: خلفية غامقة وكلام فاتح يُقرأ كله. ثم بدّل بين الملفين بكلمة واحدة في `<link>`.', 'Write a second file `night.css`: a dark background and light text that can all be read. Then switch between the two files with one word in `<link>`.'))));
    const HTML = l19ClubPage(), C = c => l19Calc(HTML, c), READ = ['h1', 'nav', 'a', 'h2', 'p'];
    const col = (K, el, p) => l19Rgb(K.get(el, p));
    const bodyBg = K => l19BgOf(K, K.d.body), solid = x => !!x && x[3] === 1;
    const SEE = L('اللون شفّاف، فلا يُرى كما هو. اختر لوناً كاملاً بلا شفافية.', 'The colour is see-through, so it does not show as it is. Choose a solid colour.');
    const unread = (K, s) => { const e = K.qa(s).find(x => l19Unread(K, x, ['', ''])); return e ? l19Unread(K, e, ['كلام `' + s + '`', 'the `' + s + '` text']) : ''; };
    const edA = codeEditor({ mode: 'css', html: l19Safe(HTML), file: 'night.css', start: S.night || 'body {\n  background: ;\n  color: ;\n}\n', caret: S.night ? null : ';\n  color', height: 260,
      keys: ['black', 'white', '#111111', '#eeeeee', 'a', 'color'],
      goals: [
        { t: L('`body`: خلفية غامقة', '`body`: a dark background'), ok: (d, c) => solid(bodyBg(C(c))) && l19Rel(bodyBg(C(c))) < 0.06,
          hint: (d, c) => l19Need(C(c), C(c).d.body, 'body', ['background', 'background-color'], 'background: #111111;') || (solid(bodyBg(C(c))) ? L('اجعل الخلفية أغمق، مثل `#111111` أو `black`.', 'Make the background darker, like `#111111` or `black`.') : SEE) },
        { t: L('`body`: كلام فاتح', '`body`: light text'), ok: (d, c) => { const K = C(c), x = col(K, K.d.body, 'color'); return solid(x) && l19Rel(x) > 0.5; },
          hint: (d, c) => { const K = C(c); return l19Need(K, K.d.body, 'body', ['color'], 'color: #eeeeee;') || (solid(col(K, K.d.body, 'color')) ? L('اجعل لون الكلام أفتح، مثل `white` أو `#eeeeee`.', 'Make the text colour lighter, like `white` or `#eeeeee`.') : SEE); } },
        { t: L('كل كلام يُقرأ، والروابط أيضاً', 'All text can be read, the links too'),
          ok: (d, c) => { const K = C(c); return READ.every(s => !unread(K, s)); },
          hint: (d, c) => {
            const K = C(c), s = READ.find(x => unread(K, x));
            if (K.why) return K.why;
            if (s === 'a' && !l19For(K, K.q('a')).some(r => l19Has([r], ['color']))) return L('الروابط `a` زرقاء غامقة من الأصل، فلا تُقرأ فوق الخلفية الغامقة. أعطها لوناً فاتحاً في قاعدة جديدة: `a { color: … }`', 'Links `a` are dark blue by default, so they cannot be read on the dark background. Give them a light colour in a new rule: `a { color: … }`');
            return unread(K, s);
          } },
      ],
      check: (d, c) => l19Clean(C(c)),
      pass: L('ملف الليل جاهز ✓', 'The night file is ready ✓'),
      /* the switch below always uses the last night.css that passed */
      onRun: (res, e) => { if (res.ok) { S.night = e.get(); save(); } },
      onPass: e => {
        partB.hidden = false;
        ckSay(e.msg, L('ملف `night.css` كتبته بيدك. والآن بدّل إليه بكلمة واحدة في `<link>`، تحت.', 'You typed `night.css` yourself. Now switch to it with one word in `<link>`, below.'), 'ok');
        l19Later(ctx, () => l19Show(partB), 500);
      } });
    /* part B: the page with its <link>; the two drawn files: style.css (the club's colours) and night.css (his) */
    const start = l19ClubPage().replace('</head>', '<link rel="stylesheet" href="style.css">\n</head>');
    const norm = c => c.replace(/(\shref\s*=\s*)("[^"]*"|'[^']*')/i, '$1""').replace(/\s+/g, '');
    let stage = 0;
    const edB = l19Editor({ start, file: 'site/index.html', caret: '.css">', height: 220, keys: ['night', 'style'],
      check: (d, c) => {
        const want = stage ? 'style.css' : 'night.css', t = l19Raw(c, 'link', '<link rel="stylesheet" href="' + want + '">') || l19Tags(c);
        if (t) return { hint: t };
        const tag = l19Tag(c, 'link'), v = l19Att(tag, 'href');
        if (l19Bare(tag, 'href')) return { hint: l19Quotes('href="' + want + '"') };
        if (v == null) return { hint: L('أعد `href` إلى سطر `<link>`. اضغط «↺ من البداية» إن احتجت.', 'Put `href` back in the `<link>` line. Press “↺ Start over” if you need to.') };
        if (stage === 0 && v === 'style.css') return { hint: L('غيّر اسم الملف في `href` إلى `night.css`: احذف `style` واكتب `night`.', 'Change the file’s name in `href` to `night.css`: delete `style` and type `night`.') };
        if (stage > 0 && v === 'night.css') return { hint: L('صفحتك الآن ليلية. ارجع إلى ملف النهار: `href="style.css"`', 'Your page is in night mode now. Go back to the day file: `href="style.css"`') };
        if (l19Href(v, want)) return { hint: l19Href(v, want) };
        return norm(c) === norm(start) ? { ok: true } : { hint: L('غيّر اسم الملف فقط، ولا شيء غيره. اضغط «↺ من البداية» وغيّر الكلمة وحدها.', 'Change only the file’s name and nothing else. Press “↺ Start over” and change that one word.') };
      },
      onRun: (res, e) => {
        if (!res.ok) return;
        if (stage === 0) { stage = 1; ckSay(e.msg, L('🌙 الصفحة نفسها، بملفك الليلي! والآن ارجع إلى `style.css`.', '🌙 The same page, in your night file! Now go back to `style.css`.'), 'ok'); return; }
        if (stage === 1) { stage = 2; ckSay(e.msg, L('كلمة واحدة في `<link>` تبدّل شكل الموقع كله. هذا ما فعله الأستاذ في أول الدرس، والآن فعلته أنت بملفك.', 'One word in `<link>` changes how the whole site looks. That is what the tutor did at the start of the lesson, and now you did it with your own file.'), 'gold'); ctx.done(e.el); }
      } }, () => ({ 'style.css': l19Sheets()['falcons.css'], 'night.css': S.night || '' }));
    const partB = h('div', { class: 'l19-partb', hidden: !S.night },
      h('p', { class: 'sec-label' }, rich(L('ثانياً: بدّل بكلمة واحدة: `style.css` ← `night.css`، ثم ارجع.', 'Second: switch with one word: `style.css` → `night.css`, then back.'))),
      l19Files(L19_SITE.concat('style.css', 'night.css'), 'night.css'), edB.el);
    root.append(h('p', { class: 'sec-label' }, rich(L('أولاً: اكتب `night.css`', 'First: write `night.css`'))), edA.el, partB);
  } });

/* ===== 15 · alone: one element, picked by its class ===== */
SCENES.push({ id: 'alone', star: true, name: ['وحدك: الصنف', 'Alone: a class'], mins: 8,
  notes: [
    ['هذه نجمة الدرس على المنصة: يلوّن عنصراً واحداً بعينه بصنفه، وحده. صندوق فارغ، والأستاذ صامت.', 'This is the lesson’s star on the platform: he styles one specific element by its class, on his own. An empty box, and you stay silent.'],
    ['التلميح لا يكتب له المحدِّد: يقول فقط إن فقرة القائد لها `class="captain"`. الباقي عليه.', 'The hint does not type the selector for him: it only says the captain’s paragraph has `class="captain"`. The rest is his.'],
    ['الساعة للتنظيم فقط. إن طال الوقت فلا بأس: المهم أن يصل وحده.', 'The clock is only for pacing. If it runs long, fine: what matters is that he gets there alone.'],
  ],
  render(root, ctx) {
    head(root, this, L('وحدك: القائد وحده', 'Alone: the captain alone'), L('صندوق فارغ. اجعل فقرة القائد وحدها مميّزة: خلفية، ولون كلام يُقرأ، وخط أكبر، وفي وسط السطر. اللاعبون الآخرون يبقون كما هم.', 'An empty box. Make the captain’s paragraph alone stand out: a background, a readable text colour, bigger text, and in the middle of the line. The other players stay as they are.'));
    const body = ['<h1>' + L('لاعبو الفريق', 'The team’s players') + '</h1>', '<p>' + L('فهد: حارس المرمى', 'Fahd: goalkeeper') + '</p>', '<p class="captain">' + L('سعد: قائد الفريق', 'Saad: team captain') + '</p>', '<p>' + L('علي: مهاجم', 'Ali: striker') + '</p>'].join('\n');
    const HTML = l19Page(body), C = c => l19Calc(HTML, c), cap = K => K.q('.captain'), WHO = ['كلام القائد', 'the captain’s text'];
    const timer = ckTimer(ctx);
    const ladder = (K, props, name) => {
      if (K.why) return K.why;
      const rs = l19For(K, cap(K));
      if (!rs.length) return L('اكتب قاعدة تختار القائد وحده: فقرته لها `class="captain"`.', 'Write a rule that picks the captain alone: his paragraph has `class="captain"`.');
      if (!l19Has(rs, props)) { const r = rs.find(x => x.sel.includes('captain')) || rs[0]; return L('أضف إلى قاعدة `' + l19Cut(r.sel) + '` الخاصية `' + name + '`.', 'Add the `' + name + '` property to the `' + l19Cut(r.sel) + '` rule.'); }
      return '';
    };
    const ed = codeEditor({ mode: 'css', html: HTML, start: '', height: 240,
      goals: [
        { t: L('القائد: خلفية ملوّنة', 'The captain: a coloured background'), ok: (d, c) => { const K = C(c); return K.changed(cap(K), 'backgroundColor') && !l19BgUnseen(K, cap(K)); },
          hint: (d, c) => { const K = C(c); return ladder(K, ['background', 'background-color'], 'background') || (K.changed(cap(K), 'backgroundColor') && l19BgUnseen(K, cap(K))) || L('اختر للخلفية لوناً تراه، مثل `gold`.', 'Choose a background colour you can see, like `gold`.'); } },
        /* any colour he writes that reads on his background, black on gold too (WCAG: 3:1 when the text is large, 4.5:1 when not) */
        { t: L('القائد: لون كلام يُقرأ فوق خلفيته', 'The captain: a text colour readable on its background'),
          ok: (d, c) => { const K = C(c), e = cap(K); return l19Has(l19For(K, e), ['color']) && !l19Unread(K, e, WHO); },
          hint: (d, c) => { const K = C(c); return ladder(K, ['color'], 'color') || l19Unread(K, cap(K), WHO); } },
        { t: L('القائد: خط أكبر من `16px`', 'The captain: text bigger than `16px`'), ok: (d, c) => { const K = C(c); return parseFloat(K.get(cap(K), 'fontSize')) > 16; },
          hint: (d, c) => { const K = C(c); return ladder(K, ['font-size'], 'font-size') || L('حجم الخط الآن `' + K.get(cap(K), 'fontSize') + '`. اجعله أكبر من `16px`، مثل `24px`.', 'The text size is now `' + K.get(cap(K), 'fontSize') + '`. Make it bigger than `16px`, like `24px`.'); } },
        { t: L('القائد: في وسط السطر', 'The captain: in the middle of the line'), ok: (d, c) => { const K = C(c); return K.get(cap(K), 'textAlign') === 'center'; },
          hint: (d, c) => ladder(C(c), ['text-align'], 'text-align') || L('الوسط في `text-align` قيمته `center`.', 'The middle, in `text-align`, is `center`.') },
        { t: L('العنوان واللاعبون الآخرون كما هم', 'The heading and the other players as they were'),
          ok: (d, c) => { const K = C(c); return [K.q('h1')].concat(K.qa('p:not(.captain)')).every(e => !l19Moved(K, e)); },
          hint: (d, c) => {
            const K = C(c), el = [K.q('h1')].concat(K.qa('p:not(.captain)')).find(e => l19Moved(K, e)), r = l19Culprit(K, el);
            const who = el.tagName === 'H1' ? ['العنوان', 'the heading'] : [el.textContent.split(':')[0], el.textContent.split(':')[0]];
            if (!r) return K.why || L('غيّر القائد وحده.', 'Change the captain alone.');
            return r.own ? L('قاعدة `' + l19Cut(r.sel) + '` تصل إلى ' + who[0] + ' أيضاً، لا إلى القائد وحده. اختر القائد بصنفه.', 'The `' + l19Cut(r.sel) + '` rule reaches ' + who[1] + ' too, not only the captain. Pick the captain by his class.')
              : L('تنسيق الكلام الذي كتبته في قاعدة `' + l19Cut(r.sel) + '` يصل إلى كل ما بداخله، ومنه ' + who[0] + '. اكتب ذلك في قاعدة القائد وحده.', who[1][0].toUpperCase() + who[1].slice(1) + ' sits inside `' + l19Cut(r.sel) + '`, so it takes the text styles you wrote in its rule. Write that in the captain’s rule alone.');
          } },
      ],
      check: (d, c) => l19Clean(C(c)),
      pass: L('القائد وحده مميّز ✓', 'The captain alone stands out ✓'),
      onPass: e => {
        const t = timer.stop();
        ckSay(e.msg, L(`عنصر واحد بعينه، بصنفه، من صندوق فارغ، وحدك، في ${ckTime(t)}. هذه نجمة الدرس.`, `One specific element, by its class, from an empty box, on your own, in ${ckTime(t)}. That is the lesson’s star.`), 'gold');
        Snd.play('win'); FX.confetti(90);
        ctx.done(e.el);
      } });
    root.append(h('div', { class: 'row' }, timer.el), h('div', { class: 'l19-sheet' }, h('div', { class: 'l19-sheet-k' }, '📄 team.html'), ckCode(body)), ed.el);
    timer.start();
  } });

/* ===== 16 · dictionary, teach-back, finale ===== */
dictStation({ title: ['تسع كلمات صارت لك', 'Nine words are now yours'], terms: [
  ['CSS', 'لغة تنسيق شكل الصفحة', 'الألوان والخطوط والأحجام: الطلاء فوق هيكل HTML', 'Colours, fonts and sizes: the paint on the HTML skeleton'],
  ['style', 'تنسيق', 'شكل العنصر: لونه وخطّه وحجمه', 'How an element looks: its colour, font and size'],
  ['stylesheet', 'ملف التنسيقات', 'ملف `.css` يربطه بالصفحة سطر `<link>`', 'A `.css` file joined to the page by a `<link>` line'],
  ['selector', 'المحدِّد: يختار العنصر', 'أول القاعدة قبل `{`، مثل `h1` أو `.news`', 'The start of a rule, before `{`, like `h1` or `.news`'],
  ['class', 'صنف: اسم لمجموعة عناصر', '`class="news"` في HTML، و `.news` في CSS', '`class="news"` in HTML, `.news` in CSS'],
  ['id', 'معرّف: اسم لعنصر واحد', '`id="top"` في HTML، و `#top` في CSS', '`id="top"` in HTML, `#top` in CSS'],
  ['property', 'خاصية', 'ماذا نغيّر، مثل `color`، وبعدها `:`', 'What we change, like `color`, followed by `:`'],
  ['value', 'قيمة', 'إلى ماذا نغيّره، مثل `red`، وبعدها `;`', 'What we change it to, like `red`, followed by `;`'],
  ['font', 'خط', '`font-family` نوعه، و `font-size` حجمه', '`font-family` is its kind, `font-size` its size'],
].map(t => t.map(ckIso)) });

teachStation({
  qs: [
    [['ما أجزاء القاعدة `h1 { color: red; }`؟ وماذا يفعل كل جزء؟', 'What are the parts of the rule `h1 { color: red; }`? What does each part do?'],
      ['`h1` المحدِّد: يختار العنصر. `color` الخاصية: ماذا نغيّر. `red` القيمة: إلى ماذا نغيّره. بين الخاصية والقيمة `:`، وفي آخر السطر `;`، والخصائص كلها بين `{` و `}`.', '`h1` is the selector: it picks the element. `color` is the property: what we change. `red` is the value: what we change it to. A `:` goes between property and value, a `;` at the end of the line, and the properties sit between `{` and `}`.']],
    [['ما الفرق بين الصنف (class) والمعرّف (id)؟ وكيف يُكتب كل منهما في CSS؟', 'What is the difference between a class and an id? And how is each written in CSS?'],
      ['الصنف اسم لمجموعة عناصر، ويُكتب في CSS بنقطة: `.news`. المعرّف اسم لعنصر واحد فقط في الصفحة، ويُكتب بعلامة #: `#top`.', 'A class is a name for a group of elements, written in CSS with a dot: `.news`. An id is a name for one element only on the page, written with #: `#top`.']],
  ],
  sents: ['CSS is the paint of a web page.', 'A class is a name for a group.', 'I linked a stylesheet to my page.'],
});

finaleStation({
  title: ['موقعك صار ملوّناً يا مازن', 'Your site has colour now, Mazen'],
  shape: ['هذه كوكبة اليوم: لوح ألوان الرسّام 🎨 وعليه خمس نقاط من الطلاء.', 'This is today’s constellation: a painter’s palette 🎨 with five drops of paint on it.'],
  certK: ['✦ الدرس التاسع عشر: الطلاء ✦', '✦ Lesson nineteen: the paint ✦'],
  cert: ['ربط ملف تنسيقات بصفحته، وكتب قواعد CSS بيده، ومزج الألوان بالأرقام من 0 إلى 255، واختار ألوانه الثلاثة ولوّن بها صفحته، وكتب ملفاً ليلياً.', 'linked a stylesheet to his page, typed CSS rules himself, mixed colours with numbers from 0 to 255, chose his three colours and painted his page with them, and wrote a night file.'],
  badges: () => (S.pal ? ['🎨 ' + S.pal.join(' · ')] : []),
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن: 13 منها تُصحَّح فوراً وترى درجتك الآلية من 20، وآخر سؤالين يصحّحهما الأستاذ.', '15 questions you solve on Mazen’s platform: 13 are marked at once and you see your automatic score out of 20; the teacher marks the last two.']],
    ['💡', ['صفحة بصنف', 'A page with a class'], ['في السؤال 14، من ذاكرتك: اكتب عنوان `<h1>` وفقرة `<p>` لها `class="star"`، ثم قاعدة CSS تختار هذا الصنف وحده وتغيّر لونه وحجم خطّه.', 'In question 14, from memory: write an `<h1>` heading and a `<p>` paragraph with `class="star"`, then a CSS rule that picks that class alone and changes its colour and font size.']],
    ['📸', ['صورة الشاشة', 'A screenshot'], ['افتح محطة «لوّن صفحتك» في هذه المحاضرة، ولوّن الصفحة بألوانك الثلاثة حتى تكتمل القائمة كلها. صوّر الشاشة والمعاينة ظاهرة، وارفع الصورة في السؤال الأخير.', 'Open the “Paint your page” station in this lecture and paint the page with your three colours until the whole list is ticked. Take a screenshot with the preview showing and upload it in the last question.']],
  ],
  next: ['في المرة القادمة: كل شيء صندوق.', 'Next time: everything is a box.'],
  notes: [
    ['نجمة الدرس 19 على المنصة: يلوّن عنصراً واحداً بعينه بصنفه، وحده (محطة «وحدك: الصنف»).', 'Star 19 on the platform: he styles one specific element by its class, on his own (the “Alone: a class” station).'],
    ['ذكّره بالسؤال الأخير: صورة شاشة لمحطة «لوّن صفحتك» والمعاينة ظاهرة. المحطة تبدأ من جديد في كل زيارة، فيكملها كلها ثم يصوّرها.', 'Remind him of the last question: a screenshot of the “Paint your page” station with the preview showing. The station starts afresh on every visit, so he completes it all, then takes the screenshot.'],
    ['ألوانه النهائية: إن أحب، يختار في coolors.co ثلاثة ألوان لموقعه ويكتب رموزها في دفتره، ليستعملها حين يكتب `style.css` لموقعه على الكمبيوتر.', 'His final colours: if he likes, he picks three colours for his site on coolors.co and writes their codes in his notebook, to use when he writes his site’s `style.css` on a computer.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس 20.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 20.'],
  ],
});

/* presenter notes are plain text: isolate the code written between backticks in every note of this lesson */
SCENES.forEach(s => { if (s.notes) s.notes = l19N(s.notes); });
