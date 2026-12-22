/* ===== 5 · why names matter: three readers ===== */
SCENES.push({ id: 'why', star: true, name: ['لماذا الأسماء؟', 'Why names?'], mins: 6,
  notes: l18Notes([
    ['الصفحتان متطابقتان للعين: `<nav>` و `<header>` و `<main>` و `<footer>` لا تغيّر شكل الصفحة. الفرق كله لمن يقرأ الكود.', 'The two pages look the same: `<nav>`, `<header>`, `<main>` and `<footer>` do not change how the page looks. The whole difference is for whoever reads the code.'],
    ['قارئ الشاشة يعلن هذه الأجزاء بأسمائها، مثل «التنقّل» و «الرئيسي»، فيقفز الكفيف إلى المحتوى مباشرة. هذا جزء من سهولة الوصول لكل الناس (accessibility).', 'A screen reader announces these parts by name, like “navigation” and “main”, so a blind visitor jumps straight to the content. This is part of accessibility.'],
    ['محرّك البحث مثل Google يقرأ الكود ليفهم الصفحة، والأسماء الواضحة قد تساعده. والمبرمج الذي بعده (أو هو نفسه بعد شهر) يقرأ `</nav>` فيعرف ما الذي انتهى.', 'A search engine such as Google reads the code to understand the page, and clear names can help it. The next programmer (or he himself a month later) reads `</nav>` and knows what just ended.'],
  ]),
  render(root, ctx) {
    head(root, this, L('ثلاثة يقرؤون أسماء أوسمتك', 'Three readers read your tags’ names'), L('الكودان يرسمان الصفحة نفسها للعين. اضغط كل قارئ لترى ماذا يفهم منهما.', 'Both codes draw the same page to the eye. Tap each reader to see what it understands from them.'));
    const SOUP = ['<div class="top">', '  <h1>…</h1>', '  <div class="links">…</div>', '</div>', '<div class="content">…</div>', '<div class="end">…</div>'].join('\n');
    const SEM = ['<header>', '  <h1>…</h1>', '  <nav>…</nav>', '</header>', '<main>…</main>', '<footer>…</footer>'].join('\n');
    const two = h('div', { class: 'l18-pair' },
      h('div', { class: 'l18-col' }, h('div', { class: 'l18-colk' }, '❌ ', l18C(L('صناديق بلا أسماء: `<div>`', 'Boxes with no names: `<div>`'))), ckCode(SOUP)),
      h('div', { class: 'l18-col' }, h('div', { class: 'l18-colk' }, '✅ ', L('أوسمة لها معنى', 'Tags with a meaning')), ckCode(SEM)));
    const WHO = [
      ['🔍', l18Term('محرّك البحث', 'search engine'), L('مثل Google: يقرأ كود صفحتك ليفهمها ويعرضها في نتائج البحث. الأسماء الواضحة مثل `<main>` و `<nav>` قد تساعده أن يفهم أين المحتوى المهم وأين الروابط. أما `<div>` فلا يقول شيئاً.', 'Like Google: it reads your page’s code to understand it and show it in its results. Clear names like `<main>` and `<nav>` can help it understand where the important content and the links are. A `<div>` says nothing.')],
      ['🦯', l18Term('قارئ الشاشة', 'screen reader'), L('يعلن أسماء الأجزاء، مثل «التنقّل» و «الرئيسي»، فيقفز الكفيف إلى المحتوى مباشرة، بلا سماع كل الروابط في كل صفحة. مع `<div>` لا يعلن شيئاً.', 'It announces the parts by name, like “navigation” and “main”, so a blind visitor jumps straight to the content without hearing every link on every page. With a `<div>` it announces nothing.')],
      ['👨‍💻', l18Term('المبرمج الذي بعدك', 'the next programmer'), L('من يقرأ كودك بعدك، أو أنت بعد شهر: `</nav>` يقول ما الذي انتهى هنا. أما ثلاثة `</div>` متتالية فلا تقول شيئاً.', 'Whoever reads your code next, or you a month later: `</nav>` says what ends here. Three `</div>` in a row say nothing.')],
    ];
    const seen = new Set(), msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const quiz = () => {
      card.hidden = false; l18Later(ctx, () => l18Show(card), 300);
      l18Steps(ctx, card, msg, [
        { q: L('من يقرأ أسماء الأوسمة الدلالية ويستفيد منها؟', 'Who reads the names of semantic tags and gets something from them?'),
          opts: [[L('محرّك البحث وقارئ الشاشة والمبرمج الذي بعدك', 'The search engine, the screen reader and the next programmer'), true],
            [L('الزائر وحده، لأنها تظهر مكتوبة في الصفحة', 'Only the visitor, because they show written on the page'), false, L('الأسماء في الكود، ولا تظهر مكتوبة في الصفحة.', 'The names are in the code; they do not show written on the page.')],
            [L('لا أحد: هي للزينة فقط', 'Nobody: they are only decoration'), false, L('اقرأ ما قاله القرّاء الثلاثة فوق.', 'Read what the three readers said above.')]],
          ok: L('صحيح: ثلاثة قرّاء، وكلهم يفهم صفحتك أفضل.', 'Correct: three readers, and each understands your page better.') },
        { q: l18C(L('حين تغيّر `<div>` إلى `<nav>`، هل يتغيّر شكل الصفحة؟', 'When you change a `<div>` to `<nav>`, does the page look different?')),
          opts: [[L('لا: الشكل نفسه، لكن المعنى صار واضحاً', 'No: it looks the same, but the meaning is now clear'), true],
            [L('نعم: تصير الروابط ملوّنة', 'Yes: the links get colours'), false, L('الألوان عمل CSS، درس المرة القادمة. `<nav>` لا يلوّن شيئاً.', 'Colours are the job of CSS, next lesson. `<nav>` colours nothing.')],
            [L('نعم: تختفي الروابط', 'Yes: the links disappear'), false, L('لا يختفي شيء. الوسم الدلالي يغيّر المعنى، لا الشكل.', 'Nothing disappears. A semantic tag changes the meaning, not the look.')]],
          ok: L('صحيح: الوسم الدلالي يغيّر المعنى، لا الشكل.', 'Correct: a semantic tag changes the meaning, not the look.') },
      ], el => {
        card.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L('أسماء لها معنى، للجميع', 'Names with a meaning, for everyone')));
        say(msg, L('هذا جزء من سهولة الوصول لكل الناس (accessibility): صفحة يفهمها الناس والبرامج معاً. الآن تكتبها بيدك.', 'This is part of accessibility: a page that people and programs both understand. Now you write it yourself.'), 'gold');
        ctx.done(el);
      });
    };
    const btns = WHO.map((w, i) => {
      const out = h('p', { class: 'l18-whosay', hidden: true }, rich(w[2]));
      const b = h('button', { class: 'l18-who', type: 'button', onclick: () => {
        out.hidden = false; b.classList.add('l18-on'); Snd.play('pick');
        if (seen.has(i)) return;
        seen.add(i);
        if (seen.size === WHO.length) quiz(); else say(msg, L(`بقي ${WHO.length - seen.size} من 3. اضغط قارئاً آخر.`, `${WHO.length - seen.size} of 3 left. Tap another reader.`), 'ok');
      } }, h('i', {}, w[0]), w[1]);
      return h('div', { class: 'l18-whobox' }, b, out);
    });
    root.append(two, h('div', { class: 'l18-whos' }, btns), card, msg);
  } });

/* ===== 6 · wrap his page in header, nav, main and footer ===== */
SCENES.push({ id: 'wrap', star: true, name: ['غلّف صفحتك', 'Wrap your page'], mins: 10,
  notes: l18Notes([
    ['في الصفحة خمسة أسطر فارغة. في كل سطر فارغ: يغلق الجزء الذي فوقه ويفتح الجزء الذي تحته. يمكن أن يكتب الوسمين في السطر نفسه.', 'The page has five empty lines. On each empty line he closes the part above and opens the part below. Both tags may go on the same line.'],
    ['المعاينة تعمل «أشعة»: كل جزء دلالي يظهر في إطار متقطّع عليه اسمه. هذه الإطارات من المحاضرة فقط؛ المتصفح الحقيقي لا يرسمها.', 'The preview works as an “X-ray”: each semantic part shows in a dashed frame with its name. The frames come from the lecture only; a real browser does not draw them.'],
    ['أول بند: المدقّق يجب أن يبقى على صفر. وسم يُفتح مرتين أو لا يُغلق يظهر خطأً فوراً.', 'First item: the checker must stay at zero. A tag opened twice or never closed shows as an error at once.'],
  ]),
  render(root, ctx) {
    head(root, this, L('غلّف صفحتك بالأوسمة الدلالية', 'Wrap your page in semantic tags'), L('في كل سطر فارغ: أغلق الجزء الذي فوقه، وافتح الجزء الذي تحته. المؤشر ينتظرك في أول سطر فارغ.', 'On each empty line: close the part above it and open the part below it. The cursor waits on the first empty line.'));
    const club = l18Club(), MATCH = L('المباراة القادمة', 'The next match');
    const start = ['<!DOCTYPE html>', L('<html lang="ar" dir="rtl">', '<html lang="en">'), '<head>', '<meta charset="utf-8">', '<title>' + club + '</title>', '</head>', '<body>', '',
      '<h1>' + club + '</h1>', '', ...l18NavLines().slice(1, 4), '', '<h2>' + MATCH + '</h2>', '<p>' + L('الجمعة في بريدة، الساعة 8 مساءً.', 'Friday in Buraydah, at 8 pm.') + '</p>', '',
      '<p>&copy; 2026 ' + club + '</p>', '', '</body>', '</html>'].join('\n');
    const PLAN = [['1', '`<header>`'], ['2', '`</header>` `<nav>`'], ['3', '`</nav>` `<main>`'], ['4', '`</main>` `<footer>`'], ['5', '`</footer>`']];
    const plan = h('div', { class: 'l18-plan' }, h('b', {}, L('الأسطر الفارغة، من الأعلى:', 'The empty lines, from the top:')), PLAN.map(p => h('span', { class: 'l18-planrow' }, h('i', {}, p[0]), h('span', { class: 'ltr' }, rich(p[1])))));
    const copy = d => [...d.querySelectorAll('p')].filter(p => /©/.test(p.textContent));
    const ed = l18Editor({ start, file: 'site/index.html', xray: true, height: 340, caret: '\n<h1>',
      keys: ['<header>', '</header>', '<nav>', '</nav>', '<main>', '</main>', '<footer>', '</footer>'],
      goals: [
        l18ZeroGoal(),
        l18HabitGoal(),
        { t: L('رأس الصفحة `<header>` فيه `<h1>`', 'A `<header>` holding the `<h1>`'),
          ok: d => { const hd = d.querySelector('body > header'); return !!hd && d.querySelectorAll('header').length === 1 && l18T(hd.querySelector('h1')) === club && d.querySelectorAll('h1').length === 1 && !hd.querySelector('h2, p, main, footer'); },
          hint: d => {
            const hd = d.querySelector('header');
            if (!hd) return L('في أول سطر فارغ، فوق `<h1>`، اضغط `<header>`. وفي السطر الفارغ تحت `<h1>` اضغط `</header>`.', 'On the first empty line, above `<h1>`, tap `<header>`. On the empty line under `<h1>`, tap `</header>`.');
            if (hd.parentElement !== d.body) return L('`<header>` داخل جزء آخر. مكانه في أعلى `<body>`، قبل كل الأجزاء.', '`<header>` is inside another part. It goes at the top of `<body>`, before every other part.');
            if (!hd.querySelector('h1')) return L('`<h1>` خارج `<header>`. اضغط `<header>` في السطر الفارغ فوق `<h1>`، و `</header>` تحته.', '`<h1>` is outside `<header>`. Tap `<header>` on the empty line above `<h1>`, and `</header>` under it.');
            if (hd.querySelector('h2, p, main, footer')) return L('`<header>` يحمل أكثر من رأس الصفحة: أغلقه بـ `</header>` في السطر الفارغ تحت `<h1>` مباشرة.', '`<header>` holds more than the top of the page: close it with `</header>` on the empty line right under `<h1>`.');
            return L('أبقِ العنوان كما هو: `<h1>' + club + '</h1>`. اضغط «↶ تراجع».', 'Keep the heading as it is: `<h1>' + club + '</h1>`. Tap “↶ Undo”.');
          } },
        { t: L('قائمة التنقّل `<nav>` فيها الروابط الثلاثة', 'A `<nav>` holding the three links'),
          ok: d => { const n = d.querySelectorAll('nav'), as = [...d.querySelectorAll('a')]; return n.length === 1 && as.length === 3 && as.every(a => n[0].contains(a)) && !n[0].querySelector('h1, h2, p') && !n[0].closest('main, footer'); },
          hint: d => {
            const n = d.querySelectorAll('nav'), as = [...d.querySelectorAll('a')];
            if (!n.length) return L('في السطر الفارغ تحت `<h1>`، بعد `</header>`، اضغط `<nav>`. وفي السطر الفارغ تحت الروابط الثلاثة اضغط `</nav>`.', 'On the empty line under `<h1>`, after `</header>`, tap `<nav>`. On the empty line under the three links, tap `</nav>`.');
            if (n.length > 1) return L('`<nav>` واحد فقط. احذف الزائد.', 'One `<nav>` only. Delete the extra one.');
            if (as.length !== 3) return L('أبقِ الروابط الثلاثة كما هي. اضغط «↶ تراجع».', 'Keep the three links as they are. Tap “↶ Undo”.');
            if (!as.every(a => n[0].contains(a))) return L('رابط خارج `<nav>`: الروابط الثلاثة كلها بين `<nav>` و `</nav>`.', 'A link is outside `<nav>`: all three links go between `<nav>` and `</nav>`.');
            if (n[0].closest('main, footer')) return L('`<nav>` داخل جزء آخر. ضعه تحت `</header>`، قبل `<main>`.', '`<nav>` is inside another part. Put it under `</header>`, before `<main>`.');
            return L('`<nav>` للروابط فقط: أغلقه بـ `</nav>` في السطر الفارغ تحت آخر رابط.', '`<nav>` is for the links only: close it with `</nav>` on the empty line under the last link.');
          } },
        { t: L('المحتوى الرئيسي `<main>` فيه المباراة القادمة', 'A `<main>` holding the next match'),
          ok: d => { const m = d.querySelectorAll('main'); return m.length === 1 && m[0].parentElement === d.body && l18T(m[0].querySelector('h2')) === MATCH && m[0].querySelectorAll('p').length === 1 && !copy(d).some(p => m[0].contains(p)) && !m[0].querySelector('header, nav, footer, h1'); },
          hint: d => {
            const m = d.querySelector('main');
            if (!m) return L('في السطر الفارغ تحت الروابط، بعد `</nav>`، اضغط `<main>`. وفي السطر الفارغ تحت فقرة المباراة اضغط `</main>`.', 'On the empty line under the links, after `</nav>`, tap `<main>`. On the empty line under the match paragraph, tap `</main>`.');
            if (d.querySelectorAll('main').length > 1) return L('`<main>` واحد فقط في الصفحة. احذف الزائد.', 'Only one `<main>` per page. Delete the extra one.');
            if (m.querySelector('header, nav, h1')) return L('`<main>` يبدأ بعد `</nav>`، لا قبله.', '`<main>` starts after `</nav>`, not before it.');
            if (m.querySelector('footer')) return L('هنا `<footer>` هو آخر الصفحة كلها، لا جزء من المحتوى الرئيسي: اكتب `</main>` قبل `<footer>`.', 'Here `<footer>` is the bottom of the whole page, not part of the main content: write `</main>` before `<footer>`.');
            if (copy(d).some(p => m.contains(p))) return L('`</main>` يأتي قبل سطر ©: سطر حقوق النشر مكانه في `<footer>`.', '`</main>` comes before the © line: the copyright line belongs in `<footer>`.');
            if (!m.querySelector('h2') || !m.querySelector('p')) return L('عنوان المباراة وفقرتها داخل `<main>`: `<main>` فوق `<h2>`، و `</main>` تحت الفقرة.', 'The match heading and its paragraph go inside `<main>`: `<main>` above `<h2>`, `</main>` under the paragraph.');
            if (m.parentElement !== d.body) return L('`<main>` داخل جزء آخر. مكانه في `<body>` مباشرة، بعد `</nav>`.', '`<main>` is inside another part. It goes straight in `<body>`, after `</nav>`.');
            return L('أبقِ العنوان والفقرة كما هما. اضغط «↶ تراجع».', 'Keep the heading and the paragraph as they are. Tap “↶ Undo”.');
          } },
        { t: L('تذييل الصفحة `<footer>` فيه سطر ©', 'A `<footer>` holding the © line'),
          ok: d => { const f = d.querySelector('body > footer'); return !!f && d.querySelectorAll('footer').length === 1 && copy(d).length === 1 && f.contains(copy(d)[0]) && !f.querySelector('h1, h2, nav, main'); },
          hint: d => {
            const f = d.querySelector('footer');
            if (!f) return L('في السطر الفارغ تحت فقرة المباراة، بعد `</main>`، اضغط `<footer>`. وفي آخر سطر فارغ، تحت سطر ©، اضغط `</footer>`.', 'On the empty line under the match paragraph, after `</main>`, tap `<footer>`. On the last empty line, under the © line, tap `</footer>`.');
            if (!copy(d).length) return L('أبقِ سطر حقوق النشر كما هو. اضغط «↶ تراجع».', 'Keep the copyright line as it is. Tap “↶ Undo”.');
            if (!f.contains(copy(d)[0])) return L('سطر © خارج `<footer>`: ضعه بين `<footer>` و `</footer>`.', 'The © line is outside `<footer>`: put it between `<footer>` and `</footer>`.');
            return L('`<footer>` لآخر الصفحة فقط: افتحه بعد `</main>`.', '`<footer>` is for the bottom of the page only: open it after `</main>`.');
          } },
      ],
      pass: L('أربعة أجزاء بأسمائها، وصفر أخطاء ✓ انظر إلى المعاينة: كل جزء في إطاره.', 'Four parts with their names, and zero errors ✓ Look at the preview: each part is in its frame.'),
      onPass: e => {
        ckSay(e.msg, L('الصفحة نفسها للعين، لكن كل جزء صار له اسم. محرّك البحث وقارئ الشاشة والمبرمج الذي بعدك يشكرونك.', 'The same page to the eye, but every part now has a name. The search engine, the screen reader and the next programmer thank you.'), 'gold');
        ctx.done(e.el);
      } });
    root.append(plan, ed.el);
  } });

/* ===== 7 · one nav, the same links, on every page ===== */
SCENES.push({ id: 'samenav', star: true, name: ['قائمة لكل صفحة', 'A nav everywhere'], mins: 9,
  notes: l18Notes([
    ['ابدأ بالجوال: يضغط «حقائق»، ثم يحاول الوصول إلى «الترتيب». لا روابط في صفحة الحقائق: الزائر عالق، وزر ← وحده يعيده.', 'Start with the phone: he taps “Facts”, then tries to reach “Table”. The facts page has no links: the visitor is stuck, and only the ← button brings him back.'],
    ['الحل: القائمة نفسها `<nav>` في أعلى كل صفحة، تحت `</header>` كما في محطة «غلّف صفحتك»، بالروابط نفسها وبالترتيب نفسه. مفتاح «📋 لصق القائمة» يلصق قائمة `index.html` المنسوخة، كما يفعل المبرمج: نسخ ثم لصق.', 'The fix: the same `<nav>` at the top of every page, under `</header>` as in the “Wrap your page” station, with the same links in the same order. The “📋 Paste the nav” key pastes the nav copied from `index.html`, as a programmer does: copy, then paste.'],
    ['النجمة بعد الجولة: يصل إلى الصفحات الثلاث بروابط القائمة فقط.', 'The star comes after the tour: he reaches all three pages using the nav’s links only.'],
    ['صفحة الصور `gallery.html` التي بناها في الدرس 15 تنتظر النسخة الثانية من موقعه. نسخة اليوم ثلاث صفحات: الرئيسية والحقائق والترتيب.', 'His gallery page `gallery.html` from lesson 15 waits for version 2 of his site. Today’s version has three pages: home, facts and table.'],
  ]),
  render(root, ctx) {
    head(root, this, L('قائمة واحدة في كل صفحة', 'One nav on every page'),
      l18C(L('في `index.html` قائمة تنقّل `<nav>`. جرّب في الجوال: اضغط «حقائق»، ثم حاول الوصول إلى «الترتيب».', '`index.html` has a `<nav>`. Try it on the phone: tap “Facts”, then try to reach “Table”.')));
    const club = l18Club(), NAV = l18NavLines(), words = l18Words();
    const H1 = { 'facts.html': L('حقائق عن النادي', 'Club facts'), 'ranking.html': L('ترتيب الدوري', 'League table') };
    /* the layout of the station «wrap»: <header> with the <h1>, then <nav>, then <main> */
    const top = t => ['<header>', '<h1>' + t + '</h1>', '</header>'];
    const START = {
      'index.html': l18Page(club, [...top(club), ...NAV, '<main>', '<p>' + L('أهلاً بك في موقع النادي.', 'Welcome to the club’s website.') + '</p>', '</main>']),
      'facts.html': l18Page(L('حقائق عن نادي الصقور', 'Falcons Club facts'), [...top(H1['facts.html']), '', '<main>', '<ul>', '<li>' + L('ملعبنا في بريدة.', 'Our stadium is in Buraydah.') + '</li>', '<li>' + L('نتدرّب كل يوم.', 'We train every day.') + '</li>', '</ul>', '</main>']),
      'ranking.html': l18Page(L('ترتيب الدوري · نادي الصقور', 'League table · Falcons Club'), [...top(H1['ranking.html']), '', '<main>', '<p>' + L('فريقنا الثالث في الدوري هذا الموسم.', 'Our team is third in the league this season.') + '</p>', '</main>']),
    };
    /* the nav at the top: right under </header> (or inside the header, or first in <body>) */
    const navTop = d => { const n = d.querySelector('nav'), f = d.body.firstElementChild; return !!n && (f === n || (!!f && f.tagName === 'HEADER' && (f.nextElementSibling === n || n.parentElement === f))); };
    const site = Object.assign({}, START), passed = {}, reached = new Set(), tabs = {}, eds = {}, msg = h('p', { class: 'say' });
    let won = false, stuck = false;
    const chips = Object.fromEntries(L18_PAGES.map(p => [p, h('span', { class: 'chip l18-trip' }, h('span', { class: 'ltr' }, p))]));
    const tour = h('div', { class: 'row', hidden: true }, Object.values(chips));
    const finish = () => {
      if (won || L18_PAGES.some(p => !reached.has(p))) return;
      won = true; Snd.play('win');
      say(msg, L('القائمة نفسها في كل صفحة: الزائر لا يضيع أبداً، ويعرف دائماً أين هو. هذا موقع حقيقي.', 'The same nav on every page: the visitor never gets lost and always knows where he is. That is a real site.'), 'gold');
      ctx.done(br.el);
    };
    const br = l18Browser({ files: () => site, start: 'index.html', height: 210, onNav: i => {
      if (i.via !== 'link') return;
      if (!/<nav[\s>]/i.test(site[i.to] || '') && site[i.to] != null && !stuck) {
        stuck = true; say(msg, L('وصلت… لكن لا قائمة هنا! الزائر عالق، وزر ← وحده يعيده. الحل تحت: الصق القائمة نفسها في أعلى كل صفحة.', 'You got there… but there is no nav here! The visitor is stuck, and only ← brings him back. The fix is below: paste the same nav at the top of every page.'), 'no');
        l18Later(ctx, () => l18Show(tabBar), 600);
      }
      if (!passed['facts.html'] || !passed['ranking.html'] || !chips[i.to]) return;
      if (!reached.has(i.to)) { reached.add(i.to); chips[i.to].classList.add('l18-done'); Snd.play('good'); }
      if (!won && reached.size < 3) say(msg, L(`بقي ${3 - reached.size} من 3. اضغط رابطاً آخر في القائمة.`, `${3 - reached.size} of 3 left. Tap another link in the nav.`), 'ok');
      finish();
    } });
    const navOf = d => [...d.querySelectorAll('nav a')].map(a => l18Where(a.getAttribute('href')) + '|' + l18T(a));
    const WANT = L18_PAGES.map(p => p + '|' + words[p]).join();
    const show = file => Object.keys(eds).forEach(f => { eds[f].el.hidden = f !== file; tabs[f].classList.toggle('l18-on', f === file); });
    ['facts.html', 'ranking.html'].forEach(file => {
      tabs[file] = h('button', { class: 'l18-ftab', type: 'button', onclick: () => { show(file); Snd.play('click'); } }, h('span', { class: 'ltr' }, '📄 ' + file));
      eds[file] = l18Editor({ start: START[file], file: 'site/' + file, caret: '\n<main>', keys: [{ label: L('📋 لصق القائمة', '📋 Paste the nav'), text: NAV.join('\n') }],
        goals: [
          l18ZeroGoal(),
          { t: L('القائمة نفسها `<nav>` في أعلى الصفحة، تحت `</header>`', 'The same `<nav>` at the top of the page, under `</header>`'),
            ok: d => d.querySelectorAll('nav').length === 1 && navTop(d) && navOf(d).join() === WANT,
            hint: d => {
              const n = d.querySelectorAll('nav');
              if (!n.length) return L('في السطر الفارغ تحت `</header>` اضغط «📋 لصق القائمة».', 'On the empty line under `</header>`, tap “📋 Paste the nav”.');
              if (n.length > 1) return L('قائمة واحدة في الصفحة، لا اثنتان. اضغط «↶ تراجع».', 'One nav per page, not two. Tap “↶ Undo”.');
              if (!navTop(d)) return L('القائمة في أعلى الصفحة: تحت `</header>` مباشرة، قبل `<main>`. اضغط «↶ تراجع»، ثم الصقها في السطر الفارغ تحت `</header>`.', 'The nav goes at the top of the page: right under `</header>`, before `<main>`. Tap “↶ Undo”, then paste it on the empty line under `</header>`.');
              return L('الروابط يجب أن تكون نفسها التي في `index.html`. اضغط «↶ تراجع» والصق القائمة من جديد.', 'The links must be the same as in `index.html`. Tap “↶ Undo” and paste the nav again.');
            } },
          { t: L('الصفحة باقية بعنوانها `<h1>`', 'The page keeps its `<h1>`'), ok: d => l18T(d.querySelector('body h1')) === H1[file] && d.querySelectorAll('h1').length === 1,
            hint: L('أبقِ عنوان الصفحة كما هو: `<h1>' + H1[file] + '</h1>`. اضغط «↶ تراجع».', 'Keep the page’s heading as it is: `<h1>' + H1[file] + '</h1>`. Tap “↶ Undo”.') },
        ],
        pass: L('القائمة في مكانها ✓ جرّبها في الجوال فوق.', 'The nav is in place ✓ Try it on the phone above.'),
        onRun: res => { site[file] = res.code; br.open(file); l18Later(ctx, () => l18Show(br.el), 200); },
        onPass: () => {
          passed[file] = 1; tabs[file].classList.add('l18-done');
          const other = file === 'facts.html' ? 'ranking.html' : 'facts.html';
          if (!passed[other]) { ckSay(msg, L('صفحة جاهزة. افتح تبويب `' + other + '` والصق القائمة فيها أيضاً.', 'One page is ready. Open the `' + other + '` tab and paste the nav there too.'), 'ok'); return; }
          tour.hidden = false;
          say(msg, L('الصفحات الثلاث فيها القائمة نفسها. الآن تجوّل في الجوال: اضغط روابط القائمة حتى تصل إلى الصفحات الثلاث.', 'All three pages have the same nav. Now tour on the phone: tap the nav’s links until you reach all three pages.'), 'gold');
          l18Later(ctx, () => l18Show(br.el), 300);
        } });
    });
    show('facts.html');
    const tabBar = h('div', { class: 'l18-ftabs' }, Object.values(tabs));
    root.append(h('p', { class: 'sec-label' }, L('🔎 موقعك في الجوال', '🔎 Your site on the phone')), br.el, tour, msg, tabBar, h('div', { class: 'l18-nopv' }, Object.values(eds).map(e => e.el)));
  } });

/* ===== 8 · one h1, and a good title ===== */
SCENES.push({ id: 'h1title', star: true, name: ['عنوان واسم', 'h1 and title'], mins: 5,
  notes: l18Notes([
    ['`<title>` لا يظهر داخل الصفحة: يظهر في تبويب المتصفح، وكثيراً ما يعرضه محرّك البحث عنواناً للنتيجة. لهذا كل صفحة تأخذ عنواناً قصيراً واضحاً خاصاً بها.', '`<title>` does not show inside the page: it shows on the browser tab, and a search engine often shows it as the result’s headline. So each page gets its own short, clear title.'],
    ['`<h1>` واحد في الصفحة عادة جيدة، لا قانون: هو اسم الصفحة الكبير، وما تحته `<h2>`.', 'One `<h1>` per page is a good habit, not a law: it is the page’s big name, and what comes under it is `<h2>`.'],
    ['إن سأل عن حجم الخط: هذا عمل CSS، درس المرة القادمة.', 'If he asks about the text size: that is CSS’s job, next lesson.'],
  ]),
  render(root, ctx) {
    head(root, this, l18C(L('عنوان `<h1>` واحد، واسم `<title>` جيد', 'One `<h1>`, and a good `<title>`')), L('ثلاث صفحات من موقعك مفتوحة في المتصفح. أعطِ كل صفحة اسماً يفهمه الزائر.', 'Three pages of your site are open in the browser. Give each page a name the visitor understands.'));
    const PAGE = L('صفحة', 'Page');
    const tabs = [0, 1, 2].map(() => h('span', { class: 'l18-tab' }, h('i', {}, '📄'), h('span', {}, PAGE)));
    const setTab = (i, t) => { tabs[i].lastChild.textContent = t; tabs[i].classList.add('l18-on'); replay(tabs[i], 'in'); };
    const strip = h('div', { class: 'l18-tabs' }, tabs);
    const second = h('div', { class: 'l18-ol l18-bad' }, h('b', {}, 'h1'), h('span', {}, L('المباراة القادمة', 'The next match')));
    const outline = h('div', { class: 'l18-outline', hidden: true }, h('div', { class: 'l18-olk' }, '📑 index.html'), h('div', { class: 'l18-ol' }, h('b', {}, 'h1'), h('span', {}, l18Club())), second);
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(strip, outline, card, msg);
    l18Steps(ctx, card, msg, [
      { q: L('كل التبويبات اسمها «صفحة». أيّ عنوان `<title>` أفضل لصفحة الحقائق `facts.html`؟', 'Every tab is called “Page”. Which `<title>` is best for the facts page `facts.html`?'),
        opts: [[L('حقائق عن نادي الصقور', 'Falcons Club facts'), true], [L('صفحة 2', 'Page 2'), false, L('«صفحة 2» لا يقول شيئاً عمّا في الصفحة.', '“Page 2” says nothing about what is in the page.')],
          ['`facts.html`', false, L('هذا اسم الملف. اكتب اسماً يفهمه الزائر.', 'That is the file name. Write a name the visitor understands.')]],
        ok: L('صحيح: اسم قصير يقول ما في الصفحة. انظر إلى التبويب.', 'Correct: a short name that says what is in the page. Look at the tab.'), after: () => setTab(1, L('حقائق عن نادي الصقور', 'Falcons Club facts')) },
      { q: L('وصفحة الترتيب `ranking.html`؟', 'And the table page `ranking.html`?'),
        opts: [[L('ترتيب الدوري · نادي الصقور', 'League table · Falcons Club'), true], [L('اضغط هنا', 'Click here'), false, L('هذا ليس اسماً لصفحة. ماذا في الصفحة؟', 'That is not a name for a page. What is in the page?')],
          [L('ترتيب ترتيب دوري دوري نادي صقور بريدة كرة', 'table table league league club falcons buraydah football'), false, L('العنوان الجيد قصير وواضح، بلا كلمات مكرّرة.', 'A good title is short and clear, with no repeated words.')]],
        ok: L('صحيح: قصير وواضح.', 'Correct: short and clear.'), after: () => setTab(2, L('ترتيب الدوري · نادي الصقور', 'League table · Falcons Club')) },
      { q: L('وأين يظهر عنوان `<title>`؟', 'And where does the `<title>` show?'),
        opts: [[L('في تبويب المتصفح، وكثيراً ما يظهر في نتائج البحث', 'On the browser tab, and often in search results'), true],
          [L('في أعلى الصفحة بخط كبير', 'At the top of the page in big letters'), false, L('هذا عمل `<h1>`. أما `<title>` فلا يظهر داخل الصفحة.', 'That is the job of `<h1>`. The `<title>` does not show inside the page.')],
          [L('لا يظهر أبداً', 'It never shows'), false, L('انظر إلى التبويبات فوق: ماذا تغيّر حين اخترت العنوان؟', 'Look at the tabs above: what changed when you picked the title?')]],
        ok: L('صحيح: في التبويب، وكثيراً ما يعرضه محرّك البحث عنواناً لنتيجتك.', 'Correct: on the tab, and a search engine often shows it as your result’s headline.'), after: () => setTab(0, l18Club()) },
      { q: L('في صفحة النادي عنوانان `<h1>`. ما العادة الجيدة؟', 'The club page has two `<h1>` headings. What is the good habit?'),
        before: () => { outline.hidden = false; l18Show(outline); },
        opts: [[L('`<h1>` واحد هو اسم الصفحة، والثاني `<h2>`', 'One `<h1>` is the page’s name, and the second is `<h2>`'), true],
          [L('كل عنوان مهم يكون `<h1>`', 'Every important heading is an `<h1>`'), false, L('الصفحة لها اسم كبير واحد، مثل غلاف الكتاب. العادة الجيدة: `<h1>` واحد، وما تحته `<h2>`.', 'A page has one big name, like a book’s cover. The good habit: one `<h1>`, and `<h2>` under it.')],
          [L('`<h1>` لتكبير الخط فقط', '`<h1>` is only for big letters'), false, L('حجم الخط عمل CSS، درس المرة القادمة. `<h1>` يقول: هذا اسم الصفحة.', 'The text size is CSS’s job, next lesson. `<h1>` says: this is the page’s name.')]],
        ok: L('صحيح: `<h1>` واحد في الصفحة عادة جيدة.', 'Correct: one `<h1>` per page is a good habit.'),
        after: () => { second.classList.remove('l18-bad'); second.firstChild.textContent = 'h2'; second.style.marginInlineStart = '16px'; } },
    ], el => {
      card.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L('كل صفحة باسمها، و h1 واحد', 'Each page with its name, and one h1')));
      say(msg, ckIso(L('اسم `<title>` قصير واضح لكل صفحة، و `<h1>` واحد هو اسمها الكبير.', 'A short, clear `<title>` for each page, and one `<h1>` as its big name.')), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 9 · read the checker's messages (English) ===== */
SCENES.push({ id: 'messages', star: true, name: ['رسائل المدقّق', 'Checker messages'], mins: 6,
  notes: l18Notes([
    ['المدقّق يكتب بالإنجليزية. كلمات قليلة تتكرّر كثيراً: must يجب، missing ناقص، required مطلوب، stray زائد (شارد)، duplicate مكرّر، unclosed غير مغلق.', 'The checker writes in English. A few words come up again and again: must, missing, required, stray, duplicate, unclosed.'],
    ['دعه يقرأ كل رسالة بصوت مسموع قبل أن يختار. فهم نصف الكلمات يكفي ليعرف الخطأ.', 'Let him read each message aloud before he chooses. Understanding half the words is enough to know the mistake.'],
    ['هذه رسائل مدقّق التدريب. رسائل validator.w3.org قريبة منها، لكن كلماتها قد تختلف قليلاً.', 'These are the practice checker’s messages. The messages of validator.w3.org are close to them, but their words can differ a little.'],
  ]),
  render(root, ctx) {
    head(root, this, L('اقرأ رسالة المدقّق', 'Read the checker’s message'), L('المدقّق يكتب بالإنجليزية. اقرأ كل رسالة بصوت مسموع، ثم اختر معناها.', 'The checker writes in English. Read each message aloud, then choose what it means.'));
    const row = en => h('span', { class: 'l18-err l18-errq' }, h('span', { class: 'l18-err-en' }, h('b', {}, 'Error'), h('span', {}, rich(en))));
    const Q = (en, right, wrong, ok) => ({ q: h('span', {}, row(en), h('span', { class: 'l18-qline' }, L('ماذا تقول هذه الرسالة؟', 'What does this message say?'))), opts: [[right, true], ...wrong.map(w => [w[0], false, w[1]])], ok });
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    l18Steps(ctx, card, msg, [
      Q('An `<img>` element must have an `alt` attribute.', L('الصورة يجب أن يكون لها نص بديل `alt`', 'The picture must have alt text'),
        [[L('الصورة كبيرة جداً', 'The picture is too big'), L('لا شيء عن الحجم في الرسالة. ابحث عن الكلمة alt.', 'Nothing about the size in the message. Look for the word alt.')], [L('ملف الصورة غير موجود', 'The picture file does not exist'), L('الرسالة لا تذكر الملف. ماذا تذكر بعد must have؟', 'The message does not mention the file. What comes after must have?')]],
        L('صحيح. must = يجب.', 'Correct. must = it has to.')),
      Q('Stray end tag `</h2>`.', L('وسم إغلاق `</h2>` زائد: لا يوجد قبله `<h2>` مفتوح', 'An extra closing tag `</h2>`: no open `<h2>` before it'),
        [[L('ينقص وسم الإغلاق `</h2>`', 'The closing tag `</h2>` is missing'), L('stray معناها شارد، زائد عن الحاجة، لا ناقص.', 'stray means extra, wandering, not missing.')], [L('العنوان `<h2>` فارغ', 'The `<h2>` heading is empty'), L('الرسالة عن end tag: وسم الإغلاق.', 'The message is about an end tag: the closing tag.')]],
        L('صحيح. stray = زائد، و end tag = وسم الإغلاق.', 'Correct. stray = extra, end tag = closing tag.')),
      Q('Duplicate ID `email`.', L('الاسم `id="email"` مكتوب مرتين', '`id="email"` is written twice'),
        [[L('البريد الإلكتروني خطأ', 'The email address is wrong'), L('الرسالة عن ID، لا عن البريد نفسه. duplicate معناها مكرّر.', 'The message is about an ID, not the email itself. duplicate means repeated.')], [L('ينقص `id`', 'An `id` is missing'), L('duplicate معناها مكرّر، لا ناقص.', 'duplicate means repeated, not missing.')]],
        L('صحيح. duplicate = مكرّر. لكل عنصر `id` خاص به.', 'Correct. duplicate = repeated. Each element gets its own `id`.')),
      Q('Unclosed element `<nav>`.', L('الوسم `<nav>` فُتح ولم يُغلق', 'The `<nav>` tag was opened and never closed'),
        [[L('الوسم `<nav>` زائد', 'The `<nav>` tag is extra'), L('unclosed = غير مغلق: un تعني «غير».', 'unclosed = not closed: un means “not”.')], [L('`<nav>` في المكان الخطأ', '`<nav>` is in the wrong place'), L('الرسالة لا تذكر المكان. ما معنى closed؟', 'The message does not mention the place. What does closed mean?')]],
        L('صحيح. unclosed = غير مغلق.', 'Correct. unclosed = not closed.')),
      Q('Element `<head>` is missing a required `<title>`.', L('ينقص `<head>` عنوانُ الصفحة `<title>`', '`<head>` is missing the page’s `<title>`'),
        [[L('`<title>` مكتوب مرتين', '`<title>` is written twice'), L('missing معناها ناقص، لا مكرّر.', 'missing means not there, not repeated.')], [L('`<head>` زائد', '`<head>` is extra'), L('الرسالة تقول إن شيئاً ناقص داخل `<head>`: ما هو؟', 'The message says something is missing inside `<head>`: what is it?')]],
        L('صحيح. missing = ناقص، و required = مطلوب.', 'Correct. missing = not there, required = needed.')),
    ], el => {
      card.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L('خمس رسائل قرأتها بالإنجليزية', 'Five messages you read in English')));
      say(msg, L('must يجب · missing ناقص · stray زائد · duplicate مكرّر · unclosed غير مغلق. الآن صلّح صفحة كاملة حتى الصفر.', 'must · missing · stray · duplicate · unclosed. Now fix a whole page down to zero.'), 'gold');
      ctx.done(el);
    });
  } });
