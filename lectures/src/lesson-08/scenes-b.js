/* ===== 6 · rows, columns and the name of a cell ===== */
SCENES.push({ id: 'cells', star: true, name: ['اسم الخلية', 'Cell names'], mins: 6,
  notes: [
    ['الأعمدة (columns) لها حروف، والصفوف (rows) لها أرقام. حين يضغط خلية يضيء حرف عمودها ورقم صفها: دعه يلاحظ ذلك.', 'Columns have letters and rows have numbers. When he taps a cell, its column letter and row number light up: let him notice.'],
    ['الخطأ الشائع: يكتب 4C بدل C4. القاعدة: الحرف أولاً ثم الرقم.', 'The common slip: writing 4C instead of C4. The rule: the letter first, then the number.'],
    ['اسم الخلية بالإنجليزية cell reference: مرجع الخلية. دعه يقولها بصوت مسموع.', 'The name of a cell is its cell reference. Have him say it aloud.'],
    ['حروف الأعمدة وأسماء الخلايا تبقى بالإنجليزية في Excel حتى لو كانت واجهته بالعربية.', 'Column letters and cell names stay in English letters in Excel even when its interface is in Arabic.'],
  ],
  render(root, ctx) {
    head(root, this, L('لكل خلية اسم', 'Every cell has a name'),
      [L('الأعمدة ', 'Columns '), h('b', { class: 'ltr gold' }, L('Columns', 'الأعمدة')), L(' لها حروف: A و B و C. الصفوف ', ' have letters: A, B, C. Rows '), h('b', { class: 'ltr gold' }, L('Rows', 'الصفوف')), L(' لها أرقام: 1 و 2 و 3. اسم الخلية = حرف العمود ثم رقم الصف، مثل ', ' have numbers: 1, 2, 3. The name of a cell = the column letter, then the row number, like '), l8Code('B2'), '.']);
    const FIND = ['B2', 'C4', 'D6'], msg = h('p', { class: 'say' }), mission = h('p', { class: 'mission' }), after = h('div', { class: 'film-quiz', hidden: true });
    let k = 0;
    const ask = () => mission.replaceChildren(L(`${k + 1} من 3: اضغط الخلية `, `${k + 1} of 3: tap cell `), h('b', { class: 'ltr' }, FIND[k]));
    const last = () => l8Ask(after, msg, L('في Excel، ما الذي نسمّيه بالحروف A و B و C؟', 'In Excel, what do we name with the letters A, B and C?'), [
      [L('الأعمدة (columns)', 'The columns (الأعمدة)'), true], [L('الصفوف (rows)', 'The rows (الصفوف)'), false], [L('الشرائح (slides)', 'The slides (الشرائح)'), false],
    ], L('انظر أعلى الجدول: الحروف مكتوبة فوق ماذا؟', 'Look at the top of the sheet: what are the letters written above?'),
    L('نعم: الأعمدة (columns) بالحروف، والصفوف (rows) بالأرقام. واسم الخلية، مثل C4، هو مرجع الخلية (cell reference).', 'Yes: columns have letters, rows have numbers. And the name of a cell, like C4, is its cell reference (مرجع الخلية).'),
    el => ctx.done(el));
    const typed = () => {
      sheet.hot('D3'); sheet.select(null);
      mission.textContent = L('والآن بالعكس: ما اسم الخلية المضيئة؟ اكتبه: حرف ثم رقم.', 'Now the other way round: what is the name of the glowing cell? Type it: a letter, then a number.');
      const inp = h('input', { class: 'field l8-num', type: 'text', maxlength: 3, dir: 'ltr', autocomplete: 'off', autocapitalize: 'characters', autocorrect: 'off', placeholder: '?', 'aria-label': L('اسم الخلية', 'The cell name') });
      const fire = () => {
        const t = l8Digits(inp.value).replace(/\s+/g, '').toUpperCase();
        if (t === 'D3') {
          Snd.play('good'); sheet.select('D3'); after.replaceChildren();
          say(msg, L('صحيح: العمود D والصف 3، فالاسم D3.', 'Correct: column D and row 3, so the name is D3.'), 'ok');
          l8Later(ctx, last, 1200); return;
        }
        Snd.play('bad'); replay(inp, 'shake');
        say(msg, t === '3D' ? L('قريب! الحرف أولاً ثم الرقم.', 'Close! The letter first, then the number.') : L('انظر فوق الخلية لتجد حرف العمود، وإلى يسارها لتجد رقم الصف.', 'Look above the cell for the column letter, and to its left for the row number.'), 'no');
      };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') fire(); });
      after.hidden = false;
      after.replaceChildren(h('div', { class: 'row' }, inp, h('button', { class: 'btn', type: 'button', onclick: fire }, L('تحقّق ✓', 'Check ✓'))));
      l8Show(after);
    };
    const sheet = l8Sheet({ cells: l8Data(), cols: 'ABCDE', msg, idle: ['انظر: أضاء حرف العمود ورقم الصف.', 'Look: the column letter and the row number lit up.'],
      pick: ref => {
        if (k >= FIND.length) return;
        if (ref !== FIND[k]) { Snd.play('bad'); say(msg, L(`هذه الخلية ⁦${ref}⁩. ابحث عن العمود ⁦${FIND[k][0]}⁩ في الأعلى، ثم انزل إلى الصف ⁦${FIND[k][1]}⁩.`, `That is cell ${ref}. Find column ${FIND[k][0]} at the top, then go down to row ${FIND[k][1]}.`), 'no'); return; }
        Snd.play('good'); FX.burst(...center(sheet.btn[ref]), 10);
        say(msg, L(`نعم، هذه ⁦${ref}⁩: العمود ⁦${ref[0]}⁩ والصف ⁦${ref[1]}⁩.`, `Yes, that is ${ref}: column ${ref[0]} and row ${ref[1]}.`), 'ok');
        k++;
        if (k < FIND.length) ask(); else typed();
      } });
    ask();
    root.append(mission, sheet.el, after, msg);
  } });

/* ===== 7 · the first formula ===== */
SCENES.push({ id: 'formula', star: true, name: ['أول معادلة', 'First formula'], mins: 7,
  notes: [
    ['المعادلة (formula) تُبنى بالضغط: يضغط = ثم يضغط الخلايا نفسها في الجدول، وبينها زر +.', 'The formula is built by tapping: he taps =, then taps the cells themselves in the sheet, with the + key between them.'],
    ['إن أخطأ يمسح بالزر ⌫ خطوة خطوة. لا تبنِها له.', 'If he slips, he erases with ⌫ one step at a time. Do not build it for him.'],
    ['اسأله بعد النتيجة: لماذا كتبنا B2 ولم نكتب 80؟ لأن الدرجة قد تتغيّر، والمعادلة تقرأ ما في الخلية الآن.', 'After the result, ask: why did we write B2 and not 80? Because the mark may change, and the formula reads whatever is in the cell now.'],
    ['الجملة التي تبقى: كل معادلة تبدأ بعلامة =.', 'The sentence that must stay: every formula starts with the = sign.'],
  ],
  render(root, ctx) {
    head(root, this, L('اكتب أول معادلة', 'Write your first formula'),
      [L('المعادلة ', 'A formula '), h('b', { class: 'ltr gold' }, L('Formula', 'المعادلة')), L(' تقول للجدول: احسب. نريد مجموع درجات فهد في الخلية ', ' tells the sheet: calculate. We want Fahad’s total in cell '), l8Code('E2'), '.']);
    l8Build({ root, ctx, cells: l8Data(), cols: 'ABCDE', keys: ['=', '+'], cell: 'E2', show: '=B2+C2+D2', want: l8Plus,
      how: ['اضغط الخلية `B2` ثم `+` ثم `C2` ثم `+` ثم `D2`', 'Tap cell `B2`, then `+`, then `C2`, then `+`, then `D2`'],
      near: ['المعادلة تعمل، لكنها لا تجمع المواد الثلاث. اضغط E2 وابنِها من جديد: B2 و C2 و D2.', 'The formula works, but it does not add the three subjects. Tap E2 and build it again: B2, C2 and D2.'],
      ok: ['240! الجدول قرأ 80 و 70 و 90 من الخلايا وجمعها.', '240! The sheet read 80, 70 and 90 from the cells and added them.'],
      then: (sheet, msg, after) => l8Later(ctx, () => l8Ask(after, msg, L('كل معادلة (formula) في Excel تبدأ بعلامة:', 'Every formula (معادلة) in Excel starts with the sign:'), [['=', true], [':', false], ['#', false], ['$', false]],
        L('انظر إلى أول رمز ضغطته حين بنيت المعادلة.', 'Look at the first symbol you tapped when you built the formula.'),
        L('نعم، علامة = . بدونها يظن الجدول أنك تكتب كلاماً عادياً.', 'Yes, the = sign. Without it the sheet thinks you are writing plain text.'),
        el => ctx.done(el)), 1300) });
  } });

/* ===== 8 · SUM, a range, and copying down ===== */
SCENES.push({ id: 'sum', star: true, name: ['الدالة SUM', 'SUM'], mins: 7,
  notes: [
    ['اسأله أولاً: لو كانت المواد ثلاثين، هل تضغط + ثلاثين مرة؟ لهذا وُجدت الدالة SUM.', 'Ask first: with thirty subjects, would you tap + thirty times? That is why the SUM function exists.'],
    ['النقطتان : تُقرآن «إلى». B2:D2 معناها: من B2 إلى D2.', 'The colon : is read “to”. B2:D2 means: from B2 to D2.'],
    ['بعد النسخ إلى الأسفل دعه يضغط E3 و E4 ويقرأ شريط المعادلة: رقم الصف تغيّر وحده.', 'After copying down, have him tap E3 and E4 and read the formula bar: the row number changed by itself.'],
  ],
  render(root, ctx) {
    head(root, this, L('طريقة أقصر: SUM', 'A shorter way: SUM'),
      [h('b', { class: 'ltr gold' }, 'SUM'), L(' دالة المجموع: تجمع كل الخلايا من أول خلية إلى آخر خلية. ', ' is the sum function: it adds every cell from the first cell to the last. '), l8Code('B2:D2'), L(' معناها: من B2 إلى D2.', ' means: from B2 to D2.')]);
    l8Build({ root, ctx, cells: l8Data(), cols: 'ABCDE', keys: ['=', 'SUM(', ':', ')', '+'], cell: 'E2', show: '=SUM(B2:D2)', want: l8Fn('SUM', 'B2', 'D2'),
      how: ['اضغط `SUM(` ثم الخلية `B2` ثم `:` ثم الخلية `D2` ثم `)`', 'Tap `SUM(` then cell `B2`, then `:` then cell `D2`, then `)`'],
      near: ['المعادلة تعمل، لكن المطلوب الدالة SUM من B2 إلى D2. اضغط E2 وابنِها من جديد.', 'The formula works, but we want the SUM function from B2 to D2. Tap E2 and build it again.'],
      ok: ['240، النتيجة نفسها بمعادلة أقصر.', '240, the same result with a shorter formula.'],
      then: (sheet, msg, after) => {
        after.hidden = false;
        after.replaceChildren(h('p', { class: 'q-text' }, L('بقي أربعة طلاب. هل تكتب المعادلة أربع مرات؟ لا: انسخها.', 'Four students left. Write the formula four more times? No: copy it.')),
          h('button', { class: 'btn', type: 'button', onclick: () => {
            sheet.fill('E2', 6); sheet.select('E3'); Snd.play('good');
            l8Ask(after, msg, [L('نُسخت المعادلة، وكل طالب صار له مجموع. انظر شريط المعادلة في الأعلى: ماذا صار في الخلية ', 'The formula was copied, and every student has a total. Look at the formula bar at the top: what is in cell '), l8Code('E3'), L('؟', '?')], [
              [h('span', { class: 'ltr' }, '=SUM(B3:D3)'), true], [h('span', { class: 'ltr' }, '=SUM(B2:D2)'), false], [h('span', { class: 'ltr' }, '=SUM(B3:D6)'), false],
            ], L('اقرأ الشريط الذي فوق الجدول، بجانب fx.', 'Read the bar above the sheet, next to fx.'),
            L('النسخ ذكي: غيّر رقم الصف وحده، فصارت سارة تُجمع من صفّها 3.', 'Copying is smart: it changed the row number by itself, so Sara is added from her own row 3.'),
            el => ctx.done(el));
          } }, L('⬇ انسخ المعادلة إلى الأسفل', '⬇ Copy the formula down')));
        l8Show(after);
      } });
  } });

/* ===== 9 · AVERAGE ===== */
SCENES.push({ id: 'avg', star: true, name: ['الدالة AVERAGE', 'AVERAGE'], mins: 6,
  notes: [
    ['قاعدة البيت من الدرس الخامس: توقّع أولاً ثم شغّل. يحسب المتوسط في رأسه قبل أن يكتب المعادلة.', 'The house rule from lesson 5: predict first, then run. He works the average out in his head before writing the formula.'],
    ['المتوسط = المجموع ÷ العدد. 240 ÷ 3 = 80. إن احتاج فليحسبها على ورقة.', 'Average = total ÷ count. 240 ÷ 3 = 80. If he needs to, he works it out on paper.'],
    ['دعه يقرأ AVERAGE بصوت مسموع. الكلمة طويلة لكنه يضغطها ولا يكتبها.', 'Have him read AVERAGE aloud. The word is long, but he taps it rather than types it.'],
  ],
  render(root, ctx) {
    head(root, this, L('المتوسط: AVERAGE', 'The average: AVERAGE'),
      [h('b', { class: 'ltr gold' }, 'AVERAGE'), L(' دالة المتوسط. المتوسط = المجموع ÷ عدد المواد.', ' is the average function. Average = total ÷ number of subjects.')]);
    const first = h('div', { class: 'film-quiz' }), body = h('div', { class: 'l8-body', hidden: true }), msg0 = h('p', { class: 'say' });
    const inp = h('input', { class: 'field l8-num', type: 'text', inputmode: 'numeric', maxlength: 3, dir: 'ltr', autocomplete: 'off', placeholder: '?', 'aria-label': L('اكتب الرقم', 'Type the number') });
    const fire = () => {
      const t = l8Digits(inp.value);
      if (t !== '80') { Snd.play('bad'); replay(inp, 'shake'); say(msg0, /^\d+$/.test(t) ? L('ليس تماماً. اقسم 240 على 3.', 'Not quite. Divide 240 by 3.') : L('اكتب رقماً في الخانة.', 'Type a number in the box.'), 'no'); return; }
      Snd.play('good'); first.hidden = true; body.hidden = false;
      say(msg0, L('توقّعك 80. الآن دع الجدول يحسبها في الخلية F2.', 'Your prediction is 80. Now let the sheet work it out in cell F2.'), 'ok');
      sheet.end();
    };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') fire(); });
    first.append(h('p', { class: 'q-text' }, L('توقّع أولاً: مجموع فهد 240، وعدد المواد 3. كم المتوسط؟', 'Predict first: Fahad’s total is 240, and there are 3 subjects. What is the average?')),
      h('div', { class: 'row' }, inp, h('button', { class: 'btn', type: 'button', onclick: fire }, L('تحقّق ✓', 'Check ✓'))));
    root.append(first, msg0, body);
    const sheet = l8Build({ root: body, ctx, cells: l8Data({ E: '=SUM(B2:D2)' }), cols: 'ABCDEF', keys: ['=', 'AVERAGE(', ':', ')'], cell: 'F2', show: '=AVERAGE(B2:D2)', want: l8Fn('AVERAGE', 'B2', 'D2'),
      how: ['اضغط `AVERAGE(` ثم الخلية `B2` ثم `:` ثم الخلية `D2` ثم `)`', 'Tap `AVERAGE(` then cell `B2`, then `:` then cell `D2`, then `)`'],
      near: ['المعادلة تعمل، لكن المطلوب متوسط الدرجات الثلاث: من B2 إلى D2. اضغط F2 وابنِها من جديد.', 'The formula works, but we want the average of the three marks: from B2 to D2. Tap F2 and build it again.'],
      ok: ['80، كما توقّعت تماماً!', '80, exactly as you predicted!'],
      then: (sh, msg, after) => {
        after.hidden = false;
        after.replaceChildren(h('button', { class: 'btn', type: 'button', onclick: () => {
          sh.fill('F2', 6); sh.select('F3'); Snd.play('good');
          l8Ask(after, msg, L('صار لكل طالب متوسط. من صاحب أعلى متوسط؟', 'Every student has an average now. Who has the highest average?'), [
            [L('سارة', 'Sara'), true], [L('فهد', 'Fahad'), false], [L('نورة', 'Noura'), false],
          ], L('اقرأ عمود المتوسط F من فوق إلى تحت وابحث عن أكبر رقم.', 'Read the Average column F from top to bottom and look for the biggest number.'),
          L('سارة، بمتوسط 90. وجدتها بعينك لأن الطلاب خمسة. ماذا لو كانوا خمسمئة؟ المحطة القادمة تجيب.', 'Sara, with an average of 90. You found her by eye because there are five students. What if there were five hundred? The next station answers.'),
          el => ctx.done(el));
        } }, L('⬇ انسخ المعادلة إلى الأسفل', '⬇ Copy the formula down')));
        l8Show(after);
      } });
  } });

/* ===== 10 · MAX and MIN ===== */
SCENES.push({ id: 'max', star: true, name: ['الأعلى والأدنى', 'MAX and MIN'], mins: 6,
  notes: [
    ['هنا النطاق عمودي لأول مرة: E2:E6 من فوق إلى تحت. دعه يلاحظ الفرق عن B2:D2 الأفقي.', 'Here the range runs down for the first time: E2:E6, top to bottom. Let him notice how it differs from B2:D2, which runs across.'],
    ['إن ضغط MIN بدل MAX فسيرى 54. اسأله: مجموع من هذا؟ ثم دعه يصحّح وحده.', 'If he taps MIN instead of MAX he will see 54. Ask: whose total is that? Then let him fix it alone.'],
    ['السؤالان الأخيران من النوع الذي في واجب المنصة: يقرأ المعادلة ويتوقّع الناتج.', 'The last two questions are the kind the platform homework asks: read the formula and predict the result.'],
  ],
  render(root, ctx) {
    head(root, this, L('من الأعلى؟ MAX', 'Who is highest? MAX'),
      [h('b', { class: 'ltr gold' }, 'MAX'), L(' تعطيك أكبر رقم في الخلايا، و ', ' gives you the largest number in the cells, and '), h('b', { class: 'ltr gold' }, 'MIN'), L(' تعطيك أصغر رقم. نريد أعلى مجموع في الخلية ', ' gives you the smallest. We want the highest total in cell '), l8Code('E7'), '.']);
    const cells = l8Data({ E: '=SUM(B2:D2)' });
    cells.A7 = L('الأعلى', 'Highest');
    const code = t => h('code', { class: 'kb l8-qcode' }, t);
    l8Build({ root, ctx, cells, cols: 'ABCDE', rows: 7, keys: ['=', 'MAX(', 'MIN(', ':', ')'], cell: 'E7', show: '=MAX(E2:E6)', want: l8Fn('MAX', 'E2', 'E6'),
      how: ['اضغط `MAX(` ثم الخلية `E2` ثم `:` ثم الخلية `E6` ثم `)`', 'Tap `MAX(` then cell `E2`, then `:` then cell `E6`, then `)`'],
      near: ['المعادلة تعمل، لكن المطلوب أعلى مجموع: الدالة MAX من E2 إلى E6. اضغط E7 وابنِها من جديد.', 'The formula works, but we want the highest total: the MAX function from E2 to E6. Tap E7 and build it again.'],
      ok: ['270: أعلى مجموع، وهو مجموع سارة.', '270: the highest total, and it is Sara’s.'],
      then: (sheet, msg, after) => l8Later(ctx, () => {
        after.hidden = false; after.className = 'panel q-card'; after.style.alignSelf = 'center';
        const given = L('في الخلية B2 الرقم 80، وفي C2 الرقم 70، وفي D2 الرقم 90. ما ناتج هذه المعادلة؟', 'Cell B2 holds 80, C2 holds 70, and D2 holds 90. What is the result of this formula?');
        runQuiz(ctx, after, msg, [
          { q: h('span', {}, given, code('=MAX(B2:D2)')), opts: [['240', false], ['90', true], ['70', false], ['80', false]],
            ok: L('90: MAX تختار أكبر رقم.', '90: MAX picks the largest number.'), no: L('MAX لا تجمع. هي تختار رقماً واحداً: الأكبر.', 'MAX does not add. It picks one number: the largest.') },
          { q: h('span', {}, given, code('=MIN(B2:D2)')), opts: [['240', false], ['90', false], ['70', true], ['80', false]],
            ok: L('70: MIN تختار أصغر رقم.', '70: MIN picks the smallest number.'), no: L('MIN تختار رقماً واحداً: الأصغر.', 'MIN picks one number: the smallest.') },
        ], (n, el) => {
          say(msg, L('أربع دوال صارت معك: SUM و AVERAGE و MAX و MIN.', 'Four functions are yours now: SUM, AVERAGE, MAX and MIN.'), 'gold');
          ctx.done(el);
        });
        l8Show(after);
      }, 1300) });
  } });

/* ===== 11 · sorting and a bar chart ===== */
SCENES.push({ id: 'chart', star: true, name: ['الترتيب والمخطط', 'Sort and chart'], mins: 6,
  notes: [
    ['قبل الترتيب اسأله: من الأول؟ يحتاج أن يقرأ خمسة أرقام. بعد الترتيب: الجواب في الصف 2، تحت العناوين مباشرة.', 'Before sorting, ask: who is first? He has to read five numbers. After sorting: the answer is in the first row.'],
    ['المخطط (chart) يقول بالعين ما تقوله الأرقام: عمود الرسم الأطول هو المجموع الأكبر.', 'The chart says to the eye what the numbers say: the tallest bar is the largest total.'],
    ['بعد النجمة دعه يغيّر درجة لماجد ويراقب عمود الرسم يكبر: المخطط مرسوم من الخلايا، فيتغيّر معها.', 'After the star, let him change one of Majed’s marks and watch his bar grow: the chart is drawn from the cells, so it changes with them.'],
  ],
  render(root, ctx) {
    head(root, this, L('رتّب، ثم ارسم', 'Sort, then draw'), L('خمسة أرقام تُقرأ بسهولة. لكن العين تفهم الرسم أسرع من الأرقام.', 'Five numbers are easy to read. But the eye understands a picture faster than numbers.'));
    const msg = h('p', { class: 'say' }), after = h('div', { class: 'film-quiz', hidden: true }), chart = h('div', { class: 'l8-chart', hidden: true });
    let sorted = false, drawn = false;
    const cells = l8Data({ E: '=SUM(B2:D2)' });
    const bars = () => {
      if (!drawn) return;
      chart.replaceChildren(...[2, 3, 4, 5, 6].map(r => { const v = l8Val(cells, 'E' + r); return h('div', { class: 'l8-bar' }, h('b', {}, v), h('i', { style: `height:${Math.max(4, Math.round(v / 300 * 120))}px` }), h('small', {}, cells['A' + r])); }));
    };
    const sheet = l8Sheet({ cells, cols: 'ABCDE', msg, marks: ref => /^[BCD][2-6]$/.test(ref), idle: ['اضغط درجة لتغيّرها، وراقب المخطط.', 'Tap a mark to change it, and watch the chart.'], commit: bars });
    const bSort = h('button', { class: 'btn', type: 'button', onclick: () => {
      if (sorted) return;
      const rows = [2, 3, 4, 5, 6].map(r => ['A', 'B', 'C', 'D'].map(c => cells[c + r]).concat(l8Val(cells, 'E' + r))).sort((a, b) => b[4] - a[4]);
      rows.forEach((row, i) => ['A', 'B', 'C', 'D'].forEach((c, j) => { cells[c + (i + 2)] = row[j]; }));
      sorted = true; bSort.disabled = true; bChart.disabled = false; sheet.select(null); Snd.play('good');
      say(msg, L('رُتّب الجدول حسب المجموع من الأعلى إلى الأدنى. الأول الآن في الصف 2. الآن ارسم المخطط.', 'The sheet is sorted by total, highest first. The top student is in row 2 now. Now draw the chart.'), 'ok');
    } }, L('⬇ رتّب حسب المجموع', '⬇ Sort by total'));
    const bChart = h('button', { class: 'btn', type: 'button', disabled: true, onclick: () => {
      if (drawn) return;
      drawn = true; bChart.disabled = true; chart.hidden = false; bars(); Snd.play('good'); l8Show(chart);
      l8Ask(after, msg, L('كل عمود مرسوم من مجموع طالب. ما اسم هذا الرسم؟', 'Each bar is drawn from one student’s total. What is this picture called?'), [
        [L('مخطط بياني (chart)', 'A chart (مخطط بياني)'), true], [L('معادلة (formula)', 'A formula (معادلة)'), false], [L('مرجع الخلية (cell reference)', 'A cell reference (مرجع الخلية)'), false],
      ], L('المعادلة تحسب، ومرجع الخلية اسم مثل B2. هذا رسم من الأرقام.', 'A formula calculates, and a cell reference is a name like B2. This is a picture made from numbers.'),
      L('مخطط بياني (chart). وهذا النوع اسمه مخطط الأعمدة: عمود الرسم الأطول هو المجموع الأكبر. نظرة واحدة تكفي.', 'A chart (مخطط بياني). This kind uses bars: the tallest bar is the largest total. One look is enough.'),
      el => ctx.done(el));
    } }, L('📊 ارسم مخططاً من المجموع', '📊 Draw a chart from the totals'));
    root.append(sheet.el, h('div', { class: 'row' }, bSort, bChart), chart, after, msg);
  } });

/* ===== 12 · the star formula: IF ===== */
SCENES.push({ id: 'if', star: true, name: ['⭐ القرار IF', '⭐ IF'], mins: 8,
  notes: [
    ['هذه محطة النجمة ⭐ في الخطة. IF هي المعيّن الذي رسمه في الدرس الخامس: سؤال يخرج منه طريقان.', 'This is the plan’s ⭐ station. IF is the diamond he drew in lesson 5: a question with two paths leaving it.'],
    ['اقرأ معه المعادلة جزءاً جزءاً: السؤال، ثم ما يُكتب إذا كان الجواب نعم، ثم ما يُكتب إذا كان لا. والفاصلة تفصل بين الأجزاء.', 'Read the formula with him part by part: the question, then what is written for yes, then what is written for no. The comma separates the parts.'],
    ['Pass و Fail كلام وليس رقماً، ولذلك يوضع بين علامتي تنصيص. وفي Excel الحقيقي على جهاز بإعدادات عربية قد يكون الفاصل ; بدل , .', 'Pass and Fail are text, not numbers, which is why they sit inside quotation marks. In real Excel on a device with Arabic region settings the separator may be ; instead of , .'],
    ['المعادلة مأخوذة من الخطة كما هي: الشرط على المجموع E2. في المدارس يكون الشرط عادة على المتوسط: المعادلة نفسها مع F2 بدل E2.', 'The formula is taken from the plan as it is: the test is on the total, E2. Schools usually test the average: the same formula with F2 instead of E2.'],
  ],
  render(root, ctx) {
    head(root, this, L('الجدول يقرّر: IF', 'The sheet decides: IF'),
      [h('b', { class: 'ltr gold' }, 'IF'), L(' معناها «إذا». هي المعيّن الذي رسمته في درس الروبوت: سؤال، وطريقان.', ' is the diamond you drew in the robot lesson: a question, and two paths.')]);
    root.append(h('div', { class: 'l8-if' },
      h('span', { class: 'l8-yes' }, h('small', {}, L('نعم ←', '← yes')), h('b', { class: 'ltr' }, 'Pass'), h('em', {}, L('ناجح', 'ناجح'))),
      h('span', { class: 'l8-dia' }, h('b', { class: 'ltr' }, 'E2 >= 60'), h('em', {}, L('المجموع 60 أو أكثر؟', 'Total 60 or more?'))),
      h('span', { class: 'l8-no' }, h('small', {}, L('→ لا', 'no →')), h('b', { class: 'ltr' }, 'Fail'), h('em', {}, L('راسب', 'راسب')))));
    const sheet = l8Build({ root, ctx, cells: l8Data({ E: '=SUM(B2:D2)', F: '=AVERAGE(B2:D2)' }), cols: 'ABCDEFG', keys: ['=', 'IF(', '>=', '60', ',', '"Pass"', '"Fail"', ')'], cell: 'G2', show: '=IF(E2>=60,"Pass","Fail")',
      want: raw => raw === '=IF(E2>=60,"Pass","Fail")',
      how: ['اضغط بالترتيب: `IF(` ثم الخلية `E2` ثم `>=` ثم `60` ثم `,` ثم `"Pass"` ثم `,` ثم `"Fail"` ثم `)`', 'Tap in order: `IF(` then cell `E2`, then `>=` then `60`, then `,` then `"Pass"`, then `,` then `"Fail"`, then `)`'],
      near: ['المعادلة تعمل، لكنها ليست المطلوبة. قارنها بالمعادلة المكتوبة في الأعلى رمزاً رمزاً، ثم اضغط G2 وابنِها من جديد.', 'The formula works, but it is not the one we want. Compare it with the formula written above, symbol by symbol, then tap G2 and build it again.'],
      ok: ['Pass! مجموع فهد 240، وهو أكبر من 60.', 'Pass! Fahad’s total is 240, which is more than 60.'],
      then: (sh, msg, after) => {
        after.hidden = false;
        after.replaceChildren(h('button', { class: 'btn', type: 'button', onclick: () => {
          sh.fill('G2', 6); sh.select('G6'); sh.end(); Snd.play('good');
          l8Ask(after, msg, [L('الجدول قرّر لكل طالب. لماذا كتب لماجد ', 'The sheet decided for every student. Why did it write '), h('b', { class: 'ltr' }, 'Fail'), L(' (راسب)؟', ' (راسب) for Majed?')], [
            [L('لأن مجموعه 54، وهو أقل من 60', 'Because his total is 54, which is less than 60'), true],
            [L('لأن اسمه في آخر الجدول', 'Because his name is last in the sheet'), false],
            [L('لأن المعادلة فيها خطأ', 'Because the formula has a mistake'), false],
          ], L('اقرأ السؤال داخل المعادلة: E6 >= 60 ؟ كم في الخلية E6؟', 'Read the question inside the formula: E6 >= 60? What is in cell E6?'),
          L('صحيح. السؤال «هل 54 أكبر من أو يساوي 60؟» جوابه لا، فكتب Fail. الجدول يسأل ويقرّر، مثل المعيّن تماماً.', 'Correct. The question “is 54 greater than or equal to 60?” is answered no, so it wrote Fail. The sheet asks and decides, exactly like the diamond.'),
          el => ctx.done(el));
        } }, L('⬇ انسخ المعادلة إلى الأسفل', '⬇ Copy the formula down')));
        l8Show(after);
      } });
    l8Later(ctx, () => sheet.end(), 60);
  } });
