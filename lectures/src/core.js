/* ===== core: state, helpers, sound, effects, sky, navigation ===== */
const $ = (s, r = document) => r.querySelector(s);
/* per-lesson settings: a later lesson defines LESSON before this file (see build.py); these defaults are lesson 1.
   pts = where the star stations sit in the constellation, skip = points with no line from the one before, extra = extra lines */
const CFG = Object.assign({
  key: 'mazen-journey-v1', brand: ['رحلة مازن', "Mazen's Journey"],
  fresh: { mood0: null, mood1: null, persona: null, app: null, quiz: null },
  pts: [[32, 8], [23, 19], [14, 30], [23, 41], [32, 52], [41, 56], [44.6, 46], [48.2, 36], [51.8, 26], [55.4, 16], [59, 6], [68, 8], [77, 19], [86, 30], [77, 41], [68, 52]],
  skip: [5, 11], extra: [],
}, typeof LESSON === 'undefined' ? null : LESSON);
const FRESH = () => JSON.parse(JSON.stringify(CFG.fresh));
const KEY = CFG.key;
const S = Object.assign(
  { lang: 'ar', i: 0, done: {}, sound: true }, FRESH(),
  (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const L = (ar, en) => (S.lang === 'ar' ? ar : en);
const NAME = () => L('مازن', 'Mazen');
const SCENES = [];
const STARS = () => SCENES.filter(s => s.star);
const starCount = () => STARS().filter(s => S.done[s.id]).length;
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* On the website every station is its own page (01.html, 02.html …, made by build.py) and <html data-page="N"> says which.
   The single-file copy has no data-page and keeps every station in one page. */
const PAGE = +document.documentElement.dataset.page || 0;
const pageUrl = i => String(i + 1).padStart(2, '0') + '.html';

const sleep = ms => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
function replay(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
function say(el, text, kind) { el.textContent = text; el.className = 'say ' + (kind || ''); replay(el, 'in'); }

function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs || {}) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k === 'style') e.style.cssText = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat(Infinity).filter(k => k != null && k !== false).map(k => (k instanceof Node ? k : String(k))));
  return e;
}

const ICON = {
  sound: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  mute: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9.5l4 5M21 9.5l-4 5"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="M4 17l5-9 6 6 5-9"/><circle cx="4" cy="17" r="1.4"/><circle cx="9" cy="8" r="1.4"/><circle cx="15" cy="14" r="1.4"/><circle cx="20" cy="5" r="1.4"/></svg>',
  notes: '<svg viewBox="0 0 24 24"><path d="M6 4h12v16H6zM9 9h6M9 13h6M9 17h3"/></svg>',
};

/* ---------- sound (synthesized, no files) ---------- */
const Snd = (() => {
  let ac;
  const SEQ = {
    click: [[420, 0, .05, 'triangle', .035]],
    pick: [[660, 0, .09, 'sine', .05]],
    step: [[520, 0, .04, 'square', .018]],
    good: [[660, 0, .12], [880, .09, .14], [1320, .18, .22]],
    bad: [[196, 0, .16, 'triangle', .05], [156, .11, .24, 'triangle', .05]],
    star: [[1047, 0, .1], [1319, .07, .1], [1568, .14, .1], [2093, .21, .3]],
    win: [[523, 0, .14], [659, .12, .14], [784, .24, .14], [1047, .36, .3], [1319, .5, .45]],
    whoosh: [[320, 0, .22, 'sine', .03, 90]],
  };
  function tone(f, t, len, type, vol, f2) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol || .05, t + .012);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + len + .03);
  }
  return {
    play(name) {
      if (!S.sound) return;
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        if (ac.state === 'suspended') ac.resume();
        const t = ac.currentTime + .005;
        (SEQ[name] || []).forEach(n => tone(n[0], t + n[1], n[2], n[3], n[4], n[5]));
      } catch (e) {}
    },
  };
})();

/* ---------- overlay effects: star bursts and confetti ---------- */
const FX = (() => {
  const c = $('#fx'), g = c.getContext('2d');
  let P = [], running = false, W = 0, H = 0;
  const COLORS = ['#ffc65c', '#fff3cf', '#4fd8c4', '#86bdff', '#ff7d92', '#b9a2ff'];
  function size() { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); }
  addEventListener('resize', size); size();
  function spark(s) { g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(0, 0, s, 0); g.quadraticCurveTo(0, 0, 0, s); g.quadraticCurveTo(0, 0, -s, 0); g.quadraticCurveTo(0, 0, 0, -s); g.fill(); }
  function tick() {
    g.clearRect(0, 0, W, H);
    P = P.filter(p => p.life > 0 && p.y < H + 40);
    for (const p of P) {
      p.vy += p.g; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
      g.save(); g.globalAlpha = Math.min(1, p.life / 24); g.translate(p.x, p.y); g.rotate(p.rot); g.fillStyle = p.c;
      if (p.star) spark(p.s); else g.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .62);
      g.restore();
    }
    if (P.length) requestAnimationFrame(tick); else { running = false; g.clearRect(0, 0, W, H); }
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(tick); } }
  return {
    burst(x, y, n = 26) {
      if (REDUCE) return;
      for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = 2 + Math.random() * 6; P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, g: .16, rot: Math.random() * 6, vr: (Math.random() - .5) * .3, s: 3 + Math.random() * 6, c: COLORS[i % 3], life: 46 + Math.random() * 30, star: true }); }
      kick();
    },
    confetti(n = 150) {
      if (REDUCE) return;
      for (let i = 0; i < n; i++) P.push({ x: Math.random() * W, y: -20 - Math.random() * H * .5, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 4, g: .05, rot: Math.random() * 6, vr: (Math.random() - .5) * .4, s: 7 + Math.random() * 7, c: COLORS[i % COLORS.length], life: 260, star: i % 5 === 0 });
      kick();
    },
  };
})();

function floatEmoji(x, y, ch, dx = 0, dy = -90) {
  const e = h('div', { class: 'float-emoji' }, ch);
  document.body.append(e);
  e.animate([
    { transform: `translate(${x}px,${y}px) scale(.6)`, opacity: 0 },
    { transform: `translate(${x + dx * .4}px,${y + dy * .4}px) scale(1.3)`, opacity: 1, offset: .3 },
    { transform: `translate(${x + dx}px,${y + dy}px) scale(1)`, opacity: 0 },
  ], { duration: 1100, easing: 'ease-out' }).onfinish = () => e.remove();
}

/* ---------- sky: stars, moon, shooting stars, dunes, palms, and the name written in stars ---------- */
const Sky = (() => {
  const c = $('#sky'), g = c.getContext('2d');
  let W = 0, H = 0, stars = [], pts = [], txt = null, released = false, shift = 0, shiftT = 0, warp = 0, shoot = null, nextShoot = 5, last = 0, moonImg, mx = -999, my = -999;
  const DUNES = [[.19, 26, .0017, 0, '#2a2251', .3], [.125, 20, .0026, 2.1, '#1b1740', .6], [.07, 13, .0034, 4.3, '#0e0c27', 1]];

  function makeMoon() {
    const m = document.createElement('canvas'); m.width = m.height = 120;
    const q = m.getContext('2d');
    q.fillStyle = '#ffe9b8'; q.shadowColor = 'rgba(255,220,150,.9)'; q.shadowBlur = 18;
    q.beginPath(); q.arc(60, 60, 30, 0, 6.2832); q.fill();
    q.shadowBlur = 0; q.globalCompositeOperation = 'destination-out';
    q.beginPath(); q.arc(74, 51, 27, 0, 6.2832); q.fill();
    moonImg = m;
  }
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(clamp(W * H / 4800, 90, 330));
    let seed = 7;                       // the same sky on every page of the lecture
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    stars = Array.from({ length: n }, () => ({ x: rnd() * W, y: rnd() * H * .86, z: .25 + rnd() * .75, r: .4 + rnd() * 1.2, ph: rnd() * 6.28, sp: .5 + rnd() * 1.8, k: rnd() }));
    if (txt) build();
  }
  /* sample the name's pixels and turn them into target points for the star particles */
  function build() {
    const r = txt.el.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    const o = document.createElement('canvas'), q = o.getContext('2d');
    const font = s => `800 ${s}px "Alexandria","IBM Plex Sans Arabic","Segoe UI",Tahoma,sans-serif`;
    let fs = r.height * .62;
    q.font = font(fs);
    const w = q.measureText(txt.str).width;
    if (w > r.width * .92) fs *= r.width * .92 / w;
    o.width = Math.ceil(r.width); o.height = Math.ceil(r.height);
    q.font = font(fs); q.textAlign = 'center'; q.textBaseline = 'alphabetic'; q.fillStyle = '#fff';
    const m = q.measureText(txt.str);
    q.fillText(txt.str, o.width / 2, o.height / 2 + ((m.actualBoundingBoxAscent || fs * .7) - (m.actualBoundingBoxDescent || fs * .2)) / 2);
    const d = q.getImageData(0, 0, o.width, o.height).data, found = [], step = Math.max(3, Math.round(fs / 34));
    for (let y = 0; y < o.height; y += step) for (let x = 0; x < o.width; x += step) if (d[(y * o.width + x) * 4 + 3] > 120) found.push([x + r.left, y + r.top]);
    const old = pts;
    pts = found.map(([tx, ty], i) => {
      const p = old[i];
      return { tx, ty, x: REDUCE ? tx : p ? p.x : Math.random() * W, y: REDUCE ? ty : p ? p.y : Math.random() * H * .9, vx: 0, vy: 0, d: p ? 0 : Math.random() * 1.1, ph: Math.random() * 6.28, r: .9 + Math.random() * 1.1, a: 1 };
    });
    released = false; txt.t0 = performance.now();
  }
  function ridge(l, x) { const xx = x + shift * 70 * l[5]; return H - H * l[0] - Math.sin(xx * l[2] + l[3]) * l[1] - Math.sin(xx * l[2] * 2.3 + l[3] * 1.7) * l[1] * .35; }
  function palm(x, y, s, t) {
    const sway = REDUCE ? 0 : Math.sin(t * .8) * 3 * s, tx = x + 14 * s + sway, ty = y - 96 * s;
    g.strokeStyle = '#0e0c27'; g.lineCap = 'round';
    g.lineWidth = 6 * s; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2 * s, y - 50 * s, tx, ty); g.stroke();
    g.lineWidth = 3.2 * s;
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI * (.08 + i * .14), len = (46 + (i % 2) * 8) * s;
      const ex = tx + Math.cos(a) * len + sway * .6, ey = ty + Math.sin(a) * len * .55 + 26 * s * Math.abs(Math.cos(a));
      g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + Math.cos(a) * len * .55, ty + Math.sin(a) * len * .9 - 6 * s, ex, ey); g.stroke();
    }
  }
  function draw(now) {
    const t = now / 1000, dt = clamp(t - last, .001, .05); last = t;
    g.clearRect(0, 0, W, H);
    const gl = g.createRadialGradient(W * .5, H * .93, 0, W * .5, H * .93, Math.max(W, H) * .62);
    gl.addColorStop(0, 'rgba(240,150,90,.42)'); gl.addColorStop(.35, 'rgba(206,104,122,.16)'); gl.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gl; g.fillRect(0, 0, W, H);
    shift += (shiftT - shift) * .05; warp *= .9;
    const ms = clamp(W / 900, .55, 1.1);
    g.globalAlpha = .9; g.drawImage(moonImg, W * .1 - 60 * ms, H * .2 - 60 * ms, 120 * ms, 120 * ms);
    for (const s of stars) {
      let x = (s.x - shift * s.z * 46) % W; if (x < 0) x += W;
      const tw = .5 + .5 * Math.sin(t * s.sp + s.ph);
      g.globalAlpha = (.35 + .65 * tw) * (.45 + .55 * s.z);
      g.fillStyle = s.k > .88 ? '#ffd9a0' : s.k < .12 ? '#bcd6ff' : '#fff7e3';
      if (Math.abs(warp) > .6) g.fillRect(x, s.y, warp * s.z * 7, s.r * 1.2);
      else { g.beginPath(); g.arc(x, s.y, s.r, 0, 6.2832); g.fill(); }
    }
    g.globalAlpha = 1;
    /* shooting star */
    if (!REDUCE) {
      if (!shoot && t > nextShoot) shoot = { x: W * (.25 + Math.random() * .7), y: H * (.05 + Math.random() * .25), life: 0 };
      if (shoot) {
        shoot.life += dt; const p = shoot.life / .9, x = shoot.x - p * 260, y = shoot.y + p * 120;
        const gr = g.createLinearGradient(x, y, x + 90, y - 42);
        gr.addColorStop(0, 'rgba(255,245,215,' + Math.max(0, 1 - p) + ')'); gr.addColorStop(1, 'rgba(255,245,215,0)');
        g.strokeStyle = gr; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 90, y - 42); g.stroke();
        if (p >= 1) { shoot = null; nextShoot = t + 5 + Math.random() * 9; }
      }
    }
    /* the name, written in stars */
    if (pts.length) {
      const el = txt ? (performance.now() - txt.t0) / 1000 : 9;
      let alive = 0;
      g.globalCompositeOperation = 'lighter';
      for (const p of pts) {
        if (released) { p.x += p.vx * dt; p.y += p.vy * dt; p.a -= dt * 1.2; }
        else if (el > p.d) {
          /* the pointer pushes nearby stars away; the spring below pulls them back into the name */
          const dx = p.x - mx, dy = p.y - my, dd = dx * dx + dy * dy;
          if (dd < 6400) { const f = (6400 - dd) / 6400 * .4; p.vx += dx * f; p.vy += dy * f; }
          p.vx = (p.vx + (p.tx - p.x) * .14) * .84; p.vy = (p.vy + (p.ty - p.y) * .14) * .84; p.x += p.vx; p.y += p.vy;
        }
        if (p.a <= 0) continue;
        alive++;
        g.globalAlpha = p.a * (.7 + .3 * Math.sin(t * 3 + p.ph));
        g.fillStyle = p.ph > 4.4 ? '#ffffff' : p.ph > 2 ? '#ffe2a0' : '#ffc65c';
        g.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
      if (released && !alive) pts = [];
    }
    /* dunes and palms */
    DUNES.forEach((l, i) => {
      g.beginPath(); g.moveTo(0, H);
      for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, ridge(l, x));
      g.lineTo(W, H); g.closePath(); g.fillStyle = l[4]; g.fill();
      if (i === 0) {
        g.strokeStyle = 'rgba(240,160,100,.35)'; g.lineWidth = 1; g.beginPath();
        for (let x = 0; x <= W + 8; x += 8) x ? g.lineTo(x, ridge(l, x)) : g.moveTo(x, ridge(l, x));
        g.stroke();
      }
      if (i === 1) { palm(W * .9, ridge(l, W * .9) + 4, 1, t); palm(W * .9 + 54, ridge(l, W * .9 + 54) + 4, .72, t + 1.3); palm(W * .06, ridge(l, W * .06) + 4, .6, t + 2.5); }
    });
    requestAnimationFrame(draw);
  }
  return {
    start() {
      makeMoon(); size(); addEventListener('resize', size); requestAnimationFrame(draw);
      if (REDUCE) return;
      const away = () => { mx = my = -999; };
      addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
      addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') away(); });
      addEventListener('pointercancel', away);
      document.documentElement.addEventListener('pointerleave', away);
    },
    scene(i, dir, jump) { shiftT = i; if (jump) shift = i; if (!REDUCE && dir) warp = (dir > 0 ? 1 : -1) * (S.lang === 'ar' ? 1 : -1) * 10; },
    formText(str, el) {
      txt = { str, el, t0: performance.now() }; pts = []; released = false;
      const kick = () => { if (txt && txt.el === el && el.isConnected) build(); };
      requestAnimationFrame(kick);
      if (document.fonts && document.fonts.load) document.fonts.load('800 80px "Alexandria"', str).then(kick, () => {});
    },
    release() {
      if (!txt) return;
      txt = null; released = true;
      for (const p of pts) { p.vx = (Math.random() - .5) * 700; p.vy = (Math.random() - .65) * 560; }
    },
  };
})();

/* ---------- navigation and chrome ---------- */
let ctx = null;

function go(i) {
  i = clamp(i, 0, SCENES.length - 1);
  if (PAGE && ctx && i !== PAGE - 1) { S.i = i; save(); location.href = pageUrl(i); return; }   // another station = another page
  if (ctx) { ctx.alive = false; ctx.off.forEach(f => { try { f(); } catch (e) {} }); }
  const dir = i - S.i; S.i = i; save();
  const sc = SCENES[i], stage = $('#stage');
  const root = h('section', { class: 'scene', id: 'scene-' + sc.id });
  ctx = { alive: true, off: [], sc, root, keys: null, done(from) { award(sc, from); } };
  stage.replaceChildren(root); stage.scrollTop = 0;
  sc.render(root, ctx);
  paint(); Sky.scene(i, dir);
  if (dir) Snd.play('whoosh');
}

function award(sc, from) {
  $('#next').classList.add('ready');
  if (!sc.star || S.done[sc.id]) return;
  S.done[sc.id] = 1; save();
  Snd.play('star');
  const [x0, y0] = center(from && from.isConnected ? from : $('#stage')), [x1, y1] = center($('#starCount'));
  FX.burst(x0, y0);
  const s = h('div', { class: 'fly-star' }, '★');
  document.body.append(s);
  s.animate([
    { transform: `translate(${x0}px,${y0}px) scale(.4) rotate(0deg)`, opacity: 0 },
    { transform: `translate(${x0}px,${y0 - 70}px) scale(2.6) rotate(140deg)`, opacity: 1, offset: .3 },
    { transform: `translate(${x1}px,${y1}px) scale(.7) rotate(360deg)`, opacity: 1 },
  ], { duration: REDUCE ? 10 : 1100, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => { s.remove(); paint(); replay($('#starCount'), 'bump'); };
}

function paint() {
  const i = S.i, sc = SCENES[i], last = i === SCENES.length - 1;
  document.documentElement.lang = S.lang; document.documentElement.dir = L('rtl', 'ltr');
  $('#app').classList.toggle('is-welcome', i === 0);
  $('#brandText').textContent = L(...CFG.brand);
  const back = $('#back');
  if (back) {   /* a narrow phone shows only the ✕ */
    back.replaceChildren('✕', h('span', { class: 'back-t' }, L('الدرس', 'Lesson')));
    back.title = L('رجوع للدرس', 'Back to the lesson'); back.setAttribute('aria-label', back.title);
  }
  $('#starNum').textContent = starCount(); $('#starOf').textContent = '/' + STARS().length;
  $('#dots').replaceChildren(...SCENES.map((s, k) => h('i', { class: 'dot' + (s.star ? ' st' : '') + (S.done[s.id] ? ' on' : '') + (k === i ? ' cur' : '') })));
  $('#where').textContent = (i + 1) + ' / ' + SCENES.length + ' · ' + L(...sc.name);
  document.title = (i + 1) + ' · ' + L(...sc.name) + ' · ' + L(...CFG.brand);
  $('#prev').textContent = L('→ السابق', '← Back'); $('#prev').style.visibility = i ? 'visible' : 'hidden';
  $('#next').textContent = last ? L('من البداية ↺', 'Start over ↺') : L('التالي ←', 'Next →');
  $('#next').classList.toggle('ready', i > 0 && !last && (!sc.star || !!S.done[sc.id]));
  $('#btnLang').textContent = L('EN', 'ع'); $('#btnLang').title = L('English', 'العربية');
  $('#btnSound').innerHTML = S.sound ? ICON.sound : ICON.mute; $('#btnSound').title = L('الصوت', 'Sound');
  $('#btnMap').innerHTML = ICON.map; $('#btnMap').title = L('خريطة الرحلة (M)', 'Journey map (M)');
  $('#btnNotes').innerHTML = ICON.notes; $('#btnNotes').title = L('ملاحظات المحاضر (N)', 'Presenter notes (N)');
  if (!$('#notes').hidden) paintNotes();
}

function paintNotes() {
  const sc = SCENES[S.i];
  $('#notes').replaceChildren(
    h('h4', {}, h('span', {}, L('ملاحظات المحاضر', 'Presenter notes')), h('span', {}, '⏱ ' + sc.mins + L(' د', ' min'))),
    h('ul', {}, (sc.notes || []).map(n => h('li', {}, L(...n)))));
}
function toggleNotes() { const n = $('#notes'); n.hidden = !n.hidden; $('#btnNotes').classList.toggle('on', !n.hidden); if (!n.hidden) paintNotes(); S.notesOn = !n.hidden; save(); }

/* the star stations are laid out as a constellation (lesson 1 spells </>) */
function constSVG() {
  const on = STARS().map(s => !!S.done[s.id]), P = CFG.pts;
  const line = (a, b) => `<line class="ln${on[a] && on[b] ? ' on' : ''}" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`;
  let lines = CFG.extra.map(([a, b]) => line(a, b)).join(''), dots = '';
  P.forEach(([x, y], i) => {
    if (i && !CFG.skip.includes(i)) lines += line(i - 1, i);
    const r = on[i] ? 2.8 : 1.5;
    dots += `<g class="st${on[i] ? ' on' : ''}" data-i="${i}" style="animation-delay:${i * 70}ms"><circle class="hit" cx="${x}" cy="${y}" r="4.5"/><path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z"/><text class="num" x="${x}" y="${y + 6.2}">${i + 1}</text></g>`;
  });
  return `<svg viewBox="6 0 88 64" role="img" aria-label="constellation">${lines}${dots}</svg>`;
}

function closeMap() { $('#map').hidden = true; }
function openMap() {
  const st = STARS(), box = $('#map');
  const svgBox = h('div', { class: 'const', html: constSVG() });
  svgBox.addEventListener('click', e => { const g = e.target.closest('[data-i]'); if (g) { closeMap(); go(SCENES.indexOf(st[+g.dataset.i])); } });
  let armed = false;
  const reset = h('button', { class: 'btn ghost', type: 'button', onclick: () => {
    if (!armed) { armed = true; reset.textContent = L('اضغط مرة أخرى للتأكيد', 'Press again to confirm'); return; }
    Object.assign(S, { i: 0, done: {} }, FRESH()); save(); closeMap(); go(0);
  } }, L('تصفير التقدّم والبدء من جديد', 'Reset progress and start fresh'));
  box.replaceChildren(
    h('div', { class: 'map-top' }, h('h2', { class: 'sec-title' }, L('خريطة الرحلة', 'Journey map')), h('button', { class: 'btn ghost', type: 'button', onclick: closeMap }, L('إغلاق ✕', 'Close ✕'))),
    h('div', { class: 'map-in' },
      h('div', {}, svgBox, h('p', { class: 'sc-sub center' }, L(`جمعت ${starCount()} من ${st.length} نجمة`, `${starCount()} of ${st.length} stars collected`))),
      h('div', { class: 'map-list' }, SCENES.map((sc, k) => h('button', { type: 'button', class: k === S.i ? 'cur' : '', onclick: () => { closeMap(); go(k); } },
        h('span', { class: 'mk' }, sc.star ? (S.done[sc.id] ? '★' : '☆') : '·'), h('span', {}, L(...sc.name)))))),
    h('div', { class: 'row' }, reset));
  box.hidden = false;
}

function boot() {
  $('#prev').onclick = () => go(S.i - 1);
  $('#next').onclick = () => go(S.i === SCENES.length - 1 ? 0 : S.i + 1);
  $('#btnLang').onclick = () => { S.lang = S.lang === 'ar' ? 'en' : 'ar'; save(); go(S.i); };
  $('#btnSound').onclick = () => { S.sound = !S.sound; save(); paint(); Snd.play('pick'); };
  $('#btnMap').onclick = $('#brand').onclick = openMap;
  /* on the platform the lecture is its own pages in the same tab: «✕ الدرس» takes him back to the lesson there */
  const home = location.pathname.match(/\/lectures\/lesson-(\d\d)\/\d\d\.html$/);
  if (home) { $('#brand').hidden = true; $('#brand').before(h('a', { id: 'back', class: 'tool back', href: '/#lesson-' + +home[1] })); }
  $('#btnNotes').onclick = toggleNotes;
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || (e.target.closest && e.target.closest('input,textarea,select'))) return;
    const k = e.key;
    if (k === 'Escape') { closeMap(); return; }
    if (!$('#map').hidden) return;
    if (k === 'n' || k === 'N' || k === 'ى') toggleNotes();
    else if (k === 'm' || k === 'M' || k === 'ة') openMap();
    else if (ctx && ctx.keys && ctx.keys(e)) e.preventDefault();
    else if (k === 'ArrowLeft') go(S.i + (S.lang === 'ar' ? 1 : -1));
    else if (k === 'ArrowRight') go(S.i + (S.lang === 'ar' ? -1 : 1));
    else if (k === 'PageDown') go(S.i + 1);
    else if (k === 'PageUp') go(S.i - 1);
  });
  Sky.start();
  if (PAGE) {
    /* the browser's Back can show this page from memory, with the progress it had then; its next save would wipe
       stars earned on later pages. Load it fresh instead. */
    addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
    const pages = +document.documentElement.dataset.pages;
    if (pages !== SCENES.length) console.error(`build.py made ${pages} pages for ${SCENES.length} stations`);
    S.i = PAGE - 1;
  }
  S.i = clamp(S.i, 0, SCENES.length - 1);
  if (PAGE && S.notesOn) toggleNotes();      // the presenter keeps the notes open from page to page
  Sky.scene(S.i, 0, true);
  go(S.i);
}
