/* ===== 5 · his two lists: a top 5 (ordered) and things he needs (unordered) ===== */
SCENES.push({ id: 'top5', star: true, name: ['قائمتاك', 'Your two lists'], mins: 10,
  notes: [
    ['قائمتان عن موضوعه: أفضل 5 (مرتّبة `<ol>`) وأشياء يحتاجها (غير مرتّبة `<ul>`). الكلمات من عنده هو.', 'Two lists about his topic: a top 5 (ordered, `<ol>`) and things he needs (unordered, `<ul>`). The words are his own.'],
    ['المؤشر جاهز في السطر الفارغ. لكل عنصر: يضغط `<li>`، يكتب العنصر، يضغط `</li>`، ثم سطر جديد من لوحة الجوال.', 'The cursor is ready on the empty line. For each item: he taps `<li>`, types the item, taps `</li>`, then a new line from the phone keyboard.'],
    ['قبل «شغّل» اسأله: أين ستظهر الأرقام؟ وأين النقاط؟', 'Before “Run”, ask: where will the numbers show? And the bullets?'],
    ['قائمة «أفضل 5» نفسها هي الواجب: يكتبها من الذاكرة على ورقة ويصوّرها.', 'The same top-5 list is the homework: he writes it from memory on paper and photographs it.'],
  ],
  render(root, ctx) {
    head(root, this, L('قائمتاك: أفضل 5، وأشياء تحتاجها', 'Your two lists: a top 5, and things you need'),
      h('span', {}, rich(L('تحت العنوان الأول اكتب قائمة مرتّبة `<ol>` لأفضل 5 في موضوعك، وتحت الثاني قائمة غير مرتّبة `<ul>` لأشياء تحتاجها. كل عنصر داخل `<li>`.', 'Under the first heading write an ordered list `<ol>` of the top 5 in your topic, and under the second an unordered list `<ul>` of things you need. Every item goes inside `<li>`.'))));
    const TOP = L('أفضل 5 عندي', 'My top 5'), NEED = L('أشياء أحتاجها', 'Things I need');
    const start = l15Page(L('قوائمي', 'My lists'), ['<h2>' + TOP + '</h2>', '', '<h2>' + NEED + '</h2>', '']);
    /* the element right under heading i (0: «my top 5», 1: «things I need»): choosing ordered or unordered for each is the point */
    const under = (d, i) => { const hh = d.querySelectorAll('h2')[i]; return hh ? hh.nextElementSibling : null; };
    const lis = l => (l ? [...l.children].filter(x => x.tagName === 'LI') : []);
    const full = l => lis(l).filter(li => li.textContent.trim().length >= 2).length;
    const isA = (l, tag) => !!l && l.tagName === tag;
    const headsGone = d => (d.querySelectorAll('h2').length < 2 ? L('العنوانان «' + TOP + '» و «' + NEED + '» يجب أن يبقيا. اضغط «↺ من البداية» إن احتجت.', 'The two headings “' + TOP + '” and “' + NEED + '” must stay. Press “↺ Start over” if you need to.') : '');
    const ed = codeEditor({ start, file: 'site/lists.html', keys: ['<ol>', '</ol>', '<ul>', '</ul>', '<li>', '</li>'], caret: l15Empty(start),
      goals: [
        l15FrameGoal(),
        { t: L('قائمة مرتّبة `<ol>` تحت «' + TOP + '»', 'An ordered list `<ol>` under “' + TOP + '”'), ok: d => isA(under(d, 0), 'OL'),
          hint: d => headsGone(d) || (isA(under(d, 0), 'UL') ? L('القائمة تحت «' + TOP + '» يجب أن تكون مرتّبة `<ol>`: الترتيب فيها مهم.', 'The list under “' + TOP + '” must be ordered, `<ol>`: its order matters.')
            : d.querySelector('ol') ? L('ضع `<ol>` مباشرة تحت العنوان «' + TOP + '»، في السطر الفارغ الذي تحته.', 'Put `<ol>` right under the heading “' + TOP + '”, on the empty line below it.')
              : L('في السطر الفارغ تحت «' + TOP + '» اضغط `<ol>`، ثم انزل سطراً.', 'On the empty line under “' + TOP + '” tap `<ol>`, then go down a line.')) },
        { t: L('خمسة عناصر `<li>` فيها', 'Five `<li>` items in it'), ok: d => lis(under(d, 0)).length === 5 && full(under(d, 0)) === 5,
          hint: d => {
            const l = under(d, 0), n = lis(l).length;
            if (n > 5) return L('في قائمتك ' + n + ' عناصر. «أفضل 5» يعني خمسة بالضبط.', 'Your list has ' + n + ' items. A “top 5” means exactly five.');
            if (n === 5) return lis(l).some(li => li.textContent.trim().length === 1)
              ? L('أحد العناصر فيه حرف واحد فقط. اكتب كلمة كاملة بين `<li>` و `</li>`.', 'One of the items has a single character. Type a whole word between `<li>` and `</li>`.')
              : L('أحد العناصر فارغ. اكتب كلمة بين `<li>` و `</li>`.', 'One of the items is empty. Type a word between `<li>` and `</li>`.');
            return n ? L('في قائمتك ' + n + ' من 5. اضغط `<li>` واكتب العنصر التالي، ثم `</li>`.', 'Your list has ' + n + ' of 5. Tap `<li>`, type the next item, then `</li>`.')
              : L('داخل `<ol>` اضغط `<li>` واكتب أول عنصر، ثم اضغط `</li>`.', 'Inside `<ol>` tap `<li>`, type the first item, then tap `</li>`.');
          } },
        { t: L('قائمة غير مرتّبة `<ul>` تحت «' + NEED + '»، فيها 3 عناصر', 'An unordered list `<ul>` under “' + NEED + '”, with 3 items'), ok: d => isA(under(d, 1), 'UL') && full(under(d, 1)) >= 3,
          hint: d => {
            const l = under(d, 1);
            if (isA(l, 'OL')) return L('القائمة تحت «' + NEED + '» يجب أن تكون غير مرتّبة `<ul>`: الترتيب فيها لا يهم.', 'The list under “' + NEED + '” must be unordered, `<ul>`: its order does not matter.');
            if (isA(l, 'UL')) return L('أضف عناصر `<li>` فيها كلمات داخل `<ul>` حتى تصير ثلاثة على الأقل.', 'Add `<li>` items with words inside `<ul>` until there are at least three.');
            return d.querySelector('ul') ? L('ضع `<ul>` مباشرة تحت العنوان «' + NEED + '»، في السطر الفارغ الذي تحته.', 'Put `<ul>` right under the heading “' + NEED + '”, on the empty line below it.')
              : L('ممتاز! الآن في السطر الفارغ تحت «' + NEED + '» اضغط `<ul>`، ثم العناصر، ثم `</ul>`.', 'Great! Now on the empty line under “' + NEED + '” tap `<ul>`, then the items, then `</ul>`.');
          } },
        { t: L('كل `<li>` داخل قائمة', 'Every `<li>` inside a list'), ok: d => d.querySelectorAll('li').length === d.querySelectorAll('ol > li, ul > li').length,
          hint: L('عنصر `<li>` خارج القائمة. ضعه بين `<ol>` و `</ol>`، أو بين `<ul>` و `</ul>`.', 'An `<li>` is outside the list. Put it between `<ol>` and `</ol>`, or between `<ul>` and `</ul>`.') },
      ],
      onPass: e => {
        ckSay(e.msg, L('قائمتان حقيقيتان! أرقام للمرتّبة ونقاط لغير المرتّبة، والمتصفح رسمها وحده.', 'Two real lists! Numbers for the ordered one, bullets for the unordered one, and the browser drew them itself.'), 'gold');
        ctx.done(e.el);
      } });
    root.append(ed.el);
  } });

/* ===== 6 · the anatomy of a link ===== */
SCENES.push({ id: 'anatomy', star: true, name: ['تشريح الرابط', 'Link anatomy'], mins: 5,
  notes: [
    ['الرابط (link) يُكتب بالوسم `<a>`. والحرف a من كلمة anchor، أي «مرساة».', 'A link is written with the `<a>` tag. The letter a comes from the word anchor.'],
    ['`href` خاصية (attribute) داخل وسم الفتح، وفيها وجهة الرابط. والكلمات بين `<a>` و `</a>` هي ما يراه الزائر ويضغطه.', '`href` is an attribute inside the opening tag, and it holds where the link goes. The words between `<a>` and `</a>` are what the visitor sees and taps.'],
    ['بعد التشريح يجرّب الرابط في الجوال. اسأله قبل أن يضغط: إلى أين سيأخذك؟', 'After the anatomy he tries the link on the phone. Before he taps, ask: where will it take you?'],
  ],
  render(root, ctx) {
    head(root, this, L('تشريح الرابط', 'Anatomy of a link'),
      [L('الرابط ', 'A link '), l15B('رابط', 'link'), h('span', {}, rich(L(' يُكتب بالوسم `<a>`. اضغط ما يُطلب منك.', ' is written with the `<a>` tag. Tap what you are asked for.')))]);
    const TXT = L('حقائق عن النادي', 'Club facts');
    const P = {
      tag: ['<a', ['اسم الوسم: a', 'the tag’s name: a'], ['اسم الوسم هو أول قطعة، بعد `<` مباشرة.', 'The tag’s name is the first piece, right after `<`.']],
      href: ['href="facts.html">', ['وجهة الرابط: href', 'href: where it goes'], ['الوجهة تُكتب في الخاصية `href`، بين علامتي التنصيص.', 'The destination is written in the `href` attribute, between the quote marks.']],
      text: [TXT, ['نص الرابط: ما يضغطه الزائر', 'the link text: what the visitor taps'], ['نص الرابط هو الكلام بين وسم الفتح ووسم الإغلاق: الكلمات الزرقاء.', 'The link text is the words between the opening and the closing tag: the blue words.']],
      close: ['</a>', ['وسم الإغلاق', 'the closing tag'], ['وسم الإغلاق فيه شرطة مائلة `/` قبل اسمه.', 'The closing tag has a slash `/` before its name.']],
    };
    const ASK = [
      ['tag', ['اضغط اسم الوسم: الحرف الذي يقول «هذا رابط».', 'Tap the tag’s name: the letter that says “this is a link”.']],
      ['href', ['اضغط الخاصية التي تقول: إلى أين يذهب الرابط؟', 'Tap the attribute that says where the link goes.']],
      ['text', ['اضغط الكلمات التي يراها الزائر ويضغطها.', 'Tap the words the visitor sees and taps.']],
      ['close', ['اضغط وسم الإغلاق.', 'Tap the closing tag.']],
    ];
    let k = 0;
    const ask = h('p', { class: 'q-text l15-ask' }), msg = h('p', { class: 'say' }), tryBox = h('div', { class: 'film-quiz', hidden: true }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const parts = Object.keys(P).map(id => h('button', { class: 'l15-part l15-p-' + id, type: 'button', onclick: e => {
      const b = e.currentTarget;
      if (k >= ASK.length || b.classList.contains('l15-on')) return;
      const want = ASK[k][0];
      if (id !== want) { replay(b, 'shake'); Snd.play('bad'); ckSay(msg, L(...P[want][2]), 'no'); return; }
      b.classList.add('l15-on'); b.lastChild.textContent = L(...P[id][1]);
      Snd.play('good'); FX.burst(...center(b), 12); k++;
      if (k < ASK.length) { ask.textContent = L(...ASK[k][1]); say(msg, L('صحيح!', 'Correct!'), 'ok'); return; }
      ask.textContent = L('رابط كامل: وسم فتح فيه الوجهة، ثم الكلمات، ثم وسم إغلاق.', 'A whole link: an opening tag holding the destination, then the words, then a closing tag.');
      say(msg, L('والآن جرّبه: اضغط الرابط الأزرق في الجوال.', 'Now try it: tap the blue link on the phone.'), 'gold');
      tryBox.hidden = false; l15Show(tryBox);
    } }, h('code', {}, P[id][0]), h('small', { class: 'l15-lab' }, '?')));
    const files = {
      'index.html': l15Page(l15Club(), ['<h1>' + l15Club() + '</h1>', '<p><a href="facts.html">' + TXT + '</a></p>']),
      'facts.html': l15Page(TXT, ['<h1>' + TXT + '</h1>', '<p>' + L('المباراة القادمة يوم الجمعة في بريدة.', 'The next match is on Friday in Buraydah.') + '</p>']),
    };
    let tried = false;
    const br = l15Browser({ files: () => files, start: 'index.html', height: 190, onNav: i => {
      if (tried || i.via !== 'link' || i.to !== 'facts.html') return;
      tried = true; card.hidden = false;
      ckSay(msg, L('الرابط أخذك إلى `facts.html`: الصفحة المكتوبة في `href`.', 'The link took you to `facts.html`: the page written in `href`.'), 'ok');
      l15Later(ctx, () => l15Show(card), 400);
      runQuiz(ctx, card, msg, [{
        q: L('ماذا تحمل الخاصية href؟', 'What does the href attribute hold?'),
        opts: [[L('وجهة الرابط: الصفحة التي يذهب إليها الزائر', 'Where the link goes: the page the visitor is taken to'), true], [L('نص الرابط الذي يراه الزائر', 'The link text the visitor sees'), false], [L('لون الرابط', 'The link’s colour'), false]],
        ok: l15I(L('صحيح: `href` وجهة الرابط. والكلمات بين الوسمين هي ما يضغطه الزائر.', 'Correct: `href` is where the link goes. The words between the tags are what the visitor taps.')),
        no: l15I(L('الكلمات الزرقاء كانت «' + TXT + '»، والصفحة التي فُتحت `facts.html`. أين كُتب اسمها؟', 'The blue words were “' + TXT + '”, and the page that opened was `facts.html`. Where was its name written?')) }], (n, el) => {
        ckSay(msg, L('هكذا يُكتب الرابط في HTML: `<a href="facts.html">` ثم الكلمات ثم `</a>`.', 'This is how a link is written in HTML: `<a href="facts.html">`, then the words, then `</a>`.'), 'gold');
        ctx.done(el);
      });
    } });
    tryBox.append(br.el);
    ask.textContent = L(...ASK[0][1]);
    root.append(h('div', { class: 'l15-anat' }, parts), ask, msg, tryBox, card);
  } });

/* ===== 7 · one tag, four destinations: another site, his own page, a part of the page, a new tab ===== */
SCENES.push({ id: 'kinds', star: true, name: ['أربعة روابط', 'Four links'], mins: 7,
  notes: [
    ['رابط إلى صفحة من موقعه: `href="facts.html"`. رابط إلى موقع آخر: العنوان كاملاً يبدأ بـ `https://` (أو `http://`).', 'A link to a page of his site: `href="facts.html"`. A link to another site: the full address, starting with `https://` (or `http://`).'],
    ['رابط إلى قسم في الصفحة نفسها: `href="#players"` يذهب إلى العنصر الذي فيه `id="players"`. و `id` اسم فريد نعطيه لعنصر واحد.', 'A link to a part of the same page: `href="#players"` goes to the element with `id="players"`. An `id` is a unique name we give to one element.'],
    ['`target="_blank"` يفتح الرابط في تبويب جديد. على الجوال يظهر عدد التبويبات في المربع أعلى المتصفح.', '`target="_blank"` opens the link in a new tab. On a phone the number of tabs shows in the square at the top of the browser.'],
    ['الموسوعة هنا خيالية (عنوانها ينتهي بـ `.example`)، والمحرّر بلا إنترنت.', 'The encyclopedia here is made up (its address ends in `.example`), and the editor has no internet.'],
  ],
  render(root, ctx) {
    head(root, this, L('وسم واحد، وأربع وجهات', 'One tag, four destinations'), L('في صفحة النادي أربعة روابط مختلفة. اضغطها كلها في الجوال، وانظر أين يأخذك كل واحد. «←» يرجع خطوة.', 'The club page has four different links. Tap them all on the phone and see where each one takes you. “←” goes back one step.'));
    const P = [L('سالم', 'Salem'), L('فهد', 'Fahad'), L('نايف', 'Nayef')];
    const files = Object.assign(l15Wiki(), {
      'index.html': l15Page(l15Club(), [
        '<h1>' + l15Club() + '</h1>',
        '<p><a href="facts.html">' + L('حقائق عن النادي', 'Club facts') + '</a></p>',
        '<p><a href="' + L15_WIKI + 'football">' + L('كرة القدم في الموسوعة', 'Football in the encyclopedia') + '</a></p>',
        '<p><a href="#players">' + L('انزل إلى اللاعبين ↓', 'Down to the players ↓') + '</a></p>',
        '<p><a href="' + L15_WIKI + 'coffee" target="_blank">' + L('القهوة في تبويب جديد', 'Coffee in a new tab') + '</a></p>',
        '<p>' + L('أهلاً بك في موقع النادي. نتدرّب كل يوم من 4 إلى 10 مساءً.', 'Welcome to the club’s website. We train every day from 4 to 10 pm.') + '</p>',
        '<p>' + L('المباراة القادمة يوم الجمعة في بريدة. تعال وشجّع فريقك!', 'The next match is on Friday in Buraydah. Come and cheer for your team!') + '</p>',
        '<h2 id="players">' + L('اللاعبون', 'The players') + '</h2>',
        '<ol>' + P.map(p => '<li>' + p + '</li>').join('') + '</ol>']),
      'facts.html': l15Page(L('حقائق', 'Facts'), ['<h1>' + L('حقائق عن النادي', 'Club facts') + '</h1>', '<p>' + L('المباراة القادمة يوم الجمعة في بريدة.', 'The next match is on Friday in Buraydah.') + '</p>']),
    });
    const K = [
      ['site', '`href="facts.html"`', ['صفحة أخرى من موقعك', 'another page of your site'], ['رابط إلى صفحة من موقعك: `href="facts.html"`. اضغط «←» لترجع.', 'A link to a page of your site: `href="facts.html"`. Tap “←” to go back.']],
      ['web', '`href="https://…"`', ['موقع آخر: العنوان كاملاً', 'another site: the full address'], ['خرجت إلى موقع آخر! عنوانه كامل، يبدأ بـ `https://` (أو `http://`). اضغط «←» لترجع.', 'You went out to another site! Its address is complete and starts with `https://` (or `http://`). Tap “←” to go back.']],
      ['id', '`href="#players"`', ['قسم في الصفحة نفسها', 'a part of the same page'], ['نزلت إلى العنصر الذي فيه `id="players"`. العلامة `#` تعني: مكان في الصفحة نفسها.', 'You jumped down to the element with `id="players"`. The `#` means: a place on the same page.']],
      ['blank', '`target="_blank"`', ['تبويب جديد', 'a new tab'], ['`target="_blank"` فتح الصفحة في تبويب جديد: انظر إلى المربع أعلى الجوال، صار فيه 2. اضغطه لترجع إلى تبويبك.', '`target="_blank"` opened the page in a new tab: look at the square at the top of the phone, it says 2 now. Tap it to go back to your tab.']],
    ];
    const got = {}, lis = {}, msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const list = h('ul', { class: 'missions l15-checks' }, K.map(k => (lis[k[0]] = h('li', {}, h('span', {}, rich(k[1])), ' ', L(...k[2])))));
    let asked = false;
    const br = l15Browser({ files: () => files, start: 'index.html', height: 280, onNav: i => {
      if (i.via === 'tab') { if (!asked) say(msg, L('بدّلت التبويب. صفحتك الأولى ما زالت مفتوحة.', 'You switched tabs. Your first page is still open.'), 'ok'); return; }
      if (i.via !== 'link') return;
      const kind = i.blank ? 'blank' : i.to === i.from && i.hash ? 'id' : /^https?:/.test(i.to) ? 'web' : i.to === 'facts.html' ? 'site' : null;
      if (!kind) return;
      const K1 = K.find(k => k[0] === kind);
      if (!asked) ckSay(msg, L(...K1[3]), 'ok');
      if (got[kind]) return;
      got[kind] = 1; lis[kind].classList.add('l15-ok'); FX.burst(...center(lis[kind]), 10);
      if (asked || K.some(k => !got[k[0]])) return;
      asked = true; card.hidden = false; l15Later(ctx, () => l15Show(card), 600);
      runQuiz(ctx, card, msg, [
        { q: h('span', {}, rich(L('الرابط `<a href="#players">` إلى أين يأخذك؟', 'Where does the link `<a href="#players">` take you?'))),
          opts: [[h('span', {}, rich(L('إلى العنصر الذي فيه `id="players"` في الصفحة نفسها', 'To the element with `id="players"` on the same page'))), true], [h('span', {}, rich(L('إلى صفحة اسمها `players.html`', 'To a page called `players.html`'))), false], [L('إلى موقع آخر', 'To another site'), false]],
          ok: l15I(L('صحيح: `#` تعني مكاناً في الصفحة نفسها، والاسم بعدها هو `id` العنصر.', 'Correct: `#` means a place on the same page, and the name after it is the element’s `id`.')),
          no: L('تذكّر: حين ضغطته، هل تغيّرت الصفحة؟ أم نزلت فيها؟', 'Remember: when you tapped it, did the page change? Or did you move down it?') },
        { q: h('span', {}, rich(L('ماذا تفعل `target="_blank"` في الرابط؟', 'What does `target="_blank"` do in a link?'))),
          opts: [[L('تفتح الرابط في تبويب جديد', 'It opens the link in a new tab'), true], [L('تجعل الرابط عريضاً', 'It makes the link bold'), false], [L('تحذف الرابط', 'It deletes the link'), false]],
          ok: L('نعم: تبويب جديد، وتبقى صفحتك مفتوحة في تبويبها.', 'Yes: a new tab, and your page stays open in its own tab.'),
          no: L('انظر إلى المربع أعلى الجوال: كم صار عدد التبويبات؟', 'Look at the square at the top of the phone: how many tabs are there now?') },
      ], (n, el) => {
        say(msg, L('وسم واحد، وأربع وجهات: صفحة من موقعك، أو موقع آخر، أو مكان في الصفحة، أو تبويب جديد.', 'One tag, four destinations: a page of your site, another site, a place on the page, or a new tab.'), 'gold');
        ctx.done(el);
      });
    } });
    root.append(list, br.el, msg, card);
  } });

/* ===== 8 · index.html and facts.html link to each other ===== */
SCENES.push({ id: 'pages', star: true, name: ['صفحتان مترابطتان', 'Linked pages'], mins: 10,
  notes: [
    ['صفحتان في المجلد نفسه `site`: يكفي اسم الملف في `href`. رابط من `index.html` إلى `facts.html`، ورابط يرجع.', 'Two pages in the same folder, `site`: the file name is enough in `href`. A link from `index.html` to `facts.html`, and one back.'],
    ['التبويبان فوق المحرّر يبدّلان بين الملفين. كل ملف له «▶ شغّل» خاص به.', 'The two tabs above the editor switch between the files. Each file has its own “▶ Run”.'],
    ['بعدها يتجوّل في الجوال: يضغط رابطه ويرجع برابطه، لا بزر «←».', 'Then he tours on the phone: he taps his link and comes back with his other link, not with “←”.'],
    ['إن كتب اسم الملف خطأ ظهرت صفحة File not found، وهي من الدرس 5: الملف غير موجود. دعه يصلحها وحده.', 'If he misspells the file name, a File not found page shows, the message from lesson 5. Let him fix it alone.'],
  ],
  render(root, ctx) {
    head(root, this, L('صفحتان تتصلان', 'Two pages that connect'),
      h('span', {}, rich(L('في `index.html` اكتب رابطاً إلى `facts.html`، وفي `facts.html` رابطاً يرجع إلى `index.html`. ثم جرّب الرابطين في الجوال.', 'In `index.html` write a link to `facts.html`, and in `facts.html` a link back to `index.html`. Then try both links on the phone.'))));
    const site = {}, msg = h('p', { class: 'say' }), passed = {}, trip = {}, tabs = {}, eds = {};
    const TRIPS = [['go', 'index.html', 'facts.html'], ['back', 'facts.html', 'index.html']];
    const chips = Object.fromEntries(TRIPS.map(([k, a, b]) => [k, h('span', { class: 'chip l15-trip' }, h('span', { class: 'ltr' }, a + ' → ' + b))]));
    let won = false;
    const finish = () => {
      if (won) return;
      if (!passed['index.html'] || !passed['facts.html']) return;
      if (!trip.go || !trip.back) { ckSay(msg, L('الصفحتان فيهما رابطان. الآن تجوّل في الجوال: اضغط رابطك إلى `facts.html`، ثم رابطك الذي يرجع إلى `index.html`.', 'Both pages have their links. Now tour on the phone: tap your link to `facts.html`, then your link back to `index.html`.'), 'gold'); return; }
      won = true; Snd.play('win');
      ckSay(msg, L('صفحتان تتصلان في الاتجاهين. هذا أول موقع حقيقي لك: صفحات تجمعها الروابط.', 'Two pages connected both ways. That is your first real site: pages joined by links.'), 'gold');
      ctx.done(br.el);
    };
    const br = l15Browser({ files: () => site, height: 230, onNav: i => {
      if (i.via !== 'link') return;
      const k = TRIPS.find(x => x[1] === i.from && x[2] === i.to);
      if (!k || trip[k[0]]) return;
      trip[k[0]] = 1; chips[k[0]].classList.add('l15-done'); Snd.play('good'); FX.burst(...center(chips[k[0]]), 10);
      finish();
    } });
    const START = {
      'index.html': l15Page(l15Club(), ['<h1>' + l15Club() + '</h1>', '<p>' + L('أهلاً بك في موقع النادي.', 'Welcome to the club’s website.') + '</p>', '']),
      'facts.html': l15Page(L('حقائق', 'Facts'), ['<h1>' + L('حقائق عن النادي', 'Club facts') + '</h1>', '<p>' + L('المباراة القادمة يوم الجمعة في بريدة.', 'The next match is on Friday in Buraydah.') + '</p>', '']),
    };
    const TO = { 'index.html': ['facts.html', L('حقائق عن النادي', 'Club facts')], 'facts.html': ['index.html', L('الرئيسية', 'Home')] };
    const show = file => Object.keys(eds).forEach(f => { eds[f].ed.el.hidden = f !== file; tabs[f].classList.toggle('l15-on', f === file); });
    Object.keys(START).forEach(file => {
      const [to, words] = TO[file];
      tabs[file] = h('button', { class: 'l15-ftab', type: 'button', onclick: () => { show(file); Snd.play('click'); } }, h('span', { class: 'ltr' }, '📄 ' + file));
      eds[file] = l15Ed({ site, br, file, start: START[file], keys: ['<a href="', '">', '</a>'], caret: l15Empty(START[file]),
        goals: [
          l15FrameGoal(),
          { t: L('رابط إلى `' + to + '`', 'A link to `' + to + '`'), ok: d => l15Links(d, file).some(a => a.site && a.to === to),
            hint: d => { const a = l15Links(d, file)[0];
              return a && a.root ? l15RootHint(to) : a ? L('رابطك يذهب إلى `' + (a.to || ' ') + '`، والمطلوب `' + to + '`. اكتب اسم الملف حرفاً حرفاً.', 'Your link goes to `' + (a.to || ' ') + '`, and it should go to `' + to + '`. Type the file name letter by letter.')
                : L('في السطر الفارغ تحت الفقرة: اضغط `<a href="` واكتب `' + to + '`، ثم اضغط `">` واكتب كلمات الرابط، ثم `</a>`.', 'On the empty line under the paragraph: tap `<a href="`, type `' + to + '`, then tap `">`, type the link’s words, then `</a>`.'); } },
          { t: L('كلمات للرابط', 'Words for the link'), ok: d => l15Links(d, file).some(a => a.to === to && a.text.length >= 2),
            hint: L('اكتب بين `">` و `</a>` كلمات يضغطها الزائر، مثل: ' + words, 'Between `">` and `</a>` type words the visitor taps, for example: ' + words) },
          { t: L('علامتا التنصيص', 'Quote marks'), ok: (d, c) => l15Quoted(c, 'a', 'href'),
            hint: L('ضع اسم الملف بين علامتي تنصيص: `href="' + to + '"`', 'Put the file name between quote marks: `href="' + to + '"`') },
        ],
        pass: L('الرابط جاهز ✓ اضغطه في الجوال تحت.', 'The link is ready ✓ Tap it on the phone below.'),
        onPass: () => {
          passed[file] = 1; tabs[file].classList.add('l15-done');
          if (!passed[to]) ckSay(msg, L('صفحة جاهزة. افتح تبويب `' + to + '` فوق، واكتب فيه الرابط الذي يرجع.', 'One page is ready. Open the `' + to + '` tab above and write the link that comes back.'), 'ok');
          finish();
        } });
    });
    show('index.html');
    root.append(h('div', { class: 'l15-ftabs' }, Object.values(tabs)), h('div', { class: 'l15-two' }, Object.values(eds).map(e => e.ed.el)),
      h('p', { class: 'sec-label' }, L('🔎 موقعك في الجوال', '🔎 Your site on the phone')), br.el,
      h('div', { class: 'row' }, Object.values(chips)), msg);
  } });

/* ===== 9 · paths: relative, ../ and absolute ===== */
SCENES.push({ id: 'paths', star: true, name: ['المسار الصحيح', 'The right path'], mins: 8,
  notes: [
    ['المسار النسبي (relative path) يبدأ من مكان الصفحة نفسها: `images/stadium.jpg` تعني «ادخل المجلد images، وخذ stadium.jpg».', 'A relative path starts from where the page itself is: `images/stadium.jpg` means “go into the images folder and take stadium.jpg”.'],
    ['`../` تعني: اصعد مجلداً واحداً. من داخل pages نحتاجها لنصل إلى images أو إلى index.html.', '`../` means: go up one folder. From inside pages we need it to reach images or index.html.'],
    ['المسار المطلق (absolute path) العنوان كاملاً، ويبدأ بـ `https://` (أو `http://`). نستعمله لموقع آخر، ولملفات موقعنا نستعمل النسبي.', 'An absolute path is the full address and starts with `https://` (or `http://`). We use it for another site; for our own files we use relative paths.'],
    ['اجعله يقرأ المسار بصوته كأنه اتجاهات: «اصعد، ادخل images، خذ logo.png».', 'Have him read the path aloud like directions: “go up, go into images, take logo.png”.'],
  ],
  render(root, ctx) {
    head(root, this, L('المسار: كيف تصل إلى الملف؟', 'The path: how do you reach the file?'),
      [L('المسار النسبي ', 'A relative path '), l15B('مسار نسبي', 'relative path'), h('span', {}, rich(L(' يبدأ من مكان صفحتك: `images/` تدخل مجلداً، و `../` تصعد مجلداً. ابنِ المسار من القطع.', ' starts where your page is: `images/` goes into a folder, and `../` goes up one folder. Build the path from the pieces.')))]);
    const R = [
      ['index.html', 'images/stadium.jpg', ['صورة الملعب', 'the stadium picture']],
      ['index.html', 'facts.html', ['صفحة الحقائق', 'the facts page']],
      ['pages/history.html', 'images/logo.png', ['شعار النادي', 'the club logo']],
      ['pages/history.html', 'index.html', ['الصفحة الرئيسية', 'the home page']],
    ];
    const ANS = ['images/stadium.jpg', 'facts.html', '../images/logo.png', '../index.html'];
    const PIECES = ['../', 'images/', 'pages/', 'index.html', 'facts.html', 'stadium.jpg', 'logo.png'];
    let k = 0, built = [];
    const kick = h('div', { class: 'kicker center' }), treeBox = h('div', { class: 'l15-treebox' }), ask = h('p', { class: 'q-text l15-ask' }), out = h('div', { class: 'l15-built' }), msg = h('p', { class: 'say' });
    const card = h('div', { class: 'panel q-card', hidden: true }), game = h('div', { class: 'l15-game' });
    card.style.alignSelf = 'center';
    const paint = () => {
      if (k >= R.length) return;
      const r = R[k], inPages = r[0].includes('/');
      kick.textContent = (k + 1) + ' / ' + R.length;
      treeBox.replaceChildren(l15Tree({ [r[0]]: ['📍 ' + L('أنت هنا', 'you are here'), 'l15-here'], [r[1]]: ['🎯', 'l15-goal'] }));
      ask.replaceChildren(...rich(L('أنت في `' + r[0].split('/').pop() + '`' + (inPages ? ' داخل المجلد `pages`' : '') + '. ما المسار إلى ' + r[2][0] + ' 🎯؟',
        'You are in `' + r[0].split('/').pop() + '`' + (inPages ? ' inside the `pages` folder' : '') + '. What is the path to ' + r[2][1] + ' 🎯?')));
      out.replaceChildren(built.length ? h('code', {}, built.join('')) : h('span', { class: 'hint' }, L('اضغط القطع بالترتيب', 'Tap the pieces in order')));
    };
    const hintFor = (s, r) => {
      const inPages = r[0].includes('/');
      if (!s) return L('اضغط القطع أولاً لتبني المسار.', 'Tap the pieces first to build the path.');
      if (s.startsWith('../../')) return L('مرة واحدة تكفي: `../` تصعد من `pages` إلى `site`.', 'Once is enough: `../` goes up from `pages` to `site`.');
      if (inPages && !s.startsWith('../')) return L('أنت داخل المجلد `pages`. اصعد مجلداً واحداً أولاً: `../`', 'You are inside the `pages` folder. Go up one folder first: `../`');
      if (!inPages && s.startsWith('../')) return L('صفحتك داخل `site` نفسه، بجانب ما تريد. لا تحتاج `../` هنا.', 'Your page is inside `site` itself, next to what you want. You do not need `../` here.');
      if (r[1].startsWith('images/') && !s.includes('images/')) return L('الصورة داخل المجلد `images`: ادخله أولاً بـ `images/` ثم اسم الملف.', 'The picture is inside the `images` folder: go into it first with `images/`, then the file name.');
      if (!r[1].startsWith('images/') && s.includes('images/')) return L('هذه صفحة، لا صورة: ليست داخل `images`.', 'This is a page, not a picture: it is not inside `images`.');
      return L('اتبع الشجرة من 📍 إلى 🎯: مجلداً بعد مجلد، ثم اسم الملف.', 'Follow the tree from 📍 to 🎯: folder after folder, then the file name.');
    };
    const pieces = h('div', { class: 'l15-pieces' }, PIECES.map(p => h('button', { class: 'l15-piece', type: 'button', onclick: () => {
      if (k >= R.length || built.length >= 4) return;
      built.push(p); Snd.play('pick'); paint();
    } }, p)));
    const del = h('button', { class: 'btn ghost', type: 'button', onclick: () => { if (k >= R.length) return; built.pop(); Snd.play('click'); paint(); } }, L('⌫ احذف قطعة', '⌫ Remove a piece'));
    const check = h('button', { class: 'btn', type: 'button', onclick: e => {
      if (k >= R.length) return;
      const s = built.join('');
      if (s !== ANS[k]) { Snd.play('bad'); replay(out, 'shake'); ckSay(msg, hintFor(s, R[k]), 'no'); return; }
      Snd.play('good'); FX.burst(...center(out), 16);
      ckSay(msg, L('صحيح: `' + s + '` ✓', 'Correct: `' + s + '` ✓'), 'ok');
      k++; built = [];
      if (k < R.length) { paint(); return; }
      game.hidden = true; card.hidden = false; l15Later(ctx, () => l15Show(card), 300);
      runQuiz(ctx, card, msg, [
        { q: h('span', {}, rich(L('`https://www.alsuqur.example/images/logo.png` ما نوع هذا المسار؟', '`https://www.alsuqur.example/images/logo.png`: what kind of path is this?'))),
          opts: [[l15Term('مسار مطلق: العنوان كاملاً', 'absolute path'), true], [l15Term('مسار نسبي', 'relative path'), false], [L('ليس مساراً', 'It is not a path'), false]],
          ok: l15I(L('صحيح: مسار مطلق، يبدأ بـ `https://` (أو `http://`) ويحمل العنوان كاملاً.', 'Correct: an absolute path. It starts with `https://` (or `http://`) and carries the full address.')),
          no: L('هل يبدأ من مكان صفحتك؟ أم يحمل العنوان كاملاً من أوله؟', 'Does it start from where your page is? Or does it carry the full address from its very start?') },
        { q: h('span', {}, rich(L('وماذا تعني `../` في أول المسار؟', 'And what does `../` mean at the start of a path?'))),
          opts: [[L('اصعد مجلداً واحداً إلى الأعلى', 'Go up one folder'), true], [L('ادخل المجلد images', 'Go into the images folder'), false], [L('احذف الملف', 'Delete the file'), false]],
          ok: L('نعم: اصعد مجلداً واحداً. من pages إلى site.', 'Yes: go up one folder. From pages to site.'),
          no: L('تذكّر الجولة 3: كنت داخل pages وأردت الوصول إلى images. ماذا فعلت أولاً؟', 'Remember round 3: you were inside pages and wanted to reach images. What did you do first?') },
      ], (n, el) => {
        say(msg, l15I(L('النسبي لملفات موقعك، والمطلق لموقع آخر. و `../` تصعد مجلداً.', 'Relative for your own files, absolute for another site. And `../` goes up one folder.')), 'gold');
        ctx.done(el);
      });
    } }, L('تحقّق ✓', 'Check ✓'));
    game.append(kick, treeBox, ask, out, pieces, h('div', { class: 'row' }, check, del));
    root.append(game, msg, card);
    paint();
  } });
