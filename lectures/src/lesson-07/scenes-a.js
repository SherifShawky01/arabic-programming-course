/* ===== lesson 7 helpers: every top-level name starts with l7 or L7, so nothing clashes with the shared files ===== */
/* a term with its twin beside it: «التصيّد (phishing)» in Arabic, «Phishing (التصيّد)» in English */
const l7Cap = s => s[0].toUpperCase() + s.slice(1);
const l7Term = (ar, en) => h('span', {}, L(ar, l7Cap(en)) + ' ', h('bdi', { class: 'l7-en' }, '(' + L(en, ar) + ')'));
/* a typed answer made comparable: Arabic-Indic and Persian digits become Western, case, spaces, dots and dashes are ignored */
const l7Norm = s => String(s).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).toLowerCase().replace(/[\s.\-_]/g, '');
function l7Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
const l7Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
/* a small box for a short typed answer with a Check button; onsubmit(normalised text, input) */
function l7Field(o, onsubmit) {
  const inp = h('input', { class: 'field l7-in', type: 'text', inputmode: o.numeric ? 'numeric' : null, maxlength: o.max, dir: 'ltr', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', placeholder: '?', 'aria-label': o.label });
  const fire = () => onsubmit(l7Norm(inp.value), inp);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') fire(); });
  return h('div', { class: 'row' }, inp, h('button', { class: 'btn', type: 'button', onclick: fire }, L('تحقّق ✓', 'Check ✓')));
}
/* flip cards. items = [icon, ar, en, what ar, what en, example ar, example en]; onAll runs once, when every card has been flipped */
function l7Tiles(items, cls, onAll) {
  const seen = new Set();
  let fired = false;
  return h('div', { class: 'tiles ' + cls }, items.map((t, k) => h('button', { class: 'tile', type: 'button', onclick: e => {
    const on = e.currentTarget.classList.toggle('on'); Snd.play(on ? 'pick' : 'click'); seen.add(k);
    if (seen.size === items.length && !fired) { fired = true; onAll(); }
  } }, h('span', { class: 'tile-in' },
    h('span', { class: 'tile-f' }, h('i', {}, t[0]), h('b', {}, L(t[1], l7Cap(t[2]))), h('em', { class: 'ltr' }, L(t[2], t[1]))),
    h('span', { class: 'tile-b' }, h('b', {}, L(t[1], l7Cap(t[2]))), h('span', {}, L(t[3], t[4])), t[5] ? h('small', {}, L(t[5], t[6])) : null)))));
}
/* three answer buttons for "which term is it?": the right one and the two after it in the list */
const l7Pick = (list, right) => [0, 1, 2].map(d => { const t = list[(right + d) % list.length]; return [l7Term(t[1], t[2]), d === 0]; });

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['كل شيء هنا يعمل بالضغط على الجوال، ومعه أحياناً حروف أو أرقام قليلة يكتبها. لا حاجة إلى كمبيوتر.', 'Everything here works by tapping on a phone, with a few letters or digits to type now and then. No computer is needed.'],
    ['درس اليوم دفاعي: كيف يعرف الخطر ويتجنّبه. لا نشرح أبداً كيف يُنفَّذ هجوم.', 'Today’s lesson is defensive: how to recognise danger and avoid it. We never explain how to carry out an attack.'],
    ['قاعدة ثابتة: لا يكتب مازن كلمة مرور حقيقية في أيّ مكان اليوم. كل ما يُكتب هنا تجريبي ومخترع.', 'A fixed rule: Mazen never types a real password anywhere today. Everything typed here is invented practice.'],
    ['جهّز جوالك أنت: في محطة «أذونات التطبيقات» ينظر إلى أذونات ثلاثة تطبيقات حقيقية.', 'Have a phone ready: at the “App permissions” station he looks at the permissions of three real apps.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('الدرع', 'The shield'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة السابعة · دبلوم برمجة الويب', 'Lecture seven · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً من جديد يا مازن. اليوم تبني', 'Welcome back, Mazen. Today you build')),
      slot,
      h('p', { class: 'w-line' }, L('المحتال لا يكسر الباب. ينتظر أن تفتحه أنت له.', 'A scammer does not break the door. He waits for you to open it.')),
      h('div', { class: 'w-promise' }, [L('🚩 خمس علامات للرسالة المزيّفة', '🚩 Five signs of a fake message'), L('🔑 عبارة مرور قوية', '🔑 A strong pass-phrase'), L('💾 خطة 3-2-1', '💾 A 3-2-1 plan')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ارفع درعك ✦', 'Raise your shield ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 6 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الدرس الماضي: نوعا البرمجيات، أجهزة الإدخال والإخراج، وأبسط حلّ أولاً. دعه يجيب وحده.', 'Three questions from last lesson: the two software families, input and output devices, and the simplest fix first. Let him answer alone.'],
    ['إن أخطأ في سؤال فلا تشرح من جديد: التلميح على الشاشة يكفي.', 'If he misses one, do not re-teach: the hint on the screen is enough.'],
    ['الجسر إلى اليوم: التحديث (update) الذي عرفه في الدرس الماضي هو أيضاً من أقوى وسائل الحماية.', 'The bridge to today: the update he met last lesson is also one of the strongest protections.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الدرع: ماذا بقي من درس البرمجيات والأجهزة؟', 'Before the shield: what stayed from software and devices?'), L('ثلاثة أسئلة سريعة من الدرس الماضي.', 'Three quick questions from last lesson.'));
    const QS = [
      { q: L('المتصفح ولعبة كرة القدم برامج يستخدمها الناس. من أيّ نوع هي؟', 'A browser and a football game are programs people use. Which family are they?'),
        opts: [[l7Term('البرمجيات التطبيقية', 'application software'), true], [l7Term('برمجيات النظام', 'system software'), false], [l7Term('برنامج تعريف', 'driver'), false]],
        ok: L('صحيح. برمجيات النظام تشغّل الجهاز نفسه، والتطبيقية يستخدمها الناس.', 'Correct. System software runs the machine itself; application software is what people use.'),
        no: L('تذكّر: نوع يشغّل الجهاز نفسه، ونوع يستخدمه الناس.', 'Remember: one family runs the machine itself, the other is what people use.') },
      { q: L('الميكروفون يُدخل صوتك إلى الجهاز. ما نوعه؟', 'A microphone brings your voice into the device. What kind of device is it?'),
        opts: [[l7Term('جهاز إدخال', 'input device'), true], [l7Term('جهاز إخراج', 'output device'), false], [l7Term('منفذ توصيل', 'port'), false]],
        ok: L('نعم: جهاز إدخال. والسمّاعة جهاز إخراج.', 'Yes: an input device. And a speaker is an output device.'),
        no: L('هل الصوت يدخل إلى الجهاز أم يخرج منه؟', 'Does the sound go into the device or come out of it?') },
      { q: L('الجوال بطيء. حسب خطوات تشخيص الأعطال (troubleshooting): أيّ حلّ تجرّبه أولاً؟', 'The phone is slow. By the troubleshooting steps: which fix do you try first?'),
        opts: [[L('أبسط شيء: إعادة التشغيل (restart)', 'The simplest thing: a restart'), true], [L('أشتري جوالاً جديداً', 'I buy a new phone'), false], [L('أحذف كل التطبيقات', 'I delete every app'), false]],
        ok: L('صحيح: نجرّب أبسط شيء أولاً، ونغيّر شيئاً واحداً في كل مرة.', 'Correct: we try the simplest thing first, and change one thing at a time.'),
        no: L('الفنّي الجيد يبدأ بالأبسط والأرخص.', 'A good technician starts with the simplest and cheapest thing.') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. عرفت كيف تصلح الجهاز. اليوم: كيف تحميه وتحمي نفسك.', 'Your memory is working. You know how to fix a device. Today: how to protect it, and yourself.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: a fake message from "the bank" with five warning signs ===== */
/* the five signs, in the order of the plan's list; also used by the real-or-fake station */
const L7_SIGNS = {
  hurry: ['⏰', 'الاستعجال', 'The hurry'],
  link: ['🔗', 'الرابط الغريب', 'The strange link'],
  spell: ['✍️', 'أخطاء الإملاء', 'Spelling mistakes'],
  sender: ['👤', 'المرسل الغريب', 'The strange sender'],
  pass: ['🔑', 'طلب كلمة المرور', 'Asking for the password'],
};
SCENES.push({ id: 'bank', star: true, name: ['رسالة البنك', 'The bank message'], mins: 8,
  notes: [
    ['قبل أيّ شرح اسأله بجدّية: ماذا ستفعل الآن؟ دعه يختار وحده، ولا تعلّق على اختياره.', 'Before any explaining, ask him seriously: what would you do now? Let him choose alone, and do not comment on his choice.'],
    ['العلامات الخمس يجدها هو بالضغط على أجزاء الرسالة: الاستعجال، الرابط، الإملاء، المرسل، طلب كلمة المرور.', 'He finds the five signs himself by tapping parts of the message: the hurry, the link, the spelling, the sender, the request for a password.'],
    ['«بنك النخلة» بنك مخترع والرابط مخترع. اسم البنك في الرسالة لا يثبت شيئاً: أيّ شخص يستطيع كتابته.', '“Palm Bank” is invented and so is the link. A bank’s name inside a message proves nothing: anyone can type it.'],
    ['الجملة التي تبقى: لا أضغط الرابط. أتصل أنا بالبنك على رقمه الرسمي.', 'The sentence that must stay: I do not tap the link. I call the bank myself on its official number.'],
  ],
  render(root, ctx) {
    head(root, this, L('وصلتك رسالة الآن', 'A message just arrived'), L('اقرأها كما تقرأ أيّ رسالة في جوالك.', 'Read it the way you read any message on your phone.'));
    /* k = which sign this part is; a part with no k is ordinary */
    const SEG = [
      { k: 'sender', t: ['من: 05•• ••• 417', 'From: 05•• ••• 417'], why: ['رقم جوال عادي. البنك الحقيقي يراسلك باسمه الرسمي.', 'An ordinary mobile number. A real bank writes to you under its official name.'] },
      { t: ['🏦 بنك النخلة', '🏦 Palm Bank'], no: ['اسم البنك وحده لا يثبت شيئاً: أيّ شخص يستطيع أن يكتبه.', 'The bank’s name alone proves nothing: anyone can type it.'] },
      { k: 'spell', t: ['تم تجمييد حسابك البنكى.', 'Your bank acount is frozzen.'], why: ['«تجمييد» و«البنكى»: خطآن في سطر واحد. البنك يراجع رسائله.', '“acount” and “frozzen”: two mistakes in one line. A bank checks its messages.'] },
      { k: 'hurry', t: ['أكّد بياناتك خلال ساعة واحدة وإلا أُغلق الحساب نهائياً!', 'Confirm your details within one hour or the account is closed for good!'], why: ['يستعجلك حتى لا تفكّر ولا تسأل أحداً.', 'It rushes you so that you do not think or ask anyone.'] },
      { k: 'link', ltr: true, t: ['http://nakhla-bank.verify-now.example', 'http://nakhla-bank.verify-now.example'], why: ['رابط غريب: ليس عنوان البنك الذي تعرفه. لا تضغطه.', 'A strange link: not the bank address you know. Do not tap it.'] },
      { k: 'pass', t: ['ثم اكتب كلمة المرور ورمز التحقق.', 'Then type your password and your verification code.'], why: ['لا بنك يطلب كلمة المرور أو رمز التحقق في رسالة.', 'No bank asks for a password or a verification code in a message.'] },
      { t: ['شكراً لثقتكم.', 'Thank you for your trust.'], no: ['جملة مهذّبة عادية. المحتال أيضاً يكتب بأدب.', 'An ordinary polite line. A scammer writes politely too.'] },
    ];
    const ORDER = ['hurry', 'link', 'spell', 'sender', 'pass'];
    const found = new Set(), msg = h('p', { class: 'say' }), ask = h('div', { class: 'q-wrap' });
    const chips = h('div', { class: 'l7-signs', hidden: true }, ORDER.map(k => h('span', { class: 'l7-sign', 'data-k': k }, L7_SIGNS[k][0] + ' ' + L(L7_SIGNS[k][1], L7_SIGNS[k][2]))));
    let stage = 0;
    const naming = () => {
      chips.hidden = true;
      ask.replaceChildren(h('p', { class: 'q-text' }, L('رسالة مزيّفة تسرق بياناتك. ما اسم هذا الهجوم؟', 'A fake message that steals your details. What is this attack called?')),
        options(shuffle([[l7Term('التصيّد', 'phishing'), true], [l7Term('النسخ الاحتياطي', 'backup'), false], [l7Term('التحديث', 'update'), false]]), (ok, el) => {
          if (!ok) { say(msg, L('هذه وسيلة حماية، لا هجوم. المحتال «يصطاد» بياناتك برسالة.', 'That is a protection, not an attack. The scammer “fishes” for your details with a message.'), 'no'); return; }
          say(msg, L('نعم: التصيّد (phishing). رسالة مزيّفة تسرق بياناتك. وأنت صرت تعرف علاماتها الخمس.', 'Yes: phishing. A fake message that steals your details. And now you know its five signs.'), 'gold');
          ctx.done(el);
        }));
      l7Show(ask);
    };
    const sms = h('div', { class: 'l7-sms l7-off' }, SEG.map(s => h('button', { class: 'l7-seg', type: 'button', dir: s.ltr ? 'ltr' : null, onclick: e => {
      const b = e.currentTarget;
      if (stage !== 1 || b.classList.contains('hit')) return;
      if (!s.k) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(...s.no), 'no'); return; }
      found.add(s.k); b.classList.add('hit'); Snd.play('good'); FX.burst(...center(b), 10);
      b.append(h('em', { dir: 'auto' }, '🚩 ' + L(...s.why)));
      chips.querySelector(`[data-k="${s.k}"]`).classList.add('on');
      if (found.size < 5) { say(msg, L(`علامة خطر! بقي ${5 - found.size}.`, `A warning sign! ${5 - found.size} to go.`), 'ok'); return; }
      stage = 2; say(msg, L('وجدت العلامات الخمس كلها.', 'You found all five signs.'), 'ok');
      naming();
    } }, h('span', {}, L(...s.t)))));
    const hunt = () => {
      stage = 1; sms.classList.remove('l7-off');
      chips.hidden = false;
      ask.replaceChildren();
      say(msg, L('الرسالة مزيّفة، وفيها خمس علامات تفضحها. اضغط كل جزء مريب فيها.', 'The message is fake, and five signs give it away. Tap every suspicious part of it.'), 'gold');
      l7Show(sms);
    };
    ask.append(h('p', { class: 'q-text' }, L('ماذا تفعل الآن؟', 'What do you do now?')),
      options(shuffle([
        [L('أضغط الرابط بسرعة قبل أن تمضي الساعة', 'I tap the link fast, before the hour is over'), false],
        [L('لا أضغط شيئاً، وأتصل أنا بالبنك على رقمه الرسمي', 'I tap nothing, and I call the bank myself on its official number'), true],
        [L('أردّ على الرسالة وأرسل بياناتي', 'I reply to the message and send my details'), false],
      ]), ok => {
        if (!ok) { say(msg, L('هذا بالضبط ما يريده كاتب الرسالة. توقّف لحظة: هل أنت متأكد أنها من البنك؟', 'That is exactly what the writer of the message wants. Stop for a moment: are you sure it is from the bank?'), 'no'); return; }
        say(msg, L('قرار ممتاز. الآن كن محقّقاً: لماذا هي مزيّفة؟', 'An excellent decision. Now be a detective: why is it fake?'), 'ok');
        l7Later(ctx, hunt, 1300);
      }));
    root.append(sms, ask, h('div', { class: 'l7-ctl' }, chips, msg));
  } });

/* ===== 3 · the three things security protects: C, I, A ===== */
const L7_CIA = [
  ['🤫', 'السرّية', 'confidentiality', 'لا يطّلع على البيانات إلا المصرَّح له.', 'Only the people allowed can see the data.', 'مثال: رسائلك في واتساب لا يقرؤها غيرك.', 'Example: nobody but you reads your WhatsApp messages.'],
  ['📝', 'سلامة البيانات', 'integrity', 'البيانات لا تتغيّر بلا إذن.', 'The data is not changed without permission.', 'مثال: درجتك لا يغيّرها إلا المعلّم.', 'Example: only the teacher can change your mark.'],
  ['⏰', 'التوفّر', 'availability', 'الخدمة تعمل حين تحتاجها.', 'The service works when you need it.', 'مثال: موقع الاختبار يفتح يوم الاختبار.', 'Example: the exam site opens on exam day.'],
];
SCENES.push({ id: 'cia', star: true, name: ['ثلاثة يحميها الأمن', 'Three things security protects'], mins: 6,
  notes: [
    ['هذه الثلاثة تُسأل في الاختبار بأسمائها الإنجليزية. يقرأ كل اسم بصوت مسموع بعد أن يقلب بطاقته.', 'Exams ask for these three by their English names. He reads each name aloud after flipping its card.'],
    ['سؤال لكل بطاقة: من يطّلع؟ هل تغيّرت؟ هل تعمل الآن؟', 'One question per card: who can see it? Was it changed? Does it work now?'],
    ['اطلب منه مثالاً من حياته لكل واحدة: هذا هو السؤال الكتابي في الواجب.', 'Ask him for an example from his own life for each one: that is the written homework question.'],
    ['الحروف الثلاثة C و I و A يكتبها بيده في الخانة: السؤال نفسه في واجب المنصة.', 'He types the three letters C, I, A in the box himself: the platform homework asks the same.'],
  ],
  render(root, ctx) {
    head(root, this, L('ماذا نحمي بالضبط؟', 'What exactly do we protect?'), L('الأمن يحمي ثلاثة أشياء. اقلب البطاقات الثلاث واقرأ الاسم الإنجليزي بصوت مسموع.', 'Security protects three things. Flip the three cards and read the English name aloud.'));
    const msg = h('p', { class: 'say' }), box = h('div', { class: 'q-wrap', hidden: true }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const QS = [
      { q: L('«لا يطّلع على البيانات إلا المصرَّح له». أيّ واحد من الثلاثة؟', '“Only the people allowed can see the data.” Which of the three?'), opts: l7Pick(L7_CIA, 0), no: L('السؤال هنا: من يطّلع؟', 'The question here is: who can see it?') },
      { q: L('«البيانات لا تتغيّر بلا إذن». أيّ واحد من الثلاثة؟', '“The data is not changed without permission.” Which of the three?'), opts: l7Pick(L7_CIA, 1), no: L('السؤال هنا: هل تغيّرت؟', 'The question here is: was it changed?') },
      { q: L('«الخدمة تعمل حين تحتاجها». أيّ واحد من الثلاثة؟', '“The service works when you need it.” Which of the three?'), opts: l7Pick(L7_CIA, 2), no: L('السؤال هنا: هل تعمل الآن؟', 'The question here is: does it work now?') },
    ];
    const quiz = () => {
      card.hidden = false;
      runQuiz(ctx, card, msg, QS, (n, el) => {
        say(msg, L('السرّية، سلامة البيانات، التوفّر: CIA. كل هجوم يكسر واحداً منها على الأقل.', 'Confidentiality, integrity, availability: CIA. Every attack breaks at least one of them.'), 'gold');
        ctx.done(el);
      });
      l7Show(card);
    };
    const letters = () => {
      box.hidden = false;
      box.replaceChildren(
        h('div', { class: 'l7-cia' }, L7_CIA.map(t => h('div', {}, h('b', {}, t[2][0].toUpperCase()), h('span', { class: 'ltr' }, t[2]), h('small', {}, t[1])))),
        h('p', { class: 'q-text' }, L('خذ أول حرف من كل كلمة إنجليزية. اكتب الحروف الثلاثة.', 'Take the first letter of each English word. Type the three letters.')),
        l7Field({ max: 8, label: L('اكتب الحروف الثلاثة', 'Type the three letters') }, (v, inp) => {
          if (v !== 'cia') { Snd.play('bad'); replay(inp, 'shake'); say(msg, L('انظر إلى الحروف الكبيرة فوق الخانة، من الأعلى إلى الأسفل.', 'Look at the big letters above the box, from top to bottom.'), 'no'); return; }
          Snd.play('good'); inp.disabled = true; inp.value = 'CIA';
          say(msg, L('CIA: هكذا يسمّيها الاختبار. والآن بلا نظر:', 'CIA: that is what the exam calls them. And now without peeking:'), 'ok');
          quiz();
        }));
      say(msg, L('ثلاث كلمات، وثلاثة حروف.', 'Three words, and three letters.'), 'gold');
      l7Show(box);
    };
    root.append(l7Tiles(L7_CIA, 'l7-three', letters), box, card, msg);
  } });

/* ===== 4 · which of the three is broken? ===== */
SCENES.push({ id: 'broken', star: true, name: ['أيّ واحد انكسر؟', 'Which one is broken?'], mins: 5,
  notes: [
    ['خمس حالات. يقرأ الحالة بصوت مسموع، ثم يسأل الأسئلة الثلاثة: من يطّلع؟ هل تغيّرت؟ هل تعمل الآن؟', 'Five cases. He reads the case aloud, then asks the three questions: who can see it? Was it changed? Does it work now?'],
    ['«مشروع محذوف بلا نسخة» يحتار فيه كثيرون: الملف لم يتغيّر، بل اختفى. فهو توفّر.', 'Many hesitate at “a deleted project with no backup”: the file was not changed, it is gone. So it is availability.'],
    ['بعد المحطة اطلب حالة سادسة من عنده هو، لأيّ واحد من الثلاثة.', 'After the station, ask him for a sixth case of his own, for any of the three.'],
  ],
  render(root, ctx) {
    head(root, this, L('حادثة وقعت. أيّ واحد انكسر؟', 'Something went wrong. Which one is broken?'), L('اقرأ الحالة، ثم اضغط ما انكسر فيها.', 'Read the case, then tap what was broken.'));
    sortGame(root, ctx, {
      cls: 'l7-bins3',
      bins: { l7c: ['السرّية', 'Confidentiality', 'من يطّلع؟', 'Who can see it?'], l7i: ['سلامة البيانات', 'Integrity', 'هل تغيّرت؟', 'Was it changed?'], l7a: ['التوفّر', 'Availability', 'هل تعمل الآن؟', 'Does it work now?'] },
      /* [icon, ar, en, bin, why ar, why en, own hint ar, own hint en (optional)] */
      items: [
        ['📋', 'قائمة درجات الطلاب تسرّبت ورآها الجميع', 'The students’ grade list leaked and everyone saw it', 'l7c', 'رآها من لا يحقّ له: انكسرت السرّية.', 'People with no right to see it saw it: confidentiality is broken.'],
        ['✏️', 'طالب غيّر درجته في النظام بلا إذن', 'A student changed his mark in the system without permission', 'l7i', 'البيانات تغيّرت بلا إذن: انكسرت سلامة البيانات.', 'The data was changed without permission: integrity is broken.'],
        ['🚫', 'موقع الاختبار متوقف يوم الاختبار', 'The exam site is down on exam day', 'l7a', 'الخدمة لا تعمل حين تحتاجها: انكسر التوفّر.', 'The service does not work when it is needed: availability is broken.'],
        ['📱', 'سارق فتح جوالاً بلا قفل شاشة وقرأ الرسائل والصور', 'A thief opened a phone with no screen lock and read the messages and photos', 'l7c', 'السارق يطّلع على ما ليس له: انكسرت السرّية.', 'The thief sees what is not his: confidentiality is broken.', 'السؤال هنا عن السارق: ماذا يرى الآن؟', 'The question here is about the thief: what can he see now?'],
        ['🗑️', 'مشروع حُذف ولا توجد نسخة احتياطية', 'A project was deleted and there is no backup', 'l7a', 'المشروع غير موجود حين تحتاجه: انكسر التوفّر.', 'The project is not there when you need it: availability is broken.'],
      ],
      yes: it => L(it[4], it[5]),
      hint: it => (it[6] ? L(it[6], it[7]) : it[3] === 'l7c' ? L('لم يتغيّر شيء ولم يتوقف شيء. المشكلة: من رأى هذه البيانات؟', 'Nothing was changed and nothing stopped. The problem: who saw this data?')
        : it[3] === 'l7i' ? L('الخدمة تعمل. المشكلة: هل البيانات ما زالت كما كانت؟', 'The service works. The problem: is the data still what it was?')
        : L('لم يطّلع أحد ولم يغيّر أحد. المشكلة: هل تجد ما تحتاجه الآن؟', 'Nobody looked and nobody changed anything. The problem: can you get what you need now?')),
      end: (card, msg) => {
        say(msg, L('ثلاثة أسئلة تكفيك في أيّ حادثة: من يطّلع؟ هل تغيّرت؟ هل تعمل الآن؟', 'Three questions are enough for any incident: who can see it? Was it changed? Does it work now?'), 'gold');
        ctx.done(card);
      },
    });
  } });

/* ===== 5 · five kinds of malware ===== */
const L7_MAL = [
  ['🦠', 'فيروس', 'virus', 'برنامج خبيث ينسخ نفسه.', 'A harmful program that copies itself.', 'يلتصق بملف، وينتقل حين تفتح الملف.', 'It sticks to a file and moves on when you open the file.'],
  ['🪱', 'دودة', 'worm', 'تنتشر وحدها عبر الشبكة.', 'It spreads by itself across the network.', 'من جهاز إلى جهاز، دون أن تفتح شيئاً.', 'From device to device, without you opening anything.'],
  ['🐴', 'حصان طروادة', 'trojan', 'يبدو مفيداً ويخفي داخله ضرراً.', 'It looks useful and hides harm inside.', 'مثل لعبة «مجانية» من موقع غير رسمي.', 'Like a “free” game from an unofficial site.'],
  ['🔒', 'برنامج الفدية', 'ransomware', 'يقفل ملفاتك ويطلب مالاً ليفتحها.', 'It locks your files and asks for money to open them.', 'الفدية: مال يُطلب مقابل إرجاع شيء.', 'A ransom: money demanded to give something back.'],
  ['🕵️', 'برنامج تجسّس', 'spyware', 'يراقبك في صمت ويسرق بياناتك.', 'It watches you silently and steals your data.', 'مثل كلمات المرور التي تكتبها.', 'Such as the passwords you type.'],
];
SCENES.push({ id: 'malware', star: true, name: ['خمسة برامج خبيثة', 'Five harmful programs'], mins: 7,
  notes: [
    ['يقرأ الاسم الإنجليزي لكل بطاقة بصوت مسموع قبل أن يقلبها: virus, worm, trojan, ransomware, spyware.', 'He reads each card’s English name aloud before flipping it: virus, worm, trojan, ransomware, spyware.'],
    ['الفرق الذي يُسأل عنه: الفيروس ينتقل حين تفتح ملفاً، والدودة تنتشر وحدها عبر الشبكة.', 'The difference exams ask about: a virus moves when you open a file; a worm spreads by itself across the network.'],
    ['نشرح ماذا يفعل كل نوع وكيف نتجنّبه فقط. لا نشرح كيف يُصنع.', 'We explain only what each kind does and how to avoid it. We do not explain how one is made.'],
    ['الواجب الورقي: يكتب الخمسة من الذاكرة مع سطر عربي لكل نوع. ذكّره بذلك هنا.', 'The paper homework: he writes all five from memory with one Arabic line each. Remind him here.'],
  ],
  render(root, ctx) {
    head(root, this, L('تعرّف على الأعداء الخمسة', 'Meet the five enemies'),
      [L('اسمها معاً البرمجيات الخبيثة ', 'Together they are called malware '), h('b', { class: 'ltr gold' }, L('Malware', 'البرمجيات الخبيثة')), L(': أيّ برنامج صُنع ليؤذي. اقلب البطاقات الخمس.', ': any program made to do harm. Flip the five cards.')]);
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const QS = [
      { q: L('فتحت الجهاز فوجدت كل ملفاتك مقفلة، ورسالة تطلب مالاً لتفتحها. أيّ نوع؟', 'You open the device and every file is locked, with a message asking for money to open them. Which kind?'), opts: l7Pick(L7_MAL, 3), no: L('يقفل الملفات ويطلب مالاً: فدية.', 'It locks the files and asks for money: a ransom.') },
      { q: L('لعبة «مجانية» نزّلتها من موقع غير رسمي، وفي داخلها برنامج مخفي يضرّ. أيّ نوع؟', 'A “free” game you downloaded from an unofficial site, with a hidden harmful program inside. Which kind?'), opts: l7Pick(L7_MAL, 2), no: L('شيء يبدو هدية، وفي داخله ضرر. تذكّر قصة الحصان.', 'Something that looks like a gift with harm inside. Remember the story of the horse.') },
      { q: L('برنامج خبيث ينسخ نفسه، وينتقل حين تفتح الملف المصاب. أيّ نوع؟', 'A harmful program that copies itself and moves on when you open the infected file. Which kind?'), opts: l7Pick(L7_MAL, 0), no: L('ينسخ نفسه، ويحتاج أن تفتح الملف.', 'It copies itself, and it needs you to open the file.') },
      { q: L('برنامج يراقبك في صمت ويسرق كلمات المرور التي تكتبها. أيّ نوع؟', 'A program that watches you silently and steals the passwords you type. Which kind?'), opts: l7Pick(L7_MAL, 4), no: L('يراقب ويتجسّس.', 'It watches and spies.') },
      { q: L('ينتشر وحده عبر الشبكة من جهاز إلى جهاز، دون أن يفتح أحد شيئاً. أيّ نوع؟', 'It spreads by itself across the network, device to device, with nobody opening anything. Which kind?'), opts: [[l7Term('دودة', 'worm'), true], [l7Term('فيروس', 'virus'), false], [l7Term('حصان طروادة', 'trojan'), false]], no: L('الفيروس يحتاج أن تفتح ملفاً. هذا ينتشر وحده.', 'A virus needs you to open a file. This one spreads by itself.') },
      { q: L('ما الاسم الذي يجمع الأنواع الخمسة كلها؟', 'What one name covers all five kinds?'), opts: [[l7Term('برمجيات خبيثة', 'malware'), true], [l7Term('العتاد', 'hardware'), false], [l7Term('برنامج مجاني', 'freeware'), false]],
        ok: L('نعم: malware = برمجيات خبيثة.', 'Yes: malware = harmful software.'), no: L('كلمة تبدأ بـ mal، ومعناها «خبيث».', 'A word that starts with mal, which means “bad”.') },
    ];
    root.append(l7Tiles(L7_MAL, 'l7-mal', () => {
      card.hidden = false;
      say(msg, L('والآن بلا نظر: أيّ نوع؟', 'Now without peeking: which kind?'), 'gold');
      runQuiz(ctx, card, msg, QS, (n, el) => {
        say(msg, L('خمسة أعداء عرفتهم بأسمائهم. من يعرف عدوّه يعرف كيف يتجنّبه.', 'Five enemies, and you know them by name. Whoever knows the enemy knows how to avoid it.'), 'gold');
        ctx.done(el);
      });
      l7Show(card);
    }), card, msg);
  } });
