/* ===== the simulated computer =====
   Mazen has no computer yet, so the lecture carries one: a desktop with a taskbar and a Start menu,
   and inside it Settings, File Explorer, Notepad and VS Code. Everything works by tapping.
   Like a real desktop: one tap selects an icon, a second tap opens it. */
const SIM = { cpu: 'Intel(R) Core(TM) i5-1235U', ram: 8, disk: 237, free: 142 };
const HOME = ['Users', 'Mazen'];
const FICON = { html: '🌐', htm: '🌐', md: '📝', jpg: '🖼️', png: '🖼️', mp4: '🎬', mp3: '🎵', exe: '⚙️' };
const isDir = v => !!v && typeof v === 'object';
const extOf = name => { const d = name.lastIndexOf('.'); return d > 0 ? name.slice(d + 1).toLowerCase() : ''; };
/* an English label with its Arabic meaning beside it (Arabic mode only) */
const bi = (en, ar) => [h('span', {}, en), S.lang === 'ar' && ar ? h('small', { dir: 'rtl' }, ar) : null];

function simWin(icon, title, body, close) {
  return h('div', { class: 'win' },
    h('div', { class: 'win-bar' }, h('span', {}, icon + ' ' + title), h('button', { class: 'win-x', type: 'button', 'aria-label': 'Close', onclick: close }, '✕')),
    h('div', { class: 'win-body' }, body));
}

/* The desktop. o.apps = [{ id, icon, en, ar, desk, bar, make(pc) → window body }]; o.desk() → extra desktop icons [{ icon, name, open }].
   One window shows at a time: opening another covers it, closing brings the last one back. */
function simPC(o) {
  const wins = [], view = h('div', { class: 'pc-view' }), bar = h('div', { class: 'pc-bar' }), start = h('div', { class: 'pc-start', hidden: true });
  const hhmm = new Date().toTimeString().slice(0, 5);
  let picked = null;
  const icon = (key, kids, open) => h('button', { class: 'fico' + (picked === key ? ' sel' : ''), type: 'button', onclick: () => {
    if (picked !== key) { picked = key; Snd.play('click'); paint(); return; }
    picked = null; open();
  } }, kids);
  const isOpen = id => wins.some(w => w.id === id);
  const paint = () => {
    const top = wins[wins.length - 1];
    start.hidden = true;
    view.replaceChildren(top ? top.el : h('div', { class: 'pc-desk' },
      o.apps.filter(a => a.desk).map(a => icon(a.id, [h('i', {}, a.icon), bi(a.en, a.ar)], () => pc.run(a.id))),
      (o.desk ? o.desk() : []).map(d => icon('f:' + d.name, [h('i', {}, d.icon), h('span', {}, d.name)], d.open))));
    bar.replaceChildren(
      h('button', { type: 'button', title: 'Start', 'aria-label': 'Start', onclick: () => { start.hidden = !start.hidden; Snd.play('click'); } }, '🪟'),
      ...o.apps.filter(a => a.bar || isOpen(a.id)).map(a => h('button', { class: isOpen(a.id) ? 'on' : '', type: 'button', title: a.en, 'aria-label': a.en, onclick: () => pc.run(a.id) }, a.icon)),
      h('span', { class: 'pc-clock' }, hhmm));
  };
  const drop = id => { const i = wins.findIndex(w => w.id === id); if (i >= 0) wins.splice(i, 1); };
  const pc = {
    el: h('div', { class: 'simpc' }, view, start, bar),
    paint,
    win(id, ic, title, body) { drop(id); wins.push({ id, el: simWin(ic, title, body, () => { Snd.play('click'); drop(id); paint(); }) }); paint(); },
    run(id) {
      Snd.play('pick');
      const w = wins.find(x => x.id === id), a = o.apps.find(x => x.id === id);
      if (w) { drop(id); wins.push(w); paint(); } else pc.win(id, a.icon, a.en, a.make(pc));
    },
  };
  start.append(h('b', {}, bi('Pinned', 'البرامج المثبّتة')), h('div', { class: 'files' }, o.apps.map(a => h('button', { class: 'fico', type: 'button', onclick: () => pc.run(a.id) }, h('i', {}, a.icon), bi(a.en, a.ar)))));
  paint();
  return pc;
}

/* programs that are there to be found and closed again */
const simNote = (ar, en) => () => h('p', { class: 'win-note' }, L(ar, en));
const SIM_EXTRA = () => [
  { id: 'chrome', icon: '🌐', en: 'Chrome', ar: 'متصفح', desk: true, bar: true, make: simNote('هذا متصفح الإنترنت. لا نحتاجه في هذه المهمة: أغلقه من علامة ✕.', 'This is the web browser. We do not need it for this task: close it with the ✕.') },
  { id: 'calc', icon: '🧮', en: 'Calculator', ar: 'الآلة الحاسبة', make: simNote('هذه الآلة الحاسبة. ليست ما نبحث عنه: أغلقها من علامة ✕.', 'This is the calculator. Not what we are looking for: close it with the ✕.') },
];

/* Opening a file: the extension decides which program gets it. f = { pc, msg, edit, changed(name), opened(name, text) } */
function simOpenFile(f, dir, name, path) {
  const text = typeof dir[name] === 'string' ? dir[name] : '', ext = extOf(name);
  if (ext === 'html' || ext === 'htm') f.pc.win('view', '🌐', name + ' · Chrome', fakeBrowser('file:///C:/' + path.concat(name).join('/'), miniPage(text)));
  else if (ext === 'txt' || ext === 'md') {
    const state = h('span', { class: 'fx-state' });
    const ta = h('textarea', { spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off', autocomplete: 'off', readonly: !f.edit, 'aria-label': name, oninput: () => { state.textContent = L('● لم يُحفظ', '● Not saved'); } });
    const keep = () => { dir[name] = ta.value; Snd.play('good'); state.textContent = L('✓ حُفظ', '✓ Saved'); if (f.changed) f.changed(name); };
    ta.value = text;
    ta.addEventListener('keydown', e => { if (isSave(e)) { e.preventDefault(); if (f.edit) keep(); } });
    f.pc.win('view', '📝', name + ' · Notepad', h('div', { class: 'npad' },
      f.edit && h('div', { class: 'fx-row' }, h('button', { class: 'fx-btn', type: 'button', onclick: keep }, '💾 Save · Ctrl+S', S.lang === 'ar' && h('small', { dir: 'rtl' }, ' احفظ')), state), ta));
  } else {
    Snd.play('bad');
    if (!ext) say(f.msg, L('هذا الملف بلا امتداد، فلا يعرف الجهاز أيّ برنامج يفتحه.', 'This file has no extension, so the computer does not know which program opens it.'), 'no');
    else { say(f.msg, L('لا يوجد في هذا الجهاز الصغير برنامج يفتح الملفات التي امتدادها ', 'This small computer has no program that opens files ending in '), 'no'); f.msg.append(h('code', { class: 'kb' }, '.' + ext)); }
    return;
  }
  if (f.opened) f.opened(name, text);
}

/* File Explorer. f = { pc, msg, tree (drive C), at (start path), edit, thisPC, changed(name), opened(name, text), nav(path, atPC) } */
function simFiles(f) {
  let cur = f.at.slice(), atPC = false, sel = null, naming = null, keptAt = -1e9;
  const here = () => cur.reduce((n, k) => n[k], f.tree);
  const goTo = (path, pcView) => { cur = path; atPC = !!pcView; sel = naming = null; Snd.play('click'); paint(); if (f.nav) f.nav(cur, atPC); };
  const add = folder => {
    const dir = here();
    let name = folder ? 'New folder' : 'New Text Document.txt', n = 2;
    while (name in dir) name = folder ? `New folder (${n++})` : `New Text Document (${n++}).txt`;
    dir[name] = folder ? {} : '';
    sel = naming = name; Snd.play('pick'); paint();
    if (f.changed) f.changed();
  };
  /* A tap anywhere else keeps the typed name, as on a real computer. This cannot wait for the box's blur: on an iPhone
     a tap on a button (New, ✕ …) leaves the focus in the box, so the blur never came and the name was lost. */
  const keepName = e => {
    const inp = list.querySelector('.fx-name');
    if (!naming || !inp) { document.removeEventListener('pointerdown', keepName, true); return; }
    if (e.target === inp) return;
    const inList = list.contains(e.target);
    rename(naming, inp.value);
    if (inList) keptAt = performance.now();   // that tap only keeps the name: on a touch screen its click lands on the new icon, and must not select or open it
  };
  const rename = (old, val) => {
    if (naming !== old) return;
    naming = null;
    document.removeEventListener('pointerdown', keepName, true);
    const dir = here();
    let name = val.trim() || old;
    if (/[\\/:*?"<>|]/.test(name)) {
      say(f.msg, L('ويندوز لا يقبل هذه الرموز في الأسماء: ', 'Windows does not allow these characters in names: '), 'no'); f.msg.append(h('code', { class: 'kb' }, '\\ / : * ? " < > |'));
      name = old;
    } else if (Object.keys(dir).some(k => k !== old && k.toLowerCase() === name.toLowerCase())) {
      say(f.msg, L('يوجد هنا عنصر بهذا الاسم. اختر اسماً آخر.', 'Something here already has that name. Choose another.'), 'no');
      name = old;
    }
    const kept = name === old && val.trim() !== old;      // a refused name: its message stays on screen
    if (name !== old) { dir[name] = dir[old]; delete dir[old]; }
    sel = null; paint();     // nothing stays selected, so «حدّده» is one tap and «بضغطتين» opens it (a selected icon opens on the next tap)
    if (f.changed && !kept) f.changed(name);
  };

  const up = h('button', { class: 'fx-btn', type: 'button', title: 'Up', onclick: () => (cur.length ? goTo(cur.slice(0, -1)) : goTo([], true)) }, '⬆');
  const addr = h('div', { class: 'fx-addr' });
  const PLACES = [['🖥️', 'Desktop'], ['📄', 'Documents'], ['⬇️', 'Downloads']];
  const quick = h('div', { class: 'fx-row fx-quick' },
    PLACES.map(p => h('button', { class: 'fx-btn', type: 'button', 'data-p': p[1], onclick: () => goTo(HOME.concat(p[1])) }, p[0] + ' ', bi(p[1], DIR_AR[p[1]]))),
    f.thisPC && h('button', { class: 'fx-btn', type: 'button', 'data-p': 'pc', onclick: () => goTo([], true) }, '💻 ', bi('This PC', 'هذا الكمبيوتر')));
  const menu = h('div', { class: 'fx-menu', hidden: true },
    h('button', { type: 'button', onclick: () => add(true) }, '📁 ', bi('Folder', 'مجلد')),
    h('button', { type: 'button', onclick: () => add(false) }, '📄 ', bi('Text Document', 'ملف نصي')));
  const btnRen = h('button', { class: 'fx-btn', type: 'button', onclick: () => { naming = sel; paint(); } }, '✏️ ', bi('Rename', 'غيّر الاسم'));
  const btnDel = h('button', { class: 'fx-btn', type: 'button', onclick: () => { delete here()[sel]; sel = null; Snd.play('click'); paint(); if (f.changed) f.changed(); } }, '🗑 ', bi('Delete', 'احذف'));
  const tools = h('div', { class: 'fx-row' }, h('span', { class: 'fx-new' }, h('button', { class: 'fx-btn', type: 'button', onclick: () => { menu.hidden = !menu.hidden; Snd.play('click'); } }, '➕ ', bi('New', 'جديد'), ' ▾'), menu), btnRen, btnDel);
  const list = h('div', { class: 'files' });

  const item = (name, v) => {
    const pic = h('i', {}, isDir(v) ? '📁' : FICON[extOf(name)] || '📄');
    if (naming === name) {
      const inp = h('input', { class: 'fx-name', type: 'text', value: name, dir: 'ltr', spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off', autocomplete: 'off', enterkeyhint: 'done', maxlength: 40, 'aria-label': 'Name',
        onkeydown: e => { if (e.key === 'Enter') rename(name, inp.value); else if (e.key === 'Escape') rename(name, name); }, onblur: () => rename(name, inp.value) });
      return h('div', { class: 'fico sel' }, pic, inp);
    }
    return h('button', { class: 'fico' + (sel === name ? ' sel' : ''), type: 'button', onclick: () => {
      if (performance.now() - keptAt < 700) { keptAt = -1e9; return; }   // the click of the tap that kept a name (once)
      if (sel !== name) { sel = name; Snd.play('click'); paint(); return; }
      if (isDir(v)) goTo(cur.concat(name));
      else { sel = null; paint(); Snd.play('pick'); simOpenFile(f, here(), name, cur); }   // after the window closes, one tap selects it again (not reopens it)
    } }, pic, h('span', {}, name), S.lang === 'ar' && isDir(v) && DIR_AR[name] && h('small', {}, DIR_AR[name]));
  };
  const drive = () => h('button', { class: 'drive' + (sel === 'C:' ? ' sel' : ''), type: 'button', onclick: () => { if (sel !== 'C:') { sel = 'C:'; Snd.play('click'); paint(); } else goTo([]); } },
    h('i', {}, '💽'), h('span', {}, h('b', {}, bi('Local Disk (C:)', 'القرص المحلي')), h('span', { class: 'dbar' }, h('i', { style: `width:${(1 - SIM.free / SIM.disk) * 100}%` })),
      h('span', {}, `${SIM.free} GB free of ${SIM.disk} GB`), S.lang === 'ar' && h('small', { dir: 'rtl' }, `الفارغ ${SIM.free} من أصل ${SIM.disk} جيجابايت`)));
  function paint() {
    const dir = atPC ? null : here();
    menu.hidden = true;
    up.disabled = atPC || (!cur.length && !f.thisPC);
    addr.textContent = atPC ? 'This PC' : 'C:\\' + cur.join('\\');
    quick.querySelectorAll('button').forEach(b => b.classList.toggle('on', atPC ? b.dataset.p === 'pc' : cur.join('/') === HOME.concat(b.dataset.p).join('/')));
    tools.hidden = !f.edit || atPC;
    btnRen.disabled = btnDel.disabled = !sel || !!naming;
    if (atPC) list.replaceChildren(h('b', { class: 'fx-sec' }, bi('Devices and drives', 'الأجهزة ومحركات الأقراص')), drive());
    else {
      const names = Object.keys(dir).sort((a, b) => isDir(dir[b]) - isDir(dir[a]) || a.localeCompare(b, 'en', { numeric: true }));
      list.replaceChildren(...(names.length ? names.map(n => item(n, dir[n])) : [h('span', { class: 'fx-sec' }, bi('This folder is empty.', 'هذا المجلد فارغ.'))]));
    }
    const inp = list.querySelector('.fx-name');
    if (inp) { document.addEventListener('pointerdown', keepName, true); inp.focus(); inp.select(); }
  }
  paint();
  return h('div', { class: 'fx' }, h('div', { class: 'fx-row' }, up, addr), quick, tools, list);
}

/* Settings. on(page) runs when he reaches 'about' or 'storage' */
function simSettings(msg, on) {
  const CATS = [['🖥️', 'System', 'النظام'], ['🔵', 'Bluetooth & devices', 'البلوتوث والأجهزة'], ['🌐', 'Network & internet', 'الشبكة والإنترنت'], ['🎨', 'Personalization', 'التخصيص'], ['🧩', 'Apps', 'التطبيقات'], ['👤', 'Accounts', 'الحسابات'], ['🕒', 'Time & language', 'الوقت واللغة']];
  const SYS = [['🖥️', 'Display', 'الشاشة'], ['🔊', 'Sound', 'الصوت'], ['🔔', 'Notifications', 'الإشعارات'], ['🔋', 'Power & battery', 'الطاقة والبطارية'], ['💽', 'Storage', 'التخزين'], ['ℹ️', 'About', 'حول الجهاز']];
  const body = h('div', { class: 'set' });
  const miss = () => { Snd.play('bad'); say(msg, L('ليس هنا. اقرأ المهمة مرة ثانية.', 'Not here. Read the mission again.'), 'no'); };
  const row = (it, to) => h('button', { class: 'set-item', type: 'button', onclick: to ? () => { Snd.play('click'); show(to); } : miss }, h('i', {}, it[0]), bi(it[1], it[2]));
  const crumb = (...parts) => h('div', { class: 'set-crumb' }, parts.map((p, i) => [i ? ' › ' : '', i < parts.length - 1 ? h('button', { type: 'button', onclick: () => { Snd.play('click'); show(p[1]); } }, p[0]) : h('span', {}, p[0])]));
  const spec = rows => h('div', { class: 'spec' }, rows.map(r => [h('span', {}, bi(r[0], r[1])), h('b', {}, r[2])]));
  const TOP = ['Settings', 'home'], MID = ['System', 'system'];
  function show(page) {
    if (page === 'home') body.replaceChildren(crumb(TOP), ...CATS.map((c, i) => row(c, i ? null : 'system')));
    else if (page === 'system') body.replaceChildren(crumb(TOP, MID), ...SYS.map(s => row(s, s[1] === 'Storage' ? 'storage' : s[1] === 'About' ? 'about' : null)));
    else if (page === 'about') body.replaceChildren(crumb(TOP, MID, ['About']),
      h('b', { class: 'fx-sec' }, bi('Device specifications', 'مواصفات الجهاز')),
      spec([['Device name', 'اسم الجهاز', 'MAZEN-PC'], ['Processor', 'المعالج', SIM.cpu + '   1.30 GHz'], ['Installed RAM', 'الذاكرة المثبّتة', SIM.ram.toFixed(2) + ' GB'], ['System type', 'نوع النظام', '64-bit operating system']]),
      h('b', { class: 'fx-sec' }, bi('Windows specifications', 'مواصفات ويندوز')),
      spec([['Edition', 'الإصدار', 'Windows 11 Home']]));
    else body.replaceChildren(crumb(TOP, MID, ['Storage']),
      spec([['Local Disk (C:)', 'القرص المحلي', SIM.disk + ' GB']]),
      h('span', { class: 'dbar' }, h('i', { style: `width:${(1 - SIM.free / SIM.disk) * 100}%` })),
      h('span', {}, `${SIM.disk - SIM.free} GB used · ${SIM.free} GB free`, S.lang === 'ar' && h('small', { dir: 'rtl' }, ` المستخدم ${SIM.disk - SIM.free} · الفارغ ${SIM.free} جيجابايت`)));
    if (page === 'about' || page === 'storage') on(page);
  }
  show('home');
  return body;
}

/* VS Code with one folder. c = { msg, files: { name: saved text }, on(event, fileName) }; events: folder, ext, live, dirty, save */
function simCode(c) {
  const EXTS = [['📡', 'Live Server', 'Ritwick Dey', 'يفتح صفحتك في المتصفح ويحدّثها عند كل حفظ', 'Opens your page in the browser and refreshes it on every save'], ['✨', 'Prettier', 'Prettier', 'يرتّب شكل الكود', 'Tidies how the code looks'], ['🌍', 'Arabic Language Pack', 'Microsoft', 'يجعل واجهة VS Code بالعربية', 'Puts the VS Code interface in Arabic']];
  const st = { folder: false, picking: false, pick: null, side: 'files', ext: 0, file: null, live: false, open: true, ctxm: false };
  const buf = Object.assign({}, c.files);
  const no = (ar, en) => { Snd.play('bad'); say(c.msg, L(ar, en), 'no'); };
  const fileMenu = h('div', { class: 'fx-menu', hidden: true }), menuBar = h('div', { class: 'vsc-menu' }), act = h('div', { class: 'vsc-act' }), side = h('div', { class: 'vsc-side' }), ed = h('div', { class: 'vsc-ed' }), status = h('div', { class: 'vsc-status' });
  const tab = h('div', { class: 'vsc-tab' });
  const ta = h('textarea', { spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off', autocomplete: 'off', 'aria-label': 'editor', oninput: () => { buf[st.file] = ta.value; paintTab(); c.on('dirty', st.file); } });
  const q = h('input', { class: 'vsc-q', type: 'text', dir: 'ltr', placeholder: 'Search Extensions', 'aria-label': 'Search Extensions', oninput: () => paintExt() }), extList = h('div', { class: 'vsc-exts' });
  const paintTab = () => tab.replaceChildren(st.file + ' ', h('b', { class: buf[st.file] !== c.files[st.file] ? 'warn' : '' }, buf[st.file] !== c.files[st.file] ? '●' : '✕'));
  const doSave = () => {
    if (!st.file) return;
    if (buf[st.file] === c.files[st.file]) { no('لا يوجد تغيير لتحفظه. غيّر النص أولاً.', 'There is nothing new to save. Change the text first.'); return; }
    c.files[st.file] = buf[st.file]; Snd.play('good'); paintTab(); c.on('save', st.file);
  };
  const openFolder = () => { st.picking = true; st.pick = null; Snd.play('click'); paint(); };
  const openFile = name => { st.file = name; st.ctxm = false; ta.value = buf[name]; Snd.play('click'); paint(); };
  const goLive = () => {
    if (st.live) return;
    if (st.file !== 'hello.html') { no('افتح hello.html أولاً من قائمة الملفات على اليسار.', 'Open hello.html first, from the file list on the left.'); return; }
    st.live = true; st.ctxm = false; Snd.play('win'); paint(); c.on('live');
  };
  const install = e => {
    if (e[1] !== 'Live Server') { no('لا نحتاج هذه الإضافة اليوم. نبحث عن Live Server.', 'We do not need that extension today. We are looking for Live Server.'); return; }
    if (st.ext) return;
    st.ext = 1; Snd.play('pick'); paintExt();
    setTimeout(() => { st.ext = 2; paint(); c.on('ext'); }, 900);
  };
  function paintExt() {
    const word = q.value.trim().toLowerCase();
    extList.replaceChildren(...EXTS.filter(e => e[1].toLowerCase().includes(word)).map(e => {
      const mine = e[1] === 'Live Server';
      return h('div', { class: 'vsc-ext' }, h('div', { class: 'vsc-ext-top' }, h('b', {}, e[0] + ' ' + e[1]),
        h('button', { class: 'vsc-blue', type: 'button', disabled: mine && st.ext > 0, onclick: () => install(e) }, mine && st.ext === 1 ? 'Installing…' : mine && st.ext === 2 ? '✓ Installed' : 'Install')),
        h('small', {}, e[2]), h('small', { dir: 'auto' }, L(e[3], e[4])));
    }));
  }
  const fileRow = (name, inside) => h('button', { class: 'vsc-file' + (inside ? ' in' : '') + (st.file === name ? ' on' : ''), type: 'button', onclick: () => openFile(name),
    oncontextmenu: e => { e.preventDefault(); if (name === 'hello.html' && st.ext === 2) { st.ctxm = true; paint(); } } }, (FICON[extOf(name)] || '📄') + ' ' + name);
  const dirRow = (name, on) => h('button', { class: 'vsc-file', type: 'button', onclick: () => { if (name === 'phase1') { st.open = !st.open; paint(); } Snd.play('click'); } }, (on ? '▾ ' : '▸ ') + name);
  function paint() {
    fileMenu.hidden = true;
    act.replaceChildren(...[['files', '📄', 'Explorer'], ['ext', '🧩', 'Extensions']].map(a => h('button', { class: st.side === a[0] ? 'on' : '', type: 'button', title: a[2], 'aria-label': a[2], onclick: () => { st.side = a[0]; Snd.play('click'); paint(); } }, a[1])));
    if (st.side === 'ext') { side.replaceChildren(h('h4', {}, bi('Extensions', 'الإضافات')), q, extList); paintExt(); }
    else if (!st.folder) side.replaceChildren(h('h4', {}, 'Explorer'), h('small', {}, 'No folder opened'), h('button', { class: 'vsc-blue', type: 'button', onclick: openFolder }, 'Open Folder'));
    else side.replaceChildren(h('h4', {}, 'mazen-code'), dirRow('phase1', st.open), ...(st.open ? [fileRow('hello.html', true)] : []),
      ...(st.ctxm ? [h('button', { class: 'vsc-ctx', type: 'button', onclick: goLive }, 'Open with Live Server')] : []),
      dirRow('images'), dirRow('site'), fileRow('bug-jar.md'), fileRow('notes.md'));
    if (st.picking) ed.replaceChildren(h('div', { class: 'vsc-welcome' }, h('b', {}, bi('Open Folder · Desktop', 'اختر مجلداً من سطح المكتب')),
      ['games', 'mazen-code', 'old-photos'].map(n => h('button', { class: 'vsc-file' + (st.pick === n ? ' on' : ''), type: 'button', onclick: () => { st.pick = n; Snd.play('click'); paint(); } }, '📁 ' + n)),
      h('button', { class: 'vsc-blue', type: 'button', disabled: !st.pick, onclick: () => {
        if (st.pick !== 'mazen-code') { no('ليس هذا المجلد. ورشتك اسمها mazen-code.', 'Not that folder. Your workshop is called mazen-code.'); return; }
        st.folder = true; st.picking = false; st.side = 'files'; Snd.play('good'); paint(); c.on('folder');
      } }, 'Select Folder')));
    else if (st.file) { paintTab(); ed.replaceChildren(h('div', { class: 'vsc-tabs' }, tab), ta); }
    else ed.replaceChildren(h('div', { class: 'vsc-welcome' }, h('b', { class: 'vsc-logo' }, 'Visual Studio Code'),
      st.folder ? h('small', {}, bi('Pick a file on the left.', 'اختر ملفاً من القائمة على اليسار.')) : h('button', { class: 'vsc-blue', type: 'button', onclick: openFolder }, '📂 ', bi('Open Folder…', 'افتح مجلداً'))));
    status.replaceChildren(h('span', {}, st.file ? 'UTF-8 · ' + (extOf(st.file) === 'html' ? 'HTML' : 'Markdown') : ''),
      ...(st.ext === 2 ? [h('button', { type: 'button', onclick: goLive }, st.live ? '⊘ Port : 5500' : '📡 Go Live')] : []));
  }
  fileMenu.append(h('button', { type: 'button', onclick: openFolder }, bi('Open Folder…', 'افتح مجلداً')), h('button', { type: 'button', onclick: () => { fileMenu.hidden = true; doSave(); } }, bi('Save   Ctrl+S', 'احفظ')));
  menuBar.append(h('button', { type: 'button', onclick: () => { fileMenu.hidden = !fileMenu.hidden; Snd.play('click'); } }, 'File'), h('span', {}, 'Edit'), h('span', {}, 'View'), h('span', {}, 'Help'), fileMenu);
  paint();
  return { el: h('div', { class: 'vsc' }, menuBar, h('div', { class: 'vsc-main' }, act, side, ed), status), save: doSave };
}
