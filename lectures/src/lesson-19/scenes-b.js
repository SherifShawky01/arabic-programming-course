/* ===== lesson 19 · stations 6-11: light and colour codes, five properties, his palette, class and id ===== */
/* quiz texts are plain text: code between backticks is isolated (labels that are already elements stay as they are) */
const l19Q = qs => qs.map(q => ({ q: l19I(q.q), ok: l19I(q.ok), no: l19I(q.no), opts: q.opts.map(([t, r]) => [typeof t === 'string' ? l19I(t) : t, r]) }));
/* the values he typed for these properties, in the rules that reach the element */
const l19Typed = (C, el, props) => l19For(C, el).flatMap(r => r.decls.filter(([p]) => props.includes(p)).map(([, v]) => v));
const L19_PAL0 = ['#0b1a3a', '#ffd34d', '#ffffff'];
/* a palette that can paint a readable page: two of its colours have a contrast of 4.5:1 or more (WCAG, normal text) */
const l19PalOk = pal => { const P = pal.map(l19FromHex); return P.some(a => P.some(b => l19Contrast(a, b) >= 4.5)); };

/* ===== 6 · mix the light: rgb() and #hex from three lights (lesson 4's byte, 0-255) ===== */
SCENES.push({ id: 'mixer', star: true, name: ['امزج الضوء', 'Mix the light'], mins: 7,
  notes: [
    ['الربط بالدرس 4: ثمانية مصابيح (bits) = بايت يصنع 256 قيمة، من 0 إلى 255. كل نقطة في الشاشة ثلاثة أضواء: أحمر وأخضر وأزرق، ولكل ضوء بايت.', 'The link to lesson 4: eight bulbs (bits) = a byte that makes 256 values, from 0 to 255. Every dot on a screen is three lights, red, green and blue, and each light has a byte.'],
    ['هنا كل ضوء إما مطفأ (0) أو مضاء كله (255). في الحقيقة يأخذ أيّ رقم بينهما، فتخرج ملايين الألوان: 256 × 256 × 256.', 'Here each light is either off (0) or fully on (255). In reality it takes any number between, which makes millions of colours: 256 × 256 × 256.'],
    ['ضوء الشاشة ليس ألوان الرسم: أحمر + أخضر = أصفر، والثلاثة معاً = أبيض. دعه يتوقّع قبل أن يضغط.', 'Screen light is not paint: red + green = yellow, and all three together = white. Let him predict before he taps.'],
    ['hex يعدّ بستة عشر رمزاً: من 0 إلى 9، ثم من a إلى f. لذلك `ff = 15 × 16 + 15 = 255`، و `#ff0000` هو `rgb(255, 0, 0)`.', 'Hex counts with sixteen symbols: 0 to 9, then a to f. So `ff = 15 × 16 + 15 = 255`, and `#ff0000` is `rgb(255, 0, 0)`.'],
  ],
  render(root, ctx) {
    head(root, this, L('امزج الضوء', 'Mix the light'), L('كل نقطة في الشاشة ثلاثة أضواء صغيرة: أحمر وأخضر وأزرق. اضغط ضوءاً لتضيئه أو تطفئه.', 'Every dot on a screen is three tiny lights: red, green and blue. Tap a light to switch it on or off.'));
    const v = { r: 0, g: 0, b: 0 }, CH = { r: ['الأحمر', 'red'], g: ['الأخضر', 'green'], b: ['الأزرق', 'blue'] };
    const NAME = { '0,0,0': ['أسود', 'black', 'black'], '255,0,0': ['أحمر', 'red', 'red'], '0,255,0': ['أخضر صافٍ', 'pure green', 'lime'], '0,0,255': ['أزرق', 'blue', 'blue'],
      '255,255,0': ['أصفر', 'yellow', 'yellow'], '0,255,255': ['سماوي', 'cyan', 'aqua'], '255,0,255': ['أرجواني', 'magenta', 'fuchsia'], '255,255,255': ['أبيض', 'white', 'white'] };
    const MISS = [
      { want: { r: 255, g: 0, b: 0 }, t: ['اصنع الأحمر الصافي.', 'Make pure red.'], how: ['الأحمر الصافي = ضوء الأحمر وحده.', 'Pure red = the red light alone.'] },
      { want: { r: 255, g: 255, b: 0 }, t: ['اصنع الأصفر.', 'Make yellow.'], how: ['في الضوء: الأصفر = أحمر + أخضر.', 'In light: yellow = red + green.'] },
      { want: { r: 255, g: 255, b: 255 }, t: ['اصنع الأبيض.', 'Make white.'], how: ['الأبيض = الأضواء الثلاثة معاً.', 'White = all three lights together.'] },
    ];
    let k = 0;
    const hx = n => n.toString(16).padStart(2, '0');
    const sw = h('div', { class: 'l19-sw' }), rgbEl = h('code', { class: 'l19-code' }), hexEl = h('code', { class: 'l19-code' }), nameEl = h('p', { class: 'l19-cname' });
    const chs = Object.keys(CH).map(c => h('button', { class: 'l19-ch l19-ch-' + c, type: 'button', 'data-c': c, onclick: () => { v[c] = v[c] ? 0 : 255; Snd.play('pick'); paint(); } },
      h('b', {}, c.toUpperCase() + ' · ' + L(...CH[c])), h('span', { class: 'l19-bits' }), h('span', { class: 'l19-num' })));
    const paint = () => {
      const key = [v.r, v.g, v.b].join(','), nm = NAME[key];
      sw.style.background = 'rgb(' + key + ')';
      rgbEl.replaceChildren('rgb(', h('span', { class: 'l19-hr' }, String(v.r)), ', ', h('span', { class: 'l19-hg' }, String(v.g)), ', ', h('span', { class: 'l19-hb' }, String(v.b)), ')');
      hexEl.replaceChildren('#', h('span', { class: 'l19-hr' }, hx(v.r)), h('span', { class: 'l19-hg' }, hx(v.g)), h('span', { class: 'l19-hb' }, hx(v.b)));
      nameEl.replaceChildren(L(nm[0], nm[1]) + ' · ', h('code', { class: 'kb' }, nm[2]), ...(key === '0,255,0' ? [h('small', {}, rich(L('و `green` في CSS أغمق: `rgb(0, 128, 0)`', 'and `green` in CSS is darker: `rgb(0, 128, 0)`')))] : []));
      chs.forEach(b => {
        const c = b.dataset.c, on = !!v[c];
        b.classList.toggle('l19-on', on);
        b.querySelector('.l19-bits').replaceChildren(...[...Array(8)].map(() => h('i', { class: on ? 'l19-lit' : '' })));
        b.querySelector('.l19-num').textContent = (on ? '11111111' : '00000000') + ' = ' + v[c];
      });
    };
    const mt = h('p', { class: 'q-text' }), mk = h('div', { class: 'kicker' }), msg = h('p', { class: 'say' });
    const card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const ask = () => { mk.textContent = (k + 1) + ' / ' + MISS.length; mt.textContent = L(...MISS[k].t); };
    const okBtn = h('button', { class: 'btn l19-mixok', type: 'button', onclick: e => {
      const m = MISS[k], on = [], off = [];
      Object.keys(CH).forEach(c => { if (m.want[c] && !v[c]) on.push(L(...CH[c])); if (!m.want[c] && v[c]) off.push(L(...CH[c])); });
      if (on.length || off.length) {
        Snd.play('bad'); replay(sw, 'shake');
        say(msg, L(m.how[0], m.how[1]) + (on.length ? L(' أضئ: ', ' Switch on: ') + on.join(L(' و ', ' and ')) + '.' : '') + (off.length ? L(' أطفئ: ', ' Switch off: ') + off.join(L(' و ', ' and ')) + '.' : ''), 'no');
        return;
      }
      Snd.play('good'); FX.burst(...center(sw), 16);
      say(msg, l19I(L('صحيح! `rgb(' + [v.r, v.g, v.b].join(', ') + ')` = `#' + hx(v.r) + hx(v.g) + hx(v.b) + '`', 'Correct! `rgb(' + [v.r, v.g, v.b].join(', ') + ')` = `#' + hx(v.r) + hx(v.g) + hx(v.b) + '`')), 'ok');
      k++;
      if (k < MISS.length) { ask(); return; }
      mission.hidden = true; card.hidden = false; l19Show(card);
      runQuiz(ctx, card, msg, l19Q([
        { q: L('لماذا يقف كل رقم في `rgb()` عند 255؟', 'Why does every number in `rgb()` stop at 255?'),
          opts: [[L('كل رقم بايت واحد: ثمانية مصابيح تصنع 256 قيمة، من 0 إلى 255', 'Each number is one byte: eight bulbs make 256 values, from 0 to 255'), true], [L('لأن 255 أكبر رقم في الرياضيات', 'Because 255 is the biggest number in maths'), false], [L('لأن في الشاشة 255 نقطة فقط', 'Because a screen has only 255 dots'), false]],
          ok: L('صحيح: 0 = كل المصابيح مطفأة، و 255 = كلها مضاءة. الدرس 4 عاد إليك.', 'Correct: 0 = every bulb off, 255 = every bulb on. Lesson 4 came back to you.'), no: L('تذكّر الدرس 4: كم قيمة تصنعها ثمانية مصابيح؟', 'Remember lesson 4: how many values do eight bulbs make?') },
        { q: L('`#ff0000` هو نفسه:', '`#ff0000` is the same as:'),
          opts: [[l19C('`rgb(255, 0, 0)`'), true], [l19C('`rgb(0, 0, 255)`'), false], [l19C('`rgb(0, 255, 0)`'), false]],
          ok: L('صحيح: كل خانتين رقم واحد: `ff` للأحمر = 255، و `00` للأخضر = 0، و `00` للأزرق = 0. أحمر صافٍ.', 'Correct: every two digits are one number: `ff` for red = 255, `00` for green = 0, `00` for blue = 0. Pure red.'),
          no: L('في hex أول خانتين للأحمر، ثم الأخضر، ثم الأزرق. و `ff` = 255.', 'In hex the first two digits are red, then green, then blue. And `ff` = 255.') },
      ]), (n, el) => {
        say(msg, l19I(L('ثلاثة أضواء، ولكل ضوء بايت من 0 إلى 255. `rgb()` يكتبها بالعشري، و `#` يكتبها بالست عشري.', 'Three lights, each with a byte from 0 to 255. `rgb()` writes them in decimal, and `#` writes them in hexadecimal.')), 'gold');
        ctx.done(el);
      });
    } }, L('هذا هو ✓', 'This is it ✓'));
    const mission = h('div', { class: 'panel l19-mission' }, mk, mt, okBtn);
    ask(); paint();
    root.append(h('div', { class: 'l19-mix' }, h('div', { class: 'l19-chs' }, chs), h('div', { class: 'l19-out' }, sw, nameEl, h('div', { class: 'l19-codes' }, rgbEl, hexEl))),
      h('p', { class: 'l19-note' }, rich(L('تذكّر الدرس 4: ثمانية مصابيح (bits) تصنع 256 قيمة، من 0 إلى 255. وفي hex نعدّ بستة عشر رمزاً: من `0` إلى `9`، ثم من `a` إلى `f` (`a = 10` و `f = 15`). لذلك `ff = 15 × 16 + 15 = 255`',
        'Remember lesson 4: eight bulbs (bits) make 256 values, from 0 to 255. Hex counts with sixteen symbols: `0` to `9`, then `a` to `f` (`a = 10`, `f = 15`). So `ff = 15 × 16 + 15 = 255`'))),
      mission, msg, card);
  } });

/* ===== 7 · one red, three ways ===== */
SCENES.push({ id: 'three', star: true, name: ['ثلاث طرق', 'Three ways'], mins: 6,
  notes: [
    ['اللون الواحد يُكتب بثلاث طرق: بالاسم `red`، وبرمز hex `#ff0000`، وبالأرقام `rgb(255, 0, 0)`. المتصفح يقرؤها كلها الأحمر نفسه.', 'One colour is written three ways: by name `red`, by hex code `#ff0000`, and by numbers `rgb(255, 0, 0)`. The browser reads them all as the same red.'],
    ['المؤشر ينتظره بعد `color:` في قاعدة `h2`. بعدها ينزل إلى قاعدة `p`.', 'The caret waits for him after `color:` in the `h2` rule. Then he moves down to the `p` rule.'],
    ['المتصفح يقبل `#f00` (ثلاث خانات) و `#FF0000` و `rgb(255,0,0)` بلا مسافات أيضاً، والفحص يقبلها كلها.', 'The browser also accepts `#f00` (three digits), `#FF0000` and `rgb(255,0,0)` with no spaces, and the check accepts them all.'],
  ],
  render(root, ctx) {
    head(root, this, L('أحمر واحد بثلاث كتابات', 'One red, written three ways'),
      h('span', {}, rich(L('`h1` أحمر بالاسم. اكتب الأحمر نفسه لـ `h2` برمز hex، ولـ `p` بالأرقام `rgb()`.', '`h1` is red by name. Write the same red for `h2` in hex, and for `p` in `rgb()` numbers.'))));
    const HTML = l19Page(['<h1>' + L('بالاسم', 'By name') + '</h1>', '<h2>' + L('بالرمز hex', 'By hex code') + '</h2>', '<p>' + L('بالأرقام rgb', 'By rgb numbers') + '</p>'].join('\n'));
    const C = c => l19Calc(HTML, c);
    const way = (sel, re) => c => { const K = C(c), el = K.q(sel); return l19Red(l19Rgb(K.get(el, 'color'))) && l19Typed(K, el, ['color']).some(x => re.test(x) && l19Red(l19Norm(K, x, 'color'))); };
    const hint = (sel, re, ex, ar, en, wrongAr, wrongEn) => c => {
      const K = C(c), el = K.q(sel), n = l19Need(K, el, sel, ['color'], 'color: ' + ex + ';');
      if (n) return n;
      const typed = l19Typed(K, el, ['color']).filter(x => re.test(x));
      /* his red is right, but another color after it wins */
      const r = typed.length && l19Red(l19Norm(K, typed[typed.length - 1], 'color')) ? l19Culprit(K, el, 'color') : null;
      if (r) return L('`' + l19Cut(typed[typed.length - 1]) + '` أحمر صافٍ، لكن `color` آخر بعده، في قاعدة `' + l19Cut(r.sel) + '`، يغيّر لون `' + sel + '`. احذفه.',
        '`' + l19Cut(typed[typed.length - 1]) + '` is pure red, but another `color` after it, in the `' + l19Cut(r.sel) + '` rule, changes the colour of `' + sel + '`. Delete it.');
      return typed.length ? L('`' + l19Cut(typed[typed.length - 1]) + '` ' + wrongAr, '`' + l19Cut(typed[typed.length - 1]) + '` ' + wrongEn) : L(ar, en);
    };
    const start = 'h1 {\n  color: red;\n}\nh2 {\n  color: ;\n}\np {\n  color: ;\n}';
    const ed = codeEditor({ mode: 'css', html: HTML, start, caret: ';\n}\np', height: 220, keys: ['ff', '00', 'rgb(|)', '255', ','],
      goals: [
        { t: L('`h1`: الأحمر بالاسم `red`', '`h1`: red by name, `red`'), ok: (d, c) => way('h1', /^[a-z]+$/i)(c),
          hint: (d, c) => C(c).why || L('أبقِ قاعدة `h1` كما هي: `color: red;`', 'Keep the `h1` rule as it is: `color: red;`') },
        { t: L('`h2`: الأحمر نفسه برمز hex', '`h2`: the same red in hex'), ok: (d, c) => way('h2', /^#/)(c),
          hint: (d, c) => hint('h2', /^#/, '#ff0000', 'في قاعدة `h2` اكتب الأحمر برمز hex: `#` ثم ست خانات: `#ff0000`', 'In the `h2` rule write red in hex: `#` and then six digits: `#ff0000`',
            'لون آخر، لا الأحمر الصافي. في hex: `ff` للأحمر، ثم `00` للأخضر، ثم `00` للأزرق: `#ff0000`', 'is another colour, not pure red. In hex: `ff` for red, then `00` for green, then `00` for blue: `#ff0000`')(c) },
        { t: L('`p`: الأحمر نفسه بالأرقام `rgb()`', '`p`: the same red in `rgb()` numbers'), ok: (d, c) => way('p', /^rgba?\(/i)(c),
          hint: (d, c) => hint('p', /^rgba?\(/i, 'rgb(255, 0, 0)', 'في قاعدة `p` اكتب الأحمر بالأرقام: `rgb(255, 0, 0)`', 'In the `p` rule write red in numbers: `rgb(255, 0, 0)`',
            'لون آخر، لا الأحمر الصافي. الأحمر 255، والأخضر 0، والأزرق 0: `rgb(255, 0, 0)`', 'is another colour, not pure red. Red 255, green 0, blue 0: `rgb(255, 0, 0)`')(c) },
      ],
      check: (d, c) => l19Clean(C(c)),
      pass: L('ثلاثة أسطر بالأحمر نفسه ✓', 'Three lines in the same red ✓'),
      onPass: e => {
        ckSay(e.msg, L('ثلاث كتابات ولون واحد: `red` و `#ff0000` و `rgb(255, 0, 0)` كلها الأحمر الصافي.', 'Three spellings, one colour: `red`, `#ff0000` and `rgb(255, 0, 0)` are all pure red.'), 'gold');
        ctx.done(e.el);
      } });
    root.append(ed.el);
  } });

/* ===== 8 · five properties, one at a time ===== */
SCENES.push({ id: 'props', star: true, name: ['خمس خصائص', 'Five properties'], mins: 6,
  notes: [
    ['خمس خصائص تكفي اليوم: `color` لون الكلام، و `background` الخلفية، و `font-family` نوع الخط، و `font-size` الحجم، و `text-align` المحاذاة.', 'Five properties are enough today: `color` the text colour, `background` the background, `font-family` the font, `font-size` the size, and `text-align` the alignment.'],
    ['قبل كل ضغطة اسأله: ماذا سيتغيّر في الصفحة؟ ثم يضغط ويرى.', 'Before each tap, ask him: what will change on the page? Then he taps and sees.'],
    ['`Tahoma, sans-serif`: إن لم يجد المتصفح خط Tahoma استعمل أيّ خط بلا زوائد (sans-serif). لهذا نكتب أكثر من خط.', '`Tahoma, sans-serif`: if the browser has no Tahoma, it uses any font without serifs (sans-serif). That is why we list more than one font.'],
    ['`text-align` يأخذ `center` أو `right` أو `left`، بالإملاء الأمريكي: `center` لا `centre`.', '`text-align` takes `center`, `right` or `left`, in American spelling: `center`, not `centre`.'],
  ],
  render(root, ctx) {
    head(root, this, L('خمس خصائص تكفي اليوم', 'Five properties are enough today'), L('اضغط كل خاصية لتضيفها إلى ملف التنسيقات، وراقب ما يتغيّر في الصفحة.', 'Tap each property to add it to the stylesheet, and watch what changes on the page.'));
    const PR = [
      ['color', 'h1', 'color: #0b6b3a;', ['لون الكلام', 'the text’s colour'], ['`color`: لون الكلام. العنوان صار أخضر.', '`color`: the text’s colour. The heading turned green.']],
      ['background', 'body', 'background: #f3efe6;', ['لون الخلفية', 'the background colour'], ['`background`: لون الخلفية خلف العنصر. خلفية الصفحة كلها صارت بلون الرمل.', '`background`: the colour behind the element. The whole page’s background turned sand-coloured.']],
      ['font-family', 'body', 'font-family: Tahoma, sans-serif;', ['نوع الخط', 'the font'], ['`font-family`: نوع الخط. بين الخطوط فواصل: إن لم يجد المتصفح الأول أخذ الذي بعده. و `sans-serif` تعني أيّ خط بلا زوائد.', '`font-family`: the font. Commas between the fonts: if the browser does not have the first, it takes the next. And `sans-serif` means any font without serifs, the small extra strokes at the ends of letters.']],
      ['font-size', 'h1', 'font-size: 40px;', ['حجم الخط', 'the text’s size'], ['`font-size`: حجم الخط. `px` (pixel) وحدة قياس صغيرة على الشاشة، بلا مسافة بعد الرقم.', '`font-size`: the text’s size. `px` (pixel) is a small unit on the screen, with no space after the number.']],
      ['text-align', 'h1', 'text-align: center;', ['المحاذاة', 'the alignment'], ['`text-align`: محاذاة الكلام: `center` في الوسط، و `right` يمين، و `left` يسار.', '`text-align`: where the text sits: `center` in the middle, `right`, or `left`.']],
    ];
    const on = new Set(), html = l19ClubPage();
    const sheet = () => ['body', 'h1'].map(sel => { const ls = PR.filter(p => p[1] === sel && on.has(p[0])).map(p => '  ' + p[2]); return ls.length ? sel + ' {\n' + ls.join('\n') + '\n}' : ''; }).filter(Boolean).join('\n');
    const codeBox = h('div', { class: 'l19-sheet' }), phone = ckPhone({ url: 'index.html', source: false, height: 260 }), msg = h('p', { class: 'say' });
    const card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const paint = () => {
      const s = sheet();
      codeBox.replaceChildren(h('div', { class: 'l19-sheet-k' }, '🎨 style.css'), s ? l19CssCode(s) : h('p', { class: 'hint' }, L('الملف فارغ بعد.', 'The file is still empty.')));
      phone.show(l19Safe(l19With(html, s)));
    };
    const chips = PR.map(p => h('button', { class: 'l19-prop', type: 'button', 'data-p': p[0], onclick: e => {
      const b = e.currentTarget;
      if (on.has(p[0])) return;
      on.add(p[0]); b.classList.add('l19-on'); b.querySelector('small').textContent = L(...p[3]);
      Snd.play('good'); paint(); ckSay(msg, L(...p[4]), 'ok');
      if (on.size < PR.length) return;
      card.hidden = false; l19Later(ctx, () => l19Show(card), 300);
      runQuiz(ctx, card, msg, l19Q([
        { q: L('أيّ خاصية تضع العنوان في وسط السطر؟', 'Which property puts the heading in the middle of the line?'), opts: [[l19C('`text-align`'), true], [l19C('`font-size`'), false], [l19C('`color`'), false]],
          ok: L('صحيح: `text-align: center;`', 'Correct: `text-align: center;`'), no: L('أيّ خاصية أضافت `center`؟', 'Which property added `center`?') },
        { q: L('ماذا تغيّر الخاصية `font-family`؟', 'What does the `font-family` property change?'), opts: [[L('نوع الخط', 'The font'), true], [L('حجم الخط', 'The text’s size'), false], [L('لون الخط', 'The text’s colour'), false]],
          ok: L('صحيح: `font-family` نوع الخط، و `font-size` حجمه.', 'Correct: `font-family` is the font, and `font-size` is its size.'), no: L('الحجم له `font-size`، واللون له `color`.', 'The size has `font-size`, and the colour has `color`.') },
      ]), (n, el) => { ckSay(msg, L('خمس خصائص، وصفحة جديدة. بعد قليل تكتبها أنت.', 'Five properties, and a new page. Soon you type them yourself.'), 'gold'); ctx.done(el); });
    } }, h('code', {}, p[0]), h('small', {}, '?')));
    paint();
    root.append(h('div', { class: 'l19-props' }, chips), codeBox, phone.el, msg, card);
  } });

/* ===== 9 · the colour picker: his three colours from a picture ===== */
const L19_PICS = [
  ['sky', '#0b1a3a', ['السماء', 'the sky']], ['light', '#ffd34d', ['الكشّاف', 'the floodlight']], ['stands', '#26375f', ['المدرّجات', 'the stands']],
  ['pitch', '#2f8f3e', ['الملعب', 'the pitch']], ['ball', '#ffffff', ['الكرة', 'the ball']], ['shirt', '#c8102e', ['القميص', 'the shirt']],
];
/* the picture, drawn here (no outside image): tappable parts carry data-k, decorations ignore taps */
const L19_STADIUM = '<svg class="l19-pic" viewBox="0 0 320 200" role="img" aria-label="stadium">'
  + '<rect class="l19-reg" data-k="sky" x="0" y="0" width="320" height="84" fill="#0b1a3a"/>'
  + '<g class="l19-reg" data-k="stands"><rect x="0" y="82" width="320" height="44" fill="#26375f"/><rect x="265" y="40" width="8" height="44" fill="#26375f"/></g>'
  + '<g class="l19-deco"><path d="M0 96H320M0 110H320" stroke="#31446f" stroke-width="3"/><circle cx="40" cy="22" r="1.5" fill="#fff"/><circle cx="120" cy="40" r="1.5" fill="#fff"/><circle cx="190" cy="16" r="1.5" fill="#fff"/></g>'
  + '<circle class="l19-reg" data-k="light" cx="269" cy="30" r="25" fill="#ffd34d"/>'
  + '<rect class="l19-reg" data-k="pitch" x="0" y="124" width="320" height="76" fill="#2f8f3e"/>'
  + '<g class="l19-deco"><path d="M160 124V200M0 124H320" stroke="#ffffff" stroke-width="2" opacity=".55"/><circle cx="160" cy="162" r="20" stroke="#ffffff" stroke-width="2" fill="none" opacity=".55"/></g>'
  + '<circle class="l19-reg" data-k="ball" cx="70" cy="168" r="23" fill="#ffffff"/>'
  + '<g class="l19-deco"><path d="M70 158l8 6-3 9h-10l-3-9z" fill="#0b1a3a"/></g>'
  + '<path class="l19-reg" data-k="shirt" d="M200 132l14 6 14 14-10 6v36h-36v-36l-10-6 14-14z" fill="#c8102e"/>'
  + '<text class="l19-deco" x="200" y="176" text-anchor="middle" font-size="18" font-family="Tahoma, sans-serif" fill="#ffffff">10</text>'
  + '</svg>';
SCENES.push({ id: 'picker', star: true, name: ['قطّارة الألوان', 'Colour picker'], mins: 6,
  notes: [
    ['في الكمبيوتر: القطّارة (colour picker) في أدوات المطوّر، أو في موقع مثل coolors.co، تأخذ لون أيّ نقطة. هنا الصورة مرسومة: يضغط جزءاً منها فيرى رمز لونه.', 'On a computer: the colour picker in DevTools, or a site like coolors.co, takes the colour of any dot. Here the picture is drawn: he taps a part of it and sees its colour code.'],
    ['ثلاثة ألوان عادة جيدة عند المصمّمين: لون للخلفية، ولون للكلام، ولون مميّز للعناوين والروابط. CSS نفسها تقبل ملايين الألوان.', 'Three colours is a good designers’ habit: one for the background, one for the text, and one that stands out for headings and links. CSS itself accepts millions of colours.'],
    ['إن لم يكن بين ألوانه الثلاثة لونان نسبة التباين بينهما 4.5:1 على الأقل (رقم إرشادات الويب WCAG للكلام العادي)، فالتلميح يطلب لوناً فاتحاً وآخر غامقاً، ليُقرأ الكلام في المحطة التالية.', 'If no two of his three colours have a contrast of at least 4.5:1 (the number of the web’s guidelines, WCAG, for normal text), the hint asks for one light and one dark colour, so the text can be read in the next station.'],
  ],
  render(root, ctx) {
    head(root, this, L('قطّارة الألوان', 'The colour picker'), L('اضغط جزءاً من الصورة لترى رمز لونه، ثم أضف ثلاثة ألوان تعجبك لموقعك.', 'Tap a part of the picture to see its colour code, then add three colours you like for your site.'));
    let cur = null;
    const slots = (S.pal || []).slice(0, 3), msg = h('p', { class: 'say' });
    const pic = h('div', { class: 'l19-picbox', html: L19_STADIUM });
    const sw = h('i', { class: 'l19-lsw' }), info = h('div', { class: 'l19-linfo' });
    const loupe = h('div', { class: 'panel l19-loupe', hidden: true }, sw, info, h('button', { class: 'btn l19-add', type: 'button', onclick: () => {
      if (slots.includes(cur[1])) { Snd.play('bad'); say(msg, L('هذا اللون في ألوانك من قبل.', 'That colour is already one of yours.'), 'no'); return; }
      if (slots.length >= 3) { Snd.play('bad'); say(msg, L('ألوانك ثلاثة. اضغط لوناً منها لتحذفه، ثم أضف.', 'You have three colours. Tap one of them to remove it, then add.'), 'no'); return; }
      slots.push(cur[1]); Snd.play('good'); drawSlots(); say(msg, L('أُضيف. ', 'Added. ') + slots.length + ' / 3', 'ok');
    } }, L('＋ أضف إلى ألواني', '＋ Add to my colours')));
    const slotBox = h('div', { class: 'l19-slots' });
    const drawSlots = () => slotBox.replaceChildren(...[0, 1, 2].map(i => h('button', { class: 'l19-slot' + (slots[i] ? ' l19-full' : ''), type: 'button', 'data-i': i, style: slots[i] ? 'background:' + slots[i] + ';color:' + (l19Rel(l19FromHex(slots[i])) > 0.3 ? '#111' : '#fff') : '',
      onclick: () => { if (!slots[i]) return; slots.splice(i, 1); Snd.play('click'); drawSlots(); } }, slots[i] ? h('bdi', { class: 'l19-slotx' }, slots[i]) : String(i + 1))));
    pic.querySelectorAll('.l19-reg').forEach(r => r.addEventListener('click', () => {
      cur = L19_PICS.find(p => p[0] === r.dataset.k);
      pic.querySelectorAll('.l19-reg').forEach(x => x.classList.toggle('l19-on', x === r));
      const c = l19FromHex(cur[1]);
      sw.style.background = cur[1];
      info.replaceChildren(h('b', {}, L(...cur[2])), h('code', { class: 'l19-code' }, cur[1]), h('code', { class: 'l19-code' }, 'rgb(' + c.slice(0, 3).join(', ') + ')'));
      loupe.hidden = false; Snd.play('pick');
    }));
    const card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    let quiz = false;
    const done = h('button', { class: 'btn l19-pdone', type: 'button', onclick: () => {
      if (slots.length < 3) { Snd.play('bad'); say(msg, L('اختر ثلاثة ألوان. عندك ' + slots.length + '.', 'Choose three colours. You have ' + slots.length + '.'), 'no'); return; }
      if (!l19PalOk(slots)) { Snd.play('bad'); say(msg, L('ألوانك الثلاثة متقاربة: كلام بلون منها فوق لون آخر منها يصعب أن يُقرأ. خذ لوناً فاتحاً ولوناً غامقاً.', 'Your three colours are too close: text in one of them on another is hard to read. Take one light colour and one dark colour.'), 'no'); return; }
      S.pal = slots.slice(); save(); Snd.play('good');
      say(msg, L('هذه ألوانك الثلاثة. في المحطة التالية تلوّن بها صفحتك.', 'These are your three colours. In the next station you paint your page with them.'), 'ok');
      if (quiz) return;
      quiz = true; card.hidden = false; l19Later(ctx, () => l19Show(card), 300);
      runQuiz(ctx, card, msg, l19Q([{ q: L('لماذا نختار ثلاثة ألوان فقط لموقع؟', 'Why choose only three colours for a site?'),
        opts: [[L('عادة جيدة في التصميم: ألوان قليلة تجعل الموقع مرتّباً ومتناسقاً', 'A good design habit: few colours make a site tidy and matching'), true], [L('لأن CSS لا تقبل أكثر من ثلاثة ألوان', 'Because CSS accepts no more than three colours'), false], [L('لأن الشاشة لا تعرض أكثر من ثلاثة ألوان', 'Because a screen shows no more than three colours'), false]],
        ok: L('صحيح. CSS تقبل ملايين الألوان، لكن المصمّم يختار قليلاً منها ويلتزم بها.', 'Correct. CSS accepts millions of colours, but a designer picks a few and sticks to them.'),
        no: L('تذكّر الأضواء الثلاثة: 256 × 256 × 256 لوناً. هل المشكلة في CSS؟', 'Remember the three lights: 256 × 256 × 256 colours. Is CSS the problem?') }]), (n, el) => ctx.done(el));
    } }, L('هذه ألواني ✓', 'These are my colours ✓'));
    drawSlots();
    root.append(pic, loupe, h('p', { class: 'hint' }, L('ألواني (اضغط لوناً لتحذفه):', 'My colours (tap one to remove it):')), slotBox, done, msg, card);
  } });

/* ===== 10 · paint his page with his three colours ===== */
SCENES.push({ id: 'style', star: true, name: ['لوّن صفحتك', 'Paint your page'], mins: 8,
  notes: [
    ['مفاتيح ألوانه الثلاثة فوق الصندوق، برموز hex. يملأ كل قيمة فارغة بعد `:` بلون منها.', 'The keys for his three colours sit above the box, as hex codes. He fills each empty value after `:` with one of them.'],
    ['`color` في `body` يرثه كل كلام لا قاعدة له، مثل النقطتين `·` بين روابط `nav`. لذلك يبدأ بالخلفية ولون الكلام معاً.', 'Every text with no rule of its own, like the dots `·` between the `nav` links, takes the `color` of `body`. That is why he starts with the background and the text colour together.'],
    ['قاعدة القراءة: لون الكلام بعيد عن لون خلفيته. الفحص يحسب نسبة التباين بصيغة إرشادات الويب (WCAG) وبأرقامها: 4.5:1 على الأقل للكلام العادي، و 3:1 للكلام الكبير مثل العناوين.', 'The reading rule: the text colour is far from its background. The check works out the contrast with the formula and the numbers of the web’s guidelines (WCAG): at least 4.5:1 for normal text, and 3:1 for large text like the headings.'],
    ['هذه المحطة هي الواجب أيضاً: يعود إليها في البيت ويصوّر الشاشة.', 'This station is also the homework: he comes back to it at home and takes a screenshot.'],
  ],
  render(root, ctx) {
    const pal = S.pal && l19PalOk(S.pal) ? S.pal : L19_PAL0, P = pal.map(l19FromHex), inPal = c => !!c && c[3] === 1 && P.some(p => l19Same(p, c));
    head(root, this, L('لوّن صفحتك بألوانك', 'Paint your page with your colours'),
      h('span', {}, rich(L('املأ كل قيمة فارغة بلون من ألوانك الثلاثة، ثم اضغط «▶ شغّل». الكلام يجب أن يُقرأ فوق خلفيته.', 'Fill every empty value with one of your three colours, then press “▶ Run”. The text must be readable on its background.'))));
    if (pal !== S.pal) root.append(h('p', { class: 'hint' }, L('لم تختر ألوانك في محطة «قطّارة الألوان»، فهذه ثلاثة ألوان جاهزة. ارجع إليها متى شئت لتختار ألوانك.', 'You have not picked your colours in the “Colour picker” station, so here are three ready ones. Go back there any time to pick yours.')));
    const HTML = l19ClubPage(), C = c => l19Calc(HTML, c);
    const start = 'body {\n  background: ;\n  color: ;\n}\nh1 {\n  color: ;\n}\nh2 {\n  color: ;\n}\np {\n  color: ;\n}\na {\n  color: ;\n}';
    const col = (K, el, p) => l19Rgb(K.get(el, p));
    const need = (sel, prop, cssProp, ex) => c => {
      const K = C(c), els = K.qa(sel), n = l19Need(K, els[0], sel, prop === 'backgroundColor' ? ['background', 'background-color'] : ['color'], cssProp + ': ' + ex + ';');
      return n || L('`' + sel + '`: اختر ' + (prop === 'color' ? 'لون الكلام' : 'الخلفية') + ' من ألوانك الثلاثة، بمفاتيح الألوان فوق الصندوق.', '`' + sel + '`: choose its ' + (prop === 'color' ? 'text colour' : 'background') + ' from your three colours, with the colour keys above the box.');
    };
    const all = (sel, prop) => c => { const K = C(c), els = K.qa(sel); return els.length > 0 && els.every(e => inPal(col(K, e, prop))); };
    /* every text on the page: the dots · in nav have no tag of their own, so nav stands for them */
    const READ = ['h1', 'nav', 'a', 'h2', 'p'], unread = (K, s) => { const e = K.qa(s).find(x => l19Unread(K, x, ['', ''])); return e ? l19Unread(K, e, ['كلام `' + s + '`', 'the `' + s + '` text']) : ''; };
    const ed = codeEditor({ mode: 'css', html: l19Safe(HTML), start, caret: ';\n  color', height: 300, file: 'style.css',
      keys: pal.map(x => ({ label: [h('i', { class: 'l19-dot', style: 'background:' + x }), x], text: x })).concat(['background', 'color']),
      goals: [
        { t: L('`body`: الخلفية ولون الكلام من ألوانك', '`body`: the background and text colour from your colours'), ok: (d, c) => all('body', 'backgroundColor')(c) && all('body', 'color')(c),
          hint: (d, c) => (all('body', 'backgroundColor')(c) ? need('body', 'color', 'color', pal[1]) : need('body', 'backgroundColor', 'background', pal[0]))(c) },
        { t: L('العناوين `h1` و `h2` من ألوانك', 'The headings `h1` and `h2` from your colours'), ok: (d, c) => all('h1', 'color')(c) && all('h2', 'color')(c),
          hint: (d, c) => need(all('h1', 'color')(c) ? 'h2' : 'h1', 'color', 'color', pal[1])(c) },
        { t: L('الفقرة `p` من ألوانك', 'The paragraph `p` from your colours'), ok: (d, c) => all('p', 'color')(c), hint: (d, c) => need('p', 'color', 'color', pal[2])(c) },
        { t: L('الروابط `a` من ألوانك', 'The links `a` from your colours'), ok: (d, c) => all('a', 'color')(c), hint: (d, c) => need('a', 'color', 'color', pal[1])(c) },
        { t: L('كل كلام يُقرأ فوق خلفيته', 'All text is readable on its background'),
          ok: (d, c) => { const K = C(c); return READ.every(s => !unread(K, s)); },
          hint: (d, c) => {
            const K = C(c), s = READ.find(x => unread(K, x));
            if (s === 'nav' && !l19For(K, K.q('nav')).length) return L('النقطتان `·` بين روابط `nav` لا قاعدة لهما، فتأخذان لون كلام `body`. ', 'The dots `·` between the `nav` links have no rule of their own, so they take the text colour of `body`. ') + l19Unread(K, K.q('nav'), ['كلام `body`', 'the `body` text']);
            return unread(K, s);
          } },
      ],
      check: (d, c) => {
        const K = C(c);
        if (K.why) return { hint: K.why };
        for (const r of K.rules) for (const [p, x] of r.decls) {
          if (L19_COLP.includes(p) && !inPal(l19Norm(K, x, p))) return { hint: L('اللون `' + l19Cut(x) + '` ليس من ألوانك الثلاثة. استعمل مفاتيح ألوانك فوق الصندوق.', 'The colour `' + l19Cut(x) + '` is not one of your three colours. Use your colour keys above the box.') };
        }
        return { ok: true };
      },
      pass: L('صفحتك بألوانك ✓', 'Your page in your colours ✓'),
      onPass: e => { ckSay(e.msg, L('هذه صفحتك بألوانك الثلاثة. ثلاثة ألوان والتزام بها: هذه عادة المصمّمين.', 'This is your page in your three colours. Three colours and sticking to them: that is what designers do.'), 'gold'); ctx.done(e.el); } });
    root.append(h('div', { class: 'l19-pal' }, pal.map(x => h('span', { class: 'l19-palc' }, h('i', { class: 'l19-dot', style: 'background:' + x }), h('bdi', {}, x)))), ed.el);
  } });

/* ===== 11 · class and id, typed into the HTML ===== */
const L19_NEWS_CSS = '.news {\n  color: #0b6b3a;\n  font-size: 20px;\n}\n#top {\n  background: #ffd34d;\n}';
SCENES.push({ id: 'class', star: true, name: ['الصنف والمعرّف', 'Class and id'], mins: 8,
  notes: [
    ['الصنف (class) اسم لمجموعة عناصر: كل الأخبار. المعرّف (id) اسم لعنصر واحد في الصفحة: الخبر الأول وحده.', 'A class is a name for a group of elements: all the news. An id is a name for one element on the page: the top story alone.'],
    ['في CSS: النقطة للصنف `.news`، وعلامة # للمعرّف `#top`. ملف التنسيقات هنا جاهز؛ هو يكتب الأسماء في HTML فقط.', 'In CSS: a dot for a class `.news`, and # for an id `#top`. The stylesheet here is ready; he only types the names into the HTML.'],
    ['المؤشر ينتظره داخل أول `<p>`، قبل `>`. المفتاح `class="` يبدأ بمسافة. للفقرة الثانية يضغط بين `<p` و `>` في السطر الثالث.', 'The caret waits inside the first `<p>`, before `>`. The `class="` key starts with a space. For the second paragraph he taps between `<p` and `>` on the third line.'],
    ['عنصر واحد يأخذ صنفاً ومعرّفاً معاً: `<p class="news" id="top">`، وبينهما مسافة.', 'One element can have a class and an id together: `<p class="news" id="top">`, with a space between them.'],
  ],
  render(root, ctx) {
    head(root, this, L('الصنف والمعرّف', 'Class and id'),
      h('span', {}, rich(L('أعطِ أول فقرتين الصنف `news`: `<p class="news">`. ثم أعطِ الفقرة الأولى وحدها المعرّف `top` أيضاً: `<p class="news" id="top">`', 'Give the first two paragraphs the class `news`: `<p class="news">`. Then give the first paragraph alone the id `top` as well: `<p class="news" id="top">`'))));
    const start = ['<h1>' + L('أخبار النادي', 'Club news') + '</h1>', '<p>' + L('فاز فريقنا 2-1.', 'Our team won 2-1.') + '</p>', '<p>' + L('المباراة القادمة الجمعة.', 'The next match is on Friday.') + '</p>', '<p>' + L('تدريب الفريق كل يوم.', 'The team trains every day.') + '</p>'].join('\n');
    const NTH = [['الأولى', 'first'], ['الثانية', 'second'], ['الثالثة', 'third']];
    const P = c => [0, 1, 2].map(i => l19Tag(c, 'p', i)), cls = t => (l19Att(t, 'class') || '').split(/\s+/).filter(Boolean);
    const tops = c => (c.match(/\sid\s*=\s*(["'])\s*top\s*\1/gi) || []).length, raw = c => l19Raw(c, 'p', '<p class="news" id="top">');
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const ed = l19Editor({ start, file: 'site/news.html', caret: '>' + L('فاز', 'Our'), height: 220, keys: [l19AttKey('class'), l19AttKey('id'), 'news', 'top'],
      goals: [
        { t: L('الصنف `news` على أول فقرتين', 'The class `news` on the first two paragraphs'), ok: (d, c) => { const p = P(c); return cls(p[0]).includes('news') && cls(p[1]).includes('news') && !cls(p[2]).includes('news'); },
          hint: (d, c) => {
            const p = P(c);
            if (raw(c) || l19GluedHint(c)) return raw(c) || l19GluedHint(c);
            if (p.some(t => l19Bare(t, 'class'))) return l19Quotes('class="news"');
            for (const i of [0, 1]) {
              if (cls(p[i]).includes('news')) continue;
              return l19Att(p[i], 'class') != null ? L('اسم الصنف كما في `style.css`: `news`، بحروف صغيرة: `class="news"`', 'The class name as in `style.css`: `news`, in small letters: `class="news"`')
                : L('في وسم الفقرة ' + NTH[i][0] + ' اكتب الصنف: `<p class="news">`', 'In the ' + NTH[i][1] + ' paragraph’s tag type the class: `<p class="news">`');
            }
            return L('الفقرة الثالثة «تدريب الفريق» ليست خبراً: احذف `class="news"` منها.', 'The third paragraph, about training, is not news: delete `class="news"` from it.');
          } },
        { t: L('المعرّف `top` على الفقرة الأولى وحدها', 'The id `top` on the first paragraph alone'), ok: (d, c) => l19Att(P(c)[0], 'id') === 'top' && tops(c) === 1,
          hint: (d, c) => {
            const p = P(c), id0 = l19Att(p[0], 'id');
            if (raw(c) || l19GluedHint(c)) return raw(c) || l19GluedHint(c);
            if (p.some(t => l19Bare(t, 'id'))) return l19Quotes('id="top"');
            if (p.some(t => cls(t).includes('top'))) return L('`top` هنا داخل `class`، فهو صنف. المعرّف يُكتب في `id`: `<p class="news" id="top">`', '`top` is inside `class` here, so it is a class. An id goes in `id`: `<p class="news" id="top">`');
            if (tops(c) > 1) return L('المعرّف اسم لعنصر واحد فقط: اكتب `id="top"` مرة واحدة، في الفقرة الأولى.', 'An id is a name for one element only: type `id="top"` once, in the first paragraph.');
            if (tops(c) === 1 && id0 !== 'top') return L('المعرّف `top` للفقرة الأولى «فاز فريقنا»: انقله إليها.', 'The id `top` is for the first paragraph, “Our team won”: move it there.');
            if (id0 != null) return L('اسم المعرّف كما في `style.css`: `top`: `id="top"`', 'The id’s name as in `style.css`: `top`: `id="top"`');
            return L('أضف إلى الفقرة الأولى المعرّف، بعد الصنف ومسافة: `<p class="news" id="top">`', 'Add the id to the first paragraph, after the class and a space: `<p class="news" id="top">`');
          } },
      ],
      check: (d, c) => {
        const t = raw(c) || l19Tags(c);
        if (t) return { hint: t };
        if (!/^<h1\s*>$/i.test(l19Tag(c, 'h1'))) return { hint: L('المطلوب للفقرات فقط: احذف ما أضفته إلى `<h1>`.', 'This is for the paragraphs only: delete what you added to `<h1>`.') };
        if (P(c).some(x => !/^<p\s*>$/i.test(x.replace(/\s(class|id)\s*=\s*("[^"]*"|'[^']*')/gi, '')))) return { hint: L('في وسم `<p>` اليوم `class` و `id` فقط. احذف ما سواهما.', 'In a `<p>` tag today only `class` and `id`. Delete anything else.') };
        return c.replace(/<p\b[^<>]*>/gi, '<p>').replace(/\s+/g, '') === start.replace(/\s+/g, '') ? { ok: true }
          : { hint: L('تغيّر شيء غير `class` و `id`. اضغط «↺ من البداية» وأضفهما فقط.', 'Something other than `class` and `id` changed. Press “↺ Start over” and add only those.') };
      },
      pass: L('الأخبار بالأخضر، والخبر الأول بخلفية ذهبية ✓', 'The news in green, and the top story on gold ✓'),
      onPass: () => {
        card.hidden = false; l19Later(ctx, () => l19Show(card), 500);
        runQuiz(ctx, card, msg, l19Q([
          { q: L('ما الفرق بين الصنف (class) والمعرّف (id)؟', 'What is the difference between a class and an id?'),
            opts: [[L('الصنف اسم لمجموعة عناصر، والمعرّف اسم لعنصر واحد فقط', 'A class is a name for a group of elements, and an id is a name for one element only'), true], [L('لا فرق بينهما', 'There is no difference'), false], [L('المعرّف لمجموعة، والصنف لعنصر واحد', 'An id is for a group, and a class for one element'), false]],
            ok: L('صحيح: `news` على خبرين، و `top` على الخبر الأول وحده.', 'Correct: `news` is on two stories, and `top` on the top story alone.'), no: L('كم فقرة أخذت `news`، وكم فقرة أخذت `top`؟', 'How many paragraphs got `news`, and how many got `top`?') },
          { q: L('كيف تختار CSS الصنف `news`؟', 'How does CSS pick the class `news`?'), opts: [[l19C('`.news`'), true], [l19C('`#news`'), false], [l19C('`news`'), false]],
            ok: L('صحيح: النقطة للصنف `.news`، وعلامة # للمعرّف `#top`.', 'Correct: a dot for a class `.news`, and # for an id `#top`.'), no: L('انظر إلى `style.css` فوق المحرّر.', 'Look at `style.css` above the editor.') },
        ]), (n, el) => { ckSay(msg, L('الصنف للمجموعة بنقطة `.news`، والمعرّف للواحد بعلامة # `#top`.', 'A class is for a group, with a dot `.news`; an id is for one, with # `#top`.'), 'gold'); ctx.done(el); });
      } }, () => ({}), L19_NEWS_CSS);
    root.append(h('div', { class: 'l19-sheet' }, h('div', { class: 'l19-sheet-k' }, '🎨 style.css · ', L('جاهز', 'ready')), l19CssCode(L19_NEWS_CSS)), ed.el, card, msg);
  } });
