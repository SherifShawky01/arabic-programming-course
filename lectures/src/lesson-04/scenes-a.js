/* ===== lesson 4 helpers: bulbs, the hand, on-screen pads. Every top-level name in this lesson starts with l4 ===== */
const L4V = [16, 8, 4, 2, 1];
const L4ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const l4bits = (n, w) => n.toString(2).padStart(w || 5, '0');
const l4lit = n => L4V.filter(v => n & v);
const l4ltr = (t, cls) => h('span', { class: 'ltr' + (cls ? ' ' + cls : '') }, t);
/* an English term in gold. In English mode it shows the Arabic word instead, so the two always sit side by side */
const l4term = (en, ar) => h('b', { class: 'ltr gold' }, L(en, ar));
const l4lock = (ctx, box) => { box.querySelectorAll('button').forEach(b => { b.disabled = true; }); ctx.keys = null; };
const l4see = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
/* a digit key from a real keyboard as '0' to '9', also from an Arabic keyboard (٠ to ٩); anything else gives '' */
const l4digit = k => { const i = '0123456789٠١٢٣٤٥٦٧٨٩'.indexOf(k); return k.length === 1 && i >= 0 ? String(i % 10) : ''; };

/* a row of tappable bulbs. vals = [16, 8, ...] from left to right; change(api) runs after every tap */
function l4Bulbs(vals, change, cls) {
  const api = { items: [], lock: false, el: h('div', { class: 'bulbs' + (cls ? ' ' + cls : '') }) };
  const draw = it => { it.el.classList.toggle('on', it.on); it.el.lastChild.textContent = it.on ? 1 : 0; };
  /* a new bulb joins on the left */
  api.add = v => {
    const it = { v, on: false };
    it.el = h('button', { class: 'bulb', type: 'button', 'aria-label': String(v), onclick: () => {
      if (api.lock) return;
      it.on = !it.on; draw(it); Snd.play(it.on ? 'pick' : 'click'); change(api);
    } }, h('span', { class: 'bulb-v' }, v), h('span', { class: 'bulb-g' }), h('span', { class: 'bulb-b' }, 0));
    api.items.unshift(it); api.el.prepend(it.el);
    return it;
  };
  api.sum = () => api.items.reduce((a, it) => a + (it.on ? it.v : 0), 0);
  api.text = () => api.items.map(it => (it.on ? 1 : 0)).join('');
  api.lit = () => api.items.filter(it => it.on).map(it => it.v);
  api.clear = () => api.items.forEach(it => { it.on = false; draw(it); });
  vals.slice().reverse().forEach(api.add);
  return api;
}

/* a still picture of a number as five bulbs; labels = show the value above each bulb */
function l4Show(n, labels) {
  return h('div', { class: 'bulbs small' }, l4bits(n).split('').map((b, k) => h('div', { class: 'bulb' + (b === '1' ? ' on' : '') },
    labels ? h('span', { class: 'bulb-v' }, L4V[k]) : null, h('span', { class: 'bulb-g' }), h('span', { class: 'bulb-b' }, b))));
}

/* a drawn right hand, palm towards you: little finger 16, ring 8, middle 4, index 2, thumb 1. change(api) runs after every tap */
function l4Hand(change) {
  const LEN = [88, 112, 124, 108];
  const api = { bits: [0, 0, 0, 0, 0], lock: false };
  const draw = () => fs.forEach((f, k) => f.classList.toggle('up', !!api.bits[k]));
  const fs = L4V.map((v, k) => h('button', { class: 'l4-finger' + (k === 4 ? ' l4-thumb' : ''), type: 'button', style: k < 4 ? '--len:' + LEN[k] + 'px' : null, 'aria-label': String(v), onclick: () => {
    if (api.lock) return;
    api.bits[k] ^= 1; Snd.play(api.bits[k] ? 'pick' : 'click'); draw(); change(api);
  } }, h('b', {}, v), h('i')));
  api.sum = () => L4V.reduce((a, v, k) => a + v * api.bits[k], 0);
  api.show = n => { api.bits = l4bits(n).split('').map(Number); draw(); };
  api.el = h('div', { class: 'l4-hand' }, h('div', { class: 'l4-fingers' }, fs.slice(0, 4)), h('div', { class: 'l4-palm' }, fs[4]));
  return api;
}

/* an on-screen number pad, so the phone keyboard never covers the screen. submit(n) runs on ✓ */
function l4NumPad(ctx, submit) {
  let v = '';
  const out = h('b', { class: 'l4-out' }, '?');
  const press = k => {
    if (k === 'ok') { if (!v) return; const n = +v; v = ''; out.textContent = '?'; submit(n); return; }
    v = k === 'del' ? v.slice(0, -1) : v.length < 3 ? v + k : v;
    out.textContent = v || '?'; Snd.play('click');
  };
  const key = (label, k, cls, name) => h('button', { class: 'l4-key' + (cls ? ' ' + cls : ''), type: 'button', 'aria-label': name, onclick: () => press(k) }, label);
  const el = h('div', { class: 'l4-pad' }, out, h('div', { class: 'l4-keys' },
    [1, 2, 3, 4, 5].map(d => key(d, String(d))), key('⌫', 'del', '', L('امسح', 'Delete')),
    [6, 7, 8, 9, 0].map(d => key(d, String(d))), key('✓', 'ok', 'go', L('تحقّق', 'Check'))));
  /* a real keyboard works too, when there is one */
  ctx.keys = e => {
    const k = l4digit(e.key) || (e.key === 'Backspace' ? 'del' : e.key === 'Enter' ? 'ok' : '');
    if (!k || !el.isConnected) return false;
    press(k); return true;
  };
  return el;
}

/* five empty places and two big keys, 0 and 1. done(n, text, api) runs when the fifth place is filled; api.clear() empties the places */
function l4BitPad(ctx, labels, done) {
  let v = '', busy = false;
  const slots = h('div', { class: 'l4-slots' }, L4V.map(x => h('div', { class: 'l4-slot' }, labels ? String(x) : null, h('b'))));
  const draw = () => [...slots.children].forEach((s, k) => { s.lastChild.textContent = v[k] || ''; s.classList.toggle('full', k < v.length); });
  const api = { clear() { v = ''; busy = false; draw(); } };
  const press = k => {
    if (busy) return;
    v = k === 'del' ? v.slice(0, -1) : v + k;
    Snd.play('click'); draw();
    if (v.length === 5) { busy = true; const t = v; setTimeout(() => { if (ctx.alive) done(parseInt(t, 2), t, api); }, 300); }
  };
  const key = (label, k, name) => h('button', { class: 'l4-key', type: 'button', 'aria-label': name, onclick: () => press(k) }, label);
  api.el = h('div', { class: 'l4-pad' }, slots, h('div', { class: 'l4-keys two' }, key('0', '0'), key('1', '1'), key('⌫', 'del', L('امسح', 'Delete'))));
  ctx.keys = e => {
    const d = l4digit(e.key), k = d === '0' || d === '1' ? d : e.key === 'Backspace' ? 'del' : '';
    if (!k || !api.el.isConnected) return false;
    press(k); return true;
  };
  return api;
}

/* one "read it" question, binary to decimal. cb(ok, typed) */
function l4AskDec(ctx, box, n, labels, cb) {
  box.replaceChildren(
    h('p', { class: 'q-text' }, L('ما هذا الرقم بالنظام العشري (decimal)؟', 'What is this number in decimal?')),
    l4Show(n, labels), l4NumPad(ctx, typed => cb(typed === n, typed)));
  replay(box, 'flip');
}
/* one "write it" question, decimal to binary. cb(ok, got, text, pad) */
function l4AskBin(ctx, box, n, labels, cb) {
  box.replaceChildren(
    h('p', { class: 'q-text' }, L('اكتب هذا الرقم بالنظام الثنائي (binary):', 'Write this number in binary:')),
    h('div', { class: 'l4-count' }, n),
    l4BitPad(ctx, labels, (got, text, pad) => cb(got === n, got, text, pad)).el);
  replay(box, 'flip');
}

/* the alphabet as tap keys, each with its number (A=1 ... Z=26). tap(letter, button) */
function l4Abc(tap, more) {
  return h('div', { class: 'l4-abc' }, L4ABC.split('').map((c, i) => h('button', { type: 'button', onclick: e => tap(c, e.currentTarget) }, c, h('small', {}, i + 1))), more);
}

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['هذه المحاضرة كلها بالضغط على الجوال: لا كمبيوتر ولا لوحة مفاتيح. حتى الأرقام يكتبها من أزرار مرسومة على الشاشة.', 'This whole lecture works by tapping on a phone: no computer, no keyboard. Even numbers are typed with keys drawn on the screen.'],
    ['الجوال بيد مازن طوال الدرس. زرّ الملاحظات وزرّ الخريطة في الأعلى.', 'The phone stays in Mazen’s hands all lesson. The notes and map buttons are at the top.'],
    ['جهّز ورقة وقلماً: سيحتاجهما في تحويل الأرقام وفي واجب الورقة.', 'Have paper and a pen ready: he needs them for converting numbers and for the paper homework.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('اللغة السرّية', 'The secret code'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة الرابعة · دبلوم برمجة الويب', 'Lecture four · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً من جديد يا مازن. اليوم تتعلّم', 'Welcome back, Mazen. Today you learn')),
      slot,
      h('p', { class: 'w-line' }, L('لغة فيها حرفان فقط: 0 و 1. بها يحفظ الحاسوب كل صورة ورسالة ولعبة', 'A language with only two letters: 0 and 1. A computer stores every photo, message and game with it')),
      h('div', { class: 'w-promise' }, [L('عُدّ بيد واحدة حتى 31', 'Count to 31 on one hand'), L('فكّ رسالة سرّية', 'Crack a secret message'), L('منطق القرارات', 'The logic of decisions')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('افتح الشيفرة ✦', 'Open the code ✦')),
      h('p', { class: 'w-hint' }, L('16 نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.', '16 new stars. Collect them all to reveal today’s constellation.')));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: lesson 3 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 3,
  notes: [
    ['ثلاثة أسئلة سريعة من درس الشبكات. إن أخطأ فلا تشرح من جديد: ذكّره بلعبة الورق (هو المتصفح وأنت الخادم).', 'Three quick questions from the networks lesson. If he misses one, do not re-teach: remind him of the paper game (he was the browser, you were the server).'],
    ['قبل أن يبدأ: يشرح لك رسمه «رحلة الضغطة» من واجب الدرس الماضي. إن شرحه وحده فعلّم له نجمة الدرس الثالث على المنصة.', 'Before he starts: he explains his “trip of a click” drawing from last lesson’s homework. If he explains it alone, tick star 3 for him on the platform.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الشيفرة: رحلة الضغطة', 'Before the code: the trip of a click'), L('ثلاثة أسئلة سريعة من الدرس الماضي.', 'Three quick questions from last lesson.'));
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, [
      { q: L('أنت المتصفح، وتريد صفحة من الخادم. ماذا ترسل، وماذا يرجع إليك؟', 'You are the browser and you want a page from the server. What do you send, and what comes back?'),
        opts: [[L('طلب (request) ثم استجابة (response)', 'A request, then a response'), true], [L('ملف ثم مجلد', 'A file, then a folder'), false], [L('كلمة سر ثم صورة', 'A password, then a picture'), false]],
        ok: L('صحيح: طلب (request) يذهب، واستجابة (response) ترجع.', 'Correct: a request goes out, a response comes back.'),
        no: L('تذكّر لعبة الورق: كتبت طلباً على قصاصة، ثم رجعت إليك الصفحة.', 'Remember the paper game: you wrote a request on a slip, then the page came back.') },
      { q: L('من يحوّل اسم الموقع إلى عنوان IP، مثل دليل الأسماء في جوالك؟', 'What turns a site’s name into an IP address, like the contact list on your phone?'),
        opts: [['DNS', true], ['HTTPS', false], [L('الراوتر (router)', 'The router'), false]],
        ok: L('نعم: DNS هو دليل الأسماء.', 'Yes: DNS is the list of names.'),
        no: L('ابحث عن «دليل الأسماء»: هو الذي يحوّل الاسم إلى رقم.', 'Look for the “list of names”: it turns a name into a number.') },
      { q: L('طلبت صفحة ليست عند الخادم. بأيّ رقم يردّ عليك؟', 'You asked for a page the server does not have. Which number does it answer with?'),
        opts: [['404', true], ['200', false], ['911', false]],
        ok: L('404: الصفحة غير موجودة.', '404: page not found.'),
        no: L('هو الرقم الذي كُتب على القصاصة حين طلبت صفحة غير موجودة.', 'It is the number written on the slip when you asked for a page that was not there.') },
    ], (n, el) => {
      say(msg, L('ذاكرتك شغّالة. وكل ما سافر في تلك الرحلة كان أصفاراً وآحاداً. اليوم تعرف كيف.', 'Your memory works. And everything that travelled on that trip was zeros and ones. Today you learn how.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: finger binary ===== */
SCENES.push({ id: 'fingers', star: true, name: ['عدّ بأصابعك', 'Count on your fingers'], mins: 7,
  notes: [
    ['ارفع يدك أنت أولاً وأرِه رقمين أو ثلاثة بأصابعك الحقيقية قبل أن يلمس الشاشة: الخنصر 16، ثم 8، ثم 4، ثم 2، والإبهام 1.', 'Raise your own hand first and show him two or three numbers with real fingers before he touches the screen: little finger 16, then 8, 4, 2, and the thumb 1.'],
    ['بعد أن يصنع عمره على الشاشة: يصنعه بيده الحقيقية وأنت تقرؤه. ثم بدّلا الأدوار.', 'After he makes his age on screen: he makes it with his real hand and you read it. Then swap roles.'],
    ['تجنّب أن تعرض الرقم 4 وحده بيدك (الإصبع الأوسط فقط).', 'Avoid showing 4 by itself with your hand (the middle finger alone).'],
  ],
  render(root, ctx) {
    head(root, this, L('يد واحدة تعدّ حتى 31', 'One hand counts to 31'),
      [L('كل إصبع مصباح له قيمة: ', 'Each finger is a bulb with a value: '), l4ltr('16  8  4  2  1', 'gold'), L('. اجمع قيم الأصابع المرفوعة فقط.', '. Add up the raised fingers only.')]);
    /* each row: the number the hand shows, then two wrong answers */
    const SHOW = [[3, 2, 12], [9, 5, 10], [20, 6, 12], [31, 5, 15]];
    const total = h('div', { class: 'bin-total' }), box = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' });
    let k = 0, target = 0;
    const hand = l4Hand(() => {
      total.textContent = hand.bits.join('') + ' = ' + hand.sum();
      if (!target || hand.sum() !== target) return;
      const n = target;
      target = 0; Snd.play('win'); FX.burst(...center(total), 30);
      say(msg, L(`هذا رقمك بلغة الحاسوب: ${l4bits(n)}. الآن اصنعه بيدك الحقيقية وأرِه لمعلّمك.`, `That is your number in the computer’s language: ${l4bits(n)}. Now make it with your real hand and show your tutor.`), 'gold');
      ctx.done(total);
    });
    const ask = () => {
      if (k === SHOW.length) { mine(); return; }
      const n = SHOW[k][0];
      hand.lock = true; hand.show(n); total.textContent = l4bits(n) + ' = ?';
      box.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + SHOW.length), h('p', { class: 'q-text' }, L('أيّ رقم تقوله هذه اليد؟', 'Which number is this hand showing?')),
        options(shuffle(SHOW[k].map((x, i) => [x, !i])), (ok, el) => {
          if (!ok) { say(msg, L('اجمع قيم الأصابع المرفوعة فقط: ', 'Add the raised fingers only: ') + l4lit(n).join(' + '), 'no'); return; }
          total.textContent = l4bits(n) + ' = ' + n; FX.burst(...center(el), 12);
          say(msg, n === 31 ? L('كل الأصابع مرفوعة: 31. هذا أكبر رقم تعدّه يد واحدة!', 'Every finger is up: 31. That is the biggest number one hand can count!') : L('صحيح! ', 'Correct! ') + l4lit(n).join(' + ') + ' = ' + n, 'ok');
          k++; setTimeout(() => { if (ctx.alive) ask(); }, 1400);
        }));
    };
    const mine = () => {
      target = 0; hand.lock = true; hand.show(0); total.textContent = '00000 = 0';
      box.replaceChildren(h('p', { class: 'q-text' }, L('دورك! اكتب عمرك (حتى 31)، ثم ارفع الأصابع لتصنعه.', 'Your turn! Type your age (up to 31), then raise the fingers to make it.')),
        l4NumPad(ctx, n => {
          if (n < 1 || n > 31) { Snd.play('bad'); say(msg, L('يد واحدة تعدّ من 1 إلى 31 فقط. اكتب رقماً آخر، مثل يوم ميلادك.', 'One hand counts only from 1 to 31. Type another number, such as the day you were born.'), 'no'); return; }
          Snd.play('pick'); msg.textContent = ''; start(n);
        }));
    };
    const start = n => {
      target = n; S.age = n; save();
      hand.lock = false; hand.show(0); total.textContent = '00000 = 0';
      box.replaceChildren(h('p', { class: 'mission' }, L('اضغط الأصابع لترفعها، واصنع الرقم ', 'Tap the fingers to raise them, and make '), h('b', {}, n)),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => { Snd.play('click'); msg.textContent = ''; mine(); } }, L('رقم آخر', 'Another number')));
    };
    root.append(hand.el, total, box, msg);
    if (S.done.fingers && S.age) start(S.age); else ask();
  } });

/* ===== 3 · why two states: a switch on a noisy wire ===== */
SCENES.push({ id: 'switch', star: true, name: ['لماذا رقمان فقط؟', 'Why only two digits?'], mins: 6,
  notes: [
    ['لا تشرح قبل أن يجرّب. دعه يرسل بعشرة مستويات ويرى الخطأ بعينه، ثم يجرّب المفتاح.', 'Do not explain before he tries. Let him send with ten levels and see the mistake himself, then try the switch.'],
    ['اربطها بحياته: مفتاح النور في الغرفة إمّا شغّال وإمّا مطفأ. لا يوجد «نصف شغّال».', 'Tie it to his life: the light switch in a room is either on or off. There is no “half on”.'],
    ['الجملة التي تبقى: المفتاح له حالتان فقط، شغّال أو مطفأ. شغّال = 1 ومطفأ = 0.', 'The sentence that sticks: a switch has only two states, on or off. On = 1 and off = 0.'],
  ],
  render(root, ctx) {
    head(root, this, L('سلك طويل… وتشويش', 'A long wire… and noise'), L('أرسل إشارة إلى الطرف الآخر: مرة بعشرة مستويات، ومرة بمفتاح له حالتان فقط. أيّهما يصل سليماً؟', 'Send a signal to the far end: once with ten levels, once with a switch that has only two states. Which one arrives intact?'));
    const NOISE = [1, 0, -1];
    const sent = { dim: 0, sw: 0 }, bad = { dim: 0, sw: 0 };
    let mode = 'dim', level = 6, on = true, busy = false;
    const meter = () => h('div', { class: 'l4-meter' }, Array.from({ length: 9 }, () => h('i')));
    const fill = (m, n) => [...m.children].forEach((b, i) => b.classList.toggle('on', i < n));
    const mA = meter(), mB = meter(), vA = h('b'), vB = h('b', {}, '?'), capB = h('small', {}, L('وصل', 'Received'));
    const pulse = h('span', { class: 'l4-pulse' }), ctl = h('div', { class: 'row' }), goals = h('ul', { class: 'missions' }), msg = h('p', { class: 'say' }), quiz = h('div', { class: 'film-quiz', hidden: true });
    const tabs = h('div', { class: 'tabs l4-tabs' }, [['dim', L('🎚️ عشرة مستويات', '🎚️ Ten levels')], ['sw', L('💡 مفتاح: حالتان', '💡 A switch: two states')]].map(t => h('button', { class: 'tab', type: 'button', 'data-m': t[0], onclick: () => {
      if (busy || mode === t[0]) return;
      mode = t[0]; Snd.play('click'); draw(true);
    } }, t[1])));
    const stepBtn = (t, d) => h('button', { class: 'l4-key l4-step', type: 'button', 'aria-label': t, onclick: () => { if (busy) return; level = clamp(level + d, 0, 9); Snd.play('click'); draw(true); } }, t);
    const minus = stepBtn('−', -1), plus = stepBtn('+', 1);
    const toggle = h('button', { class: 'l4-sw', type: 'button', onclick: () => { if (busy) return; on = !on; Snd.play(on ? 'pick' : 'click'); draw(true); } }, h('i', {}, '💡'), h('span'), h('span', { class: 'l4-knob' }));
    const sendBtn = h('button', { class: 'btn', type: 'button', onclick: () => send() }, L('أرسل ⚡', 'Send ⚡'));
    const draw = fresh => {
      [...tabs.children].forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      fill(mA, mode === 'dim' ? level : on ? 9 : 0);
      vA.textContent = mode === 'dim' ? level : on ? 1 : 0;
      if (fresh) { fill(mB, 0); vB.textContent = '?'; capB.textContent = L('وصل', 'Received'); }
      toggle.classList.toggle('on', on);
      toggle.children[1].textContent = on ? L('شغّال = 1', 'On = 1') : L('مطفأ = 0', 'Off = 0');
      ctl.replaceChildren(...(mode === 'dim' ? [minus, plus] : [toggle]), sendBtn);
      goals.replaceChildren(...[['dim', L('عشرة مستويات: أرسل 3 إشارات', 'Ten levels: send 3 signals')], ['sw', L('المفتاح: أرسل 3 إشارات', 'The switch: send 3 signals')]].map(g =>
        h('li', { class: sent[g[0]] >= 3 ? 'ok' : '' }, g[1] + ' · ' + Math.min(sent[g[0]], 3) + '/3')));
    };
    const send = async () => {
      if (busy) return;
      busy = true; Snd.play('whoosh');
      const m = mode, v = m === 'dim' ? level : on ? 9 : 0, d = NOISE[sent.dim % 3];
      /* noise nudges the signal by a step or two. Ten close levels get mixed up; two far-apart states do not */
      let got = m === 'dim' ? v + d : v + (on ? -1 : 1) * (1 + sent.sw % 2);
      if (got < 0 || got > 9) got = v - d;
      fill(mB, 0); vB.textContent = '…'; replay(pulse, 'go');
      await sleep(REDUCE ? 60 : 850);
      if (!ctx.alive) return;
      busy = false; sent[m]++; fill(mB, got);
      if (m === 'dim') {
        vB.textContent = got;
        const more = sent.dim === 3 ? L(' الآن جرّب المفتاح 💡', ' Now try the switch 💡') : '';
        if (got !== v) {
          bad.dim++; Snd.play('bad'); replay(vB, 'shake');
          say(msg, L(`أرسلت ${v} فوصل ${got}. التشويش حرّك الإشارة قليلاً، والمستويات العشرة متقاربة فاختلطت.`, `You sent ${v} and ${got} arrived. Noise nudged the signal, and ten close levels got mixed up.`) + more, 'no');
        } else { Snd.play('good'); say(msg, L(`وصل ${got} سليماً هذه المرة. لكن هل تثق به كل مرة؟`, `${got} arrived intact this time. But would you trust it every time?`) + more, 'ok'); }
      } else {
        vB.textContent = on ? 1 : 0; capB.textContent = on ? L('وصل: شغّال', 'Received: on') : L('وصل: مطفأ', 'Received: off');
        Snd.play('good');
        say(msg, on
          ? L(`التشويش حرّك الإشارة هنا أيضاً (وصلت ${got} من 9)، لكنها ما زالت أقرب إلى «شغّال». لا خطأ!`, `Noise nudged the signal here too (it arrived as ${got} of 9), but it is still closer to “on”. No mistake!`)
          : L(`التشويش حرّك الإشارة هنا أيضاً (وصلت ${got} من 9)، لكنها ما زالت أقرب إلى «مطفأ». لا خطأ!`, `Noise nudged the signal here too (it arrived as ${got} of 9), but it is still closer to “off”. No mistake!`), 'ok');
      }
      draw(false);
      if (sent.dim >= 3 && sent.sw >= 3 && quiz.hidden) {
        quiz.hidden = false;
        quiz.prepend(h('div', { class: 'w-promise' },
          h('span', { class: 'chip' }, L(`🎚️ عشرة مستويات · الأخطاء: ${bad.dim} من ${sent.dim}`, `🎚️ Ten levels · mistakes: ${bad.dim} of ${sent.dim}`)),
          h('span', { class: 'chip best' }, L(`💡 المفتاح · الأخطاء: 0 من ${sent.sw}`, `💡 The switch · mistakes: 0 of ${sent.sw}`))));
        l4see(quiz);
      }
    };
    quiz.append(h('p', { class: 'q-text' }, L('إذن لماذا يستخدم الحاسوب 0 و 1 فقط؟', 'So why does a computer use only 0 and 1?')),
      options(shuffle([
        [L('لأن المفتاح له حالتان فقط: شغّال أو مطفأ، فلا تختلط الإشارة', 'Because a switch has only two states, on or off, so the signal never gets mixed up'), true],
        [L('لأن الأرقام الأخرى صعبة على المبرمجين', 'Because the other digits are hard for programmers'), false],
        [L('لأن الشاشة لا تعرض إلا رقمين', 'Because the screen can only show two digits'), false],
      ]), (ok, el) => {
        if (ok) { say(msg, L('بالضبط. الحاسوب مصنوع من مليارات المفاتيح الصغيرة، وكل مفتاح: شغّال = 1 أو مطفأ = 0.', 'Exactly. A computer is made of billions of tiny switches, and each one is on = 1 or off = 0.'), 'gold'); ctx.done(el); }
        else say(msg, L('ارجع إلى التجربة: أيّهما وصل بلا خطأ، المستويات العشرة أم المفتاح؟', 'Go back to the experiment: which one arrived with no mistakes, the ten levels or the switch?'), 'no');
      }));
    root.append(tabs,
      h('div', { class: 'l4-wire' },
        h('div', { class: 'l4-end' }, h('small', {}, L('أنت ترسل', 'You send')), mA, vA),
        h('div', { class: 'l4-line' }, pulse),
        h('div', { class: 'l4-end' }, capB, mB, vB)),
      ctl, goals, msg, quiz);
    draw(true);
  } });

/* ===== 4 · each bulb is double the one on its right ===== */
SCENES.push({ id: 'double', star: true, name: ['سرّ المصابيح', 'The bulbs’ secret'], mins: 4,
  notes: [
    ['دعه يكتشف النمط وحده. لا تقل «ضعف» قبل أن يقولها هو.', 'Let him find the pattern alone. Do not say “double” before he does.'],
    ['هذه الخمسة أرقام تُحفظ اليوم: 16 ثم 8 ثم 4 ثم 2 ثم 1. يقولها بصوت مسموع من اليسار ومن اليمين.', 'These five numbers are memorised today: 16, 8, 4, 2, 1. He says them aloud from the left and from the right.'],
  ],
  render(root, ctx) {
    head(root, this, L('كم يساوي كل مصباح؟', 'What is each bulb worth?'), L('اضغط المصابيح من اليمين إلى اليسار، واحداً بعد واحد، واكشف قيمها. هل ترى النمط؟', 'Tap the bulbs from right to left, one after another, and uncover their values. Can you see the pattern?'));
    const QS = [
      [L('1 ثم 2 ثم 4… كم قيمة المصباح الرابع؟', '1, then 2, then 4… what is the fourth bulb worth?'), [[8, true], [6, false], [5, false]], L('انظر: من 1 إلى 2، ومن 2 إلى 4. كل مرة يتضاعف الرقم.', 'Look: from 1 to 2, from 2 to 4. The number doubles each time.')],
      [L('والمصباح الخامس؟', 'And the fifth bulb?'), [[16, true], [10, false], [12, false]], L('ضاعف الرقم 8.', 'Double the number 8.')],
      [L('إذن كل مصباح يساوي…', 'So each bulb is worth…'), [[L('ضعف الذي على يمينه', 'double the one on its right'), true], [L('نصف الذي على يمينه', 'half the one on its right'), false], [L('نفس الذي على يمينه', 'the same as the one on its right'), false]], L('قارن: 2 مع 1، ثم 4 مع 2، ثم 8 مع 4.', 'Compare: 2 with 1, then 4 with 2, then 8 with 4.')],
    ];
    let n = 0, q = 0;
    const card = h('div', { class: 'film-quiz' }), msg = h('p', { class: 'say' });
    const row = h('div', { class: 'bulbs' }, L4V.map((v, k) => h('button', { class: 'bulb', type: 'button', onclick: () => tap(k) }, h('span', { class: 'bulb-v' }, '?'), h('span', { class: 'bulb-g' }), h('span', { class: 'bulb-a' }, String.fromCharCode(160)))));
    /* uncover the next bulb, counting from the right */
    const reveal = () => {
      const b = row.children[4 - n];
      b.classList.add('on'); b.firstChild.textContent = L4V[4 - n];
      if (n) b.lastChild.textContent = '×2';
      n++; FX.burst(...center(b), 10);
    };
    const tap = k => {
      if (n >= 3) return;
      if (k !== 4 - n) { replay(row.children[4 - n], 'bump'); Snd.play('click'); say(msg, L('ابدأ من اليمين، مصباحاً بعد مصباح.', 'Start from the right, one bulb after another.'), 'no'); return; }
      Snd.play('pick'); reveal();
      if (n === 3) { say(msg, L('1 ثم 2 ثم 4. والآن خمّن أنت.', '1, then 2, then 4. Now you guess.'), 'ok'); ask(); }
      else say(msg, n === 1 ? L('المصباح الأول قيمته 1. اضغط الذي على يساره.', 'The first bulb is worth 1. Tap the one to its left.') : L('الثاني قيمته 2. والثالث؟', 'The second is worth 2. And the third?'), 'ok');
    };
    const ask = () => {
      const Q = QS[q];
      card.replaceChildren(h('p', { class: 'q-text' }, Q[0]), options(shuffle(Q[1]), (ok, el) => {
        if (!ok) { say(msg, Q[2], 'no'); return; }
        if (q < 2) reveal();
        q++;
        if (q === QS.length) { say(msg, L('هذا هو السرّ كله: كل مصباح ضعف الذي على يمينه. ولو أضفنا مصباحاً سادساً لكانت قيمته 32.', 'That is the whole secret: each bulb is double the one on its right. A sixth bulb would be worth 32.'), 'gold'); ctx.done(el); return; }
        say(msg, L('صحيح! ×2', 'Correct! ×2'), 'ok');
        setTimeout(() => { if (ctx.alive) ask(); }, 1000);
      }));
      replay(card, 'flip');
    };
    root.append(row, msg, card);
  } });

/* ===== 5 · bulb missions: 5, 12, 25, then 37 with a sixth bulb ===== */
SCENES.push({ id: 'bulbs', star: true, name: ['مهام المصابيح', 'Bulb missions'], mins: 8,
  notes: [
    ['مصابيح الدرس الأول عادت، لكن اليوم يعرف السرّ. اطلب منه أن يقول المجموع بصوت مسموع: «16 زائد 8 زائد 1».', 'The bulbs from lesson 1 are back, but today he knows the secret. Ask him to say the sum aloud: “16 plus 8 plus 1”.'],
    ['في مهمة 37 لا تساعده. دعه يحاول حتى يكتشف أن خمسة مصابيح لا تكفي: أكبر رقم لها 31.', 'Do not help with mission 37. Let him try until he finds that five bulbs are not enough: their biggest number is 31.'],
    ['الواجب يسأل: أيّ مصابيح تصنع 25؟ تأكّد أنه يقولها: 16 و 8 و 1.', 'The homework asks: which bulbs make 25? Make sure he can say it: 16, 8 and 1.'],
  ],
  render(root, ctx) {
    head(root, this, L('الرقم = مجموع المصابيح المضيئة', 'The number = the sum of the lit bulbs'), L('مضيء = 1، مطفأ = 0. أضئ المصابيح لتصنع كل رقم.', 'On = 1, off = 0. Light the bulbs to make each number.'));
    const T = [5, 12, 25, 37];
    let ti = 0, six = false;
    const mission = h('p', { class: 'mission' }), total = h('div', { class: 'bin-total' }), sum = h('p', { class: 'l4-sum' }), msg = h('p', { class: 'say' }), help = h('div', { class: 'film-quiz' });
    const showMission = () => mission.replaceChildren(...(ti < T.length
      ? [L(`المهمة ${ti + 1} من ${T.length}: اصنع الرقم `, `Mission ${ti + 1} of ${T.length}: make `), h('b', {}, T[ti])]
      : [L('مهمة حرّة: اصنع أي رقم حتى 63!', 'Free play: make any number up to 63!')]));
    const upd = () => {
      const s = B.sum(), lit = B.lit();
      total.textContent = B.text() + ' = ' + s;
      sum.textContent = lit.length > 1 ? lit.join(' + ') + ' = ' + s : '';
      if (ti < T.length && s === T[ti]) {
        ti++; Snd.play('good'); FX.burst(...center(total));
        showMission();
        if (ti === T.length) {
          say(msg, L('ستة مصابيح تعدّ حتى 63. كل مصباح جديد يضاعف ما نستطيع عدّه!', 'Six bulbs count up to 63. Every new bulb doubles how far we can count!'), 'gold');
          ctx.done(total); return;
        }
        say(msg, L(`صحيح! أضأت ${lit.join(' و ')}.`, `Correct! You lit ${lit.join(' and ')}.`), 'ok');
        if (ti === 3) help.replaceChildren(h('button', { class: 'btn ghost', type: 'button', onclick: () => { Snd.play('click'); needSix(); } }, L('لا أستطيع! 🤔', 'I can’t! 🤔')));
      } else if (ti === 3 && !six && s === 31) needSix();
    };
    const B = l4Bulbs(L4V, upd);
    const needSix = () => {
      say(msg, L('أكبر رقم بخمسة مصابيح هو 31 (كلها مضيئة). نحتاج مصباحاً سادساً!', 'The biggest number five bulbs can make is 31 (all of them lit). We need a sixth bulb!'), 'gold');
      help.replaceChildren(h('p', { class: 'q-text' }, L('كم قيمة المصباح السادس؟', 'What is the sixth bulb worth?')), options(shuffle([[32, true], [20, false], [17, false]]), ok => {
        if (!ok) { say(msg, L('تذكّر السرّ: كل مصباح ضعف الذي على يمينه. ما ضعف 16؟', 'Remember the secret: each bulb is double the one on its right. What is double 16?'), 'no'); return; }
        six = true;
        replay(B.add(32).el, 'flip'); help.replaceChildren();
        say(msg, L('مصباح جديد قيمته 32. الآن اصنع 37.', 'A new bulb worth 32. Now make 37.'), 'ok');
        upd();
      }));
      l4see(help);
    };
    root.append(mission, B.el, total, sum, msg, help);
    showMission(); upd();
    extras(root, ['binary']);
  } });
