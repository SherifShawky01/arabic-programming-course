/* ===== 5 · the server and the cloud ===== */
SCENES.push({ id: 'cloud', star: true, name: ['الخادم والسحابة', 'The server and the cloud'], mins: 7,
  notes: [
    ['الخادم ليس شيئاً غريباً: حاسوب مثل حاسوبه، لكنه يعمل ليل نهار ومهمته أن يردّ على الطلبات.', 'A server is nothing strange: a computer like his, but on day and night, and its job is answering requests.'],
    ['«السحابة» كلمة تسويق. قل له: السحابة = حواسيب غيرك. اسأله: أين صورك في iCloud أو Google Photos الآن؟ في مبنى حقيقي فيه آلاف الحواسيب.', '“The cloud” is a marketing word. Tell him: the cloud = other people’s computers. Ask: where are your iCloud or Google Photos pictures right now? In a real building holding thousands of computers.'],
    ['البطاقة الأخيرة فخّ: الصور في جواله وفي السحابة معاً. المقصود النسخة التي في السحابة.', 'The last card is a trap: the photos are on his phone and in the cloud. We mean the copy in the cloud.'],
  ],
  render(root, ctx) {
    head(root, this, L('أين يسكن هذا الشيء؟', 'Where does this thing live?'),
      [L('الخادم ', 'A server '), term('Server', 'الخادم'), L(' حاسوب لا ينام، يردّ على الطلبات. و«السحابة» ', ' is a computer that never sleeps and answers requests. “The cloud” '), term('Cloud', 'السحابة'), L(' هي خوادم يملكها غيرك.', ' is servers owned by someone else.')]);
    const quiz = quizBox();
    sortGame(root, ctx, {
      cls: 'two',
      bins: { mine: ['في جهازك', 'On your device', 'العميل · Client', 'The client · العميل'], far: ['في خادم بعيد', 'On a far server', 'السحابة · Cloud', 'The cloud · السحابة'] },
      items: [['🧮', 'الآلة الحاسبة في جوالك', 'The calculator on your phone', 'mine'], ['📷', 'صورة التقطتها الآن ولم ترسلها', 'A photo you just took and have not sent', 'mine'], ['▶️', 'فيديو على يوتيوب', 'A video on YouTube', 'far'], ['📧', 'رسائل بريدك في Gmail', 'Your Gmail messages', 'far'], ['🗺️', 'خرائط Google', 'Google Maps', 'far'], ['🎵', 'أغنية نزّلتها على الجوال', 'A song downloaded to your phone', 'mine'], ['📁', 'ملف في Google Drive', 'A file in Google Drive', 'far']],
      last: [['☁️', 'نسخة صورك في iCloud أو Google Photos', 'The copy of your photos in iCloud or Google Photos', 'far']],
      hint: it => it[3] === 'mine' ? L('فكّر: هل يعمل هذا والإنترنت مقطوع؟ إذن هو في جهازك.', 'Think: does this work with the internet off? Then it is on your device.') : L('فكّر: هل يختفي هذا إذا انقطع الإنترنت؟ إذن هو عند خادم بعيد.', 'Think: does this vanish when the internet is off? Then it lives on a far server.'),
      end: (card, msg) => finalQ(quiz, msg, ctx, L('إذن «السحابة» (the cloud) هي:', 'So “the cloud” is:'),
        [[L('خوادم يملكها غيرك وتعمل دائماً', 'Servers owned by others, always on'), true], [L('غيمة في السماء تحفظ الصور', 'A cloud in the sky that keeps photos'), false], [L('ذاكرة داخل جوالك', 'Memory inside your phone'), false]],
        L('صحيح! لا سحاب ولا سماء: حواسيب حقيقية في مبانٍ حقيقية.', 'Correct! No sky involved: real computers in real buildings.'),
        L('تذكّر البطاقات: كل ما وضعته في «خادم بعيد» كان عند مَن؟', 'Remember the cards: everything you put on “a far server” was kept by whom?')),
    });
    root.append(quiz);
  } });

/* ===== 6 · the parts of a URL ===== */
const URLS3 = [['https://', 'example.com', '/menu'], ['https://', 'wikipedia.org', '/wiki/Coffee'], ['https://', 'example.com', '/contact']];
const UPART = [['protocol', 'البروتوكول', 'طريقة التخاطب', 'How they talk'], ['domain', 'اسم النطاق', 'اسم الموقع', 'The site’s name'], ['path', 'المسار', 'الصفحة داخل الموقع', 'The page inside the site']];
SCENES.push({ id: 'url', star: true, name: ['أجزاء العنوان', 'Parts of the address'], mins: 7,
  notes: [
    ['العنوان اسمه بالإنجليزية URL. لا تشرح معنى الاختصار: يكفي «عنوان الصفحة».', 'The address is called a URL. Do not unpack the abbreviation: “the page’s address” is enough.'],
    ['بعد المحطة: يفتح جواله على أي موقع يحبه ويقرأ لك الأجزاء الثلاثة من شريط العنوان.', 'After the station: he opens any site he likes on his phone and reads you the three parts from the address bar.'],
  ],
  render(root, ctx) {
    head(root, this, L('العنوان ثلاث قطع', 'An address has three pieces'), L('كل عنوان موقع (URL) فيه ثلاثة أجزاء. اضغط الجزء المطلوب في كل عنوان.', 'Every web address (URL) has three parts. Tap the part you are asked for in each address.'));
    const msg = h('p', { class: 'say' }), prompt = h('p', { class: 'q-text center' }), bar = h('div', { class: 'l3-url' });
    const legend = h('div', { class: 'l3-legend' }, UPART.map((p, i) => h('div', { class: 'l3-part u' + i }, h('b', { class: 'ltr' }, p[0]), h('span', {}, p[1]), h('small', {}, L(p[2], p[3])))));
    let u = 0, asks = [], found = [];
    const next = () => {
      if (!ctx.alive) return;
      if (!asks.length) {
        u++;
        if (u === URLS3.length) { prompt.replaceChildren('✅ ' + L('ثلاثة عناوين، تسع قطع، كلها صحيحة.', 'Three addresses, nine pieces, all correct.')); Snd.play('win'); tell(msg, L('من اليوم، حين ترى عنواناً ستقرؤه قطعة قطعة: `https://` ثم الاسم ثم المسار.', 'From today, when you see an address you will read it piece by piece: `https://`, then the name, then the path.'), 'gold'); ctx.done(bar); return; }
        start();
        return;
      }
      const a = asks[0];
      prompt.replaceChildren((u + 1) + ' / ' + URLS3.length + ' · ' + L('اضغط على: ', 'Tap the: '), h('span', { class: 'l3-ask u' + a }, L(UPART[a][1] + ' (' + UPART[a][0] + ')', UPART[a][0])));
    };
    const start = () => {
      asks = shuffle([0, 1, 2]); found = [];
      bar.replaceChildren(...URLS3[u].map((piece, i) => h('button', { class: 'l3-piece', type: 'button', onclick: e => {
        const b = e.currentTarget;
        if (found.includes(i) || !asks.length) return;
        if (i !== asks[0]) { replay(b, 'shake'); Snd.play('bad'); tell(msg, L('هذا هو ' + UPART[i][1] + ' (' + UPART[i][0] + '). المطلوب: ' + UPART[asks[0]][2] + '.', 'That is the ' + UPART[i][0] + '. You need: ' + UPART[asks[0]][3].toLowerCase() + '.'), 'no'); return; }
        found.push(i); asks.shift(); b.classList.add('u' + i, 'hit'); b.append(h('small', {}, L(UPART[i][1], UPART[i][0])));
        Snd.play('good'); FX.burst(...center(b), 10); tell(msg, L('صحيح: `' + piece + '` هو ' + UPART[i][1] + '.', 'Correct: `' + piece + '` is the ' + UPART[i][0] + '.'), 'ok');
        setTimeout(next, asks.length ? 0 : 1300);
      } }, h('span', {}, piece))));
      replay(bar, 'flip'); next();
    };
    root.append(legend, prompt, bar, msg);
    start();
  } });

/* ===== 7 · the lock: HTTP against HTTPS ===== */
SCENES.push({ id: 'lock', star: true, name: ['القفل', 'The lock'], mins: 7,
  notes: [
    ['التشبيه: http بطاقة بريدية مكشوفة يقرؤها كل من تمرّ بيده، و https ظرف مختوم.', 'The picture: http is an open postcard anyone on the way can read; https is a sealed envelope.'],
    ['اطلب منه أن يفتح موقع بنكه أو أبشر في جواله ويريك القفل. لا يكتب أي كلمة سر أمامك.', 'Ask him to open his bank or Absher on his phone and show you the lock. He must not type any password in front of you.'],
    ['القفل يعني أن الطريق آمن، لا أن الموقع نفسه صادق. الموقع المزيّف قد يكون عليه قفل أيضاً: هذا موضوع المحطة 11.', 'The lock means the road is safe, not that the site itself is honest. A fake site can carry a lock too: that is station 11.'],
  ],
  render(root, ctx) {
    head(root, this, L('من يقرأ رسالتك في الطريق؟', 'Who reads your message on the way?'),
      [L('رسالتك تمرّ بأجهزة كثيرة قبل أن تصل. أرسلها مرة بـ ', 'Your message passes many machines before it arrives. Send it once with '), h('code', { class: 'kb' }, 'http'), L(' ومرة بـ ', ' and once with '), h('code', { class: 'kb' }, 'https'), L(' وراقب الجاسوس.', ' and watch the spy.')]);
    const msg = h('p', { class: 'say' }), quiz = quizBox();
    const goals = missionList([L('أرسل بـ http', 'Send with http'), L('أرسل بـ https', 'Send with https')]);
    let safe = false, busy = false;
    const text = h('input', { class: 'field wide', type: 'text', maxlength: 28, dir: 'auto', value: L('كلمة السر: جمل123', 'Password: camel123') });
    const proto = h('span', { class: 'l3-proto' });
    const tabs = h('div', { class: 'tabs' }, [false, true].map(s => h('button', { class: 'tab ltr', type: 'button', onclick: () => { if (busy) return; safe = s; Snd.play('click'); draw(); } }, (s ? '🔒 https' : '🔓 http') + '://')));
    const spySay = h('div', { class: 'l3-spysay' }, L('أنا جالس في المقهى نفسه…', 'I am sitting in the same café…'));
    const me = h('div', { class: 'node' }, h('div', { class: 'node-ico' }, '📱'), h('b', {}, L('أنت', 'You'))),
      spy = h('div', { class: 'node' }, h('div', { class: 'node-ico' }, '🕵️'), h('b', {}, L('جاسوس في الطريق', 'A spy on the way'))),
      srv = h('div', { class: 'node' }, h('div', { class: 'node-ico' }, '🖥️'), h('b', {}, L('الخادم', 'The server')));
    const draw = () => { [...tabs.children].forEach((b, i) => b.classList.toggle('on', !!i === safe)); proto.textContent = (safe ? '🔒 https' : '🔓 http') + '://my-bank.example'; proto.className = 'l3-proto ltr ' + (safe ? 'ok' : 'no'); };
    const scramble = s => [...s].map(() => '#$%&@!?*xQ7zK9'[Math.floor(Math.random() * 14)]).join('');
    async function send(e) {
      const v = text.value.trim();
      if (busy) return;
      if (!v) { tell(msg, L('اكتب رسالة أولاً.', 'Type a message first.'), 'no'); return; }
      busy = true; Snd.play('whoosh'); spy.classList.remove('on'); srv.classList.remove('on');
      const a = center(me.firstChild), b = center(spy.firstChild), c = center(srv.firstChild), ico = safe ? '🔒' : '✉️';
      floatEmoji(a[0], a[1], ico, b[0] - a[0], b[1] - a[1]);
      await sleep(REDUCE ? 200 : 900); if (!ctx.alive) return;
      spy.classList.add('on');
      spySay.replaceChildren(safe ? L('لا أفهم شيئاً: ', 'I cannot read a thing: ') : L('قرأتها! ', 'Got it! '), h('b', { class: safe ? 'ltr' : '', dir: 'auto' }, safe ? scramble(v) : '«' + v + '»'));
      spySay.className = 'l3-spysay ' + (safe ? 'ok' : 'no'); replay(spySay, 'in'); Snd.play(safe ? 'good' : 'bad');
      floatEmoji(b[0], b[1], ico, c[0] - b[0], c[1] - b[1]);
      await sleep(REDUCE ? 200 : 900); if (!ctx.alive) return;
      srv.classList.add('on'); busy = false;
      tell(msg, safe ? L('مع `https` الرسالة مشفّرة: الجاسوس رأى رموزاً بلا معنى، والخادم وحده فتحها.', 'With `https` the message is encrypted: the spy saw meaningless symbols, and only the server opened it.') : L('مع `http` الرسالة مكشوفة مثل بطاقة بريدية: كل من في الطريق يقرؤها.', 'With `http` the message is open like a postcard: everyone on the way can read it.'), safe ? 'ok' : 'no');
      if (goals.tick(safe ? 1 : 0)) finalQ(quiz, msg, ctx, L('ماذا يعني القفل 🔒 بجانب عنوان الموقع (HTTPS)؟', 'What does the lock 🔒 beside a site’s address (HTTPS) mean?'),
        [[L('لا أحد في الطريق يستطيع قراءة رسالتك', 'Nobody on the way can read your message'), true], [L('الموقع سريع جداً', 'The site is very fast'), false], [L('الموقع مجاني', 'The site is free'), false]],
        L('صحيح! HTTPS اتصال مشفّر آمن. لا تكتب كلمة سر أبداً في صفحة بلا قفل.', 'Correct! HTTPS is an encrypted, safe connection. Never type a password on a page without the lock.'),
        L('تذكّر: ماذا رأى الجاسوس حين أرسلت بـ https؟', 'Remember: what did the spy see when you sent with https?'));
    }
    draw();
    root.append(goals.ul, h('div', { class: 'row' }, tabs, proto), h('div', { class: 'journey l3-three' }, me, spy, srv), spySay,
      h('div', { class: 'l3-send' }, text, h('button', { class: 'btn', type: 'button', onclick: send }, L('أرسل ✉️', 'Send ✉️'))), msg, quiz);
  } });

/* ===== 8 · the whole trip, in order ===== */
const TRIP = [
  ['⌨️', 'تكتب العنوان في المتصفح (browser) وتضغط Enter', 'You type the address in the browser and press Enter'],
  ['📒', 'المتصفح يسأل DNS: ما رقم هذا الاسم؟', 'The browser asks DNS: what is this name’s number?'],
  ['🔢', 'DNS يردّ بعنوان IP', 'DNS answers with the IP address'],
  ['✉️', 'المتصفح يرسل طلباً (request) عبر الراوتر والإنترنت إلى الخادم (server)', 'The browser sends a request through the router and the internet to the server'],
  ['📦', 'الخادم يردّ باستجابة (response): ملفات الصفحة', 'The server answers with a response: the page’s files'],
  ['🖼️', 'المتصفح يرسم الصفحة أمامك', 'The browser draws the page in front of you'],
];
SCENES.push({ id: 'trip', star: true, name: ['رحلة الضغطة', 'The trip of a click'], mins: 10,
  notes: [
    ['هذه أهم محطة في الدرس، وهي شرط النجمة: أن يشرح ما يحدث بين Enter وظهور الصفحة.', 'This is the lesson’s key station and its star condition: explaining what happens between Enter and the page.'],
    ['بعد أن يرتّبها ويشغّلها: أغلق الشاشة واطلب منه أن يحكي الرحلة بصوته بالترتيب. هذا تدريب على رسم الواجب.', 'After he orders and plays it: cover the screen and ask him to tell the trip aloud in order. This rehearses the homework drawing.'],
    ['كل هذه الرحلة تتم في أقل من ثانية. قلها له: سيدهش.', 'The whole trip takes less than a second. Tell him: it amazes.'],
  ],
  render(root, ctx) {
    head(root, this, L('رتّب الرحلة بيدك', 'Put the trip in order yourself'), L('ستّ خطوات مبعثرة. اضغطها بالترتيب الصحيح: ماذا يحدث أولاً؟', 'Six shuffled steps. Tap them in the right order: what happens first?'));
    const msg = h('p', { class: 'say' }), pool = h('div', { class: 'steps l3-pool' }), done = h('div', { class: 'steps l3-done' });
    const NODES = [['📱', 'المتصفح', 'Browser'], ['📡', 'الراوتر', 'Router'], ['📒', 'DNS', 'DNS'], ['🖥️', 'الخادم', 'Server']];
    const nodes = NODES.map(n => h('div', { class: 'node' }, h('div', { class: 'node-ico' }, n[0]), h('b', {}, L(n[1], n[2]))));
    const packet = h('div', { class: 'packet', hidden: true }), jr = h('div', { class: 'journey l3-four', hidden: true }, nodes, packet);
    const playBtn = h('button', { class: 'btn big', type: 'button', hidden: true, onclick: () => play() }, L('شغّل الرحلة ▶', 'Play the trip ▶'));
    let k = 0, busy = false;
    const line = i => h('span', {}, TRIP[i][0] + ' ', L(TRIP[i][1], TRIP[i][2]));
    pool.append(...shuffle(TRIP.map((t, i) => i)).map(i => h('button', { class: 'step', type: 'button', onclick: e => {
      const b = e.currentTarget;
      if (i !== k) { replay(b, 'bad'); Snd.play('bad'); tell(msg, k === 0 ? L('من يبدأ كل شيء؟ أنت.', 'Who starts it all? You do.') : L('ليس بعد. ما الذي يحتاجه المتصفح قبل هذه الخطوة؟', 'Not yet. What does the browser need before this step?'), 'no'); return; }
      b.remove(); done.append(h('div', { class: 'step okd' }, h('b', { class: 'gold' }, (k + 1) + ''), line(i)));
      k++; Snd.play('good'); tell(msg, L('صحيح!', 'Correct!'), 'ok');
      if (k === TRIP.length) { pool.hidden = true; jr.hidden = false; playBtn.hidden = false; Snd.play('win'); tell(msg, L('الترتيب كامل. الآن شاهد رسالتك وهي تسافر.', 'The order is complete. Now watch your message travel.'), 'gold'); playBtn.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' }); }
    } }, line(i))));
    const moveTo = (n, instant) => {
      const a = nodes[n].firstChild.getBoundingClientRect(), b = jr.getBoundingClientRect();
      packet.style.transition = instant ? 'none' : '';
      packet.style.transform = `translate(${a.left + a.width / 2 - b.left}px,${a.top + a.height / 2 - b.top}px)`;
    };
    /* each step: [icon, stops...] the packet visits */
    const HOPS = [['⌨️', 0], ['❓', 0, 1, 2], ['🔢', 2, 1, 0], ['✉️', 0, 1, 3], ['📦', 3, 1, 0], ['🖼️', 0]];
    async function play() {
      if (busy) return;
      busy = true; playBtn.disabled = true;
      const rows = [...done.children];
      for (let s = 0; s < HOPS.length; s++) {
        const [ico, ...stops] = HOPS[s];
        rows.forEach((r, i) => r.classList.toggle('run', i === s));
        rows[s].scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
        packet.hidden = false; packet.textContent = ico; moveTo(stops[0], true); void packet.offsetWidth;
        nodes.forEach((n, i) => n.classList.toggle('on', i === stops[0])); Snd.play('whoosh');
        for (const stop of stops.slice(1)) {
          moveTo(stop);
          await sleep(REDUCE ? 150 : 950); if (!ctx.alive) return;
          nodes.forEach((n, i) => n.classList.toggle('on', i === stop)); Snd.play('pick');
        }
        await sleep(REDUCE ? 250 : 900); if (!ctx.alive) return;
      }
      rows.forEach(r => r.classList.remove('run')); packet.hidden = true; busy = false; playBtn.disabled = false;
      playBtn.textContent = L('أعد الرحلة ↺', 'Replay ↺');
      Snd.play('win'); FX.burst(...center(jr), 40);
      tell(msg, L('كل هذه الرحلة تتم في أقل من ثانية، في كل مرة تفتح فيها صفحة. والآن أنت تعرفها.', 'This whole trip takes less than a second, every single time you open a page. And now you know it.'), 'gold');
      ctx.done(jr);
    }
    root.append(done, pool, jr, h('div', { class: 'row' }, playBtn), msg);
    extras(root, ['arSite', 'net5']);
  } });
