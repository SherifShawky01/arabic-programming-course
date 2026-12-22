/* ===== 9 · inspect: your copy, not the server's ===== */
SCENES.push({ id: 'inspect', star: true, name: ['نسختك أنت', 'Your own copy'], mins: 8,
  notes: [
    ['على كمبيوتر حقيقي هذا هو زر F12 (أدوات المطوّر). هنا نسخة مبسّطة منه تعمل على الجوال.', 'On a real computer this is the F12 key (developer tools). Here is a simplified copy that works on a phone.'],
    ['اتركه يكتب عنواناً مضحكاً عن موضوعه المفضّل. الضحك هنا جزء من الدرس.', 'Let him write a funny headline about his favourite topic. The laughter is part of the lesson.'],
    ['السؤال المهم بعد التحديث: لماذا رجع العنوان القديم؟ لا تجب عنه. انتظر جوابه.', 'The key question after the refresh: why did the old headline come back? Do not answer it. Wait for his answer.'],
  ],
  render(root, ctx) {
    head(root, this, L('غيّر عنوان الأخبار… ثم حدّث الصفحة', 'Change the news headline… then refresh the page'),
      [L('حين وصلتك الصفحة صارت عندك نسخة منها. افتح «افحص» ', 'When the page reached you, you got a copy of it. Open “Inspect” '), h('code', { class: 'kb' }, 'F12'), L(' وغيّر العنوان كما تحب.', ' and change the headline as you like.')]);
    const ORIG = L('الطقس اليوم مشمس في القصيم', 'Sunny weather in Qassim today');
    const IDEAS = [L('مازن يوقّع لريال مدريد', 'Mazen signs for Real Madrid'), L('مازن يفوز بجائزة أفضل مبرمج', 'Mazen wins Programmer of the Year')];
    const msg = h('p', { class: 'say' }), quiz = quizBox();
    const goals = missionList([L('افتح «افحص»', 'Open “Inspect”'), L('غيّر العنوان', 'Change the headline'), L('حدّث الصفحة', 'Refresh the page')]);
    const h1 = h('h1', { dir: 'auto' }, ORIG);
    const page = fakeBrowser('https://falcon-news.com', [h('small', { class: 'l3-brandline' }, '🦅 Falcon News'), h1, h('p', { dir: 'auto' }, L('درجة الحرارة 24. يوم مناسب للخروج.', 'Temperature 24. A good day to go out.'))]);
    const input = h('input', { type: 'text', maxlength: 60, dir: 'auto', spellcheck: 'false', oninput: () => {
      h1.textContent = input.value || ' ';
      if (input.value.trim().length > 2 && input.value.trim() !== ORIG) { S.headline = input.value.trim(); save(); if (!goals.M[1]) { goals.tick(1); Snd.play('good'); tell(msg, L('الصفحة تغيّرت أمامك! الآن اضغط «حدّث الصفحة».', 'The page changed in front of you! Now press “Refresh”.'), 'ok'); } }
    } });
    const tools = h('div', { class: 'l3-devtools', hidden: true }, h('div', { class: 'l3-dt-bar' }, h('b', {}, 'Elements'), h('span', {}, 'Console'), h('span', {}, 'Network')),
      h('div', { class: 'code' }, '<h1>', input, '</h1>'),
      h('div', { class: 'picks' }, IDEAS.map(t => h('button', { class: 'pick', type: 'button', onclick: () => { input.value = t; input.dispatchEvent(new Event('input')); } }, t))));
    const btnInspect = h('button', { class: 'btn', type: 'button', onclick: () => {
      tools.hidden = false; input.value = h1.textContent; h1.classList.add('l3-picked'); goals.tick(0); Snd.play('pick');
      tell(msg, L('هذا كود العنوان. امسحه واكتب عنوانك، أو اختر عنواناً جاهزاً.', 'This is the headline’s code. Clear it and type your own, or pick a ready one.'), 'gold');
      tools.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
    } }, '🔍 ' + L('افحص · F12', 'Inspect · F12'));
    const btnRefresh = h('button', { class: 'btn ghost', type: 'button', onclick: () => {
      if (!goals.M[1]) { tell(msg, L('غيّر العنوان أولاً، ثم حدّث.', 'Change the headline first, then refresh.'), 'no'); return; }
      h1.textContent = ORIG; h1.classList.remove('l3-picked'); tools.hidden = true; replay(page, 'flip'); Snd.play('whoosh'); goals.tick(2);
      tell(msg, L('رجع العنوان القديم!', 'The old headline is back!'), 'gold');
      finalQ(quiz, msg, ctx, L('لماذا اختفى عنوانك بعد التحديث؟', 'Why did your headline vanish after the refresh?'),
        [[L('لأنني غيّرت نسختي أنا، لا نسخة الخادم', 'Because I changed my copy, not the server’s'), true], [L('لأن المتصفح تعطّل', 'Because the browser broke'), false], [L('لأن الإنترنت انقطع', 'Because the internet went down'), false]],
        L('بالضبط! التحديث يرسل طلباً (request) جديداً، والخادم يردّ بنسخته الأصلية. لتغيّر الموقع فعلاً يجب أن تغيّر ما عند الخادم.', 'Exactly! A refresh sends a new request, and the server answers with its original copy. To really change a site you must change what is on the server.'),
        L('فكّر: أين كان التغيير؟ في جهازك أم عند الخادم؟', 'Think: where was the change? On your device or on the server?'));
    } }, '⟳ ' + L('حدّث الصفحة', 'Refresh the page'));
    root.append(goals.ul, h('div', { class: 'row' }, btnInspect, btnRefresh), page, tools, msg, quiz);
  } });

/* ===== 10 · one page, many requests ===== */
const NETREQ = [['falcon-news.com', 'document', '📄'], ['style.css', 'stylesheet', '🎨'], ['app.js', 'script', '⚙️'], ['logo.png', 'image', '🦅'], ['photo-1.jpg', 'image', '🏜️'], ['photo-2.jpg', 'image', '🐪'], ['photo-3.jpg', 'image', '🌴'], ['font.woff2', 'font', '🔤']];
SCENES.push({ id: 'reqs', star: true, name: ['طلبات كثيرة', 'Many requests'], mins: 7,
  notes: [
    ['على كمبيوتر حقيقي هذا تبويب Network في أدوات المطوّر. الصفحة الواحدة ليست طلباً واحداً: كل صورة وكل ملف طلب مستقل.', 'On a real computer this is the Network tab of the developer tools. One page is not one request: every image and every file is its own request.'],
    ['اسأله: لماذا تظهر بعض المواقع نصاً أولاً ثم تأتي الصور؟ الجواب أمامه في القائمة.', 'Ask: why do some sites show text first and the pictures later? The answer is in the list in front of him.'],
    ['صفحات المواقع الحقيقية ترسل 50 إلى 200 طلب. هذه ثمانية فقط.', 'Real sites send 50 to 200 requests per page. This one sends just eight.'],
  ],
  render(root, ctx) {
    head(root, this, L('صفحة واحدة… كم طلباً؟', 'One page… how many requests?'), L('اضغط «أعد التحميل» وراقب قائمة الطلبات (Network) وهي تمتلئ، والصفحة وهي تُبنى قطعة قطعة.', 'Press “Reload” and watch the request list (Network) fill up while the page builds piece by piece.'));
    const msg = h('p', { class: 'say' }), quiz = quizBox();
    const goals = missionList([L('أعد تحميل الصفحة', 'Reload the page'), L('عُدّ الطلبات', 'Count the requests'), L('افتح صورة وحدها', 'Open one image alone')]);
    const body = h('div', { class: 'browser-body l3-news' }), addr = h('span', {}, 'https://falcon-news.com');
    const page = h('div', { class: 'browser' }, h('div', { class: 'browser-bar' }, h('i'), h('i'), h('i'), addr), body);
    const list = h('div', { class: 'l3-reqs' }), panel = h('div', { class: 'l3-devtools' }, h('div', { class: 'l3-dt-bar' }, h('span', {}, 'Elements'), h('span', {}, 'Console'), h('b', {}, 'Network')), list);
    let busy = false, loaded = false, counted = false;
    const blank = () => body.replaceChildren(h('p', { class: 'l3-empty' }, L('صفحة فارغة', 'A blank page')));
    const openImage = r => {
      if (busy || !loaded) return;
      if (r[1] !== 'image') { Snd.play('bad'); tell(msg, L('`' + r[0] + '` ليس صورة. ابحث عن ملف نوعه image.', '`' + r[0] + '` is not an image. Look for a file of type image.'), 'no'); return; }
      if (!counted) { tell(msg, L('أجب عن سؤال العدّ أولاً.', 'Answer the counting question first.'), 'no'); return; }
      addr.textContent = 'https://falcon-news.com/' + r[0];
      body.className = 'browser-body l3-news alone'; body.replaceChildren(h('div', { class: 'l3-big' }, r[2]));
      replay(page, 'flip'); Snd.play('good');
      tell(msg, L('كل صورة لها عنوانها الخاص: `falcon-news.com/' + r[0] + '`. فتحتها وحدها بلا صفحة.', 'Every image has its own address: `falcon-news.com/' + r[0] + '`. You opened it alone, with no page.'), 'ok');
      page.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
      if (goals.tick(2)) ctx.done(page);
    };
    async function reload() {
      if (busy) return;
      busy = true; loaded = false; Snd.play('whoosh'); goals.tick(0);
      addr.textContent = 'https://falcon-news.com'; body.className = 'browser-body l3-news'; blank(); list.replaceChildren();
      const logo = h('span', { class: 'l3-logo' }, '▢'), tiles = [0, 1, 2].map(() => h('span', { class: 'l3-tile' }, '▢'));
      for (let i = 0; i < NETREQ.length; i++) {
        const r = NETREQ[i];
        await sleep(REDUCE ? 60 : 480); if (!ctx.alive) return;
        list.append(h('button', { class: 'l3-req', type: 'button', onclick: () => openImage(r) }, h('span', {}, r[2] + ' ' + r[0]), h('em', {}, r[1]), h('b', {}, '200')));
        Snd.play('step');
        if (i === 0) body.replaceChildren(h('div', { class: 'l3-top' }, logo, h('b', {}, 'Falcon News')), h('h2', { dir: 'auto' }, L('أجمل ثلاث صور من الصحراء', 'Three beautiful desert photos')), h('div', { class: 'l3-tiles' }, tiles));
        if (i === 1) body.classList.add('styled');
        if (i === 3) logo.textContent = r[2];
        if (i > 3 && i < 7) { tiles[i - 4].textContent = r[2]; tiles[i - 4].classList.add('in'); }
        if (i === 7) body.classList.add('fonted');
      }
      busy = false; loaded = true; Snd.play('good');
      if (!counted) {
        quiz.hidden = false;
        quiz.replaceChildren(h('p', { class: 'q-text' }, L('عُدّ الصفوف في القائمة: كم طلباً (request) أرسلت هذه الصفحة؟', 'Count the rows in the list: how many requests did this page send?')),
          options([['1', false], ['3', false], ['8', true], ['20', false]], (ok, el) => {
            if (!ok) { tell(msg, L('عُدّ الصفوف واحداً واحداً: كل صف طلب.', 'Count the rows one by one: each row is a request.'), 'no'); return; }
            counted = true; goals.tick(1);
            tell(msg, L('ثمانية طلبات لصفحة واحدة صغيرة! الآن اضغط صفّ أي صورة في القائمة لتفتحها وحدها.', 'Eight requests for one small page! Now tap any image row in the list to open it alone.'), 'ok');
          }));
        quiz.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
      }
    }
    blank();
    root.append(goals.ul, h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: reload }, '⟳ ' + L('أعد التحميل', 'Reload'))), h('div', { class: 'l3-duo even' }, page, panel), quiz, msg);
  } });

/* ===== 11 · real or fake? ===== */
/* [before, the changed letters, after, isReal, hintAr, hintEn] */
const PHISH = [
  ['paypal.com', '', '', true],
  ['paypa', '1', '.com', false, 'الحرف l صار الرقم 1', 'the letter l became the digit 1'],
  ['google.com', '', '', true],
  ['g', '00', 'gle.com', false, 'الحرفان oo صارا صفرين 00', 'the letters oo became two zeros'],
  ['wikipedia.org', '', '', true],
];
SCENES.push({ id: 'phish', star: true, name: ['حقيقي أم مزيّف؟', 'Real or fake?'], mins: 8,
  notes: [
    ['التصيّد (phishing): صفحة مزيّفة تقلّد موقعاً حقيقياً لتسرق كلمة السر. العنوان هو الذي يكشفها، لا شكل الصفحة.', 'Phishing: a fake page copies a real site to steal the password. The address gives it away, not the page’s looks.'],
    ['العادتان اللتان تبقيان: كلمة سر طويلة ومختلفة لكل موقع، ولا تكتب كلمة سر في صفحة وصلت إليها من رابط غريب.', 'The two habits that must stay: a long password that is different for each site, and never typing a password on a page reached from a strange link.'],
    ['إن كانت عنده قصة حقيقية (رسالة «حسابك موقوف، اضغط هنا») فدعه يحكيها.', 'If he has a real story (a “your account is suspended, click here” message), let him tell it.'],
  ],
  render(root, ctx) {
    head(root, this, L('انظر إلى كل حرف', 'Look at every letter'), L('خمسة عناوين. اثنان منها مزيّفان يقلّدان موقعاً حقيقياً. اكشفهما.', 'Five addresses. Two are fakes that copy a real site. Catch them.'));
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'l3-addr' }), quiz = h('div', { class: 'panel q-card', hidden: true });
    quiz.style.alignSelf = 'center';
    const order = shuffle(PHISH);
    let k = 0, lock = false;
    const show = () => {
      if (!ctx.alive) return;
      lock = false;
      if (k === order.length) {
        card.replaceChildren('✅ ' + L('كشفت المزيّفين.', 'You caught the fakes.')); btns.hidden = true; quiz.hidden = false;
        runQuiz(ctx, quiz, msg, [
          { q: L('وصلك رابط غريب في رسالة، وفتح صفحة تطلب كلمة السر. ماذا تفعل؟', 'A strange link in a message opened a page asking for your password. What do you do?'), opts: [[L('لا أكتب كلمة السر: قد يكون تصيّداً (phishing)', 'I do not type the password: it may be phishing'), true], [L('أكتبها بسرعة قبل أن يُغلق الحساب', 'I type it fast before the account closes'), false], [L('أرسل الرابط لأصدقائي', 'I send the link to my friends'), false]], ok: L('صحيح! افتح الموقع بنفسك من المتصفح، لا من الرابط.', 'Correct! Open the site yourself from the browser, not from the link.'), no: L('الاستعجال هو ما يريده المحتال. فكّر مرة ثانية.', 'Rushing is what the scammer wants. Think again.') },
          { q: L('أيّ كلمة سر هي الأقوى؟', 'Which password is the strongest?'), opts: [[h('span', { class: 'ltr' }, 'Camel-Rides-47-Blue-Dunes'), true], [h('span', { class: 'ltr' }, '123456'), false], [h('span', { class: 'ltr' }, 'mazen2005'), false]], ok: L('نعم: طويلة، وليس فيها اسمك، ومختلفة لكل موقع.', 'Yes: long, without your name, and different for every site.'), no: L('هذه يخمّنها أي شخص في ثوانٍ. الأقوى هي الأطول.', 'Anyone guesses that in seconds. The strongest is the longest.') },
        ], (n, el) => { say(msg, L('عادتان تحميانك العمر كله: كلمة سر طويلة لكل موقع، ولا كلمة سر بعد رابط غريب.', 'Two habits protect you for life: a long password per site, and no password after a strange link.'), 'gold'); ctx.done(el); });
        return;
      }
      const a = order[k];
      card.replaceChildren(h('small', {}, (k + 1) + ' / ' + order.length), h('div', { class: 'l3-big-addr' }, '🔒 ', h('span', {}, a[0]), h('b', {}, a[1]), h('span', {}, a[2])));
      card.className = 'l3-addr'; replay(card, 'flip');
    };
    const pick = (sayReal, e) => {
      if (lock || k >= order.length) return;
      const a = order[k];
      if (sayReal !== a[3]) {
        replay(e.currentTarget, 'shake'); Snd.play('bad');
        tell(msg, a[3] ? L('هذا العنوان سليم: كل حروفه صحيحة.', 'This address is fine: every letter is right.') : L('اقرأ العنوان حرفاً حرفاً. هل كل الحروف حروف؟', 'Read the address letter by letter. Is every letter really a letter?'), 'no');
        return;
      }
      lock = true; Snd.play('good'); FX.burst(...center(card), 12);
      card.classList.add(a[3] ? 'real' : 'fake');
      tell(msg, a[3] ? L('حقيقي ✓', 'Real ✓') : L('مزيّف! ' + a[4] + '. والقفل لا يحميك هنا: المزيّف قد يحمل قفلاً أيضاً.', 'Fake! Here ' + a[5] + '. And the lock does not save you: a fake can carry a lock too.'), a[3] ? 'ok' : 'gold');
      k++; setTimeout(show, a[3] ? 1000 : 2800);
    };
    const btns = h('div', { class: 'row' }, h('button', { class: 'btn ghost l3-yes', type: 'button', onclick: e => pick(true, e) }, '✅ ' + L('حقيقي', 'Real')), h('button', { class: 'btn ghost danger', type: 'button', onclick: e => pick(false, e) }, '🚫 ' + L('مزيّف', 'Fake')));
    root.append(card, btns, quiz, msg);
    show();
  } });

/* ===== 12 · the Command Prompt ===== */
SCENES.push({ id: 'cmd', star: true, name: ['موجّه الأوامر', 'The Command Prompt'], mins: 8,
  notes: [
    ['هذه نافذة موجّه الأوامر (Command Prompt) في Windows مرسومة هنا. حين يصير عنده كمبيوتر يعيدها على الحقيقي في خمس دقائق.', 'This is the Windows Command Prompt, drawn here. When he gets a computer he repeats it on the real one in five minutes.'],
    ['الشاشة السوداء تخيف المبتدئين. قل له: هي مجرد طريقة أخرى للكلام مع الجهاز، بالكتابة بدل الضغط.', 'The black screen scares beginners. Tell him: it is just another way to talk to the machine, by typing instead of tapping.'],
    ['عنوان يبدأ بـ 192.168 هو عنوانه داخل شبكة البيت. و Default Gateway هو الراوتر.', 'An address starting with 192.168 is his address inside the home network. The Default Gateway is the router.'],
  ],
  render(root, ctx) {
    head(root, this, L('تكلّم مع الجهاز بالكتابة', 'Talk to the machine by typing'), L('اضغط أمراً ليُكتب في السطر، ثم اضغط Enter. ابحث عن عنوانك، ثم أرسل «بينغ» إلى خادم بعيد.', 'Tap a command to write it on the line, then press Enter. Find your address, then send a “ping” to a far server.'));
    const msg = h('p', { class: 'say' });
    const goals = missionList([L('شغّل ipconfig', 'Run ipconfig'), L('اضغط على سطر عنوانك (IP)', 'Tap the line with your IP address'), L('شغّل ping', 'Run ping')]);
    const out = h('div', { class: 'l3-out' }), PROMPT = 'C:\\Users\\Mazen>';
    const input = h('input', { type: 'text', spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off', autocomplete: 'off', 'aria-label': 'command', onkeydown: e => { if (e.key === 'Enter') run(); } });
    let busy = false;
    const print = (text, cls, onclick) => { const l = h(onclick ? 'button' : 'div', { class: 'l3-ln ' + (cls || ''), type: onclick ? 'button' : null, onclick }, text || ' '); out.append(l); out.scrollTop = out.scrollHeight; return l; };
    const finish = el => { if (goals.M.every(Boolean)) { tell(msg, L('استخدمت موجّه الأوامر مثل المحترفين: عرفت عنوانك، وتأكدت أن خادماً بعيداً حيّ ويردّ.', 'You used the Command Prompt like a professional: you found your address and checked that a far server is alive and answering.'), 'gold'); ctx.done(el); } };
    async function run() {
      const raw = input.value.trim(), c = raw.toLowerCase().replace(/\s+/g, ' ');
      if (busy || !raw) return;
      busy = true; input.value = ''; Snd.play('click');
      print(PROMPT + raw, 'cmdline');
      if (c === 'ipconfig') {
        print(''); print('Windows IP Configuration'); print(''); print('Wireless LAN adapter Wi-Fi:');
        const tap = (isIp, hint) => e => {
          if (isIp) { e.currentTarget.classList.add('hit'); Snd.play('good'); FX.burst(...center(e.currentTarget), 12); goals.tick(1); tell(msg, L('هذا عنوانك على شبكة البيت: `192.168.1.23`. كل جهاز في بيتك له رقم مختلف.', 'This is your address on the home network: `192.168.1.23`. Every device in your home has a different one.'), 'ok'); finish(e.currentTarget); }
          else { replay(e.currentTarget, 'shake'); Snd.play('bad'); tell(msg, hint, 'no'); }
        };
        print('   IPv4 Address. . . . . : 192.168.1.23', 'tap', tap(true));
        print('   Subnet Mask . . . . . : 255.255.255.0', 'tap', tap(false, L('ليس هذا. ابحث عن السطر الذي فيه كلمة Address.', 'Not this one. Look for the line with the word Address.')));
        print('   Default Gateway . . . : 192.168.1.1', 'tap', tap(false, L('قريب! هذا عنوان الراوتر (router): بوّابة البيت. عنوانك أنت في سطر آخر.', 'Close! This is the router’s address: the home’s gateway. Yours is on another line.')));
        print('');
        goals.tick(0); tell(msg, L('الجهاز ردّ عليك. الآن اضغط السطر الذي فيه عنوانك (IP Address).', 'The machine answered. Now tap the line that holds your IP address.'), 'gold');
      } else if (/^ping( |$)/.test(c)) {     // the word ping alone, as Windows reads it: "pinggoogle.com" is not ping
        const host = c.split(' ')[1] || 'google.com';
        print(''); print('Pinging ' + host + ' [142.250.185.78] with 32 bytes of data:');
        for (const ms of [24, 22, 27, 23]) {
          await sleep(REDUCE ? 80 : 650); if (!ctx.alive) return;
          print('Reply from 142.250.185.78: bytes=32 time=' + ms + 'ms TTL=115', 'ok'); Snd.play('step');
        }
        print(''); print('Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)'); print('');
        goals.tick(2); Snd.play('good');
        tell(msg, L('أرسلت 4 رسائل صغيرة إلى خادم بعيد، ورجعت الأربع في أقل من ثلاثين جزءاً من ألف من الثانية.', 'You sent 4 tiny messages to a far server, and all 4 came back in under thirty thousandths of a second.'), 'ok');
        finish(out);
      } else {
        print("'" + raw.split(' ')[0] + "' is not recognized as an internal or external command."); print('');
        Snd.play('bad'); tell(msg, L('الجهاز لم يفهم: هو يقبل الأمر مكتوباً بحروفه تماماً. اضغط أحد الأمرين الجاهزين.', 'The machine did not understand: it only accepts the command spelled exactly. Tap one of the two ready commands.'), 'no');
      }
      busy = false;
    }
    const chips = h('div', { class: 'picks l3-slips' }, ['ipconfig', 'ping google.com'].map(c => h('button', { class: 'pick ltr', type: 'button', onclick: () => { input.value = c; Snd.play('pick'); } }, c)),
      h('button', { class: 'btn', type: 'button', onclick: () => run() }, 'Enter ⏎'));
    print('Microsoft Windows [Version 10.0.26100]'); print('');
    root.append(goals.ul, h('div', { class: 'l3-term' }, h('div', { class: 'l3-term-bar' }, '▪ Command Prompt'), out, h('label', { class: 'l3-cmd' }, h('span', {}, PROMPT), input)), chips, msg);
  } });

/* ===== 13 · dictionary, 14 · teach-back, 15 · finale ===== */
dictStation({ title: ['ثلاث عشرة كلمة صارت لك', 'Thirteen words are now yours'], terms: [
  ['network', 'شبكة', 'أجهزة موصولة ببعضها', 'Devices joined together'],
  ['internet', 'الإنترنت', 'شبكة الشبكات', 'The network of networks'],
  ['router', 'الراوتر (الموجّه)', 'يوصل بيتك بالإنترنت', 'Joins your home to the internet'],
  ['client', 'العميل', 'جهازك الذي يطلب', 'Your device, the one that asks'],
  ['server', 'الخادم', 'حاسوب يخدم الآخرين ويردّ على طلباتهم', 'A computer that serves others and answers their requests'],
  ['browser', 'المتصفح', 'البرنامج الذي يفتح المواقع', 'The program that opens websites'],
  ['request', 'طلب', 'ما يرسله المتصفح', 'What the browser sends'],
  ['response', 'استجابة (ردّ)', 'ما يرجع من الخادم', 'What comes back from the server'],
  ['IP address', 'عنوان الجهاز على الشبكة', 'رقم لكل جهاز، مثل رقم الجوال', 'A number for each device, like a phone number'],
  ['domain', 'اسم النطاق', 'اسم الموقع، مثل example.com', 'The site’s name, like example.com'],
  ['DNS', 'دليل الأسماء', 'يحوّل الاسم إلى عنوان IP', 'Turns a name into an IP address'],
  ['protocol', 'بروتوكول', 'قواعد التخاطب بين الأجهزة', 'The rules machines talk by'],
  ['HTTPS', 'اتصال مشفّر آمن', 'القفل بجانب العنوان', 'The lock beside the address'],
] });

teachStation({
  qs: [
    [['ماذا يحدث بين ضغطة Enter وظهور الصفحة؟', 'What happens between pressing Enter and seeing the page?'], ['المتصفح (browser) يسأل `DNS` عن رقم الموقع، ثم يرسل طلباً (request) إلى الخادم (server)، والخادم يردّ باستجابة (response) فيها ملفات الصفحة، والمتصفح يرسمها.', 'The browser asks `DNS` for the site’s number, then sends a request to the server; the server answers with a response holding the page’s files, and the browser draws them.']],
    [['غيّرت عنوان الأخبار ثم حدّثت الصفحة فرجع القديم. لماذا؟', 'You changed the news headline, refreshed, and the old one came back. Why?'], ['لأنني غيّرت نسختي في جهازي فقط. التحديث طلب جديد، والخادم ردّ بنسخته الأصلية.', 'Because I changed only the copy on my device. A refresh is a new request, and the server answered with its original copy.']],
  ],
  sents: ['The browser sends a request.', 'The server sends a response.', 'DNS finds the address.'],
});

finaleStation({
  title: ['صرت تعرف طريق الإنترنت يا مازن', 'You know the internet’s road now, Mazen'],
  shape: ['هذه كوكبة اليوم: إشارة الواي فاي 📶. الباب الذي تخرج منه كل ضغطة إلى العالم.', 'This is today’s constellation: the Wi-Fi sign 📶. The door every click leaves through on its way to the world.'],
  certK: ['✦ الدرس الثالث: رحلة الضغطة ✦', '✦ Lesson three: the trip of a click ✦'],
  cert: ['عرف كيف يسافر الطلب من جهازه إلى الخادم ويرجع، وكيف يكشف العنوان المزيّف.', 'learned how a request travels from his device to the server and back, and how to spot a fake address.'],
  badges: () => (S.headline ? ['📰 ' + L('عنوانه: ', 'His headline: ') + S.headline] : []),
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن وتسلّمها بضغطة. تُصحَّح فوراً وترى نتيجتك من 23، وتستطيع أن تعيد الحل.', '15 questions you solve on Mazen’s platform and hand in with one tap. They are marked at once, you see your score out of 23, and you may try again.']],
    ['🎨', ['القصة المصوّرة · على ورقة', 'The comic · on paper'], ['ارسم «رحلة الضغطة» في 4 مربعات: جوالك، الراوتر، `DNS`، الخادم، ثم رجوع الصفحة. تعليق عربي تحت كل مربع، وعلى الأسهم: `request` و `response`. صوّرها وارفعها في السؤال الأخير.', 'Draw “the trip of a click” in 4 panels: your phone, the router, `DNS`, the server, then the page coming back. An Arabic caption under each panel, and on the arrows: `request` and `response`. Photograph it and upload it in the last question.']],
    ['📖', ['القاموس · 10 دقائق', 'Dictionary · 10 minutes'], ['غطِّ العمود العربي في دفترك واختبر نفسك في الكلمات الثلاث عشرة.', 'Cover the Arabic column in your notebook and test yourself on the thirteen words.']],
  ],
  next: ['في المرة القادمة: البيانات، واللغة السرية للمفاتيح: 0 و 1.', 'Next time: data, and the secret language of switches: 0 and 1.'],
  notes: [
    ['نجمة الدرس الثالث على المنصة تُمنح إذا شرح، ومعه رسمه، ما يحدث بين ضغطة Enter وظهور الصفحة. الرسم واجب، فالنجمة تُمنح في بداية الدرس القادم.', 'Star 3 on the platform is earned when he explains, with his drawing, what happens between pressing Enter and seeing the page. The drawing is homework, so the star is given at the start of next lesson.'],
    ['حين يصير عنده كمبيوتر: يعيد محطتي «نسختك أنت» و«موجّه الأوامر» على الحقيقي (F12 ثم ipconfig و ping).', 'When he gets a computer: he repeats the “Your own copy” and “Command Prompt” stations for real (F12, then ipconfig and ping).'],
    ['بعد الدرس: ادخل المنصة كمشرف، اكتب سطراً عمّا أحسن فيه، وافتح الدرس الرابع.', 'After the lesson: enter the platform as admin, write one line on what he did well, and open lesson 4.'],
  ],
});
