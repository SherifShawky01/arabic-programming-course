/* ===== shared scene helpers ===== */
function head(root, sc, title, sub) {
  const n = STARS().indexOf(sc) + 1;
  root.append(h('header', { class: 'sc-head' },
    h('div', { class: 'kicker' }, (n ? L('المحطة ', 'Station ') + n + ' · ' : '') + L(...sc.name)),
    h('h1', { class: 'sc-title' }, title),
    sub && h('p', { class: 'sc-sub' }, sub)));
}
function extras(root, ids) {
  const items = ids.map(id => LINKS[id]).filter(Boolean);
  if (items.length) root.append(h('div', { class: 'extras' }, items.map(k => h('a', { class: 'extra', href: k.url, target: '_blank', rel: 'noopener' }, (k.kind === 'v' ? '🎬 ' : '🧭 ') + L(k.ar, k.en)))));
}
/* a row of answer buttons: list = [[label, isRight], ...] */
function options(list, done) {
  const box = h('div', { class: 'opts' });
  list.forEach(([label, right]) => box.append(h('button', { class: 'opt', type: 'button', onclick: e => {
    const b = e.currentTarget;
    if (box.dataset.locked) return;
    if (right) { b.classList.add('right'); box.dataset.locked = 1; Snd.play('good'); }
    else { replay(b, 'wrong'); Snd.play('bad'); }
    done(right, b);
  } }, label)));
  return box;
}
