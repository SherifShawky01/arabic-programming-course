"""Plays lesson 14 from start to finish like a student, on a 375x812 phone, with real taps and real typing.
The code is typed into the practice editor the way Mazen types it: the symbol keys (< > / " = !) and the word keys
are tapped on the screen, everything else comes from the keyboard. The caret is moved with the keyboard (Home, End, arrows).
Run:  python tests/play_14.py   (after  python build.py 14)
Prints one line per station and a final  RESULT: PASS 14 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '14'
ROOT = Path(__file__).resolve().parent.parent
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
SHOTS.mkdir(exist_ok=True)
try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

errors = []
SYMS = set('<>/"=!')
SKEL_WORDS = ['DOCTYPE', 'html', 'head', 'meta', 'charset', 'utf-8', 'title', 'body']
TOPIC = 'عالم السيارات'          # the example title of the topic he picks (cars)


class Fail(Exception):
    pass


def check(cond, why):
    if not cond:
        raise Fail(why)


def norm(t):
    return re.sub(r'\s+', ' ', t.replace('\u2066', '').replace('\u2069', '')).strip()


def skeleton(title, body='', html='<html>'):
    return '\n'.join(['<!DOCTYPE html>', html, '<head>', '<meta charset="utf-8">', '<title>%s</title>' % title, '</head>', '<body>'] + ([body] if body else []) + ['</body>', '</html>'])


def run(page):
    stars = lambda: int(page.locator('#starNum').inner_text())
    scene = lambda: page.locator('#stage .scene').get_attribute('id').replace('scene-', '')
    S = '#stage '
    kb = page.keyboard

    def no_scroll(where):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))
        check('`' not in page.locator('#stage').inner_text(), '%s: a backtick shows on the screen (code not turned into a code chip)' % where)
        # presenter notes are plain text in a right-to-left list: code must sit inside the isolate marks, or it shows backwards
        page.locator('#btnNotes').click()
        bad = page.evaluate(r"""() => [...document.querySelectorAll('#notes li')].map(li => li.textContent)
            .filter(t => t.includes('`') || /[<>]|="/.test(t.replace(/⁦[^⁩]*⁩/g, '')))""")
        page.locator('#btnNotes').click()
        check(not bad, '%s: a presenter note has code outside the isolate marks: %r' % (where, bad[:2]))

    def shot(name):
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint(where, has=None):
        """a wrong answer must show a red hint with some text (and, when given, the words `has`)"""
        loc = page.locator(S + '.say.no:visible')
        loc.first.wait_for(state='visible', timeout=3000)
        texts = [norm(t) for t in loc.all_inner_texts()]
        check(any(len(t) > 5 for t in texts), where + ': no hint text after a wrong answer')
        check('`' not in ' '.join(texts), where + ': the hint shows a backtick')
        if has:
            check(any(phone.says(t, has) for t in texts), '%s: the hint does not say %r: %r' % (where, has, texts))

    def opt(text):
        """tap the visible answer button whose text is exactly `text` (waits for it to appear)"""
        want = norm(text)
        for _ in range(50):
            for el in page.locator(S + '.opt:visible').all():
                if norm(el.inner_text()).replace(' ', '') == want.replace(' ', ''):   # WebKit leaves out the space before a code chip that wrapped to a new line
                    el.click()
                    return
            page.wait_for_timeout(200)
        raise Fail('option %r not found; visible: %r' % (text, [norm(t) for t in page.locator(S + '.opt:visible').all_inner_texts()]))

    def wrong_then_right(where, wrong, right):
        opt(wrong)
        hint(where)
        opt(right)

    def button(text):
        b = page.locator(S + 'button:visible', has_text=text).first
        b.wait_for(state='visible', timeout=8000)
        b.click()

    def finish(sid, before):
        """the star counter repaints about 1.1 s after the award"""
        try:
            page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=6000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %s)' % (sid, stars(), before + 1))
        no_scroll(sid)
        print('ok  %-9s star %d' % (sid, before + 1))

    def nxt(expect):
        page.locator('#next').click()
        page.wait_for_timeout(350)
        check(scene() == expect, 'expected scene %s, got %s' % (expect, scene()))
        no_scroll(expect + ' (on open)')

    # ---------- the practice editor, used like a student ----------
    ta = lambda: page.locator(S + '.ck-ta')
    code = lambda: ta().input_value()

    def key(label):
        """tap one of the big keys above the code box"""
        k = page.locator(S + '.ck-key', has_text=re.compile('^' + re.escape(label) + '$'))
        check(k.count() > 0, 'no key %r above the code box' % label)
        k.first.tap()

    def focus(where='end'):
        """tap the code box, then put the caret at the start or the end of the code"""
        ta().click()
        kb.press('Control+Home' if where == 'start' else 'Control+End')

    def typ(text, words=()):
        """type text: symbols and word keys are tapped on screen, newlines are Enter, the rest is typed"""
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
        """caret to the end of line n (1-based) with the keyboard"""
        focus('start')
        for _ in range(n - 1):
            kb.press('ArrowDown')
        kb.press('End')

    def run_code():
        page.locator(S + '.ck-run').click()
        page.wait_for_timeout(250)

    def undo(times=1):
        for _ in range(times):
            page.locator(S + '.ck-undo').click()

    def goal_ok(i):
        return 'ck-ok' in (page.locator(S + '.ck-goals li').nth(i).get_attribute('class') or '').split()

    def select(text):
        """select a piece of the code, as his long-press and drag does"""
        i = code().find(text)
        check(i >= 0, 'cannot find %r in the code' % text)
        ta().evaluate('(t, r) => { t.focus(); t.setSelectionRange(r[0], r[1]); }', [i, i + len(text)])

    def caret():
        return ta().evaluate('t => t.selectionStart')

    def caret_after(text):
        """put the caret right after a piece of the code, as his tap there does"""
        i = code().find(text)
        check(i >= 0, 'cannot find %r in the code' % text)
        ta().evaluate('(t, p) => { t.focus(); t.setSelectionRange(p, p); }', i + len(text))

    def tap_line_end(n):
        """tap the empty space to the right of line n (1-based), as the hints tell him: the caret must land at the line's real end"""
        where = '''(t, n) => { const b = t.getBoundingClientRect(), s = getComputedStyle(t);
            return { x: b.right - parseFloat(s.paddingRight) - parseFloat(s.borderRightWidth) - 4,
                     y: b.top + parseFloat(s.borderTopWidth) + parseFloat(s.paddingTop) + parseFloat(s.lineHeight) * (n - 0.5) }; }'''
        box = '''t => { let e = t.parentElement;
            while (e && !(e.scrollHeight > e.clientHeight && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement;
            return e || document.scrollingElement; }'''
        y0, still = None, 0                  # «▶ Run» scrolls the phone into view smoothly: wait until the page stands still
        for _ in range(40):                  # (three equal readings in a row: on a busy machine the glide can pause for a moment)
            y = ta().evaluate('t => [(%s)(t).scrollTop, Math.round(t.getBoundingClientRect().top)]' % box)
            still = still + 1 if y == y0 else 0
            if still == 3:
                break
            y0 = y
            page.wait_for_timeout(120)
        r = ta().evaluate(where, n)
        if not 260 < r['y'] < 700:            # he scrolls the line into sight: the keys stick to the top and can cover it
            ta().evaluate('(t, y) => (%s)(t).scrollBy({ top: y - 450, behavior: "instant" })' % box, r['y'])
            page.wait_for_timeout(150)
            r = ta().evaluate(where, n)
        hit = page.evaluate('p => { const e = document.elementFromPoint(p[0], p[1]); return e ? e.tagName + "." + e.className : "nothing"; }', [r['x'], r['y']])
        check('ck-ta' in hit, 'line %d of the code box is not under the finger at %r: %s' % (n, r, hit))
        before = [caret(), ta().evaluate('t => (%s)(t).scrollTop' % box)]
        page.touchscreen.tap(r['x'], r['y'])
        want = sum(len(l) + 1 for l in code().split('\n')[:n]) - 1
        for _ in range(20):                  # the browser handles the tap a moment later (later still on a busy machine)
            page.wait_for_timeout(100)
            if caret() == want:
                break
        check(caret() == want, 'tapping right of line %d put the caret at %d, not at the line end %d (before the tap: caret and scroll %r; tapped at %r; the line is now at %r, scroll %r; focus on %s)'
              % (n, caret(), want, before, r, ta().evaluate(where, n), ta().evaluate('t => (%s)(t).scrollTop' % box), page.evaluate('document.activeElement.className')))
        check(ta().evaluate('t => document.activeElement === t'), 'tapping line %d did not focus the code box (%s)' % (n, page.evaluate('document.activeElement.className')))

    def msg_kind():
        return page.locator(S + '.ck-code .say').get_attribute('class')

    frame = lambda: page.frame_locator(S + '.ck-frame')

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
    wrong_then_right('warm', 'أن تكون القائمة قصيرة', 'أن تكون القائمة مرتّبة (sorted)')
    shot('warm')
    wrong_then_right('warm', '▭ المستطيل', '◇ المعيّن')
    wrong_then_right('warm', 'الواجهة الخلفية (back end)', 'الواجهة الأمامية (front end)')
    finish('warm', n)

    # ----- 2 source: the hook -----
    nxt('source'); n = stars()
    check(page.locator(S + '.ck-frame').is_visible(), 'source: the club page is not shown')
    check(frame().locator('h1').inner_text().startswith('نادي الصقور'), 'source: the club page has no heading')
    page.locator(S + '.ck-dots').click()
    button('عرض مصدر الصفحة')
    check(page.locator(S + '.ck-url').inner_text().startswith('view-source:'), 'source: the address bar does not say view-source:')
    check('<h1>نادي الصقور' in page.locator(S + '.ck-src').inner_text(), 'source: the source view does not show the code')
    page.wait_for_timeout(500)
    shot('source')
    wrong_then_right('source', 'الجوال صنعه وحده', 'شخص كتبه بيده، حرفاً حرفاً: مبرمج')
    wrong_then_right('source', '<title> … </title>', '<h1> … </h1>')
    finish('source', n)

    # ----- 3 stack: front end / back end -----
    nxt('stack'); n = stars()
    first = True
    for _ in range(5):
        item = page.locator(S + '.sort-card').inner_text()
        back = 'PHP' in item or 'قاعدة البيانات' in item
        if first:
            page.locator(S + ('.b-l14f' if back else '.b-l14b')).click(); hint('stack (wrong side)')
            shot('stack')
            first = False
        page.locator(S + ('.b-l14b' if back else '.b-l14f')).click()
        page.wait_for_timeout(150)
    wrong_then_right('stack', 'مصمّم (designer)', 'مطوّر شامل (full-stack developer)')
    finish('stack', n)

    # ----- 4 tag: the anatomy of a tag -----
    nxt('tag'); n = stars()
    page.locator(S + '.l14-text').click(); hint('tag (content before the opening tag)')
    page.locator(S + '.l14-open').click()
    page.locator(S + '.l14-close').click()
    page.locator(S + '.l14-text').click()
    check(page.locator(S + '.l14-part.l14-on').count() == 3, 'tag: the three parts are not all lit')
    check(page.locator(S + '.l14-brace').is_visible(), 'tag: the element brace is not shown')
    shot('tag')
    wrong_then_right('tag', 'لا فرق بينهما', 'وسم الإغلاق فيه شرطة مائلة / قبل اسمه')
    finish('tag', n)

    # ----- 5 first: the first line he types -----
    nxt('first'); n = stars()
    page.locator(S + '.l14-topics .pick', has_text='السيارات').click()
    check('on' in page.locator(S + '.l14-topics .pick', has_text='السيارات').get_attribute('class'), 'first: the topic was not chosen')
    focus()
    key('<'); key('!')                      # a slip: ! instead of h1 ...
    page.locator(S + '.ck-undo').click()    # ... and the undo key takes it back
    check(code() == '<', 'first: undo did not remove the slip (code is %r)' % code())
    typ('h1>' + TOPIC)
    run_code(); hint('first (no closing tag)')
    check('ck-ok' in page.locator(S + '.ck-goals li').nth(0).get_attribute('class').split(), 'first: the <h1> goal is not ticked')
    undo()                                   # «Run» took the focus: undo must leave the caret at the end of the code, not at 0
    check(code() == '<h1>' and caret() == 4, 'first: undo after Run lost the caret (%r, caret %d)' % (code(), caret()))
    key('<')                                 # and the next key lands at the caret
    check(code() == '<h1><', 'first: the key after Run and undo landed at %r' % code())
    undo()
    kb.type(TOPIC)
    check(code() == '<h1>' + TOPIC, 'first: the code is not back to the heading (%r)' % code())
    focus()
    typ('</h1></h1>')                       # refused: one closing tag too many
    run_code(); hint('first (an extra </h1>)', 'زائد')
    focus()
    for _ in range(5):
        kb.press('Backspace')
    run_code()
    check(frame().locator('h1').inner_text().strip() == TOPIC, 'first: the page does not show the heading')
    shot('first')
    finish('first', n)

    # ----- 6 headings -----
    nxt('headings'); n = stars()
    for t in ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']:
        page.locator(S + '.l14-chip', has_text=re.compile('^<%s>$' % t)).click()
        page.wait_for_timeout(80)
    check(frame().locator('h6').count() == 1 and frame().locator('p').count() == 1, 'headings: the page does not show all seven tags')
    shot('headings')
    wrong_then_right('headings', '<h6>', '<h1>')
    wrong_then_right('headings', '<title>', '<p> الفقرة (paragraph)')
    finish('headings', n)

    # ----- 7 format: strong, em, br -----
    nxt('format'); n = stars()
    start_fmt = code()
    waits = start_fmt.index('\nبريدة')       # the caret waits at the end of the name line
    check(caret() == waits, 'format: the caret does not wait at the end of the name line')
    run_code(); hint('format (the three lines are one)', 'سطراً واحداً')
    key('<br>'); key('<br>')                 # refused: both breaks after the name, so an empty line
    run_code(); hint('format (two <br> after the name)', 'سطر فارغ')
    check(not goal_ok(0), 'format: two <br> after the name were accepted')
    page.locator(S + '.ck-reset').click()        # the box lost the focus to «Run»
    check(code() == start_fmt and caret() == waits, 'format: start over did not bring back the code and the caret')
    key('<br>')                                  # the next key lands at the waiting caret, not at 0
    check(code() == start_fmt[:waits] + '<br>' + start_fmt[waits:], 'format: the key after Run and start over landed wrong (%r)' % code()[:30])
    run_code(); undo()                           # Run, then undo: the key comes back out and the caret stays
    check(code() == start_fmt and caret() == waits, 'format: undo after Run lost the caret (%d)' % caret())
    tap_line_end(4); kb.type(' x')               # the box has the focus: a mouse click on start over
    page.locator(S + '.ck-reset').click()
    check(code() == start_fmt and caret() == waits, 'format: start over (clicked while typing) lost the caret (%d)' % caret())
    tap_line_end(4); kb.type(' x')               # and a finger tap on it
    b = page.locator(S + '.ck-reset').bounding_box()
    page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
    page.wait_for_timeout(150)
    check(code() == start_fmt and caret() == waits, 'format: start over (tapped while typing) lost the caret (%d)' % caret())
    tap_line_end(2); key('<br>')
    tap_line_end(3); typ('</br>')            # refused: </br> is not a tag
    run_code(); hint('format (</br>)', '</br>')
    tap_line_end(3)
    for _ in range(5):
        kb.press('Backspace')
    key('<br>')
    check('</br>' not in code() and code().count('<br>') == 2, 'format: </br> was not replaced by <br> (%r)' % code())
    select('الصقور'); key('<strong></strong>')   # refused: only half of the name selected
    run_code(); hint('format (strong wraps half the name)', 'الصقور')
    check(not goal_ok(1), 'format: half the name in bold was accepted')
    undo()
    check('<strong>' not in code(), 'format: undo did not take the <strong> back')
    select('نادي الصقور'); key('<strong></strong>')
    select('كل يوم من 4 إلى 10 مساءً'); key('<em></em>')
    run_code()
    check(frame().locator('br').count() == 2 and frame().locator('strong').inner_text() == 'نادي الصقور' and frame().locator('em').count() == 1, 'format: the page does not show br, strong and em')
    shot('format')
    finish('format', n)

    # ----- 8 skeleton: the ten lines in order -----
    nxt('skeleton'); n = stars()
    LINES = ['<!DOCTYPE html>', '<html>', '<head>', '<meta charset="utf-8">', '<title>نادي الصقور</title>', '</head>', '<body>', '<h1>نادي الصقور</h1>', '</body>', '</html>']

    def add(line):
        for el in page.locator(S + '.l14-pool .l14-line').all():
            if el.inner_text().strip() == line:
                el.click(); return
        raise Fail('skeleton: the line %r is not in the pool' % line)
    for line in [LINES[i] for i in [0, 1, 6, 3, 4, 5, 2, 7, 8, 9]]:   # <body> and <head> swapped
        add(line)
    button('تحقّق'); hint('skeleton (wrong order)')
    check(page.locator(S + '.l14-prog .bad').count() == 2, 'skeleton: the two wrong lines are not marked')
    button('مسح')
    for line in LINES:
        add(line)
    shot('skeleton')
    button('تحقّق')
    page.locator(S + '.l14-bhtml').wait_for(state='visible', timeout=4000)
    wrong_then_right('skeleton', 'داخل <head>', 'داخل <body>')
    wrong_then_right('skeleton', 'لا خطأ فيه', 'أُغلق الوسمان بترتيب خاطئ: الذي فُتح آخراً يُغلق أولاً، مثل الأقواس')
    finish('skeleton', n)

    # ----- 9 speed: three rounds against the clock -----
    nxt('speed'); n = stars()
    for r in range(1, 4):
        button('ابدأ الجولة %d' % r)
        page.locator(S + '.ck-ta').wait_for(state='visible', timeout=4000)
        check(code() == '', 'speed: round %d does not start empty' % r)
        if r == 2:                           # refused: undo must not bring back round 1's skeleton
            undo()
            check(code() == '', 'speed: undo brought back the last round (%r)' % code()[:30])
        focus()
        if r == 1:                           # a slip: no quote marks around utf-8
            typ(skeleton(TOPIC).replace('"utf-8"', 'utf-8'), SKEL_WORDS)
            run_code(); hint('speed (no quote marks)')
            check('⏱' in page.locator(S + '.ck-timer').inner_text(), 'speed: no clock')
            ta().click(); kb.press('Control+a'); kb.press('Delete')
        if r == 2:                           # refused: an extra </html> at the end
            typ(skeleton(TOPIC) + '\n</html>', SKEL_WORDS)
            run_code(); hint('speed (an extra </html>)', 'زائد')
            focus()
            for _ in range(len('\n</html>')):
                kb.press('Backspace')
        elif r == 3:                         # refused: x glued to the quote after "utf-8"
            typ(skeleton(TOPIC).replace('"utf-8">', '"utf-8"x>'), SKEL_WORDS)
            run_code(); hint('speed (x glued to the quote)', 'ملتصق')
            go_line(4); kb.press('ArrowLeft'); kb.press('Backspace')
        else:
            typ(skeleton(TOPIC), SKEL_WORDS)
        check(code() == skeleton(TOPIC), 'speed: round %d is not the plain skeleton (%r)' % (r, code()[-60:]))
        if r == 1:
            shot('speed')
        run_code()
        page.locator(S + '.l14-times .chip').nth(r - 1).wait_for(state='visible', timeout=4000)
    check(page.locator(S + '.l14-times .chip').count() == 3, 'speed: three times are not listed')
    check(re.search(r'\d:\d\d', page.locator(S + '.chip.best').inner_text()), 'speed: no record shown')
    finish('speed', n)

    # ----- 10 index: his topic page -----
    nxt('index'); n = stars()
    check(code().startswith('<!DOCTYPE html>'), 'index: the skeleton is not ready in the box')
    run_code(); hint('index (empty body)')
    key('<h1></h1>')                         # before he taps the box: the caret waits inside <body>
    check('<body>\n<h1></h1>\n</body>' in code(), 'index: the first key did not land inside <body> (%r)' % code()[-40:])
    kb.type(TOPIC)
    key('<p></p>'); kb.type('أحب السيارات لأنها سريعة وجميلة.')   # refused: the natural slip puts the paragraph inside the heading
    run_code(); hint('index (paragraph inside the heading)', 'داخل العنوان')
    undo(2)
    check(('<h1>%s</h1>' % TOPIC) in code() and '<p>' not in code(), 'index: undo did not take the paragraph back')
    tap_line_end(8)                          # as the hint says: the empty space right of the heading line
    kb.press('Enter')
    key('<p></p>'); kb.type('أحب السيارات لأنها سريعة وجميلة.'); kb.press('End'); kb.press('Enter')
    key('<p></p>'); kb.type('أحلم أن أقود سيارة رياضية في الرياض.')
    run_code(); hint('index (the title is still صفحتي)')
    go_line(5)                               # <title>صفحتي</title>
    for _ in range(len('صفحتي</title>')):
        kb.press('Backspace')
    typ(TOPIC + '</title>')
    focus()                                  # refused: a paragraph after </html>
    key('<p></p>'); kb.type('سطر في غير مكانه')
    run_code(); hint('index (a paragraph after </html>)', 'بعد </body>')
    undo(2)
    caret_after('في الرياض.</p>'); typ('</p>')   # refused: he types the closing tag the key already wrote
    run_code(); hint('index (an extra </p>)', 'زائد')
    caret_after('في الرياض.</p></p>')
    for _ in range(4):
        kb.press('Backspace')
    run_code()
    check(frame().locator('body h1').inner_text().strip() == TOPIC and frame().locator('body p').count() == 2, 'index: the page is not right')
    shot('index')
    finish('index', n)

    # ----- 11 rtl: an Arabic page -----
    nxt('rtl'); n = stars()
    run_code(); hint('rtl (no direction)')
    check(page.evaluate("document.querySelector('#stage .ck-frame').srcdoc.indexOf('dir=') < 0"), 'rtl: the start page already has dir')
    go_line(2); kb.press('ArrowLeft')       # inside <html>, before >
    typ(' dir=rtl')
    run_code(); hint('rtl (no quote marks)')
    go_line(2); kb.press('ArrowLeft')
    for _ in range(3):
        kb.press('Backspace')
    kb.type('“rtl”')                        # an iPhone keyboard types curly quotes: the box makes them straight
    check('<html dir="rtl">' in code(), 'rtl: curly quotes were not made straight (%r)' % code().split('\n')[1])
    run_code(); hint('rtl (lang missing)')
    go_line(2); kb.press('ArrowLeft')
    kb.type("lang='ar'")                     # refused: no space before it (single quotes are fine)
    run_code(); hint('rtl (no space between the attributes)', 'مسافة')
    go_line(2); kb.press('ArrowLeft')
    for _ in range(len("lang='ar'")):
        kb.press('Backspace')
    kb.type(" lang='ar'")
    run_code()
    check(frame().locator('html').get_attribute('dir') == 'rtl' and frame().locator('html').get_attribute('lang') == 'ar', 'rtl: the page is not Arabic right-to-left')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('rtl')
    wrong_then_right('rtl', 'لم تظهر أبداً', 'ملتصقة باليسار، وعلامة ! في المكان الخطأ')
    wrong_then_right('rtl', 'وسم (tag)', 'خاصية (attribute)')
    finish('rtl', n)

    # ----- 12 break: delete a closing tag -----
    nxt('break'); n = stars()
    run_code()
    check('ok' in msg_kind(), 'break: the healthy page was not accepted')
    run_code(); hint('break (still healthy)')
    tap_line_end(2)                          # the empty space right of the heading line
    for _ in range(5):
        kb.press('Backspace')                # deletes </h1>
    check('</h1>' not in code(), 'break: </h1> was not deleted (%r)' % code().split('\n')[1])
    run_code()
    check(frame().locator('h1 p').count() == 2, 'break: the browser did not put the paragraphs inside the heading')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('break')
    wrong_then_right('break', 'أظهر رسالة خطأ حمراء وتوقف', 'اعتبر كل ما بعد العنوان جزءاً منه، فصار النص كله كبيراً وعريضاً')
    wrong_then_right('break', 'ظهرت رسالة خطأ', 'كل النص صار كبيراً وعريضاً مثل العنوان.')
    wrong_then_right('break', 'الجوال قديم', 'حذفت </h1>، فلم يعرف المتصفح أين ينتهي العنوان.')
    wrong_then_right('break', 'أعيد تشغيل الجوال', 'أكتب </h1> من جديد بعد نص العنوان.')
    page.locator(S + '.l14-jar').wait_for(state='visible', timeout=4000)
    run_code(); hint('break (not fixed yet)')
    go_line(2); kb.press('Home')             # refused: </h1> typed right after <h1>, before the club's name
    for _ in range(4):
        kb.press('ArrowRight')
    typ('</h1>')
    check(code().split('\n')[1] == '<h1></h1>نادي الصقور', 'break: the wrong fix was not typed (%r)' % code().split('\n')[1])
    run_code(); hint('break (an empty heading)', 'فارغ')
    undo(4)
    check(code().split('\n')[1] == '<h1>نادي الصقور', 'break: undo did not take the wrong fix back (%r)' % code().split('\n')[1])
    tap_line_end(2)
    typ('</h1></h1>')                       # refused: one closing tag too many
    run_code(); hint('break (an extra </h1>)', 'زائد')
    tap_line_end(2)
    for _ in range(5):
        kb.press('Backspace')
    run_code()
    check(frame().locator('h1 p').count() == 0, 'break: the page is still broken')
    page.locator(S + '.l14-jar').scroll_into_view_if_needed()
    shot('break-jar')
    finish('break', n)

    # ----- 13 comment -----
    nxt('comment'); n = stars()
    go_line(7)                               # after <body>
    kb.press('Enter')
    typ('<!')
    kb.type('— مازن 2026')                 # an iPhone keyboard turns -- into a long dash: the box turns it back
    check('<!-- مازن 2026' in code(), 'comment: the long dash was not turned back into -- (%r)' % code().split('\n')[7])
    run_code(); hint('comment (not closed)')
    go_line(8)
    typ(' -->', ['-'])
    run_code()
    check('مازن' not in frame().locator('body').inner_text(), 'comment: the comment shows on the page')
    page.locator(S + '.ck-dots').click()
    button('عرض مصدر الصفحة')
    check('مازن 2026' in page.locator(S + '.ck-src').inner_text(), 'comment: the source view does not show the comment')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('comment')
    wrong_then_right('comment', 'كل زائر يراه في أعلى الصفحة', 'لا يظهر في الصفحة، ويراه من يفتح الشيفرة المصدرية (source code) فقط')
    finish('comment', n)

    # ----- 14 alone: a whole page from a blank box -----
    nxt('alone'); n = stars()
    check(code() == '', 'alone: the box is not empty')
    focus()
    page_ = skeleton(TOPIC, '<!-- مازن 2026 -->\n<p><strong>أحب السيارات السريعة.</p></strong>').replace('</title>', '</title>\n<h1>%s</h1>' % TOPIC)
    typ(page_, SKEL_WORDS + ['-'])           # refused below: the heading sits inside <head>; the closing tags are in the wrong order
    check(code().split('\n')[5] == '<h1>%s</h1>' % TOPIC, 'alone: the page was not typed as planned')
    run_code(); hint('alone (not an Arabic page)')
    go_line(2); kb.press('ArrowLeft')
    kb.type(" lang='ar' dir='rtl'")         # single quotes are valid too
    run_code(); hint('alone (the heading is inside <head>)', '<head>')
    check(goal_ok(1), 'alone: lang and dir in single quotes were refused')
    go_line(6); kb.press('Home'); kb.press('Shift+End'); kb.press('Backspace'); kb.press('Backspace')   # he deletes the heading line
    go_line(7)                               # <body>
    kb.press('Enter')
    typ('<h1>%s</h1>' % TOPIC)
    run_code(); hint('alone (</p> before </strong>)', 'أولاً')
    caret_after('</p></strong>')
    for _ in range(len('</p></strong>')):
        kb.press('Backspace')
    typ('</strong></p>')
    run_code()
    check(page.locator(S + '.ck-goals li.ck-ok').count() == 7, 'alone: not every goal is ticked')
    shot('alone')
    finish('alone', n)

    # ----- 15 dict -----
    nxt('dict'); n = stars()
    terms = {'HTML': 'لغة بناء هيكل الصفحة', 'tag': 'وسم', 'element': 'عنصر', 'opening and closing tag': 'وسم الفتح ووسم الإغلاق', 'heading': 'عنوان',
             'paragraph': 'فقرة', 'attribute': 'خاصية داخل الوسم', 'comment': 'تعليق لا يراه الزائر', 'source code': 'الشيفرة المصدرية',
             'front end': 'الواجهة الأمامية', 'back end': 'الواجهة الخلفية', 'full-stack': 'مطوّر شامل'}
    for k in range(len(terms)):
        page.locator(S + '.kicker', has_text='%d / %d' % (k + 1, len(terms))).wait_for(state='visible', timeout=5000)
        word = page.locator(S + '.bigen').inner_text().strip()
        check(word in terms, 'dict: unknown word %r' % word)
        if k == 0:
            others = [norm(t) for t in page.locator(S + '.opt').all_inner_texts() if norm(t) != terms[word]]
            opt(others[0]); hint('dict')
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
    page.locator(S + '.opt.ltr').nth(2).click()
    finish('teach', n)

    # ----- finale -----
    nxt('finale')
    text = page.locator('#stage').inner_text()
    check('15 سؤالاً' in text and 'من 21' in text, 'finale: the homework card must say 15 questions and out of 21')
    check('facts.html' in text and 'على ورقة' in text, 'finale: the text and file questions are not restated')
    check(stars() == total, 'finale: %d of %d stars' % (stars(), total))
    check(page.locator('#starOf').inner_text() == '/%d' % total, 'finale: star total changed')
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
        if scene() in ('rtl', 'break', 'skeleton', 'source'):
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
