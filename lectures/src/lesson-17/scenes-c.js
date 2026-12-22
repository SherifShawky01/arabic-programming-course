/* ===== 10 · the Tab test: the contact form with the keyboard only ===== */
SCENES.push({ id: 'tab', star: true, name: ['اختبار Tab', 'The Tab test'], mins: 9,
  notes: l17Notes([
    ['كثير من المكفوفين، ومن لا يستطيع تحريك يده جيداً، لا يستعملون الفأرة. زر Tab ينقلهم من رابط أو حقل أو زر إلى التالي، و Shift+Tab يرجعهم، و Enter يضغط الزر.', 'Many blind people, and people who cannot move their hands well, do not use a mouse. Tab moves them from one link, box or button to the next, Shift+Tab moves back, and Enter presses a button.'],
    ['زر «إرسال» هنا مكتوب بالوسم `<div>`، ومرسوم ليشبه الزر. العين تراه زراً، لكن لوحة المفاتيح لا تصل إليه أبداً. الإصلاح: الوسم الحقيقي `<button>`.', 'The “Send” button here is written with a `<div>`, drawn to look like a button. The eye sees a button, but the keyboard never reaches it. The fix: the real tag, `<button>`.'],
    ['لاحظ سطر قارئ الشاشة تحت الشاشة: كل حقل يُقرأ بتسميته (label). لهذا تسمية لكل حقل.', 'Notice the screen reader line under the screen: every box is read with its label. That is why every box gets a label.'],
    ['على الكمبيوتر يجرّب الاختبار نفسه على نموذج الدرس 16: يضغط على الصفحة، ثم Tab حتى آخرها، ولا يلمس الفأرة.', 'On a computer he tries the same test on his lesson 16 form: click the page, then Tab to the end, never touching the mouse.'],
  ]),
  render(root, ctx) {
    head(root, this, L('اختبار Tab: بلا فأرة', 'The Tab test: no mouse'),
      [L('بعض الناس لا يستعملون الفأرة أبداً. يستعملون ', 'Some people never use a mouse. They use '), l17Term('التنقّل بلوحة المفاتيح فقط', 'keyboard navigation'), L(': زر Tab ينقلهم من رابط أو حقل أو زر إلى التالي.', ': the Tab key moves them from one link, box or button to the next.')]);
    const SEND = L('إرسال', 'Send'), C = L('، ', ', ');
    const FORM0 = ['<form>', '<label for="name">' + L('الاسم', 'Name') + '</label>', '<input id="name" type="text" required>', '<label for="email">' + L('البريد الإلكتروني', 'Email') + '</label>', '<input id="email" type="email" required>',
      '<label for="msg">' + L('رسالتك', 'Your message') + '</label>', '<textarea id="msg"></textarea>', '<div class="send">' + SEND + '</div>', '</form>'].join('\n');
    const SAMPLE = { name: L('مازن', 'Mazen'), email: 'mazen@example.com', msg: L('متى المباراة القادمة؟', 'When is the next match?') };
    let stops = [], fi = -1, phase = 1, vals = {};
    const url = h('div', { class: 'l17-lap-url' }, 'alsuqur.example/contact.html'), page = h('div', { class: 'l17-lap-page' });
    const lap = h('div', { class: 'l17-lap' }, h('div', { class: 'l17-lap-top' }, url, h('span', { class: 'l17-nomouse' }, '🖱️🚫')), page);
    const sr = h('p', { class: 'l17-srline' }), ask = h('p', { class: 'mission l17-step' }), msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const paint = () => {
      lap.querySelectorAll('.l17-focus').forEach(x => x.classList.remove('l17-focus'));
      stops.forEach(s => { if (s.kind === 'box') s.el.textContent = vals[s.key] || ''; });
      const s = stops[fi];
      if (s) s.el.classList.add('l17-focus');
      sr.replaceChildren(h('i', {}, '🔊 '), s ? '«' + s.say + '»' : L('(التركيز في أول الصفحة)', '(the focus is at the top of the page)'));
    };
    /* the drawn laptop shows the form from the code: boxes and real buttons are Tab stops; a <div> is only drawn, never a stop */
    const build = doc => {
      const form = doc.querySelector('form') || doc.body, kids = [];
      stops = []; fi = -1; vals = {};
      for (const x of form.children) {
        const tag = x.tagName.toLowerCase(), txt = x.textContent.trim();
        if (tag === 'label') kids.push(h('div', { class: 'l17-flab' }, txt));
        else if (tag === 'input' || tag === 'textarea' || tag === 'select') {
          const lab = x.id ? [...form.querySelectorAll('label')].find(l => l.getAttribute('for') === x.id) : null, req = x.hasAttribute('required');
          const box = h('div', { class: 'l17-fbox' + (tag === 'textarea' ? ' l17-farea' : '') });
          kids.push(box);
          stops.push({ el: box, kind: 'box', key: x.id, req, say: (lab ? lab.textContent.trim() + C : '') + L('حقل تحرير', 'edit text') + (req ? C + L('إلزامي', 'required') : '') });
        } else if (tag === 'button') { const b = h('div', { class: 'l17-fbtn' }, txt); kids.push(b); stops.push({ el: b, kind: 'btn', say: txt + C + L('زر', 'button') }); }
        else if (txt) kids.push(h('div', { class: tag === 'div' ? 'l17-fbtn' : '' }, txt));
      }
      stops.push({ el: url, kind: 'bar', say: L('شريط العنوان', 'Address bar') });
      page.replaceChildren(...kids);
      paint();
    };
    const q1 = () => {
      card.hidden = false;
      runQuiz(ctx, card, msg, [{ q: L('مررت بالنموذج كله حتى شريط العنوان. أيّ جزء لم تصل إليه بزر Tab أبداً؟', 'You went through the whole form, up to the address bar. Which part did Tab never reach?'),
        opts: [[L('زر «إرسال»', 'The “Send” button'), true], [L('حقل الاسم', 'The name box'), false], [L('حقل الرسالة', 'The message box'), false]],
        ok: L('صحيح! العين تراه زراً، لكنه ليس زراً حقيقياً، فلوحة المفاتيح تتخطاه. من لا يستعمل الفأرة لا يستطيع الإرسال أبداً.', 'Correct! The eye sees a button, but it is not a real one, so the keyboard skips it. Someone without a mouse can never send.'),
        no: L('اضغط Tab مرة أخرى وراقب الإطار الذهبي: على أيّ جزء لم يقف أبداً؟', 'Press Tab again and watch the gold frame: which part did it never stop on?') }], () => {
        phase = 2; card.hidden = true; edWrap.hidden = false;
        ask.replaceChildren(...rich(L('أصلح الكود: «إرسال» مكتوب بالوسم `<div>`، وهذا ليس زراً. المؤشر ينتظرك بعد `<div`: امسح `div` واكتب `button`. ثم في آخر السطر غيّر `</div>` إلى `</button>`، وشغّل.', 'Fix the code: “Send” is written with a `<div>`, and that is not a button. The cursor waits after `<div`: delete `div` and type `button`. Then at the end of the line change `</div>` to `</button>`, and run.')));
        l17Later(ctx, () => l17Show(edWrap), 300);
      });
      l17Show(card);
    };
    const kTab = h('button', { class: 'l17-k', type: 'button', onclick: () => {
      if (phase === 4) return;
      fi = (fi + 1) % stops.length; Snd.play('step'); paint();
      if (phase === 1 && stops[fi].kind === 'bar' && card.hidden) { phase = 1.5; say(msg, L('وصلت إلى شريط العنوان، خارج الصفحة. هل مررت بكل شيء؟', 'You reached the address bar, outside the page. Did you pass everything?'), 'gold'); q1(); }
    } }, '⇥ Tab');
    const kType = h('button', { class: 'l17-k', type: 'button', onclick: () => {
      if (phase === 4) return;
      const s = stops[fi];
      if (!s || s.kind !== 'box') { Snd.play('bad'); say(msg, L('الكتابة تكون في حقل. انتقل بـ Tab إلى حقل أولاً.', 'Typing goes into a box. Tab to a box first.'), 'no'); return; }
      vals[s.key] = SAMPLE[s.key] || L('نص', 'text'); Snd.play('click'); paint(); msg.textContent = '';
    } }, '⌨️ ' + L('اكتب', 'Type'));
    const kEnter = h('button', { class: 'l17-k', type: 'button', onclick: () => {
      if (phase === 4) return;
      const s = stops[fi];
      if (!s || s.kind !== 'btn') { Snd.play('bad'); say(msg, L('في هذا الاختبار نضغط «إرسال» نفسه: انتقل إليه بـ Tab أولاً، ثم Enter.', 'In this test we press “Send” itself: Tab to it first, then Enter.'), 'no'); return; }
      const empty = stops.find(x => x.kind === 'box' && x.req && !vals[x.key]);
      if (empty) { fi = stops.indexOf(empty); paint(); Snd.play('bad'); say(msg, L('المتصفح أوقف الإرسال: «يُرجى ملء هذا الحقل.» الحقل إلزامي (required)، والتركيز قفز إليه.', 'The browser stopped the sending: “Please fill out this field.” The box is required, and the focus jumped to it.'), 'no'); return; }
      if (stops.some(x => x.kind === 'box' && !vals[x.key])) { Snd.play('bad'); say(msg, L('اكتب رسالتك أيضاً: انتقل إلى حقلها، ثم ⌨️ اكتب.', 'Write your message too: Tab to its box, then ⌨️ Type.'), 'no'); return; }
      phase = 4; Snd.play('win');
      page.replaceChildren(h('div', { class: 'l17-sent' }, '✓ ' + L('وصلت رسالتك!', 'Your message arrived!')));
      sr.replaceChildren(h('i', {}, '🔊 '), '«' + L('أُرسلت الرسالة', 'Message sent') + '»');
      say(msg, L('أرسلت النموذج بلوحة المفاتيح فقط، بلا فأرة. نموذجك نجح في اختبار Tab!', 'You sent the form with the keyboard only, no mouse. Your form passed the Tab test!'), 'gold');
      ctx.done(lap);
    } }, '↵ Enter');
    const sendBtns = d => [...d.querySelectorAll('body button')].filter(b => b.textContent.trim() === SEND);
    const ed = l17Editor({ start: FORM0, file: 'site/contact.html', keys: ['button'], caret: ' class="send">',
      goals: [
        { t: L('زر حقيقي: `<button>`', 'A real button: `<button>`'), ok: d => sendBtns(d).some(b => b.closest('form') && b.type === 'submit'),
          hint: d => {
            const b = sendBtns(d)[0];
            if (b && !b.closest('form')) return L('الزر خارج النموذج، فلا يرسله. ضعه داخل النموذج، قبل `</form>`.', 'The button is outside the form, so it cannot send it. Put it inside the form, before `</form>`.');
            if (b) return L('احذف `type="button"`: زر النموذج يرسل حين يُترك نوعه كما هو (submit).', 'Delete `type="button"`: a form button sends when its type is left as it is (submit).');
            if (d.querySelector('form button')) return L('على الزر كلمة «إرسال» وحدها: `<button class="send">إرسال</button>`', 'The button says “Send” and nothing else: `<button class="send">Send</button>`');
            if (![...d.querySelectorAll('div')].some(x => x.textContent.trim() === SEND)) return L('في هذا الدرس نستعمل الوسم `<button>`: `<button class="send">إرسال</button>`', 'In this lesson we use the `<button>` tag: `<button class="send">Send</button>`');
            return L('`<div>` ليس زراً، فلوحة المفاتيح تتخطاه. غيّر `div` إلى `button` في وسم الفتح وفي وسم الإغلاق: `<button class="send">إرسال</button>`', 'A `<div>` is not a button, so the keyboard skips it. Change `div` to `button` in the opening and the closing tag: `<button class="send">Send</button>`');
          } },
        { t: L('لا `<div>` يتظاهر بأنه زر', 'No `<div>` pretending to be a button'), ok: d => ![...d.querySelectorAll('div')].some(x => x.textContent.trim() === SEND),
          hint: L('ما زال `<div class="send">` في الكود. غيّره إلى `<button class="send">`.', '`<div class="send">` is still in the code. Change it to `<button class="send">`.') },
        l17ClosedGoal(),
      ],
      check: d => ([...d.querySelectorAll('form input, form textarea')].every(x => x.id && [...d.querySelectorAll('label')].some(l => l.getAttribute('for') === x.id))
        ? { ok: true } : { hint: L('لا تغيّر التسميات: كل `<label for="…">` يساوي `id` حقله. اضغط «↶ تراجع».', 'Do not change the labels: each `<label for="…">` equals its box’s `id`. Tap “↶ Undo”.') }),
      pass: L('زر حقيقي! انظر إلى الشاشة فوق، وأعد اختبار Tab.', 'A real button! Look at the screen above, and do the Tab test again.'),
      onRun: res => { if (phase < 4) { build(res.doc); l17Later(ctx, () => l17Show(lap), 200); } },
      onPass: () => {
        phase = 3;
        ask.replaceChildren(...rich(L('اختبار Tab من جديد: انتقل إلى كل حقل بـ ⇥ Tab واضغط ⌨️ اكتب، ثم انتقل إلى «إرسال» واضغط ↵ Enter.', 'The Tab test again: Tab to each box with ⇥ Tab and press ⌨️ Type, then Tab to “Send” and press ↵ Enter.')));
      } });
    const edWrap = h('div', { class: 'l17-nopv', hidden: true }, ed.el);
    ask.textContent = L('اضغط ⇥ Tab مرة بعد مرة، وراقب الإطار الذهبي: هل يصل إلى «إرسال»؟', 'Press ⇥ Tab again and again, and watch the gold frame: does it reach “Send”?');
    build(new DOMParser().parseFromString(FORM0, 'text/html'));
    root.append(ask, lap, h('div', { class: 'l17-keys' }, kTab, kType, kEnter), sr, msg, card, edWrap);
  } });

/* ===== 11 · the page checker: six habits of a page for everyone ===== */
SCENES.push({ id: 'habits', star: true, name: ['فاحص الصفحة', 'Page checker'], mins: 8,
  notes: [
    ['هذا فاحص مرسوم يشبه أدوات الفحص الحقيقية (مثل Lighthouse في متصفح Chrome على الكمبيوتر). يجد المشكلة، ومازن يختار الإصلاح.', 'This is a drawn checker, like the real checking tools (such as Lighthouse in the Chrome browser on a computer). It finds the problem; Mazen picks the fix.'],
    ['العادات الأربع من الخطة: نص بديل يقول شيئاً، نص رابط يقول أين يذهب، عناوين بالترتيب، تسمية لكل حقل. ومعها اثنتان من إرشادات WCAG العالمية: لغة الصفحة، وتباين الألوان.', 'The four habits from the plan: alt text that says something, link text that says where it goes, headings in order, a label for every box. Plus two from the worldwide WCAG guidelines: the page’s language, and colour contrast.'],
    ['لكل خطأ تلميح يشرح السبب. لا تجب عنه: دعه يقرأ التلميح بصوته ويختار من جديد.', 'Every wrong choice gets a hint with the reason. Do not answer for him: let him read the hint aloud and choose again.'],
  ],
  render(root, ctx) {
    head(root, this, L('فاحص الصفحة: ست مشكلات', 'The page checker: six problems'), L('الفاحص وجد في صفحة النادي ست مشكلات تمنع بعض الناس من استعمالها. أصلحها واحدة واحدة.', 'The checker found six problems in the club’s page that stop some people from using it. Fix them one by one.'));
    const sw = (col, txt) => h('div', { class: 'l17-swatch', style: 'color:' + col }, txt);
    const P = [
      { t: ['صورة بلا نص بديل (alt)', 'A picture with no alt text'], bad: () => [h('img', { class: 'l17-thumb', src: L17_PIC.stadium, alt: '' }), ckCode('<img src="stadium.jpg">')],
        good: () => ckCode('<img src="stadium.jpg" alt="' + L('ملعب النادي في الليل، والجمهور يشجّع', 'The club’s stadium at night, with the crowd cheering') + '">'),
        q: ['قارئ الشاشة يقرأ: «صورة: stadium.jpg». أيّ نص بديل أفضل؟', 'The screen reader says: “Image: stadium.jpg”. Which alt text is best?'],
        opts: [[l17C('`alt="' + L('ملعب النادي في الليل، والجمهور يشجّع', 'The club’s stadium at night, with the crowd cheering') + '"`'), true],
          [l17C('`alt="' + L('صورة', 'picture') + '"`'), false, ['قارئ الشاشة يقول «صورة» من نفسه. صف ما في الصورة.', 'The screen reader already says “image”. Describe what is in the picture.']],
          [l17C('`alt="IMG_2041"`'), false, ['اسم ملف لا يعني شيئاً للكفيف. صف ما في الصورة.', 'A file name means nothing to a blind visitor. Describe what is in the picture.']]],
        ok: ['نعم: النص البديل يصف ما في الصورة، كأنك تحكيها لمن لا يراها.', 'Yes: alt text describes what is in the picture, as if you were telling someone who cannot see it.'] },
      { t: ['رابط يقول «اضغط هنا»', 'A link that says “click here”'], bad: () => ckCode('<a href="ranking.html">' + L('اضغط هنا', 'click here') + '</a>'),
        good: () => ckCode('<a href="ranking.html">' + L('ترتيب الدوري كاملًا', 'the full league table') + '</a>'),
        q: ['قارئ الشاشة يقرأ: «رابط: اضغط هنا». أيّ نص يقول أين يذهب الرابط؟', 'The screen reader says: “Link: click here”. Which text says where the link goes?'],
        opts: [[L('ترتيب الدوري كاملًا', 'The full league table'), true],
          [L('هنا', 'Here'), false, ['الكفيف كثيراً ما يسمع قائمة الروابط وحدها. هل تعرف من «هنا» أين يذهب الرابط؟', 'Blind visitors often listen to the list of links on its own. Does “here” tell you where the link goes?']],
          [L('رابط', 'Link'), false, ['القارئ يقول «رابط» من نفسه. اكتب أين يذهب.', 'The screen reader already says “link”. Write where it goes.']]],
        ok: ['صحيح: نص الرابط يقول أين يذهب، حتى لو سُمع وحده.', 'Correct: the link text says where it goes, even when it is heard on its own.'] },
      { t: ['العناوين تقفز من h1 إلى h3', 'The headings jump from h1 to h3'], bad: () => ckCode('<h1>' + l17Club() + '</h1>\n<h3>' + L('المباراة القادمة', 'The next match') + '</h3>'),
        good: () => ckCode('<h1>' + l17Club() + '</h1>\n<h2>' + L('المباراة القادمة', 'The next match') + '</h2>'),
        q: ['الكفيف يتنقّل في الصفحة بعناوينها، مثل فهرس الكتاب. بعد h1 يأتي…', 'Blind visitors move around a page by its headings, like a book’s contents. After h1 comes…'],
        opts: [[l17C('`<h2>`'), true], [l17C('`<h4>`'), false, ['العادة الجيدة: العناوين تنزل درجة درجة، بلا قفز فوق رقم.', 'The good habit: headings go down one step at a time, never jumping over a number.']],
          [l17C('`<h1>` ' + L('مرة ثانية', 'again')), false, ['العادة الجيدة: عنوان h1 واحد في الصفحة، هو اسمها الكبير.', 'The good habit: one h1 per page, its big name.']]],
        ok: ['نعم: h1 ثم h2 ثم h3، بالترتيب، بلا قفز.', 'Yes: h1, then h2, then h3, in order, with no jumps.'] },
      { t: ['حقل بلا تسمية (label)', 'A box with no label'], bad: () => ckCode('<input id="email" type="email">'),
        good: () => ckCode('<label for="email">' + L('البريد الإلكتروني', 'Email') + '</label>\n<input id="email" type="email">'),
        q: ['قارئ الشاشة يقرأ: «حقل تحرير» فقط. ما الإصلاح؟', 'The screen reader only says: “edit text”. What is the fix?'],
        opts: [[l17C('`<label for="email">' + L('البريد الإلكتروني', 'Email') + '</label>`'), true],
          [L('نص إرشادي (placeholder) مكان التسمية', 'A placeholder instead of a label'), false, ['النص الإرشادي يختفي حين تبدأ الكتابة، ولا يغني عن التسمية.', 'The placeholder disappears when you start typing, and it is no replacement for a label.']],
          [l17C('`<b>' + L('البريد', 'Email') + '</b>` ' + L('قبل الحقل', 'before the box')), false, ['كلام عريض لا يرتبط بالحقل. التسمية `<label>` بخاصية `for` هي التي ترتبط به.', 'Bold words are not linked to the box. A `<label>` with `for` is what links to it.']]],
        ok: ['صحيح: الآن يسمع «البريد الإلكتروني، حقل تحرير». تسمية لكل حقل.', 'Correct: now he hears “Email, edit text”. A label for every box.'] },
      { t: ['الصفحة لا تقول لغتها', 'The page does not say its language'], bad: () => ckCode(L('<html dir="rtl">', '<html>')), good: () => ckCode(L('<html lang="ar" dir="rtl">', '<html lang="en">')),
        q: ['قارئ الشاشة يختار صوته ونطقه من لغة الصفحة. ماذا ينقص؟', 'A screen reader picks its voice and pronunciation from the page’s language. What is missing?'],
        opts: [[l17C(L('`lang="ar"`', '`lang="en"`')), true], [l17C(L('`dir="ltr"`', '`dir="rtl"`')), false, ['dir للاتجاه فقط، لا للغة.', 'dir is only for the direction, not the language.']],
          [l17C(L('`title="ar"`', '`title="en"`')), false, ['الخاصية التي تقول اللغة اسمها lang، من الكلمة language.', 'The attribute that says the language is called lang, from the word language.']]],
        ok: ['نعم. بدون lang قد يقرأ القارئ الكلام العربي بصوت لغة أخرى، فلا يُفهم.', 'Yes. Without lang a screen reader may read the words in another language’s voice, and nobody understands them.'] },
      { t: ['كلام رمادي فاتح على أبيض', 'Light grey text on white'], bad: () => sw('#c4c4c4', L('المباراة يوم الجمعة، الساعة 8 مساءً', 'The match is on Friday at 8 pm')),
        good: () => sw('#333333', L('المباراة يوم الجمعة، الساعة 8 مساءً', 'The match is on Friday at 8 pm')),
        q: ['كثيرون لا يقرؤون هذا الكلام بسهولة، مثل كبار السن وضعاف البصر. ما الإصلاح؟', 'Many people cannot read this easily, such as older people and people with weak eyesight. What is the fix?'],
        opts: [[L('فرق كبير بين لون الكلام ولون الخلفية، مثل غامق على فاتح', 'A big difference between the text colour and the background, like dark on light'), true],
          [L('لون أفتح', 'A lighter colour'), false, ['كلما اقترب لون الكلام من لون الخلفية صعبت القراءة.', 'The closer the text colour is to the background, the harder it is to read.']],
          [L('خط أصغر', 'Smaller letters'), false, ['الخط الأصغر أصعب. المشكلة في اللونين.', 'Smaller letters are harder. The problem is the two colours.']]],
        ok: ['صحيح. هذا اسمه التباين (contrast). وإرشادات WCAG العالمية تطلب للكلام العادي تبايناً لا يقل عن 4.5 إلى 1.', 'Correct. This is called contrast. The worldwide WCAG guidelines ask for at least 4.5 to 1 for normal text.'] },
    ];
    let k = 0;
    const count = h('span', { class: 'chip l17-count' }), msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card l17-fix' });
    card.style.alignSelf = 'center';
    const rows = P.map(p => h('div', { class: 'l17-crow' }, h('i', {}, '❌'), h('span', {}, L(...p.t))));
    const paintCount = () => {
      const left = P.length - k;
      count.textContent = left ? '❌ ' + L(left === 1 ? 'مشكلة واحدة' : left === 2 ? 'مشكلتان' : `${left} مشكلات`, left === 1 ? '1 problem' : `${left} problems`) : '✅ ' + L('صفر مشكلات', 'Zero problems');
      rows.forEach((r, i) => r.classList.toggle('l17-cur', i === k));
    };
    const show = () => {
      if (!ctx.alive) return;
      paintCount();
      if (k >= P.length) {
        card.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L('الصفحة الآن للجميع', 'The page is now for everyone')));
        say(msg, L('ست عادات تجعل صفحتك للجميع: نص بديل، ونص رابط واضح، وعناوين بالترتيب، وتسمية لكل حقل، ولغة الصفحة، وتباين واضح.', 'Six habits make your page for everyone: alt text, clear link text, headings in order, a label for every box, the page’s language, and clear contrast.'), 'gold');
        Snd.play('win'); ctx.done(card); return;
      }
      const p = P[k], box = h('div', { class: 'opts' });
      shuffle(p.opts).forEach(o => box.append(h('button', { class: 'opt', type: 'button', onclick: e => {
        const b = e.currentTarget;
        if (box.dataset.locked) return;
        if (!o[1]) { replay(b, 'wrong'); Snd.play('bad'); say(msg, l17I(L(...o[2])), 'no'); return; }
        b.classList.add('right'); box.dataset.locked = 1; Snd.play('good');
        rows[k].classList.add('l17-fixed'); rows[k].firstChild.textContent = '✅';
        card.replaceChildren(h('div', { class: 'kicker' }, '✅ ' + L('بعد الإصلاح', 'After the fix')), p.good());
        say(msg, l17I(L(...p.ok)), 'ok');
        k++; l17Later(ctx, show, 2000);
      } }, o[0])));
      card.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + P.length + ' · ' + L(...p.t)), ...[].concat(p.bad()), h('p', { class: 'q-text' }, L(...p.q)), box);
      replay(card, 'flip');
    };
    root.append(h('div', { class: 'l17-chk' }, h('div', { class: 'l17-chk-top' }, h('b', {}, '🔍 ' + L('فاحص الصفحة', 'Page checker')), count), h('div', { class: 'l17-crows' }, rows)), card, msg);
    show();
  } });

/* ===== 12 · ⭐ a meta description, and the headings in order ===== */
const l17HeadsBad = d => {
  const hs = [...(d.body ? d.body.querySelectorAll('h1,h2,h3,h4,h5,h6') : [])].map(e => +e.tagName[1]);
  let prev = 0;
  return hs.map(n => { const bad = (!prev && n !== 1) || n > prev + 1 || (n === 1 && prev > 0); prev = n; return bad; });
};
SCENES.push({ id: 'meta', star: true, name: ['⭐ الوصف', '⭐ Description'], mins: 8,
  notes: l17Notes([
    ['`<meta name="description">` وسم معلومات في `<head>`: لا يظهر في الصفحة، لكن محرّك البحث كثيراً ما يعرضه سطرين تحت العنوان في نتائج البحث.', '`<meta name="description">` is an information tag in `<head>`: it does not show on the page, but a search engine often shows it as two lines under the title in its results.'],
    ['بدون وصف يختار محرّك البحث بنفسه كلاماً من الصفحة، وقد لا يكون أفضل ما فيها.', 'Without a description, the search engine picks some words from the page by itself, and they may not be the best ones.'],
    ['ترتيب العناوين عادة جيدة: h1 واحد، ثم h2، ثم h3، بلا قفز. هذه محطة ⭐ (تحدٍّ إضافي): في البيت يضع وصفاً مختلفاً في كل صفحة من موقعه.', 'Heading order is a good habit: one h1, then h2, then h3, with no jumps. This is a ⭐ stretch station: at home he puts a different description on every page of his site.'],
  ]),
  render(root, ctx) {
    head(root, this, L('كيف تظهر صفحتك في البحث؟', 'How does your page look in a search?'),
      [l17Term('وسم معلومات عن الصفحة', 'meta tag'), h('span', {}, rich(L(': الوسم `<meta name="description">` يحمل وصف صفحتك لمحرّك البحث. أضفه، وأصلح ترتيب العناوين.', ': the `<meta name="description">` tag holds your page’s description for search engines. Add it, and fix the heading order.')))]);
    const NEXT = L('المباراة القادمة', 'The next match'), NEWS = L('آخر الأخبار', 'Latest news'), TITLE = '<title>' + l17Club() + '</title>';
    const start = ['<!DOCTYPE html>', L('<html lang="ar" dir="rtl">', '<html lang="en">'), '<head>', '<meta charset="utf-8">', TITLE, '</head>', '<body>', '<h1>' + l17Club() + '</h1>',
      '<h3>' + NEXT + '</h3>', '<p>' + L('الجمعة في بريدة، الساعة 8 مساءً.', 'Friday in Buraydah, at 8 pm.') + '</p>', '<h2>' + NEWS + '</h2>', '<p>' + L('فاز فريقنا أمس 2-1.', 'Our team won 2-1 yesterday.') + '</p>', '</body>', '</html>'].join('\n');
    const WANT = [[1, l17Club()], [2, NEXT], [2, NEWS]];
    const hds = d => [...d.querySelectorAll('body h1, body h2, body h3, body h4, body h5, body h6')];
    const serp = h('div', { class: 'l17-serp' }), outline = h('div', { class: 'l17-outline' });
    const descOf = d => { const m = d.head && d.head.querySelector('meta[name="description" i]'); return m ? (m.getAttribute('content') || '').trim() : ''; };
    /* the raw tag must carry its quote marks ("…" or '…'): the parsed doc would accept them missing */
    const dTag = c => (String(c).match(/<meta\b[^>]*description[^>]*>/i) || [''])[0];
    const quoted = c => /\sname\s*=\s*(["'])description\1/i.test(dTag(c)) && /\scontent\s*=\s*(?:"[^"]*"|'[^']*')/i.test(dTag(c));
    /* the raw code, too: a description typed between </head> and <body> is moved into <head> by the parser, but it is outside */
    const inHead = c => /<meta\b[^>]*description/i.test((String(c).match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i) || ['', ''])[1]);
    const paint = d => {
      const desc = descOf(d), first = ((d.body && d.body.querySelector('p')) || {}).textContent || '';
      serp.replaceChildren(h('div', { class: 'l17-serp-q' }, '🔍 ' + L('نادي الصقور بريدة', 'falcons club buraydah')),
        h('div', { class: 'l17-serp-r' }, h('small', {}, 'alsuqur.example'), h('b', {}, l17Txt(d, 'title') || 'alsuqur.example'),
          h('p', { class: desc ? '' : 'l17-auto' }, desc || first.trim()),
          desc ? null : h('em', {}, L('⚠️ لا وصف: محرّك البحث أخذ سطراً من الصفحة كما وجده.', '⚠️ No description: the search engine took a line from the page as it found it.'))));
      const hs = hds(d), bad = l17HeadsBad(d);
      outline.replaceChildren(h('div', { class: 'l17-ol-k' }, '📑 ' + L('ترتيب العناوين', 'Heading order')),
        ...hs.map((e, i) => { const n = +e.tagName[1]; return h('div', { class: 'l17-ol' + (bad[i] ? ' l17-bad' : ''), style: 'margin-inline-start:' + (n - 1) * 16 + 'px' }, h('b', {}, 'h' + n), h('span', {}, e.textContent.trim()), bad[i] ? h('i', {}, '⚠️') : null); }));
    };
    const ed = l17Editor({ start, file: 'site/index.html', keys: ['meta', l17AttKey('name'), 'description', l17AttKey('content')], caret: '\n' + TITLE,
      goals: [
        l17SpaceGoal(),
        { t: L('وصف للبحث: `<meta name="description">`', 'A description for search: `<meta name="description">`'), ok: (d, c) => descOf(d).length >= 10 && quoted(c) && inHead(c),
          hint: (d, c) => (d.body && d.body.querySelector('meta[name="description" i]') ? L('الوصف في المكان الخطأ: ضعه داخل `<head>`، تحت `<meta charset="utf-8">`.', 'The description is in the wrong place: put it inside `<head>`, under `<meta charset="utf-8">`.')
            : descOf(d) && !inHead(c) ? L('الوصف خارج `<head>`: انقله إلى ما بين `<head>` و `</head>`، تحت `<meta charset="utf-8">`.', 'The description is outside `<head>`: move it between `<head>` and `</head>`, under `<meta charset="utf-8">`.')
            : /<meta/i.test(l17Txt(d, 'title')) ? L('كتبت الوصف داخل `<title>`. ضعه في سطر وحده، تحت `<meta charset="utf-8">`.', 'You typed the description inside `<title>`. Put it on its own line, under `<meta charset="utf-8">`.')
            : descOf(d) && quoted(c) ? L('الوصف قصير جداً: جملة من 10 حروف على الأقل.', 'The description is too short: a sentence of at least 10 letters.')
            : /description/i.test(c) ? L('اكتبه كاملاً، والقيم بين علامتي تنصيص: `<meta name="description" content="جملة عن صفحتك">`', 'Write it in full, with the values between quote marks: `<meta name="description" content="a sentence about your page">`')
            : L('انظر إلى نتيجة البحث: لا وصف! المؤشر في آخر سطر `<meta charset="utf-8">`: ابدأ سطراً جديداً، واكتب `<meta name="description" content="جملة عن صفحتك">`', 'Look at the search result: no description! The cursor is at the end of the `<meta charset="utf-8">` line: start a new line, and write `<meta name="description" content="a sentence about your page">`')) },
        { t: L('العناوين بالترتيب: h1 ثم h2', 'Headings in order: h1, then h2'), ok: d => hds(d).length === 3 && hds(d).every((e, i) => +e.tagName[1] === WANT[i][0] && e.textContent.trim() === WANT[i][1]),
          hint: d => (d.querySelector('body h3') ? L('انظر إلى ترتيب العناوين: بعد `<h1>` جاء `<h3>`. غيّر `<h3>` و `</h3>` إلى `<h2>` و `</h2>`.', 'Look at the heading order: `<h3>` came straight after `<h1>`. Change `<h3>` and `</h3>` to `<h2>` and `</h2>`.')
            : L('أبقِ العناوين الثلاثة وكلامها كما هي، وغيّر الرقم فقط. اضغط «↶ تراجع».', 'Keep the three headings and their words as they are, and change only the number. Tap “↶ Undo”.')) },
        l17ClosedGoal(),
      ],
      onRun: res => paint(res.doc),
      pass: L('وصف في نتيجة البحث، وعناوين بالترتيب ✓', 'A description in the search result, and headings in order ✓'),
      onPass: e => {
        ckSay(e.msg, L('هكذا تظهر صفحتك في البحث، بكلامك أنت. وكل صفحة في موقعك تأخذ وصفها الخاص.', 'This is how your page shows in a search, in your own words. Every page of your site gets its own description.'), 'gold');
        ctx.done(e.el);
      } });
    paint(new DOMParser().parseFromString(start, 'text/html'));
    root.append(serp, outline, ed.el);
  } });

/* ===== 13 · alone: a media page from an empty body ===== */
SCENES.push({ id: 'alone', star: true, name: ['وحدك: الوسائط', 'Alone: media'], mins: 14,
  notes: l17Notes([
    ['هذه المحطة وحده: الأستاذ صامت. القائمة تحت الصندوق هي المطلوب، والتلميح الأحمر بعد «شغّل» هو المساعدة الوحيدة.', 'This station is his alone: you stay silent. The list under the box is the task, and the red hint after “Run” is the only help.'],
    ['نجمة المنصة: يضع فيديو ويضمّن خريطة وحده، ونموذجه نجح في اختبار Tab (محطة Tab).', 'The platform star: he adds a video and embeds a map on his own, and his form passed the Tab test (the Tab station).'],
    ['مفتاح «📋 لصق الخريطة» يلصق كود الخريطة المنسوخ، كما يحدث في الحقيقة. أما الفيديو والشكل فيكتبهما بنفسه، كلها بين `<h1>` و `</body>`.', 'The “📋 Paste the map” key pastes the copied map code, as happens in real life. The video and the figure he types himself, all between `<h1>` and `</body>`.'],
    ['بعد أن يكتمل: يصوّر الشاشة والمعاينة ظاهرة. هذه الصورة هي السؤال الأخير من واجبه.', 'When it is complete: he takes a screenshot with the preview showing. That picture is the last question of his homework.'],
  ]),
  render(root, ctx) {
    head(root, this, L('وحدك: صفحة الوسائط', 'Alone: a media page'), rich(L('في السطر الفارغ داخل `<body>` اكتب صفحتك: فيديو، وخريطة، وصورة بتعليق. اضغط «▶ شغّل» متى شئت، وتظهر علامة ✓ في القائمة وحدها.', 'On the empty line inside `<body>` write your page: a video, a map and a picture with a caption. Press “▶ Run” whenever you like, and the list ticks itself.')));
    const timer = ckTimer(ctx);
    const start = ['<!DOCTYPE html>', L('<html lang="ar" dir="rtl">', '<html lang="en">'), '<head>', '<meta charset="utf-8">', '<title>' + L('ملعبنا وفريقنا', 'Our stadium and team') + '</title>', '</head>', '<body>', '<h1>' + L('ملعبنا وفريقنا', 'Our stadium and team') + '</h1>', '', '</body>', '</html>'].join('\n');
    /* only what he typed between <body> and </body> counts: a video typed in <head> or after </html> is refused */
    const B = c => new DOMParser().parseFromString(l17Body(c), 'text/html'), at = (c, tag, a) => l17Att(l17Body(c), tag, a);
    const OUT = c => (/<\/body\s*>/i.test(c) ? L('هذا خارج `<body>`. اكتب كل شيء في السطر الفارغ بين `<h1>` و `</body>`.', 'That is outside `<body>`. Type everything on the empty line between `<h1>` and `</body>`.')
      : L('`</body>` ناقص: أضفه قبل `</html>`.', '`</body>` is missing: add it before `</html>`.'));
    /* only the files in this station's folder strip, spelt exactly as there */
    const FOLDER = ['match.mp4', 'match.jpg', 'fans.jpg', 'team.jpg'];
    const pic = v => FOLDER.includes(l17File(v)) && /\.jpg$/.test(l17File(v));
    const near = v => l17File(v).split('/').pop().toLowerCase();   /* FANS.JPG or images/fans.jpg: he means fans.jpg */
    const exact = n => L('اكتب اسم الملف كما في المجلد بالضبط: `' + n + '`، بحروف صغيرة وبلا اسم مجلد قبله.', 'Write the file name exactly as in the folder: `' + n + '`, in small letters and with no folder name before it.');
    const figOk = f => { const im = f.querySelector('img'); return !!im && pic(im.getAttribute('src')) && (im.getAttribute('alt') || '').trim().length >= 3 && l17Txt(f, 'figcaption').length >= 2; };
    const ed = l17Editor({ start, file: 'site/media.html', caret: '\n</body>',
      keys: ['video', L17_CONTROLS, l17AttKey('poster'), l17AttKey('width'), { label: L('📋 لصق الخريطة', '📋 Paste the map'), text: l17MapCode() }, l17AttKey('title'), 'figure', 'figcaption', l17AttKey('alt')],
      goals: [
        l17SpaceGoal(),
        { t: L('فيديو `.mp4` بأزرار `controls`', 'A `.mp4` video with `controls`'),
          ok: (d, c) => { const v = B(c).querySelector('video'), s = l17File(at(c, 'video', 'src')); return !!v && v.hasAttribute('controls') && FOLDER.includes(s) && /\.mp4$/.test(s); },
          hint: (d, c) => {
            const v = B(c).querySelector('video'), s = at(c, 'video', 'src');
            if (!v) return d.querySelector('video') ? OUT(c) : L('فيديو: الوسم `<video>`، فيه ملف `src="match.mp4"` والكلمة `controls`.', 'A video: the `<video>` tag, holding the file `src="match.mp4"` and the word `controls`.');
            if (l17Bare(l17Body(c), 'video', 'src')) return l17Quotes('src="match.mp4"');
            if (!v.hasAttribute('controls')) return L('أضف أزرار التشغيل `controls` داخل وسم الفتح `<video …>`.', 'Add the play buttons `controls` inside the opening tag `<video …>`.');
            if (near(s) === 'match.mp4') return exact('match.mp4');
            return L('ملف الفيديو في المجلد اسمه `match.mp4`: `src="match.mp4"`', 'The video file in the folder is called `match.mp4`: `src="match.mp4"`');
          } },
        { t: L('للفيديو غلاف `poster` وعرض 300', 'The video has a `poster` and a width of 300'), ok: (d, c) => pic(at(c, 'video', 'poster')) && l17W(l17Body(c), 'video'),
          hint: (d, c) => {
            const p = at(c, 'video', 'poster');
            if (l17Bare(l17Body(c), 'video', 'poster')) return l17Quotes('poster="match.jpg"');
            if (p == null) return L('صورة قبل التشغيل: `poster="match.jpg"`', 'A picture before it plays: `poster="match.jpg"`');
            if (!pic(p)) return pic(near(p)) ? exact(near(p)) : L('الغلاف صورة من المجلد، مثل `poster="match.jpg"`', 'The cover is a picture from the folder, like `poster="match.jpg"`');
            return l17WHint(l17Body(c), 'video');
          } },
        { t: L('خريطة واحدة `<iframe>` بعرض 300', 'One map `<iframe>`, 300 wide'), ok: (d, c) => B(c).querySelectorAll('iframe').length === 1 && /^https:\/\/\S+$/i.test(at(c, 'iframe', 'src') || '') && l17W(l17Body(c), 'iframe'),
          hint: (d, c) => {
            const n = B(c).querySelectorAll('iframe').length;
            if (!n) return d.querySelector('iframe') ? OUT(c) : L('الخريطة: في السطر الفارغ اضغط «📋 لصق الخريطة».', 'The map: on an empty line tap “📋 Paste the map”.');
            if (n > 1) return L(`عندك ${n} خرائط، والمطلوب خريطة واحدة. احذف الزائدة.`, `You have ${n} maps, and we want one. Delete the extra one.`);
            if (!/^https:\/\/\S+$/i.test(at(c, 'iframe', 'src') || '')) return L('رابط الخريطة `src` يبدأ بـ `https://` بين علامتي تنصيص. الصقها من جديد.', 'The map’s link `src` starts with `https://`, between quote marks. Paste it again.');
            return l17WHint(l17Body(c), 'iframe');
          } },
        { t: L('للخريطة عنوان `title`', 'The map has a `title`'), ok: (d, c) => (at(c, 'iframe', 'title') || '').length >= 3,
          hint: (d, c) => (l17Bare(l17Body(c), 'iframe', 'title') ? l17Quotes(L('title="خريطة الملعب"', 'title="Map of the stadium"'))
            : at(c, 'iframe', 'title') != null ? L('العنوان قصير جداً: اكتب ما في الإطار.', 'The title is too short: say what the frame holds.')
            : L('عنوان يقرؤه قارئ الشاشة: `title="…"` داخل `<iframe>`', 'A title the screen reader reads: `title="…"` inside `<iframe>`')) },
        { t: L('شكل: صورة لها `alt` وتعليق', 'A figure: a picture with `alt` and a caption'), ok: (d, c) => [...B(c).querySelectorAll('figure')].some(figOk),
          hint: (d, c) => {
            const f = B(c).querySelector('figure');
            if (!f) return d.querySelector('figure') ? OUT(c) : L('شكل: `<figure>` فيه `<img src="fans.jpg" alt="…">` ثم `<figcaption>`', 'A figure: `<figure>` holding `<img src="fans.jpg" alt="…">`, then `<figcaption>`');
            const im = f.querySelector('img');
            if (!im) return L('داخل `<figure>` ضع صورة: `<img src="fans.jpg" alt="…">`', 'Inside `<figure>` put a picture: `<img src="fans.jpg" alt="…">`');
            if (!pic(im.getAttribute('src'))) return pic(near(im.getAttribute('src'))) ? exact(near(im.getAttribute('src'))) : L('الصورة ملف من المجلد، مثل `src="fans.jpg"`', 'The picture is a file from the folder, like `src="fans.jpg"`');
            if ((im.getAttribute('alt') || '').trim().length < 3) return L('صف الصورة في النص البديل `alt` لمن لا يراها.', 'Describe the picture in the `alt` text, for someone who cannot see it.');
            return L('تحت الصورة، داخل `<figure>`: `<figcaption>` وفيه كلام، ثم `</figcaption>`.', 'Under the picture, inside `<figure>`: `<figcaption>` with words in it, then `</figcaption>`.');
          } },
        l17ClosedGoal(),
      ],
      onPass: e => {
        const t = timer.stop();
        ckSay(e.msg, L(`فيديو وخريطة وشكل، وحدك، في ${ckTime(t)}. صوّر الشاشة الآن: هذه صورة واجبك.`, `A video, a map and a figure, on your own, in ${ckTime(t)}. Take a screenshot now: it is your homework picture.`), 'gold');
        Snd.play('win'); FX.confetti(90);
        ctx.done(e.el);
      } });
    root.append(h('div', { class: 'row' }, timer.el), l17Files(['match.mp4', 'match.jpg', 'fans.jpg', 'team.jpg']), ed.el);
    timer.start();
    extras(root, ['arHtml']);
  } });

/* ===== 14 · dictionary, 15 · teach-back, finale ===== */
dictStation({ title: ['عشر كلمات صارت لك', 'Ten words are now yours'], terms: [
  ['audio', 'صوت', 'الوسم `<audio>` يضع ملف صوت `.mp3` في الصفحة', 'The <audio> tag puts an .mp3 sound file on the page'],
  ['video', 'فيديو', 'الوسم `<video>` يضع ملف فيديو `.mp4` في الصفحة', 'The <video> tag puts an .mp4 video file on the page'],
  ['controls', 'أزرار التشغيل والإيقاف', 'بدونها لا يظهر مشغّل الصوت أبداً', 'Without it the sound player never shows'],
  ['embed', 'تضمين محتوى من موقع آخر', 'مثل خريطة أو فيديو يوتيوب داخل صفحتك', 'Like a map or a YouTube video inside your page'],
  ['iframe', 'إطار يعرض صفحة داخل صفحة', '`<iframe src="…">` وله `title` يقرؤه قارئ الشاشة', '<iframe src="…">, with a title the screen reader reads'],
  ['figure and caption', 'شكل وتعليقه', '`<figure>` فيه صورة، و `<figcaption>` تعليقها', '<figure> holds a picture, <figcaption> its caption'],
  ['HTML entity', 'رمز خاص يُكتب بكود مثل `&copy;`', '`&lt;` يُظهر `<` و `&copy;` يُظهر ©', '&lt; shows < and &copy; shows ©'],
  ['meta tag', 'وسم معلومات عن الصفحة', '`<meta name="description">` وصف صفحتك للبحث', '<meta name="description">: your page’s description for search'],
  ['screen reader', 'قارئ الشاشة: برنامج يقرأ الصفحة للكفيف', 'يقرأ alt ونص الروابط والعناوين بصوت مسموع', 'Reads alt text, link text and headings aloud'],
  ['keyboard navigation', 'التنقّل بلوحة المفاتيح فقط', 'زر Tab ينقلك من رابط أو حقل أو زر إلى التالي', 'The Tab key moves you from one link, box or button to the next'],
].map(t => t.map(l17I)) });

teachStation({
  qs: [
    [['ماذا قال قارئ الشاشة في الصفحة السيئة؟ وكيف أصلحناها؟', 'What did the screen reader say on the bad page? And how did we fix it?'],
      ['قال «صورة: IMG_2041.jpg» و «رابط: اضغط هنا»، فلم يفهم الكفيف شيئاً. أصلحناها بنص بديل `alt` يصف الصورة، ونص رابط يقول أين يذهب.', 'It said “Image: IMG_2041.jpg” and “Link: click here”, so a blind visitor understood nothing. We fixed it with `alt` text that describes the picture, and link text that says where it goes.']],
    [['ما الفرق بين `<video>` و `<iframe>`؟ وماذا تفعل `controls`؟', 'What is the difference between `<video>` and `<iframe>`? And what does `controls` do?'],
      ['`<video>` يعرض ملف فيديو من موقعي مثل `match.mp4`. و `<iframe>` يضمّن محتوى من موقع آخر، مثل خريطة أو فيديو يوتيوب. و `controls` تُظهر أزرار التشغيل والإيقاف.', '`<video>` shows a video file from my site, like `match.mp4`. `<iframe>` embeds content from another site, like a map or a YouTube video. `controls` shows the play and stop buttons.']],
  ],
  sents: ['A screen reader reads the page aloud.', 'Every picture needs alt text.', 'I embedded a map in my page.'],
});

finaleStation({
  title: ['صفحتك صارت للجميع يا مازن', 'Your page is for everyone now, Mazen'],
  shape: ['هذه كوكبة اليوم: زر التشغيل ▶ في دائرة، مثل الزر الذي يرسمه المتصفح حين تكتب controls.', 'This is today’s constellation: a play button ▶ in a circle, like the one the browser draws when you write controls.'],
  certK: ['✦ الدرس السابع عشر: صوت وفيديو وصفحات للجميع ✦', '✦ Lesson seventeen: sound, video and pages for everyone ✦'],
  cert: ['أضاف إلى صفحته صوتاً وفيديو وخريطة وصوراً بتعليقات، وسمعها بأذن الكفيف، واختبرها بلوحة المفاتيح، وأصلح ما يمنع الناس من استعمالها.', 'added sound, video, a map and captioned pictures to his page, heard it the way a blind visitor does, tested it with the keyboard, and fixed what kept people out.'],
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن: 13 منها تُصحَّح فوراً وترى درجتك الآلية من 21، وآخر سؤالين يصحّحهما الأستاذ.', '15 questions you solve on Mazen’s platform: 13 are marked at once and you see your automatic score out of 21; the teacher marks the last two.']],
    ['🎬', ['صفحة فيديو وشكل', 'A video and figure page'], ['اكتب في السؤال 14 من الذاكرة كود صفحة فيها فيديو واحد `<video>` بأزرار التشغيل `controls` وصورة غلاف `poster`، وشكل واحد `<figure>` فيه صورة لها نص بديل `alt` وتعليق `<figcaption>`، ورابط واحد نصّه يقول أين يذهب، لا «اضغط هنا».', 'In question 14, type from memory the code of a page with one video `<video>` with play buttons `controls` and a cover picture `poster`, one figure `<figure>` holding a picture with alt text `alt` and a caption `<figcaption>`, and one link whose text says where it goes, not “click here”.']],
    ['📸', ['صورة الشاشة', 'A screenshot'], ['افتح محطة «وحدك: الوسائط» في هذه المحاضرة، وأكملها حتى يظهر الفيديو والخريطة والشكل في المعاينة. صوّر الشاشة وارفع الصورة في السؤال الأخير.', 'Open the “Alone: media” station in this lecture and complete it until the video, the map and the figure show in the preview. Take a screenshot and upload it in the last question.']],
  ],
  next: ['في المرة القادمة: 🚩 الزعيم: موقعك، النسخة الأولى.', 'Next time: 🚩 the boss: your site, version 1.'],
  notes: [
    ['نجمة الدرس 17 على المنصة: يضع فيديو ويضمّن خريطة وحده (محطة «وحدك»)، ونموذجه نجح في اختبار Tab.', 'Star 17 on the platform: he adds a video and embeds a map on his own (the “Alone” station), and his form passed the Tab test.'],
    ['ذكّره بالسؤال الأخير: صورة شاشة لمحطة «وحدك» والمعاينة ظاهرة. إن لم يصوّرها بعد، يعود إليها من الخريطة ويكملها من جديد.', 'Remind him of the last question: a screenshot of the “Alone” station with the preview showing. If he has not taken it yet, he goes back from the map and completes it again.'],
    ['في البيت: يجرّب قارئ الشاشة في جواله دقيقة واحدة (TalkBack أو VoiceOver) ومعه أحد أهله. تنبيه: حين يعمل القارئ يصير فتح أي شيء بضغطتين، فليعرف طريقة إطفائه قبل أن يشغّله.', 'At home: he tries his phone’s screen reader for one minute (TalkBack or VoiceOver) with someone from his family. Warning: while it is on, opening anything takes a double tap, so he learns how to turn it off before he turns it on.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس 18.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 18.'],
  ],
});
