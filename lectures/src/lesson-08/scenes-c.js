/* ===== 13 · three slides ===== */
SCENES.push({ id: 'slides', star: true, name: ['ثلاث شرائح', 'Three slides'], mins: 7,
  notes: [
    ['الشريحة (slide) ليست ورقة تُقرأ. هي صورة خلف المتكلّم: الكلام يقوله هو.', 'A slide is not a page to be read. It is a picture behind the speaker: the speaker says the words.'],
    ['دعه يجرّب النص الطويل عمداً ليرى كيف يزدحم ويصغر. ثم يختار القصير.', 'Let him try the long text on purpose to see how crowded and small it gets. Then he picks the short one.'],
    ['بعد «اعرض»: يقف ويقدّم الشرائح الثلاث بصوته، جملة واحدة لكل شريحة.', 'After “Present”: he stands up and presents the three slides aloud, one sentence per slide.'],
    ['القاعدة التي تبقى: فكرة واحدة، كلمات قليلة، صورة واحدة.', 'The rule that must stay: one idea, few words, one picture.'],
  ],
  render(root, ctx) {
    head(root, this, L('اصنع عرضاً من ثلاث شرائح', 'Make a three-slide presentation'),
      [h('b', { class: 'ltr gold' }, 'PowerPoint'), L(' للعرض أمام الناس. كل شاشة فيه اسمها شريحة ', ' is for presenting to people. Each screen in it is called a slide '), h('b', { class: 'ltr gold' }, L('Slide', 'شريحة')), L('. موضوعك: هوايتي كرة القدم.', '. Your topic: my hobby, football.')]);
    const LONG = ['كلام كثير! الجمهور سيقرأ ولن يسمعك. اختر الكلمات القليلة.', 'Too many words! The audience will read and stop listening to you. Pick the few words.'];
    const SL = [
      { text: [[['هوايتي: كرة القدم', 'My hobby: football'], true], [['سأتكلم اليوم عن هوايتي التي أحبّها منذ كنت صغيراً، وهي كرة القدم التي ألعبها كل أسبوع مع أصدقائي في الحي', 'Today I will talk about the hobby I have loved since I was little, which is football, and I play it every week with my friends in the neighbourhood'], false, LONG]], pics: ['⚽', '🏟️', '🥅'] },
      { text: [[['ألعب كل خميس مع أصدقائي', 'I play every Thursday with my friends'], true], [['ألعب كل خميس، وأحبّ أيضاً القراءة والبرمجة والسفر', 'I play every Thursday, and I also love reading, programming and travel'], false, ['فيها أكثر من فكرة. كل شريحة فكرة واحدة فقط.', 'It holds more than one idea. Each slide is one idea only.']], [['ألعب كرة القدم كل يوم خميس بعد صلاة العصر في ملعب الحي مع خمسة من أصدقائي ونلعب ساعتين تقريباً ثم نرجع إلى البيت', 'I play football every Thursday afternoon on the neighbourhood pitch with five of my friends and we play for about two hours and then we go home'], false, LONG]], pics: ['👬', '📅', '🏃'] },
      { text: [[['شكراً لكم. هل من سؤال؟', 'Thank you. Any questions?'], true], [['في الختام أشكركم جميعاً على حسن استماعكم، وأتمنى أن يكون العرض قد أعجبكم وأن تكونوا قد استفدتم منه كثيراً', 'In closing I thank you all for listening so kindly, and I hope you liked the presentation and that you learned a lot from it'], false, LONG]], pics: ['🙏', '❓', '👋'] },
    ];
    const made = SL.map(() => ({ t: null, p: null })), msg = h('p', { class: 'say' }), after = h('div', { class: 'film-quiz', hidden: true });
    const slide = h('div', { class: 'l8-slide' }), thumbs = h('div', { class: 'l8-thumbs' }), pick = h('div', { class: 'l8-choose' }), mission = h('p', { class: 'mission' });
    let k = 0, showing = -1;
    const face = (i, small) => [h('b', { class: made[i].t && !small && L(...made[i].t).length > 40 ? 'long' : '' }, made[i].t ? L(...made[i].t) : small ? '' : L('اختر الكلام', 'Pick the words')), h('i', {}, made[i].p || (small ? '' : '🖼️'))];
    const draw = () => {
      const i = showing >= 0 ? showing : Math.min(k, 2);
      slide.replaceChildren(h('small', { class: 'l8-sn' }, (i + 1) + ' / 3'), ...face(i));
      slide.classList.toggle('show', showing >= 0);
      thumbs.replaceChildren(...SL.map((s, j) => h('span', { class: 'l8-thumb' + (j === i ? ' on' : '') + (made[j].t && made[j].p ? ' ok' : '') }, h('small', {}, j + 1), ...face(j, true))));
    };
    const finish = () => {
      showing = -1; draw(); pick.replaceChildren();
      mission.textContent = L('انتهى العرض. 👏', 'The show is over. 👏');
      l8Ask(after, msg, L('ما قاعدة الشريحة (slide) الجيدة في PowerPoint؟', 'What is the rule of a good slide (شريحة) in PowerPoint?'), [
        [L('فكرة واحدة، كلمات قليلة، صورة واحدة', 'One idea, few words, one picture'), true],
        [L('الدرس كله في شريحة واحدة', 'The whole lesson on one slide'), false],
        [L('نص طويل بخط صغير', 'Long text in small letters'), false],
      ], L('تذكّر ما حدث حين اخترت الكلام الطويل: هل كان مريحاً للعين؟', 'Remember what happened when you picked the long text: was it easy on the eye?'),
      L('فكرة واحدة، كلمات قليلة، صورة واحدة. الشريحة تساعدك، وأنت الذي يتكلّم.', 'One idea, few words, one picture. The slide helps you, and you do the talking.'),
      el => ctx.done(el));
    };
    const present = () => {
      showing++;
      if (showing > 2) { finish(); return; }
      draw(); Snd.play('whoosh');
      mission.textContent = L(`أنت تعرض الآن: الشريحة ${showing + 1} من 3. قل جملتها بصوت مسموع.`, `You are presenting now: slide ${showing + 1} of 3. Say its sentence aloud.`);
      pick.replaceChildren(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: present }, showing < 2 ? L('الشريحة التالية ←', 'Next slide →') : L('أنهِ العرض ✓', 'End the show ✓'))));
    };
    const step = () => {
      draw();
      if (k > 2) {
        mission.textContent = L('الشرائح الثلاث جاهزة. اعرضها الآن.', 'The three slides are ready. Present them now.');
        pick.replaceChildren(h('div', { class: 'row' }, h('button', { class: 'btn big', type: 'button', onclick: present }, L('▶ اعرض الشرائح', '▶ Present the slides'))));
        return;
      }
      const m = made[k];
      if (!m.t) {
        mission.textContent = L(`الشريحة ${k + 1} من 3: اختر كلامها.`, `Slide ${k + 1} of 3: pick its words.`);
        pick.replaceChildren(...shuffle(SL[k].text).map(o => h('button', { class: 'step', type: 'button', onclick: e => {
          if (!o[1]) {
            /* show the crowded slide for a moment, so he sees why it fails */
            m.t = o[0]; draw(); slide.classList.add('bad'); m.t = null; Snd.play('bad'); e.currentTarget.classList.add('bad');
            say(msg, L(...o[2]), 'no'); return;
          }
          slide.classList.remove('bad'); m.t = o[0]; Snd.play('good'); say(msg, L('قصيرة وواضحة. الآن اختر صورة واحدة.', 'Short and clear. Now pick one picture.'), 'ok'); step();
        } }, h('span', {}, L(...o[0])))));
        return;
      }
      mission.textContent = L(`الشريحة ${k + 1} من 3: اختر صورة واحدة.`, `Slide ${k + 1} of 3: pick one picture.`);
      pick.replaceChildren(h('div', { class: 'row' }, SL[k].pics.map(p => h('button', { class: 'l8-pic', type: 'button', onclick: () => {
        m.p = p; k++; Snd.play('good'); FX.burst(...center(slide), 10);
        say(msg, k > 2 ? L('ثلاث شرائح، وكل واحدة فيها فكرة واحدة.', 'Three slides, each with one idea.') : L('شريحة جاهزة! إلى التالية.', 'One slide done! On to the next.'), 'ok'); step();
      } }, p))));
    };
    root.append(thumbs, slide, mission, pick, after, msg);
    step();
  } });

/* ===== 14 · file types and the cloud ===== */
SCENES.push({ id: 'files', star: true, name: ['الملفات والسحابة', 'Files and cloud'], mins: 6,
  notes: [
    ['الامتداد درسه في الدرس الثاني: الحروف بعد النقطة تقول نوع الملف.', 'He met the extension in lesson 2: the letters after the dot say what kind of file it is.'],
    ['حيلة للحفظ: doc من document، و xls فيها x من Excel، و ppt من PowerPoint.', 'A memory trick: doc from document, xls has the x of Excel, ppt from PowerPoint.'],
    ['التخزين السحابي (cloud storage) معناه أن الملف على خوادم الإنترنت، لا في الجوال وحده. مثاله OneDrive الذي يأتي مع حساب Office 365.', 'Cloud storage means the file lives on internet servers, not only in the phone. An example is OneDrive, which comes with an Office 365 account.'],
    ['اربطها بالدرس الماضي: نسخة في السحابة هي النسخة التي «في مكان آخر» من قاعدة 3-2-1.', 'Tie it to last lesson: a copy in the cloud is the “in another place” copy of the 3-2-1 rule.'],
  ],
  render(root, ctx) {
    head(root, this, L('كل برنامج له نوع ملف', 'Every program has its file type'), L('انظر إلى الحروف بعد النقطة، ثم اضغط نوع الملف.', 'Look at the letters after the dot, then tap the file type.'));
    const HINT = { l8d: ['doc من document: هذا مستند Word.', 'doc is from document: this is a Word document.'], l8s: ['xls فيها x من Excel: هذا جدول Excel.', 'xls has the x of Excel: this is an Excel sheet.'], l8t: ['ppt من PowerPoint: هذا عرض PowerPoint.', 'ppt is from PowerPoint: this is a PowerPoint presentation.'], l8f: ['pdf هي الصيغة الثابتة للمشاركة والطباعة.', 'pdf is the fixed format for sharing and printing.'] };
    const cloud = h('div', { class: 'l8-cloudbox', hidden: true });
    sortGame(root, ctx, { file: true, cls: 'l8-ft',
      bins: { l8d: ['مستند Word', 'Word document', '📄', '📄'], l8s: ['جدول Excel', 'Excel sheet', '📗', '📗'], l8t: ['عرض PowerPoint', 'PowerPoint presentation', '📙', '📙'], l8f: ['صيغة ثابتة للمشاركة والطباعة', 'Fixed format for sharing and printing', '📕', '📕'] },
      items: [['📄', 'about-me.docx', '', 'l8d'], ['📗', 'marks.xlsx', '', 'l8s'], ['📙', 'my-hobby.pptx', '', 'l8t'], ['📕', 'about-me.pdf', '', 'l8f'], ['📄', 'letter.docx', '', 'l8d'], ['📗', 'spending.xlsx', '', 'l8s'], ['📕', 'timetable.pdf', '', 'l8f'], ['📙', 'my-topic.pptx', '', 'l8t']],
      hint: it => L(...HINT[it[3]]),
      end: (card, msg) => {
        say(msg, L('أربعة أنواع من الملفات، وكل نوع له برنامجه. والآن: أين نحفظ الملف؟', 'Four file types, each with its own program. And now: where do we keep the file?'), 'ok');
        const file = () => h('span', { class: 'l8-cf' }, '📗 ', h('span', { class: 'ltr' }, 'marks.xlsx'));
        const dev = (ico, ar, en, has) => { const slot = h('span', { class: 'l8-slot' }, has ? file() : '—'); return { slot, el: h('div', { class: 'l8-dev' }, h('i', {}, ico), h('b', {}, L(ar, en)), slot) }; };
        const phone = dev('📱', 'جوالك', 'Your phone', true), sky = dev('☁️', 'السحابة', 'The cloud', false), pc = dev('💻', 'حاسوب الجامعة', 'University computer', false);
        const say2 = h('p', { class: 'say' }), after = h('div', { class: 'film-quiz', hidden: true });
        const acts = h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => {
          sky.slot.replaceChildren(file()); replay(sky.el, 'flip'); Snd.play('good');
          say(say2, L('الملف الآن على خوادم الإنترنت. أنت في الجامعة، وجوالك في البيت. ماذا تفعل؟', 'The file is on internet servers now. You are at the university and your phone is at home. What do you do?'), 'ok');
          acts.replaceChildren(h('button', { class: 'btn', type: 'button', onclick: () => {
            pc.slot.replaceChildren(file()); replay(pc.el, 'flip'); Snd.play('good'); acts.replaceChildren();
            l8Ask(after, say2, L('ما فائدة التخزين السحابي (cloud storage)؟', 'What is the benefit of cloud storage (التخزين السحابي)?'), [
              [L('تفتح ملفك من أي جهاز', 'You open your file from any device'), true],
              [L('يجعل الملف أصغر', 'It makes the file smaller'), false],
              [L('يطبع الملف وحده', 'It prints the file by itself'), false],
            ], L('انظر ماذا حدث الآن: الملف فُتح من جهاز ليس جهازك.', 'Look at what just happened: the file opened on a device that is not yours.'),
            L('نعم. التخزين السحابي (cloud storage): ملفاتك على خوادم الإنترنت، فتفتحها من أي جهاز بحسابك.', 'Yes. Cloud storage (التخزين السحابي): your files are on internet servers, so you open them from any device with your account.'),
            el => ctx.done(el));
          } }, L('💻 افتحه من حاسوب الجامعة', '💻 Open it on the university computer')));
        } }, L('☁️ ارفع الملف إلى السحابة', '☁️ Upload the file to the cloud')));
        cloud.hidden = false;
        cloud.replaceChildren(h('p', { class: 'q-text' }, L('التخزين السحابي ', 'Cloud storage '), h('span', { class: 'ltr gold' }, L('Cloud storage', 'التخزين السحابي')), L(' معناه أن ملفك محفوظ على خوادم الإنترنت، مثل OneDrive.', ' means your file is kept on internet servers, such as OneDrive.')),
          h('div', { class: 'l8-devs' }, phone.el, sky.el, pc.el), acts, after, say2);
        l8Show(cloud);
      } });
    root.append(cloud);
  } });

/* ===== 15 · do it alone: a new sheet, three formulas, no steps ===== */
SCENES.push({ id: 'alone', star: true, name: ['🚩 وحدك', '🚩 Alone'], mins: 10,
  notes: [
    ['هذه المحطة يحلّها وحده. اسكت: لا تلميح ولا إشارة. الجدول نفسه يقول له إن كانت المعادلة ليست المطلوبة.', 'He solves this station alone. Stay silent: no hints, no gestures. The sheet itself tells him when a formula is not the one asked for.'],
    ['جدول جديد عمداً: أهداف لاعبين بدل درجات طلاب. المعادلات هي نفسها، وهذا هو المقصود.', 'A new sheet on purpose: players’ goals instead of students’ marks. The formulas are the same, and that is the point.'],
    ['زر «تلميح» مسموح، لكن إن استخدمه فأعد المحطة في بداية الدرس القادم بلا تلميح.', 'The Hint button is allowed, but if he used it, redo the station at the start of next lesson without it.'],
    ['نجمة الدرس على المنصة: يكتب معادلة فيها مرجع خلية ودالة وحده (هنا)، ويحفظ مستنداً بصيغة PDF (في محطة معالج النصوص).', 'The platform star for this lesson: he writes a formula with a cell reference and a function alone (here), and saves a document as PDF (in the word processor station).'],
  ],
  render(root, ctx) {
    head(root, this, L('جدول جديد، وأنت وحدك', 'A new sheet, and you are on your own'), L('أهداف خمسة لاعبين في ثلاث مباريات. اكتب ثلاث معادلات بلا خطوات جاهزة. الأستاذ صامت.', 'Five players’ goals in three matches. Write three formulas with no ready steps. Your tutor stays silent.'));
    const P = [['سالم', 'Salem', 2, 1, 3], ['فيصل', 'Faisal', 0, 2, 1], ['تركي', 'Turki', 3, 3, 3], ['عمر', 'Omar', 1, 0, 2], ['ياسر', 'Yasser', 4, 2, 6]];
    const cells = { A1: L('اللاعب', 'Player'), B1: L('مباراة 1', 'Match 1'), C1: L('مباراة 2', 'Match 2'), D1: L('مباراة 3', 'Match 3'), E1: L('المجموع', 'Total'), F1: L('المتوسط', 'Average'), A7: L('الأعلى', 'Highest') };
    P.forEach((p, i) => { const r = i + 2; cells['A' + r] = L(p[0], p[1]); cells['B' + r] = p[2]; cells['C' + r] = p[3]; cells['D' + r] = p[4]; });
    const T = [
      { cell: 'E2', want: l8Fn('SUM', 'B2', 'D2'), goal: ['مجموع أهداف سالم، بالدالة SUM', 'Salem’s total goals, with the SUM function'], tip: ['علامة = ثم الدالة SUM ثم قوس، أول خلية، نقطتان، آخر خلية، قوس.', 'The = sign, then the SUM function, a bracket, the first cell, a colon, the last cell, a bracket.'], fill: true },
      { cell: 'F2', want: l8Fn('AVERAGE', 'B2', 'D2'), goal: ['متوسط أهداف سالم', 'Salem’s average goals'], tip: ['مثل معادلة المجموع تماماً، لكن بالدالة AVERAGE.', 'Exactly like the total formula, but with the AVERAGE function.'], fill: true },
      { cell: 'E7', want: l8Fn('MAX', 'E2', 'E6'), goal: ['أعلى مجموع في الفريق', 'The highest total in the team'], tip: ['الدالة MAX على عمود المجموع: من E2 إلى E6.', 'The MAX function over the Total column: from E2 to E6.'] },
    ];
    let fin = false;
    const done = T.map(() => false), msg = h('p', { class: 'say' }), after = h('div', { class: 'film-quiz', hidden: true });
    const goals = T.map(t => h('li', {}, h('code', { class: 'kb' }, t.cell), ' ', L(...t.goal)));
    const sheet = l8Sheet({ cells, cols: 'ABCDEF', rows: 7, msg, keys: ['=', '+', 'SUM(', 'AVERAGE(', 'MAX(', 'MIN(', ':', ')'],
      formulas: ref => T.some(t => t.cell === ref), idle: ['المعادلات تُكتب في الخلايا الثلاث المذكورة في الأعلى: E2 و F2 و E7.', 'Formulas go in the three cells named above: E2, F2 and E7.'],
      commit: (ref, raw) => {
        const i = T.findIndex(t => t.cell === ref), t = T[i];
        if (fin) return;
        if (!t.want(raw)) {
          done[i] = false; goals[i].classList.remove('ok');
          say(msg, i === 0 && l8Plus(raw) ? L('الناتج صحيح، لكن المطلوب بالدالة SUM. جرّب مرة أخرى.', 'The result is right, but we want the SUM function. Try again.') : L(`المعادلة تعمل، لكنها ليست «${t.goal[0]}». اقرأ الهدف مرة أخرى ثم اضغط ⁦${ref}⁩ وأعد بناءها.`, `The formula works, but it is not “${t.goal[1]}”. Read the goal again, then tap ${ref} and rebuild it.`), 'no');
          return;
        }
        done[i] = true; goals[i].classList.add('ok'); Snd.play('good'); FX.burst(...center(sheet.btn[ref]), 12);
        if (t.fill) sheet.fill(ref, 6);
        if (!done.every(Boolean)) { say(msg, t.fill ? L('صحيحة! ونسختها لك إلى باقي اللاعبين. أكمل الباقي.', 'Correct! And I copied it down to the other players for you. Carry on.') : L('صحيحة! أكمل الباقي.', 'Correct! Carry on.'), 'ok'); return; }
        fin = true; tip.hidden = true;
        say(msg, L('ثلاث معادلات، وحدك!', 'Three formulas, on your own!'), 'ok');
        l8Ask(after, msg, L('اقرأ جدولك: من هدّاف الفريق، صاحب أعلى مجموع؟', 'Read your sheet: who is the team’s top scorer, with the highest total?'), [
          [L('ياسر', 'Yasser'), true], [L('تركي', 'Turki'), false], [L('سالم', 'Salem'), false],
        ], L('الخلية E7 تقول أعلى مجموع. ابحث عن الرقم نفسه في عمود المجموع.', 'Cell E7 gives the highest total. Find the same number in the Total column.'),
        L('ياسر، بمجموع 12 هدفاً. كتبت معادلات فيها مراجع خلايا ودوال، وحدك. هذا ما يفعله الناس في أعمالهم كل يوم.', 'Yasser, with 12 goals. You wrote formulas with cell references and functions, on your own. That is what people do at work every day.'),
        el => { Snd.play('win'); FX.confetti(90); ctx.done(el); });
      } });
    const tip = h('button', { class: 'btn ghost', type: 'button', onclick: () => {
      const i = done.indexOf(false);
      if (i >= 0) { Snd.play('click'); say(msg, '💡 ' + L(`⁦${T[i].cell}⁩: `, `${T[i].cell}: `) + L(...T[i].tip), 'gold'); }
    } }, L('💡 تلميح', '💡 Hint'));
    root.append(h('ul', { class: 'missions l8-steps' }, goals), sheet.el, h('div', { class: 'row' }, tip), after, msg);
  } });

/* ===== 16 to 18 · the three closing stations (kit.js) ===== */
dictStation({ title: ['إحدى عشرة كلمة صارت لك', 'Eleven words are now yours'], terms: [
  ['word processor', 'معالج النصوص', 'برنامج لكتابة المستندات، مثل Word', 'A program for writing documents, like Word'],
  ['spreadsheet', 'جدول بيانات', 'برنامج للأرقام والحساب، مثل Excel', 'A program for numbers and sums, like Excel'],
  ['cell reference', 'مرجع الخلية', 'اسم الخلية: حرف العمود ثم رقم الصف، مثل B2', 'The name of a cell: column letter, then row number, like B2'],
  ['formula', 'معادلة', 'تبدأ بعلامة = وتحسب وحدها', 'Starts with the = sign and calculates by itself'],
  ['SUM', 'دالة المجموع', 'تجمع الخلايا من أول خلية إلى آخر خلية', 'Adds the cells from the first cell to the last'],
  ['AVERAGE', 'دالة المتوسط', 'المجموع ÷ العدد', 'The total ÷ the count'],
  ['chart', 'مخطط بياني', 'رسم من الأرقام، مثل الأعمدة', 'A picture made from numbers, such as bars'],
  ['slide', 'شريحة', 'شاشة واحدة في العرض: فكرة واحدة', 'One screen of a presentation: one idea'],
  ['format', 'تنسيق الشكل', 'عنوان، عنوان فرعي، عريض، قائمة', 'Title, heading, bold, list'],
  ['PDF', 'صيغة ملف ثابتة', 'للمشاركة والطباعة: الشكل نفسه على كل جهاز', 'For sharing and printing: the same look on every device'],
  ['cloud storage', 'التخزين السحابي', 'ملفاتك على خوادم الإنترنت، تفتحها من أي جهاز', 'Your files on internet servers, opened from any device'],
] });

teachStation({
  qs: [
    [['متى تستخدم `Word`، ومتى `Excel`، ومتى `PowerPoint`؟ أعطِ مثالاً واحداً من حياتك لكل برنامج.', 'When do you use `Word`, when `Excel`, and when `PowerPoint`? Give one example from your own life for each.'], ['`Word` للمستندات المكتوبة، مثل صفحة «عنّي» أو خطاب. `Excel` للأرقام والحساب، مثل جدول الدرجات أو المصروف. `PowerPoint` للعرض أمام الناس، مثل عرض عن هوايتك.', '`Word` for written documents, such as an “About me” page or a letter. `Excel` for numbers and sums, such as a marks sheet or your spending. `PowerPoint` for presenting to people, such as a talk about your hobby.']],
    [['غيّرتَ درجة واحدة فتغيّر المجموع وحده. لماذا؟ وبماذا تبدأ كل معادلة `formula`؟', 'You changed one mark and the total changed by itself. Why? And what does every `formula` start with?'], ['لأن المجموع مكتوب بمعادلة مثل `=SUM(B2:D2)`، وهي تقرأ الخلايا نفسها، فإذا تغيّرت خلية حُسب الناتج من جديد. وكل معادلة تبدأ بعلامة `=`.', 'Because the total is written with a formula such as `=SUM(B2:D2)`, which reads the cells themselves, so when a cell changes the result is worked out again. And every formula starts with the `=` sign.']],
  ],
  sents: ['A formula starts with an equals sign.', 'I use Excel for numbers.', 'One slide, one idea.'],
});

finaleStation({
  title: ['المكتب صار مكتبك يا مازن', 'The office is yours now, Mazen'],
  shape: ['هذه كوكبة اليوم: مخطط بالأعمدة 📊، وبجانبه علامة = التي تبدأ بها كل معادلة، وعلامة ✓.', 'This is today’s constellation: a bar chart 📊, and beside it the = sign that starts every formula, and a ✓.'],
  certK: ['✦ الدرس الثامن: مكتب مازن ✦', '✦ Lesson eight: Mazen’s office ✦'],
  cert: ['رتّب مستنداً وحفظه بصيغة PDF، وبنى جدول درجات بالمعادلات، وصنع عرضاً من ثلاث شرائح.', 'tidied a document and saved it as PDF, built a marks sheet with formulas, and made a three-slide presentation.'],
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن. تُصحَّح فوراً وترى درجتك من 21.', '15 questions you solve on Mazen’s platform. They are marked at once and you see your score out of 21.']],
    ['✍️', ['اشرح بكلماتك', 'Explain in your own words'], ['السؤال قبل الأخير: متى تستخدم Word، ومتى Excel، ومتى PowerPoint؟ اكتب مثالاً واحداً من حياتك لكل برنامج.', 'The question before the last: when do you use Word, when Excel, and when PowerPoint? Write one example from your own life for each program.']],
    ['📱', ['جدول الدرجات · من الصفر', 'The marks sheet · from blank'], ['في تطبيق Excel على جوالك، ابنِ جدول الدرجات من الصفر: خمسة طلاب وثلاث مواد، مع المجموع والمتوسط لكل طالب بالمعادلات. ثم ارفع لقطة شاشة للجدول في السؤال الأخير. إن لم يعمل التطبيق، ارسم الجدول على ورقة واكتب المعادلة في كل خانة مجموع ومتوسط، وصوّر الورقة.', 'In the Excel app on your phone, build the marks sheet from blank: five students and three subjects, with the total and the average for each student, using formulas. Then upload a screenshot of the sheet in the last question. If the app does not work, draw the sheet on paper, write the formula in every total and average box, and photograph the paper.']],
  ],
  next: ['في المرة القادمة: أدوات التفكير الأربع، واحدة واحدة.', 'Next time: the four thinking tools, one at a time.'],
  notes: [
    ['نجمة الدرس الثامن على المنصة تُمنح إذا كتب وحده معادلة فيها مرجع خلية ودالة (محطة «وحدك») وحفظ مستنداً بصيغة PDF.', 'Star 8 on the platform is earned if he wrote a formula with a cell reference and a function alone (the “Alone” station) and saved a document as PDF.'],
    ['ذكّره بالسؤال الأخير في الواجب: يبني جدول الدرجات في تطبيق Excel على جواله ويرفع لقطة شاشة، أو يرسمه على ورقة.', 'Remind him of the last homework question: he builds the marks sheet in the Excel app on his phone and uploads a screenshot, or draws it on paper.'],
    ['حساب الجامعة يتضمّن Office 365. هو من يسجّل الدخول بنفسه: لا تكتب كلمة مروره ولا تطلبها.', 'His university account includes Office 365. He signs in himself: do not type or ask for his password.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس التاسع.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 9.'],
  ],
});
