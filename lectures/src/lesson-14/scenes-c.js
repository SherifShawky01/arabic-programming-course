/* ===== 11 · an Arabic page: with and without dir="rtl" ===== */
SCENES.push({ id: 'rtl', star: true, name: ['صفحة عربية', 'An Arabic page'], mins: 7,
  notes: [
    ['دعه يشغّل الصفحة أولاً كما هي: النص ملتصق باليسار، وعلامة ! في غير مكانها. هذه الصفحة «بدون».', 'Let him run the page as it is first: the text hugs the left, and the ! is in the wrong place. That is the page “without”.'],
    ['الخاصية (attribute) معلومة إضافية داخل وسم الفتح: اسم، ثم `=`، ثم قيمة بين علامتي تنصيص `"` (أو `\'`).', 'An attribute is extra information inside the opening tag: a name, then `=`, then a value between quote marks `"` (or `\'`).'],
    ['`dir="rtl"` هي التي تقلب الاتجاه إلى اليمين. و `lang="ar"` تخبر المتصفح أن اللغة عربية. كل صفحة عربية تحتاج الاثنتين، وبينهما مسافة.', '`dir="rtl"` is what turns the direction to right-to-left. `lang="ar"` tells the browser the language is Arabic. Every Arabic page needs both, with a space between them.'],
    ['الكتابة داخل `<html>`: يضغط بين كلمة `html` والعلامة `>`، ثم مسافة. السطر كله إنجليزي، فمكان المؤشر واضح.', 'Typing inside `<html>`: he taps between the word `html` and the `>`, then a space. The whole line is English, so the caret’s place is clear.'],
  ],
  render(root, ctx) {
    head(root, this, L('صفحة عربية حقاً', 'A truly Arabic page'),
      [L('الخاصية ', 'An attribute '), h('b', { class: 'ltr gold' }, L('attribute', 'خاصية')), h('span', {}, rich(L(' معلومة داخل وسم الفتح، مثل `dir="rtl"`. شغّل الصفحة كما هي أولاً، ثم أصلحها.', ' is extra information inside the opening tag, like `dir="rtl"`. Run the page as it is first, then fix it.')))]);
    const start = ['<!DOCTYPE html>', '<html>', '<head>', '<meta charset="utf-8">', '<title>صفحتي</title>', '</head>', '<body>', '<h1>مرحباً بكم في صفحتي!</h1>', '<p>أنا مازن، وهذه أول صفحة عربية أكتبها.</p>', '</body>', '</html>'].join('\n');
    /* the attribute has to be on <html>, with its value in quote marks (" or ') */
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const ed = codeEditor({ start, file: 'site/ar.html',
      goals: [
        { t: L('الاتجاه `dir="rtl"` في `<html>`', 'The direction `dir="rtl"` on `<html>`'), ok: (d, c) => l14Attr(c, 'dir', 'rtl') === 'ok',
          hint: (d, c) => l14AttrHint(l14Attr(c, 'dir', 'rtl'), 'dir', 'rtl')
            || L('انظر إلى الصفحة: النص ملتصق باليسار، وعلامة ! في غير مكانها. في سطر `<html>` اضغط بين كلمة `html` والعلامة `>`، ثم اكتب مسافة و `lang="ar" dir="rtl"`', 'Look at the page: the text hugs the left and the ! is in the wrong place. On the `<html>` line tap between the word `html` and the `>`, then type a space and `lang="ar" dir="rtl"`') },
        { t: L('اللغة `lang="ar"` في `<html>`', 'The language `lang="ar"` on `<html>`'), ok: (d, c) => l14Attr(c, 'lang', 'ar') === 'ok',
          hint: (d, c) => l14AttrHint(l14Attr(c, 'lang', 'ar'), 'lang', 'ar')
            || L('الاتجاه صحيح! أضف أيضاً `lang="ar"` داخل `<html>`، وبينها وبين `dir="rtl"` مسافة: تخبر المتصفح أن لغة الصفحة عربية.', 'The direction is right! Also add `lang="ar"` inside `<html>`, with a space between it and `dir="rtl"`: it tells the browser the page’s language is Arabic.') },
      ],
      check: (d, c) => { const hint = l14Tags(c); return { ok: !hint, hint }; },
      pass: L('الآن الصفحة تبدأ من اليمين، وعلامة ! في آخر الجملة ✓', 'Now the page starts from the right, and the ! sits at the end of the sentence ✓'),
      onPass: () => {
        card.hidden = false;
        runQuiz(ctx, card, msg, [
          { q: l14I(L('بدون `dir="rtl"`، كيف ظهرت الصفحة العربية؟', 'Without `dir="rtl"`, how did the Arabic page look?')),
            opts: [[L('ملتصقة باليسار، وعلامة ! في المكان الخطأ', 'Stuck to the left, with the ! in the wrong place'), true], [L('لم تظهر أبداً', 'It did not show at all'), false], [L('ظهرت الحروف مقلوبة', 'The letters came out upside down'), false]],
            ok: L('صحيح. المتصفح يفترض أن اتجاه الصفحة من اليسار إلى اليمين، حتى تقول له غير ذلك.', 'Right. The browser assumes the page runs left to right, until you tell it otherwise.'),
            no: L('اضغط «↺ من البداية» ثم «▶ شغّل» لترى الصفحة بدون الخاصية مرة أخرى.', 'Press “↺ Start over”, then “▶ Run”, to see the page without the attribute again.') },
          { q: h('span', {}, rich(L('`lang="ar"` و `dir="rtl"` تُكتبان داخل وسم الفتح. ما اسمهما؟', '`lang="ar"` and `dir="rtl"` go inside the opening tag. What are they called?'))),
            opts: [[l14Term('خاصية', 'attribute'), true], [l14Term('وسم', 'tag'), false], [l14Term('تعليق', 'comment'), false]],
            ok: L('نعم: خاصية (attribute). اسم، ثم =، ثم قيمة بين علامتي تنصيص.', 'Yes: an attribute. A name, then =, then a value between quote marks.'),
            no: L('هي ليست وسماً جديداً: تعيش داخل وسم موجود. ابحث عن الكلمة الصحيحة.', 'They are not a new tag: they live inside a tag that is already there. Find the right word.') },
        ], (n, el) => {
          ckSay(msg, L('`dir="rtl"` يقلب الاتجاه إلى اليمين، و `lang="ar"` يقول إن اللغة عربية. كل صفحاتك العربية ستبدأ بهما.', '`dir="rtl"` turns the direction right-to-left, and `lang="ar"` says the language is Arabic. All your Arabic pages will start with them.'), 'gold');
          ctx.done(el);
        });
        l14Later(ctx, () => l14Show(card), 500);
      } });
    root.append(ed.el, card, msg);
  } });

/* ===== 12 · break it: delete a closing tag, then the first Bug Jar entry ===== */
SCENES.push({ id: 'break', star: true, name: ['اكسرها!', 'Break it!'], mins: 8,
  notes: [
    ['المتعة هنا مقصودة: يكسر الصفحة بيده. قبل أن يشغّلها مكسورة اسأله: ماذا سيحدث؟', 'The fun is the point: he breaks the page himself. Before he runs it broken, ask: what will happen?'],
    ['ليحذف `</h1>`: يضغط في المساحة الفارغة على يمين سطر العنوان (فيقف المؤشر في آخر السطر)، ثم زر الحذف ⌫ خمس مرات. لا تقل له «بعد اسم النادي»: العربية داخل صندوق الكود تُعرض من اليمين، فمكانها يخدعه.', 'To delete `</h1>`: he taps the empty space to the right of the heading line (the caret stops at the line’s end), then the delete key ⌫ five times. Do not say “after the club’s name”: Arabic in the code box runs right to left, so its position misleads him.'],
    ['الدرس الكبير: المتصفح لا يُظهر رسالة خطأ في HTML. يخمّن ويكمل بصمت، فنبحث عن الخطأ بأعيننا.', 'The big lesson: the browser shows no error message for HTML. It guesses and carries on silently, so we hunt for the mistake with our own eyes.'],
    ['جرّة الأخطاء (Bug Jar): كل خطأ يصلحه يُكتب في ثلاثة أسطر: ماذا رأيت، ما الخطأ، كيف أصلحته. على جواله: ملاحظة اسمها `bug-jar`.','The Bug Jar: every bug he fixes is written as three lines: what I saw, what was wrong, how I fixed it. On his phone: a note called bug-jar.'],
  ],
  render(root, ctx) {
    head(root, this, L('اكسرها! 🔨', 'Break it! 🔨'), L('المبرمج يكسر الكود عمداً ليفهمه. احذف وسم إغلاق واحداً، وانظر ماذا يفعل المتصفح.', 'Programmers break code on purpose to understand it. Delete one closing tag and see what the browser does.'));
    const start = [L('<html lang="ar" dir="rtl">', '<html lang="en">'), '<h1>' + l14Club() + '</h1>', '<p>' + L('فاز فريقنا أمس.', 'Our team won yesterday.') + '</p>', '<p>' + L('المباراة القادمة يوم الجمعة.', 'The next match is on Friday.') + '</p>', '</html>'].join('\n');
    const SAW = L('كل النص صار كبيراً وعريضاً مثل العنوان.', 'All the text turned big and bold like the heading.');
    const WRONG = L('حذفت `</h1>`، فلم يعرف المتصفح أين ينتهي العنوان.', 'I deleted `</h1>`, so the browser did not know where the heading ends.');
    const FIX = L('أكتب `</h1>` من جديد بعد نص العنوان.', 'I type `</h1>` again after the heading text.');
    const STEPS = [
      ['1) شغّل الصفحة كما هي، وانظر إليها سليمة.', '1) Run the page as it is, and see it healthy.'],
      ['2) اكسرها: اضغط في المساحة الفارغة على يمين سطر العنوان، ثم ⌫ خمس مرات لتحذف `</h1>`، ثم شغّل. توقّع قبل أن تضغط!', '2) Break it: tap the empty space to the right of the heading line, then ⌫ five times to delete `</h1>`, then run. Predict before you tap!'],
      ['3) ماذا حدث؟ أجب تحت، واكتب أول مدخل في جرّة الأخطاء (Bug Jar).', '3) What happened? Answer below, and write the first entry in the Bug Jar.'],
      ['4) أصلحها: اضغط في المساحة الفارغة على يمين سطر العنوان، واكتب `</h1>`، ثم شغّل.', '4) Fix it: tap the empty space to the right of the heading line, type `</h1>`, then run.'],
      ['✅ كسرتها، وفهمت ما حدث، ثم أصلحتها.', '✅ You broke it, understood what happened, then fixed it.'],
    ];
    let stage = 0;
    const step = h('p', { class: 'mission l14-step' }), card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const paintStep = () => step.replaceChildren(...rich(L(...STEPS[stage])));
    const jarLine = (icon, k, text) => h('div', { class: 'l14-jarline' }, h('i', {}, icon), h('b', {}, k), h('span', {}, rich(text)));
    const jar = h('div', { class: 'l14-jar', hidden: true },
      h('div', { class: 'l14-jartop' }, '🫙 ', h('span', { class: 'ltr' }, 'bug-jar.md'), L(' · المدخل الأول', ' · entry 1')),
      jarLine('🔍', L('ماذا رأيت؟', 'What I saw'), SAW), jarLine('🐞', L('ما الخطأ؟', 'What was wrong'), WRONG), jarLine('🔧', L('كيف أصلحته؟', 'How I fixed it'), FIX));
    const broken = (d, c) => !/<\/h1\s*>/i.test(c) && !!d.querySelector('h1 p');
    /* the club's name must still be inside the heading: `<h1></h1>نادي الصقور` is not a fix */
    const healthy = (d, c) => /<\/h1\s*>/i.test(c) && !d.querySelector('h1 p') && l14Txt(d, 'h1').length >= 2 && d.querySelectorAll('p').length >= 2 && !l14Tags(c);
    const AT_END = L('اضغط في المساحة الفارغة على يمين سطر العنوان', 'tap the empty space to the right of the heading line');
    const ask = () => {
      card.hidden = false; l14Later(ctx, () => l14Show(card), 400);
      runQuiz(ctx, card, msg, [
        { q: L('ماذا فعل المتصفح حين حذفت وسم الإغلاق؟', 'What did the browser do when you deleted the closing tag?'),
          opts: [[L('اعتبر كل ما بعد العنوان جزءاً منه، فصار النص كله كبيراً وعريضاً', 'It treated everything after the heading as part of it, so all the text became big and bold'), true], [L('أظهر رسالة خطأ حمراء وتوقف', 'It showed a red error message and stopped'), false], [L('حذف العنوان من الصفحة', 'It deleted the heading from the page'), false]],
          ok: L('صحيح. والمتصفح لا يشتكي أبداً: يخمّن ويكمل بصمت. لهذا نبحث عن الخطأ بأعيننا.', 'Right. And the browser never complains: it guesses and carries on silently. That is why we hunt for the mistake with our own eyes.'),
          no: L('انظر إلى الجوال: هل ترى رسالة خطأ؟ أم أن الفقرتين تغيّر شكلهما؟', 'Look at the phone: do you see an error message? Or did the two paragraphs change their look?') },
        { q: L('جرّة الأخطاء (Bug Jar)، السطر 1: ماذا رأيت؟', 'The Bug Jar, line 1: what did you see?'),
          opts: [[SAW, true], [L('ظهرت رسالة خطأ', 'An error message appeared'), false], [L('اختفت الصفحة كلها', 'The whole page disappeared'), false]],
          no: L('اكتب ما رأته عيناك على الجوال، بالضبط.', 'Write exactly what your eyes saw on the phone.') },
        { q: L('السطر 2: ما الخطأ؟', 'Line 2: what was wrong?'),
          opts: [[h('span', {}, rich(WRONG)), true], [L('الجوال قديم', 'The phone is old'), false], [L('النص العربي طويل', 'The Arabic text is long'), false]],
          no: L('ما الذي غيّرته بيدك في الكود قبل أن تنكسر الصفحة؟', 'What did you change in the code before the page broke?') },
        { q: L('السطر 3: كيف تصلحه؟', 'Line 3: how do you fix it?'),
          opts: [[h('span', {}, rich(FIX)), true], [L('أحذف الفقرتين', 'I delete both paragraphs'), false], [L('أعيد تشغيل الجوال', 'I restart the phone'), false]],
          no: L('الإصلاح يعيد ما حذفته بالضبط.', 'The fix puts back exactly what you deleted.') },
      ], (n, el) => {
        card.hidden = true; jar.hidden = false; stage = 3; paintStep();
        ckSay(msg, L('هذا أول مدخل في جرّة أخطائك. والآن أصلح الصفحة: ', 'That is the first entry in your Bug Jar. Now fix the page: ') + AT_END + L('، واكتب `</h1>`، ثم شغّل.', ', type `</h1>`, then run.'), 'gold');
        l14Show(jar);
      });
    };
    const ed = codeEditor({ start, file: 'index.html', onRun: res => {
      const d = res.doc, c = res.code;
      if (stage <= 1 && broken(d, c)) { stage = 2; paintStep(); ckSay(ed.msg, L('انظر إلى الجوال! ماذا حدث؟ أجب تحت.', 'Look at the phone! What happened? Answer below.'), 'gold'); ask(); return; }
      if (stage === 0 && healthy(d, c)) { stage = 1; paintStep(); ckSay(ed.msg, L('الصفحة سليمة: عنوان كبير، وفقرتان عاديتان. الآن اكسرها!', 'The page is healthy: a big heading and two normal paragraphs. Now break it!'), 'ok'); return; }
      if (stage <= 1) {
        ckSay(ed.msg, healthy(d, c) ? L('ما زالت سليمة. ', 'Still healthy. ') + AT_END + L('، ثم ⌫ خمس مرات لتحذف `</h1>` بالضبط، ثم شغّل.', ', then ⌫ five times to delete exactly `</h1>`, then run.')
          : L('هذا كسر من نوع آخر. اضغط «↺ من البداية»، ثم احذف `</h1>` فقط.', 'That is a different break. Press “↺ Start over”, then delete only `</h1>`.'), 'no');
        return;
      }
      if (stage === 2) { ckSay(ed.msg, L('أجب عن الأسئلة تحت أولاً.', 'Answer the questions below first.'), 'no'); return; }
      if (stage === 3) {
        if (!healthy(d, c)) {
          const empty = /<\/h1\s*>/i.test(c) && d.querySelector('h1') && l14Txt(d, 'h1').length < 2;
          ckSay(ed.msg, empty
            ? L('العنوان صار فارغاً: `</h1>` جاء قبل اسم النادي، فخرج الاسم من العنوان. اضغط «↶ تراجع» حتى يختفي، ثم ', 'The heading is empty now: `</h1>` came before the club’s name, so the name left the heading. Tap “↶ Undo” until it is gone, then ') + AT_END + L('، واكتب `</h1>` هناك.', ', and type `</h1>` there.')
            : /<\/h1\s*>/i.test(c) && l14Tags(c) ? l14Tags(c)
            : /<\/h1\s*>/i.test(c) ? L('هذا ليس الإصلاح. اضغط «↺ من البداية»، ثم احذف `</h1>` واكتبه من جديد في آخر سطر العنوان.', 'That is not the fix. Press “↺ Start over”, then delete `</h1>` and type it again at the end of the heading line.')
              : L('ما زال العنوان مفتوحاً. ', 'The heading is still open. ') + AT_END + L('، واكتب `</h1>`، ثم شغّل.', ', type `</h1>`, then run.'), 'no');
          return;
        }
        stage = 4; paintStep(); Snd.play('win');
        ckSay(ed.msg, L('أصلحتها! العنوان وحده كبير، والفقرتان عادتا عاديتين.', 'You fixed it! Only the heading is big, and the paragraphs are normal again.'), 'gold');
        ctx.done(jar);
      }
    } });
    paintStep();
    root.append(step, ed.el, card, jar, msg);
  } });

/* ===== 13 · ⭐ a comment the visitor never sees ===== */
SCENES.push({ id: 'comment', star: true, name: ['⭐ تعليق خفيّ', '⭐ A hidden comment'], mins: 5,
  notes: [
    ['التعليق (comment) كلام للمبرمجين فقط: يبدأ بـ `<!--` وينتهي بـ `-->`. الزائر لا يراه في الصفحة.', 'A comment is words for programmers only: it starts with `<!--` and ends with `-->`. The visitor never sees it on the page.'],
    ['إن نسي `-->` في آخره فسيختفي كل ما بعده من الصفحة. إن حدث ذلك فهو درس جميل: دعه يكتشفه.', 'If he forgets the `-->` at its end, everything after it vanishes from the page. If that happens it is a fine lesson: let him discover it.'],
    ['في الخطة هذه محطة ⭐ (تحدٍّ إضافي)، لكن لا تتخطّها: محطة «وحدك» بعدها تطلب تعليقاً.', 'The plan marks this a ⭐ stretch, but do not skip it: the “Alone” station after it asks for a comment.'],
  ],
  render(root, ctx) {
    head(root, this, L('تعليق لا يراه الزائر', 'A comment the visitor never sees'),
      [L('التعليق ', 'A comment '), h('b', { class: 'ltr gold' }, L('comment', 'تعليق')), h('span', {}, rich(L(' يبدأ بـ `<!--` وينتهي بـ `-->`. اكتب في الكود تعليقاً يقول من كتب الصفحة ومتى.', ' starts with `<!--` and ends with `-->`. Write a comment in the code that says who wrote the page and when.')))]);
    const start = ['<!DOCTYPE html>', '<html lang="ar" dir="rtl">', '<head>', '<meta charset="utf-8">', '<title>' + l14Ex() + '</title>', '</head>', '<body>', '<h1>' + l14Ex() + '</h1>', '<p>' + L('أهلاً بك في صفحتي.', 'Welcome to my page.') + '</p>', '</body>', '</html>'].join('\n');
    const note = c => { const m = c.match(/<!--([\s\S]*?)-->/); return m ? m[1] : null; };
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    let passed = false, asked = false;
    const ed = codeEditor({ start, file: 'site/index.html', keys: ['-'], source: true,
      goals: [
        { t: L('تعليق: `<!--` … `-->`', 'A comment: `<!--` … `-->`'), ok: (d, c) => note(c) != null,
          hint: (d, c) => (/<!--/.test(c) ? L('أغلق التعليق بـ `-->`، وإلا اختفى كل ما بعده من الصفحة!', 'Close the comment with `-->`, or everything after it vanishes from the page!') : L('في سطر جديد اكتب `<!--` ثم كلامك ثم `-->`.', 'On a new line type `<!--`, then your words, then `-->`.')) },
        { t: L('من كتب الصفحة', 'Who wrote the page'), ok: (d, c) => (note(c) || '').replace(/[\s\d٠-٩.,:/-]/g, '').length >= 3,
          hint: L('اكتب اسمك داخل التعليق: من كتب الصفحة؟', 'Type your name inside the comment: who wrote the page?') },
        { t: L('ومتى كتبها', 'And when'), ok: (d, c) => /[0-9٠-٩]/.test(note(c) || ''), hint: L('واكتب التاريخ داخل التعليق أيضاً، مثل: 2026', 'Also type the date inside the comment, for example: 2026') },
      ],
      check: (d, c) => { const hint = l14Closed(c); return { ok: !hint, hint }; },
      onPass: e => {
        passed = true;
        ckSay(e.msg, L('التعليق في الكود… لكن انظر إلى الصفحة: لا أثر له! اضغط `⋮` فوق الجوال، ثم «عرض مصدر الصفحة».', 'The comment is in the code… but look at the page: no trace of it! Tap `⋮` above the phone, then “View page source”.'), 'gold');
      },
      onSource: on => {
        if (!on || !passed || asked) return;
        asked = true; card.hidden = false;
        runQuiz(ctx, card, msg, [{
          q: L('من يرى التعليق (comment)؟', 'Who sees the comment?'),
          opts: [[L('لا يظهر في الصفحة، ويراه من يفتح الشيفرة المصدرية (source code) فقط', 'It is not on the page; only someone who opens the source code sees it'), true], [L('كل زائر يراه في أعلى الصفحة', 'Every visitor sees it at the top of the page'), false], [L('لا أحد، ولا حتى المبرمج', 'Nobody, not even the programmer'), false]],
          ok: L('صحيح. التعليق رسالة لمن يقرأ الكود: لك أنت بعد شهر، أو لمبرمج آخر.', 'Right. A comment is a message for whoever reads the code: you in a month, or another programmer.'),
          no: L('انظر إلى الجوال مرتين: مرة الصفحة، ومرة المصدر. أين ظهر التعليق؟', 'Look at the phone twice: once the page, once the source. Where did the comment show?') }], (n, el) => {
          say(msg, L('تعليقك يوقّع صفحتك: من كتبها ومتى. هكذا يفعل المبرمجون.', 'Your comment signs your page: who wrote it and when. That is what programmers do.'), 'gold');
          ctx.done(el);
        });
        l14Later(ctx, () => l14Show(card), 400);
      } });
    root.append(ed.el, card, msg);
  } });

/* ===== 14 · alone: a whole Arabic page from a blank box ===== */
SCENES.push({ id: 'alone', star: true, name: ['وحدك: صفحة كاملة', 'Alone: a whole page'], mins: 12,
  notes: [
    ['هذه المحطة وحده: صندوق فارغ، والأستاذ صامت. القائمة تحت الصندوق هي المطلوب، وتُعلَّم بعد كل «شغّل».','This station is his alone: an empty box, and you stay silent. The list under the box is the task, and it ticks after every “Run”.'],
    ['التلميح الأحمر بعد «شغّل» هو المساعدة الوحيدة المسموحة.', 'The red hint after “Run” is the only help allowed.'],
    ['الساعة للتنظيم فقط. إن طال الوقت فلا بأس: المهم أن يصل وحده.', 'The clock is only for pacing. If it runs long, fine: what matters is that he gets there alone.'],
  ],
  render(root, ctx) {
    head(root, this, L('وحدك: صفحة عربية كاملة', 'Alone: a whole Arabic page'), L('صندوق فارغ، وكل ما تعلّمته اليوم. اكتب الصفحة من أولها، واضغط «▶ شغّل» متى شئت: القائمة تضع علامة ✓ وحدها.', 'An empty box and everything you learned today. Write the page from the very start, and press “▶ Run” whenever you like: the list ticks itself.'));
    const timer = ckTimer(ctx);
    const note = c => { const m = c.match(/<!--([\s\S]*?)-->/); return m ? m[1] : ''; };
    /* the first of lang / dir that is not right, with a hint that names what is wrong */
    const arHint = c => {
      const w = [['lang', 'ar'], ['dir', 'rtl']].map(([n, v]) => [l14Attr(c, n, v), n, v]), bad = w.find(x => x[0] !== 'ok');
      if (!bad) return '';
      if (bad[0] !== 'none') return l14AttrHint(...bad);
      const a = bad[1] + '="' + bad[2] + '"';
      return w.some(x => x[0] === 'ok') ? L('أضف `' + a + '` أيضاً داخل `<html>`، بمسافة قبلها.', 'Also add `' + a + '` inside `<html>`, with a space before it.')
        : L('صفحتك عربية: داخل `<html>` اكتب `lang="ar" dir="rtl"`', 'Your page is Arabic: inside `<html>` type `lang="ar" dir="rtl"`');
    };
    const ed = codeEditor({ start: '', file: 'site/about.html', keys: ['DOCTYPE', 'html', 'head', 'meta', 'charset', 'utf-8', 'title', 'body', '-'],
      goals: [
        { t: L('الهيكل كاملاً', 'The whole skeleton'), ok: (d, c) => !l14Skel(c), hint: (d, c) => l14Skel(c) },
        { t: L('صفحة عربية: `lang="ar"` و `dir="rtl"`', 'An Arabic page: `lang="ar"` and `dir="rtl"`'), ok: (d, c) => !arHint(c), hint: (d, c) => arHint(c) },
        { t: L('عنوان `<h1>` عن موضوعك', 'An `<h1>` heading about your topic'), ok: d => l14Txt(d, 'body h1').length >= 2, hint: L('داخل `<body>` اكتب عنواناً: `<h1>` ثم اسم موضوعك ثم `</h1>`', 'Inside `<body>` write a heading: `<h1>`, your topic’s name, then `</h1>`') },
        { t: L('فقرة `<p>` واحدة على الأقل', 'At least one `<p>` paragraph'), ok: d => l14Txt(d, 'body p').length >= 3, hint: L('تحت العنوان اكتب فقرة: `<p>` ثم جملة ثم `</p>`', 'Under the heading write a paragraph: `<p>`, a sentence, then `</p>`') },
        { t: L('كل عنصر في مكانه داخل `<body>`', 'Every element in its place inside `<body>`'), ok: (d, c) => !l14Place(c, d), hint: (d, c) => l14Place(c, d) },
        { t: L('تعليق: من كتبها ومتى', 'A comment: who wrote it and when'), ok: (d, c) => /[0-9٠-٩]/.test(note(c)) && note(c).replace(/[\s\d٠-٩.,:/-]/g, '').length >= 3,
          hint: L('وقّع صفحتك بتعليق فيه اسمك والتاريخ: `<!--` … `-->`', 'Sign your page with a comment holding your name and the date: `<!--` … `-->`') },
        { t: L('كل وسم فُتح أُغلق، بالترتيب', 'Every tag that opens is closed, in order'), ok: (d, c) => !l14Closed(c), hint: (d, c) => l14Closed(c) },
      ],
      onPass: e => {
        const t = timer.stop();
        ckSay(e.msg, L(`صفحة عربية كاملة، من صندوق فارغ، وحدك، في ${ckTime(t)}. أنت الآن تكتب HTML.`, `A whole Arabic page, from an empty box, on your own, in ${ckTime(t)}. You write HTML now.`), 'gold');
        Snd.play('win'); FX.confetti(90);
        ctx.done(e.el);
      } });
    root.append(h('div', { class: 'row' }, timer.el), ed.el);
    timer.start();
    extras(root, ['arHtml']);
  } });

/* ===== 15 · dictionary, 16 · teach-back, 17 · finale ===== */
/* the descriptions are plain text in a right-to-left block, so code goes in `…` and l14I isolates it */
dictStation({ title: ['اثنتا عشرة كلمة صارت لك', 'Twelve words are now yours'], terms: [
  ['HTML', 'لغة بناء هيكل الصفحة', 'بها تكتب هيكل كل صفحة ويب', 'The language every web page’s structure is written in'],
  ['tag', 'وسم', 'كلمة بين `<` و `>` مثل `<h1>`', 'A word between `<` and `>`, like `<h1>`'],
  ['element', 'عنصر', 'وسم الفتح + المحتوى + وسم الإغلاق', 'Opening tag + content + closing tag'],
  ['opening and closing tag', 'وسم الفتح ووسم الإغلاق', '`<p>` يفتح، و `</p>` يغلق وفيه شرطة `/`', '`<p>` opens; `</p>` closes and has a slash `/`'],
  ['heading', 'عنوان', 'من `<h1>` الأكبر إلى `<h6>` الأصغر', 'From `<h1>`, the biggest, to `<h6>`, the smallest'],
  ['paragraph', 'فقرة', 'نص عادي داخل `<p>`', 'Plain text inside `<p>`'],
  ['attribute', 'خاصية داخل الوسم', 'مثل `dir="rtl"` داخل وسم الفتح', 'Like `dir="rtl"` inside the opening tag'],
  ['comment', 'تعليق لا يراه الزائر', '`<!-- … -->` يظهر في المصدر فقط', '`<!-- … -->` shows only in the source'],
  ['source code', 'الشيفرة المصدرية', 'النص الذي كُتبت به الصفحة', 'The text the page was written in'],
  ['front end', 'الواجهة الأمامية', 'ما يراه الزائر في المتصفح: HTML و CSS و JavaScript', 'What the visitor sees in the browser: HTML, CSS, JavaScript'],
  ['back end', 'الواجهة الخلفية', 'ما يعمل على الخادم: PHP وقاعدة البيانات', 'What runs on the server: PHP and the database'],
  ['full-stack', 'مطوّر شامل', 'يعمل في الواجهتين الأمامية والخلفية', 'Works on both the front end and the back end'],
].map(t => t.map(ckIso)) });

teachStation({
  qs: [
    [['ما الفرق بين وسم الفتح `<h1>` ووسم الإغلاق `</h1>`؟ وماذا حدث حين حذفت `</h1>`؟', 'What is the difference between the opening tag `<h1>` and the closing tag `</h1>`? And what happened when you deleted `</h1>`?'],
      ['وسم الإغلاق فيه شرطة مائلة `/` قبل اسمه. حين حذفته لم يعرف المتصفح أين ينتهي العنوان، فصار كل ما بعده كبيراً وعريضاً، ولم تظهر أي رسالة خطأ.', 'The closing tag has a slash `/` before its name. When I deleted it, the browser did not know where the heading ends, so everything after it became big and bold, and no error message appeared.']],
    [['ما أجزاء هيكل الصفحة؟ وأين نكتب ما يراه الزائر؟', 'What are the parts of a page’s skeleton? And where do we write what the visitor sees?'],
      ['`<!DOCTYPE html>` أولاً، ثم `<html>` وبداخله `<head>` (فيه `<meta charset="utf-8">` و `<title>`) ثم `<body>`. كل ما يراه الزائر يُكتب داخل `<body>`.', '`<!DOCTYPE html>` first, then `<html>`, and inside it `<head>` (with `<meta charset="utf-8">` and `<title>`), then `<body>`. Everything the visitor sees is written inside `<body>`.']],
  ],
  sents: ['HTML is the skeleton of a web page.', 'The body holds what the visitor sees.', 'I wrote my first web page.'],
});

finaleStation({
  title: ['أول صفحة لك صارت حقيقية يا مازن', 'Your first page is real, Mazen'],
  shape: ['هذه كوكبة اليوم: صفحة ويب 📄 بعنوان وأسطر، مثل أول صفحة كتبتها بيدك.', 'This is today’s constellation: a web page 📄 with a heading and lines, like the first page you wrote yourself.'],
  certK: ['✦ الدرس الرابع عشر: الهيكل ✦', '✦ Lesson fourteen: the skeleton ✦'],
  cert: ['رأى ما خلف المواقع، وكتب هيكل صفحة HTML بيده، وصنع صفحة عربية عن موضوعه، وكسر صفحة النادي ثم أصلحها.', 'looked behind websites, typed an HTML page skeleton himself, made an Arabic page about his topic, and broke the club page then fixed it.'],
  badges: () => (S.speed.length ? ['⏱ ' + L('رقمه القياسي للهيكل: ', 'Skeleton record: ') + ckTime(Math.min(...S.speed))] : []),
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن: 13 منها تُصحَّح فوراً وترى درجتك الآلية من 21، وآخر سؤالين يصحّحهما الأستاذ.', '15 questions you solve on Mazen’s platform: 13 are marked at once and you see your automatic score out of 21; the teacher marks the last two.']],
    ['💡', ['صفحة facts.html', 'The page facts.html'], ['اكتب في السؤال 14 كود صفحة `facts.html`: عنوان `<h1>` «5 أشياء لا تعرفها عن…» موضوعك، ثم خمس فقرات `<p>`، في كل فقرة معلومة. لا تنسَ وسم الإغلاق لكل عنصر.', 'In question 14, type the code of the page `facts.html`: an `<h1>` heading “5 things you did not know about…” your topic, then five `<p>` paragraphs, one fact in each. Do not forget the closing tag of every element.']],
    ['✏️', ['الهيكل · على ورقة', 'The skeleton · on paper'], ['من الذاكرة: اكتب هيكل الصفحة كاملاً بخط يدك على ورقة، من `<!DOCTYPE html>` إلى `</html>`. صوّر الورقة وارفع الصورة في السؤال الأخير.', 'From memory: write the whole page skeleton by hand on a sheet of paper, from `<!DOCTYPE html>` to `</html>`. Photograph the sheet and upload it in the last question.']],
  ],
  next: ['في المرة القادمة: القوائم والروابط والصور.', 'Next time: lists, links and pictures.'],
  notes: [
    ['نجمة الدرس 14 على المنصة: يكتب هيكلاً يعمل من الذاكرة في أقل من دقيقتين. على الجوال أبطأ: احكم أنت، وانظر إلى رقمه القياسي في السباق.', 'Star 14 on the platform: he types a working skeleton from memory in under two minutes. A phone is slower: you judge, and look at his race record.'],
    ['جرّة الأخطاء: يفتح ملاحظة في جواله اسمها `bug-jar`، وينقل إليها المدخل الأول بأسطره الثلاثة.', 'The Bug Jar: he opens a note on his phone called bug-jar and copies the first entry into it, all three lines.'],
    ['ذكّره بالورقة: يكتب الهيكل من الذاكرة، ويرفع صورته في السؤال الأخير من الواجب.', 'Remind him of the paper task: he writes the skeleton from memory and uploads a photo in the last homework question.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس 15.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 15.'],
  ],
});

/* presenter notes are plain text: isolate the code written between backticks in every note of this lesson */
SCENES.forEach(s => { if (s.notes) s.notes = l14N(s.notes); });
