/* ===== 6 · six headings and a paragraph ===== */
SCENES.push({ id: 'headings', star: true, name: ['العناوين والفقرة', 'Headings and a paragraph'], mins: 5,
  notes: [
    ['العنوان (heading) ستة أحجام: h1 الأكبر و h6 الأصغر. والفقرة (paragraph) p للنص العادي.', 'A heading comes in six sizes: h1 is the biggest and h6 the smallest. A paragraph, p, holds plain text.'],
    ['عادة جيدة: عنوان h1 واحد في الصفحة، وهو اسمها الكبير. الباقي عناوين أصغر تحته.', 'A good habit: one h1 per page, its big name. The rest are smaller headings under it.'],
    ['النص العربي في المعاينة يبدأ من اليسار. لا تشرح الآن: سيصلحه بنفسه في محطة «صفحة عربية».', 'The Arabic text in the preview starts from the left. Do not explain yet: he fixes it himself at the “An Arabic page” station.'],
  ],
  render(root, ctx) {
    head(root, this, L('ستة عناوين وفقرة', 'Six headings and a paragraph'),
      [L('العنوان ', 'A heading '), h('b', { class: 'ltr gold' }, L('heading', 'عنوان')), L(' له ستة أحجام: من h1 إلى h6. والفقرة ', ' has six sizes: from h1 to h6. A paragraph '), h('b', { class: 'ltr gold' }, L('paragraph', 'فقرة')), L(' للنص العادي. اضغط كل وسم لتراه في الصفحة.', ' holds plain text. Tap each tag to see it on the page.')]);
    const TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'], seen = new Set();
    const line = t => (t === 'p' ? '<p>' + L('فقرة: نص عادي بحجم عادي.', 'A paragraph: plain text at a normal size.') + '</p>' : '<' + t + '>' + L('عنوان ', 'Heading ') + t + '</' + t + '>');
    const code = h('div', { class: 'l14-codebox' }), phone = ckPhone({ url: 'index.html', source: false, height: 300 });
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const paint = () => { const src = TAGS.filter(t => seen.has(t)).map(line).join('\n'); code.replaceChildren(ckCode(src || ' ')); phone.show(src); };
    const QS = [
      { q: L('أيّ وسم يصنع أكبر عنوان؟', 'Which tag makes the biggest heading?'), opts: [[h('span', {}, rich('`<h1>`')), true], [h('span', {}, rich('`<h6>`')), false], [h('span', {}, rich('`<p>`')), false]],
        ok: l14I(L('صحيح: `<h1>` الأكبر و `<h6>` الأصغر. و `<h1>` هو الاسم الكبير للصفحة.', 'Correct: `<h1>` is the biggest and `<h6>` the smallest. `<h1>` is the page’s big name.')), no: L('انظر إلى الصفحة: أيّ سطر هو الأكبر؟', 'Look at the page: which line is the biggest?') },
      { q: L('جملة عادية عن موضوعك: في أيّ وسم نكتبها؟', 'A plain sentence about your topic: which tag do we write it in?'), opts: [[h('span', {}, rich(L('`<p>` الفقرة (paragraph)', '`<p>`, the paragraph'))), true], [h('span', {}, rich('`<h6>`')), false], [h('span', {}, rich('`<title>`')), false]],
        ok: l14I(L('نعم: `<p>` فقرة للنص العادي.', 'Yes: `<p>` is a paragraph for plain text.')), no: L('العناوين للعناوين فقط. والنص العادي له وسمه الخاص.', 'Headings are only for headings. Plain text has its own tag.') },
    ];
    const chips = h('div', { class: 'l14-chips' }, TAGS.map(t => h('button', { class: 'l14-chip', type: 'button', onclick: e => {
      if (seen.has(t)) return;
      seen.add(t); e.currentTarget.classList.add('l14-on'); Snd.play('pick'); paint();
      const left = TAGS.length - seen.size;
      if (left) { say(msg, L(`بقي ${left}.`, `${left} to go.`), 'ok'); return; }
      card.hidden = false;
      say(msg, L('سبعة عناصر على الصفحة. والآن سؤالان.', 'Seven elements on the page. Now two questions.'), 'gold');
      runQuiz(ctx, card, msg, QS, (n, el) => {
        say(msg, L('ستة أحجام للعناوين، وفقرة للكلام العادي. ستستعملها في كل صفحة تكتبها.', 'Six heading sizes and a paragraph for plain words. You will use them in every page you write.'), 'gold');
        ctx.done(el);
      });
      l14Show(card);
    } }, '<' + t + '>')));
    root.append(chips, msg, code, phone.el, card);
    paint();
  } });

/* ===== 7 · strong, em and br ===== */
SCENES.push({ id: 'format', star: true, name: ['عريض ومائل وسطر جديد', 'Bold, italic, new line'], mins: 8,
  notes: [
    ['دعه يضغط «شغّل» قبل أن يغيّر شيئاً: الأسطر الثلاثة تصير سطراً واحداً. المتصفح يعامل Enter في الكود كمسافة واحدة.', 'Let him press “Run” before changing anything: the three lines become one. The browser treats an Enter in the code as one space.'],
    ['`<strong>` يجعل الكلام عريضاً ومهماً، و `<em>` يميله للتأكيد، و `<br>` يبدأ سطراً جديداً ولا يُغلق.', '`<strong>` makes words bold and important, `<em>` slants them for emphasis, and `<br>` starts a new line and has no closing tag.'],
    ['في صندوق الكود يظهر العربي من اليمين داخل سطر يبدأ من اليسار، فلا تقل له «ضعه قبل كلمة كذا». يحدّد الكلمات (ضغطة مطوّلة ثم سحب) ثم يضغط المفتاح، فيلفّها الوسمان معاً.', 'In the code box Arabic runs right-to-left inside a left-to-right line, so never say “put it before word X”. He selects the words (long-press, then drag) and taps the key: the two tags wrap them together.'],
    ['`<br>`: يضغط في المساحة الفارغة على يمين السطر، ثم المفتاح. إن أخطأ فـ «↶ تراجع».', '`<br>`: he taps the empty space to the right of the line, then the key. A slip? “↶ Undo”.'],
  ],
  render(root, ctx) {
    head(root, this, L('عريض، ومائل، وسطر جديد', 'Bold, italic and a new line'),
      h('span', {}, rich(L('`<strong>` يجعل الكلام عريضاً ومهماً، و `<em>` يميله، و `<br>` يبدأ سطراً جديداً. اضغط «▶ شغّل» أولاً لترى المشكلة.', '`<strong>` makes words bold and important, `<em>` slants them, and `<br>` starts a new line. Press “▶ Run” first to see the problem.'))));
    /* the tags sit on their own lines, so each line of words is pure Arabic: its right end is its real end */
    const NAME = l14Club(), CITY = L('بريدة، القصيم', 'Buraydah, Qassim'), HOURS = L('كل يوم من 4 إلى 10 مساءً', 'Every day from 4 to 10 pm');
    const start = ['<p>', NAME, CITY, HOURS, '</p>'].join('\n');
    const flat = s => String(s || '').replace(/\s+/g, ' ').trim();
    /* the paragraph's lines as the browser draws them: its text cut at every <br> */
    const lines = d => { const p = d.querySelector('p'); return p ? p.innerHTML.split(/<br\s*\/?>/i).map(s => flat(s.replace(/<[^>]*>/g, ''))) : []; };
    const texts = (d, t) => [...d.querySelectorAll(t)].map(e => flat(e.textContent));
    const SEL = L(' (اضغط مطوّلاً على الكلمات ثم اسحب حتى تُحدَّد كلها)', ' (long-press the words, then drag until all of them are selected)');
    const ed = codeEditor({ start, file: 'index.html', keys: ['<br>', '<strong>|</strong>', '<em>|</em>'], caret: '\n' + CITY,
      goals: [
        { t: L('سطر جديد مرتين: `<br>`', 'A new line, twice: `<br>`'), ok: (d, c) => !/<\/br/i.test(c) && lines(d).length === 3 && lines(d).every(Boolean),
          hint: (d, c) => {
            const n = lines(d);
            if (/<\/br/i.test(c)) return L('`<br>` ليس له وسم إغلاق: اكتب `<br>` لا `</br>`.', '`<br>` has no closing tag: type `<br>`, not `</br>`.');
            if (n.some(x => !x) || n.length > 3) return L('أحد مفاتيح `<br>` في غير مكانه: صار عندك سطر فارغ. اضغط «↶ تراجع»، ثم اضغط في المساحة الفارغة على يمين السطر، ثم `<br>`.', 'One `<br>` is in the wrong place: you now have an empty line. Tap “↶ Undo”, then tap the empty space to the right of the line, then `<br>`.');
            if (n.length === 2) return L('بقي `<br>` واحد: اضغط في المساحة الفارغة على يمين سطر «' + (n[0] === flat(NAME) ? CITY : NAME) + '»، ثم مفتاح `<br>`.', 'One `<br>` to go: tap the empty space to the right of the line “' + (n[0] === flat(NAME) ? CITY : NAME) + '”, then the `<br>` key.');
            return L('انظر: الأسطر الثلاثة صارت سطراً واحداً! المتصفح يعامل Enter في الكود كمسافة واحدة. اضغط في المساحة الفارغة على يمين سطر «' + NAME + '»، ثم مفتاح `<br>`. ثم افعل مثله في سطر «' + CITY + '».', 'Look: the three lines became one! The browser treats an Enter in the code as one space. Tap the empty space to the right of the line “' + NAME + '”, then the `<br>` key. Then do the same on the line “' + CITY + '”.');
          } },
        { t: L('اسم النادي عريض: `<strong>`', 'The club’s name in bold: `<strong>`'), ok: d => texts(d, 'strong').join('|') === flat(NAME),
          hint: d => {
            const s = texts(d, 'strong');
            const odd = s.find(x => x !== flat(NAME));
            if (!s.length) return L('حدّد «' + NAME + '»' + SEL + '، ثم اضغط مفتاح `<strong></strong>`.', 'Select “' + NAME + '”' + SEL + ', then tap the `<strong></strong>` key.');
            if (odd == null) return L('`<strong>` موجود أكثر من مرة. اضغط «↶ تراجع» حتى يبقى واحد.', '`<strong>` is there more than once. Tap “↶ Undo” until only one is left.');
            return L('`<strong>` يلفّ «' + odd + '» لا «' + NAME + '» وحده. اضغط «↶ تراجع»، ثم حدّد الاسم كله واضغط المفتاح. (في صندوق الكود يظهر العربي من اليمين: أول الاسم على يمينه.)', '`<strong>` wraps “' + odd + '”, not just “' + NAME + '”. Tap “↶ Undo”, then select the whole name and tap the key.');
          } },
        { t: L('الأوقات مائلة: `<em>`', 'The opening hours in italics: `<em>`'), ok: d => texts(d, 'em').join('|') === flat(HOURS),
          hint: d => {
            const s = texts(d, 'em');
            const odd = s.find(x => x !== flat(HOURS));
            if (!s.length) return L('حدّد سطر الأوقات كله، من «كل» إلى «مساءً»' + SEL + '، ثم اضغط مفتاح `<em></em>`.', 'Select the whole hours line, from “Every” to “pm”' + SEL + ', then tap the `<em></em>` key.');
            if (odd == null) return L('`<em>` موجود أكثر من مرة. اضغط «↶ تراجع» حتى يبقى واحد.', '`<em>` is there more than once. Tap “↶ Undo” until only one is left.');
            return L('`<em>` يلفّ «' + odd + '» لا سطر الأوقات كله. اضغط «↶ تراجع»، ثم حدّد السطر كله واضغط المفتاح. (في صندوق الكود يظهر العربي من اليمين: «كل» على يمين السطر.)', '`<em>` wraps “' + odd + '”, not the whole hours line. Tap “↶ Undo”, then select the whole line and tap the key.');
          } },
        { t: L('كل وسم فُتح أُغلق، بالترتيب', 'Every tag that opens is closed, in order'), ok: (d, c) => !l14Closed(c), hint: (d, c) => l14Closed(c) },
      ],
      /* the words themselves must stay as they were (a key tapped with nothing selected adds empty tags, not words) */
      check: d => ({ ok: flat((d.querySelector('p') || {}).textContent) === flat([NAME, CITY, HOURS].join(' ')),
        hint: L('تغيّرت الكلمات نفسها. اضغط «↺ من البداية» وابدأ من جديد.', 'The words themselves changed. Press “↺ Start over” and begin again.') }),
      onPass: e => {
        ckSay(e.msg, L('الآن لكل سطر مكانه، والاسم عريض، والأوقات مائلة. و `<br>` وحده بلا إغلاق: لا شيء بداخله.', 'Now every line has its place, the name is bold and the hours are slanted. `<br>` stands alone with no closing tag: nothing goes inside it.'), 'gold');
        ctx.done(e.el);
      } });
    root.append(ed.el);
  } });

/* ===== 8 · the skeleton: put the ten lines in order ===== */
SCENES.push({ id: 'skeleton', star: true, name: ['هيكل كل صفحة', 'Every page’s skeleton'], mins: 8,
  notes: [
    ['كل صفحة يكتبها تبدأ بهذا الهيكل. اقرأ معه كل سطر بعد أن يرتّبها. `<!DOCTYPE html>` ليس وسماً: يخبر المتصفح أن الصفحة مكتوبة بـ HTML الحديثة (HTML5)، ولا يُغلق.', 'Every page he writes starts with this skeleton. Read each line with him once he has ordered them. `<!DOCTYPE html>` is not a tag: it tells the browser this is modern HTML (HTML5), and it has no closing tag.'],
    ['الفكرة الكبيرة: الأوسمة تتداخل مثل الأقواس `( [ ] )`. الذي فُتح آخراً يُغلق أولاً.', 'The big idea: tags nest like brackets `( [ ] )`. The last one opened is the first one closed.'],
    ['`<head>` معلومات عن الصفحة لا تظهر فيها: `<meta charset="utf-8">` لتظهر الحروف العربية صحيحة، و `<title>` اسم التبويب. و `<body>` كل ما يراه الزائر.', '`<head>` is information about the page that is not shown in it: `<meta charset="utf-8">` so Arabic letters display correctly, and `<title>`, the tab’s name. `<body>` is everything the visitor sees.'],
    ['ترتيب `<meta>` و `<title>` بينهما لا يهمّ. المهم أن يكونا داخل `<head>`.', 'The order of `<meta>` and `<title>` between themselves does not matter. What matters is that both are inside `<head>`.'],
  ],
  render(root, ctx) {
    head(root, this, L('هيكل كل صفحة', 'Every page’s skeleton'), L('كل صفحة تكتبها تبدأ بهذا الهيكل. اضغط الأسطر العشرة بالترتيب لتبنيه، ثم اضغط «تحقّق».', 'Every page you write starts with this skeleton. Tap the ten lines in order to build it, then press “Check”.'));
    const LINES = ['<!DOCTYPE html>', '<html>', '<head>', '<meta charset="utf-8">', '<title>' + l14Club() + '</title>', '</head>', '<body>', '<h1>' + l14Club() + '</h1>', '</body>', '</html>'];
    const ids = LINES.map((x, i) => i), seq = [];
    let order = shuffle(ids), locked = false;
    while (order.join() === ids.join()) order = shuffle(ids);
    const pool = h('div', { class: 'steps l14-pool' }), prog = h('div', { class: 'steps prog-list l14-prog' }), msg = h('p', { class: 'say' });
    const fin = h('div', { class: 'film-quiz', hidden: true }), card = h('div', { class: 'panel q-card' });
    const check = h('button', { class: 'btn', type: 'button', disabled: true, onclick: () => {
      const rows = [...prog.children];
      /* <meta> and <title> may swap places: both only have to sit inside <head> */
      const want = seq[3] === 4 ? [0, 1, 2, 4, 3, 5, 6, 7, 8, 9] : ids;
      let good = 0;
      rows.forEach((r, i) => { const ok = seq[i] === want[i]; good += ok; r.classList.remove('okd', 'bad'); r.classList.add(ok ? 'okd' : 'bad'); });
      if (good < LINES.length) { Snd.play('bad'); ckSay(msg, L(`${good} من 10 في مكانها (الخضراء). تذكّر: \`<head>\` يُفتح ويُغلق أولاً، ثم \`<body>\`، وكلاهما داخل \`<html>\`.`, `${good} of 10 are in place (the green ones). Remember: \`<head>\` opens and closes first, then \`<body>\`, and both sit inside \`<html>\`.`), 'no'); return; }
      locked = true; check.hidden = true; clear.hidden = true; draw(); Snd.play('win'); FX.burst(...center(prog), 30);
      ckSay(msg, L('الهيكل كامل! انظر كيف تتداخل الصناديق.', 'The skeleton is complete! Look how the boxes sit inside each other.'), 'ok');
      fin.hidden = false; l14Show(nest);
      runQuiz(ctx, card, msg, QS, (n, el) => {
        ckSay(msg, L('هذا الهيكل ستكتبه في كل صفحة من الآن. والآن تسابق الساعة به!', 'You will write this skeleton in every page from now on. Next: you race the clock with it!'), 'gold');
        ctx.done(el);
      });
    } }, L('تحقّق ✓', 'Check ✓'));
    const clear = h('button', { class: 'btn ghost', type: 'button', onclick: () => { if (locked) return; seq.length = 0; draw(); Snd.play('click'); msg.textContent = ''; } }, L('مسح', 'Clear'));
    const draw = () => {
      pool.replaceChildren(...order.filter(i => !seq.includes(i)).map(i => h('button', { class: 'step l14-line', type: 'button', onclick: () => {
        if (locked) return;
        seq.push(i); Snd.play('pick'); draw();
      } }, h('code', {}, LINES[i]))));
      prog.replaceChildren(...seq.map((i, k) => h('button', { class: 'step l14-line' + (locked ? ' okd' : ''), type: 'button', onclick: () => {
        if (locked) return;
        seq.splice(k, 1); Snd.play('click'); draw();
      } }, h('code', {}, LINES[i]))));
      if (!pool.children.length) pool.append(h('p', { class: 'hint' }, locked ? L('✓ كل الأسطر في مكانها.', '✓ Every line is in place.') : L('كل الأسطر في هيكلك. اضغط «تحقّق».', 'Every line is in your skeleton. Press “Check”.')));
      if (!seq.length) prog.append(h('p', { class: 'hint' }, L('هيكلك فارغ. اضغط سطراً لتضيفه.', 'Your skeleton is empty. Tap a line to add it.')));
      check.disabled = seq.length < LINES.length;
    };
    const tagbox = (cls, name, kids, note) => h('div', { class: 'l14-box ' + cls }, h('b', {}, name), kids, h('small', {}, note));
    const nest = tagbox('l14-bhtml', '<html>', [
      tagbox('l14-bhead', '<head>', [h('span', {}, '<meta charset="utf-8">'), h('span', {}, '<title>…</title>')], L('معلومات عن الصفحة: لا تظهر فيها', 'Information about the page: not shown in it')),
      tagbox('l14-bbody', '<body>', [h('span', {}, '<h1>…</h1>')], L('كل ما يراه الزائر', 'Everything the visitor sees'))], L('الصفحة كلها', 'The whole page'));
    const QS = [
      { q: L('أين نكتب كل ما يراه الزائر في الصفحة؟', 'Where do we write everything the visitor sees on the page?'),
        opts: [[h('span', {}, rich(L('داخل `<body>`', 'Inside `<body>`'))), true], [h('span', {}, rich(L('داخل `<head>`', 'Inside `<head>`'))), false], [h('span', {}, rich(L('داخل `<title>`', 'Inside `<title>`'))), false]],
        ok: l14I(L('نعم: `<body>` جسم الصفحة. و `<head>` معلومات عنها لا تظهر فيها.', 'Yes: `<body>` is the page’s body. `<head>` is information about it that is not shown.')),
        no: L('انظر إلى الصناديق: تحت أيّ صندوق كُتب «كل ما يراه الزائر»؟', 'Look at the boxes: under which one does it say “Everything the visitor sees”?') },
      { q: h('span', {}, L('ما الخطأ في هذا السطر؟', 'What is wrong with this line?'), ckCode('<p><strong>' + L('مرحباً', 'Hello') + '</p></strong>')),
        opts: [[L('أُغلق الوسمان بترتيب خاطئ: الذي فُتح آخراً يُغلق أولاً، مثل الأقواس', 'The two tags close in the wrong order: the last one opened closes first, like brackets'), true], [L('لا يجوز وضع وسم داخل وسم', 'A tag may not go inside another tag'), false], [L('لا خطأ فيه', 'Nothing is wrong with it'), false]],
        ok: l14I(L('صحيح. الصواب: `<p><strong>مرحباً</strong></p>`. الأوسمة تتداخل مثل الأقواس ( [ ] ).', 'Correct. The right way: `<p><strong>Hello</strong></p>`. Tags nest like brackets ( [ ] ).')),
        no: L('الأوسمة مثل الأقواس ( [ ] ): أيّ قوس يُغلق أولاً؟', 'Tags are like brackets ( [ ] ): which bracket closes first?') },
    ];
    card.style.alignSelf = 'center';
    fin.append(nest, card);
    root.append(h('div', { class: 'tea l14-build' },
      h('div', { class: 'panel' }, h('h3', { class: 'col-title' }, L('الأسطر: اضغط لتضيف', 'The lines: tap to add')), pool),
      h('div', { class: 'panel' }, h('h3', { class: 'col-title' }, L('هيكلك بالترتيب: اضغط لتزيل', 'Your skeleton, in order: tap to remove')), prog)),
    h('div', { class: 'row' }, check, clear), msg, fin);
    draw();
  } });

/* ===== 9 · the skeleton speed-run: three rounds against the clock ===== */
SCENES.push({ id: 'speed', star: true, name: ['⏱ سباق الهيكل', '⏱ The skeleton race'], mins: 12,
  notes: [
    ['ثلاث جولات من الذاكرة. لا تنظر إلى الهيكل ولا تلمّح. رقمه القياسي يُكتب في دفتره، وسيحاول كسره طوال المرحلة.', 'Three rounds from memory. No peeking and no hints. His record goes in his notebook, and he tries to beat it all phase.'],
    ['مفاتيح الكلمات (DOCTYPE و head و body…) تكتب الكلمة فقط. الأقواس والشرطة وعلامات التنصيص يكتبها هو.', 'The word keys (DOCTYPE, head, body…) type only the word. He types the brackets, the slash and the quote marks himself.'],
    ['نجمة المنصة لهذا الدرس: هيكل يعمل من الذاكرة في أقل من دقيقتين. على الجوال أبطأ من لوحة مفاتيح؛ احكم أنت.', 'The platform star for this lesson: a working skeleton from memory in under two minutes. A phone is slower than a keyboard; you judge.'],
    ['إن ظهر تلميح أحمر فالساعة لا تتوقف: يصلح ويضغط «شغّل» من جديد.', 'If a red hint shows, the clock keeps running: he fixes it and presses “Run” again.'],
  ],
  render(root, ctx) {
    head(root, this, L('سباق الهيكل: ثلاث جولات', 'The skeleton race: three rounds'),
      h('span', {}, rich(L('اكتب الهيكل كاملاً من الذاكرة، من `<!DOCTYPE html>` إلى `</html>`، ثم اضغط «▶ شغّل». تتوقف الساعة حين يصحّ الهيكل.', 'Type the whole skeleton from memory, from `<!DOCTYPE html>` to `</html>`, then press “▶ Run”. The clock stops when the skeleton is right.'))));
    const timer = ckTimer(ctx), round = h('span', { class: 'chip' }), best = h('span', { class: 'chip best' }), times = h('div', { class: 'row l14-times' }), msg = h('p', { class: 'say' });
    let live = false;
    const paint = () => {
      const n = S.speed.length;
      round.textContent = n < 3 ? L(`الجولة ${n + 1} من 3`, `Round ${n + 1} of 3`) : L('جولة إضافية', 'An extra round');
      best.replaceChildren('🏆 ', h('span', { class: 'ltr' }, n ? ckTime(Math.min(...S.speed)) : '–'));
      times.replaceChildren(...S.speed.map((t, i) => h('span', { class: 'chip' }, L('الجولة ', 'Round ') + (i + 1) + ': ', h('span', { class: 'ltr' }, ckTime(t)))));
      go1.textContent = n ? (n < 3 ? L(`ابدأ الجولة ${n + 1} ⏱`, `Start round ${n + 1} ⏱`) : L('جولة أخرى ⏱', 'Another round ⏱')) : L('ابدأ الجولة 1 ⏱', 'Start round 1 ⏱');
    };
    const ed = codeEditor({ start: '', file: 'index.html', keys: ['DOCTYPE', 'html', 'head', 'meta', 'charset', 'utf-8', 'title', 'body'],
      check: (d, c) => { const hint = l14Skel(c) || l14Tags(c); return { ok: !hint, hint }; },
      onRun: res => {
        if (!live || !res.ok) return;
        live = false;
        const t = timer.stop(), old = S.speed.length ? Math.min(...S.speed) : null;
        S.speed.push(t); save(); paint(); go1.hidden = false;
        const n = S.speed.length;
        if (old == null) ckSay(ed.msg, L(`هيكل صحيح في ${ckTime(t)}. هذا رقمك القياسي الأول!`, `A correct skeleton in ${ckTime(t)}. That is your first record!`), 'ok');
        else if (t < old) { ckSay(ed.msg, L(`رقم قياسي جديد: ${ckTime(t)}! 🏆`, `A new record: ${ckTime(t)}! 🏆`), 'ok'); Snd.play('win'); FX.confetti(70); }
        else ckSay(ed.msg, L(`هيكل صحيح في ${ckTime(t)}. رقمك القياسي ما زال ${ckTime(old)}.`, `A correct skeleton in ${ckTime(t)}. Your record is still ${ckTime(old)}.`), 'ok');
        if (n === 3) { say(msg, L('ثلاث جولات! اكتب رقمك القياسي في دفترك: ستحاول كسره في كل درس.', 'Three rounds! Write your record in your notebook: you will try to beat it every lesson.'), 'gold'); ctx.done(best); }
        else if (n < 3) say(msg, L(`بقيت ${3 - n === 1 ? 'جولة واحدة' : 'جولتان'}.`, `${3 - n} round${3 - n === 1 ? '' : 's'} to go.`), 'ok');
      } });
    const wrap = h('div', { class: 'l14-race', hidden: true }, ed.el);
    const go1 = h('button', { class: 'btn big', type: 'button', onclick: () => {
      ed.set('', { fresh: true }); ed.msg.textContent = ''; msg.textContent = ''; /* fresh: ↶ cannot bring back the last round */
      timer.reset(); timer.start(); live = true;
      wrap.hidden = false; go1.hidden = true; paint(); Snd.play('pick');
      ed.ta.focus();
    } });
    root.append(h('div', { class: 'row' }, round, timer.el, best), h('div', { class: 'row' }, go1), wrap, times, msg);
    paint();
    if (S.speed.length >= 3) { say(msg, L('أنهيت الجولات الثلاث. تستطيع أن تحاول كسر رقمك.', 'You finished the three rounds. You can try to beat your record.'), 'gold'); ctx.done(best); }
  } });

/* ===== 10 · his topic page: site/index.html ===== */
SCENES.push({ id: 'index', star: true, name: ['صفحة موضوعك', 'Your topic page'], mins: 10,
  notes: [
    ['`index.html` اسم الصفحة الرئيسية في أي موقع: أول صفحة تُفتح. وهو داخل مجلد اسمه `site`، فيه سيكبر موقعه كل مرحلة.', 'index.html is the name of a site’s home page: the first page that opens. It sits in a folder called site, where his site grows every phase.'],
    ['الهيكل جاهز هنا حتى يركّز على المحتوى. يكتب الكلام بنفسه: لماذا يحبّ موضوعه؟', 'The skeleton is ready here so he can focus on the content. He writes the words himself: why does he love his topic?'],
    ['مفتاحا `<h1></h1>` و `<p></p>` يضعان المؤشر بين الوسمين، فيكتب مباشرة. المؤشر ينتظر في السطر الفارغ داخل `<body>`.', 'The `<h1></h1>` and `<p></p>` keys put the cursor between the two tags, so he types straight away. The cursor waits on the empty line inside `<body>`.'],
    ['بعد أن يكتب العنوان، المؤشر ما زال داخله. ليبدأ الفقرة: يضغط في المساحة الفارغة على يمين سطر العنوان، ثم Enter، ثم `<p></p>`. وإلا صارت الفقرة داخل العنوان، والتلميح يقول له.', 'After he types the heading, the cursor is still inside it. To start the paragraph he taps the empty space to the right of the heading line, then Enter, then `<p></p>`. Otherwise the paragraph lands inside the heading, and the hint tells him.'],
  ],
  render(root, ctx) {
    head(root, this, L('صفحة موضوعك: index.html', 'Your topic page: index.html'),
      h('span', {}, rich(L('`index.html` اسم الصفحة الرئيسية في أي موقع: أول صفحة تُفتح. داخل `<body>` اكتب عنواناً `<h1>` باسم موضوعك، وفقرتين `<p>`: لماذا تحبه؟', '`index.html` is the name of a site’s home page: the first page that opens. Inside `<body>` write an `<h1>` heading with your topic’s name, and two `<p>` paragraphs: why do you love it?'))));
    const start = ['<!DOCTYPE html>', '<html>', '<head>', '<meta charset="utf-8">', '<title>' + L('صفحتي', 'My page') + '</title>', '</head>', '<body>', '', '</body>', '</html>'].join('\n');
    const txt = (d, sel) => [...d.querySelectorAll(sel)].filter(e => e.textContent.trim().length >= 3).length;
    const NEXT = L('اضغط في المساحة الفارغة على يمين السطر الأخير الذي كتبته، ثم Enter، ثم اضغط مفتاح `<p></p>`', 'tap the empty space to the right of the last line you wrote, then Enter, then tap the `<p></p>` key');
    /* the caret waits on the empty line inside <body>, so a key tapped first lands there */
    const ed = codeEditor({ start, file: 'site/index.html', keys: ['<h1>|</h1>', '<p>|</p>'], caret: '\n</body>',
      goals: [
        { t: L('عنوان `<h1>` باسم موضوعك', 'An `<h1>` heading with your topic’s name'), ok: d => l14Txt(d, 'body h1').length >= 2,
          hint: () => L('اضغط في السطر الفارغ بين `<body>` و `</body>`، ثم مفتاح `<h1></h1>`، واكتب اسم موضوعك، مثل: ', 'Tap the empty line between `<body>` and `</body>`, then the `<h1></h1>` key, and type your topic’s name, for example: ') + l14Ex() },
        /* before the paragraph count, so a paragraph typed inside the heading is named at once */
        { t: L('كل عنصر في مكانه داخل `<body>`', 'Every element in its place inside `<body>`'), ok: (d, c) => !l14Place(c, d), hint: (d, c) => l14Place(c, d) },
        { t: L('فقرتان `<p>`: لماذا تحبه؟', 'Two `<p>` paragraphs: why do you love it?'), ok: d => txt(d, 'body p') >= 2,
          hint: d => (txt(d, 'body p') ? L('فقرة واحدة جاهزة. للفقرة الثانية: ', 'One paragraph is ready. For the second one: ') + NEXT + L('.', '.')
            : L('تحت العنوان فقرتان: لماذا تحبّ موضوعك؟ ', 'Under the heading, two paragraphs: why do you love your topic? ') + NEXT + L('، واكتب جملة.', ', and type a sentence.')) },
        { t: L('اسم الصفحة في `<title>`', 'The page’s name in `<title>`'), ok: d => { const t = l14Txt(d, 'title'); return t.length >= 2 && t !== L('صفحتي', 'My page'); },
          hint: L('اضغط مطوّلاً على كلمة «صفحتي» لتحديدها، ثم اكتب اسم موضوعك مكانها: هذا اسم التبويب في المتصفح.', 'Select the words “My page” (long-press, then drag the handles), then type your topic’s name in their place: it is the name on the browser tab.') },
        { t: L('كل وسم فُتح أُغلق، بالترتيب', 'Every tag that opens is closed, in order'), ok: (d, c) => !l14Closed(c), hint: (d, c) => l14Closed(c) },
      ],
      onPass: e => {
        ckSay(e.msg, L('صفحتك الرئيسية اسمها `site/index.html` ومنها سيكبر موقعك كله، حتى يُنشَر على الإنترنت.', 'This is your home page, `site/index.html`. Your whole site grows from it, until it goes live on the internet.'), 'gold');
        ctx.done(e.el);
      } });
    root.append(l14Topics(), ed.el);
  } });
