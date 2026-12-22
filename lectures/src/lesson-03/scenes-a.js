/* ===== lesson 3 helpers ===== */
/* like say(), but `code` between backticks is shown left to right */
function tell(el, text, kind) { el.replaceChildren(...rich(text)); el.className = 'say ' + (kind || ''); replay(el, 'in'); }
/* a row of small goals; tick(i) marks one and answers whether all are done */
function missionList(goals) {
  const ul = h('ul', { class: 'missions' }), M = goals.map(() => 0);
  const draw = () => ul.replaceChildren(...goals.map((g, i) => h('li', { class: M[i] ? 'ok' : '' }, g)));
  draw();
  return { ul, M, tick(i) { M[i] = 1; draw(); return M.every(Boolean); } };
}
/* the closing question of a station: the right answer earns the star */
function finalQ(box, msg, ctx, q, opts, okText, noText) {
  if (!box.hidden) return;
  box.hidden = false;
  box.replaceChildren(h('p', { class: 'q-text' }, q), options(shuffle(opts), (ok, el) => {
    if (ok) { tell(msg, okText, 'ok'); ctx.done(el); } else tell(msg, noText, 'no');
  }));
  box.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
}
const quizBox = () => h('div', { class: 'film-quiz', hidden: true });
const term = (en, ar) => h('b', { class: 'ltr gold' }, L(en, ar));

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['هذا الدرس بلا كمبيوتر: أدوات المتصفح (F12) وموجّه الأوامر كلها مرسومة داخل المحاضرة ويضغط فيها كأنها حقيقية.', 'This lesson needs no computer: the browser tools (F12) and the Command Prompt are drawn inside the lecture and he taps them as if they were real.'],
    ['جهّز ثلاث أوراق وقصاصات صغيرة للعبة الورق في المحطة الثانية. اللعبة الورقية أولاً، ثم الشاشة.', 'Prepare three sheets and a few paper slips for the paper game in station two. Paper first, then the screen.'],
    ['الجهاز بيد مازن طوال الدرس. N للملاحظات و M للخريطة، أو من الأزرار في الأعلى.', 'The device stays in Mazen’s hands all lesson. N for notes and M for the map, or use the buttons at the top.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('الإنترنت', 'The internet'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الثالثة · دبلوم برمجة الويب', 'Lecture three · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً يا مازن. اليوم نكشف سرّ', 'Welcome, Mazen. Today we uncover the secret of')),
      slot,
      h('p', { class: 'w-line' }, L('ماذا يحدث بين ضغطة Enter وظهور الصفحة؟ ستعرف الطريق كله', 'What happens between pressing Enter and seeing the page? You will know the whole road')),
      h('div', { class: 'w-promise' }, [L('طلب واستجابة', 'Request and response'), L('عناوين وأسماء', 'Addresses and names'), L('القفل والأمان', 'The lock and safety')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ابدأ الرحلة ✦', 'Start the trip ✦')),
      h('p', { class: 'w-hint' }, L('14 نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.', '14 new stars. Collect them all to reveal today’s constellation.')));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: lesson 2 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الدرس الثاني. إن أخطأ فلا تشرح من جديد: قل «سنقابلها مرة ثانية».', 'Three questions from lesson two. If he misses one, do not re-teach: say “we will meet it again”.'],
    ['قبل أن يبدأ: اسأله عن واجب الدرس الماضي وهنّئه على نتيجته في المنصة.', 'Before he starts: ask about last lesson’s homework and congratulate him on his score on the platform.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الرحلة: ثلاثة أسئلة من ورشتك', 'Before the trip: three questions from your workshop'), L('أجب بسرعة. الخطأ هنا لا يُحسب.', 'Answer quickly. A slip here does not count.'));
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, [
      { q: L('انقطعت الكهرباء. أين يبقى ملفك المحفوظ؟', 'The power went off. Where does your saved file stay?'), opts: [[L('في التخزين (Storage): الدولاب', 'In storage: the cupboard'), true], [L('في الذاكرة (RAM): الطاولة', 'In RAM: the workbench'), false], [L('في المعالج (CPU)', 'In the processor'), false]], ok: L('صحيح! الدولاب يحفظ، والطاولة تُمسح.', 'Correct! The cupboard keeps, the bench is wiped.') },
      { q: L('أيّ ملف يفتحه المتصفح كصفحة ويب؟', 'Which file does the browser open as a web page?'), opts: [['hello.html', true], ['hello.txt', false], ['hello.mp3', false]], ok: L('نعم: الامتداد .html يقول للجهاز «افتحني في المتصفح».', 'Yes: the .html extension tells the computer “open me in the browser”.') },
      { q: L('من هو «مدير الورشة» الذي تعمل فوقه كل البرامج؟', 'Who is the “workshop manager” every program runs on?'), opts: [[L('نظام التشغيل (Operating system)', 'The operating system'), true], [L('لوحة المفاتيح', 'The keyboard'), false], ['VS Code', false]], ok: L('ممتاز! مثل Windows و Android.', 'Excellent! Like Windows and Android.') },
    ], (n, el) => { say(msg, L('جهازك صرت تعرفه. اليوم نخرج منه إلى العالم.', 'You know your machine now. Today we leave it and go out to the world.'), 'gold'); ctx.done(el); });
  } });

/* ===== 2 · the paper game: request and response ===== */
const SHEETS = {
  '/': ['🏠', 'الرئيسية', 'Home', 'أهلاً بك في مطعم مازن', 'Welcome to Mazen’s restaurant'],
  '/menu': ['🍽️', 'القائمة', 'Menu', 'كبسة · مندي · شاي بالنعناع', 'Kabsa · Mandi · Mint tea'],
  '/contact': ['📞', 'اتصل بنا', 'Contact', 'بريدة · هاتف 016 555 0100', 'Buraydah · phone 016 555 0100'],
};
SCENES.push({ id: 'paper', star: true, name: ['لعبة الورق', 'The paper game'], mins: 10,
  notes: [
    ['العبها بالورق أولاً: هو المتصفح وأنت الخادم ومعك ثلاث أوراق (الرئيسية، القائمة، اتصل بنا). يكتب طلبه على قصاصة «GET /menu» ويسلّمها لك، فتعطيه الورقة.', 'Play it on paper first: he is the browser, you are the server holding three sheets (home, menu, contact). He writes a request on a slip, “GET /menu”, hands it over, and you hand back the sheet.'],
    ['ثم يطلب صفحة ليست معك. أعطه قصاصة مكتوب عليها 404 ولا تشرح: دعه يسأل.', 'Then he asks for a page you do not have. Hand back a slip that says 404 and do not explain: let him ask.'],
    ['بعد الورق أعدها هنا على الشاشة. الكلمتان اللتان تبقيان: طلب (request) واستجابة (response).', 'After the paper, repeat it here on screen. The two words that must stay: request and response.'],
  ],
  render(root, ctx) {
    head(root, this, L('أنت المتصفح… والخادم ينتظر طلبك', 'You are the browser… the server awaits your request'),
      [L('جهازك يطلب: اسمه العميل ', 'Your device asks: it is the client '), term('Client', 'العميل'), L('. والحاسوب الذي يردّ اسمه الخادم ', '. The computer that answers is the server '), term('Server', 'الخادم'), '.']);
    const msg = h('p', { class: 'say' }), quiz = quizBox(), got = new Set();
    const goals = missionList([L('اطلب الصفحات الثلاث', 'Ask for all three pages'), L('اطلب صفحة ليست عند الخادم', 'Ask for a page the server does not have')]);
    let busy = false;
    const addr = h('span', {}, 'mazen-food.com');
    const screen = h('div', { class: 'browser-body l3-page' }, h('p', { class: 'l3-empty' }, L('الشاشة فارغة. أرسل طلباً.', 'The screen is empty. Send a request.')));
    const win = h('div', { class: 'browser l3-win' }, h('div', { class: 'browser-bar' }, h('i'), h('i'), h('i'), addr), screen);
    const server = h('div', { class: 'panel l3-server' }, h('i', {}, '🖥️'), h('b', {}, L('الخادم', 'The server')), h('em', { class: 'ltr' }, L('Server', 'الخادم')),
      h('div', { class: 'l3-shelf' }, Object.keys(SHEETS).map(p => h('span', { class: 'l3-sheet' }, SHEETS[p][0], h('small', { class: 'ltr' }, p)))),
      h('span', { class: 'hint' }, L('معه ثلاث أوراق فقط', 'It holds three sheets only')));
    async function ask(path, btn) {
      if (busy) return;
      busy = true; Snd.play('whoosh');
      const [x0, y0] = center(btn), [x1, y1] = center(server);
      floatEmoji(x0, y0, '✉️', x1 - x0, y1 - y0);
      tell(msg, L('أرسلت طلباً (request): `GET ' + path + '`', 'You sent a request: `GET ' + path + '`'), 'gold');
      await sleep(REDUCE ? 200 : 1000); if (!ctx.alive) return;
      const sheet = SHEETS[path];
      floatEmoji(x1, y1, sheet ? '📄' : '❌', x0 - x1, y0 - y1);
      await sleep(REDUCE ? 200 : 800); if (!ctx.alive) return;
      addr.textContent = 'mazen-food.com' + (path === '/' ? '' : path);
      if (sheet) {
        screen.replaceChildren(h('div', { class: 'l3-ico' }, sheet[0]), h('h2', {}, L(sheet[1], sheet[2])), h('p', {}, L(sheet[3], sheet[4])), h('small', { class: 'l3-status ok' }, '200 OK'));
        Snd.play('good'); got.add(path);
        tell(msg, L('الخادم ردّ باستجابة (response): الورقة التي طلبتها. الرقم `200` معناه: تمام.', 'The server sent a response: the sheet you asked for. `200` means: all good.'), 'ok');
        if (got.size === 3) goals.tick(0);
      } else {
        screen.replaceChildren(h('div', { class: 'l3-404' }, '404'), h('p', {}, 'Not Found · ' + L('الصفحة غير موجودة', 'the page does not exist')), h('small', { class: 'l3-status no' }, '404 Not Found'));
        Snd.play('bad'); goals.tick(1);
        tell(msg, L('الخادم بحث في أوراقه ولم يجد `' + path + '`، فردّ بورقة مكتوب عليها `404`.', 'The server searched its sheets, found no `' + path + '`, and answered with a slip that says `404`.'), 'no');
      }
      replay(win, 'in'); busy = false;
      if (goals.M.every(Boolean)) finalQ(quiz, msg, ctx, L('الآن عرفت السرّ. ماذا يعني الرقم 404؟', 'Now you know the secret. What does 404 mean?'),
        [[L('الصفحة التي طلبتها ليست عند الخادم', 'The page you asked for is not on the server'), true], [L('الإنترنت مقطوع عندك', 'Your internet is down'), false], [L('كلمة السر خطأ', 'The password is wrong'), false]],
        L('بالضبط! كل صفحة تفتحها في حياتك هي هذه اللعبة: طلب (request) ثم استجابة (response).', 'Exactly! Every page you ever open is this game: a request, then a response.'),
        L('فكّر: الخادم ردّ عليك فعلاً، لكن بماذا؟', 'Think: the server did answer you, but with what?'));
    }
    const slips = h('div', { class: 'picks l3-slips' }, ['/', '/menu', '/contact', '/prices', '/jobs'].map(p => h('button', { class: 'pick ltr', type: 'button', onclick: e => ask(p, e.currentTarget) }, 'GET ' + p)));
    root.append(goals.ul, h('div', { class: 'l3-duo' },
      h('div', {}, h('b', { class: 'l3-who' }, '📱 ' + L('أنت: المتصفح (Browser)', 'You: the browser')), win, h('span', { class: 'hint center' }, L('اختر قصاصة طلب وأرسلها:', 'Pick a request slip and send it:')), slips),
      server), msg, quiz);
  } });

/* ===== 3 · network, router, internet ===== */
SCENES.push({ id: 'net', star: true, name: ['شبكة الشبكات', 'A network of networks'], mins: 7,
  notes: [
    ['اسأله أولاً: كم جهازاً في بيتكم يتصل بالواي فاي؟ عُدّوها معاً. هذه شبكة بيته.', 'Ask first: how many devices at home use the Wi-Fi? Count them together. That is his home network.'],
    ['الكلمة التي تبقى: الإنترنت ليس «سحابة» غامضة. هو شبكات كثيرة موصولة بأسلاك حقيقية.', 'The word that must stay: the internet is not a mysterious “cloud”. It is many networks joined by real cables.'],
  ],
  render(root, ctx) {
    head(root, this, L('من بيتك إلى العالم', 'From your home to the world'),
      [L('أجهزة موصولة ببعضها = شبكة ', 'Devices joined together = a network '), term('Network', 'شبكة'), L('. اضغط كل جهاز لتوصله بالراوتر.', '. Tap each device to connect it to the router.')]);
    const DEV = [['📱', 'الجوال', 'Phone', 46, 36], ['💻', 'اللابتوب', 'Laptop', 254, 36], ['📺', 'التلفاز', 'TV', 46, 142], ['🖨️', 'الطابعة', 'Printer', 254, 142]];
    const NETS = [['🏠', 'بيتك', 'Your home', 52, 40], ['🏫', 'الجامعة', 'The university', 248, 40], ['☕', 'مقهى', 'A café', 52, 146], ['🏢', 'شركة', 'A company', 248, 146]];
    const on = [0, 0, 0, 0], msg = h('p', { class: 'say' }), quiz = quizBox();
    const home = h('div', { class: 'l3-netbox' }), world = h('div', { class: 'l3-netbox', hidden: true });
    const joinBtn = h('button', { class: 'btn', type: 'button', hidden: true, onclick: () => join() }, L('وصّل الشبكات ببعضها 🌐', 'Join the networks together 🌐'));
    const svg = (items, lit, mid, midAr, midEn, cls) => `<svg viewBox="0 0 300 190" class="l3-net">` +
      items.map((d, i) => `<line class="${lit[i] ? 'on' : ''}" style="transition-delay:${cls ? i * 260 : 0}ms" x1="${d[3]}" y1="${d[4]}" x2="150" y2="92"/>`).join('') +
      `<g class="mid"><circle cx="150" cy="92" r="27"/><text x="150" y="100">${mid}</text><text class="lb" x="150" y="136">${L(midAr, midEn)}</text></g>` +
      items.map((d, i) => `<g class="dev${lit[i] ? ' on' : ''}" data-d="${i}"><circle cx="${d[3]}" cy="${d[4]}" r="24"/><text x="${d[3]}" y="${d[4] + 8}">${d[0]}</text><text class="lb" x="${d[3]}" y="${d[4] + 40}">${L(d[1], d[2])}</text></g>`).join('') + '</svg>';
    const drawHome = () => { home.innerHTML = svg(DEV, on, '📡', 'الراوتر Router', 'Router'); };
    home.addEventListener('click', e => {
      const g = e.target.closest('[data-d]'); if (!g || !world.hidden) return;
      const i = +g.dataset.d; if (on[i]) return;
      on[i] = 1; Snd.play('pick'); drawHome();
      if (on.every(Boolean)) {
        Snd.play('good'); FX.burst(...center(home), 16);
        tell(msg, L('هذه شبكة بيتك (network). والراوتر (router) هو بابها إلى الخارج. لكنها ما زالت وحدها…', 'This is your home network. The router is its door to the outside. But it is still alone…'), 'ok');
        world.hidden = false; world.innerHTML = svg(NETS, [0, 0, 0, 0], '🌐', 'الإنترنت', 'The internet'); joinBtn.hidden = false;
        joinBtn.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
      } else tell(msg, L('اتصل! وصّل الباقي.', 'Connected! Now the rest.'), 'ok');
    });
    async function join() {
      joinBtn.hidden = true; Snd.play('whoosh');
      world.innerHTML = svg(NETS, [0, 0, 0, 0], '🌐', 'الإنترنت', 'The internet', 'seq');
      void world.offsetWidth;
      world.querySelectorAll('line, .dev').forEach(x => x.classList.add('on'));
      await sleep(REDUCE ? 100 : 1300); if (!ctx.alive) return;
      Snd.play('win'); FX.burst(...center(world), 30);
      tell(msg, L('شبكة بيتك، وشبكة الجامعة، وملايين غيرها، كلها موصولة: هذا هو الإنترنت (internet)، شبكة الشبكات.', 'Your home network, the university’s, and millions more, all joined: this is the internet, the network of networks.'), 'gold');
      finalQ(quiz, msg, ctx, L('ما الجهاز الذي يوصل بيتك بالإنترنت؟', 'Which device joins your home to the internet?'),
        [[L('الراوتر (Router)', 'The router'), true], [L('المعالج (CPU)', 'The processor (CPU)'), false], [L('لوحة المفاتيح', 'The keyboard'), false]],
        L('صحيح! الراوتر (router) معناه «الموجّه»: يوجّه رسائلك إلى طريقها.', 'Correct! The router routes your messages on their way.'),
        L('تذكّر: ما الذي كان في وسط بيتك وكل الأجهزة موصولة به؟', 'Remember: what sat in the middle of your home with every device joined to it?'));
    }
    drawHome();
    root.append(h('div', { class: 'l3-nets' }, home, world), h('div', { class: 'row' }, joinBtn), msg, quiz);
    extras(root, ['cables']);
  } });

/* ===== 4 · IP address and DNS ===== */
const DNSBOOK = [['mazen.com', '203.0.113.7'], ['kabsa-house.com', '198.51.100.24'], ['falcon-news.com', '192.0.2.55'], ['example.com', '203.0.113.90']];
SCENES.push({ id: 'dns', star: true, name: ['دليل الأسماء', 'The name book'], mins: 8,
  notes: [
    ['اسأله: هل تحفظ رقم جوال أمك؟ أغلب الناس يحفظون الاسم فقط، والجوال يحفظ الرقم. هذا هو DNS بالضبط.', 'Ask: do you know your mother’s number by heart? Most people know only the name; the phone keeps the number. That is exactly DNS.'],
    ['عنوان IP لا يُحفظ ولا يُشرح بالتفصيل اليوم. يكفي: كل جهاز على الشبكة له رقم، مثل رقم الجوال.', 'An IP address is not to be memorised or detailed today. Enough: every device on a network has a number, like a phone number.'],
  ],
  render(root, ctx) {
    head(root, this, L('الأسماء لنا… والأرقام للأجهزة', 'Names are for us… numbers are for machines'),
      [L('كل جهاز على الشبكة له رقم اسمه ', 'Every device on a network has a number called an '), term('IP address', 'عنوان IP'), L('، مثل رقم الجوال. اضغط اسماً من جهات الاتصال.', ', like a phone number. Tap a name in the contacts.')]);
    const msg = h('p', { class: 'say' }), quiz = quizBox(), game = h('div', { class: 'l3-dns', hidden: true });
    const PEOPLE = [['👩', 'أمي', 'Mum', '055 010 2030'], ['👨', 'خالد', 'Khalid', '050 040 5060'], ['🍕', 'المطعم', 'The restaurant', '016 555 0100']];
    const contacts = h('div', { class: 'panel l3-contacts' }, h('b', {}, '📇 ' + L('جهات الاتصال في جوالك', 'Your phone’s contacts')),
      PEOPLE.map(p => h('button', { class: 'l3-contact', type: 'button', onclick: e => {
        const b = e.currentTarget; b.classList.add('on'); Snd.play('pick');
        tell(msg, L('أنت تحفظ الاسم، والجوال يتصل بالرقم. الإنترنت يفعل الشيء نفسه.', 'You remember the name; the phone dials the number. The internet does the same.'), 'gold');
        if (game.hidden) { game.hidden = false; round(); game.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' }); }
      } }, h('i', {}, p[0]), h('span', {}, L(p[1], p[2])), h('small', { class: 'ltr' }, p[3]))));
    const book = h('div', { class: 'panel l3-book' }, h('b', {}, '📒 DNS · ' + L('دليل أسماء الإنترنت', 'the internet’s name book')),
      DNSBOOK.map(r => h('div', { class: 'l3-row' }, h('span', { class: 'ltr' }, r[0]), h('span', { class: 'ltr gold' }, r[1]))));
    const card = h('div', { class: 'panel q-card' });
    const order = shuffle(DNSBOOK);
    let k = 0;
    const round = () => {
      if (!ctx.alive) return;
      if (k === order.length) {
        card.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L('أجبت عن كل الأسئلة مثل DNS حقيقي.', 'You answered every question like a real DNS.')));
        finalQ(quiz, msg, ctx, L('إذن ما وظيفة DNS؟', 'So what is the job of DNS?'),
          [[L('يحوّل اسم الموقع إلى عنوان IP', 'It turns a site name into an IP address'), true], [L('يحفظ صورك', 'It stores your photos'), false], [L('يجعل الجوال أسرع', 'It makes the phone faster'), false]],
          L('صحيح! DNS هو قائمة جهات الاتصال للإنترنت كله.', 'Correct! DNS is the contact list of the whole internet.'),
          L('تذكّر ما فعلته الآن: جاءك اسم، وبماذا رددت؟', 'Remember what you just did: a name came in, and what did you answer with?'));
        return;
      }
      const row = order[k];
      card.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + order.length),
        h('p', { class: 'q-text' }, L('📱 المتصفح يسأل: ما عنوان ', '📱 The browser asks: what is the address of '), h('span', { class: 'ltr gold' }, row[0]), L('؟', '?')),
        options(shuffle(DNSBOOK).map(r => [h('span', { class: 'ltr' }, r[1]), r === row]), ok => {
          if (!ok) { tell(msg, L('انظر في الدليل: ابحث عن الاسم واقرأ الرقم الذي بجانبه.', 'Look in the book: find the name and read the number beside it.'), 'no'); return; }
          tell(msg, L('`' + row[0] + '` يسكن في `' + row[1] + '`. المتصفح يعرف الآن أين يرسل طلبه.', '`' + row[0] + '` lives at `' + row[1] + '`. Now the browser knows where to send its request.'), 'ok');
          k++; setTimeout(round, 1300);
        }));
      replay(card, 'flip');
    };
    game.append(h('p', { class: 'sec-label' }, L('الآن أنت DNS: يأتيك اسم، فتردّ برقمه من الدليل', 'Now you are DNS: a name comes in, you answer with its number from the book')), book, card);
    root.append(contacts, game, msg, quiz);
  } });
