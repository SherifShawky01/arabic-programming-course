/* ===== lesson kit: helpers shared by lessons 2 and later (lesson 1 has its own) ===== */
const PLATFORM = 'http://localhost:3210';   /* the address of your own deployed platform */
/* text with `code` parts: whatever sits between backticks is shown left-to-right in a small mono box */
const rich = s => s.split('`').map((p, i) => (i % 2 ? h('code', { class: 'kb' }, p) : p));
function onKey(ctx, fn) { addEventListener('keydown', fn); ctx.off.push(() => removeEventListener('keydown', fn)); }
const isSave = e => (e.ctrlKey || e.metaKey) && e.code === 'KeyS';

/* questions one at a time. qs = [{ q, opts: [[label, isRight], ...], ok, no }]; done(firstTryCount, box) runs after the last one */
function runQuiz(ctx, box, msg, qs, done) {
  let k = 0, clean = 0, slipped = false;
  const show = () => {
    if (!ctx.alive) return;
    if (k === qs.length) {
      box.replaceChildren(h('p', { class: 'q-text' }, '✅ ' + L(`${clean} من ${qs.length} من أول محاولة`, `${clean} of ${qs.length} on the first try`)));
      done(clean, box); return;
    }
    const q = qs[k]; slipped = false;
    box.replaceChildren(h('div', { class: 'kicker' }, (k + 1) + ' / ' + qs.length), h('p', { class: 'q-text' }, q.q),
      options(shuffle(q.opts), ok => {
        if (!ok) { slipped = true; say(msg, q.no || L('ليس تماماً. جرّب مرة أخرى.', 'Not quite. Try again.'), 'no'); return; }
        if (!slipped) clean++;
        say(msg, q.ok || L('صحيح!', 'Correct!'), 'ok');
        k++; setTimeout(show, 1200);
      }));
    replay(box, 'flip');
  };
  show();
}

/* one card at a time; he taps the bin it belongs to. o.items = [icon, ar, en, binId], o.bins = { id: [ar, en, subAr, subEn] } */
function sortGame(root, ctx, o) {
  const items = shuffle(o.items).concat(o.last || []);
  let k = 0;
  const card = h('div', { class: 'sort-card' }), msg = h('p', { class: 'say' }), slots = {};
  const label = it => {
    if (!o.file) return L(it[1], it[2]);
    const dot = it[1].lastIndexOf('.');
    return h('span', { class: 'ltr' }, it[1].slice(0, dot), h('b', { class: 'gold' }, it[1].slice(dot)));
  };
  const show = () => {
    if (k >= items.length) { card.replaceChildren(h('i', {}, '✅'), h('span', {}, L('أحسنت! كل شيء في مكانه.', 'Well done! Everything is in place.'))); Snd.play('win'); o.end(card, msg); return; }
    const it = items[k];
    card.replaceChildren(h('i', {}, it[0]), h('span', {}, label(it), h('small', {}, ` ${k + 1} / ${items.length}`)));
    replay(card, 'in');
  };
  const bins = h('div', { class: 'bins ' + (o.cls || '') }, Object.keys(o.bins).map(id => {
    const B = o.bins[id]; slots[id] = h('span', { class: 'bin-items' });
    return h('button', { class: 'bin b-' + id, type: 'button', onclick: e => {
      if (k >= items.length) return;
      const it = items[k], b = e.currentTarget;
      if (it[3] === id) { slots[id].append(h('span', {}, it[0])); Snd.play('good'); FX.burst(...center(b), 12); say(msg, o.yes ? o.yes(it) : L('صحيح!', 'Correct!'), 'ok'); k++; show(); }
      else { replay(b, 'shake'); Snd.play('bad'); say(msg, o.hint(it), 'no'); }
    } }, h('b', {}, L(B[0], B[1])), h('em', {}, L(B[1], B[0])), h('small', {}, L(B[2], B[3])), slots[id]);
  }));
  root.append(card, bins, msg);
  show();
}

/* a very small page renderer for the fake browser: one <h1>, <h2> or <p> per line, anything else is shown as plain text */
function miniPage(src) {
  return src.split('\n').filter(l => l.trim()).map(l => {
    const m = l.trim().match(/^<(h1|h2|p)>([^<]*)<\/\1>$/i);
    return m ? h(m[1].toLowerCase(), { dir: 'auto' }, m[2]) : h('div', { dir: 'auto' }, l);
  });
}
function fakeBrowser(url, kids) {
  return h('div', { class: 'browser' }, h('div', { class: 'browser-bar' }, h('i'), h('i'), h('i'), h('span', {}, url)), h('div', { class: 'browser-body' }, kids));
}

/* ===== the three closing stations, the same in every lesson from 3 on. A lesson passes its own words. =====
   Texts are [arabic, english] pairs. The lesson's config needs `sent: null` in `fresh`. */

/* the dictionary. o = { terms: [[english, arabic, descAr, descEn], ...], title: [ar, en], notes } */
function dictStation(o) {
  SCENES.push({ id: 'dict', star: true, name: ['قاموس اليوم', 'Today’s dictionary'], mins: 6, notes: o.notes || [
    ['يقرأ الكلمة الإنجليزية بصوت مسموع قبل أن يختار. النطق جزء من التمرين.', 'He reads the English word aloud before choosing. Saying it is part of the practice.'],
    ['بعد الجدول: ينقل الكلمات إلى دفتره بخط يده.', 'After the table: he copies the words into his notebook by hand.'],
  ],
    render(root, ctx) {
      const T = o.terms;
      head(root, this, L(...o.title), L('اقرأ الكلمة الإنجليزية بصوت مسموع، ثم اختر معناها.', 'Read the English word aloud, then choose its meaning.'));
      const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' }), table = h('div', { class: 'terms', hidden: true }, T.map(t => h('div', { class: 'term' }, h('b', {}, t[0]), h('span', {}, t[1]), h('small', {}, L(t[2], t[3])))));
      card.style.alignSelf = 'center';
      const qs = shuffle(T).map(t => ({
        q: h('span', { class: 'bigen' }, t[0]),
        opts: [[t[1], true]].concat(shuffle(T.filter(x => x !== t)).slice(0, 2).map(x => [x[1], false])),
        ok: t[1] + ' = ' + t[0] + ' · ' + L(t[2], t[3]),
      }));
      root.append(card, msg, table);
      runQuiz(ctx, card, msg, qs, (n, el) => {
        table.hidden = false;
        say(msg, L('هذا قاموسك. انقله الآن إلى دفترك بخط يدك.', 'This is your dictionary. Copy it into your notebook by hand now.'), 'gold');
        ctx.done(el);
      });
    } });
}

/* teach-back. o = { qs: [[[qAr, qEn], [answerAr, answerEn]], ...], sents: ['English sentence', ...], notes } */
function teachStation(o) {
  SCENES.push({ id: 'teach', star: true, name: ['اشرحها أنت', 'You explain it'], mins: 5, notes: o.notes || [
    ['لا تحذف هذه المحطة أبداً، حتى لو تأخّر الوقت. من يشرح يفهم.', 'Never drop this station, even when time is short. Whoever explains, understands.'],
    ['دعه يشرح بكلامه هو كأنه يكلّم أخاه الصغير. لا تقاطعه. بعد أن ينتهي اضغط «أظهر الجواب».', 'Let him explain in his own words, as if to a younger brother. Do not interrupt. When he finishes, press “Show the answer”.'],
    ['أنت من يعلّم على «شرحها بكلامه». إن احتاج مساعدة فلا بأس: النجمة تنتظره في بداية الدرس القادم.', 'You are the one who ticks “He explained it”. If he needed help, fine: the star waits for the start of next lesson.'],
  ],
    render(root, ctx) {
      head(root, this, L('الآن أنت الأستاذ', 'Now you are the teacher'), L('اشرح كل سؤال بصوت مسموع وبكلامك أنت، كأنك تشرح لأخيك الصغير.', 'Explain each question aloud in your own words, as if to your younger brother.'));
      const ok = o.qs.map(() => 0), msg = h('p', { class: 'say' });
      const check = el => { if (ok.every(Boolean) && S.sent != null) { say(msg, L('شرحت بكلامك، وقلت جملة بالإنجليزية. هذا ما يفعله المبرمجون كل يوم.', 'You explained in your own words and said a sentence in English. That is what programmers do every day.'), 'gold'); ctx.done(el); } };
      const sents = h('div', { class: 'opts' }, o.sents.map((s, k) => h('button', { class: 'opt ltr' + (S.sent === k ? ' right' : ''), type: 'button', onclick: e => {
        [...sents.children].forEach(c => c.classList.remove('right')); e.currentTarget.classList.add('right');
        S.sent = k; save(); Snd.play('pick'); check(e.currentTarget);
      } }, s)));
      root.append(h('div', { class: 'teach' }, o.qs.map((q, i) => {
        const ans = h('p', { class: 'ans', hidden: true }, rich(L(...q[1])));
        const tick = h('button', { class: 'step chk', type: 'button', hidden: true, onclick: e => { ok[i] = ok[i] ? 0 : 1; e.currentTarget.classList.toggle('okd', !!ok[i]); Snd.play(ok[i] ? 'good' : 'click'); check(e.currentTarget); } }, h('span', { class: 'tick' }), h('span', {}, L('شرحها بكلامه (يعلّم عليها الأستاذ)', 'He explained it in his own words (the tutor ticks this)')));
        return h('div', { class: 'panel teachcard' }, h('div', { class: 'kicker' }, L('السؤال ', 'Question ') + (i + 1)), h('p', { class: 'q-text' }, rich(L(...q[0]))),
          h('button', { class: 'btn ghost', type: 'button', onclick: e => { ans.hidden = false; tick.hidden = false; e.currentTarget.hidden = true; Snd.play('click'); } }, L('أظهر الجواب بعد أن يشرح', 'Show the answer after he explains')), ans, tick);
      })),
      h('p', { class: 'sec-label' }, L('جملة واحدة بالإنجليزية: اخترها وقلها بصوت مسموع', 'One sentence in English: choose it and say it aloud')), sents, msg);
    } });
}

/* the finale. o = { title: [ar, en], shape: [ar, en] (what the full constellation is), certK: [ar, en], cert: [ar, en] (what he did),
   badges: () => ['text', ...] (optional), hw: [[icon, [titleAr, titleEn], [bodyAr, bodyEn]], ...], next: [ar, en], notes } */
function finaleStation(o) {
  SCENES.push({ id: 'finale', name: ['كوكبة اليوم', 'Today’s constellation'], mins: 5, notes: o.notes,
    render(root, ctx) {
      const n = starCount(), total = STARS().length, full = n === total;
      head(root, this, L(...o.title));
      let date = '';
      try { date = new Date().toLocaleDateString(L('ar-SA-u-ca-gregory-nu-latn', 'en-GB'), { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { date = new Date().toDateString(); }
      const badges = o.badges ? o.badges() : [], links = Object.values(LINKS);
      root.append(
        h('div', { class: 'const big', html: constSVG() }),
        h('p', { class: 'sc-sub center' }, full ? L(...o.shape)
          : L(`جمعت ${n} من ${total} نجمة. ارجع إلى المحطات الناقصة من الخريطة لتكتمل كوكبتك.`, `You have ${n} of ${total} stars. Open the map and revisit the missing stations to complete your constellation.`)),
        h('div', { class: 'cert' },
          h('div', { class: 'cert-k' }, L(...o.certK)),
          h('div', { class: 'cert-name' }, NAME()),
          h('p', {}, L(...o.cert) + ' ' + L(`جمع ${n} من ${total} نجمة.`, `${n} of ${total} stars.`)),
          badges.length ? h('div', { class: 'cert-badges' }, badges.map(b => h('span', { class: 'chip' }, b))) : null,
          h('div', { class: 'cert-date' }, date)),
        h('h2', { class: 'sec-title' }, L('واجبك قبل الدرس القادم', 'Your homework before next lesson')),
        h('div', { class: 'hw' }, o.hw.map(w => h('div', { class: 'panel promise' }, h('i', {}, w[0]), h('b', {}, L(...w[1])), h('span', {}, rich(L(...w[2])))))),
        h('div', { class: 'row' }, h('a', { class: 'btn', href: PLATFORM, target: '_blank', rel: 'noopener' }, L('حلّ الواجب على منصة مازن ↗', 'Do the homework on Mazen’s platform ↗'))),
        links.length ? h('h2', { class: 'sec-title' }, L('شاهد في البيت', 'Watch at home')) : null,
        h('div', { class: 'hub' }, links.map(k => h('a', { href: k.url, target: '_blank', rel: 'noopener' }, h('em', {}, k.kind === 'v' ? L('🎬 فيديو', '🎬 Video') : L('🧭 جرّب بنفسك', '🧭 Try it yourself')), h('b', {}, L(k.ar, k.en)), h('small', {}, k.by)))),
        h('p', { class: 'say gold' }, L(...o.next)));
      if (full) { Snd.play('win'); FX.confetti(200); }
    } });
}
