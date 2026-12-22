/* ===== 5 · video: width and poster ===== */
SCENES.push({ id: 'video', star: true, name: ['ملخص المباراة', 'Match summary'], mins: 7,
  notes: l17Notes([
    ['دعه يشغّل أولاً: الفيديو أعرض من الجوال (يجب أن يسحب المعاينة جانباً ليراه كله)، وقبل التشغيل لا صورة تدلّ على ما فيه.', 'Let him run it first: the video is wider than the phone (he has to slide the preview sideways to see all of it), and before it plays no picture shows what it is about.'],
    ['مفتاح `width="` يكتب مسافة ثم بداية الخاصية: يكتب هو الرقم، ثم يغلق القيمة بمفتاح `"`. وكذلك `poster="`.', 'The `width="` key types a space, then the start of the attribute: he types the number, then closes the value with the `"` key. The same for `poster="`.'],
    ['width عرض الفيديو بالبكسل. 300 يناسب شاشة الجوال هنا. و poster صورة الغلاف: تظهر مكان الفيديو قبل أن يبدأ.', 'width is the video’s width in pixels. 300 fits the phone screen here. poster is the cover picture: it shows in place of the video before it starts.'],
    ['ملف الفيديو امتداده `.mp4`. بدون poster يعرض المتصفح أول لقطة من الفيديو، أو مربعاً فارغاً حتى يبدأ التشغيل.', 'A video file ends in .mp4. Without a poster the browser shows the video’s first frame, or an empty box until it plays.'],
  ]),
  render(root, ctx) {
    head(root, this, L('ملخص المباراة في صفحتك', 'The match summary in your page'),
      [l17Term('فيديو', 'video'), h('span', {}, rich(L(': الوسم `<video>` يضع ملف فيديو `.mp4` في الصفحة. شغّل الكود أولاً، ثم أصلح ما تراه.', ': the `<video>` tag puts an `.mp4` video file on the page. Run the code first, then fix what you see.')))]);
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const start = L('<p>🎬 ملخص المباراة:</p>', '<p>🎬 The match summary:</p>') + '\n<video src="match.mp4" controls></video>';
    const vd = d => d.querySelector('body video');
    const ed = l17Editor({ start, file: 'site/media.html', keys: [l17AttKey('width'), l17AttKey('poster')], caret: '></video>',
      goals: [
        l17SpaceGoal(),
        { t: L('الفيديو `match.mp4` بأزراره `controls`', 'The video `match.mp4` with its `controls`'),
          ok: (d, c) => !!vd(d) && vd(d).hasAttribute('controls') && l17Att(c, 'video', 'src') === 'match.mp4',
          hint: (d, c) => (l17Bare(c, 'video', 'src') ? l17Quotes('src="match.mp4"') : !(vd(d) && vd(d).hasAttribute('controls')) ? L('أبقِ `controls` داخل وسم الفتح `<video …>`، قبل علامة `>`.', 'Keep `controls` inside the opening tag `<video …>`, before the `>` sign.')
            : L('ملف الفيديو في المجلد اسمه `match.mp4`: `src="match.mp4"`', 'The video file in the folder is called `match.mp4`: `src="match.mp4"`')) },
        { t: L('عرض يناسب الجوال: `width="300"`', 'A width that fits the phone: `width="300"`'), ok: (d, c) => l17W(c, 'video'),
          hint: (d, c) => (l17Att(c, 'video', 'width') == null && !l17Bare(c, 'video', 'width') ? L('انظر: الفيديو أعرض من الجوال! داخل وسم الفتح أضف `width="300"`.', 'Look: the video is wider than the phone! Inside the opening tag add `width="300"`.') : l17WHint(c, 'video')) },
        { t: L('صورة الغلاف: `poster="match.jpg"`', 'A cover picture: `poster="match.jpg"`'), ok: (d, c) => l17Att(c, 'video', 'poster') === 'match.jpg',
          hint: (d, c) => (l17Bare(c, 'video', 'poster') ? l17Quotes('poster="match.jpg"') : l17Att(c, 'video', 'poster') != null ? L('صورة الغلاف في المجلد اسمها `match.jpg`: `poster="match.jpg"`', 'The cover picture in the folder is called `match.jpg`: `poster="match.jpg"`')
            : L('قبل التشغيل لا صورة تدلّ على الفيديو. أضف صورة غلاف داخل وسم الفتح: `poster="match.jpg"`', 'Before it plays, no picture shows what the video is about. Add a cover picture inside the opening tag: `poster="match.jpg"`')) },
        l17ClosedGoal(),
      ],
      pass: L('فيديو بعرض الجوال، وصورة غلاف من الملعب! اضغط ▶ داخل المعاينة.', 'A video as wide as the phone, with a cover picture of the stadium! Tap ▶ inside the preview.'),
      onPass: () => {
        card.hidden = false;
        runQuiz(ctx, card, msg, [{ q: l17I(L('ما عمل `poster="match.jpg"`؟', 'What does `poster="match.jpg"` do?')),
          opts: [[L('صورة تظهر مكان الفيديو قبل أن يبدأ التشغيل', 'A picture that shows in place of the video before it starts playing'), true], [L('اسم الفيديو', 'The video’s name'), false], [L('يجعل الفيديو أكبر', 'It makes the video bigger'), false]],
          ok: L('صحيح: صورة الغلاف (poster). والعرض (width) بالبكسل يجعل الفيديو على قدّ الشاشة.', 'Correct: the cover picture, poster. And width, in pixels, makes the video fit the screen.'),
          no: L('اضغط «↺ من البداية» ثم «▶ شغّل»: كيف كانت الشاشة قبل poster؟', 'Press “↺ Start over”, then “▶ Run”: what did the screen look like before poster?') }], (n, el) => {
          ckSay(msg, L('`<video src="match.mp4" controls width="300" poster="match.jpg">`: ملف، وأزرار، وعرض، وغلاف.', '`<video src="match.mp4" controls width="300" poster="match.jpg">`: a file, buttons, a width and a cover.'), 'gold');
          ctx.done(el);
        });
        l17Later(ctx, () => l17Show(card), 500);
      } });
    root.append(l17Files(['goal.mp3', 'match.mp4', 'match.jpg']), ed.el, card, msg);
  } });

/* ===== 6 · embed a map: Share → Embed a map → Copy HTML, then paste it (a drawn maps website: the real option is only on a computer) ===== */
const l17MapCode = () => '<iframe src="https://www.google.com/maps/embed?pb=..." width="600" height="450"></iframe>';
SCENES.push({ id: 'embed', star: true, name: ['خريطة في صفحتك', 'A map inside'], mins: 9,
  notes: l17Notes([
    ['هذا موقع خرائط مرسوم، نحاكي به ما يحدث على الكمبيوتر. «تضمين خريطة» موجود في موقع خرائط Google على الكمبيوتر فقط، لا في تطبيق الجوال: «مشاركة» (Share)، ثم «تضمين خريطة» (Embed a map)، ثم «نسخ HTML» (Copy HTML).', 'This is a drawn maps website: we simulate what happens on a computer. “Embed a map” is only on the Google Maps website on a computer, not in the phone app: Share, then Embed a map, then Copy HTML.'],
    ['الفرق المهم: الرابط يأخذ الزائر بعيداً إلى موقع الخرائط. التضمين يضع الخريطة داخل صفحته هو.', 'The key difference: a link takes the visitor away to the maps site. Embedding puts the map inside his own page.'],
    ['الكود المنسوخ طويل جداً في الحقيقة، ولا أحد يكتبه بيده: يُنسخ ويُلصق. هنا اختصرناه بثلاث نقاط. وعرضه `width="600"`، أعرض من الجوال، فيغيّره إلى 300.', 'The copied code is very long in real life, and nobody types it: it is copied and pasted. Here it is shortened with three dots. Its `width="600"` is wider than the phone, so he changes it to 300.'],
    ['title في الإطار يقرؤه قارئ الشاشة، فيعرف الكفيف ما في الإطار. الكود المنسوخ لا يأتي به، فنضيفه نحن.', 'A title on the frame is read by the screen reader, so a blind visitor knows what the frame holds. The copied code does not include one, so we add it.'],
  ]),
  render(root, ctx) {
    head(root, this, L('خريطة الملعب داخل صفحتك', 'The stadium’s map inside your page'),
      [l17Term('التضمين', 'embed'), L(': أن تضع في صفحتك محتوى من موقع آخر، مثل خريطة. خيار «تضمين خريطة» في موقع الخرائط على الكمبيوتر، لا في تطبيق الجوال. هنا نحاكيه لك.', ': putting content from another site inside your page, like a map. The “Embed a map” option is on the maps website on a computer, not in the phone app. Here we simulate it.')]);
    const msg = h('p', { class: 'say' }), ask = h('p', { class: 'mission l17-step' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    let step = 0;
    const no = (ar, en) => { Snd.play('bad'); say(msg, L(ar, en), 'no'); };
    const bShare = h('button', { class: 'l17-mbtn', type: 'button', onclick: () => {
      if (step !== 0) return;
      step = 1; panel.hidden = false; Snd.play('pick'); msg.textContent = '';
      ask.textContent = L('اختر ما تريد: أن ترسل رابطاً، أم أن تضع الخريطة داخل صفحتك؟', 'Choose: send a link, or put the map inside your page?'); l17Show(panel);
    } }, '↗ ' + L('مشاركة', 'Share'));
    const other = (t, ar, en) => h('button', { class: 'l17-mbtn', type: 'button', onclick: () => { if (step === 0) no(ar, en); } }, t);
    const body = h('div', { class: 'l17-mbody' });
    const tabLink = h('button', { class: 'l17-mtab', type: 'button', onclick: () => {
      if (step !== 1) return;
      tabLink.classList.add('l17-on'); tabEmb.classList.remove('l17-on');
      body.replaceChildren(h('code', { class: 'l17-mcode' }, 'https://maps.app.goo.gl/…'));
      no('الرابط يأخذ الزائر بعيداً، إلى موقع الخرائط. نريد الخريطة داخل صفحتك: «تضمين خريطة».', 'A link takes the visitor away, to the maps site. We want the map inside your page: “Embed a map”.');
    } }, L('إرسال رابط', 'Send a link'));
    const copy = h('button', { class: 'btn', type: 'button', onclick: () => {
      if (step !== 2) return;
      step = 3; copy.textContent = L('✓ نُسخ', '✓ Copied'); copy.disabled = true; Snd.play('good');
      say(msg, L('نُسخ الكود! الآن الصقه في صفحتك.', 'The code is copied! Now paste it into your page.'), 'ok');
      ask.replaceChildren(...rich(L('اضغط في آخر سطر فارغ من الكود، ثم مفتاح «📋 لصق». ثم شغّل.', 'Tap the empty last line of the code, then the “📋 Paste” key. Then run.')));
      edWrap.hidden = false; l17Later(ctx, () => l17Show(edWrap), 300);
    } }, L(['نسخ HTML ', h('bdi', { class: 'l17-en' }, '(Copy HTML)')], 'Copy HTML'));
    const tabEmb = h('button', { class: 'l17-mtab', type: 'button', onclick: () => {
      if (step !== 1) return;
      step = 2; tabEmb.classList.add('l17-on'); tabLink.classList.remove('l17-on'); Snd.play('pick'); msg.textContent = '';
      body.replaceChildren(h('code', { class: 'l17-mcode' }, l17MapCode()), copy);
      ask.textContent = L('هذا كود التضمين. انسخه.', 'This is the embed code. Copy it.');
    } }, L(['تضمين خريطة ', h('bdi', { class: 'l17-en' }, '(Embed a map)')], 'Embed a map'));
    const panel = h('div', { class: 'l17-mpanel', hidden: true }, h('div', { class: 'l17-mtabs' }, tabLink, tabEmb), body);
    const app = h('div', { class: 'l17-maps' },
      h('div', { class: 'l17-mtop' }, h('b', {}, '🗺️ ' + L('الخرائط', 'Maps')), h('span', { class: 'l17-msearch' }, '🔍 ' + L('ملعب نادي الصقور، بريدة', 'Falcons Club stadium, Buraydah'))),
      h('div', { class: 'l17-mmap' }, h('img', { src: L17_PIC.map, alt: '' }), h('span', { class: 'l17-mpin' }, h('b', {}, '📍'), h('span', {}, L('ملعب نادي الصقور', 'Falcons Club stadium')))),
      h('div', { class: 'l17-macts' }, other('🧭 ' + L('الاتجاهات', 'Directions'), 'الاتجاهات تدلّك على الطريق. لوضع الخريطة في صفحتك ابدأ بـ «مشاركة».', 'Directions show you the way. To put the map in your page, start with “Share”.'),
        other('☆ ' + L('حفظ', 'Save'), 'الحفظ يضعها في قائمتك أنت فقط. لوضعها في صفحتك ابدأ بـ «مشاركة».', 'Saving only adds it to your own list. To put it in your page, start with “Share”.'), bShare),
      panel);
    const start = L('<h2>ملعبنا</h2>\n<p>تعال وشجّع فريقك في بريدة!</p>\n', '<h2>Our stadium</h2>\n<p>Come and cheer for your team in Buraydah!</p>\n');
    const ed = l17Editor({ start, file: 'site/media.html', caret: start.length,
      keys: [{ label: L('📋 لصق', '📋 Paste'), text: l17MapCode() }, l17AttKey('width'), l17AttKey('title')],
      goals: [
        l17SpaceGoal(),
        { t: L('خريطة واحدة: `<iframe src="…">`', 'One map: `<iframe src="…">`'), ok: (d, c) => d.querySelectorAll('body iframe').length === 1 && /^https:\/\/\S+$/i.test(l17Att(c, 'iframe', 'src') || ''),
          hint: (d, c) => {
            const n = d.querySelectorAll('body iframe').length;
            if (n > 1) return L(`عندك ${n} خرائط، والمطلوب خريطة واحدة. اضغط «↶ تراجع».`, `You have ${n} maps, and we want one. Tap “↶ Undo”.`);
            return /<iframe/i.test(c) ? L('رابط الخريطة `src` يبدأ بـ `https://` بين علامتي تنصيص. اضغط «↺ من البداية» ثم الصق من جديد.', 'The map’s link `src` starts with `https://`, between quote marks. Press “↺ Start over”, then paste again.')
              : L('اضغط في آخر سطر فارغ من الكود، ثم مفتاح «📋 لصق».', 'Tap the empty last line of the code, then the “📋 Paste” key.');
          } },
        { t: L('عرض يناسب الجوال: `width="300"`', 'A width that fits the phone: `width="300"`'), ok: (d, c) => l17W(c, 'iframe'), hint: (d, c) => l17WHint(c, 'iframe') },
        { t: L('عنوان للإطار: `title`', 'A title for the frame: `title`'), ok: (d, c) => (l17Att(c, 'iframe', 'title') || '').length >= 3,
          hint: (d, c) => (l17Bare(c, 'iframe', 'title') ? l17Quotes(L('title="خريطة ملعب النادي"', 'title="Map of the club’s stadium"'))
            : l17Att(c, 'iframe', 'title') != null ? L('العنوان قصير جداً: اكتب ما في الإطار، مثل `title="خريطة ملعب النادي"`', 'The title is too short: say what the frame holds, like `title="Map of the club’s stadium"`')
            : L('أخيراً: عنوان يقرؤه قارئ الشاشة للكفيف. داخل `<iframe>` أضف `title="خريطة ملعب النادي"`', 'Last: a title the screen reader reads to a blind visitor. Inside `<iframe>` add `title="Map of the club’s stadium"`')) },
        l17ClosedGoal(),
      ],
      pass: L('الخريطة داخل صفحتك، على قدّ الجوال، ولها عنوان ✓', 'The map is inside your page, as wide as the phone, with a title ✓'),
      onPass: () => {
        card.hidden = false;
        runQuiz(ctx, card, msg, [{ q: L('ما الإطار iframe؟', 'What is an iframe?'),
          opts: [[L('إطار يعرض صفحة من موقع آخر داخل صفحتك', 'A frame that shows a page from another site inside your page'), true], [L('صورة ثابتة للخريطة', 'A still picture of the map'), false], [L('رابط يفتح موقع الخرائط', 'A link that opens the maps site'), false]],
          ok: L('صحيح: إطار (iframe) يعرض صفحة داخل صفحة. الخريطة حيّة: يكبّرها الزائر ويحرّكها.', 'Correct: an iframe shows a page inside a page. The map is live: the visitor can zoom and move it.'),
          no: L('هل غادرت صفحتك؟ لا. الخريطة جاءت من موقع آخر وظهرت داخل صفحتك.', 'Did you leave your page? No. The map came from another site and showed up inside your page.') }], (n, el) => {
          say(msg, L('هذا هو التضمين (embed): نسخ، ولصق، ثم تعديل صغير. وكذلك يُضمَّن فيديو يوتيوب.', 'That is embedding: copy, paste, then a small change. A YouTube video is embedded the same way.'), 'gold');
          ctx.done(el);
        });
        l17Later(ctx, () => l17Show(card), 500);
      } });
    const edWrap = h('div', { class: 'l17-edwrap', hidden: true }, ed.el);
    ask.textContent = L('أين تجد كود الخريطة؟ اضغط الزر الصحيح في موقع الخرائط.', 'Where do you find the map’s code? Tap the right button on the maps website.');
    root.append(app, ask, msg, edWrap, card);
  } });

/* ===== 7 · which tag? a file of your own, or something from another site ===== */
SCENES.push({ id: 'which', star: true, name: ['أيّ وسم؟', 'Which tag?'], mins: 4,
  notes: l17Notes([
    ['القاعدة: ملف في مجلد موقعه ينتهي بـ `.mp3` ← `<audio>`، وبـ `.mp4` ← `<video>`. وشيء يعيش في موقع آخر (خريطة، فيديو يوتيوب) ← `<iframe>`.', 'The rule: a file in his site folder ending in .mp3 → `<audio>`, ending in .mp4 → `<video>`. Something that lives on another site (a map, a YouTube video) → `<iframe>`.'],
    ['فيديو يوتيوب ليس ملفاً عنده. في موقع يوتيوب على الكمبيوتر: «مشاركة» ثم «تضمين» يعطيه كود `<iframe>` جاهزاً، مثل الخريطة تماماً (تطبيق الجوال ليس فيه «تضمين»).', 'A YouTube video is not a file he has. On the YouTube website on a computer, Share then Embed gives him ready `<iframe>` code, just like the map (the phone app has no Embed).'],
  ]),
  render(root, ctx) {
    head(root, this, L('أيّ وسم لكل واحد؟', 'Which tag for each one?'), L('ملف عندك، أم شيء من موقع آخر؟ اضغط الوسم المناسب لكل بطاقة.', 'A file you have, or something from another site? Tap the right tag for each card.'));
    const fin = h('div', { class: 'film-quiz', hidden: true });
    sortGame(root, ctx, {
      cls: 'l17-three',
      bins: { l17a: [l17I('`<audio>`'), L('صوت', 'audio'), l17I('ملف `.mp3` من موقعك'), 'An .mp3 file from your site'], l17v: [l17I('`<video>`'), L('فيديو', 'video'), l17I('ملف `.mp4` من موقعك'), 'An .mp4 file from your site'], l17i: [l17I('`<iframe>`'), L('إطار', 'iframe'), 'محتوى من موقع آخر', 'Content from another site'] },
      items: [
        ['🎙️', 'صوت المعلّق: goal.mp3', 'The commentator: goal.mp3', 'l17a'],
        ['📣', 'هتاف الجمهور: chant.mp3', 'The fans’ chant: chant.mp3', 'l17a'],
        ['🎬', 'ملخص المباراة: match.mp4', 'The match summary: match.mp4', 'l17v'],
        ['🏃', 'تمرين الفريق: training.mp4', 'The team’s training: training.mp4', 'l17v'],
        ['🗺️', 'خريطة الملعب من موقع خرائط', 'The stadium’s map from a maps site', 'l17i'],
        ['📺', 'فيديو من يوتيوب', 'A video from YouTube', 'l17i'],
      ],
      yes: it => l17I(it[3] === 'l17i' ? L('صحيح! من موقع آخر، فيُضمَّن بإطار.', 'Correct! It is from another site, so it is embedded with a frame.') : it[3] === 'l17a' ? L('صحيح! `.mp3` ملف صوت.', 'Correct! .mp3 is a sound file.') : L('صحيح! `.mp4` ملف فيديو.', 'Correct! .mp4 is a video file.')),
      hint: it => l17I(it[3] === 'l17i' ? L('هذا ليس ملفاً في مجلدك: يعيش في موقع آخر. ما الذي يعرض موقعاً آخر داخل صفحتك؟', 'This is not a file in your folder: it lives on another site. What shows another site inside your page?')
        : it[3] === 'l17a' ? L('انظر إلى آخر الاسم: `.mp3` ملف صوت.', 'Look at the end of the name: .mp3 is a sound file.') : L('انظر إلى آخر الاسم: `.mp4` ملف فيديو.', 'Look at the end of the name: .mp4 is a video file.')),
      end: (c, msg) => {
        fin.hidden = false;
        fin.replaceChildren(h('p', { class: 'q-text' }, L('فيديو من يوتيوب ليس ملفاً في مجلدك. كيف يدخل صفحتك؟', 'A YouTube video is not a file in your folder. How does it get into your page?')),
          options(shuffle([[l17C(L('بالتضمين (embed): الوسم `<iframe>`', 'By embedding it: the `<iframe>` tag')), true], [l17C('`<video src="youtube">`'), false], [l17C('`<audio>`'), false]]), (ok, el) => {
            if (!ok) { say(msg, l17I(L('`<video>` يحتاج ملف `.mp4` عندك. وفيديو يوتيوب صفحة في موقع آخر.', '`<video>` needs an `.mp4` file of your own. A YouTube video is a page on another site.')), 'no'); return; }
            say(msg, L('صحيح. موقع يوتيوب على الكمبيوتر يعطيك كود الإطار من «مشاركة» ثم «تضمين»، مثل الخريطة تماماً.', 'Correct. The YouTube website on a computer gives you the frame’s code from Share, then Embed, just like the map.'), 'gold');
            ctx.done(el);
          }));
        l17Show(fin);
      },
    });
    root.append(fin);
  } });

/* ===== 8 · three pictures inside <figure>, each with a <figcaption> ===== */
SCENES.push({ id: 'figure', star: true, name: ['صور بتعليق', 'Captions'], mins: 8,
  notes: l17Notes([
    ['`<figure>` صندوق يجمع الصورة وتعليقها. و `<figcaption>` التعليق الذي يراه كل الزوار تحت الصورة.', '`<figure>` is a box that holds a picture and its caption. `<figcaption>` is the caption every visitor sees under the picture.'],
    ['الصورة الأولى جاهزة مثالاً. فوق كل صورة باقية سطر فارغ وتحتها سطر فارغ: فوقها يضغط مفتاح `<figure>`، وتحتها المفتاح الذي يضع التعليق ثم `</figure>`، ويكتب التعليق مكان المؤشر.', 'The first picture is done, as an example. Each other picture has an empty line above it and one below it: above, he taps the `<figure>` key; below, the key that adds the caption and then `</figure>`, and he types the caption where the cursor waits.'],
    ['فرق مهم يُسأل عنه: alt لا يظهر للعين، يُقرأ مكان الصورة لمن لا يراها (ويظهر إن لم تُحمَّل الصورة). و figcaption يراه الجميع.', 'An important difference he will be asked about: alt is not shown to the eye; it is read in place of the picture to someone who cannot see it (and shows if the picture fails to load). figcaption is seen by everyone.'],
  ]),
  render(root, ctx) {
    head(root, this, L('ثلاث صور، لكل صورة تعليق', 'Three pictures, each with a caption'),
      [l17Term('شكل وتعليقه', 'figure and caption'), h('span', {}, rich(L(': `<figure>` يجمع الصورة وتعليقها `<figcaption>`. الصورة الأولى جاهزة. افعل مثلها مع الصورتين الباقيتين.', ': `<figure>` holds a picture and its caption `<figcaption>`. The first picture is done. Do the same with the other two.')))]);
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const IMG = (f, ar, en) => '<img src="' + f + '" alt="' + L(ar, en) + '">', TEAM = IMG('team.jpg', 'لاعبو الفريق يرفعون الكأس', 'The players lifting the cup');
    /* an empty line above and below each bare picture: he taps there, never next to Arabic words */
    const start = ['<figure>', IMG('stadium.jpg', 'ملعب النادي في الليل', 'The club’s stadium at night'), '<figcaption>' + L('ملعبنا في بريدة', 'Our stadium in Buraydah') + '</figcaption>', '</figure>',
      '', TEAM, '', '', IMG('fans.jpg', 'الجمهور يشجّع بالأعلام', 'The fans cheering with flags'), ''].join('\n');
    const CAP = { label: '<figcaption>…</figure>', text: '<figcaption>|</figcaption>\n</figure>' };
    const figs = d => [...d.querySelectorAll('body figure')], imgs = d => [...d.querySelectorAll('body img')];
    const capOf = f => { const x = f.querySelector('figcaption'); return x ? x.textContent.trim() : ''; };
    const ed = l17Editor({ start, file: 'site/media.html', keys: ['<figure>', CAP], caret: '\n' + TEAM,
      goals: [
        { t: L('ثلاثة أشكال `<figure>`', 'Three `<figure>` boxes'), ok: d => figs(d).length === 3,
          hint: d => (figs(d).length > 3 ? L(`عندك ${figs(d).length} أشكال، والمطلوب 3: شكل واحد لكل صورة. اضغط «↶ تراجع».`, `You have ${figs(d).length} figures, and we want 3: one per picture. Tap “↶ Undo”.`)
            : L(`عندك ${figs(d).length} من 3. في السطر الفارغ فوق الصورة التالية اضغط مفتاح \`<figure>\`.`, `You have ${figs(d).length} of 3. On the empty line above the next picture, tap the \`<figure>\` key.`)) },
        { t: L('كل صورة `<img>` داخل شكلها', 'Each picture `<img>` inside its own figure'), ok: d => figs(d).length === 3 && figs(d).every(f => f.querySelectorAll('img').length === 1) && imgs(d).every(i => i.closest('figure')),
          hint: L('كل `<figure>` يحمل صورة واحدة: `<figure>` في السطر الفارغ فوقها، و `</figure>` في السطر الفارغ تحتها.', 'Each `<figure>` holds one picture: `<figure>` on the empty line above it, and `</figure>` on the empty line below it.') },
        { t: L('لكل صورة تعليق `<figcaption>`', 'A caption `<figcaption>` for each picture'),
          ok: d => figs(d).length === 3 && figs(d).every(f => capOf(f).length >= 2) && d.querySelectorAll('body figcaption').length === 3 && !d.querySelector('figcaption figcaption'),
          hint: d => (d.querySelector('figcaption figcaption') ? L('عندك تعليق داخل تعليق: لكل صورة تعليق واحد. اضغط «↶ تراجع».', 'You have a caption inside a caption: each picture gets one caption. Tap “↶ Undo”.')
            : d.querySelectorAll('body figcaption').length > 3 ? L(`عندك ${d.querySelectorAll('body figcaption').length} تعليقات، والمطلوب 3: تعليق واحد لكل صورة. اضغط «↶ تراجع».`, `You have ${d.querySelectorAll('body figcaption').length} captions, and we want 3: one per picture. Tap “↶ Undo”.`)
            : figs(d).some(f => f.querySelector('figcaption') && capOf(f).length < 2) ? L('في أحد الأشكال تعليق فارغ. اكتب كلامه بين `<figcaption>` و `</figcaption>`، لا بعدهما.', 'One figure has an empty caption. Type its words between `<figcaption>` and `</figcaption>`, not after them.')
            : L('في السطر الفارغ تحت الصورة اضغط مفتاح `<figcaption>…</figure>`، ثم اكتب تعليقاً يراه الجميع مكان المؤشر.', 'On the empty line under the picture, tap the `<figcaption>…</figure>` key, then type a caption everyone will see where the cursor waits.')) },
        l17ClosedGoal(),
      ],
      check: d => {
        const files = imgs(d).map(i => l17File(i.getAttribute('src'))).sort().join();
        if (files !== 'fans.jpg,stadium.jpg,team.jpg') return { hint: L('أبقِ الصور الثلاث كما هي: `stadium.jpg` و `team.jpg` و `fans.jpg`. اضغط «↶ تراجع».', 'Keep the three pictures as they are: `stadium.jpg`, `team.jpg` and `fans.jpg`. Tap “↶ Undo”.') };
        if (!imgs(d).every(i => (i.getAttribute('alt') || '').trim().length >= 3)) return { hint: L('لا تحذف النص البديل `alt`: الكفيف يحتاجه لكل صورة، والتعليق لا يغني عنه.', 'Do not delete the `alt` text: a blind visitor needs it for every picture, and the caption does not replace it.') };
        return { ok: true };
      },
      pass: L('ثلاث صور، تحت كل واحدة تعليقها ✓', 'Three pictures, each with its caption underneath ✓'),
      onPass: () => {
        card.hidden = false;
        runQuiz(ctx, card, msg, [{ q: L('ما الفرق بين النص البديل alt والتعليق figcaption؟', 'What is the difference between alt and figcaption?'),
          opts: [[L('التعليق يراه كل الزوار تحت الصورة، والنص البديل يُقرأ مكان الصورة لمن لا يراها', 'Everyone sees the caption under the picture; the alt text is read in place of the picture to someone who cannot see it'), true],
            [L('لا فرق بينهما', 'There is no difference'), false], [L('النص البديل يظهر تحت الصورة لكل الزوار', 'The alt text shows under the picture for every visitor'), false]],
          ok: L('صحيح. التعليق للعين، والنص البديل لمن لا يرى. والصورة الجيدة لها الاثنان.', 'Correct. The caption is for the eyes, the alt text for those who cannot see. A good picture has both.'),
          no: L('انظر إلى المعاينة: هل ترى نص alt تحت الصورة؟ أم ترى التعليق فقط؟', 'Look at the preview: do you see the alt text under the picture? Or only the caption?') }], (n, el) => {
          say(msg, L('صورك الثلاث صارت في أشكال بتعليقات. الكفيف يسمع alt، والجميع يقرأ التعليق.', 'Your three pictures are now figures with captions. A blind visitor hears the alt, and everyone reads the caption.'), 'gold');
          ctx.done(el);
        });
        l17Later(ctx, () => l17Show(card), 500);
      } });
    const ask = h('p', { class: 'mission l17-step' }, rich(L('المؤشر ينتظرك في السطر الفارغ فوق صورة الفريق `team.jpg`: اضغط `<figure>`. ثم اضغط السطر الفارغ تحت الصورة، واضغط `<figcaption>…</figure>`، واكتب التعليق. ثم افعل مثلها مع `fans.jpg`.',
      'The cursor waits on the empty line above the team picture `team.jpg`: tap `<figure>`. Then tap the empty line under the picture, tap `<figcaption>…</figure>`, and type the caption. Then do the same with `fans.jpg`.')));
    root.append(l17Files(['stadium.jpg', 'team.jpg', 'fans.jpg']), ask, ed.el, card, msg);
  } });

/* ===== 9 · entities: show <h1> as text, and the © sign ===== */
SCENES.push({ id: 'entity', star: true, name: ['رموز خاصة', 'Special codes'], mins: 7,
  notes: l17Notes([
    ['دعه يشغّل الجملة كما هي: المتصفح يظن `<h1>` وسماً حقيقياً، فيصير باقي الجملة عنواناً كبيراً. هذا مضحك ومفيد.', 'Let him run the sentence as it is: the browser thinks `<h1>` is a real tag, so the rest of the sentence turns into a big heading. Funny and useful.'],
    ['الرمز الخاص (HTML entity) يبدأ بـ `&` وينتهي بـ `;`. و `&lt;` معناها less than (أصغر من) أي `<`، و `&gt;` معناها greater than (أكبر من) أي `>`.', 'An HTML entity starts with `&` and ends with `;`. `&lt;` stands for less than, that is `<`, and `&gt;` for greater than, that is `>`.'],
    ['`&copy;` يُظهر © لحقوق النشر في آخر الصفحة. و `&amp;` يُظهر `&` نفسها.', '&copy; shows ©, for the copyright line at the bottom of a page. &amp; shows & itself.'],
    ['الوسم `<h1>` وحده في سطره، فلا يحتاج أن يبحث عنه بين الكلمات العربية: يمسح السطر ويكتب `&lt;h1&gt;` بالمفاتيح.', 'The `<h1>` sits alone on its line, so he never has to find it between Arabic words: he clears the line and types `&lt;h1&gt;` with the keys.'],
  ]),
  render(root, ctx) {
    /* the title is plain text: the isolate marks keep the bare < from showing mirrored (as >) between Arabic words */
    head(root, this, l17I(L('كيف تكتب `<` في الصفحة؟', 'How do you write `<` on the page?')),
      [l17Term('رمز خاص', 'HTML entity'), h('span', {}, rich(L(': كود يُظهر علامة خاصة، مثل `&lt;` يُظهر `<`. شغّل الجملة كما هي أولاً.', ': a code that shows a special sign, like `&lt;` for `<`. Run the sentence as it is first.')))]);
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    /* the <h1> sits alone on the middle line: he edits that line without looking for it between Arabic words */
    const A2 = L('يصنع أكبر عنوان.</p>', 'makes the biggest heading.</p>');
    const start = [L('<p>نصيحة: الوسم', '<p>Tip: the tag'), '<h1>', A2].join('\n');
    const ed = l17Editor({ start, file: 'site/tips.html', keys: ['&lt;', '&gt;', '&copy;'], caret: '\n' + A2,
      goals: [
        { t: L('`<h1>` يظهر كلاماً عادياً', '`<h1>` shows as plain text'), ok: (d, c) => !d.querySelector('h1') && /&lt;h1&gt;/.test(c) && [...d.querySelectorAll('body p')].some(p => p.textContent.includes('<h1>')),
          hint: (d, c) => (d.querySelector('h1') ? L('انظر: المتصفح ظنّ `<h1>` وسماً حقيقياً، فصار باقي الجملة عنواناً كبيراً! المؤشر في آخر سطر `<h1>`: امسح السطر، ثم اكتبه `&lt;h1&gt;` بالمفاتيح.', 'Look: the browser thought `<h1>` was a real tag, so the rest of the sentence became a big heading! The cursor is at the end of the `<h1>` line: clear the line, then write it as `&lt;h1&gt;` with the keys.')
            : L('في السطر الأوسط اكتبها بالضبط هكذا: `&lt;h1&gt;`', 'On the middle line, write it exactly like this: `&lt;h1&gt;`')) },
        { t: L('سطر الحقوق: `&copy;`', 'The copyright line: `&copy;`'), ok: (d, c) => /&copy;/.test(c) && d.body.textContent.includes('©'),
          hint: (d, c) => (/&copy(?!;)/i.test(c) ? L('كل رمز خاص ينتهي بـ `;`: اكتب `&copy;` كاملاً.', 'Every entity ends with `;`: write `&copy;` in full.')
            : /&copy;/i.test(c) && !/&copy;/.test(c) ? L('اكتب `&copy;` بحروف صغيرة.', 'Write `&copy;` in small letters.')
            : L('في آخر الكود أضف سطر الحقوق: `<p>&copy; 2026 نادي الصقور</p>`', 'At the end of the code add the copyright line: `<p>&copy; 2026 Falcons Club</p>`')) },
        l17ClosedGoal(),
      ],
      pass: L('الوسم ظهر كلاماً، وعلامة © في آخر الصفحة ✓', 'The tag shows as words, and the © sign is at the bottom ✓'),
      onPass: () => {
        card.hidden = false;
        runQuiz(ctx, card, msg, [
          { q: l17I(L('ماذا يُظهر `&copy;` في الصفحة؟', 'What does `&copy;` show on the page?')), opts: [['©', true], [L('الكلمة copy', 'The word copy'), false], ['✉', false]],
            ok: L('صحيح: © علامة حقوق النشر.', 'Correct: ©, the copyright sign.'), no: L('انظر إلى آخر سطر في المعاينة.', 'Look at the last line in the preview.') },
          { q: l17I(L('كل رمز خاص يبدأ بـ `&` وينتهي بـ `;`. فكيف تكتب العلامة & نفسها بأمان؟', 'Every entity starts with `&` and ends with `;`. So how do you write the & sign itself, safely?')),
            opts: [[l17C('`&amp;`'), true], [l17C('`&and;`'), false], [l17C('`&&`'), false]],
            ok: l17I(L('نعم: `&amp;` يُظهر `&`. أربعة رموز تحفظها: `&lt;` و `&gt;` و `&amp;` و `&copy;`.', 'Yes: `&amp;` shows &. Four codes to remember: `&lt;`, `&gt;`, `&amp;` and `&copy;`.')),
            no: l17I(L('اسم العلامة `&` بالإنجليزية ampersand. ابحث عن الرمز الذي يبدأ بأول حروفها.', 'The & sign is called an ampersand. Look for the code that starts with its first letters.')) },
        ], (n, el) => {
          say(msg, L('الآن تستطيع أن تكتب درساً عن HTML في صفحتك، والأوسمة تظهر كلاماً.', 'Now you can write a lesson about HTML on your page, with the tags showing as words.'), 'gold');
          ctx.done(el);
        });
        l17Later(ctx, () => l17Show(card), 500);
      } });
    root.append(ed.el, card, msg);
  } });
