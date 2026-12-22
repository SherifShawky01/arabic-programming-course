/* ===== lesson 17 helpers: every top-level name starts with l17 or L17, so nothing clashes with the shared files ===== */
/* plain-text messages (say, runQuiz): whatever sits between backticks is isolated left-to-right */
const l17I = s => String(s).replace(/`([^`]*)`/g, '⁦$1⁩');
/* a term with its twin beside it: «قارئ الشاشة (screen reader)» in Arabic, «Screen reader (قارئ الشاشة)» in English */
const l17Term = (ar, en) => h('span', {}, L(ar, en[0].toUpperCase() + en.slice(1)) + ' ', h('bdi', { class: 'l17-en' }, '(' + L(en, ar) + ')'));
const l17Show = el => el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'nearest' });
function l17Later(ctx, fn, ms) { const t = setTimeout(() => { if (ctx.alive) fn(); }, ms); ctx.off.push(() => clearTimeout(t)); }
const l17Txt = (doc, sel) => ((doc.querySelector(sel) || {}).textContent || '').trim();
const l17Club = () => L('نادي الصقور', 'Falcons Club');
/* a code chip inside an answer button */
const l17C = s => h('span', {}, rich(s));

/* ---------- pictures, drawn here as SVG (no picture files exist): the "files" in Mazen's site folder ---------- */
const l17Svg = (w, h0, body, vh) => 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 ' + (vh || 180) + '" width="' + w + '" height="' + h0 + '">' + body + '</svg>');
const l17Dots = (y0, rows, cols) => { let s = ''; const C = ['#ffc65c', '#ff7d92', '#86bdff', '#ffffff', '#4fd8c4']; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += '<circle cx="' + (6 + c * 320 / cols + (r % 2) * 5) + '" cy="' + (y0 + r * 9) + '" r="2.6" fill="' + C[(r * 7 + c * 3) % 5] + '"/>'; return s; };
const L17_PIC = {
  stadium: l17Svg(220, 124, '<rect width="320" height="180" fill="#0b1a3a"/><g fill="#fff" opacity=".7"><circle cx="70" cy="16" r="1.2"/><circle cx="160" cy="9" r="1"/><circle cx="232" cy="20" r="1.3"/><circle cx="118" cy="28" r="1"/></g>'
    + '<circle cx="40" cy="32" r="34" fill="#fff6c0" opacity=".14"/><circle cx="280" cy="32" r="34" fill="#fff6c0" opacity=".14"/><path d="M40 38V94M280 38V94" stroke="#8a93a8" stroke-width="3"/><rect x="26" y="24" width="28" height="12" rx="2" fill="#fff6c0"/><rect x="266" y="24" width="28" height="12" rx="2" fill="#fff6c0"/>'
    + '<path d="M0 92H320V124H0Z" fill="#26375f"/>' + l17Dots(98, 3, 40) + '<path d="M0 124H320V180H0Z" fill="#2f8f3e"/><path d="M0 124H40V180H0ZM80 124H120V180H80ZM160 124H200V180H160ZM240 124H280V180H240Z" fill="#37a047"/>'
    + '<g fill="none" stroke="#fff" stroke-width="1.6" opacity=".85"><rect x="12" y="130" width="296" height="44"/><path d="M160 130V174"/><ellipse cx="160" cy="152" rx="26" ry="10"/></g>'),
  team: l17Svg(220, 124, '<rect width="320" height="180" fill="#1e4fa0"/><g fill="#ffc65c"><rect x="30" y="20" width="6" height="10"/><rect x="250" y="30" width="6" height="10"/><rect x="96" y="12" width="6" height="10"/><rect x="214" y="10" width="6" height="10"/></g><g fill="#ff7d92"><rect x="60" y="44" width="6" height="10"/><rect x="280" y="60" width="6" height="10"/><rect x="226" y="54" width="6" height="10"/></g>'
    + '<g fill="#ffc65c"><path d="M128 30H192V58A32 32 0 0 1 128 58Z"/><rect x="153" y="88" width="14" height="22"/><rect x="138" y="110" width="44" height="12" rx="3"/></g><g fill="none" stroke="#ffc65c" stroke-width="7"><path d="M128 38H114A14 14 0 0 0 128 66"/><path d="M192 38H206A14 14 0 0 1 192 66"/></g>'
    + '<g fill="#fff"><circle cx="70" cy="92" r="12"/><rect x="56" y="106" width="28" height="48" rx="10"/><circle cx="250" cy="92" r="12"/><rect x="236" y="106" width="28" height="48" rx="10"/></g><g stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M58 112L44 82M82 112L96 82M238 112L224 82M262 112L276 82"/></g><rect y="154" width="320" height="26" fill="#2f8f3e"/>'),
  fans: l17Svg(220, 124, '<rect width="320" height="180" fill="#1a2f55"/><path d="M60 22V110M170 14V104M262 26V112" stroke="#ddd" stroke-width="3"/><path d="M60 22H112V56H60ZM170 14H222V48H170ZM262 26H312V58H262Z" fill="#1f8f4e"/><g fill="#fff" opacity=".85"><circle cx="86" cy="39" r="7"/><circle cx="196" cy="31" r="7"/><circle cx="287" cy="42" r="7"/></g>'
    + '<path d="M0 112H320V180H0Z" fill="#13213f"/>' + l17Dots(118, 7, 26)),
};
/* a drawn street map of any shape: one 320 x 200 tile of streets repeated downwards, and the stadium once, 96 units from the top */
function l17MapSvg(w, hh) {
  const V = Math.max(60, Math.round(320 * hh / w));
  const tile = '<path d="M0 0H96V64H0Z" fill="#cfe5c0"/><path d="M240 140H320V200H240Z" fill="#cfe5c0"/><g fill="#e2dccf"><rect x="130" y="10" width="80" height="40"/><rect x="20" y="140" width="70" height="50"/><rect x="250" y="10" width="60" height="40"/></g>'
    + '<g stroke="#fff" stroke-width="10" fill="none"><path d="M0 120H320M110 0V200M230 0V200M0 60H320"/></g><path d="M0 180L320 84" stroke="#ffd56a" stroke-width="12"/>';
  let body = '<rect width="320" height="' + V + '" fill="#ece7dd"/>';
  for (let y = 0; y < V; y += 200) body += '<g transform="translate(0 ' + y + ')">' + tile + '</g>';
  return l17Svg(w, hh, body + '<ellipse cx="170" cy="96" rx="34" ry="22" fill="#9bd39a" stroke="#6aa96a" stroke-width="3"/><ellipse cx="170" cy="96" rx="20" ry="11" fill="#b8e3b0"/>', V);
}
L17_PIC.map = l17MapSvg(300, 188);
/* the fake site folder: file name -> picture (or true for a sound / video file that "exists") */
const L17_FILES = { 'goal.mp3': true, 'match.mp4': true, 'match.jpg': L17_PIC.stadium, 'stadium.jpg': L17_PIC.stadium, 'team.jpg': L17_PIC.team, 'fans.jpg': L17_PIC.fans, 'img_2041.jpg': L17_PIC.stadium, 'img_2042.jpg': L17_PIC.team };
/* the exact file name, as a real web server reads it: `FANS.JPG` or `images/fans.jpg` is not `fans.jpg` */
const l17File = v => String(v || '').trim();
const l17SrcOf = el => el.getAttribute('src') || ((el.querySelector('source[src]') || { getAttribute: () => '' }).getAttribute('src'));
function l17Files(names) {
  const ico = n => (/\.mp3$/.test(n) ? '🎵' : /\.mp4$/.test(n) ? '🎬' : '🖼️');
  return h('div', { class: 'l17-files' }, h('span', { class: 'l17-dir' }, '📁 site/'), names.map(n => h('span', { class: 'l17-file' }, ico(n) + ' ', h('bdi', {}, n))));
}

/* ---------- the practice editor's preview, made safe: nothing is ever loaded ----------
   The preview of code-kit renders the student's code in an iframe. Sound, video, maps and pictures would try to load files
   that do not exist (or pages from other sites), so before the code reaches the preview every <img>, <audio>, <video> and
   <iframe> is swapped for a drawn copy: a player made of HTML and CSS only (a hidden checkbox flips ▶ to ❚❚), a drawn map,
   and the SVG pictures above. The code in the box is never changed; only what the preview shows. */
const L17_PVCSS = '.l17-au{position:relative;display:inline-flex;align-items:center;gap:10px;box-sizing:border-box;width:300px;max-width:100%;height:54px;margin:4px 0;padding:0 16px;border-radius:27px;background:#f1f3f4;color:#202124;font:13px/1 Arial,sans-serif;direction:ltr;vertical-align:middle}'
  + '.l17-au input,.l17-vd input{position:absolute;opacity:0;width:1px;height:1px;margin:0;pointer-events:none}'
  + '.l17-pp{flex:none;width:30px;height:30px;display:inline-grid;place-items:center;border-radius:50%;font-size:15px;cursor:pointer}.l17-pp::before{content:"\\25B6"}'
  + 'input:checked~.l17-pp::before,input:checked~.l17-bar .l17-pp::before{content:"\\275A\\275A";font-size:11px}'
  + '.l17-off{opacity:.45}.l17-off .l17-pp{cursor:default}'
  + '.l17-tm{flex:none}.l17-tr{flex:1;min-width:30px;height:4px;border-radius:2px;background:#c4c7c5;overflow:hidden}.l17-tr i{display:block;width:0;height:100%;background:#202124}'
  + 'input:checked~.l17-tr i,input:checked~.l17-bar .l17-tr i{animation:l17go 12s linear forwards}'
  + '.l17-say{display:none;position:absolute;left:44px;top:-32px;padding:4px 10px;border-radius:12px;background:#fff3c4;color:#5a3a00;font:bold 14px Arial,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.25)}'
  + 'input:checked~.l17-say{display:block;animation:l17bob .5s infinite alternate}'
  + '.l17-vd{position:relative;display:inline-block;vertical-align:top;margin:4px 0;background:#000;color:#fff;font:12px/1 Arial,sans-serif;direction:ltr}'
  + '.l17-sc{position:relative;display:block;overflow:hidden;background:#141821 center/cover no-repeat}'
  + '.l17-big{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;display:grid;place-items:center;border-radius:50%;background:rgba(0,0,0,.55);font-size:22px;cursor:pointer}'
  + 'input:checked~.l17-sc .l17-big{display:none}.l17-ball{display:none;position:absolute;bottom:10%;left:5%;font-size:20px}'
  + 'input:checked~.l17-sc .l17-ball{display:block;animation:l17ball 3s linear infinite alternate}'
  + '.l17-bar{display:flex;align-items:center;gap:8px;height:36px;padding:0 8px;background:#202124}.l17-bar .l17-pp{width:26px;height:26px}.l17-bar .l17-tr{background:#5f6368}.l17-bar .l17-tr i{background:#fff}'
  + '.l17-if{position:relative;display:inline-block;vertical-align:top;overflow:hidden;border:2px inset #ccc;background:#ece7dd center/cover no-repeat;font:13px Arial,sans-serif;color:#202124}'
  + '.l17-pin{position:absolute;left:50%;top:50%;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center;white-space:nowrap;font-weight:bold}.l17-pin b{font-size:26px;line-height:1}.l17-pin span{padding:2px 8px;border-radius:6px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.3)}'
  + '.l17-zoom{position:absolute;right:8px;bottom:8px;display:flex;flex-direction:column;background:#fff;border-radius:6px;box-shadow:0 1px 4px rgba(0,0,0,.3)}.l17-zoom b{width:26px;height:24px;display:grid;place-items:center;font-size:16px}'
  + '.l17-yt{position:absolute;inset:0;display:grid;place-items:center;background:#111}.l17-yt b{width:60px;height:42px;display:grid;place-items:center;border-radius:12px;background:#f00;color:#fff;font-size:18px}'
  + '.l17-blank{position:absolute;inset:0;display:grid;place-items:center;padding:8px;text-align:center;color:#555;background:#f5f5f5;overflow-wrap:anywhere}'
  + '@keyframes l17go{to{width:100%}}@keyframes l17bob{to{transform:translateY(-4px)}}@keyframes l17ball{to{left:85%}}';
function l17Pv(code) {
  const doc = new DOMParser().parseFromString(code, 'text/html');
  let k = 0;
  const swap = (el, html) => { el.insertAdjacentHTML('afterend', html); el.remove(); };
  doc.querySelectorAll('script,link,source,track,embed,object,base,meta[http-equiv]').forEach(x => { if (!x.closest('audio,video')) x.remove(); });
  doc.querySelectorAll('img').forEach(im => { const p = L17_FILES[l17File(im.getAttribute('src'))]; im.setAttribute('src', typeof p === 'string' ? p : 'data:,'); im.removeAttribute('srcset'); });
  doc.querySelectorAll('audio').forEach(el => {
    if (!el.hasAttribute('controls')) { el.remove(); return; }   /* a real browser shows nothing at all for <audio> without controls */
    const id = 'l17m' + k++, ok = /\.mp3$/.test(l17File(l17SrcOf(el))) && L17_FILES[l17File(l17SrcOf(el))] === true;
    swap(el, '<span class="l17-au' + (ok ? '' : ' l17-off') + '"><input type="checkbox" id="' + id + '"' + (ok ? '' : ' disabled') + '><label class="l17-pp" for="' + id + '"></label><span class="l17-tm">0:00 / 0:12</span><span class="l17-tr"><i></i></span><span>🔊</span><span class="l17-say">' + L('📢 جوووول!', '📢 Goooal!') + '</span></span>');
  });
  doc.querySelectorAll('video').forEach(el => {
    const id = 'l17m' + k++, ctl = el.hasAttribute('controls'), ok = L17_FILES[l17File(l17SrcOf(el))] === true && /\.mp4$/.test(l17File(l17SrcOf(el)));
    const w = parseInt(el.getAttribute('width'), 10) > 0 ? parseInt(el.getAttribute('width'), 10) : 640, poster = L17_FILES[l17File(el.getAttribute('poster'))];
    const bar = '<span class="l17-bar"><label class="l17-pp" for="' + id + '"></label><span class="l17-tm">0:00 / 0:30</span><span class="l17-tr"><i></i></span><span>🔊</span><span>⛶</span></span>';
    swap(el, '<span class="l17-vd' + (ok ? '' : ' l17-off') + '" style="width:' + w + 'px"><input type="checkbox" id="' + id + '"' + (ok ? '' : ' disabled') + '><span class="l17-sc" style="height:' + Math.round(w * 9 / 16) + 'px'
      + (typeof poster === 'string' ? ';background-image:url(&quot;' + poster + '&quot;)' : '') + '">' + (ctl ? '<label class="l17-big" for="' + id + '">▶</label>' : '') + '<span class="l17-ball">⚽</span></span>' + (ctl ? bar : '') + '</span>');
  });
  doc.querySelectorAll('iframe').forEach(el => {
    const src = el.getAttribute('src') || '', w = parseInt(el.getAttribute('width'), 10) || 300, hh = parseInt(el.getAttribute('height'), 10) || 150, map = /map/i.test(src);
    const inner = map ? '<span class="l17-pin" style="top:' + Math.round(96 * w / 320) + 'px"><b>📍</b><span>' + L('ملعب نادي الصقور', 'Falcons Club stadium') + '</span></span><span class="l17-zoom"><b>+</b><b>−</b></span>'
      : /youtube|youtu\.be/i.test(src) ? '<span class="l17-yt"><b>▶</b></span>' : '<span class="l17-blank">' + ckEsc(src.replace(/^https?:\/\//, '').split('/')[0]) + '</span>';
    swap(el, '<span class="l17-if" style="width:' + w + 'px;height:' + hh + 'px' + (map ? ';background:url(&quot;' + l17MapSvg(w, hh) + '&quot;) 0 0/100% 100% no-repeat' : '') + '">' + inner + '</span>');
  });
  if (!/<html[\s>]/i.test(code)) { doc.documentElement.setAttribute('lang', L('ar', 'en')); doc.documentElement.setAttribute('dir', L('rtl', 'ltr')); }
  const st = doc.createElement('style'); st.textContent = L17_PVCSS; doc.head.append(st);
  return '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
}
/* the practice editor, with the safe preview */
function l17Editor(o) {
  const ed = codeEditor(o), show = ed.phone.show;
  ed.phone.show = c => show(l17Pv(c));
  return ed;
}
/* the tags still open at the end of c, the innermost last (void tags and comments ignored) */
function l17Open(c) {
  const open = [];
  String(c).replace(/<!--[\s\S]*?(?:-->|$)/g, '').replace(/<(\/?)([a-zA-Z][\w-]*)[^>]*>/g, (t, cl, n) => {
    n = n.toLowerCase();
    if (!CK_VOID.has(n)) { if (!cl) open.push(n); else if (open.includes(n)) open.length = open.lastIndexOf(n); }
    return t;
  });
  return open;
}
/* every closing tag closes the tag opened last (no extra, stray or crossed closing tags), and every tag that opens is closed.
   '' when all is well, else a true hint. A stray </div> where <button> is still open: "change </div> to </button>". */
function l17TagHint(c) {
  const p = ckTagProblems(c).find(x => x.kind !== 'glued'), u = ckUnclosed(c);
  if (p && p.kind === 'stray' && !CK_VOID.has(p.name)) {
    const top = l17Open(String(c).slice(0, p.at)).pop(), x = '`</' + p.name + '>`', y = '`</' + top + '>`';
    if (top && u.includes(top)) return L(x + ' لا وسم فتح له، و `<' + top + '>` ما زال مفتوحاً: غيّر ' + x + ' إلى ' + y + '.', 'The ' + x + ' has no opening tag, and `<' + top + '>` is still open: change ' + x + ' to ' + y + '.');
  }
  if (p) return ckTagHint(p);
  return u.length ? L('الوسم `<' + u[0] + '>` مفتوح بلا إغلاق. أضف `</' + u[0] + '>`.', 'The tag `<' + u[0] + '>` is open with no closing tag. Add `</' + u[0] + '>`.') : '';
}
const l17ClosedGoal = () => ({ t: L('كل وسم فُتح أُغلق بالترتيب، بلا إغلاق زائد', 'Every tag that opens is closed, in order, with no extra closing tag'), ok: (d, c) => !l17TagHint(c), hint: (d, c) => l17TagHint(c) });
/* attributes written right: a space before each one, and quote marks in pairs. The parsed doc forgives both in silence
   (src="goal.mp3"controls still gives a player), so the raw code is read. '' when all is well, else a true hint. */
const L17_ATT = ['controls', 'width', 'height', 'poster', 'title', 'src', 'alt', 'name', 'content', 'class', 'type', 'id', 'for', 'required'];
function l17GlueHint(c) {
  const s = String(c).replace(/<!--[\s\S]*?(?:-->|$)/g, '');
  for (const m of s.matchAll(/<([a-zA-Z][\w-]*)([^>]*)>/g)) {
    const tag = '`<' + m[1].toLowerCase() + '>`', parts = m[2].match(/"[^"]*"|'[^']*'|[^"']+/g) || [];
    if (parts.join('').length < m[2].length) {   /* a quote mark with no partner */
      const q = parts.map(p => p.match(/^"(.*?)\s+([a-z-]+)\s*=\s*"$/i)).find(Boolean);   /* width="300 poster="…: the quote after 300 is missing */
      return q ? L('في ' + tag + ' علامة التنصيص بعد `' + q[1] + '` ناقصة، فدخلت `' + q[2] + '` في القيمة. اكتب `"` بعد `' + q[1] + '`.', 'In ' + tag + ' the quote mark after `' + q[1] + '` is missing, so `' + q[2] + '` went into the value. Type `"` after `' + q[1] + '`.')
        : L('في ' + tag + ' علامة تنصيص `"` ناقصة: كل قيمة تبدأ بـ `"` وتنتهي بـ `"`، مثل `width="300"`.', 'In ' + tag + ' a quote mark `"` is missing: every value starts with `"` and ends with `"`, like `width="300"`.');
    }
    for (const p of parts.filter(p => !/^["']/.test(p))) {
      for (const w of p.toLowerCase().match(/[^\s="'/]+/g) || []) {   /* controlswidth: two attributes with no space between */
        const a = L17_ATT.find(x => w !== x && w.startsWith(x) && L17_ATT.some(y => w.slice(x.length).startsWith(y)));
        if (a) return L('في ' + tag + ' الكلمتان `' + a + '` و `' + w.slice(a.length) + '` ملتصقتان: ضع مسافة بينهما.', 'In ' + tag + ' the words `' + a + '` and `' + w.slice(a.length) + '` are stuck together: put a space between them.');
      }
    }
  }
  return ckTagHint(ckTagProblems(c).find(x => x.kind === 'glued'));   /* src="goal.mp3"controls */
}
/* the first goal of every station that adds attributes, so this hint shows before any other */
const l17SpaceGoal = () => ({ t: L('مسافة قبل كل خاصية، وعلامات التنصيص أزواج', 'A space before each attribute, and quote marks in pairs'), ok: (d, c) => !l17GlueHint(c), hint: (d, c) => l17GlueHint(c) });
/* tap keys that add an attribute: a leading space, then the name and the opening quote. He types the value and closes it with
   the " key, so the next key never lands inside this value (with width="|" the caret would wait inside the quotes). */
const l17AttKey = a => ({ label: a + '="', text: ' ' + a + '="' });
const L17_CONTROLS = { label: 'controls', text: ' controls' };
/* raw-code checks (the parsed doc hides missing quote marks): the first opening <tag …>, and one attribute of it in "…" or '…' */
const l17Tag = (c, tag) => (String(c).match(new RegExp('<' + tag + '\\b[^>]*>', 'i')) || [''])[0];
const l17Att = (c, tag, a) => { const m = l17Tag(c, tag).match(new RegExp('\\s' + a + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')', 'i')); return m ? (m[1] != null ? m[1] : m[2]).trim() : null; };
const l17Bare = (c, tag, a) => new RegExp('\\s' + a + '\\s*=\\s*[^\\s"\'>]', 'i').test(l17Tag(c, tag));   /* width=300, with no quote marks */
const l17Quotes = a => L('ضع القيمة بين علامتي تنصيص: `' + a + '`', 'Put the value between quote marks: `' + a + '`');
/* a width that fits the phone: a whole number from 100 to 320, between quote marks */
const l17W = (c, tag) => { const v = l17Att(c, tag, 'width'); return v != null && /^\d+$/.test(v) && +v >= 100 && +v <= 320; };
function l17WHint(c, tag) {
  const v = l17Att(c, tag, 'width');
  if (l17Bare(c, tag, 'width')) return l17Quotes('width="300"');
  if (v == null) return L('داخل وسم الفتح `<' + tag + '>` أضف العرض: `width="300"`', 'Inside the opening tag `<' + tag + '>` add the width: `width="300"`');
  if (!/^\d+$/.test(v)) return L('العرض رقم فقط، بلا حروف ولا مسافات: `width="300"`', 'The width is a number only, with no letters or spaces: `width="300"`');
  if (+v > 320) return L(`العرض ${v} أعرض من الجوال (عرضه هنا نحو 310). اجعله \`width="300"\`.`, `${v} is wider than the phone (about 310 here). Make it \`width="300"\`.`);
  return L(`العرض ${v} صغير جداً. اجعله \`width="300"\`.`, `${v} is too small. Make it \`width="300"\`.`);
}
/* a whole page: only what sits between <body> and </body> counts (code typed in <head> or after </html> does not) */
const l17Body = c => { const m = String(c).match(/<body\b[^>]*>([\s\S]*?)<\/body\s*>/i); return m ? m[1] : ''; };
/* presenter notes: code between backticks is isolated left-to-right, like l17I */
const l17Notes = a => a.map(n => n.map(l17I));

/* the screen reader's voice: the phone speaks if it can (sound on); the words always show on screen too */
function l17Speak(text) {
  if (!S.sound || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  try { const u = new SpeechSynthesisUtterance(text); u.lang = L('ar-SA', 'en-US'); u.rate = .95; speechSynthesis.speak(u); } catch (e) {}
}
function l17Hush() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} }

/* ===== 0 · welcome ===== */
SCENES.push({ id: 'welcome', name: ['البداية', 'Welcome'], mins: 2,
  notes: [
    ['اليوم صفحته تتكلّم وتتحرّك: صوت وفيديو وخريطة. والنصف الثاني من الدرس: صفحة يستعملها الجميع، حتى من لا يرى ومن لا يستعمل الفأرة.', 'Today his page talks and moves: sound, video and a map. The second half of the lesson: a page everyone can use, even someone who cannot see or cannot use a mouse.'],
    ['لا ملفات صوت أو فيديو حقيقية هنا: المحرّر يرسم المشغّل والخريطة رسماً. الكود نفسه هو الكود الحقيقي الذي سيكتبه على الكمبيوتر.', 'There are no real sound or video files here: the editor draws the player and the map. The code itself is the real code he will write on a computer.'],
    ['في المحطة الأولى قد يتكلّم الجوال بصوت قارئ الشاشة. ارفع صوت الجوال، وإن بقي صامتاً فاقرأ أنت الأسطر بصوتك.', 'At the first station the phone may speak in a screen reader’s voice. Turn the volume up; if it stays silent, read the lines aloud yourself.'],
    ['قاعدة البيت: توقّع ثم شغّل. قبل كل ضغطة على «شغّل» اسأله: ماذا سترى؟', 'House rule: predict, then run. Before every tap on “Run”, ask him: what will you see?'],
  ],
  render(root, ctx) {
    root.classList.add('welcome');
    const word = L('للجميع', 'For everyone'), slot = h('div', { class: 'name-slot' }, h('h1', { class: 'sr' }, word));
    root.append(
      h('div', { class: 'w-kicker' }, L('المحاضرة السابعة عشرة · دبلوم برمجة الويب', 'Lecture seventeen · Web Programming Diploma')),
      h('p', { class: 'w-hello' }, L('أهلاً يا مازن. اليوم صفحتك تتكلّم وتتحرّك، وتصير صفحة', 'Hello, Mazen. Today your page talks and moves, and becomes a page')),
      slot,
      h('p', { class: 'w-line' }, L('صوت وفيديو وخريطة، وصفحة يستعملها حتى من لا يرى.', 'Sound, video and a map, and a page that works even for someone who cannot see.')),
      h('div', { class: 'w-promise' }, [L('🔊 صوت وفيديو', '🔊 Sound and video'), L('🗺️ خريطة في صفحتك', '🗺️ A map in your page'), L('🦯 صفحة للجميع', '🦯 A page for everyone')].map(x => h('span', { class: 'chip' }, x))),
      h('button', { class: 'btn big', type: 'button', onclick: () => { Snd.play('win'); go(1); } }, L('ابدأ ✦', 'Start ✦')),
      h('p', { class: 'w-hint' }, L(`${STARS().length} نجمة جديدة. اجمعها كلها لتكشف كوكبة اليوم.`, `${STARS().length} new stars. Collect them all to reveal today’s constellation.`)));
    Sky.formText(word, slot);
    ctx.off.push(() => Sky.release());
  } });

/* ===== 1 · warm-up: three questions from lesson 16 (tables and forms) ===== */
SCENES.push({ id: 'warm', star: true, name: ['ماذا بقي معك؟', 'Warm-up'], mins: 4,
  notes: [
    ['ثلاثة أسئلة من الدرس 16: صف الجدول، والتسمية التي تعمل، والحقل الإلزامي. دعه يجيب وحده.', 'Three questions from lesson 16: a table row, a label that works, and a required box. Let him answer alone.'],
    ['السؤال الثاني جسر إلى اليوم: التسمية (label) لا تساعد الإصبع فقط، بل يقرؤها قارئ الشاشة للكفيف.', 'The second question is a bridge to today: a label does not only help the finger; a screen reader reads it to a blind visitor.'],
    ['إن أخطأ فلا تشرح من جديد. التلميح الأحمر يكفي.', 'If he slips, do not re-teach. The red hint is enough.'],
  ],
  render(root, ctx) {
    head(root, this, L('قبل الصوت والفيديو: ماذا بقي معك؟', 'Before sound and video: what stayed with you?'), L('ثلاثة أسئلة سريعة من درس الجداول والنماذج.', 'Three quick questions from the tables and forms lesson.'));
    const QS = [
      { q: L('في الجدول (table)، أيّ وسم يصنع صفاً (row) واحداً؟', 'In a table, which tag makes one row?'),
        opts: [[l17C('`<tr>`'), true], [l17C('`<td>`'), false], [l17C('`<table>`'), false]],
        ok: l17I(L('صحيح: `<tr>` صف، وبداخله الخلايا (cells) `<td>`.', 'Correct: `<tr>` is a row, and the cells `<td>` go inside it.')),
        no: l17I(L('`<td>` خلية واحدة، و `<table>` الجدول كله. والصف؟ tr = table row.', '`<td>` is one cell and `<table>` is the whole table. And the row? tr = table row.')) },
      { q: L('تضغط التسمية (label) «الاسم» فيقفز المؤشر إلى حقلها. ما الذي يربط التسمية بحقل الإدخال (input)؟', 'You tap the label “Name” and the cursor jumps into its box. What links a label to its input?'),
        opts: [[l17C(L('`for` في التسمية يساوي `id` الحقل', '`for` on the label equals the input’s `id`')), true], [l17C(L('`href` في التسمية', '`href` on the label')), false], [L('أن يكونا قريبين فقط', 'Just being close to each other'), false]],
        ok: L('نعم. واليوم ترى لماذا يهمّ هذا: قارئ الشاشة يقرأ التسمية للكفيف.', 'Yes. And today you will see why it matters: a screen reader reads the label to a blind visitor.'),
        no: l17I(L('القرب وحده لا يربط شيئاً. تذكّر الخاصية في `<label>` التي تحمل اسم الحقل.', 'Being close links nothing. Remember the attribute on `<label>` that holds the box’s name.')) },
      { q: L('حقل عليه required (إلزامي)، وضغطت «إرسال» وهو فارغ. ماذا يفعل المتصفح؟', 'A box has required on it, and you press Send while it is empty. What does the browser do?'),
        opts: [[L('يوقف الإرسال ويطلب منك ملء الحقل', 'It stops the sending and asks you to fill in the box'), true], [L('يرسل النموذج فارغاً', 'It sends the form empty'), false], [L('يحذف النموذج من الصفحة', 'It deletes the form from the page'), false]],
        ok: L('صحيح: المتصفح يفحص عنك قبل الإرسال.', 'Correct: the browser checks for you before sending.'),
        no: L('required معناها إلزامي. هل يتركه المتصفح يُرسَل فارغاً؟', 'required means it must be filled. Will the browser let it go out empty?') },
    ];
    const msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card' });
    card.style.alignSelf = 'center';
    root.append(card, msg);
    runQuiz(ctx, card, msg, QS, (n, el) => {
      say(msg, L('ذاكرتك شغّالة. اليوم صفحتك تتكلّم: صوت وفيديو، وصفحة يستعملها الجميع.', 'Your memory is working. Today your page talks: sound, video, and a page everyone can use.'), 'gold');
      ctx.done(el);
    });
  } });

/* ===== 2 · the hook: the screen reader, with eyes closed ===== */
SCENES.push({ id: 'reader', star: true, name: ['أغمض عينيك', 'Close your eyes'], mins: 8,
  notes: [
    ['اطلب منه أن يغمض عينيه قبل أن يضغط ▶. إن تكلّم الجوال فليسمع فقط؛ وإن بقي صامتاً فاقرأ أنت الأسطر الظاهرة على الشاشة بصوت آلي بطيء.', 'Ask him to close his eyes before he taps ▶. If the phone speaks, he just listens; if it stays silent, read the lines on the screen aloud in a slow robot voice.'],
    ['الصفحتان متطابقتان للعين تقريباً. الفرق كله في الكود: نص بديل (alt) يصف الصورة، ونص رابط يقول أين يذهب.', 'The two pages look almost the same to the eye. The whole difference is in the code: alt text that describes the picture, and link text that says where it goes.'],
    ['قارئ الشاشة حقيقي وموجود في الجوال نفسه: TalkBack في أندرويد و VoiceOver في آيفون، من إعدادات «تسهيل الاستخدام». يجرّبه في البيت دقيقة واحدة.', 'Screen readers are real and built into the phone itself: TalkBack on Android and VoiceOver on iPhone, in the Accessibility settings. He tries one at home for a minute.'],
    ['حين لا يجد القارئ نصاً بديلاً قد يقرأ اسم الملف، مثل IMG_2041.jpg. لهذا لا تُنسى alt أبداً.', 'When there is no alt text, a screen reader may read the file name, like IMG_2041.jpg. That is why alt is never forgotten.'],
  ],
  render(root, ctx) {
    head(root, this, L('صفحة يسمعها الكفيف', 'A page a blind visitor hears'),
      [L('الكفيف يستعمل ', 'A blind visitor uses a '), l17Term('قارئ الشاشة', 'screen reader'), L(': برنامج يقرأ الصفحة بصوت مسموع. أغمض عينيك، ثم اضغط ▶ واسمع.', ': a program that reads the page aloud. Close your eyes, then tap ▶ and listen.')]);
    const hd = h('div', { class: 'l17-site-h' }, '⚽ ' + l17Club());
    const img1 = h('img', { class: 'l17-sp', src: L17_PIC.stadium, alt: '' }), img2 = h('img', { class: 'l17-sp', src: L17_PIC.team, alt: '' });
    const a1 = h('span', { class: 'l17-sa' }, L('اضغط هنا', 'Click here')), a2 = h('span', { class: 'l17-sa' }, L('اضغط هنا', 'Click here'));
    const site = h('div', { class: 'l17-site' }, h('div', { class: 'l17-site-url' }, 'alsuqur.example'),
      h('div', { class: 'l17-site-body' }, hd, h('div', { class: 'l17-site-pics' }, img1, img2), h('div', { class: 'l17-site-links' }, a1, a2)));
    const sub = h('div', { class: 'l17-sr', hidden: true }), msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    const cmp = h('div', { class: 'l17-cmp', hidden: true });
    card.style.alignSelf = 'center';
    const HEAD = L('عنوان، المستوى 1: نادي الصقور', 'Heading, level 1: Falcons Club');
    const BAD = [[hd, HEAD], [img1, L('صورة: IMG_2041.jpg', 'Image: IMG_2041.jpg')], [img2, L('صورة: IMG_2042.jpg', 'Image: IMG_2042.jpg')], [a1, L('رابط: اضغط هنا', 'Link: click here')], [a2, L('رابط: اضغط هنا', 'Link: click here')]];
    const GOOD = [[hd, HEAD], [img1, L('صورة: ملعب النادي في الليل، والجمهور يشجّع', 'Image: the club’s stadium at night, with the crowd cheering')], [img2, L('صورة: لاعبو الفريق يرفعون الكأس', 'Image: the team’s players lifting the cup')],
      [a1, L('رابط: ترتيب الدوري كاملًا', 'Link: the full league table')], [a2, L('رابط: احجز تذكرة المباراة القادمة', 'Link: book a ticket for the next match')]];
    let busy = false;
    const read = async lines => {
      busy = true; l17Hush(); site.classList.add('l17-dim'); sub.hidden = false;
      for (const [el, text] of lines) {
        if (!ctx.alive) return false;
        site.querySelectorAll('.l17-focus').forEach(x => x.classList.remove('l17-focus')); el.classList.add('l17-focus');
        sub.replaceChildren(h('i', {}, '🔊'), h('span', {}, text)); replay(sub, 'in'); l17Speak(text);
        await sleep(REDUCE ? 300 : 800 + text.length * 40);
      }
      if (!ctx.alive) return false;
      site.querySelectorAll('.l17-focus').forEach(x => x.classList.remove('l17-focus')); site.classList.remove('l17-dim');
      busy = false; return true;
    };
    ctx.off.push(l17Hush);
    const go2 = h('button', { class: 'btn big', type: 'button', hidden: true, onclick: async () => {
      if (busy) return;
      go2.hidden = true; card.hidden = true; msg.textContent = '';
      a1.textContent = L('ترتيب الدوري كاملًا', 'The full league table'); a2.textContent = L('احجز تذكرة المباراة القادمة', 'Book a ticket for the next match');
      if (!await read(GOOD)) return;
      cmp.hidden = false; card.hidden = false;
      runQuiz(ctx, card, msg, [{ q: L('الصفحة نفسها تقريباً للعين. ما الذي تغيّر في الكود؟', 'To the eye it is almost the same page. What changed in the code?'),
        opts: [[l17C(L('نص بديل `alt` يصف كل صورة، ونص رابط يقول أين يذهب', 'Alt text `alt` that describes each picture, and link text that says where it goes')), true], [L('الصور صارت أكبر', 'The pictures got bigger'), false], [L('تغيّر لون الصفحة', 'The page’s colour changed'), false]],
        ok: L('صحيح! والآن الكفيف يعرف ما في الصورة وأين يذهب الرابط.', 'Correct! Now a blind visitor knows what is in the picture and where the link goes.'),
        no: l17I(L('قارن الكودين فوق السؤال: ما الذي أُضيف إلى `<img>`؟ وماذا صار مكتوباً في الرابط؟', 'Compare the two codes above the question: what was added to `<img>`? And what does the link say now?')) }], (n, el) => {
        say(msg, L('الصفحة نفسها، لكنها الآن تتكلّم مع الجميع. هذا موضوع نصف درس اليوم.', 'The same page, but now it speaks to everyone. That is half of today’s lesson.'), 'gold');
        ctx.done(el);
      });
      l17Show(cmp);
    } }, L('▶ الصفحة نفسها، مكتوبة جيداً', '▶ The same page, written well'));
    const go1 = h('button', { class: 'btn big', type: 'button', onclick: async () => {
      if (busy) return;
      go1.hidden = true;
      if (!await read(BAD)) return;
      card.hidden = false;
      runQuiz(ctx, card, msg, [{ q: L('افتح عينيك. ماذا عرفت عن الصورتين والرابطين؟', 'Open your eyes. What did you learn about the two pictures and the two links?'),
        opts: [[L('لا شيء: لا أعرف ما في الصورتين، ولا أين يذهب الرابطان', 'Nothing: I do not know what the pictures show or where the links go'), true], [L('الصورتان لملعب وكأس', 'The pictures show a stadium and a cup'), false], [L('الرابطان للترتيب والتذاكر', 'The links go to the table and the tickets'), false]],
        ok: L('صحيح. الصفحة جميلة للعين، لكنها لا تقول شيئاً للكفيف.', 'Right. The page looks nice to the eye, but it tells a blind visitor nothing.'),
        no: L('هل قال القارئ شيئاً عن ملعب أو ترتيب؟ أم اسم ملف و «اضغط هنا» فقط؟', 'Did the reader say anything about a stadium or a table? Or only a file name and “click here”?') }], () => {
        go2.hidden = false; l17Show(go2);
      });
      l17Show(card);
    } }, L('▶ شغّل قارئ الشاشة', '▶ Start the screen reader'));
    cmp.append(
      h('div', { class: 'l17-cmpk' }, '❌ ' + L('قبل', 'Before')),
      ckCode('<img src="IMG_2041.jpg">\n<a href="ranking.html">' + L('اضغط هنا', 'click here') + '</a>'),
      h('div', { class: 'l17-cmpk' }, '✅ ' + L('بعد', 'After')),
      ckCode('<img src="IMG_2041.jpg" alt="' + L('ملعب النادي في الليل، والجمهور يشجّع', 'The club’s stadium at night, with the crowd cheering') + '">\n<a href="ranking.html">' + L('ترتيب الدوري كاملًا', 'the full league table') + '</a>'));
    root.append(site, sub, h('div', { class: 'row' }, go1, go2), cmp, card, msg);
  } });

/* ===== 3 · the play buttons: what the browser draws when you write controls ===== */
SCENES.push({ id: 'player', star: true, name: ['أزرار التشغيل', 'Play buttons'], mins: 5,
  notes: [
    ['هذا مشغّل مرسوم يشبه ما يرسمه المتصفح للفيديو. اطلب منه أن يقرأ اسم كل زر بالإنجليزية بعد أن يضغطه: play، pause، mute.', 'This is a drawn player like the one a browser draws for a video. Ask him to read each button’s English name after he taps it: play, pause, mute.'],
    ['الفكرة الكبيرة: هو لا يرسم هذه الأزرار أبداً. يكتب كلمة واحدة، controls، والمتصفح يرسمها كلها.', 'The big idea: he never draws these buttons himself. He writes one word, controls, and the browser draws them all.'],
    ['شكل الأزرار يختلف قليلاً من متصفح إلى آخر، لكن هذه الأزرار موجودة في المتصفحات المعروفة كلها.', 'The buttons look a little different in each browser, but the well-known browsers all have them.'],
  ],
  render(root, ctx) {
    head(root, this, L('أزرار يرسمها المتصفح لك', 'Buttons the browser draws for you'), L('هذا ملخص مباراة. اضغط ما يُطلب منك، واقرأ اسم كل زر بالإنجليزية.', 'This is a match summary. Tap what you are asked, and read each button’s English name.'));
    const LEN = 30;
    let t = 0, playing = false, k = 0, iv = 0;
    const ball = h('span', { class: 'l17-pball' }, '⚽');
    const big = h('button', { class: 'l17-pbig', type: 'button', 'aria-label': 'play', onclick: () => tap('big') }, '▶');
    const scr = h('div', { class: 'l17-pscr' }, h('img', { src: L17_PIC.stadium, alt: '' }), ball, big);
    const pp = h('button', { class: 'l17-pb l17-ppb', type: 'button', 'aria-label': 'play', onclick: () => tap('pp') }, '▶');
    const tm = h('span', { class: 'l17-ptm' }), fill = h('i'), track = h('button', { class: 'l17-ptrack', type: 'button', 'aria-label': 'seek', onclick: e => tap('track', e) }, h('span', {}, fill));
    const vol = h('button', { class: 'l17-pb', type: 'button', 'aria-label': 'mute', onclick: () => tap('vol') }, '🔊');
    const full = h('button', { class: 'l17-pb', type: 'button', 'aria-label': 'full screen', onclick: () => tap('full') }, '⛶');
    const player = h('div', { class: 'l17-player' }, scr, h('div', { class: 'l17-pbar' }, pp, tm, track, vol, full));
    const PARTS = [
      ['play', '▶', ['تشغيل', 'play'], ['اضغط زر التشغيل ▶ ليبدأ الفيديو.', 'Tap the play button ▶ to start the video.'], ['زر التشغيل هو المثلث ▶ في أسفل اليسار، أو في وسط الصورة.', 'The play button is the triangle ▶ at the bottom left, or in the middle of the picture.']],
      ['pause', '❚❚', ['إيقاف مؤقت', 'pause'], ['أوقفه لحظة: اضغط زر الإيقاف المؤقت ❚❚.', 'Stop it for a moment: tap the pause button ❚❚.'], ['زر الإيقاف المؤقت ❚❚ مكان زر التشغيل نفسه، في أسفل اليسار.', 'The pause button ❚❚ sits where the play button was, at the bottom left.']],
      ['seek', '━', ['شريط الوقت', 'time bar'], ['اقفز إلى لحظة الهدف: اضغط في آخر شريط الوقت.', 'Jump to the goal: tap near the end of the time bar.'], ['شريط الوقت هو الخط الطويل بين الوقت وزر الصوت.', 'The time bar is the long line between the time and the sound button.']],
      ['mute', '🔇', ['كتم الصوت', 'mute'], ['اكتم الصوت: اضغط زر الصوت 🔊.', 'Turn the sound off: tap the sound button 🔊.'], ['زر الصوت هو السمّاعة 🔊 قرب آخر الشريط.', 'The sound button is the speaker 🔊 near the end of the bar.']],
      ['full', '⛶', ['ملء الشاشة', 'full screen'], ['املأ الشاشة: اضغط زر ⛶.', 'Fill the screen: tap the ⛶ button.'], ['زر ملء الشاشة ⛶ هو آخر زر في الشريط.', 'The full-screen button ⛶ is the last button on the bar.']],
    ];
    const legend = h('div', { class: 'l17-legend' }, PARTS.map(p => h('span', { class: 'l17-lg' }, h('b', {}, p[1]), h('span', {}, '?'))));
    const ask = h('p', { class: 'q-text l17-ask' }), msg = h('p', { class: 'say' }), fin = h('div', { class: 'film-quiz', hidden: true });
    const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s) % 60).padStart(2, '0');
    const paint = () => {
      tm.textContent = clock(t) + ' / ' + clock(LEN); fill.style.width = (t / LEN * 100) + '%';
      pp.textContent = playing ? '❚❚' : '▶'; big.hidden = playing; ball.style.left = (6 + t / LEN * 80) + '%';
      player.classList.toggle('l17-playing', playing);
    };
    const stop = () => { playing = false; clearInterval(iv); iv = 0; paint(); };
    ctx.off.push(() => clearInterval(iv));
    /* until the five buttons are learnt the clip loops, so it is still playing when he is asked for ❚❚, however long he waits */
    const start = () => { playing = true; if (!iv) iv = setInterval(() => { t = Math.min(LEN, t + .25); if (t >= LEN && k < PARTS.length) t = 0; if (t >= LEN) stop(); else paint(); }, 250); paint(); };
    const tap = (id, e) => {
      const act = id === 'pp' ? (playing ? 'pause' : 'play') : id === 'big' ? 'play' : id === 'track' ? 'seek' : id === 'vol' ? 'mute' : 'full';
      const want = k < PARTS.length ? PARTS[k][0] : act;
      if (act !== want) { replay(player, 'shake'); Snd.play('bad'); say(msg, L(...PARTS[k][4]), 'no'); return; }
      if (act === 'play') start();
      else if (act === 'pause') stop();
      else if (act === 'seek') { const r = track.getBoundingClientRect(); t = e && r.width ? clamp((e.clientX - r.left) / r.width, 0, 1) * LEN : LEN * .8; paint(); }
      else if (act === 'mute') vol.textContent = vol.textContent === '🔊' ? '🔇' : '🔊';
      else { player.classList.add('l17-pfull'); l17Later(ctx, () => player.classList.remove('l17-pfull'), 1600); }
      if (k >= PARTS.length) { Snd.play('click'); return; }
      const lg = legend.children[k];
      lg.classList.add('l17-on'); lg.lastChild.textContent = L(PARTS[k][2][0], PARTS[k][2][1]) + ' · ' + L(PARTS[k][2][1], PARTS[k][2][0]);
      Snd.play('good'); k++;
      if (k < PARTS.length) { ask.textContent = L(...PARTS[k][3]); say(msg, L('صحيح! اقرأ اسمه بالإنجليزية: ', 'Correct! Read its English name: ') + PARTS[k - 1][2][1], 'ok'); return; }
      ask.textContent = L('خمسة أزرار، ولم ترسم أنت أيّاً منها.', 'Five buttons, and you drew none of them.');
      say(msg, L('هذه الأزرار معاً تسمّى أزرار التشغيل والإيقاف (controls).', 'Together these buttons are called the controls.'), 'ok');
      fin.hidden = false; l17Show(fin);
    };
    fin.append(h('p', { class: 'q-text' }, L('المتصفح يرسم هذه الأزرار حين تكتب كلمة واحدة في وسم الفيديو. ما هي؟', 'The browser draws these buttons when you write one word in the video tag. Which word?')),
      options(shuffle([[l17C('`controls`'), true], [l17C('`poster`'), false], [l17C('`alt`'), false]]), (ok, el) => {
        if (!ok) { say(msg, L('ابحث عن الكلمة التي معناها «أزرار التشغيل والإيقاف».', 'Look for the word that means “the play and stop buttons”.'), 'no'); return; }
        say(msg, l17I(L('صحيح: `controls`. كلمة واحدة، وخمسة أزرار جاهزة. الآن تكتبها بيدك.', 'Correct: `controls`. One word, and five ready-made buttons. Now you type it yourself.')), 'gold');
        ctx.done(el);
      }));
    ask.textContent = L(...PARTS[0][3]);
    paint();
    root.append(player, legend, ask, msg, fin);
  } });

/* ===== 4 · sound: <audio> without and with controls ===== */
SCENES.push({ id: 'audio', star: true, name: ['صوت المعلّق', 'Commentator'], mins: 6,
  notes: l17Notes([
    ['دعه يشغّل الكود كما هو أولاً: الجملة تظهر، والصوت لا يظهر أبداً. بدون controls يكون الصوت في الصفحة لكن بلا أزرار، فلا يراه أحد ولا يشغّله أحد.', 'Let him run the code as it is first: the sentence shows, the sound never does. Without controls the sound is in the page but has no buttons, so nobody sees it or plays it.'],
    ['ملف الصوت امتداده `.mp3`، ويكون في مجلد الموقع بجانب الصفحة. هنا الملفات مرسومة فقط: الشريط فوق المحرّر هو مجلد site.', 'A sound file ends in .mp3 and sits in the site folder beside the page. Here the files are only drawn: the strip above the editor is the site folder.'],
    ['بعد أن يظهر المشغّل: يضغط ▶ داخل المعاينة. المعلّق «يصرخ» على الشاشة لأن المعاينة لا تصدر صوتاً هنا.', 'Once the player shows: he taps ▶ inside the preview. The commentator “shouts” on the screen, because the preview makes no sound here.'],
  ]),
  render(root, ctx) {
    head(root, this, L('صوت المعلّق في صفحتك', 'The commentator’s voice in your page'),
      [l17Term('صوت', 'audio'), h('span', {}, rich(L(': الوسم `<audio>` يضع ملف صوت `.mp3` في الصفحة. شغّل الكود كما هو أولاً: أين الصوت؟', ': the `<audio>` tag puts an `.mp3` sound file on the page. Run the code as it is first: where is the sound?')))]);
    const card = h('div', { class: 'panel q-card', hidden: true }), msg = h('p', { class: 'say' });
    card.style.alignSelf = 'center';
    const start = L('<p>📢 صوت المعلّق لحظة الهدف:</p>', '<p>📢 The commentator at the moment of the goal:</p>') + '\n<audio src="goal.mp3"></audio>';
    const au = d => d.querySelector('body audio');
    const ed = l17Editor({ start, file: 'site/media.html', keys: [L17_CONTROLS], caret: '></audio>',
      goals: [
        l17SpaceGoal(),
        { t: L('ملف الصوت `goal.mp3` في `<audio>`', 'The sound file `goal.mp3` in `<audio>`'), ok: (d, c) => !!au(d) && l17Att(c, 'audio', 'src') === 'goal.mp3',
          hint: (d, c) => (l17Bare(c, 'audio', 'src') ? l17Quotes('src="goal.mp3"') : L('ملف الصوت في المجلد اسمه `goal.mp3`: `<audio src="goal.mp3">`', 'The sound file in the folder is called `goal.mp3`: `<audio src="goal.mp3">`')) },
        { t: L('أزرار التشغيل `controls`', 'The play buttons: `controls`'), ok: d => !!au(d) && au(d).hasAttribute('controls'),
          hint: (d, c) => (/controls/i.test(c) ? L('كلمة `controls` خارج وسم الفتح. ضعها داخل `<audio …>`، قبل علامة `>`.', 'The word `controls` is outside the opening tag. Put it inside `<audio …>`, before the `>` sign.')
            : L('انظر إلى المعاينة: الجملة ظهرت، والصوت لا! بدون أزرار لا يظهر. داخل وسم الفتح، بعد `"goal.mp3"`، اضغط مفتاح `controls`: يكتب مسافة ثم الكلمة.', 'Look at the preview: the sentence shows, the sound does not! Without buttons it never shows. Inside the opening tag, after `"goal.mp3"`, tap the `controls` key: it types a space, then the word.')) },
        l17ClosedGoal(),
      ],
      pass: L('ظهر المشغّل! اضغط ▶ داخل المعاينة لتسمع المعلّق.', 'The player appeared! Tap ▶ inside the preview to hear the commentator.'),
      onPass: () => {
        card.hidden = false;
        runQuiz(ctx, card, msg, [{ q: L('قبل أن تكتب controls، ماذا أظهرت الصفحة مكان الصوت؟', 'Before you wrote controls, what did the page show where the sound is?'),
          opts: [[L('لا شيء: الصوت في الصفحة، لكن بلا أزرار فلا يظهر', 'Nothing: the sound is in the page, but with no buttons it does not show'), true], [L('مشغّلاً كاملاً بأزراره', 'A whole player with its buttons'), false], [L('رسالة خطأ حمراء', 'A red error message'), false]],
          ok: L('صحيح. بدون controls لا يظهر مشغّل الصوت أبداً.', 'Correct. Without controls the sound player never shows.'),
          no: L('اضغط «↺ من البداية» ثم «▶ شغّل» لترى الصفحة بدون controls مرة أخرى.', 'Press “↺ Start over”, then “▶ Run”, to see the page without controls again.') }], (n, el) => {
          ckSay(msg, L('`<audio src="goal.mp3" controls>`: الملف، ثم الأزرار. هذا كل ما يحتاجه الصوت.', '`<audio src="goal.mp3" controls>`: the file, then the buttons. That is all a sound needs.'), 'gold');
          ctx.done(el);
        });
        l17Later(ctx, () => l17Show(card), 500);
      } });
    root.append(l17Files(['goal.mp3', 'match.mp4', 'match.jpg']), ed.el, card, msg);
  } });
