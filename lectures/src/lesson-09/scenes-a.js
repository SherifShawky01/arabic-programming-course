/* ===== lesson 9 helpers: every top-level name starts with l9 or L9, so nothing clashes with the shared files ===== */
/* a term with its twin beside it: «التجريد (abstraction)» in Arabic, «Abstraction (التجريد)» in English */
const l9Term = (ar, en) => h('span', {}, L(ar, en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l9-en' }, '(' + L(en, ar) + ')'));
/* reads a typed number, in Western or Arabic-Indic digits */
const l9Num = s => { const t = String(s).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)); return /^\d{1,4}$/.test(t) ? +t : NaN; };
function l9Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
const l9Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
/* a small box for a typed number with a Check button; onsubmit(number or NaN, input) */
function l9NumRow(onsubmit) {
  const inp = h('input', { class: 'field l9-num', type: 'text', inputmode: 'numeric', maxlength: 4, dir: 'ltr', autocomplete: 'off', placeholder: '?', 'aria-label': L('اكتب الرقم', 'Type the number') });
  const fire = () => onsubmit(l9Num(inp.value), inp);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') fire(); });
  return h('div', { class: 'row' }, inp, h('button', { class: 'btn', type: 'button', onclick: fire }, L('تحقّق ✓', 'Check ✓')));
}
/* the three answer buttons that name a tool; right = index of the right one */
const L9_TOOLS = [['التفكيك', 'decomposition'], ['التعرّف على النمط', 'pattern recognition'], ['التجريد', 'abstraction'], ['الخوارزمية', 'algorithm']];
const l9Tools = (right, ids) => (ids || [0, 1, 2]).map(k => [l9Term(...L9_TOOLS[k]), k === right]);

/* the input, process, output table. He reads one card at a time and taps the column it belongs to.
   P = { title: [ar, en], items: [[ar, en, 'in' | 'proc' | 'out'], ...] }; end(table) runs when every card is placed */
const L9_COLS = {
  in: ['📥', 'مدخلات', 'input', 'فكّر: هذا شيء يدخل قبل أن يبدأ العمل.', 'Think: this is something that goes in before the work starts.'],
  proc: ['⚙️', 'معالجة', 'process', 'فكّر: هذا عمل يحدث في الداخل، بين ما دخل وما خرج.', 'Think: this is work that happens inside, between what went in and what comes out.'],
  out: ['📤', 'مخرجات', 'output', 'فكّر: هذا ما نحصل عليه في النهاية.', 'Think: this is what we get at the end.'],
};
function l9Ipo(P, msg, end) {
  const items = shuffle(P.items), lists = {};
  let k = 0;
  const card = h('div', { class: 'sort-card l9-card' });
  const show = () => {
    if (k >= items.length) { card.replaceChildren(h('i', {}, '✅'), h('span', {}, L('الجدول اكتمل.', 'The table is complete.'))); Snd.play('win'); end(table); return; }
    card.replaceChildren(h('i', {}, '🃏'), h('span', {}, L(items[k][0], items[k][1]), h('small', {}, ` ${k + 1} / ${items.length}`)));
    replay(card, 'in');
  };
  const table = h('div', { class: 'l9-ipo' }, Object.keys(L9_COLS).map(id => {
    const C = L9_COLS[id]; lists[id] = h('span', { class: 'l9-ipo-list' });
    return h('button', { class: 'l9-col l9-col-' + id, type: 'button', onclick: e => {
      if (k >= items.length) return;
      const it = items[k], b = e.currentTarget;
      if (it[2] !== id) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(L9_COLS[it[2]][3], L9_COLS[it[2]][4]), 'no'); return; }
      lists[id].append(h('span', {}, L(it[0], it[1]))); Snd.play('good'); FX.burst(...center(b), 10);
      say(msg, L(`صحيح: ${C[1]} (${C[2]}).`, `Correct: ${C[2]} (${C[1]}).`), 'ok');
      k++; show();
    } }, h('i', {}, C[0]), h('b', {}, L(C[1], C[2])), h('em', { class: 'ltr' }, L(C[2], C[1])), lists[id]);
  }));
  show();
  return h('div', { class: 'l9-ipowrap' }, h('p', { class: 'mission' }, L('المسألة: ', 'The problem: '), h('span', { class: 'gold' }, L(...P.title))), card, table);
}

/* the hook's two pictures. Both are simple drawings made here: a busy city seen from above, and a schematic of coloured lines and stations. */
function l9Sat() {
  let s = 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const COL = ['#8d8672', '#a39a84', '#5d5a4e', '#b9b09a', '#4c6b46', '#77705f', '#c8c0aa', '#6b5f52'];
  let o = '<rect width="160" height="110" rx="8" fill="#6f6a5a"/>';
  for (let i = 0; i < 170; i++) o += `<rect x="${(r() * 156).toFixed(1)}" y="${(r() * 106).toFixed(1)}" width="${(3 + r() * 10).toFixed(1)}" height="${(3 + r() * 8).toFixed(1)}" fill="${COL[i % COL.length]}" transform="rotate(${(r() * 30 - 15).toFixed(0)} 80 55)"/>`;
  o += '<path d="M0 30L160 62M35 0L70 110M0 88L160 96M118 0L104 110M0 12L160 20" stroke="#3e3c36" stroke-width="2.2" fill="none"/><path d="M0 60L160 38M82 0L150 110" stroke="#55524a" stroke-width="1.4" fill="none"/>';
  return `<svg viewBox="0 0 160 110" aria-hidden="true">${o}</svg>`;
}
function l9Map() {
  const st = (x, y, big) => `<circle cx="${x}" cy="${y}" r="${big ? 4.6 : 3}" fill="#fff" stroke="#0d1330" stroke-width="${big ? 1.8 : 1.2}"/>`;
  return '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" rx="8" fill="#0d1330"/>'
    + '<g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><polyline stroke="#2f7fe0" points="25,100 25,70 55,40 135,40"/><polyline stroke="#e5484d" points="15,20 80,20 110,50 110,100"/><polyline stroke="#f39c3d" points="10,80 147,80"/></g>'
    + [[25, 100], [40, 55], [55, 40], [78, 40], [135, 40], [15, 20], [48, 20], [80, 20], [110, 100], [10, 80], [50, 80], [80, 80], [145, 80]].map(p => st(p[0], p[1])).join('')
    + [[25, 80], [100, 40], [110, 80]].map(p => st(p[0], p[1], true)).join('')
    + '<g class="l9-marks"><text x="145" y="72" text-anchor="middle" font-size="11" fill="#ffc65c">★</text><text x="50" y="72" text-anchor="middle" font-size="10">🏁</text></g></svg>';
}

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['كل شيء هنا يعمل بالضغط على الجوال، ومعه أحياناً رقم قصير يكتبه. لا حاجة إلى كمبيوتر.', 'Everything here works by tapping on a phone, with a short number to type now and then. No computer is needed.'],
    ['الدرس الخامس سمّى الأدوات الأربع. الاختبار يسأل عن كل أداة وحدها، فاليوم يتدرّب على كل واحدة وحدها.', 'Lesson 5 named the four tools. An exam asks for each one alone, so today he practises each one alone.'],
    ['أحضر ورقة وقلماً: بعد محطة الخريطة يرسم خريطة حقيقية من بيته إلى أقرب بقالة.', 'Bring paper and a pen: after the map station he draws a real map from his home to the nearest shop.'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('أربع أدوات', 'Four tools'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة التاسعة · دبلوم برمجة الويب', 'Lecture nine · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً من جديد يا مازن. اليوم تمسك بيدك', 'Welcome back, Mazen. Today you pick up')),
      slot,
      h('p', { class: 'w-line' }, L('أدوات التفكير الأربع، كل واحدة وحدها.', 'The four thinking tools, one at a time.')),
      h('div', { class: 'w-promise' }, [L('🚇 خريطة مترو', '🚇 A metro map'), L('🌳 شجرة تقسّم رحلة', '🌳 A tree that splits a trip'), L('🔎 بحث في 32 اسماً', '🔎 A search in 32 names')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('افتح صندوق الأدوات ✦', 'Open the toolbox ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 8 ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'What stayed with you?'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من درس أدوات المكتب: علامة المعادلة، دالة المتوسط، والتخزين السحابي. دعه يجيب وحده.', 'Three questions from the office tools lesson: the formula sign, the average function, and cloud storage. Let him answer alone.'],
    ['إن أخطأ في سؤال فلا تشرح من جديد. التلميح على الشاشة يكفي.', 'If he misses one, do not re-teach. The hint on the screen is enough.'],
    ['متوسط الدرجات يعود اليوم في محطة الجداول: هناك نسأل ماذا يدخل وماذا يخرج.', 'The grade average comes back today in the tables station: there we ask what goes in and what comes out.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الأدوات: ماذا بقي من مكتبك؟', 'Before the tools: what stayed from your office?'), L('ثلاثة أسئلة سريعة من الدرس الماضي.', 'Three quick questions from last lesson.'));
    const en = t => h('span', { class: 'ltr' }, t);
    const QS = [
      { q: L('بأيّ علامة تبدأ كل معادلة (formula) في Excel؟', 'Which sign starts every formula (معادلة) in Excel?'), opts: [[en('='), true], [en('+'), false], [en('#'), false]],
        ok: L('صحيح: كل معادلة تبدأ بعلامة =.', 'Correct: every formula starts with the = sign.'),
        no: L('تذكّر ما كتبته في الخلية قبل SUM.', 'Remember what you typed in the cell before SUM.') },
      { q: h('span', {}, L('ماذا تحسب هذه المعادلة؟ ', 'What does this formula work out? '), h('code', { class: 'kb' }, '=AVERAGE(B2:D2)')),
        opts: [[L('متوسط الخلايا من B2 إلى D2', 'The average of the cells from B2 to D2'), true], [L('مجموع الخلايا من B2 إلى D2', 'The sum of the cells from B2 to D2'), false], [L('أكبر رقم من B2 إلى D2', 'The largest number from B2 to D2'), false]],
        ok: L('نعم: AVERAGE دالة المتوسط. تجمع الدرجات ثم تقسمها على عددها.', 'Yes: AVERAGE is the average function. It adds the marks, then divides by how many there are.'),
        no: L('المجموع دالته SUM، والأكبر دالته MAX. ما معنى AVERAGE؟', 'The sum is SUM and the largest is MAX. What does AVERAGE mean?') },
      { q: L('تريد أن تفتح ملفك من أي جهاز. أين تحفظه؟', 'You want to open your file from any device. Where do you keep it?'),
        opts: [[L('في التخزين السحابي (cloud storage)', 'In cloud storage (التخزين السحابي)'), true], [L('في شريحة (slide)', 'In a slide (شريحة)'), false], [L('في مخطط بياني (chart)', 'In a chart (مخطط بياني)'), false]],
        ok: L('صحيح. التخزين السحابي: ملفاتك على خوادم الإنترنت، فتفتحها من أي جهاز.', 'Correct. Cloud storage: your files sit on internet servers, so you open them from any device.'),
        no: L('الشريحة والمخطط يعرضان شيئاً. أيّ خيار «مكان» يحفظ الملفات؟', 'A slide and a chart show something. Which choice is a place that keeps files?') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. عرفت كيف تستخدم الأدوات الجاهزة. اليوم: كيف تفكّر في أي مسألة قبل أن تحلّها.', 'Your memory is working. You know how to use ready-made tools. Today: how to think about any problem before you solve it.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: a metro map beside a photo from space ===== */
SCENES.push({ id: 'metro', star: true, name: ['خريطة المترو', 'The metro map'], mins: 7,
  notes: [
    ['قبل أن يضغط اسأله: لو أعطيتك الصورتين في محطة المترو، أيّهما تفتح؟ ولماذا؟', 'Before he taps, ask: if I handed you both pictures at the metro station, which would you open? And why?'],
    ['الرسمان مبسّطان وليسا الخريطة الرسمية. الفكرة هي المهمة: الخريطة رمت المباني والشوارع والمسافات الحقيقية.', 'Both drawings are simple sketches, not the official map. The idea is what matters: the map threw away the buildings, the streets and the real distances.'],
    ['الجملة التي تبقى: الرمي هو الذي جعل الخريطة مفيدة. هذا هو التجريد (abstraction).', 'The sentence that must stay: the throwing away is what made the map useful. That is abstraction.'],
    ['إن كان معه تطبيق خرائط على جواله: افتحا معاً صورة القمر الصناعي للرياض وقارناها بخريطة مترو.', 'If he has a maps app on his phone: open the satellite view of Riyadh together and compare it with a metro map.'],
  ],
  render(root, ctx) {
    head(root, this, L('أيّ صورة تركب بها المترو؟', 'Which picture gets you on the metro?'), L('الرياض مرتين: صورة من القمر الصناعي، ورسم مبسّط لخطوط المترو.', 'Riyadh, twice: a photo from a satellite, and a simple drawing of the metro lines.'));
    const msg = h('p', { class: 'say' }), stage = h('div', { class: 'q-wrap' });
    let picked = false;
    const pic = (k, svg, label) => h('button', { class: 'l9-pic l9-pic-' + k, type: 'button', onclick: e => choose(k, e.currentTarget) }, h('span', { class: 'l9-pic-svg', html: svg }), h('b', {}, label));
    const sat = pic('sat', l9Sat(), L('🛰️ صورة القمر الصناعي', '🛰️ The satellite photo')), map = pic('map', l9Map(), L('🗺️ خريطة المترو', '🗺️ The metro map'));
    const pics = h('div', { class: 'l9-pics' }, sat, map);
    const name = () => stage.replaceChildren(h('p', { class: 'q-text' }, L('الخريطة أهملت المباني والشوارع والمسافات الحقيقية، ولهذا هي مفيدة. ما اسم هذه الأداة؟', 'The map left out the buildings, the streets and the real distances, and that is why it is useful. What is this tool called?')),
      options(shuffle(l9Tools(2)), (ok, el) => {
        if (!ok) { say(msg, L('ليس هذا. ابحث عن الكلمة التي تعني: نختار ما نُبقيه ونهمل الباقي.', 'Not that one. Look for the word that means: we choose what to keep and leave out the rest.'), 'no'); return; }
        say(msg, L('نعم: التجريد (abstraction). الخريطة رمت كل شيء تقريباً، وهذا الرمي هو الذي جعلها تعمل.', 'Yes: abstraction. The map threw away almost everything, and that throwing away is what makes it work.'), 'gold');
        ctx.done(el);
      }));
    const thrown = () => stage.replaceChildren(h('p', { class: 'q-text' }, L('الصورة فيها كل شيء، والخريطة فيها القليل. ماذا أهملت الخريطة؟', 'The photo has everything and the map has very little. What did the map leave out?')),
      options(shuffle([
        [L('المباني والشوارع والمسافات الحقيقية', 'The buildings, the streets and the real distances'), true],
        [L('الخطوط والمحطات', 'The lines and the stations'), false],
        [L('ألوان الخطوط ومحطات التبديل', 'The line colours and the interchange stations'), false],
      ]), ok => {
        if (!ok) { say(msg, L('انظر إلى الخريطة: هذا مرسوم فيها. ابحث عمّا لا تراه فيها أبداً.', 'Look at the map: that is drawn on it. Look for what you never see on it.'), 'no'); return; }
        say(msg, L('صحيح. لا مبنى ولا شارع، والمسافة بين المحطات ليست حقيقية. الراكب لا يحتاجها.', 'Correct. No building, no street, and the gaps between stations are not real distances. A rider does not need them.'), 'ok');
        l9Later(ctx, name, 1700);
      }));
    const count = () => stage.replaceChildren(h('p', { class: 'q-text' }, L('أنت عند النجمة ★ وتريد المحطة 🏁 على الخط البرتقالي. كم محطة بينهما؟ (لا تعدّ ★ ولا 🏁)', 'You are at the star ★ and you want station 🏁 on the orange line. How many stations are between them? (Do not count ★ or 🏁)')),
      options(shuffle([['2', true], ['5', false], ['0', false]]), ok => {
        if (!ok) { say(msg, L('عُدّ الدوائر على الخط البرتقالي بين النجمة والعلم فقط.', 'Count the circles on the orange line, only between the star and the flag.'), 'no'); return; }
        say(msg, L('محطتان. عددتهما في ثانية! حاول أن تعدّهما في صورة القمر الصناعي: مستحيل.', 'Two stations. You counted them in a second! Try counting them on the satellite photo: impossible.'), 'ok');
        l9Later(ctx, thrown, 1700);
      }));
    const choose = (k, b) => {
      if (picked) return;
      if (k === 'sat') { replay(b, 'shake'); Snd.play('bad'); say(msg, L('الصورة حقيقية وجميلة، لكن أين الخطوط؟ وأين المحطات؟ ضاعت بين المباني.', 'The photo is real and beautiful, but where are the lines? Where are the stations? Lost among the buildings.'), 'no'); return; }
      picked = true; Snd.play('good'); FX.burst(...center(b), 14);
      sat.hidden = true; pics.classList.add('l9-solo'); map.classList.add('on');
      say(msg, L('نعم، الخريطة. الآن استخدمها.', 'Yes, the map. Now use it.'), 'ok');
      count();
    };
    stage.append(h('p', { class: 'q-text' }, L('تريد أن تركب المترو من محطة إلى محطة. اضغط الصورة التي تساعدك.', 'You want to ride the metro from one station to another. Tap the picture that helps you.')));
    root.append(pics, stage, msg);
  } });

/* ===== 3 · problem, solution, and the input-process-output table: a cash machine ===== */
SCENES.push({ id: 'ipo', star: true, name: ['ثلاثة أعمدة', 'Three columns'], mins: 7,
  notes: [
    ['المشكلة (problem) هي ما نريد حلّه، والحل (solution) هو الطريقة. قبل أي حل نرسم جدولاً من ثلاثة أعمدة.', 'The problem is what we want solved, and the solution is the way. Before any solution we draw a table with three columns.'],
    ['دعه يقرأ أسماء الأعمدة بالإنجليزية بصوت مسموع: input, process, output.', 'Have him read the column names aloud in English: input, process, output.'],
    ['سؤال يساعده عند كل بطاقة: هل هذا يدخل، أو يحدث في الداخل، أو يخرج؟', 'A question that helps on every card: does this go in, happen inside, or come out?'],
    ['يعرف الأعمدة الثلاثة من الدرس الأول: الحاسوب نفسه يُدخل ويعالج ويُخرج.', 'He knows the three columns from lesson 1: the computer itself takes in, processes and puts out.'],
  ],
  render(root, ctx) {
    head(root, this, L('كل مسألة تبدأ بثلاثة أعمدة', 'Every problem starts with three columns'),
      [L('المشكلة ', 'A problem '), h('b', { class: 'ltr gold' }, L('problem', 'مشكلة، مسألة')), L(' هي ما نريد حلّه، والحل ', ' is what we want solved, and a solution '), h('b', { class: 'ltr gold' }, L('solution', 'حلّ')), L(' هو طريقة حلّها. قبل الحل اسأل: ماذا يدخل؟ ماذا يحدث؟ ماذا يخرج؟', ' is the way to solve it. Before solving, ask: what goes in? What happens? What comes out?')]);
    const msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    const P = { title: ['السحب من الصرّاف الآلي 🏧', 'Taking cash out of a cash machine 🏧'], items: [
      ['البطاقة والرقم السري', 'The card and the PIN', 'in'], ['المبلغ الذي تطلبه: 200 ريال', 'The amount you ask for: 200 riyals', 'in'],
      ['يتحقق من الرقم السري', 'It checks the PIN', 'proc'], ['يخصم 200 ريال من رصيدك', 'It takes 200 riyals off your balance', 'proc'],
      ['النقود التي تخرج لك', 'The cash that comes out to you', 'out'], ['الإيصال', 'The receipt', 'out'],
    ] };
    root.append(l9Ipo(P, msg, () => {
      say(msg, L('هذا جدول المدخلات والمعالجة والمخرجات: input ثم process ثم output.', 'This is the input, process, output table: input, then process, then output.'), 'ok');
      fin.hidden = false;
      fin.replaceChildren(h('p', { class: 'q-text' }, L('في مسألة «السحب من الصرّاف الآلي»: النقود التي تخرج لك هي:', 'In the “cash machine” problem: the cash that comes out to you is:')),
        options(shuffle([[l9Term('مدخلات', 'input'), false], [l9Term('معالجة', 'process'), false], [l9Term('مخرجات', 'output'), true]]), (ok, el) => {
          if (!ok) { say(msg, L('النقود تخرج من الآلة في النهاية. ما اسم ما يخرج؟', 'The cash comes out of the machine at the end. What do we call what comes out?'), 'no'); return; }
          say(msg, L('صحيح: مخرجات (output). ابدأ أي مسألة بهذا الجدول: هو أول خطوة نحو الحل (solution).', 'Correct: output. Start any problem with this table: it is the first step towards the solution.'), 'gold');
          ctx.done(el);
        }));
      l9Show(fin);
    }), msg, fin);
  } });

/* ===== 4 · decomposition: a tree for a three-day trip to Abha ===== */
SCENES.push({ id: 'tree', star: true, name: ['شجرة التفكيك', 'The decomposition tree'], mins: 8,
  notes: [
    ['التفكيك (decomposition) يُرسم شجرة: المهمة الكبيرة فوق، والمهام الأصغر تحتها.', 'Decomposition is drawn as a tree: the big job on top, the smaller jobs under it.'],
    ['اسأله قبل كل بطاقة: هذه المهمة تحت أيّ فرع؟ ثم دعه يضغط الفرع.', 'Ask before each card: which branch does this job go under? Then let him tap the branch.'],
    ['كل مهمة أصغر اسمها مشكلة فرعية (sub-problem). عُدّا المستويات معاً: ثلاثة.', 'Every smaller job is called a sub-problem. Count the levels together: three.'],
    ['بعد المحطة: يرسم الشجرة نفسها على ورقة من الذاكرة. الواجب فيه شجرة مثلها.', 'After the station: he redraws the same tree on paper from memory. The homework has a tree like it.'],
  ],
  render(root, ctx) {
    head(root, this, L('رحلة كبيرة؟ ارسمها شجرة', 'A big trip? Draw it as a tree'),
      [L('التفكيك ', 'Decomposition '), h('b', { class: 'ltr gold' }, L('decomposition', 'التفكيك')), L(': تقسيم المهمة الكبيرة إلى مهام أصغر. المهمة الكبيرة فوق، والمهام الأصغر تحتها.', ': breaking the big job into smaller jobs. The big job on top, the smaller jobs under it.')]);
    const BR = { go: ['✈️', 'السفر', 'Travel'], stay: ['🏨', 'السكن', 'Stay'], eat: ['🍽️', 'الأكل', 'Food'], see: ['🏞️', 'الأماكن', 'Places'] };
    const LEAVES = shuffle([
      ['تذكرة الطيران', 'The plane ticket', 'go'], ['التوصيل إلى المطار', 'The ride to the airport', 'go'],
      ['اختيار الفندق', 'Choosing the hotel', 'stay'], ['حجز الغرفة لليلتين', 'Booking the room for two nights', 'stay'],
      ['مطعم العشاء', 'The dinner restaurant', 'eat'], ['وجبات خفيفة للطريق', 'Snacks for the road', 'eat'],
      ['زيارة جبل السودة', 'Visiting Al Soudah mountain', 'see'], ['التلفريك', 'The cable car', 'see'],
    ]);
    let k = 0, open = false;
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'sort-card l9-card', hidden: true }), fin = h('div', { class: 'panel q-card', hidden: true }), slots = {};
    fin.style.alignSelf = 'center';
    const show = () => {
      if (k < LEAVES.length) { card.replaceChildren(h('i', {}, '🃏'), h('span', {}, L(LEAVES[k][0], LEAVES[k][1]), h('small', {}, ` ${k + 1} / ${LEAVES.length}`))); replay(card, 'in'); return; }
      card.hidden = true; Snd.play('win'); tree.classList.add('done');
      say(msg, L('ثلاثة مستويات: الرحلة، ثم أربع مهام، ثم ثماني مهام أصغر. كل ورقة في الشجرة صارت سهلة.', 'Three levels: the trip, then four jobs, then eight smaller jobs. Every leaf of the tree is easy now.'), 'ok');
      fin.hidden = false;
      runQuiz(ctx, fin, msg, [
        { q: L('قسّمتَ «رحلة ثلاثة أيام إلى أبها» إلى مهام أصغر: السفر، السكن، الأكل، الأماكن. ما اسم هذه الأداة؟', 'You broke “a three-day trip to Abha” into smaller jobs: travel, stay, food, places. What is this tool called?'),
          opts: l9Tools(0), ok: L('نعم: التفكيك (decomposition).', 'Yes: decomposition.'), no: L('الكلمة التي تعني: تقسيم المهمة الكبيرة إلى مهام أصغر.', 'The word that means: breaking the big job into smaller jobs.') },
        { q: L('«السكن» مهمة أصغر داخل الرحلة. ماذا نسمّي المهمة الأصغر؟', '“Stay” is a smaller job inside the trip. What do we call a smaller job?'),
          opts: [[l9Term('مشكلة فرعية', 'sub-problem'), true], [l9Term('مخرجات', 'output'), false], [l9Term('نموذج', 'model'), false]],
          ok: L('صحيح: مشكلة فرعية (sub-problem). تحلّها وحدها، ثم تنتقل إلى التي بعدها.', 'Correct: a sub-problem. You solve it alone, then move to the next one.'), no: L('هي مشكلة صغيرة داخل المشكلة الكبيرة: فرع منها.', 'It is a small problem inside the big one: a branch of it.') },
      ], (n, el) => {
        say(msg, L('شجرة التفكيك (decomposition tree): المهمة الكبيرة فوق، والمشكلات الفرعية (sub-problems) تحتها.', 'A decomposition tree: the big job on top, the sub-problems under it.'), 'gold');
        ctx.done(el);
      });
      l9Show(fin);
    };
    const branches = h('div', { class: 'l9-branches', hidden: true }, Object.keys(BR).map(id => {
      slots[id] = h('div', { class: 'l9-leaves' });
      return h('div', { class: 'l9-bcol' }, h('button', { class: 'l9-br', type: 'button', onclick: e => {
        if (k >= LEAVES.length) return;
        const it = LEAVES[k], b = e.currentTarget;
        if (it[2] !== id) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(`ليس تحت «${BR[id][1]}». اسأل نفسك: هل هذه المهمة تخصّ السفر أم السكن أم الأكل أم الأماكن؟`, `Not under “${BR[id][2]}”. Ask yourself: is this job about travel, stay, food or places?`), 'no'); return; }
        slots[id].append(h('span', { class: 'l9-leaf' }, L(it[0], it[1]))); Snd.play('good'); FX.burst(...center(b), 10);
        say(msg, L(`صحيح: تحت «${BR[id][1]}».`, `Correct: under “${BR[id][2]}”.`), 'ok');
        k++; show();
      } }, h('i', {}, BR[id][0]), h('b', {}, L(BR[id][1], BR[id][2]))), slots[id]);
    }));
    const rootBtn = h('button', { class: 'l9-root l9-pulse', type: 'button', onclick: e => {
      if (open) return;
      open = true; e.currentTarget.classList.remove('l9-pulse'); Snd.play('good'); FX.burst(...center(e.currentTarget), 14);
      branches.hidden = false; card.hidden = false;
      say(msg, L('المستوى الثاني: أربع مهام. الآن المستوى الثالث: اقرأ البطاقة واضغط الفرع الذي تنتمي إليه.', 'Level two: four jobs. Now level three: read the card and tap the branch it belongs to.'), 'gold');
      show();
    } }, L('🧳 رحلة ثلاثة أيام إلى أبها', '🧳 A three-day trip to Abha'));
    const tree = h('div', { class: 'l9-tree' }, rootBtn, branches);
    say(msg, L('المهمة كبيرة جداً. اضغطها لتقسّمها.', 'The job is far too big. Tap it to break it up.'), 'gold');
    root.append(tree, card, msg, fin);
  } });

/* ===== 5 · pattern recognition: five sequences, the next item and the rule in words ===== */
SCENES.push({ id: 'seq', star: true, name: ['القاعدة التي تتكرر', 'The rule that repeats'], mins: 8,
  notes: [
    ['بعد كل جواب اطلب منه أن يقول القاعدة بكلامه قبل أن يرى الخيارات.', 'After each answer, have him say the rule in his own words before he sees the choices.'],
    ['النمط الثاني يعرفه من الدرس الخامس. الجديد اليوم: يقول القاعدة بالكلام.', 'He knows the second pattern from lesson 5. What is new today: he says the rule in words.'],
    ['الأنماط ليست أرقاماً فقط: الألوان والأشكال لها قاعدة أيضاً.', 'Patterns are not only numbers: colours and shapes have a rule too.'],
  ],
  render(root, ctx) {
    head(root, this, L('ما التالي؟ وما القاعدة؟', 'What comes next? And what is the rule?'),
      [L('التعرّف على النمط ', 'Pattern recognition '), h('b', { class: 'ltr gold' }, L('pattern recognition', 'التعرّف على النمط')), L(': إيجاد القاعدة التي تتكرر. خمسة أنماط: أعطِ التالي، ثم قل القاعدة.', ': finding the rule that repeats. Five patterns: give the next item, then say the rule.')]);
    /* a pattern with num is answered by typing; one with pick is answered by tapping. rules: the first one is right */
    const R = [
      { items: ['3', '6', '9', '12'], num: 15, hint: ['انظر كم يزيد الرقم في كل خطوة: من 3 إلى 6، ومن 6 إلى 9.', 'Look how much the number grows each step: 3 to 6, then 6 to 9.'],
        rules: [['نضيف 3 كل مرة', 'We add 3 each time'], ['نضرب في 2 كل مرة', 'We multiply by 2 each time'], ['نضيف 6 كل مرة', 'We add 6 each time']] },
      { items: ['2', '4', '8', '16'], num: 32, hint: ['من 2 إلى 4، ومن 4 إلى 8، ومن 8 إلى 16. كم مرة يكبر الرقم؟', '2 to 4, 4 to 8, 8 to 16. How many times bigger does the number get?'],
        rules: [['نضرب في 2 كل مرة (الضعف)', 'We multiply by 2 each time (double)'], ['نضيف 2 كل مرة', 'We add 2 each time'], ['نضيف 8 كل مرة', 'We add 8 each time']] },
      { items: ['20', '17', '14', '11'], num: 8, hint: ['الأرقام تصغر هنا. كم ينقص الرقم في كل خطوة؟', 'The numbers get smaller here. How much does the number drop each step?'],
        rules: [['نطرح 3 كل مرة', 'We take away 3 each time'], ['نضيف 3 كل مرة', 'We add 3 each time'], ['نقسم على 2 كل مرة', 'We divide by 2 each time']] },
      { items: ['🔴', '🔵', '🔵', '🔴', '🔵', '🔵', '🔴'], pick: ['🔵', '🔴', '🟢'], hint: ['اقرأ الألوان بصوتك: أحمر، أزرق، أزرق، أحمر… ماذا يأتي بعد كل أحمر؟', 'Read the colours aloud: red, blue, blue, red… what comes after every red?'],
        rules: [['أحمر ثم أزرقان، ثم يتكرر', 'One red, then two blues, then it repeats'], ['أحمر ثم أزرق، ثم يتكرر', 'One red, then one blue, then it repeats'], ['كل الدوائر زرقاء', 'Every circle is blue']] },
      { items: ['⭐', '⭐⭐', '⭐⭐⭐'], pick: ['⭐⭐⭐⭐', '⭐⭐⭐', '⭐⭐⭐⭐⭐⭐'], hint: ['عُدّ النجوم في كل مجموعة: 1 ثم 2 ثم 3.', 'Count the stars in each group: 1, then 2, then 3.'],
        rules: [['نزيد نجمة واحدة كل مرة', 'We add one star each time'], ['نضاعف النجوم كل مرة', 'We double the stars each time'], ['نحذف نجمة كل مرة', 'We remove one star each time']] },
    ];
    let k = 0;
    const kick = h('div', { class: 'kicker' }), seq = h('div', { class: 'l9-seq' }), stage = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' });
    const drawSeq = (r, last) => seq.replaceChildren(...r.items.concat(last == null ? ['?'] : [last]).map((v, i) => h('span', { class: 'l9-it' + (i < r.items.length ? '' : last == null ? ' ask' : ' new') }, v)));
    const rule = r => stage.replaceChildren(h('p', { class: 'q-text' }, L('والآن قل القاعدة بالكلام:', 'Now say the rule in words:')),
      options(shuffle(r.rules.map((x, i) => [L(...x), !i])), ok => {
        if (!ok) { say(msg, L('جرّب هذه القاعدة على كل النمط من أوله. هل تعطي النمط نفسه؟', 'Test this rule on the whole pattern from its start. Does it give the same pattern?'), 'no'); return; }
        k++;
        if (k < R.length) { say(msg, L('هذه هي القاعدة. النمط التالي!', 'That is the rule. Next pattern!'), 'ok'); l9Later(ctx, round, 1300); return; }
        say(msg, L('خمسة أنماط، وخمس قواعد قلتها بالكلام. من يعرف القاعدة يعرف ما سيأتي: هذا هو التعرّف على النمط (pattern recognition).', 'Five patterns, and five rules said in words. Whoever knows the rule knows what comes next: that is pattern recognition.'), 'gold');
        ctx.done(seq);
      }));
    const good = (r, v) => { Snd.play('good'); drawSeq(r, v); FX.burst(...center(seq.lastChild), 12); say(msg, L('صحيح!', 'Correct!'), 'ok'); rule(r); };
    const round = () => {
      const r = R[k];
      kick.textContent = (k + 1) + ' / ' + R.length; msg.textContent = '';
      drawSeq(r, null);
      if (r.num != null) stage.replaceChildren(h('p', { class: 'q-text' }, L('ما الرقم التالي؟ اكتبه.', 'What number comes next? Type it.')), l9NumRow((v, inp) => {
        if (v !== r.num) { Snd.play('bad'); replay(inp, 'shake'); say(msg, isNaN(v) ? L('اكتب رقماً في الخانة.', 'Type a number in the box.') : L(...r.hint), 'no'); return; }
        good(r, String(r.num));
      }));
      else stage.replaceChildren(h('p', { class: 'q-text' }, L('ما التالي؟', 'What comes next?')), options(shuffle(r.pick.map((x, i) => [x, !i])), ok => {
        if (!ok) { say(msg, L(...r.hint), 'no'); return; }
        drawSeq(r, r.pick[0]); say(msg, L('صحيح!', 'Correct!'), 'ok'); rule(r);
      }));
    };
    root.append(kick, seq, stage, msg);
    round();
  } });
