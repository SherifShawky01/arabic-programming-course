/* ===== 10 · fix a page down to zero errors ===== */
SCENES.push({ id: 'validate', star: true, name: ['إلى الصفر', 'Down to zero'], mins: 10,
  notes: l18Notes([
    ['صفحة الحقائق فيها ستة أخطاء. بعد كل «▶ شغّل» يفحصها المدقّق من جديد ويعدّ الباقي. الهدف: صفر.', 'The facts page has six errors. After every “▶ Run” the checker reads it again and counts what is left. The goal: zero.'],
    ['دعه يقرأ رسالة الخطأ الأولى بالإنجليزية بصوت مسموع، ثم يصلحها. خطأ واحد في كل مرة، من الأعلى إلى الأسفل.', 'Let him read the first error message aloud in English, then fix it. One error at a time, from the top down.'],
    ['حذف الصورة يُسكت خطأ `alt`، لكنه غشّ: البند الأخير يطلب أن يبقى المحتوى كله. و `alt=""` الفارغ يقبله المدقّق، لكننا نريد نصاً يصف الصورة.', 'Deleting the picture silences the `alt` error, but that is cheating: the last item asks for all the content to stay. An empty `alt=""` passes the checker, but we want words that describe the picture.'],
    ['على الكمبيوتر يفعل الشيء نفسه بالمدقّق الحقيقي validator.w3.org على كل صفحة من موقعه.', 'On a computer he does the same with the real validator.w3.org on every page of his site.'],
  ]),
  render(root, ctx) {
    head(root, this, L('العب حتى الصفر', 'Play down to zero'), L('صفحة الحقائق تبدو سليمة تقريباً، لكن المدقّق يجد فيها أخطاء. اضغط «▶ شغّل»، واقرأ أول خطأ، وأصلحه. ثم شغّل من جديد.', 'The facts page looks almost fine, but the checker finds errors in it. Press “▶ Run”, read the first error, and fix it. Then run again.'));
    const H1 = L('حقائق عن نادي الصقور', 'Falcons Club facts'), TEAM = L('فريقنا', 'Our team'), STAD = L('ملعبنا', 'Our stadium'), DAY = L('كل يوم', 'every day');
    const start = [L('<html lang="ar" dir="rtl">', '<html lang="en">'), '<head>', '<meta charset="utf-8">', '</head>', '<body>', '<h1>' + H1 + '</h1>', '<img src="images/team.jpg">',
      '<h2 id="team">' + TEAM + '</h2>', '<p>' + L('نتدرّب ', 'We train ') + '<strong>' + DAY + '</p>', '<h2 id="team">' + STAD + '</h2>',
      '<p>' + L('الملعب في بريدة،', 'The stadium is in Buraydah,') + '</br>' + L('في منطقة القصيم.', 'in the Qassim region.') + '</p>', '</body>', '</html>'].join('\n');
    const panel = l18Panel();
    panel.wait(L('اضغط «▶ شغّل»: المدقّق يفحص الصفحة مع كل تشغيل.', 'Press “▶ Run”: the checker reads the page on every run.'));
    const ed = l18Editor({ start, file: 'site/facts.html', caret: 0, height: 300,
      keys: [{ label: '<!DOCTYPE html>', text: '<!DOCTYPE html>\n' }, '<title>|</title>', { label: 'alt=""', text: ' alt="|"' }, '</strong>'],
      goals: [
        l18ZeroGoal(),
        l18HabitGoal(),
        { t: L('المحتوى كله باقٍ: العنوان والصورة والقسمان', 'All the content stays: the heading, the picture and both parts'),
          ok: (d, c) => { const b = l18Body(c), im = b.querySelector('img'), hs = [...b.querySelectorAll('h2')].map(l18T);
            return l18T(b.querySelector('h1')) === H1 && !!im && l18Where(im.getAttribute('src')) === 'images/team.jpg' && (im.getAttribute('alt') || '').trim().length >= 3 && hs.join('|') === TEAM + '|' + STAD && l18T(b.querySelector('strong')) === DAY && /بريدة|Buraydah/.test(l18T(b)); },
          hint: (d, c) => { const im = l18Body(c).querySelector('img');
            if (!im) return L('لا تحذف الصورة لتسكت المدقّق! أبقِها وأضف لها `alt`. اضغط «↶ تراجع».', 'Do not delete the picture to silence the checker! Keep it and give it an `alt`. Tap “↶ Undo”.');
            if (l18Where(im.getAttribute('src')) !== 'images/team.jpg') return L('أبقِ مسار الصورة كما هو: `src="images/team.jpg"`.', 'Keep the picture’s path as it is: `src="images/team.jpg"`.');
            if ((im.getAttribute('alt') || '').trim().length < 3) return L('المدقّق يقبل `alt` فارغاً، لكن الكفيف لا يعرف منه شيئاً. صف الصورة بكلمات، مثل `alt="' + L('لاعبو فريقنا', 'Our team’s players') + '"`.', 'The checker accepts an empty `alt`, but a blind visitor learns nothing from it. Describe the picture in words, like `alt="Our team’s players"`.');
            return L('أبقِ العناوين والفقرات وكلامها كما هي، وأصلح الأخطاء فقط. اضغط «↶ تراجع».', 'Keep the headings, the paragraphs and their words as they are, and fix only the errors. Tap “↶ Undo”.'); } },
      ],
      pass: L('صفر أخطاء! المدقّق راضٍ، والمحتوى كله باقٍ ✓', 'Zero errors! The checker is happy, and all the content is still there ✓'),
      onRun: res => panel.show(l18Errors(res.code)),
      onPass: e => {
        ckSay(e.msg, L('من ستة أخطاء إلى صفر. انظر: الفقرة الأخيرة لم تعد عريضة بالخطأ، والصفحة الآن صحيحة لكل متصفح ولكل قارئ.', 'From six errors to zero. Look: the last paragraph is no longer bold by mistake, and the page is now correct for every browser and every reader.'), 'gold');
        Snd.play('win'); ctx.done(e.el);
      } });
    root.append(panel.el, ed.el);
  } });

/* ===== 11 · role swap: Mazen hides three mistakes, the tutor finds them ===== */
SCENES.push({ id: 'swap', star: true, name: ['تبادل الأدوار', 'Role swap'], mins: 7,
  notes: l18Notes([
    ['تبادل الأدوار: مازن يخفي 3 أخطاء والأستاذ لا ينظر. ثم يعطيك الجوال، فتبحث أنت عنها سطراً سطراً وهو يراقب.', 'Role swap: Mazen hides 3 mistakes while you look away. Then he hands you the phone, and you look for them line by line while he watches.'],
    ['فكّر بصوت مسموع وأنت تبحث: «هل `<!DOCTYPE html>` في أول سطر؟ هل لكل صورة `alt`؟ هل كل `id` مرة واحدة؟». هكذا يتعلّم طريقة الفحص.', 'Think aloud while you search: “Is `<!DOCTYPE html>` on the first line? Does every picture have an `alt`? Is every `id` used once?”. That is how he learns the way to check.'],
    ['هذا أول طعم لاختبار تطبيقات الويب (Web Application Testing): المختبِر يبحث عن الأخطاء قبل أن يجدها الزوار.', 'This is a first taste of Web Application Testing: a tester looks for mistakes before the visitors find them.'],
  ]),
  render(root, ctx) {
    head(root, this, L('تبادل الأدوار: أنت تخفي الأخطاء', 'Role swap: you hide the mistakes'), L('يا مازن: اختر 3 أخطاء تخفيها في الصفحة، والأستاذ لا ينظر! ثم أعطه الجوال ليجدها.', 'Mazen: choose 3 mistakes to hide in the page while your tutor looks away! Then give him the phone to find them.'));
    const club = l18Club();
    const BASE = () => [['<!DOCTYPE html>'], [L('<html lang="ar" dir="rtl">', '<html lang="en">')], ['<head>'], ['<meta charset="utf-8">'], ['<title>' + club + '</title>'], ['</head>'], ['<body>'],
      ['<h1>' + club + '</h1>'], ['<img src="images/logo.png" alt="' + L('شعار النادي: صقر', 'The club logo: a falcon') + '">'], ['<p>' + L('أهلاً بك في موقعنا.', 'Welcome to our site.') + '</p>'],
      ['<label for="email">' + L('بريدك', 'Your email') + '</label>'], ['<input id="email" type="email">'], ['<label for="phone">' + L('جوالك', 'Your phone') + '</label>'], ['<input id="phone" type="tel">'], ['</body>'], ['</html>']];
    /* each mistake changes the page and marks the line (or lines) where it can be found; each one is exactly one error for the checker */
    const SAB = [
      ['doctype', ['احذف `<!DOCTYPE html>`', 'Delete `<!DOCTYPE html>`'], ls => { ls.splice(0, 1); ls[0][1] = 'doctype'; }, ['أول سطر ليس `<!DOCTYPE html>`.', 'The first line is not `<!DOCTYPE html>`.']],
      ['title', ['احذف `<title>`', 'Delete `<title>`'], ls => { ls.splice(ls.findIndex(l => /^<title>/.test(l[0])), 1); ls.forEach(l => { if (/^<\/?head>|^<meta/.test(l[0])) l[1] = 'title'; }); }, ['`<head>` بلا `<title>`.', '`<head>` has no `<title>`.']],
      ['alt', ['احذف `alt` من الصورة', 'Delete the picture’s `alt`'], ls => { const l = ls.find(x => /^<img/.test(x[0])); l[0] = '<img src="images/logo.png">'; l[1] = 'alt'; }, ['الصورة بلا `alt`.', 'The picture has no `alt`.']],
      ['id', ['اكتب `id` واحداً مرتين', 'Use one `id` twice'], ls => { ls.filter(x => /"phone"/.test(x[0])).forEach(x => { x[0] = x[0].replace('"phone"', '"email"'); x[1] = 'id'; }); }, ['`id="email"` مكتوب مرتين.', '`id="email"` is written twice.']],
      ['br', ['اكتب `</br>`', 'Type `</br>`'], ls => { const l = ls.find(x => /^<p>/.test(x[0])); l[0] = '<p>' + L('أهلاً بك</br>في موقعنا.', 'Welcome</br>to our site.') + '</p>'; l[1] = 'br'; }, ['`</br>` لا وجود له: `<br>` لا يُغلق.', 'There is no `</br>`: `<br>` has no closing tag.']],
      ['close', ['اكتب `</h1>` مرتين', 'Type `</h1>` twice'], ls => { const l = ls.find(x => /^<h1>/.test(x[0])); l[0] += '</h1>'; l[1] = 'close'; }, ['`</h1>` زائد.', 'An extra `</h1>`.']],
    ];
    const picked = new Set(), found = new Set(), msg = h('p', { class: 'say' }), panel = l18Panel();
    let lines = [];
    const count = h('span', { class: 'chip l18-pick' }), paintCount = () => { count.textContent = picked.size + ' / 3'; };
    const sabs = h('div', { class: 'l18-sabs' }, SAB.map(s => h('button', { class: 'l18-sab', type: 'button', onclick: e => {
      const b = e.currentTarget;
      if (picked.has(s[0])) { picked.delete(s[0]); b.classList.remove('l18-on'); Snd.play('click'); }
      else if (picked.size >= 3) { Snd.play('bad'); replay(b, 'shake'); say(msg, L('3 أخطاء فقط. اضغط خطأً مختاراً لتلغيه أولاً.', 'Only 3 mistakes. Tap a chosen one to cancel it first.'), 'no'); return; }
      else { picked.add(s[0]); b.classList.add('l18-on'); Snd.play('pick'); }
      msg.textContent = ''; paintCount();
    } }, rich(L(...s[1])))));
    const phase1 = h('div', { class: 'l18-phase' }, h('div', { class: 'row' }, h('b', {}, '🙈 ' + L('مازن يخفي', 'Mazen hides')), count), sabs,
      h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => {
        if (picked.size !== 3) { Snd.play('bad'); say(msg, L(`اختر 3 أخطاء بالضبط. اخترت ${picked.size}.`, `Choose exactly 3 mistakes. You chose ${picked.size}.`), 'no'); return; }
        const ls = BASE();
        SAB.filter(s => picked.has(s[0])).forEach(s => s[2](ls));
        lines = ls; Snd.play('whoosh'); phase1.hidden = true; phase2.hidden = false; msg.textContent = '';
        code.replaceChildren(...ls.map((l, i) => h('button', { class: 'l18-ln', type: 'button', onclick: e => tap(l, e.currentTarget) }, h('i', {}, i + 1), h('span', { html: ckColor(l[0]) }))));
        paintFound(); l18Later(ctx, () => l18Show(phase2), 200);
      } }, L('أخفيتها: أعطِ الجوال للأستاذ 🤝', 'Hidden: give the phone to your tutor 🤝'))));
    const fcount = h('span', { class: 'chip l18-pick' }), code = h('div', { class: 'l18-lines' });
    const paintFound = () => { fcount.textContent = '🔎 ' + found.size + ' / 3'; };
    const checkBtn = h('button', { class: 'btn big', type: 'button', hidden: true, onclick: () => {
      checkBtn.hidden = true; const errs = l18Errors(lines.map(l => l[0]).join('\n'));
      panel.el.hidden = false; panel.show(errs); Snd.play('good');
      say(msg, L(`الأستاذ وجد الأخطاء الثلاثة، والمدقّق وجدها أيضاً: ${l18Count(errs.length)}. هذا ما يفعله المختبِر (tester): يبحث عن الأخطاء قبل الزوار.`, `Your tutor found the three mistakes, and the checker found them too: ${l18Count(errs.length)}. That is what a tester does: find mistakes before the visitors do.`), 'gold');
      ctx.done(panel.el); l18Later(ctx, () => l18Show(panel.el), 200);
    } }, L('🔍 تحقّق بالمدقّق (Check)', '🔍 Check with the checker'));
    const tap = (l, b) => {
      if (found.size === 3) return;
      const s = l[1] && picked.has(l[1]) && SAB.find(x => x[0] === l[1]);
      if (!s) { Snd.play('bad'); replay(b, 'shake'); say(msg, L('لا خطأ في هذا السطر. اقرأه مرة أخرى حرفاً حرفاً.', 'There is no mistake on this line. Read it again letter by letter.'), 'no'); return; }
      if (found.has(s[0])) { Snd.play('click'); say(msg, L('هذا الخطأ وجدته من قبل. ابحث عن غيره.', 'You already found this one. Look for another.'), 'ok'); return; }
      found.add(s[0]); Snd.play('good');
      [...code.children].forEach((x, i) => { if (lines[i][1] === s[0]) x.classList.add('l18-found'); });
      paintFound();
      say(msg, ckIso(L('وجدته! ', 'Found it! ') + L(...s[3])), 'ok');
      if (found.size === 3) { checkBtn.hidden = false; l18Later(ctx, () => l18Show(checkBtn), 200); }
    };
    const phase2 = h('div', { class: 'l18-phase', hidden: true }, h('div', { class: 'row' }, h('b', {}, '🧑‍🏫 ' + L('يا أستاذ: اضغط كل سطر فيه خطأ', 'Tutor: tap every line with a mistake')), fcount),
      h('p', { class: 'l18-step' }, L('مازن يراقب: هل تجد الأخطاء الثلاثة كلها؟', 'Mazen watches: will you find all three?')), code, h('div', { class: 'row' }, checkBtn));
    panel.el.hidden = true;
    paintCount();
    root.append(phase1, phase2, panel.el, msg);
  } });

/* ===== 12 · the English corner: a short paragraph about <img>, written for him (the real page is on MDN) ===== */
const L18_IMGTEXT = 'The <img> element puts a picture on a web page. The src attribute tells the browser where the picture file is. The alt attribute is a short text about the picture. A screen reader reads the alt text to people who cannot see. The <img> element has no closing tag.';
SCENES.push({ id: 'english', star: true, name: ['ركن الإنجليزية', 'English corner'], mins: 7,
  notes: l18Notes([
    ['هذه فقرة قصيرة كتبناها له بكلمات بسيطة عن الوسم `<img>`. الصفحة الحقيقية في موقع MDN (developer.mozilla.org)، بالإنجليزية وفيها كلام أكثر بكثير: يفتحها حين يجلس على كمبيوتر.', 'This is a short paragraph we wrote for him in simple words about the `<img>` element. The real page is on MDN (developer.mozilla.org), in English and much longer: he opens it when he sits at a computer.'],
    ['يقرأ الفقرة بصوت مسموع، ويضغط كل كلمة يعرفها فيضيء تحتها خط. ثم يقول لك بالعربي ما فهم. فهم النصف نجاح.', 'He reads the paragraph aloud and taps every word he knows, which underlines it. Then he tells you in Arabic what he understood. Understanding half is a pass.'],
    ['الأسئلة الثلاثة بعدها للتأكد فقط. إن أخطأ فليقرأ الجملة التي يشير إليها التلميح.', 'The three questions after it are only a check. If he slips, he reads the sentence the hint points to.'],
  ]),
  render(root, ctx) {
    head(root, this, l18C(L('ركن الإنجليزية: الوسم `<img>`', 'English corner: the `<img>` element')),
      l18C(L('اقرأ الفقرة بصوت مسموع، واضغط كل كلمة تعرفها. الصفحة الحقيقية عن `<img>` في موقع MDN بالإنجليزية؛ هذه فقرة قصيرة كتبناها لك بكلمات أبسط.', 'Read the paragraph aloud, and tap every word you know. The real page about `<img>` is on the MDN site; this is a short paragraph we wrote for you in simpler words.')));
    const known = new Set(), count = h('span', { class: 'chip l18-pick' }), msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const paint = () => { const n = known.size; count.textContent = '✏️ ' + L(n === 0 ? 'لم تعلّم كلمة بعد' : n === 1 ? 'كلمة واحدة أعرفها' : n === 2 ? 'كلمتان أعرفهما' : n <= 10 ? n + ' كلمات أعرفها' : n + ' كلمة أعرفها', n === 1 ? '1 word I know' : n + ' words I know'); };
    const words = L18_IMGTEXT.split(' ').map((w, i) => h('button', { class: 'l18-w', type: 'button', onclick: e => {
      const b = e.currentTarget;
      if (known.has(i)) { known.delete(i); b.classList.remove('l18-on'); } else { known.add(i); b.classList.add('l18-on'); }
      Snd.play('click'); paint();
    } }, w));
    const text = h('div', { class: 'l18-read' }, h('div', { class: 'l18-readk' }, '📖 ', l18C(L('عن `<img>`، بكلمات بسيطة كتبناها لك', 'About `<img>`, in simple words written for you'))), h('div', { class: 'l18-words', lang: 'en', dir: 'ltr' }, words));
    const done = h('button', { class: 'btn', type: 'button', onclick: () => {
      if (known.size < 3) { Snd.play('bad'); say(msg, L('اضغط 3 كلمات تعرفها على الأقل، مثل picture و page.', 'Tap at least 3 words you know, like picture and page.'), 'no'); return; }
      done.hidden = true; card.hidden = false; Snd.play('good');
      say(msg, L('قل للأستاذ الآن بالعربي ما فهمت من الفقرة. فهم النصف يكفي. ثم أجب عن الأسئلة.', 'Now tell your tutor in Arabic what you understood. Half is enough. Then answer the questions.'), 'gold');
      l18Later(ctx, () => l18Show(card), 300);
      l18Steps(ctx, card, msg, [
        { q: L('ماذا يقول `src` للمتصفح؟', 'What does `src` tell the browser?'),
          opts: [[L('أين ملف الصورة', 'Where the picture file is'), true], [L('ما في الصورة، بالكلام', 'What is in the picture, in words'), false, L('هذا عمل alt: «a short text about the picture».', 'That is the job of alt: “a short text about the picture”.')],
            [L('لون الصورة', 'The picture’s colour'), false, L('اقرأ الجملة الثانية: where the picture file is.', 'Read the second sentence: where the picture file is.')]],
          ok: L('صحيح: where the picture file is = أين ملف الصورة.', 'Correct: where the picture file is.') },
        { q: L('لمن يقرأ قارئ الشاشة نص `alt`؟', 'Who does the screen reader read the `alt` text to?'),
          opts: [[L('لمن لا يستطيع أن يرى', 'People who cannot see'), true], [L('لكل الزوار، فوق الصورة', 'Every visitor, above the picture'), false, L('اقرأ الجملة الرابعة: to people who cannot see.', 'Read the fourth sentence: to people who cannot see.')],
            [L('للمتصفح فقط', 'Only the browser'), false, L('اقرأ الجملة الرابعة: reads the alt text to people…', 'Read the fourth sentence: reads the alt text to people…')]],
          ok: L('صحيح: people who cannot see = من لا يستطيع أن يرى.', 'Correct: people who cannot see.') },
        { q: L('هل للوسم `<img>` وسم إغلاق؟', 'Does the `<img>` element have a closing tag?'),
          opts: [[L('لا', 'No'), true], [L('نعم: `</img>`', 'Yes: `</img>`'), false, L('اقرأ الجملة الأخيرة: has no closing tag.', 'Read the last sentence: has no closing tag.')]],
          ok: L('صحيح: no closing tag = بلا وسم إغلاق.', 'Correct: no closing tag.') },
      ], el => {
        card.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L('قرأت فقرة إنجليزية عن HTML وفهمتها', 'You read an English paragraph about HTML and understood it')));
        say(msg, L('هكذا يقرأ المبرمج: لا يعرف كل كلمة، لكنه يفهم المهم. والصفحة الحقيقية تنتظرك في MDN.', 'That is how a programmer reads: not every word, but the important part. The real page waits for you on MDN.'), 'gold');
        ctx.done(el);
      });
    } }, L('علّمت الكلمات التي أعرفها ✓', 'I marked the words I know ✓'));
    paint();
    root.append(text, h('div', { class: 'row' }, count, done), card, msg);
  } });

/* ===== 13 · 🚩 the boss: a whole page from a blank file, alone, down to zero errors ===== */
SCENES.push({ id: 'boss', star: true, name: ['🚩 الزعيم', '🚩 The boss'], mins: 20,
  notes: l18Notes([
    ['هذه المحطة له وحده: ملف فارغ، 20 دقيقة، والأستاذ صامت. لا تلميح، ولا إشارة بالعين.', 'This station is his alone: a blank file, 20 minutes, and you stay silent. No hints, not even with your eyes.'],
    ['الوقت للتنظيم فقط. إن تجاوز 20 دقيقة وهو يحاول فدعه يكمل. القائمة تحت الصندوق ورسالة المدقّق الحمراء هما المساعدة الوحيدة.', 'The clock is only for pacing. If he passes 20 minutes and is still trying, let him finish. The list under the box and the checker’s red message are the only help.'],
    ['المطلوب من الخطة: `<nav>` فيه 3 روابط، وعنوان، وصورة، وقائمة، ونموذج من 3 حقول، والمدقّق على صفر.', 'What the plan asks: a `<nav>` with 3 links, a heading, a picture, a list and a 3-field form, with the checker at zero.'],
    ['نجمة الدرس على المنصة تُمنح حين يهزم الزعيم. بعد الفوز يصوّر الشاشة والمعاينة ظاهرة: هذه صورة السؤال الأخير من واجبه. المحرّر لا يحفظ شيئاً.', 'The lesson’s platform star is earned when he beats the boss. After the win he takes a screenshot with the preview showing: that is the picture for his homework’s last question. The editor saves nothing.'],
  ]),
  render(root, ctx) {
    head(root, this, L('🚩 الزعيم: صفحتك من ملف فارغ', '🚩 The boss: your page from a blank file'), L('هذه المحطة لك وحدك. ملف فارغ، 20 دقيقة، والأستاذ صامت.', 'This station is yours alone. A blank file, 20 minutes, and your tutor stays silent.'));
    const NEED = l18C(L('المطلوب: `<!DOCTYPE html>` والهيكل، ثم قائمة تنقّل `<nav>` فيها 3 روابط، وعنوان `<h1>`، وصورة من `images/`، وقائمة فيها 3 عناصر، ونموذج `<form>` فيه 3 حقول بتسمياتها وزر. والمدقّق: صفر أخطاء.',
      'You need: `<!DOCTYPE html>` and the skeleton, then a `<nav>` with 3 links, a heading `<h1>`, a picture from `images/`, a list with 3 items, and a `<form>` with 3 labelled fields and a button. And the checker: zero errors.'));
    if (!S.boss) {
      root.append(h('div', { class: 'promises' }, [
        ['🧍', L('وحدك', 'On your own'), L('تكتب الصفحة كلها بلا مساعدة. الأستاذ لا يلمّح.', 'You write the whole page without help. Your tutor gives no hints.')],
        ['⏱', L('20 دقيقة', '20 minutes'), L('الوقت للتنظيم فقط. لا تخسر إذا تأخّرت.', 'The clock is only for pacing. You do not lose if you run over.')],
        ['🔍', L('المدقّق معك', 'The checker is with you'), L('بعد كل «▶ شغّل» تقول لك القائمة والمدقّق ما الناقص.', 'After every “▶ Run”, the list and the checker tell you what is missing.')],
      ].map(r => h('div', { class: 'panel promise' }, h('i', {}, r[0]), h('b', {}, r[1]), h('span', {}, r[2])))),
      h('p', { class: 'l18-step' }, NEED),
      h('div', { class: 'row' }, h('button', { class: 'btn big', type: 'button', onclick: () => { S.boss = { t0: Date.now(), t1: 0 }; save(); Snd.play('win'); go(S.i); } }, L('ابدأ المعركة ⚔️', 'Start the fight ⚔️'))));
      return;
    }
    const B = S.boss, clock = h('span', { class: 'chip l18-clock' });
    const tick = () => {
      const ms = (B.t1 || Date.now()) - B.t0, late = !B.t1 && ms > 20 * 60000;
      clock.textContent = '⏱ ' + ckTime(ms) + ' / 20:00' + (late ? ' · ' + L('أكمل: الوقت للتنظيم فقط', 'keep going: the clock is only for pacing') : '');
      clock.classList.toggle('l18-late', late);
      clock.dir = late ? L('rtl', 'ltr') : 'ltr';
    };
    const iv = setInterval(tick, 1000);
    ctx.off.push(() => clearInterval(iv));
    tick();
    const body = c => l18Body(c);
    const OUT = L('هذا خارج `<body>`. كل ما يراه الزائر يُكتب بين `<body>` و `</body>`.', 'That is outside `<body>`. Everything the visitor sees goes between `<body>` and `</body>`.');
    const links = n => [...n.querySelectorAll('a')].filter(a => (a.getAttribute('href') || '').trim() && l18T(a).length >= 2);
    const fields = f => [...f.querySelectorAll('input, textarea, select')].filter(x => !/^(submit|button|reset|hidden|image)$/i.test((x.getAttribute('type') || '').trim()));
    const labelled = (f, x) => (!!x.id && [...f.querySelectorAll('label')].some(l => l.getAttribute('for') === x.id && l18T(l).length >= 2)) || (!!x.closest('label') && l18T(x.closest('label')).length >= 2);
    const sendBtn = f => [...f.querySelectorAll('button')].some(b => /^(submit)?$/i.test((b.getAttribute('type') || '').trim()) && l18T(b).length >= 2) || [...f.querySelectorAll('input[type=submit i]')].length > 0;
    const formOk = f => fields(f).length >= 3 && fields(f).every(x => labelled(f, x)) && sendBtn(f);
    const ed = l18Editor({ start: '', file: 'site/boss.html', height: 380,
      keys: [{ label: '<!DOCTYPE html>', text: '<!DOCTYPE html>\n' }, 'nav', { label: 'href=""', text: ' href="|"' }, 'img', { label: 'src=""', text: ' src="|"' }, { label: 'alt=""', text: ' alt="|"' }, 'images/', 'li', 'label', 'input', 'button'],
      goals: [
        { t: L('الهيكل: `<html>` و `<head>` و `<body>`', 'The skeleton: `<html>`, `<head>` and `<body>`'),
          ok: (d, c) => { const s = c.toLowerCase(), at = r => s.search(r); return at(/<html[\s>]/) >= 0 && at(/<head[\s>]/) > at(/<html[\s>]/) && at(/<\/head\s*>/) > at(/<head[\s>]/) && at(/<body[\s>]/) > at(/<\/head\s*>/) && at(/<\/body\s*>/) > at(/<body[\s>]/) && s.lastIndexOf('</html') > at(/<\/body\s*>/); },
          hint: L('الهيكل بالترتيب: `<!DOCTYPE html>`، ثم `<html>`، وفيه `<head>` … `</head>` ثم `<body>` … `</body>`، ثم `</html>`.', 'The skeleton, in order: `<!DOCTYPE html>`, then `<html>`, holding `<head>` … `</head>` then `<body>` … `</body>`, then `</html>`.') },
        l18ZeroGoal(),
        l18HabitGoal(),
        { t: L('قائمة تنقّل `<nav>` فيها 3 روابط', 'A `<nav>` with 3 links'), ok: (d, c) => [...body(c).querySelectorAll('nav')].some(n => links(n).length >= 3),
          hint: (d, c) => { const n = body(c).querySelector('nav');
            if (!n) return d.querySelector('nav') ? OUT : L('قائمة تنقّل: `<nav>`، ثم 3 روابط `<a href="…">كلمات</a>`، ثم `</nav>`.', 'A nav: `<nav>`, then 3 links `<a href="…">words</a>`, then `</nav>`.');
            return L(`في القائمة ${links(n).length} من 3 روابط. لكل رابط وجهة \`href="…"\` وكلمات يضغطها الزائر.`, `The nav has ${links(n).length} of 3 links. Each link has an \`href="…"\` and words the visitor taps.`); } },
        { t: L('عنوان `<h1>` واحد', 'One heading `<h1>`'), ok: (d, c) => { const hs = [...body(c).querySelectorAll('h1')]; return hs.length === 1 && l18T(hs[0]).length >= 2 && !hs[0].closest('nav'); },
          hint: (d, c) => { const x = body(c).querySelector('h1');
            if (!x) return d.querySelector('h1') ? OUT : L('عنوان: `<h1>`، ثم كلمات، ثم `</h1>`.', 'A heading: `<h1>`, words, then `</h1>`.');
            if (body(c).querySelectorAll('h1').length > 1) return L('عادتنا الجيدة: `<h1>` واحد في الصفحة. اجعل العنوان الثاني `<h2>`.', 'Our good habit: one `<h1>` per page. Make the second heading an `<h2>`.');
            return x.closest('nav') ? L('العنوان خارج القائمة: أغلق `</nav>` أولاً، ثم اكتب `<h1>`.', 'The heading goes outside the nav: close `</nav>` first, then write `<h1>`.') : L('اكتب كلمات بين `<h1>` و `</h1>`.', 'Write words between `<h1>` and `</h1>`.'); } },
        { t: L('صورة من `images/` لها `alt`', 'A picture from `images/` with an `alt`'),
          ok: (d, c) => { const ims = [...body(c).querySelectorAll('img')]; return ims.length > 0 && ims.every(im => L18_IMG[l18Where(im.getAttribute('src'))] && (im.getAttribute('alt') || '').trim().length >= 3); },
          hint: (d, c) => { const ims = [...body(c).querySelectorAll('img')], bad = ims.find(im => !L18_IMG[l18Where(im.getAttribute('src'))]);
            if (!ims.length) return d.querySelector('img') ? OUT : L('صورة من المجلد: `<img src="images/stadium.jpg" alt="…">`', 'A picture from the folder: `<img src="images/stadium.jpg" alt="…">`');
            if (bad && /^\s*\//.test(bad.getAttribute('src') || '')) return L('لا تبدأ المسار بـ `/`. ابدأ من مكان صفحتك: `images/team.jpg`.', 'Do not start the path with `/`. Start from where your page is: `images/team.jpg`.');
            if (bad) return L('صورة مكسورة! قارن مسارها حرفاً حرفاً بالمجلد (حروف صغيرة): images/stadium.jpg و images/team.jpg و images/logo.png.', 'A broken picture! Compare its path letter by letter with the folder (small letters): images/stadium.jpg, images/team.jpg and images/logo.png.');
            return L('صف الصورة في `alt` بكلمات لمن لا يراها.', 'Describe the picture in its `alt`, in words, for someone who cannot see it.'); } },
        { t: L('قائمة فيها 3 عناصر `<li>`', 'A list with 3 `<li>` items'),
          ok: (d, c) => [...body(c).querySelectorAll('ul, ol')].some(l => !l.closest('nav') && [...l.children].filter(li => li.tagName === 'LI' && l18T(li).length >= 2).length >= 3),
          hint: (d, c) => { const ls = [...body(c).querySelectorAll('ul, ol')].filter(l => !l.closest('nav'));
            if (!ls.length) return d.querySelector('ul, ol') && !body(c).querySelector('ul, ol') ? OUT : L('قائمة: `<ul>`، ثم ثلاثة عناصر `<li>…</li>`، ثم `</ul>`. وهي غير قائمة التنقّل.', 'A list: `<ul>`, then three `<li>…</li>` items, then `</ul>`. It is not the nav.');
            return L('القائمة تحتاج 3 عناصر `<li>` فيها كلمات.', 'The list needs 3 `<li>` items with words in them.'); } },
        { t: L('نموذج `<form>` فيه 3 حقول بتسمياتها، وزر', 'A `<form>` with 3 labelled fields, and a button'),
          ok: (d, c) => [...body(c).querySelectorAll('form')].some(formOk),
          hint: (d, c) => { const f = body(c).querySelector('form');
            if (!f) return d.querySelector('form') ? OUT : L('نموذج: `<form>`، ثم 3 حقول، لكل حقل `<label for="…">` و `<input id="…">`، ثم `<button>`، ثم `</form>`.', 'A form: `<form>`, then 3 fields, each with a `<label for="…">` and an `<input id="…">`, then a `<button>`, then `</form>`.');
            const fs = fields(f), un = fs.find(x => !labelled(f, x));
            if (fs.length < 3) return L(`في النموذج ${fs.length} من 3 حقول. أضف حقلاً بتسميته: \`<label for="…">\` و \`<input id="…">\`.`, `The form has ${fs.length} of 3 fields. Add a field with its label: \`<label for="…">\` and \`<input id="…">\`.`);
            if (un && un.id && [...body(c).querySelectorAll('label')].some(l => l.getAttribute('for') === un.id && !f.contains(l))) return L('التسمية `<label for="' + un.id + '">` خارج `<form>`: انقلها إلى داخل النموذج.', 'The `<label for="' + un.id + '">` is outside the `<form>`: move it inside.');
            if (un) return un.id ? L('الحقل `id="' + un.id + '"` بلا تسمية تعمل: اكتب `<label for="' + un.id + '">…</label>`، و `for` مثل `id` حرفاً حرفاً.', 'The field `id="' + un.id + '"` has no working label: write `<label for="' + un.id + '">…</label>`, with `for` equal to `id` letter by letter.')
              : L('حقل بلا `id`، فلا تصل إليه تسميته. أعطه `id="…"` واكتب `for` نفسها في `<label>`.', 'A field has no `id`, so no label can reach it. Give it an `id="…"` and write the same value in the `<label>`’s `for`.');
            if ([...f.querySelectorAll('button')].some(b => /^button$/i.test((b.getAttribute('type') || '').trim()))) return L('احذف `type="button"`: زر النموذج يرسل حين يُترك نوعه كما هو (submit).', 'Delete `type="button"`: a form button sends when its type is left as it is (submit).');
            return L('أضف زر إرسال داخل النموذج، قبل `</form>`: `<button>' + L('إرسال', 'Send') + '</button>`', 'Add a send button inside the form, before `</form>`: `<button>Send</button>`'); } },
      ],
      pass: L('هزمت الزعيم! ✓', 'You beat the boss! ✓'),
      onPass: e => {
        if (!B.t1) { B.t1 = Date.now(); save(); }
        tick(); clearInterval(iv);
        ckSay(e.msg, L(`هزمت الزعيم! صفحة كاملة من ملف فارغ، وحدك، وصفر أخطاء، في ${ckTime(B.t1 - B.t0)}. صوّر الشاشة الآن والمعاينة ظاهرة: هذه صورة واجبك.`, `You beat the boss! A whole page from a blank file, on your own, with zero errors, in ${ckTime(B.t1 - B.t0)}. Take a screenshot now with the preview showing: it is your homework picture.`), 'gold');
        Snd.play('win'); FX.confetti(140);
        ctx.done(e.el);
      } });
    root.append(h('div', { class: 'row' }, clock), h('p', { class: 'l18-step' }, NEED), l18Folder(), ed.el);
    extras(root, ['arHtml']);
  } });

/* ===== 14 · dictionary, 15 · teach-back, finale ===== */
dictStation({ title: ['عشر كلمات صارت لك', 'Ten words are now yours'], terms: [
  ['semantic', 'دلالي: وسم اسمه يشرح معناه', '`<nav>` يقول «هنا الروابط»، و `<div>` لا يقول شيئاً', '<nav> says “the links are here”; <div> says nothing'],
  ['header', 'رأس الصفحة', '`<header>` أعلى الصفحة: الشعار واسم الموقع', '<header> is the top: the logo and the site’s name'],
  ['navigation (nav)', 'قائمة التنقّل', '`<nav>` فيه الروابط إلى صفحات موقعك', '<nav> holds the links to the pages of your site'],
  ['main', 'المحتوى الرئيسي', '`<main>` واحد فقط في الصفحة', 'Only one <main> per page'],
  ['section', 'قسم', '`<section>` جزء من الصفحة له عنوانه', '<section> is a part of the page with its heading'],
  ['article', 'مقال: قطعة كاملة تُفهم وحدها', '`<article>` مثل خبر كامل عن المباراة', '<article> is like a whole story about the match'],
  ['footer', 'تذييل الصفحة', '`<footer>` آخر الصفحة، مثل سطر ©', '<footer> is the bottom of the page, like the © line'],
  ['validator', 'مدقِّق الأخطاء', 'مثل validator.w3.org: يعدّ أخطاء الكود حتى الصفر', 'Like validator.w3.org: it counts the code’s errors, down to zero'],
  ['accessibility', 'سهولة الوصول لكل الناس', 'صفحة يستعملها الجميع، حتى الكفيف', 'A page everyone can use, even a blind visitor'],
  ['search engine', 'محرّك بحث', 'مثل Google: يقرأ كود صفحتك ليفهمها', 'Like Google: it reads your page’s code to understand it'],
].map(t => t.map(ckIso)) });

teachStation({
  qs: [
    [['ما الوسم الدلالي؟ اذكر أربعة، ومن يستفيد منها؟', 'What is a semantic tag? Name four, and who gets something from them?'],
      ['وسم اسمه يشرح معناه: `<header>` رأس الصفحة، و `<nav>` قائمة التنقّل، و `<main>` المحتوى الرئيسي، و `<footer>` التذييل. يقرؤها محرّك البحث وقارئ الشاشة والمبرمج الذي بعدي، ولا يتغيّر بها شكل الصفحة.', 'A tag whose name explains its meaning: `<header>` the top, `<nav>` the links, `<main>` the main content, `<footer>` the bottom. The search engine, the screen reader and the next programmer read them, and the page looks the same.']],
    [['ما عمل المدقّق (validator)؟ اذكر خطأين يجدهما.', 'What does a validator do? Name two errors it finds.'],
      ['يقرأ كود صفحتي ويعدّ أخطاءه، حتى لو أظهرها المتصفح سليمة. مثلاً: صورة بلا `alt`، ووسم إغلاق زائد مثل `</br>`، و `id` مكرّر. الحقيقي اسمه validator.w3.org، واللعبة أن أصل إلى صفر.', 'It reads my page’s code and counts its errors, even when the browser shows it fine. For example: a picture with no `alt`, an extra closing tag like `</br>`, a repeated `id`. The real one is validator.w3.org, and the game is to reach zero.']],
  ],
  sents: ['My page has zero errors.', 'The nav holds the links.', 'I wrapped my page in semantic tags.'],
});

finaleStation({
  title: ['هزمت الزعيم يا مازن', 'You beat the boss, Mazen'],
  shape: ['هذه كوكبة اليوم: راية الزعيم 🚩 على تلّتها، مثل الراية التي رفعتها حين وصلت إلى صفر أخطاء.', 'This is today’s constellation: the boss’s flag 🚩 on its hill, like the flag you raised when you reached zero errors.'],
  certK: ['✦ الدرس الثامن عشر: موقعي، النسخة الأولى ✦', '✦ Lesson eighteen: my site, version 1 ✦'],
  cert: ['غلّف صفحاته بأوسمة لها معنى، ووضع قائمة تنقّل واحدة في كل صفحة، وأصلح صفحة حتى صفر أخطاء، وكتب صفحة كاملة وحده من ملف فارغ.', 'wrapped his pages in tags with meaning, put one nav on every page, fixed a page down to zero errors, and wrote a whole page alone from a blank file.'],
  badges: () => (S.boss && S.boss.t1 ? [L('🚩 الزعيم في ', '🚩 The boss in ') + ckTime(S.boss.t1 - S.boss.t0)] : []),
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن: 13 منها تُصحَّح فوراً وترى درجتك الآلية من 21، وآخر سؤالين يصحّحهما الأستاذ.', '15 questions you solve on Mazen’s platform: 13 are marked at once and you see your automatic score out of 21, and your teacher marks the last two.']],
    ['✍️', ['صفحة بأوسمة لها معنى', 'A page with semantic tags'], ['اكتب في السؤال 14 من الذاكرة كود صفحة فيها: `<header>` بداخله عنوان `<h1>`، و `<nav>` فيه 3 روابط `<a>`، و `<main>` فيه فقرة `<p>`، و `<footer>` فيه سطر حقوق النشر `&copy;`.', 'In question 14, type from memory the code of a page with: a `<header>` holding an `<h1>` heading, a `<nav>` with 3 links `<a>`, a `<main>` holding a paragraph `<p>`, and a `<footer>` with the copyright line `&copy;`.']],
    ['📸', ['صورة الشاشة', 'A screenshot'], ['افتح محطة «🚩 الزعيم» في هذه المحاضرة، وأكملها حتى يقول المدقّق «صفر أخطاء» وتظهر صفحتك في المعاينة. صوّر الشاشة وارفع الصورة في السؤال الأخير.', 'Open the “🚩 The boss” station in this lecture and complete it until the checker says “zero errors” and your page shows in the preview. Take a screenshot and upload it in the last question.']],
    ['👪', ['رأي واحد من أهلك', 'One opinion from your family'], ['اعرض صورة الشاشة لصفحة الزعيم على أحد أهلك، واطلب منه تعليقاً واحداً عنها. اكتب تعليقه في دفترك، وأخبر الأستاذ به في الدرس القادم.', 'Show the screenshot of your boss page to someone in your family and ask for one comment about it. Write the comment in your notebook, and tell your tutor next lesson.']],
  ],
  next: ['في المرة القادمة: 🎨 نلوّن صفحتك: أول درس في CSS، لغة تنسيق شكل الصفحة.', 'Next time: 🎨 we paint your page: your first lesson in CSS, the language of the page’s look.'],
  notes: [
    ['نجمة الدرس 18 على المنصة: هزم الزعيم (محطة «🚩 الزعيم»): صفحة من ملف فارغ، وحده، والمدقّق على صفر.', 'Star 18 on the platform: he beat the boss (the “🚩 The boss” station): a page from a blank file, alone, with the checker at zero.'],
    ['ذكّره بالسؤال الأخير: صورة شاشة لمحطة الزعيم والمعاينة ظاهرة. إن لم يصوّرها، يعود إليها من الخريطة ويكتب الصفحة من جديد؛ المحرّر لا يحفظ شيئاً.', 'Remind him of the last question: a screenshot of the boss station with the preview showing. If he did not take it, he goes back from the map and writes the page again; the editor saves nothing.'],
    ['الخطة تطلب موقعاً من أربع صفحات على الكمبيوتر. بلا كمبيوتر: صفحات اليوم (الرئيسية والحقائق والترتيب وصفحة الزعيم) هي نسخته الأولى، والصورة هي الدليل.', 'The plan asks for a four-page site on a computer. With no computer: today’s pages (home, facts, table and the boss page) are his version 1, and the screenshot is the proof.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس 19.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 19.'],
  ].map(n => n.map(ckIso)),
});
