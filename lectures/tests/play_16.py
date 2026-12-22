"""Plays lesson 16 (tables and forms) from start to finish like a student, on a 375x812 phone, with real taps and real typing.
The code is typed into the practice editor the way Mazen types it: the symbol keys (< > / " = !) and the word keys are
tapped on the screen, everything else comes from the keyboard. To edit inside a long line he taps that spot in the code
box: tap_at() measures where the character sits on the screen (read only) and taps there, then checks the caret landed.
The live phone forms are filled and sent with real taps. Every station also gets wrong answers (several of them typed the
way the lesson-14 reviewer typed them on a phone), and each one must be refused with a hint.
Run:  python tests/play_16.py   (after  python build.py 16)
Prints one line per station and a final  RESULT: PASS 16 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '16'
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

# where a character sits inside the code box, measured on a hidden copy of the box (nothing in the page is changed)
MEASURE = r'''pos => {
  const ta = document.querySelector('#stage .ck-ta'), cs = getComputedStyle(ta), r = ta.getBoundingClientRect();
  const m = document.createElement('div');
  for (const p of ['boxSizing', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth',
    'borderBottomWidth', 'borderLeftWidth', 'borderTopStyle', 'borderRightStyle', 'borderBottomStyle', 'borderLeftStyle', 'fontFamily',
    'fontSize', 'fontWeight', 'fontStyle', 'lineHeight', 'letterSpacing', 'wordSpacing', 'tabSize', 'direction', 'unicodeBidi', 'textAlign',
    'overflowWrap', 'wordBreak', 'whiteSpace', 'textTransform', 'textIndent', 'fontVariantLigatures', 'fontFeatureSettings']) m.style[p] = cs[p];
  Object.assign(m.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', boxSizing: 'border-box', margin: '0', visibility: 'hidden' });
  const v = ta.value, mark = document.createElement('span');
  mark.textContent = '⁠';   /* a zero-width word joiner: it never adds a line-break point, so the copy wraps like the box */
  m.append(v.slice(0, pos), mark, v.slice(pos) + '​');
  document.body.append(m);
  const b = mark.getBoundingClientRect();
  m.remove();
  return { dx: b.left - r.left, dy: b.top - r.top, h: b.height };
}'''
CARET = '() => { const t = document.querySelector("#stage .ck-ta"); return document.activeElement === t ? t.selectionStart : -1; }'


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
    refusals = {'n': 0}

    def no_scroll(where):
        w = page.evaluate('Math.max(document.documentElement.scrollWidth, document.querySelector("#stage").scrollWidth)')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))

    def shot(name):
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint(where):
        """a wrong answer must show a red hint with some text"""
        loc = page.locator(S + '.say.no:visible')
        loc.first.wait_for(state='visible', timeout=3000)
        check(any(len(t.strip()) > 5 for t in loc.all_inner_texts()), where + ': no hint text after a wrong answer')
        refusals['n'] += 1

    def opt(text):
        """tap the visible answer button whose text is exactly `text` (waits for it to appear; a question already
        answered right is locked, so its buttons are skipped while the next question is coming)"""
        want = norm(text)
        for _ in range(50):
            for el in page.locator(S + '.opts:not([data-locked]) .opt:visible').all():
                if norm(el.inner_text()).replace(' ', '') == want.replace(' ', ''):   # WebKit leaves out the space before a code chip that wrapped to a new line
                    el.click()
                    return
            page.wait_for_timeout(200)
        raise Fail('option %r not found; visible: %r' % (text, [norm(t) for t in page.locator(S + '.opt:visible').all_inner_texts()]))

    def wrong_then_right(where, wrong, right):
        opt(wrong)
        hint(where)
        opt(right)

    def finish(sid, before):
        """the star counter repaints about 1.1 s after the award"""
        try:
            page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=6000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %s)' % (sid, stars(), before + 1))
        no_scroll(sid)
        print('ok  %-11s star %2d   %d wrong answers refused' % (sid, before + 1, refusals['n']))
        refusals['n'] = 0

    def nxt(expect):
        page.locator('#next').click()
        page.wait_for_timeout(350)
        check(scene() == expect, 'expected scene %s, got %s' % (expect, scene()))
        no_scroll(expect + ' (on open)')

    # ---------- the practice editor, used like a student ----------
    ta = lambda: page.locator(S + '.ck-ta')
    code = lambda: ta().input_value()
    emsg = lambda: page.locator(S + '.ck-code .say')          # the editor's message line
    smsg = lambda: page.locator(S + '.scene > .say')          # the station's own message line
    frame = lambda: page.frame_locator(S + '.ck-frame')

    def settle():
        """wait until the page stops scrolling (the lecture scrolls smoothly to the phone after Run)"""
        last = None
        for _ in range(40):
            y = page.evaluate('document.querySelector("#stage").scrollTop')
            if y == last:
                return
            last = y
            page.wait_for_timeout(100)

    def key(label):
        """tap one of the big keys above the code box"""
        k = page.locator(S + '.ck-key', has_text=re.compile('^' + re.escape(label) + '$'))
        check(k.count() > 0, 'no key %r above the code box' % label)
        k.first.tap()

    def focus():
        """tap the code box, then put the caret at the end of the code"""
        ta().click()
        kb.press('Control+End')

    def tap_at(pos, where):
        """tap the code box exactly before character `pos`, like a finger on that spot"""
        settle()
        m = page.evaluate(MEASURE, pos)
        box = ta().bounding_box()
        page.evaluate('d => document.querySelector("#stage").scrollBy({ top: d, behavior: "instant" })', box['y'] + m['dy'] - 380)
        settle()
        box = ta().bounding_box()
        page.mouse.click(box['x'] + m['dx'], box['y'] + m['dy'] + m['h'] / 2)
        got = page.evaluate(CARET)
        c = code()
        check(got == pos, '%s: the tap did not put the caret at %d %r (got %d %r)' % (where, pos, c[pos - 8:pos] + '|' + c[pos:pos + 8], got, c[got - 8:got] + '|' + c[got:got + 8]))

    def after(piece, where, back=0):
        """tap just after the first `piece` of the code (or `back` characters before its end)"""
        c = code()
        check(piece in c, '%s: %r is not in the code' % (where, piece))
        tap_at(c.index(piece) + len(piece) - back, where)

    def typ(text, words=()):
        """type text: symbols and word keys are tapped on screen, newlines are Enter, the rest is typed.
        words: key labels that type themselves, or {typed text: key label} for keys that type more than their label
        (the attribute keys type a leading space: the key «for="» types ' for="')"""
        pairs = sorted(words.items() if isinstance(words, dict) else [(w, w) for w in words], key=lambda p: len(p[0]), reverse=True)
        i, buf = 0, ''
        while i < len(text):
            w = next((p for p in pairs if text.startswith(p[0], i)), None)
            c = text[i]
            if w or c in SYMS or c == '\n':
                if buf:
                    kb.type(buf); buf = ''
                if w:
                    key(w[1]); i += len(w[0]); continue
                if c == '\n':
                    kb.press('Enter')
                else:
                    key(c)
            else:
                buf += c
            i += 1
        if buf:
            kb.type(buf)

    def run_code():
        page.locator(S + '.ck-run').click()
        page.wait_for_timeout(450)

    def refused(where, word, n):
        """Run: the editor must refuse the code with a red hint that names the problem, and give no star"""
        run_code()
        cls = (emsg().get_attribute('class') or '').split()
        text = norm(emsg().inner_text())
        check('no' in cls, '%s: a wrong answer was ACCEPTED (%s)' % (where, text))
        check(word in text, '%s: the hint does not mention %r: %s' % (where, word, text))
        check(stars() == n, '%s: a star was given for a wrong answer' % where)
        refusals['n'] += 1

    def passed(where):
        run_code()
        cls = (emsg().get_attribute('class') or '').split()
        check('ok' in cls or 'gold' in cls, '%s: the right code was refused: %s' % (where, norm(emsg().inner_text())))

    def reset(where):
        """«↺ من البداية», then a tap on the empty line where he types (code-kit loses its waiting caret after a mouse click
        on this button in Chromium, so he taps the line himself, as on a phone)"""
        page.locator(S + '.ck-reset').click()
        page.wait_for_timeout(150)
        check(code() == start_code[0], '%s: «من البداية» did not bring the start code back' % where)
        if '\n\n' in start_code[0]:
            tap_at(start_code[0].index('\n\n') + 1, where + ' (the empty line)')

    def said(where, kind, word):
        cls = (smsg().get_attribute('class') or '').split()
        text = norm(smsg().inner_text())
        check(kind in cls and word in text, '%s: expected a %r message with %r, got %r %s' % (where, kind, word, cls, text))
        if kind == 'no':
            refusals['n'] += 1

    start_code = ['']

    def begin(sid):
        nxt(sid)
        start_code[0] = code() if ta().count() else ''
        if start_code[0]:                                   # a whole page, like lesson 15: doctype, head with a title, body
            s = start_code[0]
            check(s.startswith('<!DOCTYPE html>\n<html') and '<head>\n<meta charset="utf-8">\n<title>' in s and s.endswith('</body>\n</html>')
                  and s.index('</head>\n<body>') < s.index('<body>\n<') and ('<style>' not in s or s.index('<style>') < s.index('</head>')),
                  '%s: the start code is not a whole page (doctype, head with title and style, body)' % sid)
        return stars()

    # the attribute keys type their leading space (and the first quote mark)
    att = lambda *names: {' %s="' % k: '%s="' % k for k in names}

    # ---------- the live phone form (a copy of his form inside the lecture) ----------
    live = lambda sel: page.locator(S + '.l16-form ' + sel)
    step = lambda: norm(page.locator(S + '.l16-step').inner_text())
    sent = lambda: page.locator(S + '.l16-sent')

    def send():
        live('button').click()
        page.wait_for_timeout(250)

    # ===== 0 welcome =====
    check(scene() == 'welcome', 'the lecture did not open on the welcome scene')
    check(stars() == 0, 'stars should start at 0')
    total = int(page.locator('#starOf').inner_text().replace('/', ''))
    check(total == 15, 'expected 15 star stations, the page says %d' % total)
    no_scroll('welcome')
    shot('welcome')
    page.locator(S + '.btn.big').click()
    page.wait_for_timeout(350)
    check(scene() == 'warm', 'the welcome button did not open the warm-up')

    # ===== 1 warm: lesson 15 =====
    n = stars()
    wrong_then_right('warm', '<ul> قائمة غير مرتّبة (unordered)', '<ol> قائمة مرتّبة (ordered)')
    shot('warm')
    wrong_then_right('warm', '<img src="facts.html">', '<a href="facts.html">حقائق</a>')
    wrong_then_right('warm', 'مصدر الصورة: مكان ملفها', 'نص بديل يصف الصورة لمن لا يراها')
    finish('warm', n)

    # ===== 2 parts: the hook =====
    n = begin('parts')
    ask = lambda: norm(page.locator(S + '.l16-ask').inner_text())
    cell = lambda r, c: page.locator(S + '.l16-lg [data-r="%d"][data-c="%d"]' % (r, c))
    lit = lambda: page.locator(S + '.l16-lg .l16-hl').count()
    a0 = ask()
    cell(1, 1).click(); hint('parts (the Falcons row, not the Palms)')
    check(ask() == a0, 'parts: a wrong row moved the task on')
    cell(2, 1).click()
    check(lit() == 4, 'parts: the Palms row is not lit (%d cells)' % lit())
    cell(3, 0).click(); hint('parts (a cell of another column)')
    cell(0, 3).click()
    check(lit() == 6, 'parts: the Points column is not lit (%d cells)' % lit())
    cell(1, 3).click(); hint('parts (the Falcons points, not the Palms)')
    cell(2, 3).click()
    check(lit() == 1 and 'l16-hl' in cell(2, 3).get_attribute('class'), 'parts: the cell is not lit')
    sp = lambda k: page.locator(S + '.l16-sp[data-k="%s"]' % k)
    sp('mail').wait_for(state='visible', timeout=3000)
    sp('lab').first.click(); hint('parts (a label is not the input)')
    sp('mail').click()
    sp('mail').click(); hint('parts (the email box is not the password label)')
    sp('pass').click()
    sp('in').first.click(); hint('parts (a box is not the button)')
    sp('btn').click()
    page.wait_for_timeout(400)
    shot('parts')
    wrong_then_right('parts', 'يرسم الصور', 'يجمع البيانات من الزائر')
    finish('parts', n)

    # ===== 3 xray: table, caption, tr, th, td =====
    n = begin('xray')
    xon = lambda sel: page.locator(S + sel + '.l16-xon').count()
    for t in ['table', 'caption', 'tr', 'th', 'td']:
        page.locator(S + '.l16-chip', has_text=re.compile('^<%s>$' % t)).click()
        page.wait_for_timeout(120)
        if t == 'tr':
            check(xon('.l16-xt tr') == 4 and xon('.l16-xl') == 4, 'xray: <tr> does not light 4 rows and 4 code lines')
        if t == 'th':
            check(xon('.l16-xt th') == 3, 'xray: <th> does not light the 3 heading cells')
            shot('xray')
        if t == 'td':
            check(xon('.l16-xt td') == 9, 'xray: <td> does not light the 9 data cells')
    wrong_then_right('xray', 'لا فرق بينهما', '<th> خلية عنوان، كلامها عريض، في أعلى العمود، و <td> خلية بيانات عادية')
    wrong_then_right('xray', '3', '4')
    wrong_then_right('xray', 'بوسم <column>', 'صفاً صفاً: الخلايا التي في المكان نفسه من كل صف تصنع العمود')
    finish('xray', n)

    # ===== 4 ranking: he types the heading row =====
    n = begin('ranking')
    RK = ['<tr>', '</tr>', '<th>', '</th>']
    HEAD = ['المركز', 'الفريق', 'فاز', 'النقاط']
    row = '<tr>' + ''.join('<th>%s</th>' % w for w in HEAD) + '</tr>'
    check('</caption>\n\n<tr>' in start_code[0], 'ranking: no empty line under <caption>')
    run_code(); check('no' in emsg().get_attribute('class'), 'ranking: the unfinished table was accepted')
    # reviewer-style: empty heading cells, the words typed outside them
    typ('<tr>' + ''.join('<th></th>' + w for w in HEAD) + '</tr>', RK)
    check('</caption>\n<tr><th></th>' in code(), 'ranking: the first key did not land on the waiting empty line')
    refused('ranking (empty <th>, words outside)', 'فارغة', n)
    reset('ranking')
    typ('<tr>' + ''.join('<th>%s</th>' % w for w in HEAD[:3]) + '</tr>', RK)
    refused('ranking (3 cells for 4 columns)', 'عندك الآن 3', n)
    reset('ranking')
    typ('<tr><th>المركز</th><td>الفريق</td><th>فاز</th><th>النقاط</th></tr>', RK)
    refused('ranking (a <td> in the heading row)', 'كلها', n)
    reset('ranking')
    # the reviewer's wrong answers: any words, the right words in reverse order, the cells inside the Falcons row,
    # the row above <caption>, the row after the data rows, the row after </html>
    typ('<tr>' + '<th>x</th>' * 4 + '</tr>', RK)
    refused('ranking (any words: x x x x)', 'فيها «x»', n)
    reset('ranking')
    typ('<tr>' + ''.join('<th>%s</th>' % w for w in HEAD[::-1]) + '</tr>', RK)
    refused('ranking (the four words in reverse order)', 'الترتيب', n)
    reset('ranking')
    after('</caption>\n\n<tr>', 'ranking'); typ(''.join('<th>%s</th>' % w for w in HEAD), RK)
    refused('ranking (heading cells at the start of the Falcons row)', 'صف جديد', n)
    reset('ranking')
    after('<table>', 'ranking'); kb.press('Enter'); typ(row, RK)
    refused('ranking (the heading row above <caption>)', 'أول شيء', n)
    reset('ranking')
    tap_at(code().index('</table>'), 'ranking'); typ(row + '\n', RK)
    refused('ranking (the heading row after the data rows)', 'أول صف', n)
    reset('ranking')
    focus(); kb.press('Enter'); typ(row, RK)                  # at the very end, after </html>
    refused('ranking (the heading row after </html>)', 'بعد </html>', n)
    reset('ranking')
    # an extra closing tag the browser forgives in silence (code-kit's ckTagProblems)
    # (one cell per line, so the extra </th> ends a line and he taps the end of that line to delete it; code-kit's «↶ تراجع»
    # after «▶ شغّل» puts the caret at the start of the code, so the test does not rely on it)
    rows = '<tr>\n' + '\n'.join('<th>%s</th>' % w for w in HEAD) + '\n</tr>'
    typ(rows.replace('</th>\n</tr>', '</th></th>\n</tr>'), RK)
    refused('ranking (an extra </th>)', 'زائد', n)
    after('</th></th>', 'ranking')
    for _ in range(len('</th>')):
        kb.press('Backspace')
    check(code() == start_code[0].replace('</caption>\n\n', '</caption>\n' + rows + '\n'), 'ranking: deleting the extra </th> did not leave the right row')
    passed('ranking (one cell per line)')
    check(frame().locator('table tr').first.locator('th').count() == 4, 'ranking: the page has no heading row')
    page.wait_for_timeout(400)
    shot('ranking')
    finish('ranking', n)

    # ===== 5 timetable: colspan =====
    n = begin('timetable')
    TK = att('colspan')
    BRK = 'استراحة'
    run_code(); check('colspan' in norm(emsg().inner_text()), 'timetable: the first Run does not point at colspan')
    check(frame().locator('td[colspan]').count() == 0, 'timetable: the start already spans')
    # the caret waits right after <td of the break cell: the key lands there, with its space
    key('colspan="')
    check('<td>5:00</td><td colspan=">' + BRK in code(), 'timetable: the colspan key did not land after <td with its space')
    typ('٥"', TK)                                              # the Arabic keyboard's digit
    refused('timetable (colspan="٥", an Arabic digit)', 'الإنجليزية', n)
    reset('timetable')
    after('<td>5:00</td><td', 'timetable'); key('colspan="'); typ('4"', TK)
    refused('timetable (colspan="4")', 'القيمة عندك الآن 4', n)
    reset('timetable')
    after('<td>5:00</td><td', 'timetable'); typ('colspan="5"', TK)  # typed by hand, with no space after td
    refused('timetable (<tdcolspan="5">, no space)', 'مسافة', n)
    reset('timetable')
    after('<td>5:00</td>', 'timetable')                        # the reviewer deleted the time cell
    for _ in range(len('<td>5:00</td>')):
        kb.press('Backspace')
    for _ in range(len('<td')):
        kb.press('ArrowRight')
    key('colspan="'); typ('5"', TK)
    check('<tr><td colspan="5">' + BRK in code(), 'timetable: the time cell was not deleted as planned')
    refused('timetable (the 5:00 cell deleted)', 'لا تحذف', n)
    reset('timetable')
    after('<td>5:00</td><td', 'timetable'); typ(" colspan='5'", TK)
    passed("timetable (colspan='5' typed by hand, single quote marks)")
    check(frame().locator('td[colspan="5"]').count() == 1, 'timetable: the break does not span 5 columns')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('timetable')
    wrong_then_right('timetable', 'تصنع 5 صفوف جديدة', 'تجعل الخلية تمتد على 5 أعمدة')
    finish('timetable', n)

    # ===== 6 contact: the email field and the send button =====
    n = begin('contact')
    CK = dict(att('for', 'type', 'id', 'name'), **{w: w for w in ['label', 'input', 'email', '<br>', 'button', 'submit']})
    LAB = '<label for="email">البريد</label><br>\n'
    MAIL_IN = '<input type="email" id="email" name="email"><br>'
    run_code(); check('no' in emsg().get_attribute('class'), 'contact: the unfinished form was accepted')
    # reviewer-style: an empty label, its word outside it
    typ('<label for="email"></label>البريد<br>\n' + MAIL_IN, CK)
    check('<br>\n<label for="email"></label>' in code(), 'contact: the first key did not land on the waiting empty line')
    refused('contact (empty label, the word outside)', 'فارغة', n)
    reset('contact')
    # the reviewer's wrong answers: the field after </form>, no name, two fields with one id
    after('</form>', 'contact'); kb.press('Enter'); typ(LAB + MAIL_IN, CK)
    refused('contact (the email field after </form>)', 'داخل النموذج', n)
    reset('contact')
    typ(LAB + '<input type="email" id="email"><br>', CK)
    refused('contact (the email field has no name)', 'name="email"', n)
    reset('contact')
    typ(LAB + MAIL_IN + '\n<input type="email" id="email" name="email2"><br>', CK)
    refused('contact (two fields with id="email")', 'حقلان', n)
    reset('contact')
    # a value without quote marks, a button that sends nothing, </br>, and an attribute glued to a quote
    typ('<label for="email">البريد</label></br>\n<input type=email id="email" name="email"><br>', CK)
    refused('contact (type=email without quote marks)', 'علامتي تنصيص', n)
    after('<input type=email', 'contact', back=len('email')); key('"')
    after('<input type="email', 'contact'); key('"')
    refused('contact (no send button yet)', 'السطر الفارغ الأخير', n)
    tap_at(code().index('\n\n') + 1, 'contact (the last empty line)')
    typ('<button type="button">إرسال</button>', CK)
    refused('contact (<button type="button">)', 'type="button"', n)
    after('<button type="button', 'contact')
    for _ in range(len('button')):
        kb.press('Backspace')
    key('submit')
    refused('contact (</br>)', 'احذف', n)
    after('</br>', 'contact')
    for _ in range(5):
        kb.press('Backspace')
    key('<br>')
    after('<input type="email" id="email"', 'contact'); kb.press('Delete')   # id="email"name="email"
    refused('contact (an attribute glued to a quote)', 'ملتصق', n)
    after('<input type="email" id="email"', 'contact'); kb.type(' ')
    passed('contact')
    check(frame().locator('form label[for="email"] + br + input#email[type="email"]').count() == 1, 'contact: the page has no email field')
    page.wait_for_timeout(400)
    shot('contact')
    finish('contact', n)

    # ===== 7 types =====
    n = begin('types')
    for t in ['text', 'email', 'password', 'number', 'date', 'checkbox', 'radio']:
        page.locator(S + '.l16-chip', has_text=re.compile('^%s$' % t)).click()
        page.wait_for_timeout(120)
        if t == 'password':
            check(live('input').get_attribute('type') == 'password', 'types: the password demo is not a password box')
        if t == 'radio':                                 # tap «صغير», then «كبير»: only one stays chosen
            live('label').nth(0).click(); live('label').nth(2).click()
            r = live('input[type="radio"]')
            check(not r.nth(0).is_checked() and r.nth(2).is_checked(), 'types: the radio group lets two be chosen')
            shot('types')
    wrong_then_right('types', 'type="text"', 'type="date"')
    opt('type="password"')
    wrong_then_right('types', 'type="checkbox"', 'type="radio"')
    opt('type="checkbox"')
    finish('types', n)

    # ===== 8 placeholder =====
    n = begin('placeholder')
    PH = ' placeholder="name@example.com"'
    PK = dict(att('placeholder'), **{'@': '@'})
    # the caret waits just before the email field's >: the key lands there. The reviewer then deleted the label
    typ(' placeholder="البريد"', PK)
    check('name="email" placeholder="البريد"><br>' in code(), 'placeholder: the first key did not land inside the email field')
    LBL = '<label for="email">البريد</label><br>\n'
    after(LBL, 'placeholder')
    for _ in range(len(LBL)):
        kb.press('Backspace')
    check(LBL not in code(), 'placeholder: the label was not deleted')
    refused('placeholder (the label deleted, the placeholder instead)', 'لا يغني', n)
    reset('placeholder')
    after('<input type="email" id="email" name="email">', 'placeholder')       # after the >: outside the tag
    typ(PH, PK)
    refused('placeholder (typed after >, outside the tag)', 'placeholder', n)
    reset('placeholder')
    after('<input type="text" id="name" name="name"', 'placeholder')            # in the name field
    typ(PH, PK)
    refused('placeholder (on the name field)', 'placeholder', n)
    reset('placeholder')
    after('<input type="email" id="email" name="email"', 'placeholder')
    typ(PH, PK)
    passed('placeholder')
    check(frame().locator('#email').get_attribute('placeholder') == 'name@example.com', 'placeholder: the preview has no placeholder')
    frame().locator('#email').click(); kb.type('m')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('placeholder')
    wrong_then_right('placeholder', 'يبقى ويُرسل مع النموذج', 'يختفي')
    wrong_then_right('placeholder', 'نعم: لأنه أجمل', 'لا: يختفي حين تكتب، فينسى الزائر ماذا يكتب. التسمية تبقى دائماً')
    finish('placeholder', n)

    # ===== 9 required: the browser checks (live phone) =====
    n = begin('required')
    RQ = {' required': 'required'}                        # the key types its leading space
    check(step().startswith('1)'), 'required: the first step is not shown')
    send()
    check(sent().is_visible() and '(فارغ)' in sent().inner_text(), 'required: the empty form did not arrive empty')
    said('required (sent empty)', 'no', 'أُرسل فارغاً')
    check(step().startswith('2)'), 'required: step 2 did not appear')
    after('<input type="text" id="name" name="name"', 'required')
    typ(' required', RQ)
    refused('required (only the name field)', 'البريد', n)
    after('placeholder="name@example.com">', 'required')                        # after the >: outside the tag
    typ(' required', RQ)
    refused('required (typed after the email field, outside its tag)', 'البريد', n)
    after('placeholder="name@example.com"> required', 'required')
    for _ in range(len(' required')):
        kb.press('Backspace')
    after('placeholder="name@example.com"', 'required')
    typ(' required', RQ)
    after('<textarea id="msg" name="msg"', 'required')
    typ(' required', RQ)
    passed('required')
    check(step().startswith('3)'), 'required: step 3 did not appear')
    send()
    tip = page.locator(S + '.l16-tip')
    check(tip.is_visible() and 'إلزامي' in tip.inner_text() and not sent().is_visible(), 'required: the empty form was not refused')
    check(step().startswith('4)'), 'required: step 4 did not appear')
    live('#l16f-name').fill('مازن'); live('#l16f-email').fill('mazen'); live('#l16f-msg').fill('مرحباً')
    send()
    check(tip.is_visible() and '@' in tip.inner_text() and not sent().is_visible(), 'required: an email with no @ was not refused')
    refusals['n'] += 2
    check(step().startswith('5)'), 'required: step 5 did not appear')
    live('#l16f-email').fill('name@example.com')
    send()
    check(sent().is_visible() and 'email = name@example.com' in norm(sent().inner_text()), 'required: the right form was not sent')
    page.wait_for_timeout(300)
    shot('required')
    finish('required', n)

    # ===== 10 labels: tap each label =====
    n = begin('labels')
    labs = live('label')
    check(labs.count() == 4, 'labels: the live form does not have 4 labels')
    for i in range(4):
        labs.nth(i).click(); page.wait_for_timeout(120)
        if i == 0:
            check(page.evaluate('document.activeElement.id') == 'l16f-name', 'labels: «الاسم» did not put the cursor in its box')
    marks = [('l16-lok' in (labs.nth(i).get_attribute('class') or '')) for i in range(4)]
    check(marks == [True, False, False, True], 'labels: the ✓ / ✗ marks are wrong: %r' % marks)
    said('labels (two labels do not work)', 'no', '2 لا تعمل')
    check(step().startswith('2)'), 'labels: step 2 did not appear')
    shot('labels')
    after('<label for="mail', 'labels', back=len('mail')); kb.type('e')       # mail -> email
    after('<input type="password"', 'labels'); typ(' id="Pass"')               # reviewer-style: a capital letter
    refused('labels (id="Pass" is not for="pass")', 'pass', n)
    after('<input type="password" id="', 'labels')
    kb.press('Delete'); kb.type('p')
    passed('labels')
    check(step().startswith('3)'), 'labels: step 3 did not appear')
    for i in range(4):
        labs.nth(i).click(); page.wait_for_timeout(120)
    check(all('l16-lok' in (labs.nth(i).get_attribute('class') or '') for i in range(4)), 'labels: not every label works after the fix')
    wrong_then_right('labels', 'لأن الحقل من نوع email', 'لأن for="mail" لا تطابق id="email": يجب أن تكونا متطابقتين تماماً')
    finish('labels', n)

    # ===== 11 order: radio buttons need one name, the quantity is a number =====
    n = begin('order')
    live('#l16f-s').click(); live('#l16f-l').click()
    check(live('#l16f-s').is_checked() and live('#l16f-l').is_checked(), 'order: the bug (two sizes at once) does not show')
    said('order (two sizes at once)', 'no', 'حجمان')
    check(step().startswith('2)'), 'order: step 2 did not appear')
    live('#l16f-qty').fill('2'); send()
    said('order (sent before the fix)', 'no', 'لم يُرسل')
    check('size' not in sent().inner_text(), 'order: a size was sent with no name')
    OQ = dict(att('name'), size='size', number='number')
    # the reviewer's wrong answer: one shared name on all three, but not size. The editor refuses it, and the live
    # order is not counted (the 📨 card shows Size = …, the station says to fix the code)
    for rid in ['s', 'm', 'l']:
        after('<input type="radio" id="%s"' % rid, 'order', back=len(' id="%s"' % rid))
        typ(' name="Size"', OQ)
    refused('order (name="Size" on all three)', 'تماماً', n)
    live('label[for="l16f-m"]').click(); live('#l16f-qty').fill('2'); send()
    check('Size = ' in norm(sent().inner_text()), 'order: the live form did not send the Size value')
    said('order (name="Size": the order is not counted)', 'no', 'أصلح الكود')
    for _ in range(2):                                                          # two buttons fixed, the third still Size
        after('name="S', 'order', back=1); kb.press('Delete'); kb.type('s')
    refused('order (size, size, Size)', 'الثلاثة', n)
    after('name="S', 'order', back=1); kb.press('Delete'); kb.type('s')
    check(code().count('name="size"') == 3, 'order: the three buttons are not all name="size"')
    refused('order (the quantity is still text)', 'number', n)
    after('<input type="text" id="qty"', 'order', back=len('text" id="qty"'))
    for _ in range(4):
        kb.press('Delete')
    key('number')
    passed('order')
    check(step().startswith('3)'), 'order: step 3 did not appear')
    live('label[for="l16f-s"]').click(); live('label[for="l16f-l"]').click()
    check(not live('#l16f-s').is_checked() and live('#l16f-l').is_checked(), 'order: the sizes are still not one group')
    live('label[for="l16f-sugar"]').click()
    live('#l16f-qty').fill('2'); send()
    data = norm(sent().inner_text())
    check('size = كبير' in data and 'extra = سكر' in data and 'qty = 2' in data, 'order: the order did not arrive: %s' % data)
    page.wait_for_timeout(300)
    shot('order')
    finish('order', n)

    # ===== 12 dropdown =====
    n = begin('dropdown')
    OK = {'<option>': '<option>', '</option>': '</option>', ' selected': 'selected'}
    typ('<option></option>بريدة\n<option>عنيزة</option>\n<option>الدمام</option>', OK)      # reviewer-style: the city outside
    check('جدة</option>\n<option></option>' in code(), 'dropdown: the first key did not land on the waiting empty line')
    refused('dropdown (an empty option, the city outside it)', 'عندك 4', n)
    reset('dropdown')
    typ('<option>بريدة</option>\n<option>عنيزة</option>\n<option>الدمام</option>', OK)
    refused('dropdown (nothing selected)', 'selected', n)
    after('<option>بريدة', 'dropdown', back=len('>بريدة')); typ(' selected', OK)
    after('<option>الرياض', 'dropdown', back=len('>الرياض')); typ(' selected', OK)
    refused('dropdown (two choices selected)', 'واحد فقط', n)
    after('<option selected>بريدة', 'dropdown', back=len('>بريدة'))             # the reviewer: Riyadh chosen, not Buraydah
    for _ in range(len(' selected')):
        kb.press('Backspace')
    refused('dropdown (Riyadh selected, not Buraydah)', 'المختار الآن', n)
    after('<option>بريدة', 'dropdown', back=len('>بريدة')); typ(' selected', OK)
    after('<option selected>الرياض', 'dropdown', back=len('>الرياض'))
    for _ in range(len(' selected')):
        kb.press('Backspace')
    passed('dropdown')
    check(frame().locator('select').input_value() == 'بريدة', 'dropdown: Buraydah is not chosen in the preview')
    page.locator(S + '.q-card').wait_for(state='visible', timeout=4000)
    shot('dropdown')
    wrong_then_right('dropdown', 'تحذف الخيار من القائمة', 'تجعل هذا الخيار مختاراً من البداية')
    finish('dropdown', n)

    # ===== 13 alone: a sign-up form from an empty form =====
    n = begin('alone')
    AK = dict(att('for', 'type', 'id', 'name'), **{w: w for w in ['label', 'input', 'text', 'email', '<br>', 'button']})
    field = lambda fid, word, ftype: '<label for="%s">%s</label><br>\n<input type="%s" id="%s" name="%s"><br>\n' % (fid, word, ftype, fid, fid)
    four = [('name', 'الاسم', 'text'), ('email', 'البريد', 'email'), ('age', 'العمر', 'number'), ('team', 'الفريق', 'text')]
    typ(''.join(field(*f) for f in four) + '<button type="submit">سجّل</button>', AK)
    check(code().startswith(start_code[0].split('\n\n')[0] + '\n<label for="name">'), 'alone: the first key did not land inside the form')
    refused('alone (4 fields)', 'عندك 4 حقول', n)
    before = code()
    extra = field('city', 'المدينة', 'text')
    after('</form>', 'alone'); kb.press('Enter'); typ(extra, AK)                # reviewer-style: the 5th field after </form>
    refused('alone (a field after </form>)', 'داخل النموذج', n)
    tap_at(before.index('</form>') + len('</form>') + 1 + len(extra), 'alone (the end of the stray field)')
    for _ in range(len(extra) + 1):
        kb.press('Backspace')
    check(code() == before, 'alone: deleting the stray field did not restore the code')
    # the reviewer's wrong answers: a field with no name, a button that sends nothing
    tap_at(code().index('<button'), 'alone')
    typ('<label for="city">المدينة</label><br>\n<input type="text" id="city"><br>\n', AK)
    refused('alone (a field with no name)', 'name="city"', n)
    after('<input type="text" id="city"', 'alone'); typ(' name="city"', AK)
    after('<button type="submit', 'alone')
    for _ in range(len('submit')):
        kb.press('Backspace')
    typ('button', AK)
    refused('alone (<button type="button">)', 'type="button"', n)
    after('<button type="button', 'alone')
    for _ in range(len('button')):
        kb.press('Backspace')
    kb.type('submit')
    tap_at(code().index('<button'), 'alone')
    typ('<label for="birth">تاريخ الميلاد</label><br>\n<input type="date" id="bday" name="bday"><br>\n', AK)
    refused('alone (for="birth" but id="bday")', 'birth', n)
    after('<label for="b', 'alone', back=1)
    for _ in range(len('birth')):
        kb.press('Delete')
    kb.type('bday')
    passed('alone')
    goals = page.locator(S + '.ck-goals li')
    check(goals.count() == 11 and page.locator(S + '.ck-goals li.ck-ok').count() == 11, 'alone: not every one of the 11 goals is ticked (%d of %d)' % (page.locator(S + '.ck-goals li.ck-ok').count(), goals.count()))
    check(frame().locator('form input').count() == 6, 'alone: the preview does not show 6 fields')
    finish('alone', n)
    # the homework's last question: an 8-field form, one screenshot with the whole preview showing
    tap_at(code().index('<button'), 'alone (homework)')
    typ(field('phone', 'الجوال', 'text') + field('club', 'النادي', 'text'), AK)
    passed('alone (8 fields)')
    check(frame().locator('form input').count() == 8, 'alone: the preview does not show 8 fields')
    sh, ch = frame().locator('html').evaluate('h => [h.scrollHeight, h.clientHeight]')
    check(sh <= ch + 1, 'alone: the 8-field form does not fit in the preview (%s > %s): the homework screenshot would cut it' % (sh, ch))
    ph = page.locator(S + '.ck-phone')
    ph.scroll_into_view_if_needed(); settle()
    bb = ph.bounding_box()
    check(bb['height'] <= 812 and bb['y'] >= 0 and bb['y'] + bb['height'] <= 812, 'alone: the whole preview does not fit on one phone screen (%r)' % bb)
    shot('alone')

    # ===== 14 dict =====
    n = begin('dict')
    terms = {'table': 'جدول', 'row': 'صف', 'column': 'عمود', 'cell': 'خلية', 'form': 'نموذج', 'input': 'حقل إدخال', 'label': 'تسمية الحقل',
             'button': 'زر', 'submit': 'إرسال', 'required': 'إلزامي', 'placeholder': 'نص إرشادي داخل الحقل', 'dropdown': 'قائمة منسدلة'}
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

    # ===== 15 teach =====
    n = begin('teach')
    page.locator(S + '.opt.ltr').nth(2).click()                                 # the sentence alone is not enough
    page.wait_for_timeout(1500)
    check(stars() == n, 'teach: the star came before the tutor ticked both answers')
    refusals['n'] += 1
    for i in range(2):
        c = page.locator(S + '.teachcard').nth(i)
        c.locator('.btn').click()
        c.locator('.chk').click()
    shot('teach')
    finish('teach', n)

    # ===== finale =====
    nxt('finale')
    text = page.locator('#stage').inner_text()
    check('15 سؤالاً' in text and 'درجتك الآلية من 23' in text and 'يصحّحهما الأستاذ' in text, 'finale: the homework card must say 15 questions, the automatic score out of 23, and the two the teacher marks')
    check('السؤال 14' in text and 'السؤال الأخير' in text and '8 حقول' in text and 'المعاينة كلها' in text, 'finale: the text and file questions are not restated')
    check('schedule.html' not in text or 'لا يحفظ' in text, 'finale: a promise that schedule.html is kept')
    check(stars() == total, 'finale: %d of %d stars' % (stars(), total))
    check(page.locator('#starOf').inner_text() == '/%d' % total, 'finale: star total changed')
    page.wait_for_timeout(600)
    shot('finale')
    no_scroll('finale')

    # ===== every scene once in English: render only =====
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
        if scene() in ('parts', 'required', 'labels', 'order', 'alone'):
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
    stale = SHOTS / ('%s-FAIL.png' % NN)
    if stale.exists():
        stale.unlink()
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
            phone.fail_shot(page, stale)
            print('RESULT: FAIL %s %s' % (NN, e))
            return 1
        except Exception as e:
            phone.fail_shot(page, stale)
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
