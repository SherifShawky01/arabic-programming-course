/* ===== 5 · border ===== */
SCENES.push({ id: 'border', star: true, name: ['الحدّ', 'Border'], mins: 6,
  notes: [
    ['الحدّ (border) إطار حول الحشوة. يُكتب بثلاث كلمات: السُّمك `4px`، ونوع الخط `solid` (متصل) أو `dashed` (متقطّع) أو `dotted` (نقاط)، واللون.', 'The border is a frame around the padding. It is written with three words: the thickness `4px`, the line style `solid`, `dashed` or `dotted`, and the colour.'],
    ['ترتيب الكلمات الثلاث حرّ: `green solid 4px` يعمل أيضاً. لكن بدون نوع الخط لا يُرسم الحدّ أبداً، لأن نوعه الأصلي `none`.', 'The order of the three words is free: `green solid 4px` works too. But without a line style the border is never drawn, because its default style is `none`.'],
    ['مفتاح `solid` يضع مسافة قبل الكلمة، فلا تلتصق بالرقم.', 'The `solid` key puts a space before the word, so it never sticks to the number.'],
  ],
  render(root, ctx) {
    head(root, this, L('الحدّ: إطار حول الصندوق', 'The border: a frame around the box'),
      [L('الحدّ ', 'The border '), l20W('الحدّ', 'border'), l20R(L(' ثلاث كلمات: السُّمك، ثم نوع الخط، ثم اللون. مثل `border: 4px solid green;`', ' is three words: the thickness, the line style, then the colour. Like `border: 4px solid green;`'))]);
    const page = { base: l20Base, body: '<div class="box">⚽ ' + l20Club() + '<br>' + L('بطل القصيم', 'Qassim champions') + '</div>' };
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const { ed } = l20Lab(root, { page, start: '.box {\n  background: gold;\n  padding: 20px;\n  \n}', caret: '\n}', inspect: '.box', dev: { focus: 'border' },
      keys: ['border', 'px', { label: 'solid', text: ' solid' }, { label: 'green', text: ' green' }],
      goals: [{ t: L('حدّ تراه من الجهات الأربع', 'A border you can see on all four sides'), ok: m => l20Bordered(m.q('.box')), hint: (m, c) => l20BorderHint(m, c, '.box') }],
      pass: L('إطار حول الصندوق ✓ الأصفر الفاتح في أدوات المطوّر هو الحدّ.', 'A frame around the box ✓ The light yellow in DevTools is the border.'),
      onPass: () => {
        card.hidden = false; l20Later(ctx, () => l20Show(card), 500);
        runQuiz(ctx, card, msg, [
          { q: l20I(L('في `border: 4px solid green`، ماذا تعني `solid`؟', 'In `border: 4px solid green`, what does `solid` mean?')),
            opts: [[L('نوع الخط: خطّ متصل', 'The line style: a solid line'), true], [L('السُّمك', 'The thickness'), false], [L('اللون', 'The colour'), false]],
            ok: l20I(L('صحيح: `4px` السُّمك، و `solid` خطّ متصل، و `green` اللون. و `dashed` خطّ متقطّع.', 'Correct: `4px` is the thickness, `solid` a solid line and `green` the colour. `dashed` is a dashed line.')),
            no: l20I(L('`4px` رقم، و `green` لون. فماذا بقي؟', '`4px` is a number and `green` is a colour. So what is left?')) },
          { q: l20I(L('كتب صديقك `border: 4px green;` فلم يظهر أيّ حدّ. ما الناقص؟', 'Your friend typed `border: 4px green;` and no border showed. What is missing?')),
            opts: [[l20R(L('نوع الخط، مثل `solid`', 'The line style, like `solid`')), true], [L('رقم أكبر', 'A bigger number'), false], [L('لون آخر', 'Another colour'), false]],
            ok: L('نعم: بدون نوع الخط لا يُرسم الحدّ أبداً.', 'Yes: without a line style the border is never drawn.'),
            no: L('الحدّ ثلاث كلمات: السُّمك، ونوع الخط، واللون. أيّها غائب؟', 'A border is three words: thickness, line style, colour. Which one is missing?') },
        ], (n, el) => {
          ckSay(msg, L('وترتيب الكلمات الثلاث حرّ: `border: green solid 4px;` يعمل أيضاً.', 'The order of the three words is free: `border: green solid 4px;` works too.'), 'gold');
          ctx.done(el);
        });
      } });
    root.append(ed.el, card, msg);
  } });

/* ===== 6 · margin ===== */
SCENES.push({ id: 'margin', star: true, name: ['الهامش', 'Margin'], mins: 6,
  notes: [
    ['الهامش (margin) مسافة خارج الحدّ، بين الصندوق والصناديق حوله. ليس له لون: تظهر خلفية الصفحة من خلاله.', 'Margin is space outside the border, between the box and the boxes around it. It has no colour: the page’s background shows through it.'],
    ['البطاقات والحشوة والحدّ جاهزة في الصفحة. هو يكتب الهامش فقط.', 'The cards, their padding and their border are ready in the page. He only types the margin.'],
    ['إن سأل: الهامش بين بطاقتين فوق بعضهما لا يُجمع، فهامشان 15 و 15 يصنعان فراغاً 15. لا تشرحها إن لم يسأل.', 'If he asks: the margin between two cards stacked one above the other is not added up, so two margins of 15 make a gap of 15. Do not explain it unless he asks.'],
  ],
  render(root, ctx) {
    head(root, this, L('الهامش: مسافة خارج الصندوق', 'Margin: space outside the box'),
      [L('ثلاث بطاقات لاعبين ملتصقة ببعضها. أبعدها بهامش ', 'Three player cards stuck together. Push them apart with a margin '), l20W('الهامش', 'margin'), l20R(L(': `margin: 15px;`', ': `margin: 15px;`'))]);
    const cards = [['🧤', 'حارس المرمى: سالم', 'Goalkeeper: Salem'], ['🛡️', 'المدافع: فهد', 'Defender: Fahad'], ['⚽', 'المهاجم: ناصر', 'Striker: Nasser']];
    const page = { base: l20Base + '\nbody { background: #e6ecf5; }\n.card { background: white; border: 2px solid #0b6b3a; padding: 10px; }',
      body: cards.map(c => '<div class="card">' + c[0] + ' ' + L(c[1], c[2]) + '</div>').join('\n') };
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const gap = m => { const b = m.all('.card').map(e => e.getBoundingClientRect()); return Math.min(b[1].top - b[0].bottom, b[2].top - b[1].bottom); };
    const { ed } = l20Lab(root, { page, start: '.card {\n  \n}', caret: '\n}', keys: ['margin', 'px'], inspect: '.card', dev: { focus: 'margin' },
      goals: [{ t: L('مسافة بين البطاقات', 'Space between the cards'), ok: m => gap(m) >= 1,
        hint: (m, c) => {
          const el = m.q('.card'), b = l20Box(el);
          if (!l20On(c, el, 'margin').length) return l20Where(c, el, '.card', 'margin', 'margin: 15px;');
          if (b.m.every(v => !v)) return L('الهامش عندك 0: لا مسافة. اكتب رقماً، مثل `margin: 15px;`', 'Your margin is 0: no space. Type a number, like `margin: 15px;`');
          if (!b.m[0] && !b.m[2]) return L('هامشك على الجانب فقط، لا فوق ولا تحت. والبطاقات فوق بعضها، فتحتاج هامشاً فوقها وتحتها: `margin: 15px;` يعطي الجهات الأربع.', 'Your margin is on the side only, not above or below. The cards are stacked, so they need a margin above and below: `margin: 15px;` gives all four sides.');
          return L('البطاقات ما زالت ملتصقة. اكتب هامشاً موجباً، مثل `margin: 15px;`', 'The cards are still stuck together. Type a positive margin, like `margin: 15px;`');
        } }],
      pass: L('ابتعدت البطاقات ✓ البرتقالي في أدوات المطوّر هو الهامش.', 'The cards moved apart ✓ The orange in DevTools is the margin.'),
      onPass: () => {
        card.hidden = false; l20Later(ctx, () => l20Show(card), 500);
        runQuiz(ctx, card, msg, [{
          q: L('انظر إلى الجوال: ما لون الهامش بين البطاقات؟', 'Look at the phone: what colour is the margin between the cards?'),
          opts: [[L('بلا لون: هو خارج الصندوق، فترى خلفية الصفحة خلفه', 'No colour: it is outside the box, so you see the page’s background behind it'), true], [L('أبيض مثل البطاقة', 'White, like the card'), false], [L('أخضر مثل الحدّ', 'Green, like the border'), false]],
          ok: L('صحيح: الهامش (margin) بلا لون دائماً. الحشوة داخل الحدّ ولها لون الخلفية، والهامش خارجه.', 'Correct: a margin never has a colour. Padding is inside the border and takes the background colour; margin is outside it.'),
          no: L('البطاقة بيضاء من الداخل. والفراغ بين البطاقتين: هل هو داخل الحدّ الأخضر أم خارجه؟', 'The card is white inside. And the gap between two cards: is it inside the green border or outside it?') }], (n, el) => {
          say(msg, L('الحشوة داخل الحدّ، والهامش خارجه. تذكّر الرف وصناديق الهدايا.', 'Padding is inside the border, margin is outside it. Remember the shelf and the gift boxes.'), 'gold');
          ctx.done(el);
        });
      } });
    root.append(ed.el, card, msg);
  } });

/* ===== 7 · the plan's star: point at a gap and say whether it is padding or margin ===== */
/* a rounded rectangle as an SVG path (r = 0 is a plain rectangle); two of them with fill-rule evenodd make a ring */
const l20RR = (x, y, w, hh, r) => 'M' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + w) + ' ' + (y + r) + 'V' + (y + hh - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + w - r) + ' ' + (y + hh)
  + 'H' + (x + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + x + ' ' + (y + hh - r) + 'V' + (y + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + y + 'Z';
/* the six gaps of the drawn page, in the order he gets them: [kind, path]. pad = inside a border (between it and the content), mar = between two borders */
const L20_GAPS = [
  ['pad', l20RR(21.5, 19.5, 277, 119, 3) + l20RR(40, 38, 240, 82, 0)],     /* inside the first card */
  ['mar', l20RR(20, 141.5, 280, 23, 0)],                                   /* between the two cards */
  ['mar', l20RR(153, 190, 14, 40, 0)],                                     /* between the two buttons */
  ['pad', l20RR(113, 77, 94, 36, 8) + l20RR(136, 86, 48, 21, 0)],         /* inside the Join button */
  ['mar', l20RR(20, 257.5, 280, 22.5, 0)],                                 /* between the second card and the footer */
  ['pad', l20RR(53, 191, 98, 38, 8) + l20RR(68, 204, 68, 19, 0)],         /* inside the Matches button */
];
function l20GapSvg() {
  const t = (x, y, s, size, fill, w) => '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '" font-weight="' + (w || 700) + '" text-anchor="middle">' + ckEsc(s) + '</text>';
  return '<svg viewBox="0 0 320 310" role="img" aria-label="' + ckEsc(L('صفحة نادٍ فيها بطاقتان وأزرار', 'A club page with two cards and buttons')) + '">'
    + '<defs><pattern id="l20-stripes" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3.5" height="7" fill="#ff2e88"/></pattern></defs>'
    + '<rect width="320" height="310" rx="14" fill="#eef1f6"/>'
    + '<rect x="20" y="18" width="280" height="122" rx="4" fill="#fffbe8" stroke="#0b6b3a" stroke-width="3"/>' + t(160, 60, '⚽ ' + l20Club(), 17, '#0b3d22')
    + '<rect x="112" y="76" width="96" height="38" rx="9" fill="#ffd54f" stroke="#8a5a00" stroke-width="2"/>' + t(160, 101, L('انضم', 'Join'), 15, '#3b2600')
    + '<rect x="20" y="166" width="280" height="90" rx="4" fill="#fffbe8" stroke="#0b6b3a" stroke-width="3"/>'
    + '<rect x="52" y="190" width="100" height="40" rx="9" fill="#d4e6ff" stroke="#2d5fa8" stroke-width="2"/>' + t(102, 215, L('المباريات', 'Matches'), 13.5, '#16325e')
    + '<rect x="168" y="190" width="100" height="40" rx="9" fill="#d4e6ff" stroke="#2d5fa8" stroke-width="2"/>' + t(218, 215, L('اللاعبون', 'Players'), 13.5, '#16325e')
    + '<rect x="20" y="280" width="280" height="24" rx="3" fill="#0b6b3a"/>' + t(160, 296, '© 2026 ' + l20Club(), 11, '#ffffff', 400)
    + L20_GAPS.map((g, i) => '<path class="l20-g" data-i="' + i + '" fill-rule="evenodd" d="' + g[1] + '"/>').join('') + '</svg>';
}
SCENES.push({ id: 'gaps', star: true, name: ['حشوة أم هامش؟', 'Padding or margin?'], mins: 6,
  notes: [
    ['هذه نجمة الدرس في الخطة: يشير إلى أيّ فراغ في الصفحة ويقول: حشوة أم هامش.', 'This is the lesson’s star in the plan: he points at any gap on a page and says whether it is padding or margin.'],
    ['السؤال الذي يحسم: أين خطّ الحدّ؟ الفراغ داخل الخط، بينه وبين الكلام، حشوة. والفراغ خارج الخطوط، بين صندوقين، هامش.', 'The question that decides it: where is the border line? A gap inside the line, between it and the words, is padding. A gap outside the lines, between two boxes, is margin.'],
    ['بعد كل جواب صحيح يتلوّن الفراغ بلون أدوات المطوّر: أخضر للحشوة، وبرتقالي للهامش.', 'After each right answer the gap takes its DevTools colour: green for padding, orange for margin.'],
    ['بعد المحطة: افتح معه أيّ موقع على جواله، وأشر إلى فراغ، واسأله: حشوة أم هامش؟', 'After the station: open any website on his phone with him, point at a gap and ask: padding or margin?'],
  ],
  render(root, ctx) {
    head(root, this, L('أشِر إلى الفراغ: حشوة أم هامش؟', 'Point at the gap: padding or margin?'), L('في الصفحة فراغ مخطّط بالوردي. هل هو داخل حدّ صندوق، أم خارج الحدود بين صندوقين؟', 'There is a pink striped gap on the page. Is it inside a box’s border, or outside the borders, between two boxes?'));
    let k = 0;
    const pic = h('div', { class: 'l20-gpage', html: l20GapSvg() }), count = h('div', { class: 'kicker l20-count' }), msg = h('p', { class: 'say' });
    const paths = [...pic.querySelectorAll('.l20-g')];
    const paint = () => {
      paths.forEach((p, i) => p.setAttribute('class', 'l20-g' + (i < k ? ' l20-g-' + L20_GAPS[i][0] : i === k ? ' l20-g-on' : '')));
      count.textContent = k < L20_GAPS.length ? L('الفراغ ', 'Gap ') + (k + 1) + ' / ' + L20_GAPS.length : L('✓ ستة من ستة', '✓ Six of six');
    };
    const pick = (kind, b) => {
      if (k >= L20_GAPS.length) return;
      const want = L20_GAPS[k][0];
      if (kind !== want) {
        replay(b, 'shake'); Snd.play('bad');
        say(msg, want === 'pad' ? L('انظر إلى خطّ الحدّ: الفراغ المخطّط داخله، بين الخطّ والكلام. داخل الحدّ = حشوة.', 'Look at the border line: the striped gap is inside it, between the line and the words. Inside the border = padding.')
          : L('الفراغ المخطّط خارج خطوط الحدود، بين صندوقين. خارج الحدّ = هامش.', 'The striped gap is outside the border lines, between two boxes. Outside the border = margin.'), 'no');
        return;
      }
      Snd.play('good'); FX.burst(...center(paths[k]), 14); k++; paint();
      if (k < L20_GAPS.length) { say(msg, want === 'pad' ? L('صحيح: حشوة، داخل الحدّ.', 'Correct: padding, inside the border.') : L('صحيح: هامش، بين صندوقين.', 'Correct: margin, between two boxes.'), 'ok'); return; }
      opts.hidden = true;
      say(msg, L('ستة من ستة! الأخضر حشوة داخل الحدود، والبرتقالي هامش بين الصناديق. الآن تقرأ أيّ صفحة كما تقرؤها أدوات المطوّر.', 'Six of six! Green is padding inside the borders, orange is margin between the boxes. Now you read any page the way DevTools does.'), 'gold');
      ctx.done(msg);
    };
    const opts = h('div', { class: 'l20-picks' },
      h('button', { class: 'opt l20-pick l20-pick-pad', type: 'button', onclick: e => pick('pad', e.currentTarget) }, h('b', {}, L('حشوة', 'Padding') + ' ', h('bdi', {}, L('(padding)', '(حشوة)'))), h('small', {}, L('داخل الحدّ', 'inside the border'))),
      h('button', { class: 'opt l20-pick l20-pick-mar', type: 'button', onclick: e => pick('mar', e.currentTarget) }, h('b', {}, L('هامش', 'Margin') + ' ', h('bdi', {}, L('(margin)', '(هامش)'))), h('small', {}, L('خارج الحدّ، بين صندوقين', 'outside the border, between boxes'))));
    paint();
    root.append(count, pic, opts, msg);
  } });

/* ===== 8 · practice 1: three boxes 200px wide, and their real width in DevTools ===== */
SCENES.push({ id: 'measure', star: true, name: ['قِس العرض الحقيقي', 'Measure the real width'], mins: 9,
  notes: [
    ['هذا أهم مشهد في الدرس. الخط الأخضر فوق الصناديق طوله 200 بكسل بالضبط، والصناديق تخرج عنه. دعه يلاحظ قبل أن يحسب.', 'The key moment of the lesson. The green line above the boxes is exactly 200 pixels long, and the boxes stick out past it. Let him notice before he calculates.'],
    ['على الكمبيوتر: زر الفأرة الأيمن ثم Inspect، ثم في تبويب Computed يظهر هذا الرسم نفسه. هنا هو مرسوم من الأرقام التي حسبها المتصفح لصفحته.', 'On a computer: right-click, then Inspect, and the Computed tab shows this same drawing. Here it is drawn from the numbers the browser computed for his page.'],
    ['القاعدة (مع `box-sizing` الأصلي `content-box`): العرض على الشاشة = `width` + الحشوة يميناً ويساراً + الحدّ يميناً ويساراً. الهامش خارج الصندوق ولا يدخل.', 'The rule (with the default `box-sizing: content-box`): the width on the screen = `width` + left and right padding + left and right border. The margin is outside and does not count.'],
    ['أدوات المطوّر تكتب الصفر شَرطة `–`.', 'DevTools writes a zero as a dash `–`.'],
    ['الحشوة والحدّ معاً يجب أن يبقيا أقلّ من 100 في كل جهة: المحطة التالية تضعهما داخل الـ 200.', 'The padding and border together must stay under 100 on each side: the next station fits them inside the 200.'],
  ],
  render(root, ctx) {
    head(root, this, L('200 بكسل… حقاً؟', '200 pixels… really?'),
      l20R(L('ثلاثة صناديق `.box`. أعطها `width: 200px`، وحشوة `padding`، وحدّاً `border`، ثم شغّل. الخط الأخضر فوقها طوله 200 بكسل بالضبط.', 'Three boxes `.box`. Give them `width: 200px`, `padding` and a `border`, then run. The green line above them is exactly 200 pixels long.')));
    const page = { base: l20Base + '\n.rlab { color: #0b6b3a; font-size: 13px; font-weight: bold; }\n.ruler { width: 200px; height: 6px; margin-bottom: 10px; background: #0b6b3a; }\n.box { margin-bottom: 8px; }',
      body: '<div class="rlab">200px</div>\n<div class="ruler"></div>\n<div class="box">⚽ ' + L('المباريات', 'Matches') + '</div>\n<div class="box">🏆 ' + L('الكؤوس', 'Cups') + '</div>\n<div class="box">👥 ' + L('اللاعبون', 'Players') + '</div>' };
    const card = h('div', { class: 'panel q-card l20-ask-card', hidden: true }), msg = h('p', { class: 'say' }), quiz = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center'; quiz.style.alignSelf = 'center';
    let answered = false;
    const all = m => m.all('.box');
    /* the next station squeezes padding and border into 200: on each side they must leave room (less than 100 together) */
    const side = e => { const b = l20Box(e); return Math.max(b.p[1] + b.b[1], b.p[3] + b.b[3]); };
    const lab = l20Lab(root, { page, start: '.box {\n  background: gold;\n  \n}', caret: '\n}', inspect: '.box', height: 300, dev: () => ({ tip: answered }),
      onRun: res => { if (res.ok) { S.box = res.code; save(); } },   /* every passing Run: the next station starts from his latest code */
      keys: ['width', 'padding', 'border', 'px', { label: 'solid', text: ' solid' }],
      goals: [
        { t: L('العرض: `width: 200px`', 'The width: `width: 200px`'), ok: m => all(m).every(e => getComputedStyle(e).boxSizing === 'content-box' && Math.abs(l20Px(e, 'width') - 200) < .01),
          hint: (m, c) => {
            const el = m.q('.box');
            if (getComputedStyle(el).boxSizing !== 'content-box') return L('اترك `box-sizing` للمحطة التالية: احذفه الآن، لترى المشكلة أولاً.', 'Keep `box-sizing` for the next station: delete it for now, so you see the problem first.');
            return l20On(c, el, 'width').length ? L('`width` الآن ' + l20F(l20Px(el, 'width')) + ' بكسل. اجعله `width: 200px;`', '`width` is ' + l20F(l20Px(el, 'width')) + ' pixels now. Make it `width: 200px;`') : l20Where(c, el, '.box', 'width', 'width: 200px;');
          } },
        { t: L('حشوة من الجهات الأربع', 'Padding on all four sides'), ok: m => all(m).every(e => l20Box(e).p.every(v => v > 0) && side(e) < 100),
          hint: (m, c) => {
            const el = m.q('.box');
            if (l20Box(el).p.every(v => v > 0) && side(el) >= 100) return L('الحشوة والحدّ معاً ' + l20F(side(el)) + ' بكسل في جهة واحدة: كبيران جداً على صندوق عرضه 200. صغّرهما، مثل `padding: 20px;`', 'The padding and the border together are ' + l20F(side(el)) + ' pixels on one side: far too big for a box 200 wide. Make them smaller, like `padding: 20px;`');
            return l20PadHint(m, c, '.box');
          } },
        { t: L('حدّ تراه من الجهات الأربع', 'A border you can see on all four sides'), ok: m => all(m).every(l20Bordered), hint: (m, c) => l20BorderHint(m, c, '.box') },
      ],
      pass: L('شغّال ✓ لكن انظر إلى الجوال: الصناديق أعرض من الخط الأخضر!', 'It works ✓ But look at the phone: the boxes are wider than the green line!'),
      onPass: () => { card.hidden = false; l20Later(ctx, () => l20Show(card), 500); } });
    const { ed, dev } = lab;
    const sum = b => '`' + [b.cw, b.p[1], b.p[3], b.b[1], b.b[3]].map(l20F).join(' + ') + ' = ' + l20F(b.w) + '`';
    card.append(h('p', { class: 'q-text' }, L('انظر إلى أدوات المطوّر تحت الجوال. كم عرض الصندوق الحقيقي على الشاشة، بالبكسل؟', 'Look at DevTools under the phone. How wide is the box really on the screen, in pixels?')),
      h('p', { class: 'hint' }, L('اجمع: المحتوى (الأزرق)، والحشوة يميناً ويساراً، والحدّ يميناً ويساراً.', 'Add up: the content (blue), the padding right and left, and the border right and left.')),
      l20NumRow((v, inp) => {
        const b = lab.box;
        if (answered) return;
        if (!b || !lab.ok) return l20NoBox(msg);
        const near = x => Math.abs(v - x) < .51;
        if (isNaN(v)) { Snd.play('bad'); say(msg, L('اكتب رقماً فقط.', 'Type a number only.'), 'no'); return; }
        if (!near(b.w)) {
          Snd.play('bad'); replay(inp, 'shake');
          ckSay(msg, near(b.cw) ? L('هذا عرض المحتوى فقط (الأزرق). والصندوق كله أعرض: انظر، إنه يخرج عن الخط الأخضر! أضف الحشوة والحدّ من الجهتين.', 'That is only the content’s width (blue). The whole box is wider: look, it sticks out past the green line! Add the padding and the border on both sides.')
            : near(b.cw + b.p[1] + b.b[1]) || near(b.cw + b.p[3] + b.b[3]) ? L('أضفت جهة واحدة. الحشوة والحدّ على اليمين وعلى اليسار معاً.', 'You added one side only. The padding and the border are on the right and on the left.')
              : b.m[1] + b.m[3] > 0 && near(b.w + b.m[1] + b.m[3]) ? L('الهامش (margin) خارج الصندوق: لا يدخل في عرضه.', 'The margin is outside the box: it is not part of its width.')
                : L('اجمع من الصفّ الأوسط في أدوات المطوّر: المحتوى `' + l20F(b.cw) + '`، والحشوة `' + l20F(b.p[3]) + '` و `' + l20F(b.p[1]) + '`، والحدّ `' + l20F(b.b[3]) + '` و `' + l20F(b.b[1]) + '`.', 'Add up the middle row of DevTools: the content `' + l20F(b.cw) + '`, the padding `' + l20F(b.p[3]) + '` and `' + l20F(b.p[1]) + '`, the border `' + l20F(b.b[3]) + '` and `' + l20F(b.b[1]) + '`.'), 'no');
          return;
        }
        answered = true; Snd.play('good'); dev.show(b, { tip: true });
        ckSay(msg, L('صحيح! ', 'Correct! ') + sum(b) + L('. أدوات المطوّر تكتبه فوق العنصر: انظر إلى السطر تحت الرسم.', '. DevTools writes it over the element: look at the line under the drawing.'), 'ok');
        quiz.hidden = false; l20Later(ctx, () => l20Show(quiz), 400);
        runQuiz(ctx, quiz, msg, [{
          q: L('كتبنا 200، فلماذا الصندوق أعرض من 200؟', 'We typed 200, so why is the box wider than 200?'),
          opts: [[l20R(L('لأن `width` عرض المحتوى فقط، والحشوة والحدّ يُضافان من الجهتين', 'Because `width` is only the content’s width, and the padding and border are added on both sides')), true], [L('لأن المتصفح أخطأ في الحساب', 'Because the browser got the maths wrong'), false], [l20R(L('لأن الهامش (margin) دخل في العرض', 'Because the margin went into the width')), false]],
          ok: L('صحيح. والهامش خارج الصندوق، فلا يدخل في عرضه أبداً.', 'Correct. And the margin is outside the box, so it is never part of its width.'),
          no: L('انظر إلى أدوات المطوّر: أين الرقم 200؟ في الأزرق وحده، أم في الصندوق كله؟', 'Look at DevTools: where is the 200? In the blue part alone, or in the whole box?') },
        /* the same sum from the code alone, with no DevTools (homework question 11 asks for this) */
        { q: h('span', {}, L('بلا أدوات المطوّر: كم عرض هذا الصندوق على الشاشة؟', 'With no DevTools: how wide is this box on the screen?'), ckCode('.box {\n  width: 150px;\n  padding: 10px;\n  border: 3px solid black;\n}')),
          opts: [[L('176 بكسل', '176 pixels'), true], [L('163 بكسل', '163 pixels'), false], [L('150 بكسل', '150 pixels'), false]],
          ok: l20I(L('صحيح: `150 + 10 + 10 + 3 + 3 = 176`', 'Correct: `150 + 10 + 10 + 3 + 3 = 176`')),
          no: L('اجمع المحتوى 150، ثم الحشوة من الجهتين، ثم الحدّ من الجهتين.', 'Add the content 150, then the padding on both sides, then the border on both sides.') }], (n, el) => {
          say(msg, L('المحطة التالية تبدأ من كودك هذا، وتجعل الصندوق 200 بالضبط.', 'The next station starts from this code of yours and makes the box exactly 200.'), 'gold');
          ctx.done(el);
        });
      }));
    root.append(ed.el, card, msg, quiz);
  } });

/* ===== 9 · box-sizing: border-box ===== */
SCENES.push({ id: 'sizing', star: true, name: ['200 بالضبط', 'Exactly 200'], mins: 7,
  notes: [
    ['`box-sizing` (طريقة حساب حجم الصندوق). الأصلي `content-box`: العرض للمحتوى وحده. ومع `border-box` يشمل العرض الحشوة والحدّ، فيصغر المحتوى.', '`box-sizing` is how the box’s size is counted. The default is `content-box`: the width is for the content alone. With `border-box` the width includes the padding and the border, so the content shrinks.'],
    ['الصندوق يبدأ بكوده من المحطة الماضية. إن جاء إلى هنا مباشرة، يبدأ بكود جاهز.', 'The box starts with his code from the last station. If he jumped here directly, it starts with ready code.'],
    ['عادة جيدة يستعملها كثير من المبرمجين: `* { box-sizing: border-box; }` في أول ملف CSS، فتُحسب كل الصناديق بهذه الطريقة.', 'A good habit many programmers use: `* { box-sizing: border-box; }` at the top of the CSS file, so every box is counted this way.'],
  ],
  render(root, ctx) {
    head(root, this, L('اجعله 200 بالضبط', 'Make it exactly 200'),
      [l20R(L('أضف `box-sizing: border-box;` ', 'Add `box-sizing: border-box;` ')), h('bdi', { class: 'l20-en' }, L('(طريقة حساب حجم الصندوق)', '(how the box’s size is counted)')), l20R(L(' إلى `.box`: يجعل `width` يشمل الحشوة والحدّ.', ' to `.box`: it makes `width` include the padding and the border.'))]);
    const page = { base: l20Base + '\n.rlab { color: #0b6b3a; font-size: 13px; font-weight: bold; }\n.ruler { width: 200px; height: 6px; margin-bottom: 10px; background: #0b6b3a; }\n.box { margin-bottom: 8px; }',
      body: '<div class="rlab">200px</div>\n<div class="ruler"></div>\n<div class="box">⚽ ' + L('المباريات', 'Matches') + '</div>\n<div class="box">🏆 ' + L('الكؤوس', 'Cups') + '</div>\n<div class="box">👥 ' + L('اللاعبون', 'Players') + '</div>' };
    /* his code from «Measure», with an empty line before the last } so the first key lands inside the rule */
    const base = S.box && S.box.includes('}') ? S.box : '.box {\n  background: gold;\n  width: 200px;\n  padding: 20px;\n  border: 5px solid green;\n}';
    const at = base.lastIndexOf('}'), start = base.slice(0, at).replace(/\s*$/, '') + '\n  \n' + base.slice(at);
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    let answered = false;
    const all = m => m.all('.box');
    const lab = l20Lab(root, { page, start, caret: start.lastIndexOf('\n}'), inspect: '.box', height: 300, dev: () => ({ tip: true, hideW: !answered, focus: answered ? 'content' : '' }),
      keys: ['box-sizing', { label: 'border-box', text: ' border-box' }],
      goals: [
        { t: '`box-sizing: border-box`', ok: m => all(m).every(e => getComputedStyle(e).boxSizing === 'border-box'),
          hint: (m, c) => { const el = m.q('.box'); return l20On(c, el, 'box-sizing').length ? L('`box-sizing` عندك `content-box`، وهو الأصلي. اكتب `border-box`.', 'Your `box-sizing` is `content-box`, the default. Type `border-box`.') : l20Where(c, el, '.box', 'box-sizing', 'box-sizing: border-box;'); } },
        { t: L('الحشوة والحدّ باقيان', 'The padding and the border stay'), ok: m => all(m).every(e => l20Box(e).p.every(v => v > 0) && l20Bordered(e)),
          hint: L('أبقِ الحشوة والحدّ في `.box`: الفكرة أن يبقيا، ويبقى الصندوق 200.', 'Keep the padding and the border in `.box`: the idea is that they stay and the box stays 200.') },
        { t: L('الصندوق على الشاشة 200 بالضبط', 'The box is exactly 200 on the screen'), ok: m => all(m).every(e => Math.abs(e.getBoundingClientRect().width - 200) < .01),
          hint: m => {
            const b = l20Box(m.q('.box')), pb = b.p[1] + b.p[3] + b.b[1] + b.b[3];
            if (pb >= 200) return L('الحشوة والحدّ معاً ' + l20F(pb) + ' بكسل، 200 أو أكثر، فلا يتّسع الصندوق لهما: صغّر الحشوة، مثل `padding: 20px;`', 'The padding and the border together are ' + l20F(pb) + ' pixels, 200 or more, so the box has no room for them: make the padding smaller, like `padding: 20px;`');
            return L('عرض الصندوق على الشاشة الآن ' + l20F(m.q('.box').getBoundingClientRect().width) + '. اجعل `width: 200px;`', 'The box is ' + l20F(m.q('.box').getBoundingClientRect().width) + ' wide on the screen now. Make it `width: 200px;`');
          } },
      ],
      pass: L('200 بالضبط ✓ الصناديق والخط الأخضر بالطول نفسه الآن.', 'Exactly 200 ✓ The boxes and the green line are the same length now.'),
      onPass: () => { card.hidden = false; l20Later(ctx, () => l20Show(card), 500); } });
    const { ed, dev } = lab;
    card.append(h('p', { class: 'q-text' }, L('الصندوق 200 الآن، والحشوة والحدّ ما زالا فيه. كم صار عرض المحتوى؟ (الرقم المكتوب مكانه ? في الأزرق)', 'The box is 200 now, and the padding and border are still there. How wide is the content now? (the number written as ? in the blue part)')),
      l20NumRow((v, inp) => {
        const b = lab.box;
        if (answered) return;
        if (!b || !lab.ok) return l20NoBox(msg);
        if (isNaN(v)) { Snd.play('bad'); say(msg, L('اكتب رقماً فقط.', 'Type a number only.'), 'no'); return; }
        if (Math.abs(v - b.cw) >= .51) {
          Snd.play('bad'); replay(inp, 'shake');
          ckSay(msg, Math.abs(v - b.w) < .51 ? L('200 هو الصندوق كله الآن. المحتوى داخله: اطرح منه الحشوة والحدّ من الجهتين.', '200 is the whole box now. The content is inside it: take away the padding and the border on both sides.')
            : L('اطرح من `' + l20F(b.w) + '`: الحشوة `' + l20F(b.p[3]) + '` و `' + l20F(b.p[1]) + '`، والحدّ `' + l20F(b.b[3]) + '` و `' + l20F(b.b[1]) + '`.', 'From `' + l20F(b.w) + '` take away: the padding `' + l20F(b.p[3]) + '` and `' + l20F(b.p[1]) + '`, the border `' + l20F(b.b[3]) + '` and `' + l20F(b.b[1]) + '`.'), 'no');
          return;
        }
        answered = true; Snd.play('good'); dev.show(b, { tip: true, focus: 'content' });
        ckSay(msg, L('صحيح: ', 'Correct: ') + '`' + [b.w, b.p[1], b.p[3], b.b[1], b.b[3]].map(l20F).join(' − ') + ' = ' + l20F(b.cw) + '`' + L('. الحشوة والحدّ صارا داخل الـ 200، فصغُر المحتوى. وكثير من المبرمجين يكتبون في أول ملف CSS: `* { box-sizing: border-box; }`', '. The padding and border moved inside the 200, so the content shrank. Many programmers write this at the top of their CSS file: `* { box-sizing: border-box; }`'), 'gold');
        ctx.done(card);
      }));
    root.append(ed.el, card, msg);
  } });
