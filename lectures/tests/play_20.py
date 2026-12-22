"""Plays lesson 20 from start to finish like a student, on a 375x812 phone, with real taps and real typing.
The CSS is typed into the practice editor the way Mazen types it: the symbol keys ({ } : ; # .) and the word keys
are tapped on the screen, everything else comes from the keyboard. The caret is moved with the keyboard (Home, End, arrows).
Every DevTools drawing is compared with the sizes the browser really gave the page in the phone preview.
Run:  python tests/play_20.py   (after  python build.py 20)
Prints one line per station and a final  RESULT: PASS 20 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '20'
ROOT = Path(__file__).resolve().parent.parent
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
SHOTS.mkdir(exist_ok=True)
try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

errors = []
SYMS = set('{}:;#.')

# what the browser must accept (lint '' ) and refuse (lint names the mistake); checked inside the lecture's own page
LINT_OK = ['.box { padding: 0; }', '.box{padding:20px}', '.box {\n  padding:   20px  ;\n}', '.box { border: red solid 2px }',
           '.box { border: solid 2px red; }', '.box { margin: 0 auto; }', '.box { padding: 10px 20px 5px 0 }',
           '.box { box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3); }', '.box { background: rgb(255, 0, 0); }',
           '/* note */ .box { width: 200px; }', '* { outline: 1px solid red; }', 'div, span { width: 150px; }',
           '.box { border-radius: 50%; }', '.box { width: 12.5px; }', '.box { padding: 20px }\n.card { margin: 15px }', '']
LINT_BAD = [('.box { padding: 20; }', '20px'), ('.box { padding: 20 px; }', 'مسافة'), ('.box { padding: ٢٠px; }', 'بالإنجليزية'),
            ('.box { padding: 20px؛ }', 'عربية'), ('.box { padding: 20px\n  width: 200px; }', 'ينقص'), ('.box { paddng: 20px; }', 'padding'),
            ('.box { padding = 20px; }', '='), ('.box { padding 20px; }', 'padding: 20px'), ('. box { padding: 20px; }', 'بعد'),
            ('.box { padding: 10px, 20px; }', 'فواصل'), ('.box { box-sizing: border box; }', 'شَرطة'), ('.box { box-shadow: 4px gray; }', 'الظلّ'),
            ('.box { border-radius: 50 %; }', 'مسافة'), ('.box { padding: 20px; ', 'لم تُغلق'), ('.box { padding: 20px; }}', 'زائد'),
            ('{ padding: 20px; }', 'المحدِّد'), ('padding: 20px;', 'خارج'), ('.box { width: ; }', 'القيمة'),
            ('.box { border: 4px solidd green; }', 'ثلاث كلمات'), ('.box { pad ding: 20px; }', 'المتصفح لا يعرف'), ('.box { padding: 1px 2px 3px 4px 5px; }', 'أربع'),
            # from the review: commas Chromium forgives (it draws the border), refused everywhere; a curve with no unit names 50%
            ('.box { border: 2px, solid, red; }', 'فواصل'), ('.box { border: 2px solid red, ; }', 'فواصل'), ('.box { outline: 1px, solid, red; }', 'فواصل'),
            ('.box { border-radius: 50; }', '50%')]


class Fail(Exception):
    pass


def check(cond, why):
    if not cond:
        raise Fail(why)


def norm(t):
    return re.sub(r'\s+', ' ', t.replace('⁦', '').replace('⁩', '')).strip()


def run(page):
    stars = lambda: int(page.locator('#starNum').inner_text())
    scene = lambda: page.locator('#stage .scene').get_attribute('id').replace('scene-', '')
    S = '#stage '
    kb = page.keyboard

    def no_scroll(where):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))
        check('`' not in page.locator('#stage').inner_text(), '%s: a backtick shows on the screen (code not turned into a code chip)' % where)
        page.locator('#btnNotes').click()
        bad = page.evaluate(r"""() => [...document.querySelectorAll('#notes li')].map(li => li.textContent)
            .filter(t => t.includes('`') || /[<>]|="/.test(t.replace(/⁦[^⁩]*⁩/g, '')))""")
        page.locator('#btnNotes').click()
        check(not bad, '%s: a presenter note has code outside the isolate marks: %r' % (where, bad[:2]))

    def shot(name):
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def says(where, has=None, kind='no'):
        """the station's own message (outside the editor) shows `kind` with the words `has`"""
        loc = page.locator(S + '.scene > p.say').last
        for _ in range(20):
            if kind in (loc.get_attribute('class') or '').split():
                break
            page.wait_for_timeout(100)
        cls, t = loc.get_attribute('class') or '', norm(loc.inner_text())
        check(kind in cls.split(), '%s: the message is not %r (%r: %r)' % (where, kind, cls, t))
        check(len(t) > 5 and '`' not in t, '%s: no message text, or a backtick shows: %r' % (where, t))
        if has:
            check(has in t, '%s: the message does not say %r: %r' % (where, has, t))

    def still(el):
        """the card scrolls into view smoothly after it appears: wait until the button stands still under the finger"""
        same, y0 = 0, None                    # the scroll starts up to 0.5 s after the card appears: three equal reads in a row
        for _ in range(40):
            y = el.evaluate('e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width]; }')   # the card also flips sideways
            same = same + 1 if y == y0 else 0
            if same >= 3:
                return
            y0 = y
            page.wait_for_timeout(150)

    def opt(text):
        want = norm(text)
        for _ in range(50):
            for el in page.locator(S + '.opts:not([data-locked]) .opt:visible').all():   # not the answered question, still on screen for a moment
                if norm(el.inner_text()).replace(' ', '') == want.replace(' ', ''):   # WebKit leaves out the space before a code chip that wrapped to a new line
                    still(el)
                    el.click()
                    return
            page.wait_for_timeout(200)
        raise Fail('option %r not found; visible: %r' % (text, [norm(t) for t in page.locator(S + '.opt:visible').all_inner_texts()]))

    def wrong_then_right(where, wrong, right):
        opt(wrong)
        says(where)
        opt(right)

    def finish(sid, before):
        try:
            page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=6000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %s)' % (sid, stars(), before + 1))
        no_scroll(sid)
        print('ok  %-11s star %d' % (sid, before + 1))

    def nxt(expect):
        page.locator('#next').click()
        page.wait_for_timeout(350)
        check(scene() == expect, 'expected scene %s, got %s' % (expect, scene()))
        no_scroll(expect + ' (on open)')

    # ---------- the practice editor, used like a student ----------
    ta = lambda: page.locator(S + '.ck-ta')
    code = lambda: ta().input_value()
    frame = lambda: page.frame_locator(S + '.ck-frame')

    def key(label):
        k = page.locator(S + '.ck-key', has_text=re.compile('^' + re.escape(label) + '$'))
        check(k.count() > 0, 'no key %r above the code box' % label)
        k.first.tap()

    def focus(where='end'):
        ta().click()
        kb.press('Control+Home' if where == 'start' else 'Control+End')

    def typ(text, words=()):
        """symbols and word keys are tapped on screen, newlines are Enter, the rest is typed"""
        words = sorted(words, key=len, reverse=True)
        i, buf = 0, ''
        while i < len(text):
            w = next((w for w in words if text.startswith(w, i)), None)
            c = text[i]
            if w or c in SYMS or c == '\n':
                if buf:
                    kb.type(buf); buf = ''
                if w:
                    key(w); i += len(w); continue
                if c == '\n':
                    kb.press('Enter')
                else:
                    key(c)
            else:
                buf += c
            i += 1
        if buf:
            kb.type(buf)

    def go_line(n):
        focus('start')
        for _ in range(n - 1):
            kb.press('ArrowDown')
        kb.press('End')

    def caret():
        return ta().evaluate('t => t.selectionStart')

    def caret_after(text):
        i = code().find(text)
        check(i >= 0, 'cannot find %r in the code' % text)
        ta().evaluate('(t, p) => { t.focus(); t.setSelectionRange(p, p); }', i + len(text))

    def caret_at(p):
        """his tap in the code box at offset p (after «▶ Run» took the focus)"""
        ta().evaluate('(t, p) => { t.focus(); t.setSelectionRange(p, p); }', p)

    def select(text):
        i = code().find(text)
        check(i >= 0, 'cannot find %r in the code' % text)
        ta().evaluate('(t, r) => { t.focus(); t.setSelectionRange(r[0], r[1]); }', [i, i + len(text)])

    def replace(old, new, words=()):
        """select a piece of the code and type over it"""
        select(old)
        kb.press('Delete')
        typ(new, words)

    def run_code():
        page.locator(S + '.ck-run').click()
        page.wait_for_timeout(300)

    def goal_ok(i):
        return 'ck-ok' in (page.locator(S + '.ck-goals li').nth(i).get_attribute('class') or '').split()

    def ck_hint(where, has=None):
        """a wrong answer: the editor's message is red and literally names the problem"""
        loc = page.locator(S + '.ck-code .say')
        cls, t = loc.get_attribute('class') or '', norm(loc.inner_text())
        check('no' in cls.split(), '%s: the code was accepted, or no red hint (%r: %r)' % (where, cls, t))
        check(len(t) > 5 and '`' not in t, '%s: no hint text, or a backtick shows: %r' % (where, t))
        if has:
            check(has in t, '%s: the hint does not say %r: %r' % (where, has, t))

    def passed(where):
        loc = page.locator(S + '.ck-code .say')
        cls = (loc.get_attribute('class') or '').split()
        check('ok' in cls or 'gold' in cls, '%s: the right code was refused: %r' % (where, norm(loc.inner_text())))

    def cleared():
        ta().click(); kb.press('Control+a'); kb.press('Delete')

    # the element's sizes in the phone preview, as the browser laid it out there: [content w, content h, w, h]
    BOX = '''e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(), n = v => parseFloat(v) || 0;
        return [r.width - n(s.paddingLeft) - n(s.paddingRight) - n(s.borderLeftWidth) - n(s.borderRightWidth),
                r.height - n(s.paddingTop) - n(s.paddingBottom) - n(s.borderTopWidth) - n(s.borderBottomWidth), r.width, r.height,
                [n(s.paddingTop), n(s.paddingRight), n(s.paddingBottom), n(s.paddingLeft)], [n(s.borderTopWidth), n(s.borderRightWidth), n(s.borderBottomWidth), n(s.borderLeftWidth)]]; }'''

    def preview(sel, i=0):
        return frame().locator(sel).nth(i).evaluate(BOX)

    def dev_agree(where, sel):
        """the DevTools drawing under the phone holds the same numbers as the element in the preview"""
        pv = preview(sel)
        check(page.locator(S + '.l20-dv').is_visible(), '%s: DevTools is not shown' % where)
        cw, ch = [x.strip() for x in norm(page.locator(S + '.l20-ly-content').inner_text()).split('×')]
        if cw != '?':
            check(abs(float(cw) - pv[0]) < .01, '%s: DevTools says the content is %s wide, the preview %s' % (where, cw, pv[0]))
        check(abs(float(ch) - pv[1]) < .01, '%s: DevTools says the content is %s high, the preview %s' % (where, ch, pv[1]))
        nums = lambda k: [norm(t) for t in page.locator(S + '.l20-ly-%s > .l20-n' % k).all_inner_texts()]
        for k, got in (('padding', pv[4]), ('border', pv[5])):
            want = ['–' if not v else str(round(v * 100) / 100).rstrip('0').rstrip('.') for v in got]
            check(nums(k) == want, '%s: DevTools %s %r, the preview %r' % (where, k, nums(k), want))
        if page.locator(S + '.l20-dv-tip').is_visible():
            w, h = [float(x) for x in norm(page.locator(S + '.l20-dv-tip span').inner_text()).split('×')]
            check(abs(w - pv[2]) < .01 and abs(h - pv[3]) < .01, '%s: the DevTools label says %s × %s, the preview %s × %s' % (where, w, h, pv[2], pv[3]))
        return pv

    def number(v):
        page.locator(S + '.l20-num').fill(v)
        page.locator(S + '.l20-check').click()
        page.wait_for_timeout(150)

    # ---------- the checks themselves, in the lecture's own browser: the helper part of scenes-a.js, with Arabic L() ----------
    src = (ROOT / 'src' / 'lesson-20' / 'scenes-a.js').read_text(encoding='utf-8')
    helpers = src[:src.index('/* ===== 0 · welcome')]
    page.evaluate('''() => { const L = (a, b) => a, ckIso = s => s, rich = s => [s], REDUCE = true;
        const h = (tag, attrs, ...kids) => { const e = document.createElement(tag);
            for (const k in attrs || {}) { const v = attrs[k]; if (v == null || v === false) continue;
                if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v; else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v); }
            e.append(...kids.flat(Infinity).filter(x => x != null && x !== false).map(x => (x instanceof Node ? x : String(x)))); return e; };
        %s
        window.__l20 = { l20Lint, l20Meter, l20Base }; }''' % helpers)
    for c in LINT_OK:
        r = page.evaluate('c => __l20.l20Lint(c)', c)
        check(r == '', 'lint refused correct CSS %r: %r' % (c, r))
    for c, has in LINT_BAD:
        r = norm(page.evaluate('c => __l20.l20Lint(c)', c))
        check(r and has in r, 'lint did not refuse %r with %r: %r' % (c, has, r))
    m = page.evaluate('''() => { const { l20Meter, l20Base } = __l20, M = l20Meter(document.body, { base: l20Base, body: '<div class="box">x</div><span>y</span>' }, () => 320), w = c => M.at(c).q('.box').getBoundingClientRect().width;
        const out = [w('.box{width:200px;padding:20px;border:5px solid green}'), w('.box{width:200px;padding:20px;border:5px solid green;box-sizing:border-box}'),
                w('.box { border: green 5px solid; padding: 0 20px; width: 200px }'), w('div { width: 150px }'), w('body { margin: 0 } .box { width: 100% }')];
        let W = 320; const N = l20Meter(document.body, { base: l20Base, body: '<div class="box">x</div>' }, () => W), v = () => N.at('body { margin: 0 }').q('.box').getBoundingClientRect().width;
        out.push(v()); W = 500; out.push(v());          /* the phone turned: same CSS, new width */
        document.querySelectorAll('body > l20-measure').forEach(e => e.remove()); return out; }''')
    check(m == [250, 200, 250, 150, 320, 320, 500], 'the meter measured %r, expected [250, 200, 250, 150, 320, 320, 500]' % m)
    print('ok  checks      %d accepted, %d refused, the meter adds up' % (len(LINT_OK), len(LINT_BAD)))

    # ----- 0 welcome -----
    check(scene() == 'welcome', 'the lecture did not open on the welcome scene')
    check(stars() == 0, 'stars should start at 0')
    total = int(page.locator('#starOf').inner_text().replace('/', ''))
    check(total == 16, 'expected 16 star stations, the page says %d' % total)
    no_scroll('welcome')
    shot('welcome')
    page.locator(S + '.btn.big').click()
    page.wait_for_timeout(350)
    check(scene() == 'warm', 'the welcome button did not open the warm-up')

    # ----- 1 warm -----
    n = stars()
    wrong_then_right('warm', 'h1', 'color')
    shot('warm')
    wrong_then_right('warm', '#star', '.star')
    wrong_then_right('warm', 'أخضر 🟢', 'أحمر 🔴')
    finish('warm', n)

    # ----- 2 gift: the four layers -----
    nxt('gift'); n = stars()
    page.locator(S + '.l20-gbox2').click(); says('gift (another box)', 'صندوق آخر')
    page.locator(S + '[data-part=content]').click()
    page.locator(S + '[data-part=content]').click(); says('gift (the gift is not the bubble wrap)', 'الغلاف الفقاعي')
    page.locator(S + '[data-part=padding]').click(position={'x': 6, 'y': 6})
    says('gift (right: the layer’s name)', 'هذه طبقة الحشوة', 'ok')
    page.locator(S + '[data-part=padding]').click(position={'x': 6, 'y': 6}); says('gift (bubble wrap is not the cardboard)', 'الكرتون')
    bb = page.locator(S + '[data-part=border]').bounding_box()   # a click position counts from the padding box: tap the band itself
    page.mouse.click(bb['x'] + 6, bb['y'] + bb['height'] / 2)
    check(page.evaluate('p => document.elementFromPoint(p[0], p[1]).dataset.part', [bb['x'] + 6, bb['y'] + bb['height'] / 2]) == 'border', 'gift: the cardboard band is not under the finger')
    page.mouse.click(bb['x'] + 6, bb['y'] + bb['height'] / 2); says('gift (cardboard is not the shelf space)', 'الفراغ')
    page.locator(S + '[data-part=margin]').click()
    check(page.locator(S + '.l20-found .chip').count() == 4, 'gift: the four layers are not all listed')
    shot('gift')
    wrong_then_right('gift', 'الهامش (margin)', 'الحشوة (padding)')
    wrong_then_right('gift', 'الحشوة (padding)', 'الهامش (margin)')
    finish('gift', n)

    # ----- 3 size: width and height -----
    nxt('size'); n = stars()
    W = ['width', 'height', 'px']
    check(caret() == code().index('\n}'), 'size: the caret does not wait on the empty line inside the rule')
    run_code(); ck_hint('size (nothing typed)', 'width: 200px')
    key('width')                                  # before he taps the box: the key lands on the empty line
    check('gold;\n  width\n}' in code(), 'size: the first key did not land inside the rule (%r)' % code())
    typ(': 200;')
    run_code(); ck_hint('size (200 with no unit)', '200px')
    replace('200', '200 px')
    run_code(); ck_hint('size (a space before px)', 'مسافة')
    replace('200 px', '٢٠٠px')
    run_code(); ck_hint('size (Arabic digits)', 'بالإنجليزية')
    replace('٢٠٠px;', '200px؛')
    run_code(); ck_hint('size (an Arabic semicolon)', 'عربية')
    replace('؛', '\n  height: 100px', W)              # refused: the ; between the two lines is missing
    run_code(); ck_hint('size (a missing ;)', 'ينقص')
    caret_after('200px'); key(';')                 # no ; after the last line: fine
    run_code(); passed('size')
    check(frame().locator('.box').evaluate('e => [e.offsetWidth, e.offsetHeight]') == [200, 100], 'size: the preview box is not 200 × 100')
    dev_agree('size', '.box')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('size')
    wrong_then_right('size', 'سنتيمتر', 'بكسل (pixel): نقاط صغيرة على الشاشة، وهي وحدة القياس')
    finish('size', n)

    # ----- 4 padding -----
    nxt('padding'); n = stars()
    W = ['padding', 'px']
    focus(); go_line(3)
    typ('paddng: 20px;')
    run_code(); ck_hint('padding (a typo in the name)', 'padding')
    replace('paddng', 'padding', W)
    replace('20px', '20')
    run_code(); ck_hint('padding (20 with no unit)', '20px')
    replace('20;', '0;')
    run_code(); ck_hint('padding (0)', '0')
    replace('padding: 0;', 'padding-top: 20px;')
    run_code(); ck_hint('padding (one side only)', 'بعض الجهات')
    replace('padding-top: 20px;', 'padding: 10px, 20px;', W)
    run_code(); ck_hint('padding (a comma)', 'فواصل')
    replace(',', '')
    run_code(); passed('padding')                   # two values, the shorthand: accepted
    dev_agree('padding', '.box')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('padding')
    wrong_then_right('padding', 'لأن الحشوة صفراء دائماً', 'لأنها داخل الصندوق، فيملؤها لون خلفيته')
    finish('padding', n)

    # ----- 5 border -----
    nxt('border'); n = stars()
    check(caret() == code().index('\n}'), 'border: the caret does not wait on the empty line')
    key('border'); key(':'); kb.type(' 4px'); key('green'); key(';')
    check('border: 4px green;' in code(), 'border: the green key did not add a space before the word (%r)' % code())
    run_code(); ck_hint('border (no line style)', 'none')
    caret_after('4px'); key('solid')
    check('border: 4px solid green;' in code(), 'border: the solid key did not insert " solid" (%r)' % code())
    replace('border:', 'border-top:')
    run_code(); ck_hint('border (top only)', 'بعض الجهات')
    replace('border-top: 4px solid green;', 'border: 4px, solid, green;')   # Chromium draws it; refused, as on an iPhone
    run_code(); ck_hint('border (commas)', 'فواصل')
    replace('border: 4px, solid, green;', 'border: 4px solid gold;')       # gold on the gold box: no border to see
    run_code(); ck_hint('border (the colour of the background)', 'لون خلفية')
    replace('border: 4px solid gold;', 'border: green solid 4px')   # any order, no final ;
    run_code(); passed('border')
    dev_agree('border', '.box')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('border')
    wrong_then_right('border', 'السُّمك', 'نوع الخط: خطّ متصل')
    wrong_then_right('border', 'رقم أكبر', 'نوع الخط، مثل solid')
    finish('border', n)

    # ----- 6 margin -----
    nxt('margin'); n = stars()
    W = ['margin', 'px']
    focus(); go_line(2)
    typ('margin: 0;', W)
    run_code(); ck_hint('margin (0)', 'لا مسافة')
    replace('0;', '0 auto;')
    run_code(); ck_hint('margin (0 auto)', 'لا مسافة')
    replace('margin: 0 auto;', 'margin-left: 15px;', W)
    run_code(); ck_hint('margin (left only)', 'على الجانب فقط')
    replace('margin-left: 15px;', 'margin: 0 15px;', W)
    run_code(); ck_hint('margin (only right and left)', 'على الجانب فقط')
    replace('.card', 'card')
    run_code(); ck_hint('margin (no dot)', 'نقطة')
    replace('card {', '#card {')
    run_code(); ck_hint('margin (# for a class)', 'للمعرّف')
    replace('#card', '.card')
    replace('0 15px', '15px 0')                     # 0 with no unit: fine
    run_code(); passed('margin')
    gaps = frame().locator('.card').evaluate_all('cs => cs.slice(1).map((c, i) => Math.round((c.getBoundingClientRect().top - cs[i].getBoundingClientRect().bottom) * 100) / 100)')
    check(gaps == [15, 15], 'margin: the gaps between the cards in the preview are %r, not 15' % gaps)
    dev_agree('margin', '.card')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('margin')
    wrong_then_right('margin', 'أبيض مثل البطاقة', 'بلا لون: هو خارج الصندوق، فترى خلفية الصفحة خلفه')
    finish('margin', n)

    # ----- 7 gaps: padding or margin? -----
    nxt('gaps'); n = stars()
    order = ['pad', 'mar', 'mar', 'pad', 'mar', 'pad']
    for i, kind in enumerate(order):
        check(page.locator(S + '.l20-g-on').get_attribute('data-i') == str(i), 'gaps: gap %d is not the striped one' % (i + 1))
        if i in (0, 1):
            page.locator(S + ('.l20-pick-mar' if kind == 'pad' else '.l20-pick-pad')).click()
            says('gaps (wrong kind %d)' % (i + 1), 'داخل' if kind == 'pad' else 'خارج')
            if i == 0:
                shot('gaps')
        page.locator(S + '.l20-pick-' + kind).click()
        page.wait_for_timeout(120)
    check(page.locator(S + '.l20-g-pad').count() == 3 and page.locator(S + '.l20-g-mar').count() == 3, 'gaps: the six gaps are not coloured')
    finish('gaps', n)
    shot('gaps-done')

    # ----- 8 measure: the real width -----
    nxt('measure'); n = stars()
    W = ['width', 'padding', 'border', 'px']
    check(caret() == code().index('\n}'), 'measure: the caret does not wait on the empty line')
    typ('width: 200px;\n  box-sizing: border-box;\n  padding: 20px;\n  border: 5px', W); key('solid'); kb.type(' green;')
    run_code(); ck_hint('measure (border-box too early)', 'box-sizing')
    replace('\n  box-sizing: border-box;', '')
    replace('padding: 20px;', 'padding: 100px;')    # refused: «200 exactly» could never fit it inside 200
    run_code(); ck_hint('measure (padding 100px)', 'كبيران جداً')
    replace('padding: 100px;', 'padding: 20px;')
    run_code(); passed('measure')
    pv = dev_agree('measure', '.box')
    check(pv[2] == 250, 'measure: the box in the preview is %s wide, not 250' % pv[2])
    ruler = frame().locator('.ruler').evaluate('e => e.getBoundingClientRect().width')
    check(ruler == 200, 'measure: the green line is %s, not 200' % ruler)
    check(not page.locator(S + '.l20-dv-tip').is_visible(), 'measure: the answer (the DevTools label) shows before he answers')
    page.locator(S + '.l20-ask-card').wait_for(state='visible', timeout=4000)
    shot('measure')
    number('200'); says('measure (the content only)', 'المحتوى فقط')
    number('225'); says('measure (one side)', 'جهة واحدة')
    number('abc'); says('measure (not a number)', 'رقماً')
    replace('padding: 20px;', 'padding: 0;')        # he changes the code after the pass: no number is judged against it
    run_code(); ck_hint('measure (padding 0 after the pass)', '0')
    number('210'); says('measure (code changed)', 'صحّح الكود')
    replace('padding: 0;', 'padding: 15px;')       # a second passing code: the next station must start from this one
    run_code(); passed('measure (again)')
    number('٢٤٠')                                  # Arabic digits: his phone keyboard (200 + 15 + 15 + 5 + 5)
    says('measure (right)', '240', 'ok')
    check(page.locator(S + '.l20-dv-tip').is_visible(), 'measure: the DevTools label did not appear')
    dev_agree('measure (label)', '.box')
    wrong_then_right('measure', 'لأن المتصفح أخطأ في الحساب', 'لأن width عرض المحتوى فقط، والحشوة والحدّ يُضافان من الجهتين')
    wrong_then_right('measure (from code alone)', '163 بكسل', '176 بكسل')
    finish('measure', n)
    shot('measure-done')
    his = code()

    # ----- 9 sizing: box-sizing -----
    nxt('sizing'); n = stars()
    check(code().startswith(his.rstrip('}').rstrip()) and 'padding: 15px;' in code(), 'sizing: the box does not start from his latest code at «Measure» (%r)' % code())
    check(caret() == code().rindex('\n}'), 'sizing: the caret does not wait on the new empty line')
    run_code(); ck_hint('sizing (nothing added)', 'box-sizing')
    caret_at(code().rindex('\n}'))
    kb.type('box-sizing: border box;')
    run_code(); ck_hint('sizing (border box with a space)', 'شَرطة')
    replace('box-sizing: border box;', '')
    key('box-sizing'); key(':'); key('border-box'); key(';')
    check('box-sizing: border-box;' in code(), 'sizing: the keys did not write box-sizing: border-box; (%r)' % code())
    replace('padding: 15px;', 'padding: 100px;')    # the review's trap: padding and border alone are 210, wider than 200
    run_code(); ck_hint('sizing (padding too big for 200)', '200 أو أكثر')
    replace('padding: 100px;', 'padding: 15px;')
    run_code(); passed('sizing')
    pv = dev_agree('sizing', '.box')
    check(pv[2] == 200, 'sizing: the box in the preview is %s wide, not 200' % pv[2])
    check(norm(page.locator(S + '.l20-ly-content').inner_text()).startswith('?'), 'sizing: the content width shows before he answers')
    shot('sizing')
    number('200'); says('sizing (the whole box)', 'الصندوق كله')
    number('160')                                    # 200 - 15 - 15 - 5 - 5
    says('sizing (right)', '160', 'gold')
    dev_agree('sizing (answered)', '.box')
    finish('sizing', n)

    # ----- 10 block and inline -----
    nxt('blockinline'); n = stars()
    W = ['width', 'px']
    run_code(); ck_hint('blockinline (nothing typed)', 'width: 150px')
    typ('width: 150px;', W)
    run_code(); ck_hint('blockinline (the span)', 'span')
    go_line(7)
    typ('display: block;\n  width: 150px;', W)
    run_code(); ck_hint('blockinline (display changed)', 'display')
    replace('display: block;\n  ', '')
    replace('span {', '.span {')
    run_code(); ck_hint('blockinline (.span)', '.span')
    replace('.span {', 'span {')
    run_code(); passed('blockinline')
    d, s = preview('div'), preview('span')
    check(d[2] == 150 and s[2] != 150, 'blockinline: the preview div is %s wide and the span %s' % (d[2], s[2]))
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    page.locator(S + '.l20-insp button', has_text='<span>').click()
    check(norm(page.locator(S + '.l20-dv-who').inner_text()) == '<span>', 'blockinline: DevTools does not show the span')
    dev_agree('blockinline (span)', 'span')
    shot('blockinline')
    wrong_then_right('blockinline', 'الاثنان', '<div> فقط')
    wrong_then_right('blockinline', 'لأن 150 رقم كبير', 'لأنه عنصر سطري (inline): يجلس داخل السطر بعرض كلامه، و width لا يعمل عليه')
    wrong_then_right('blockinline', 'سطريّان (inline): يجلسان داخل السطر', 'كتليّان (block): كل واحد يبدأ في سطر جديد')
    finish('blockinline', n)
    page.locator(S + '.l20-insp button', has_text='<div>').click()
    dev_agree('blockinline (div)', 'div')

    # ----- 11 radius: a circle -----
    nxt('radius'); n = stars()
    W = ['border-radius', '%', 'px']
    typ('border-radius: 50;', W)
    run_code(); ck_hint('radius (50 with no unit)', '50%')
    replace('50;', '20px;', W)
    run_code(); ck_hint('radius (20px is not a circle)', '50%')
    shot('radius-20')
    replace('20px', '50 %', W)
    run_code(); ck_hint('radius (a space before %)', 'مسافة')
    replace('50 %;', '50%')                        # no final ;
    run_code(); passed('radius')
    r = frame().locator('.photo').evaluate('e => [e.getBoundingClientRect().width, getComputedStyle(e).borderTopLeftRadius]')
    check(r == [120, '50%'], 'radius: the preview photo is %r' % r)
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('radius')
    wrong_then_right('radius', 'تصير دائرة أيضاً', 'تصير بيضاوية (oval)')
    finish('radius', n)

    # ----- 12 card: padding, a border, round corners, a shadow (homework question 14 asks for these four) -----
    nxt('card'); n = stars()
    W = ['padding', 'border-radius', 'box-shadow', 'border', 'px']
    typ('padding: 12px;', W)
    run_code(); ck_hint('card (no border)', 'border: 4px solid green')
    caret_after('padding: 12px;'); kb.press('Enter'); typ('  border: 2px', W); key('solid'); typ(' white;')
    run_code(); ck_hint('card (a white border on the white card)', 'لون خلفية')
    replace('white;', 'green;')
    run_code(); ck_hint('card (no round corners)', 'border-radius')
    caret_after('green;'); kb.press('Enter'); typ('  border-radius: 12px;\n  box-shadow: 4px', W); key('gray'); key(';')
    check('box-shadow: 4px gray;' in code(), 'card: the gray key did not add a space before the word (%r)' % code())
    run_code(); ck_hint('card (a shadow with one number)', 'box-shadow: 0 4px 10px gray')
    replace('4px gray', '0 0 gray')
    run_code(); ck_hint('card (an invisible shadow)', 'مختبئ')
    replace('0 0 gray', '0 4px 10px gray')
    run_code(); passed('card')
    dev_agree('card', '.card')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('card')
    wrong_then_right('card', 'سُمك الحدّ', 'كم ينزل الظلّ إلى الأسفل')
    finish('card', n)

    # ----- 13 outline: every box -----
    nxt('outline'); n = stars()
    W = ['outline', 'px']
    check(code() == '', 'outline: the box is not empty')
    focus()
    typ('div { outline: 1px', W); key('solid'); key('red'); typ('; }')   # the review: div is his first guess, and this page has none
    run_code(); ck_hint('outline (div: no element)', 'لا تختار أيّ عنصر')
    check('ثلاث كلمات' not in norm(page.locator(S + '.ck-code .say').inner_text()), 'outline: div got the "three words" hint, though its words are right')
    replace('div {', 'body {')
    run_code(); ck_hint('outline (body: one element)', 'عنصر واحد')
    replace('body {', 'h1 {')
    run_code(); ck_hint('outline (one element only)', '<header>')
    replace('h1 { outline', '* { border', W)
    run_code(); ck_hint('outline (border instead)', 'outline')
    replace('* { border: 1px solid red; }', '* { outline: 1px red; }', W)
    run_code(); ck_hint('outline (no line style)', 'ثلاث كلمات')
    replace('1px red; }', '1px solid red }')
    run_code(); passed('outline')
    lined = frame().locator('body *').evaluate_all('es => es.every(e => getComputedStyle(e).outlineStyle === "solid")')
    check(lined, 'outline: not every element in the preview has a line')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('outline')
    wrong_then_right('outline', 'أن في الصفحة خطأ', 'أن كل عنصر في الصفحة صندوق')
    wrong_then_right('outline', 'لا فرق بينهما', 'لأن outline لا يأخذ مكاناً، فلا يتحرّك شيء في الصفحة')
    finish('outline', n)

    # ----- 14 alone: his business card -----
    nxt('alone'); n = stars()
    W = ['padding', 'border-radius', 'box-shadow', 'border', 'width', 'height', 'background', 'px']
    check('⏱' in page.locator(S + '.ck-timer').inner_text(), 'alone: no clock')
    go_line(2)
    typ('padding: 16px;\n  border: 2px #0b6b3a', W); key('solid'); typ(';\n  border-radius: 14px;\n  box-shadow: 0 4px 10px gray;', W)
    run_code(); ck_hint('alone (initials: no colour)', 'background')
    go_line(8)
    typ('background: gold;\n  width: 64px;\n  border-radius: 50%;', W)
    run_code(); ck_hint('alone (initials not square)', 'مربعاً')
    shot('alone-hint')
    caret_after('border-radius: 50%;'); kb.press('Enter'); typ('  height: 64px;', W)
    run_code(); passed('alone')
    check(page.locator(S + '.ck-goals li.ck-ok').count() == 7, 'alone: not every goal is ticked')
    r = frame().locator('.initials').evaluate('e => [e.offsetWidth, e.offsetHeight, getComputedStyle(e).borderTopLeftRadius]')
    check(r == [64, 64, '50%'], 'alone: the preview initials are %r' % r)
    page.wait_for_timeout(400)
    shot('alone')
    finish('alone', n)

    # ----- 15 dict -----
    nxt('dict'); n = stars()
    terms = {'box model': 'نموذج الصندوق', 'content': 'المحتوى', 'padding': 'الحشوة', 'border': 'الحدّ، الإطار', 'margin': 'الهامش',
             'width and height': 'العرض والارتفاع', 'pixel': 'بكسل: نقطة على الشاشة', 'shadow': 'ظلّ', 'block': 'عنصر كتلي', 'inline': 'عنصر سطري'}
    for k in range(len(terms)):
        page.locator(S + '.kicker', has_text='%d / %d' % (k + 1, len(terms))).wait_for(state='visible', timeout=5000)
        word = norm(page.locator(S + '.bigen').inner_text())
        check(word in terms, 'dict: unknown word %r' % word)
        if k == 0:
            others = [norm(t) for t in page.locator(S + '.opt').all_inner_texts() if norm(t) != terms[word]]
            opt(others[0]); says('dict')
            shot('dict')
        opt(terms[word])
    finish('dict', n)
    check(page.locator(S + '.term').count() == len(terms), 'dict: the table of terms is incomplete')

    # ----- 16 teach -----
    nxt('teach'); n = stars()
    for i in range(2):
        c = page.locator(S + '.teachcard').nth(i)
        c.locator('.btn').click()
        c.locator('.chk').click()
    shot('teach')
    page.locator(S + '.opt.ltr').nth(1).click()
    finish('teach', n)

    # ----- finale -----
    nxt('finale')
    text = norm(page.locator('#stage').inner_text())
    check('15 سؤالاً' in text and '13 منها تُصحَّح فوراً' in text and 'من 22' in text and 'يصحّحهما الأستاذ' in text, 'finale: the homework card must say 15 questions, 13 marked at once, out of 22, the teacher marks two')
    check('السؤال 14' in text and 'وحدك: بطاقة عملك' in text and 'السؤال الأخير' in text, 'finale: the text and file questions are not restated')
    check('Flexbox' in text, 'finale: the next lesson is not named')
    check('شاهد في البيت' not in text, 'finale: an unrelated «watch at home» link is still offered')
    check(stars() == total, 'finale: %d of %d stars' % (stars(), total))
    page.wait_for_timeout(600)
    shot('finale')
    no_scroll('finale')

    # ----- every scene once in English: render only -----
    page.locator('#btnLang').click()
    page.wait_for_timeout(300)
    check(page.evaluate('document.documentElement.dir') == 'ltr', 'the language toggle did not switch to English')
    count = 1
    no_scroll('finale (English)')
    while page.locator('#prev').is_visible():
        page.locator('#prev').click()
        page.wait_for_timeout(300)
        no_scroll(scene() + ' (English)')
        check(len(page.locator('#stage .sc-title, #stage .w-line').first.inner_text().strip()) > 3, scene() + ' (English): the scene did not render')
        if scene() in ('measure', 'gaps', 'gift', 'alone'):
            shot('en-' + scene())
        count += 1
    check(scene() == 'welcome', 'the English walk did not reach the welcome scene')
    check(count == total + 2, 'the English walk saw %d scenes, expected %d' % (count, total + 2))
    print('ok  English walk: %d scenes rendered' % count)
    return total


def main():
    if not PAGE.exists():
        print('RESULT: FAIL %s the page is not built (%s)' % (NN, PAGE.name))
        return 1
    with sync_playwright() as p:
        browser = getattr(p, phone.ENGINE).launch(headless=True)
        context = browser.new_context(viewport={'width': 375, 'height': 812}, is_mobile=True, has_touch=True)
        context.add_init_script(phone.IPHONE_FOCUS)   # taps keep the focus like on an iPhone
        page = context.new_page()
        page.on('pageerror', lambda e: errors.append('pageerror: %s' % e))
        page.on('console', lambda m: errors.append('console: %s' % m.text) if m.type == 'error' and not phone.artifact(m.text) else None)
        page.goto(PAGE.as_uri())
        page.wait_for_selector('#stage .scene')
        try:
            total = run(page)
            got = int(page.locator('#starNum').inner_text())
        except Fail as e:
            phone.fail_shot(page, SHOTS / ('%s-FAIL.png' % NN))
            print('RESULT: FAIL %s %s' % (NN, e))
            return 1
        except Exception as e:
            phone.fail_shot(page, SHOTS / ('%s-FAIL.png' % NN))
            print('    detail:', str(e)[:1500])
            print('RESULT: FAIL %s %s: %s' % (NN, type(e).__name__, str(e).splitlines()[0]))
            return 1
        browser.close()
    if errors:
        for e in errors:
            print('   ', e)
        print('RESULT: FAIL %s %d errors' % (NN, len(errors)))
        return 1
    if got != total:
        print('RESULT: FAIL %s %d/%d stars' % (NN, got, total))
        return 1
    print('RESULT: PASS %s %d/%d stars, 0 errors' % (NN, got, total))
    return 0


if __name__ == '__main__':
    sys.exit(main())
