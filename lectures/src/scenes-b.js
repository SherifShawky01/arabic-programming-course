/* ===== 7 · the literal robot makes tea ===== */
SCENES.push({ id: 'tea', star: true, name: ['الروبوت الحرفي', 'The literal robot'], mins: 6,
  notes: [
    ['قبل أن يرتّب: اطلب منه أن يصف شفهياً كيف يُصنع الشاي، ونفّذ كلامه حرفياً بيديك في الهواء.', 'Before he orders the steps: ask him to describe making tea out loud, and mime his words literally.'],
    ['إذا فشل البرنامج فهذا أفضل: اضحكا معاً، ثم اسأله ماذا نغيّر؟', 'A failed run is even better: laugh together, then ask what should change.'],
  ],
  render(root, ctx) {
    head(root, this, L('الكمبيوتر ينفّذ كلامك حرفياً', 'A computer does exactly what you say'), L('رتّب الخطوات ليصنع الروبوت كوب شاي. اضغط الخطوة لتضيفها إلى برنامجك.', 'Put the steps in order so the robot makes a cup of tea. Tap a step to add it to your program.'));
    const STEPS = {
      water: ['ضع الماء في الغلاية', 'Put water in the kettle'], on: ['شغّل الغلاية', 'Switch the kettle on'], wait: ['انتظر حتى يغلي الماء', 'Wait until the water boils'],
      bag: ['ضع كيس الشاي في الكوب', 'Put a tea bag in the cup'], pour: ['صبّ الماء في الكوب', 'Pour the water into the cup'], serve: ['قدّم الشاي للضيف', 'Serve the tea to the guest'],
    };
    const ids = Object.keys(STEPS);
    let order = shuffle(ids);
    while (order.join() === ids.join()) order = shuffle(ids);
    let seq = [], busy = false;
    const simulate = () => {
      const st = {}, out = [];
      for (const id of seq) {
        let fail = null, msg = '';
        if (id === 'water') { st.water = 1; msg = L('الغلاية فيها ماء الآن.', 'The kettle has water now.'); }
        else if (id === 'on') { if (!st.water) fail = L('شغّل الغلاية وهي فارغة… فاحترقت! 🔥', 'Switched on an empty kettle… and it burned out! 🔥'); else { st.on = 1; msg = L('الغلاية تعمل.', 'The kettle is on.'); } }
        else if (id === 'wait') { if (!st.on) fail = L('وقف ينتظر… وينتظر… والغلاية مطفأة! ⏳', 'It waits… and waits… but the kettle is off! ⏳'); else { st.boiled = 1; msg = L('الماء يغلي. ♨️', 'The water is boiling. ♨️'); } }
        else if (id === 'bag') { st.bag = 1; msg = L('كيس الشاي في الكوب.', 'The tea bag is in the cup.'); }
        else if (id === 'pour') {
          if (!st.water) fail = L('صبّ… لا شيء! الغلاية فارغة. 🫗', 'Poured… nothing! The kettle is empty. 🫗');
          else if (!st.boiled) fail = L('صبّ ماءً بارداً في الكوب. شاي مثلّج! 🥶', 'Poured cold water into the cup. Iced tea! 🥶');
          else { st.poured = 1; msg = L('صبّ الماء المغلي في الكوب.', 'Poured boiling water into the cup.'); }
        } else if (id === 'serve') {
          if (!st.poured) fail = L('قدّم كوباً فارغاً للضيف! 😳', 'Served the guest an empty cup! 😳');
          else if (!st.bag) fail = L('قدّم ماءً ساخناً فقط… أين الشاي؟ 😅', 'Served plain hot water… where is the tea? 😅');
          else msg = L('تفضّل، شاي مضبوط! ☕', 'Here you go, a perfect tea! ☕');
        }
        out.push({ id, fail, msg });
        if (fail) break;
      }
      return out;
    };
    const pool = h('div', { class: 'steps' }), prog = h('div', { class: 'steps prog-list' }), msg = h('p', { class: 'say' });
    const face = h('div', { class: 'robot-face' }, '🤖'), bubble = h('div', { class: 'bubble' }, L('أنا جاهز. أنفّذ ما تكتبه بالضبط… لا أكثر ولا أقل.', 'Ready. I do exactly what you write… nothing more, nothing less.'));
    const runBtn = h('button', { class: 'btn', type: 'button', disabled: true, onclick: () => run() }, L('▶ شغّل البرنامج', '▶ Run the program'));
    const draw = () => {
      pool.replaceChildren(...order.filter(id => !seq.includes(id)).map(id => h('button', { class: 'step', type: 'button', onclick: () => { if (busy) return; seq.push(id); Snd.play('pick'); draw(); } }, L(...STEPS[id]))));
      prog.replaceChildren(...seq.map((id, k) => h('button', { class: 'step', type: 'button', title: L('اضغط للإزالة', 'Tap to remove'), onclick: () => { if (busy) return; seq.splice(k, 1); Snd.play('click'); draw(); } }, L(...STEPS[id]))));
      if (!pool.children.length) pool.append(h('p', { class: 'hint' }, L('كل الخطوات في البرنامج. اضغط «شغّل».', 'All steps are in the program. Press Run.')));
      if (!seq.length) prog.append(h('p', { class: 'hint' }, L('برنامجك فارغ. أضف أول خطوة.', 'Your program is empty. Add the first step.')));
      runBtn.disabled = seq.length < ids.length;
    };
    const run = async () => {
      if (busy) return;
      busy = true; runBtn.disabled = true; msg.textContent = '';
      const res = simulate(), btns = [...prog.querySelectorAll('.step')];
      btns.forEach(b => b.classList.remove('run', 'okd', 'bad'));
      face.textContent = '🤖'; face.classList.add('work');
      for (let k = 0; k < res.length; k++) {
        const r = res[k];
        btns[k].classList.add('run'); Snd.play('step'); bubble.textContent = L(...STEPS[r.id]) + '…';
        await sleep(800); if (!ctx.alive) return;
        btns[k].classList.remove('run');
        if (r.fail) { btns[k].classList.add('bad'); bubble.textContent = r.fail; face.textContent = '😵'; Snd.play('bad'); break; }
        btns[k].classList.add('okd'); bubble.textContent = r.msg;
        await sleep(650); if (!ctx.alive) return;
      }
      face.classList.remove('work');
      if (res.length === ids.length && !res[res.length - 1].fail) {
        Snd.play('win'); FX.confetti(90);
        say(msg, L('هذه خوارزمية: خطوات واضحة، مرتّبة، ودقيقة. والبرمجة هي كتابة هذه الخطوات للكمبيوتر.', 'That is an algorithm: clear, ordered, precise steps. Programming is writing those steps for a computer.'), 'ok');
        ctx.done(face);
      } else say(msg, L('الروبوت لم يخطئ، هو نفّذ المكتوب بالضبط. عدّل الترتيب وجرّب من جديد. هذا ما يفعله المبرمجون كل يوم.', 'The robot made no mistake; it did exactly what was written. Fix the order and try again. Programmers do this every day.'), 'no');
      busy = false; runBtn.disabled = false;
    };
    root.append(
      h('div', { class: 'robot-line' }, face, bubble),
      h('div', { class: 'tea' },
        h('div', { class: 'panel' }, h('h3', { class: 'col-title' }, L('الخطوات المتاحة', 'Available steps')), pool),
        h('div', { class: 'panel' }, h('h3', { class: 'col-title' }, L('برنامجك (بالترتيب)', 'Your program (in order)')), prog)),
      h('div', { class: 'row' }, runBtn, h('button', { class: 'btn ghost', type: 'button', onclick: () => { if (busy) return; seq = []; draw(); } }, L('مسح', 'Clear'))),
      msg);
    draw();
  } });

/* ===== 8 · program the robot through the desert ===== */
SCENES.push({ id: 'maze', star: true, name: ['برمج الروبوت', 'Program the robot'], mins: 10,
  notes: [
    ['لا تلمس الفأرة. إذا علق اسأله: أين الروبوت الآن؟ وما الخطوة التالية؟', 'Do not touch the mouse. If he is stuck, ask: where is the robot now, and what is the next step?'],
    ['المستوى 3 فيه خانتان فقط. دعه يحتار قليلاً قبل أن تشير إلى «كرّر». هذه لحظة اكتشاف الحلقة.', 'Level 3 has only two slots. Let him puzzle a little before you point at Repeat. This is the loop discovery moment.'],
    ['في النهاية قلها بوضوح: أنت الآن كتبت برنامجاً. ⏸ وقت مناسب لاستراحة قصيرة.', 'At the end say it plainly: you just wrote a program. ⏸ A good moment for a short break.'],
  ],
  render(root, ctx) {
    head(root, this, L('الآن… أنت المبرمج', 'Now… you are the programmer'), L('أوصل الروبوت إلى النجمة. اكتب الأوامر أولاً، ثم شغّل البرنامج.', 'Get the robot to the star. Write the commands first, then run the program.'));
    const COLS = 6, ROWS = 5, D = { U: [0, -1, '↑'], D: [0, 1, '↓'], L: [-1, 0, '←'], R: [1, 0, '→'] };
    const LV = [
      { s: [0, 2], g: [4, 2], walls: [], max: 6, tip: ['أضف أسهماً إلى البرنامج ثم اضغط «شغّل».', 'Add arrows to the program, then press Run.'],
        win: ['وصل! أنت كتبت برنامجاً: أوامر ينفّذها الروبوت بالترتيب.', 'Made it! You just wrote a program: commands the robot follows in order.'] },
      { s: [0, 4], g: [4, 1], walls: [[2, 2], [2, 3], [2, 4]], max: 8, tip: ['الصبّار يسدّ الطريق. دُر حوله.', 'Cacti block the way. Go around them.'],
        win: ['ممتاز! لاحظ: الروبوت لا يفكّر، هو ينفّذ فقط. أنت العقل.', 'Nice! Notice: the robot does not think, it only executes. You are the brain.'] },
      { s: [0, 4], g: [4, 0], walls: [[3, 4], [4, 4], [5, 4], [4, 3], [5, 3], [0, 0], [0, 1], [1, 0]], max: 2, rep: true, tip: ['خانتان فقط! السرّ في زر «كرّر».', 'Only two slots! The secret is the Repeat button.'],
        win: ['عبقري! بأمرين وتكرار قطعت 8 خطوات. هذا اسمه Loop (حلقة تكرار)، ويستخدمه كل مبرمج كل يوم.', 'Genius! Two commands plus repeat covered 8 steps. That is a loop, and every programmer uses one every day.'] },
    ];
    let li = 0, cmds = [], rep = 1, busy = false;
    const won = [false, false, false];
    const maze = h('div', { class: 'maze' }), botIn = h('span', {}, '🤖'), bot = h('div', { class: 'bot' }, botIn);
    const prog = h('div', { class: 'prog' }), msg = h('p', { class: 'say' }), tabs = h('div', { class: 'lv-tabs' }), tip = h('p', { class: 'lv-tip' });
    const repN = h('b', {}, '×1');
    const repBox = h('div', { class: 'rep' }, h('span', {}, L('كرّر البرنامج', 'Repeat the program')), h('span', { class: 'rep-ctl' },
      h('button', { type: 'button', 'aria-label': '-', onclick: () => { if (!busy) { rep = clamp(rep - 1, 1, 6); repN.textContent = '×' + rep; Snd.play('click'); } } }, '−'), repN,
      h('button', { type: 'button', 'aria-label': '+', onclick: () => { if (!busy) { rep = clamp(rep + 1, 1, 6); repN.textContent = '×' + rep; Snd.play('click'); } } }, '+')));
    const nextLv = h('button', { class: 'btn', type: 'button', hidden: true, onclick: () => load(li + 1) }, L('المستوى التالي ←', 'Next level →'));
    const place = (x, y) => { bot.style.transform = `translate(${x * 100}%,${y * 100}%)`; };
    const drawProg = () => {
      const lv = LV[li];
      prog.replaceChildren(...Array.from({ length: lv.max }, (_, k) => cmds[k]
        ? h('button', { class: 'cmd', type: 'button', title: L('اضغط للإزالة', 'Tap to remove'), onclick: () => { if (!busy) { cmds.splice(k, 1); Snd.play('click'); drawProg(); } } }, D[cmds[k]][2])
        : h('span', { class: 'cmd empty' })));
    };
    const drawTabs = () => tabs.replaceChildren(...LV.map((_, k) => h('button', { class: 'lv-tab' + (k === li ? ' on' : '') + (won[k] ? ' won' : ''), type: 'button', onclick: () => { if (!busy) load(k); } }, L('المستوى ', 'Level ') + (k + 1) + (won[k] ? ' ✓' : ''))));
    const add = c => { if (busy || cmds.length >= LV[li].max) return; cmds.push(c); Snd.play('pick'); drawProg(); };
    function load(k) {
      li = k; cmds = []; rep = 1; repN.textContent = '×1';
      const lv = LV[k];
      maze.replaceChildren();
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
        const wall = lv.walls.some(w => w[0] === x && w[1] === y), goal = lv.g[0] === x && lv.g[1] === y;
        maze.append(h('div', { class: 'cell' + (wall ? ' wall' : '') + (goal ? ' goal' : ''), 'data-xy': x + ',' + y }, wall ? '🌵' : goal ? h('span', {}, '⭐') : ''));
      }
      maze.append(bot); place(...lv.s); botIn.textContent = '🤖';
      tip.textContent = L(...lv.tip); repBox.hidden = !lv.rep; nextLv.hidden = true; msg.textContent = ''; msg.className = 'say';
      drawProg(); drawTabs();
    }
    async function run() {
      if (busy || !cmds.length) return;
      busy = true;
      const lv = LV[li], chips = [...prog.querySelectorAll('.cmd')];
      maze.querySelectorAll('.trail').forEach(c => c.classList.remove('trail'));
      place(...lv.s); botIn.textContent = '🤖';
      await sleep(300);
      let [x, y] = lv.s, crash = false, reach = false;
      outer: for (let r = 0; r < rep; r++) for (let k = 0; k < cmds.length; k++) {
        if (!ctx.alive) return;
        chips.forEach((c, j) => c.classList.toggle('run', j === k));
        const nx = x + D[cmds[k]][0], ny = y + D[cmds[k]][1];
        if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS || lv.walls.some(w => w[0] === nx && w[1] === ny)) { crash = true; botIn.textContent = '😵'; replay(botIn, 'bump'); Snd.play('bad'); break outer; }
        maze.querySelector(`[data-xy="${x},${y}"]`).classList.add('trail');
        x = nx; y = ny; place(x, y); Snd.play('step');
        await sleep(380);
        if (x === lv.g[0] && y === lv.g[1]) { reach = true; break outer; }
      }
      if (!ctx.alive) return;
      chips.forEach(c => c.classList.remove('run'));
      if (reach) {
        won[li] = true; botIn.textContent = '🥳'; FX.burst(...center(bot), 40); drawTabs();
        say(msg, L(...lv.win), 'ok');
        if (li < LV.length - 1) { Snd.play('good'); nextLv.hidden = false; }
        else { Snd.play('win'); FX.confetti(); ctx.done(bot); }
      } else if (crash) say(msg, L('اصطدم! 💥 المبرمجون يسمّون هذا bug. عدّل الأوامر وجرّب مرة أخرى.', 'Crash! 💥 Programmers call this a bug. Tweak the commands and try again.'), 'no');
      else say(msg, L('توقّف قبل النجمة. كم خطوة تنقصه؟', 'It stopped before the star. How many more steps does it need?'), 'no');
      busy = false;
    }
    ctx.keys = e => { const m = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R' }[e.key]; if (m) add(m); return !!m; };
    root.append(tabs,
      h('div', { class: 'maze-wrap' }, maze,
        h('div', { class: 'maze-side' }, tip,
          h('div', {}, h('h3', { class: 'col-title' }, L('برنامجك', 'Your program')), prog),
          repBox,
          h('div', { class: 'pad' }, ['U', 'L', 'D', 'R'].map(c => h('button', { class: c.toLowerCase(), type: 'button', 'aria-label': c, onclick: () => add(c) }, D[c][2]))),
          h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => run() }, L('▶ شغّل', '▶ Run')), h('button', { class: 'btn ghost', type: 'button', onclick: () => { if (!busy) { cmds = []; drawProg(); place(...LV[li].s); botIn.textContent = '🤖'; } } }, L('مسح', 'Clear')), nextLv),
          msg)));
    load(0);
    extras(root, ['blockly', 'hoc']);
  } });

/* ===== 9 · first real code ===== */
function safeHTML(src) {
  const doc = new DOMParser().parseFromString(src, 'text/html');
  doc.querySelectorAll('script,style,iframe,object,embed,link,meta,base,form').forEach(n => n.remove());
  doc.querySelectorAll('*').forEach(n => [...n.attributes].forEach(a => { if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) n.removeAttribute(a.name); }));
  return doc.body.innerHTML;
}
SCENES.push({ id: 'lab', star: true, name: ['أول كود حقيقي', 'First real code'], mins: 8,
  notes: [
    ['اطلب منه أن يكتب اسمه الكامل بنفسه، ثم أن يغيّر شيئاً واحداً لم تطلبه منه.', 'Have him type his full name himself, then change one thing you did not ask for.'],
    ['في «اكتب بحرّية»: دعه يحذف علامة ⁦>⁩ واحدة ويرى ماذا ينكسر، ثم يصلحها.','In “Free typing”: let him delete one > and see what breaks, then fix it.'],
  ],
  render(root, ctx) {
    head(root, this, L('اكتب أول كود حقيقي في حياتك', 'Write the first real code of your life'), L('هذا كود حقيقي كالذي تُبنى به المواقع. غيّر الأجزاء المضيئة وراقب النتيجة فوراً.', 'This is real code, the kind websites are built with. Change the glowing parts and watch the result instantly.'));
    const GR = ['linear-gradient(135deg,#f39c3d,#e0457b)', 'linear-gradient(135deg,#1fb5a3,#2b6fd6)', 'linear-gradient(135deg,#7b5cff,#d94fd0)', 'linear-gradient(135deg,#18a55b,#9dbb2c)', 'linear-gradient(135deg,#20263f,#55629a)'];
    const st = { name: NAME(), tag: L('مبرمج ويب المستقبل', 'Future web developer'), btn: L('تابعني', 'Follow me'), c: 0, r: 14, rot: 0 };
    const msg = h('p', { class: 'say' }), did = {};
    const M = [['text', L('غيّر أي نص', 'Change any text')], ['color', L('غيّر لون الخلفية', 'Change the background')], ['radius', L('دوّر زوايا البطاقة', 'Round the corners')]];
    const missions = h('ul', { class: 'missions' }, M.map(m => h('li', { 'data-m': m[0] }, m[1])));
    const mark = k => {
      if (did[k]) return;
      did[k] = 1; missions.querySelector(`[data-m="${k}"]`).classList.add('ok'); Snd.play('pick');
      if (M.every(m => did[m[0]])) { say(msg, L('أنت الآن عدّلت كوداً حقيقياً: HTML يحدّد المحتوى، و CSS يحدّد الشكل.', 'You just edited real code: HTML sets the content, CSS sets the look.'), 'ok'); ctx.done(pcard); }
    };
    const av = h('div', { class: 'av' }), nm = h('h4', {}), tg = h('p', {});
    const pbtn = h('button', { type: 'button', onclick: e => {
      const r = e.currentTarget.getBoundingClientRect();
      for (let i = 0; i < 5; i++) setTimeout(() => floatEmoji(r.left + r.width * Math.random(), r.top, '❤️', (Math.random() - .5) * 80, -110), i * 90);
      Snd.play('good');
    } });
    const pcard = h('div', { class: 'pcard' }, av, nm, tg, pbtn);
    const radV = h('span', { class: 't-val' }), rotV = h('span', { class: 't-val' });
    const apply = () => {
      nm.textContent = st.name || '…'; av.textContent = Array.from(st.name.trim())[0] || '?'; tg.textContent = st.tag; pbtn.textContent = st.btn || '…';
      pcard.style.background = GR[st.c]; pcard.style.borderRadius = st.r + 'px'; pcard.style.transform = `rotate(${st.rot}deg)`;
      radV.textContent = st.r + 'px'; rotV.textContent = st.rot + 'deg';
    };
    const T = (cls, txt) => h('span', { class: cls }, txt);
    const tin = (key, id) => h('input', { type: 'text', id, value: st[key], dir: 'auto', maxlength: 26, 'aria-label': key, oninput: e => { st[key] = e.target.value; mark('text'); apply(); } });
    const swatches = h('span', {}, GR.map((gr, k) => h('button', { class: 'sw' + (k === 0 ? ' on' : ''), type: 'button', style: 'background:' + gr, 'aria-label': 'color ' + (k + 1), onclick: e => {
      st.c = k; [...e.currentTarget.parentNode.children].forEach(s => s.classList.remove('on')); e.currentTarget.classList.add('on'); mark('color'); apply();
    } })));
    // height: a finger-sized slider on a phone (the browser default is about 16px tall)
    const rad = h('input', { type: 'range', id: 'c-rad', min: 0, max: 60, value: st.r, style: 'height:32px', 'aria-label': 'border-radius', oninput: e => { st.r = +e.target.value; mark('radius'); apply(); } });
    const rot = h('input', { type: 'range', id: 'c-rot', min: -12, max: 12, value: 0, style: 'height:32px', 'aria-label': 'rotate', oninput: e => { st.rot = +e.target.value; apply(); } });
    const code = h('div', { class: 'code' },
      h('div', {}, T('t-tag', '<div class="card">')),
      h('div', {}, '  ', T('t-tag', '<h1>'), tin('name', 'c-name'), T('t-tag', '</h1>')),
      h('div', {}, '  ', T('t-tag', '<p>'), tin('tag', 'c-tag'), T('t-tag', '</p>')),
      h('div', {}, '  ', T('t-tag', '<button>'), tin('btn', 'c-btn'), T('t-tag', '</button>')),
      h('div', {}, T('t-tag', '</div>')),
      h('div', {}, ' '),
      h('div', {}, T('t-prop', '.card'), ' {'),
      h('div', {}, '  ', T('t-prop', 'background'), ': ', swatches, ';'),
      h('div', {}, '  ', T('t-prop', 'border-radius'), ': ', rad, ' ', radV, ';'),
      h('div', {}, '  ', T('t-prop', 'transform'), ': rotate(', rot, ' ', rotV, ');'),
      h('div', {}, '}'));
    const cardPane = h('div', { class: 'lab' }, h('div', {}, code, missions), h('div', { class: 'stagebox' }, pcard));

    // English sample in both languages: Arabic text between tags gets visually reordered in a left-to-right code box
    const DEF = '<h1>Hello, I am Mazen</h1>\n<p>This is the first page I wrote <b>myself</b>.</p>\n<button>Press me</button>';
    const body = h('div', { class: 'browser-body', dir: 'auto' });
    const ta = h('textarea', { id: 'free-code', spellcheck: 'false', 'aria-label': 'HTML', oninput: e => { body.innerHTML = safeHTML(e.target.value); } }, DEF);
    body.innerHTML = safeHTML(DEF);
    const freePane = h('div', { class: 'lab free', hidden: true },
      h('div', {}, ta, h('ul', { class: 'tries' }, [
        L('غيّر h1 إلى h3 في المكانين وراقب الحجم.', 'Change h1 to h3 in both places and watch the size.'),
        [L('أضف سطراً جديداً: ', 'Add a new line: '), h('code', { class: 'ltr' }, '<p>I love football</p>')],
        [L('احذف علامة ', 'Delete one '), h('code', { class: 'ltr' }, '>'), L(' واحدة وشاهد ماذا ينكسر، ثم أصلحها.', ' and see what breaks, then fix it.')],
      ].map(x => h('li', {}, x)))),
      h('div', { class: 'browser' }, h('div', { class: 'browser-bar' }, h('i'), h('i'), h('i'), h('span', {}, 'mazen.html')), body));
    const tabs = h('div', { class: 'tabs' }, [[L('عدّل البطاقة', 'Edit the card'), cardPane], [L('اكتب بحرّية', 'Free typing'), freePane]].map(([label, pane], k) => h('button', { class: 'tab' + (k ? '' : ' on'), type: 'button', onclick: e => {
      [...e.currentTarget.parentNode.children].forEach(t => t.classList.remove('on')); e.currentTarget.classList.add('on');
      cardPane.hidden = pane !== cardPane; freePane.hidden = pane !== freePane; Snd.play('click');
    } }, label)));
    root.append(tabs, cardPane, freePane, msg);
    apply();
    extras(root, ['arHtml']);
  } });

/* ===== 10 · the journey of a click ===== */
SCENES.push({ id: 'journey', star: true, name: ['رحلة الضغطة', 'The journey of a click'], mins: 5,
  notes: [
    ['دعه يكتب أي اسم موقع يحبه، ثم يضغط الخطوات واحدة واحدة ويقرأها بصوته.', 'Let him type any site name he likes, then press through the steps one by one, reading them aloud.'],
    ['بعد النهاية افتح خريطة الكابلات البحرية. أثرها قوي.', 'Afterwards open the submarine cable map. It lands well.'],
  ],
  render(root, ctx) {
    head(root, this, L('ماذا يحدث عندما تفتح موقعاً؟', 'What happens when you open a website?'), L('اكتب اسم أي موقع، ثم تابع رحلة طلبك خطوة بخطوة.', 'Type any site name, then follow your request step by step.'));
    const NODES = [['📱', 'متصفحك', 'Your browser', 'Browser'], ['📒', 'دليل العناوين', 'Address book', 'DNS'], ['🌊', 'الإنترنت', 'The internet', 'Internet'], ['🖥️', 'الخادم', 'The server', 'Server'], ['🗄️', 'قاعدة البيانات', 'The database', 'Database']];
    const STEPS = [
      [0, 1, '✉️', 'المتصفح لا يعرف أين يسكن {site}، فيسأل «دليل العناوين» DNS.', 'The browser does not know where {site} lives, so it asks DNS, the internet’s address book.'],
      [1, 0, '🔢', 'DNS يجيب: عنوانه الرقمي هو 203.0.113.7', 'DNS answers: its numeric address is 203.0.113.7'],
      [0, 2, '✉️', 'الطلب (Request) ينطلق عبر كابلات ألياف ضوئية، بعضها ممدود في قاع البحر.', 'The request sets off through fibre-optic cables, some laid on the sea floor.'],
      [2, 3, '✉️', 'وصل إلى الخادم (Server): حاسوب يعمل ليل نهار، ومهمته الرد على الطلبات.', 'It reaches the server: a computer that runs day and night, answering requests.'],
      [3, 4, '❓', 'الخادم يحتاج بيانات، فيسأل قاعدة البيانات (Database).', 'The server needs data, so it asks the database.'],
      [4, 3, '📋', 'قاعدة البيانات تعيد المعلومات المطلوبة.', 'The database returns the information.'],
      [3, 0, '📦', 'الخادم يرسل الرد (Response): ملفات HTML و CSS و JavaScript.', 'The server sends the response: HTML, CSS and JavaScript files.'],
      [0, 0, '🎉', 'المتصفح يستلم الملفات ويرسم الصفحة أمامك. وكل هذه الرحلة تتم في أقل من ثانية!', 'The browser receives the files and paints the page for you. The whole trip takes less than a second!'],
    ];
    let s = -1, busy = false;
    const url = h('input', { type: 'text', id: 'site-url', value: 'mazen.com', maxlength: 30, spellcheck: 'false', 'aria-label': 'URL' });
    const site = () => (url.value.trim() || 'mazen.com');
    const nodes = NODES.map(n => h('div', { class: 'node' }, h('div', { class: 'node-ico' }, n[0]), h('b', {}, L(n[1], n[2])), h('small', {}, n[3])));
    const packet = h('div', { class: 'packet', hidden: true }), jr = h('div', { class: 'journey' }, nodes, packet);
    const cap = h('div', { class: 'bubble cap' }, L('اضغط «انطلق» لتبدأ الرحلة.', 'Press Go to start the trip.')), msg = h('p', { class: 'say' });
    const page = h('div', { class: 'browser result', hidden: true });
    const quiz = h('div', { class: 'film-quiz', hidden: true }, h('p', { class: 'q-text' }, L('سؤال سريع: من يحوّل اسم الموقع إلى عنوان رقمي؟', 'Quick one: who turns the site name into a numeric address?')),
      options([['CSS', false], ['DNS', true], [L('الشاشة', 'The screen'), false]], (ok, el) => {
        if (ok) { say(msg, L('صحيح! DNS هو دليل هاتف الإنترنت.', 'Right! DNS is the internet’s phone book.'), 'ok'); ctx.done(el); }
        else say(msg, L('جرّب مرة أخرى. تذكّر «دليل العناوين».', 'Try again. Remember the “address book”.'), 'no');
      }));
    const moveTo = (k, instant) => {
      const a = nodes[k].firstChild.getBoundingClientRect(), b = jr.getBoundingClientRect();
      packet.style.transition = instant ? 'none' : '';
      packet.style.transform = `translate(${a.left + a.width / 2 - b.left}px,${a.top + a.height / 2 - b.top}px)`;
    };
    const btn = h('button', { class: 'btn', type: 'button', onclick: () => step() }, L('انطلق ▶', 'Go ▶'));
    async function step() {
      if (busy) return;
      if (s >= STEPS.length - 1) { s = -1; page.hidden = true; }
      busy = true; s++;
      const [from, to, ico, ar, en] = STEPS[s];
      packet.hidden = false; packet.textContent = ico; moveTo(from, true); void packet.offsetWidth;
      nodes.forEach((n, k) => n.classList.toggle('on', k === from));
      cap.textContent = L(ar, en).replace('{site}', site()); replay(cap, 'reveal'); Snd.play('whoosh');
      if (from !== to) {
        moveTo(to);
        await sleep(950); if (!ctx.alive) return;
        nodes.forEach((n, k) => n.classList.toggle('on', k === to)); Snd.play('pick');
      }
      if (s === STEPS.length - 1) {
        packet.hidden = true;
        page.replaceChildren(h('div', { class: 'browser-bar' }, h('i'), h('i'), h('i'), h('span', {}, 'https://' + site())),
          h('div', { class: 'result-body' }, h('b', {}, L('مرحباً بك في ', 'Welcome to ') + site()), h('span', {}, L('وصلت الصفحة سليمة ✓', 'The page arrived safely ✓'))));
        page.hidden = false; quiz.hidden = false; Snd.play('win'); FX.burst(...center(page), 40);
      }
      btn.textContent = s === STEPS.length - 1 ? L('أعد الرحلة ↺', 'Replay ↺') : L(`الخطوة التالية (${s + 2}/${STEPS.length}) ▶`, `Next step (${s + 2}/${STEPS.length}) ▶`);
      busy = false;
    }
    root.append(h('div', { class: 'urlbar' }, h('span', {}, 'https://'), url, btn), jr, cap, page, quiz, msg);
    extras(root, ['arSite', 'net5', 'cables', 'firstweb']);
  } });

/* ===== 11 · a website is a restaurant ===== */
SCENES.push({ id: 'restaurant', star: true, name: ['الموقع مطعم', 'A site is a restaurant'], mins: 5,
  notes: [
    ['اسأله عن مطعمه المفضل واستخدمه في التشبيه.', 'Ask about his favourite restaurant and use it for the analogy.'],
    ['اربطها بالدبلوم: الواجهة الأمامية، البنية التحتية وقواعد البيانات هي مواده القادمة.', 'Tie it to the diploma: front end, infrastructure and databases are his upcoming courses.'],
  ],
  render(root, ctx) {
    head(root, this, L('كل موقع يعمل مثل مطعم', 'Every website works like a restaurant'), L('وصّل كل جزء من المطعم بما يقابله في الموقع. اضغط واحداً من كل عمود.', 'Match each part of the restaurant to its twin in a website. Tap one from each column.'));
    const A = [['🪑', 'الصالة وقائمة الطعام', 'Dining room and menu', 'ما يراه الزبون ويتعامل معه', 'What the customer sees and touches'], ['👨‍🍳', 'المطبخ', 'The kitchen', 'تجهيز الطلبات بعيداً عن عين الزبون', 'Orders are prepared out of sight'], ['🧊', 'المخزن', 'The storeroom', 'كل المكوّنات محفوظة ومنظّمة', 'Every ingredient kept in order'], ['🤵', 'النادل', 'The waiter', 'ينقل الطلب إلى المطبخ ويعود بالطبق', 'Carries the order in and the dish back']];
    const B = [['Front-End', 'HTML · CSS · JavaScript'], ['Back-End', 'PHP'], ['Database', 'MySQL'], ['Request / Response', 'HTTP']];
    const WHY = [
      L('الواجهة الأمامية هي كل ما يراه المستخدم ويضغط عليه.', 'The front end is everything the user sees and clicks.'),
      L('الخلفية (Back-End) تجهّز الطلب في الخلف، والمستخدم لا يراها.', 'The back end prepares the order behind the scenes; the user never sees it.'),
      L('قاعدة البيانات تحفظ كل شيء منظّماً: المستخدمين، المنتجات، الطلبات.', 'The database keeps everything organised: users, products, orders.'),
      L('الطلب والرد يتنقلان بين الواجهة والخلفية، تماماً كالنادل.', 'Requests and responses travel between front and back, just like the waiter.'),
    ];
    let sa = null, sb = null, left = 4;
    const msg = h('p', { class: 'say' });
    const fin = h('div', { class: 'panel finale-note', hidden: true },
      h('p', {}, L('وأنت ستتعلم الثلاثة معاً. من يتقنها كلها يسمى ', 'And you will learn all three. Someone who masters them all is called a '), h('b', {}, 'Full-Stack Developer'), '.'),
      h('div', { class: 'row' }, [L('برمجة الواجهة الأمامية 1–3', 'Front End Programming 1–3'), L('برمجة البنية التحتية 1–3', 'Infrastructure Programming 1–3'), L('مبادئ قواعد البيانات', 'Database Principles'), L('تطوير Web API', 'Web API Development')].map(c => h('span', { class: 'chip' }, c))));
    const check = () => {
      if (!sa || !sb) return;
      const a = sa, b = sb; sa = sb = null;
      a.classList.remove('sel'); b.classList.remove('sel');
      if (a.dataset.k === b.dataset.k) {
        [a, b].forEach(e => e.classList.add('lock', 'k' + a.dataset.k)); Snd.play('good'); FX.burst(...center(b), 14);
        say(msg, WHY[+a.dataset.k], 'ok');
        if (!--left) { fin.hidden = false; Snd.play('win'); ctx.done(b); }
      } else { replay(a, 'shake'); replay(b, 'shake'); Snd.play('bad'); say(msg, L('ليس هذا. فكّر: من يقوم بالعمل نفسه؟', 'Not that one. Think: who does the same job?'), 'no'); }
    };
    const item = (k, side, kids) => h('button', { class: 'm-item', type: 'button', 'data-k': k, onclick: e => {
      const el = e.currentTarget, cur = side ? sb : sa;
      if (cur) cur.classList.remove('sel');
      el.classList.add('sel'); side ? (sb = el) : (sa = el); Snd.play('click'); check();
    } }, kids);
    root.append(h('div', { class: 'match' },
      h('div', { class: 'match-col' }, A.map((a, k) => item(k, 0, [h('i', {}, a[0]), h('span', {}, h('b', {}, L(a[1], a[2])), h('small', {}, L(a[3], a[4])))]))),
      h('div', { class: 'match-col' }, shuffle(B.map((b, k) => [b, k])).map(([b, k]) => item(k, 1, [h('span', {}, h('b', { class: 'ltr' }, b[0]), h('small', { class: 'ltr' }, b[1]))])))),
      msg, fin);
    extras(root, ['arFB']);
  } });

/* ===== 12 · HTML, CSS, JavaScript ===== */
SCENES.push({ id: 'trio', star: true, name: ['الهيكل، الشكل، الحياة', 'Structure, style, life'], mins: 5,
  notes: [
    ['اطلب منه أن يضغط «أضف إلى السلة» قبل تشغيل JavaScript. الزر لن يستجيب، وهذا هو الدرس.', 'Have him press “Add to cart” before switching JavaScript on. Nothing happens, and that is the lesson.'],
    ['لحظة تشغيل CSS هي الأجمل. دعه يشغّلها ويطفئها أكثر من مرة.', 'Switching CSS on is the best moment. Let him flip it on and off a few times.'],
  ],
  render(root, ctx) {
    head(root, this, L('ثلاث لغات تبني كل موقع رأيته', 'Three languages build every site you have ever seen'), L('شغّل المفاتيح واحداً واحداً. بعد كل مفتاح اضغط «أضف إلى السلة» وراقب المتجر.', 'Flip the switches one at a time. After each one, press “Add to cart” and watch the shop.'));
    const st = { css: false, js: false };
    let count = 0;
    const msg = h('p', { class: 'say' }), cartN = h('b', {}, '0'), cart = h('span', { class: 'cart' }, '🛒 ', cartN);
    const buy = h('button', { class: 'buy', type: 'button', onclick: e => {
      if (!st.js) { replay(buy, 'shake'); Snd.play('bad'); say(msg, L('ضغطت… ولا شيء يحدث. الزر موجود (HTML) لكنه بلا حياة، لأن JavaScript مطفأة.', 'You pressed… and nothing happens. The button exists (HTML) but it is lifeless, because JavaScript is off.'), 'no'); return; }
      cartN.textContent = ++count; replay(cart, 'bounce'); Snd.play('good');
      const [x, y] = center(buy), [cx, cy] = center(cart); floatEmoji(x, y, '🌴', cx - x, cy - y);
      if (st.css) { say(msg, L('الصفحة اكتملت: HTML للمحتوى، CSS للشكل، JavaScript للحياة.', 'The page is complete: HTML for content, CSS for looks, JavaScript for life.'), 'ok'); ctx.done(buy); }
      else say(msg, L('الزر يعمل الآن! لكن الصفحة ما زالت بلا شكل. شغّل CSS.', 'The button works now! But the page still has no style. Switch CSS on.'), 'gold');
    } }, L('أضف إلى السلة', 'Add to cart'));
    const shop = h('div', { class: 'shop' },
      h('div', { class: 'shop-bar' }, h('span', { class: 'shop-logo' }, L('🌴 تمور القصيم', '🌴 Qassim Dates')), cart),
      h('div', { class: 'prod' }, h('div', { class: 'prod-img' }, '🌴'), h('h2', {}, L('تمر سكّري فاخر', 'Premium Sukkari dates')), h('p', {}, L('علبة 1 كجم · من مزارع القصيم', '1 kg box · from Qassim farms')), h('div', { class: 'price' }, L('45 ر.س', 'SAR 45')), buy));
    const sw = (id, name, color, ar, en) => h('button', { class: 'switch' + (id === 'html' ? ' on' : ''), type: 'button', style: '--c:' + color, 'aria-pressed': id === 'html' ? 'true' : 'false', onclick: e => {
      if (id === 'html') { say(msg, L('HTML لا تُطفأ: بدونها لا توجد صفحة أصلاً.', 'HTML cannot be switched off: without it there is no page at all.'), 'gold'); return; }
      st[id] = !st[id]; e.currentTarget.classList.toggle('on', st[id]); e.currentTarget.setAttribute('aria-pressed', st[id]);
      shop.classList.toggle(id + '-on', st[id]); Snd.play(st[id] ? 'good' : 'click');
      if (id === 'css' && st.css) FX.burst(...center(shop), 36);
      msg.textContent = '';
    } }, h('span', { class: 'knob' }), h('span', {}, h('b', {}, name), h('small', {}, L(ar, en))));
    root.append(h('div', { class: 'trio' },
      h('div', { class: 'switches' },
        sw('html', 'HTML', '#ff7d92', '🦴 الهيكل: العناوين، النصوص، الأزرار', '🦴 Structure: headings, text, buttons'),
        sw('css', 'CSS', '#86bdff', '🎨 الشكل: الألوان، الخطوط، الترتيب', '🎨 Style: colours, fonts, layout'),
        sw('js', 'JavaScript', '#ffc65c', '⚡ الحياة: ماذا يحدث عند الضغط', '⚡ Life: what happens when you click')),
      shop), msg);
  } });
