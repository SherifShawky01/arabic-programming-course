/* ===== 6 · read binary, then write it ===== */
SCENES.push({ id: 'read', star: true, name: ['اقرأ واكتب', 'Read and write'], mins: 10,
  notes: [
    ['القراءة: يجمع قيم المصابيح المضيئة فقط. دعه يقولها بصوت مسموع.', 'Reading: he adds up the lit bulbs only. Let him say it aloud.'],
    ['الكتابة لها طريقة واحدة: ابدأ من الأكبر. هل 16 تدخل في الرقم؟ نعم = 1 واطرحها، لا = 0. ثم 8، ثم 4، ثم 2، ثم 1.', 'Writing has one method: start from the biggest. Does 16 fit into the number? Yes = 1 and subtract it, no = 0. Then 8, 4, 2, 1.'],
    ['بعد المحطة أعطه رقماً من عندك على الورق: يرسم خمس خانات ويكتب فوقها من اليسار: 16 ثم 8 ثم 4 ثم 2 ثم 1.', 'After the station, give him a number of your own on paper: he draws five places and writes above them, from the left: 16, 8, 4, 2, 1.'],
  ],
  render(root, ctx) {
    head(root, this, L('من الثنائي إلى العشري… والعكس', 'From binary to decimal… and back'),
      [L('النظام الثنائي ', 'Binary '), l4term('binary', 'النظام الثنائي'), L(': 0 و 1 فقط. النظام العشري ', ' uses 0 and 1 only. Decimal '), l4term('decimal', 'النظام العشري'), L(': أرقامنا المعتادة من 0 إلى 9.', ' is our everyday digits, 0 to 9.')]);
    const STEPS = [['dec', 6], ['dec', 11], ['dec', 21], ['guide', 19], ['bin', 10], ['bin', 13]];
    let k = 0;
    const dots = h('div', { class: 'film-dots' }, STEPS.map(() => h('i'))), box = h('div', { class: 'panel q-card' }), msg = h('p', { class: 'say' });
    box.style.alignSelf = 'center';
    const next = () => {
      l4lock(ctx, box); k++;
      [...dots.children].forEach((d, i) => d.classList.toggle('on', i < k));
      setTimeout(() => { if (ctx.alive) show(); }, 1500);
    };
    const right = text => { Snd.play('good'); FX.burst(...center(box), 12); say(msg, text, 'ok'); next(); };
    /* the method for writing binary: ask each bulb, from the biggest, whether it fits into what is left */
    const guide = n => {
      let rest = n, i = 0;
      const out = [], q = h('p', { class: 'q-text' }), left = h('p', { class: 'mission' });
      const slots = h('div', { class: 'l4-slots' }, L4V.map(v => h('div', { class: 'l4-slot' }, String(v), h('b'))));
      const step = () => {
        [...slots.children].forEach((s, j) => s.classList.toggle('cur', j === i));
        if (i === 5) { q.textContent = n + ' = ' + out.join(''); right(L(`${n} = ${out.join('')}. هذه هي الطريقة: من الأكبر إلى الأصغر.`, `${n} = ${out.join('')}. That is the method: from the biggest to the smallest.`)); return; }
        left.replaceChildren(L('الباقي: ', 'Left: '), h('b', {}, rest));
        q.textContent = L(`هل ${L4V[i]} تدخل في ${rest}؟`, `Does ${L4V[i]} fit into ${rest}?`);
      };
      const answer = yes => {
        if (i === 5) return;
        const v = L4V[i], fits = v <= rest;
        if (yes !== fits) {
          Snd.play('bad');
          say(msg, fits ? L(`${v} ليست أكبر من ${rest}، فهي تدخل.`, `${v} is not bigger than ${rest}, so it fits.`) : L(`${v} أكبر من ${rest}، فلا تدخل.`, `${v} is bigger than ${rest}, so it does not fit.`), 'no');
          return;
        }
        const s = slots.children[i];
        s.lastChild.textContent = fits ? 1 : 0; s.classList.add('full'); out.push(fits ? 1 : 0); Snd.play('pick');
        say(msg, fits ? L(`نعم = 1. نطرح: ${rest} − ${v} = ${rest - v}`, `Yes = 1. Subtract: ${rest} − ${v} = ${rest - v}`) : L('لا = 0. ننتقل إلى المصباح التالي.', 'No = 0. Move on to the next bulb.'), 'ok');
        if (fits) rest -= v;
        i++; step();
      };
      box.replaceChildren(h('div', { class: 'kicker' }, L('طريقة الكتابة: اسأل كل مصباح، من الأكبر', 'How to write it: ask each bulb, from the biggest')), h('div', { class: 'l4-count' }, n), slots, left, q,
        h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => answer(true) }, L('نعم = 1', 'Yes = 1')), h('button', { class: 'btn ghost', type: 'button', onclick: () => answer(false) }, L('لا = 0', 'No = 0'))));
      replay(box, 'flip'); step();
    };
    const show = () => {
      if (k === STEPS.length) {
        box.replaceChildren(h('div', { class: 'badge' }, '🔁'), h('p', { class: 'q-text' }, L('تقرأ الثنائي وتكتبه!', 'You can read binary and write it!')));
        say(msg, L('القراءة: اجمع المضيء. الكتابة: ابدأ من الأكبر. بعد قليل تحدّي النجمة بلا مساعدة.', 'Reading: add what is lit. Writing: start from the biggest. Soon comes the star challenge, with no help.'), 'gold');
        ctx.done(box); return;
      }
      const n = STEPS[k][1];
      if (STEPS[k][0] === 'guide') guide(n);
      else if (STEPS[k][0] === 'dec') l4AskDec(ctx, box, n, true, (ok, typed) => {
        if (ok) right(L('صحيح! ', 'Correct! ') + l4lit(n).join(' + ') + ' = ' + n);
        else { Snd.play('bad'); say(msg, L(`ليس ${typed}. اجمع قيم المصابيح المضيئة فقط: ${l4lit(n).join(' و ')}.`, `Not ${typed}. Add only the lit bulbs: ${l4lit(n).join(' and ')}.`), 'no'); }
      });
      else l4AskBin(ctx, box, n, true, (ok, got, text, pad) => {
        if (ok) right(L('صحيح! ', 'Correct! ') + n + ' = ' + text);
        else { Snd.play('bad'); pad.clear(); say(msg, L(`ما كتبته يساوي ${got}، والمطلوب ${n}. ابدأ من اليسار: هل 16 تدخل في ${n}؟`, `What you wrote equals ${got}; we need ${n}. Start from the left: does 16 fit into ${n}?`), 'no'); }
      });
    };
    root.append(dots, box, msg);
    show();
  } });

/* ===== 7 · the secret message ===== */
SCENES.push({ id: 'secret', star: true, name: ['الرسالة السرّية', 'The secret message'], mins: 7,
  notes: [
    ['يحسب كل مجموعة بصوت مسموع: «2 زائد 1 يساوي 3، والحرف الثالث C».', 'He works out each group aloud: “2 plus 1 is 3, and the third letter is C”.'],
    ['في الحقيقة يستخدم الحاسوب جدولاً أكبر (فيه A = 65)، لكن الفكرة هي نفسها: لكل حرف رقم.', 'Real computers use a bigger table (where A = 65), but the idea is the same: every letter has a number.'],
    ['في الواجب سؤال مثل هذا تماماً، فتأكّد أنه يفعلها وحده.', 'The homework has a question exactly like this, so make sure he can do it alone.'],
  ],
  render(root, ctx) {
    head(root, this, L('رسالة وصلتك بالأصفار والآحاد', 'A message arrived in zeros and ones'),
      [L('كل حرف إنجليزي له رقم: ', 'Every English letter has a number: '), h('code', { class: 'kb' }, 'A=1'), ' ', h('code', { class: 'kb' }, 'B=2'), ' … ', h('code', { class: 'kb' }, 'Z=26'), L('. وكل حرف خمس خانات. فكّ الشيفرة!', '. Each letter takes five places. Crack the code!')]);
    const G = ['00011', '01111', '00100', '00101'];
    let k = 0, miss = 0;
    const cards = G.map(g => h('div', { class: 'l4-grp' }, g, h('b', {}, '?')));
    const big = h('div'), msg = h('p', { class: 'say' });
    const show = () => {
      cards.forEach((c, i) => c.classList.toggle('cur', i === k));
      big.replaceChildren(l4Show(parseInt(G[k], 2), true)); replay(big, 'flip');
    };
    const grid = l4Abc((c, b) => {
      if (k >= G.length) return;
      const n = parseInt(G[k], 2);
      if (L4ABC[n - 1] !== c) {
        miss++; replay(b, 'shake'); Snd.play('bad');
        say(msg, miss < 2 ? L('اجمع قيم المصابيح المضيئة، ثم ابحث عن الحرف الذي يحمل هذا الرقم.', 'Add up the lit bulbs, then find the letter that carries that number.')
          : L(`المصابيح المضيئة: ${l4lit(n).join(' + ')} = ${n}. ابحث عن الحرف رقم ${n}.`, `Lit bulbs: ${l4lit(n).join(' + ')} = ${n}. Find letter number ${n}.`), 'no');
        return;
      }
      miss = 0; cards[k].lastChild.textContent = c; cards[k].classList.add('ok'); Snd.play('good'); FX.burst(...center(cards[k]), 12);
      k++;
      if (k < G.length) { say(msg, L(`صحيح! الحرف رقم ${n} هو ${c}.`, `Correct! Letter number ${n} is ${c}.`), 'ok'); show(); return; }
      cards.forEach(x => x.classList.remove('cur'));
      big.replaceChildren(h('div', { class: 'film-big', dir: 'ltr' }, 'CODE')); replay(big, 'morph');
      grid.hidden = true; Snd.play('win'); FX.burst(...center(big), 40);
      say(msg, L('CODE: الكلمة التي يسمّي بها المبرمجون ما يكتبونه. وكل ما يحفظه الحاسوب، حروفاً أو صوراً أو أصواتاً، اسمه بيانات (data)، وكله أصفار وآحاد.', 'CODE: the word programmers use for what they write. Everything a computer stores, letters, pictures or sounds, is called data (بيانات), and all of it is zeros and ones.'), 'gold');
      ctx.done(big);
    });
    root.append(h('div', { class: 'l4-msg' }, cards), big, msg, grid);
    show();
  } });

/* ===== 8 · encode a word of his own ===== */
SCENES.push({ id: 'encode', star: true, name: ['شفّر كلمتك', 'Encode your word'], mins: 8,
  notes: [
    ['كلمة من 3 إلى 5 حروف إنجليزية: اسمه، فريقه، مدينته. يختار الحروف من الأزرار.', 'A word of 3 to 5 English letters: his name, his team, his city. He picks the letters from the keys.'],
    ['حين ينتهي تظهر الأصفار والآحاد فقط. فكّها أنت أمامه بصوت مسموع، ثم اضغطا «أظهر الكلمة».', 'When he finishes, only the zeros and ones show. Decode them aloud in front of him, then press “Show the word”.'],
    ['هذا تدريب على واجب الورقة: كلمة من 4 حروف بشيفرة الخمس خانات، كل حرف في سطر.', 'This rehearses the paper homework: a 4-letter word in five-bit code, one letter per line.'],
  ],
  render(root, ctx) {
    head(root, this, L('الآن أنت تكتب الشيفرة', 'Now you write the code'), L('اختر كلمة إنجليزية قصيرة (3 إلى 5 حروف): اسمك، فريقك، أي شيء. ثم حوّل كل حرف إلى خمسة مصابيح.', 'Choose a short English word (3 to 5 letters): your name, your team, anything. Then turn each letter into five bulbs.'));
    const area = h('div', { class: 'l4-stack' }), msg = h('p', { class: 'say' });
    const num = c => L4ABC.indexOf(c) + 1;
    const pick = () => {
      let w = '';
      const out = h('div', { class: 'l4-word' });
      const goBtn = h('button', { class: 'btn', type: 'button', onclick: () => { Snd.play('pick'); msg.textContent = ''; encode(w); } }, L('شفّر هذه الكلمة 🔐', 'Encode this word 🔐'));
      const draw = () => { out.textContent = w || '· · ·'; goBtn.disabled = w.length < 3; };
      const del = h('button', { class: 'l4-del', type: 'button', 'aria-label': L('امسح', 'Delete'), onclick: () => { w = w.slice(0, -1); Snd.play('click'); draw(); } }, '⌫');
      area.replaceChildren(out, l4Abc(c => {
        if (w.length === 5) { say(msg, L('خمسة حروف تكفي.', 'Five letters are enough.'), 'no'); return; }
        w += c; Snd.play('click'); draw();
      }, del), h('div', { class: 'row' }, goBtn));
      draw();
    };
    const encode = w => {
      let k = 0;
      const cards = w.split('').map(c => h('div', { class: 'l4-grp' }, h('b', {}, c), h('span', {}, '?????')));
      const task = h('p', { class: 'mission' }), total = h('div', { class: 'bin-total small' }, '00000 = 0');
      const step = () => {
        cards.forEach((c, i) => c.classList.toggle('cur', i === k));
        task.replaceChildren(L('الحرف ', 'Letter '), h('b', {}, w[k]), L(` رقمه ${num(w[k])}. أضئ المصابيح لتصنع ${num(w[k])}.`, ` is number ${num(w[k])}. Light the bulbs to make ${num(w[k])}.`));
      };
      const B = l4Bulbs(L4V, () => {
        total.textContent = B.text() + ' = ' + B.sum();
        if (B.sum() !== num(w[k])) return;
        cards[k].lastChild.textContent = B.text(); cards[k].classList.add('ok'); Snd.play('good'); FX.burst(...center(cards[k]), 12);
        B.lock = true; k++;
        setTimeout(() => {
          if (!ctx.alive) return;
          if (k === w.length) { S.word = w; save(); Snd.play('win'); result(w); ctx.done(area); return; }
          B.clear(); B.lock = false; total.textContent = '00000 = 0'; step();
        }, 800);
      }, 'small');
      area.replaceChildren(h('div', { class: 'l4-msg' }, cards), task, B.el, total,
        h('div', { class: 'row' }, h('button', { class: 'btn ghost', type: 'button', onclick: () => { Snd.play('click'); msg.textContent = ''; pick(); } }, L('كلمة أخرى', 'Another word'))));
      step();
    };
    /* only the zeros and ones are shown, so the tutor can decode them */
    const result = w => {
      const word = h('div', { class: 'l4-word', hidden: true }, w);
      area.replaceChildren(h('div', { class: 'l4-code' }, w.split('').map(c => l4bits(num(c))).join(' ')), word,
        h('div', { class: 'row' },
          h('button', { class: 'btn ghost', type: 'button', onclick: e => { word.hidden = false; e.currentTarget.hidden = true; Snd.play('pick'); } }, L('أظهر الكلمة 👀', 'Show the word 👀')),
          h('button', { class: 'btn ghost', type: 'button', onclick: () => { Snd.play('click'); msg.textContent = ''; pick(); } }, L('كلمة أخرى', 'Another word'))));
      say(msg, L('هذه كلمتك بلغة الحاسوب. أرِ معلّمك الأصفار والآحاد فقط: هل يستطيع أن يفكّها؟', 'This is your word in the computer’s language. Show your tutor only the zeros and ones: can he decode them?'), 'gold');
    };
    root.append(area, msg);
    if (S.word) result(S.word); else pick();
  } });

/* ===== 9 · bit and byte, 256 values, colours ===== */
SCENES.push({ id: 'byte', star: true, name: ['البت والبايت', 'Bit and byte'], mins: 9,
  notes: [
    ['قبل كل ضغطة على «أضف مصباحاً» اسأله: كم سيصير العدد؟', 'Before each tap on “Add a bulb”, ask: what will the count become?'],
    ['الجملة التي تبقى: 8 بتات = بايت واحد = 256 قيمة، من 0 إلى 255.', 'The sentence that sticks: 8 bits = one byte = 256 values, from 0 to 255.'],
    ['بعد الألوان اطلب منه لون فريقه. سيقابل هذه الأرقام الثلاثة مرة أخرى حين يلوّن صفحاته في CSS.', 'After the colours, ask for his team’s colour. He will meet these three numbers again when he colours his pages in CSS.'],
  ],
  render(root, ctx) {
    head(root, this, L('ثمانية مصابيح = بايت واحد', 'Eight bulbs = one byte'),
      [L('المصباح الواحد اسمه بت ', 'One bulb is called a bit '), l4term('bit', 'بت'), L('. أضف المصابيح واحداً واحداً: كم قيمة مختلفة تصنع؟', '. Add bulbs one at a time: how many different values can they make?')]);
    const row = h('div', { class: 'bulbs l4-8' }), count = h('div', { class: 'l4-count' }, '?'), cap = h('p', { class: 'sc-sub center' }, L('اضغط الزرّ لتضيف أول مصباح.', 'Tap the button to add the first bulb.')), msg = h('p', { class: 'say' }), zone = h('div', { class: 'l4-stack' });
    let n = 0, timer = 0;
    ctx.off.push(() => clearInterval(timer));
    const addBtn = h('button', { class: 'btn big', type: 'button', onclick: () => add() }, L('➕ أضف مصباحاً', '➕ Add a bulb'));
    /* the bulbs flicker through a few of the values they can show */
    const shimmer = () => {
      clearInterval(timer);
      if (REDUCE) return;
      let t = 0;
      timer = setInterval(() => {
        [...row.children].forEach(b => b.classList.toggle('on', t < 7 && Math.random() < .5));
        if (++t > 7) clearInterval(timer);
      }, 90);
    };
    const add = () => {
      n++; Snd.play('pick');
      row.prepend(h('div', { class: 'bulb' }, h('span', { class: 'bulb-v' }, 1 << (n - 1)), h('span', { class: 'bulb-g' })));
      const vals = 1 << n;
      count.textContent = vals; replay(count, 'bump');
      cap.textContent = L(`${n === 1 ? 'مصباح واحد' : n === 2 ? 'مصباحان' : n + ' مصابيح'}: عدد القيم المختلفة ${vals}، من 0 إلى ${vals - 1}`, `${n} bulb${n === 1 ? '' : 's'}: ${vals} different values, from 0 to ${vals - 1}`);
      if (n === 8) { clearInterval(timer); [...row.children].forEach(b => b.classList.add('on')); byteDone(); return; }
      shimmer();
      if (n === 3) predict();
      else say(msg, n === 1 ? L('مصباح واحد: مطفأ أو مضيء. قيمتان فقط.', 'One bulb: off or on. Just two values.') : n === 5 ? L('خمسة مصابيح: من 0 إلى 31. مثل يدك تماماً!', 'Five bulbs: 0 to 31. Exactly like your hand!') : L('كل مصباح جديد يضاعف العدد: ×2', 'Every new bulb doubles the count: ×2'), 'ok');
    };
    const predict = () => {
      addBtn.hidden = true;
      say(msg, L('2 ثم 4 ثم 8… هل ترى النمط؟', '2, then 4, then 8… can you see the pattern?'), 'ok');
      zone.replaceChildren(h('p', { class: 'q-text' }, L('كم قيمة تصنع أربعة مصابيح؟', 'How many values do four bulbs make?')), options(shuffle([[16, true], [10, false], [12, false]]), ok => {
        if (!ok) { say(msg, L('كل مصباح جديد يضاعف العدد. ما ضعف 8؟', 'Every new bulb doubles the count. What is double 8?'), 'no'); return; }
        zone.replaceChildren(); addBtn.hidden = false; add();
      }));
    };
    const byteDone = () => {
      addBtn.hidden = true;
      say(msg, L('ثمانية بتات معاً اسمها بايت (byte). بايت واحد يصنع 256 قيمة.', 'Eight bits together are called a byte (بايت). One byte makes 256 values.'), 'gold');
      const card = h('div', { class: 'panel q-card' });
      zone.replaceChildren(card);
      runQuiz(ctx, card, msg, [
        { q: L('كم بتاً (bit) في البايت (byte) الواحد؟', 'How many bits are there in one byte?'), opts: [[8, true], [4, false], [10, false], [16, false]],
          ok: L('صحيح: البايت الواحد 8 بتات.', 'Correct: 1 byte = 8 bits.'), no: L('عدّ المصابيح في الصف.', 'Count the bulbs in the row.') },
        { q: L('256 قيمة تبدأ من 0. فما أكبر رقم يحمله البايت؟', '256 values that start at 0. So what is the biggest number a byte can hold?'), opts: [[255, true], [256, false], [128, false]],
          ok: L('نعم: من 0 إلى 255.', 'Yes: from 0 to 255.'), no: L('العدّ يبدأ من 0، فآخر رقم أقل من 256 بواحد.', 'Counting starts at 0, so the last number is one less than 256.') },
      ], () => colour());
    };
    /* three bytes make a colour: live sliders, each with its eight bits underneath */
    const colour = () => {
      const C = [['#ff6b78', L('أحمر', 'Red')], ['#4fd88a', L('أخضر', 'Green')], ['#6aa8ff', L('أزرق', 'Blue')]], v = [120, 120, 120], M = [0, 0];
      const GOALS = [L('أحمر صافٍ: الأحمر 255، والأخضر 0، والأزرق 0', 'Pure red: red 255, green 0, blue 0'), L('أصفر: الأحمر 255، والأخضر 255، والأزرق 0', 'Yellow: red 255, green 255, blue 0')];
      const sw = h('div', { class: 'l4-swatch' }), goals = h('ul', { class: 'missions' });
      const chans = C.map((c, i) => {
        const num = h('b'), bits = h('div', { class: 'bit-row' });
        return { num, bits, el: h('div', { class: 'l4-ch', style: '--c:' + c[0] }, h('span', {}, c[1]),
          h('input', { type: 'range', min: 0, max: 255, value: v[i], 'aria-label': c[1], oninput: e => { v[i] = +e.target.value; upd(true); } }), num, bits) };
      });
      const upd = live => {
        sw.style.background = `rgb(${v.join(',')})`; sw.textContent = `rgb(${v.join(', ')})`;
        sw.style.color = v[0] * .3 + v[1] * .59 + v[2] * .11 > 140 ? '#111' : '#fff';
        chans.forEach((ch, i) => { ch.num.textContent = v[i]; ch.bits.replaceChildren(...l4bits(v[i], 8).split('').map(x => h('i', { class: x === '1' ? 'on' : '' }))); });
        const was = M[0] + M[1];
        if (v[0] === 255 && !v[1] && !v[2]) M[0] = 1;
        if (v[0] === 255 && v[1] === 255 && !v[2]) M[1] = 1;
        goals.replaceChildren(...GOALS.map((g, i) => h('li', { class: M[i] ? 'ok' : '' }, g)));
        if (!live || M[0] + M[1] === was) return;
        Snd.play('good'); FX.burst(...center(sw), 16);
        if (M[0] && M[1]) { say(msg, L('ثلاثة بايتات فقط تصنع أكثر من 16 مليون لون. كل نقطة على شاشتك ثلاثة أرقام من 0 إلى 255. الآن اصنع لون فريقك!', 'Just three bytes make more than 16 million colours. Every dot on your screen is three numbers from 0 to 255. Now make your team’s colour!'), 'gold'); ctx.done(sw); }
        else say(msg, M[0] ? L('أحمر صافٍ! 255 تعني أن المصابيح الثمانية كلها مضيئة. الآن اصنع الأصفر.', 'Pure red! 255 means all eight bulbs are lit. Now make yellow.') : L('أصفر! أحمر وأخضر معاً. الآن اصنع الأحمر الصافي.', 'Yellow! Red and green together. Now make pure red.'), 'ok');
      };
      row.hidden = count.hidden = cap.hidden = true;
      zone.replaceChildren(h('p', { class: 'q-text' }, L('كل لون على شاشتك ثلاثة بايتات: أحمر وأخضر وأزرق، وكل واحد من 0 إلى 255. حرّك الأشرطة.', 'Every colour on your screen is three bytes: red, green and blue, each from 0 to 255. Move the sliders.')),
        sw, h('div', { class: 'l4-rgb' }, chans.map(ch => ch.el)), goals);
      upd(false);
    };
    root.append(row, count, cap, h('div', { class: 'row' }, addBtn), zone, msg);
  } });

/* ===== 10 · size sense ===== */
SCENES.push({ id: 'sizes', star: true, name: ['كم حجمه؟', 'How big is it?'], mins: 7,
  notes: [
    ['بعد المحطة افتحا معاً تفاصيل صورة في معرض جواله واقرآ حجمها، ثم افتحا «التخزين» في إعدادات الجوال.', 'After the station, open the details of a photo in his phone gallery together and read its size, then open “Storage” in the phone settings.'],
    ['كل درجة أكبر بألف مرة تقريباً: كيلوبايت، ثم ميغابايت، ثم غيغابايت.', 'Each step is about a thousand times bigger: kilobyte, then megabyte, then gigabyte.'],
    ['الصورة والأغنية متقاربتان (كلتاهما بالميغابايت)، فالترتيب بينهما مقبول في الحالتين.', 'A photo and a song are close (both in megabytes), so either order between them is accepted.'],
  ],
  render(root, ctx) {
    head(root, this, L('من رسالة… إلى جوال كامل', 'From one message… to a whole phone'),
      [L('حجم البيانات ', 'The size of data '), l4term('data', 'البيانات'), L(' يُقاس بالبايت. رتّب هذه الخمسة من الأصغر إلى الأكبر: اضغط الأصغر أولاً.', ' is measured in bytes. Put these five in order from smallest to largest: tap the smallest first.')]);
    /* icon, arabic, english, rank, unit, typical size, fact (ar, en) */
    const T = [
      ['💬', 'رسالة واتساب نصية', 'A WhatsApp text message', 0, 'KB', '2 KB', 'رسالة نصية قصيرة: بضعة كيلوبايت فقط.', 'A short text message: just a few kilobytes.'],
      ['🖼️', 'صورة من كاميرا الجوال', 'A phone camera photo', 1, 'MB', '3 MB', 'صورة واحدة من الكاميرا: بضعة ميغابايت.', 'One camera photo: a few megabytes.'],
      ['🎵', 'أغنية', 'A song', 1, 'MB', '8 MB', 'أغنية: بضعة ميغابايت أيضاً، أكثر قليلاً من الصورة.', 'A song: a few megabytes too, a little more than a photo.'],
      ['🎬', 'فيلم كامل', 'A whole film', 2, 'GB', '2 GB', 'فيلم كامل: بضعة غيغابايت.', 'A whole film: a few gigabytes.'],
      ['📱', 'ذاكرة الجوال كلها', 'The phone’s whole storage', 3, 'GB', '128 GB', 'ذاكرة الجوال: عشرات أو مئات الغيغابايت.', 'A phone’s storage: tens or hundreds of gigabytes.'],
    ];
    const UNITS = [['KB', 'kilobyte', 'كيلوبايت'], ['MB', 'megabyte', 'ميغابايت'], ['GB', 'gigabyte', 'غيغابايت']];
    const pool = h('div', { class: 'l4-things' }), ladder = h('div', { class: 'l4-ladder' }), zone = h('div', { class: 'film-quiz' }), msg = h('p', { class: 'say' });
    const placed = [], rungs = [];
    let u = 0;
    const askUnit = () => {
      rungs.forEach((r, i) => r.classList.toggle('cur', i === u));
      if (u === placed.length) {
        zone.replaceChildren(h('div', { class: 'l4-chain' }, h('b', {}, '1 KB'), '× 1000 →', h('b', {}, '1 MB'), '× 1000 →', h('b', {}, '1 GB')));
        Snd.play('win');
        say(msg, L('كل درجة أكبر من التي قبلها بألف مرة تقريباً: كيلوبايت، ثم ميغابايت، ثم غيغابايت.', 'Each step is about a thousand times bigger than the one before: kilobyte, then megabyte, then gigabyte.'), 'gold');
        ctx.done(ladder); return;
      }
      const t = placed[u], want = UNITS.findIndex(x => x[0] === t[4]);
      zone.replaceChildren(h('p', { class: 'q-text' }, L('بأيّ وحدة نقيس: ', 'Which unit measures: ') + t[0] + ' ' + L(t[1], t[2]) + L('؟', '?')),
        h('div', { class: 'opts' }, UNITS.map((x, i) => h('button', { class: 'opt l4-unit', type: 'button', onclick: e => {
          if (i !== want) {
            replay(e.currentTarget, 'wrong'); Snd.play('bad');
            say(msg, i < want ? L('أكبر من ذلك. كل وحدة أكبر من التي قبلها بألف مرة تقريباً.', 'Bigger than that. Each unit is about a thousand times bigger than the one before.') : L('أصغر من ذلك. تلك الوحدة للأشياء الأضخم.', 'Smaller than that. That unit is for much bigger things.'), 'no');
            return;
          }
          rungs[u].lastChild.textContent = '≈ ' + t[5]; Snd.play('good'); FX.burst(...center(rungs[u]), 10);
          say(msg, L(t[6], t[7]), 'ok');
          u++; askUnit();
        } }, h('b', { class: 'ltr' }, x[0]), h('small', { class: 'ltr' }, x[1]), h('small', {}, x[2])))));
    };
    shuffle(T).forEach(t => pool.append(h('button', { class: 'l4-thing', type: 'button', onclick: e => {
      const b = e.currentTarget;
      if (T.some(x => !placed.includes(x) && x[3] < t[3])) {
        replay(b, 'shake'); Snd.play('bad');
        say(msg, L('هناك شيء أصغر من هذا. فكّر: نص قصير، أم صورة، أم فيديو طويل؟', 'Something here is smaller than this. Think: a short text, a picture, or a long video?'), 'no');
        return;
      }
      placed.push(t); b.remove(); Snd.play('good');
      const rung = h('div', { class: 'l4-rung' }, h('i', {}, t[0]), h('span', {}, L(t[1], t[2])), h('em', {}, '?'));
      rungs.push(rung); ladder.append(rung);
      if (placed.length < T.length) { say(msg, L('صحيح! وما الذي بعده؟', 'Correct! And what comes next?'), 'ok'); return; }
      pool.hidden = true;
      say(msg, L('الترتيب صحيح! والآن: بأيّ وحدة نقيس كل واحد؟', 'The order is right! Now: which unit measures each one?'), 'ok');
      askUnit();
    } }, h('i', {}, t[0]), h('span', {}, L(t[1], t[2])))));
    root.append(pool, ladder, zone, msg);
  } });
