"""Real play-through of lesson 4 (Mazen's Secret Switches) on a 375x812 phone, through the website pages (one page per station).
Plays every station with the taps a student makes: a beginner's wrong answer first where one is possible, then the right ones.
Lesson 4 has no text box: numbers are typed on keys drawn on the screen, the colour sliders are dragged with a finger.
Run:  python tests/play_04.py   (after  python build.py 04)      exit code 0 = PASS
"""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '04'
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
TOTAL = 16
ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

errors = []


class Fail(Exception):
    pass


def check(cond, why):
    if not cond:
        raise Fail(why)


def run(page):
    stage = page.locator('#stage')
    S = '#stage '

    def stars():
        return int(page.locator('#starNum').inner_text().strip())

    def scene():
        return page.locator('#stage .scene').get_attribute('id').replace('scene-', '')

    def settle():
        page.wait_for_selector('#stage .scene')
        page.wait_for_timeout(400)

    def screen_ok(where):
        """no sideways scroll, nothing sticks out of the phone, no backtick, tap targets big enough"""
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %d)' % (where, w))
        over = page.evaluate("(() => { const s = document.querySelector('#stage'); return s.scrollWidth - s.clientWidth; })()")
        check(over <= 0, '%s: the stage overflows sideways by %dpx' % (where, over))
        out = page.evaluate("""() => [...document.querySelectorAll('#stage *')].filter(e => {
            const r = e.getBoundingClientRect();
            return r.width > 1 && r.height > 1 && (r.right > 376 || r.left < -1);
          }).map(e => e.tagName + '.' + e.className).slice(0, 3)""")
        check(not out, '%s: cut off at the screen edge: %r' % (where, out))
        clip = page.evaluate("""() => [...document.querySelectorAll('#stage *:not(.sr)')].filter(e => {
            const o = getComputedStyle(e).overflowX;
            return o !== 'visible' && e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1;
          }).map(e => e.tagName + '.' + e.className + ' ' + e.scrollWidth + '>' + e.clientWidth).slice(0, 3)""")
        check(not clip, '%s: text cut off inside a box: %r' % (where, clip))
        check('`' not in stage.inner_text(), '%s: a backtick shows on the screen' % where)
        small = page.evaluate("""() => [...document.querySelectorAll('#stage button:not([disabled]), #stage input')].filter(e => {
            const r = e.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && (r.width < 32 || r.height < 32);
          }).map(e => (e.textContent || e.type).trim().slice(0, 10) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 3)""")
        check(not small, '%s: tap targets smaller than 32px: %r' % (where, small))
        page.locator('#btnNotes').click()                     # the presenter notes: no backtick there either
        notes = page.locator('#notes').inner_text()
        page.locator('#btnNotes').click()
        check('`' not in notes, '%s: a presenter note shows a backtick' % where)

    def shot(name):
        SHOTS.mkdir(exist_ok=True)
        page.wait_for_timeout(500)
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint(where, has=None):
        """after a wrong tap: a red hint with real text"""
        loc = page.locator(S + '.say.no:visible')
        try:
            loc.first.wait_for(state='visible', timeout=3000)
        except Exception:
            raise Fail(where + ': no red hint after a wrong answer')
        t = ' '.join(loc.all_inner_texts())
        check(len(t.strip()) > 5, where + ': the hint is empty')
        if has:
            check(has in t, '%s: the hint does not say %r: %r' % (where, has, t))

    def tap(text, scope=None):
        loc = (scope or stage).get_by_role('button', name=str(text), exact=True)
        check(loc.count() >= 1, 'button not found: %s' % text)
        loc.first.scroll_into_view_if_needed()
        loc.first.click()

    def tap_has(text, scope=None):
        loc = (scope or stage).locator('button:visible').filter(has_text=text)
        check(loc.count() >= 1, 'button not found (contains): %s' % text)
        loc.first.scroll_into_view_if_needed()
        loc.first.click()

    def wait_text(loc, fn, why, timeout=5000):
        for _ in range(timeout // 100):
            try:
                if fn(loc.inner_text(timeout=300)):
                    return
            except Exception:
                pass
            page.wait_for_timeout(100)
        raise Fail(why)

    def finish(sid, before):
        """the star counter goes up by one (it repaints about 1.1 s after the award) and Next is ready"""
        try:
            page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=6000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %d)' % (sid, stars(), before + 1))
        check('ready' in (page.locator('#next').get_attribute('class') or ''), sid + ': Next is not ready after the star')
        screen_ok(sid)
        check(not errors, sid + ': errors: ' + ' | '.join(errors))
        print('ok  %-9s star %d/%d' % (sid, before + 1, TOTAL), flush=True)

    def nxt(expect):
        """Next loads the next station's page; the stars carry over"""
        n = stars()
        with page.expect_navigation():
            page.locator('#next').click()
        settle()
        check(scene() == expect, 'expected station %s, got %s' % (expect, scene()))
        check(stars() == n, '%s: the stars did not carry to the new page (%d, was %d)' % (expect, stars(), n))
        screen_ok(expect + ' (on open)')
        return n

    def quiz(key, where, box, stays=True):
        """one question at a time (runQuiz). key = {part of the question: (right, wrong)}; every question gets the wrong tap first.
        stays=False: the station replaces the quiz with its next part when it ends"""
        for k in range(len(key)):
            q = box.locator('.q-text').first
            wait_text(q, lambda t: not t.startswith('✅'), where + ': no question')
            t = q.inner_text()
            hit = [x for x in key if x in t]
            check(len(hit) == 1, '%s: question not in the answer key: %s' % (where, t))
            right, wrong = key.pop(hit[0])
            tap(wrong, box)
            hint(where)
            tap(right, box)
            if key:
                wait_text(q, lambda s, t=t: s != t, where + ': the next question did not come')
        if stays:
            wait_text(box, lambda s: '✅' in s, where + ': the quiz did not finish')

    # pads drawn on the screen
    def key_(label):
        """one key of the on-screen pads: a digit, 0 / 1, 'del' (⌫) or 'ok' (✓)"""
        face = {'del': '⌫', 'ok': '✓'}.get(label, label)
        loc = stage.locator('button.l4-key').filter(has_text=re.compile('^%s$' % re.escape(face)))
        check(loc.count() == 1, 'pad key %r not found' % label)
        loc.click()

    def type_num(n):
        for d in str(n):
            key_(d)
        key_('ok')

    def type_bits(bits):
        for b in bits:
            key_(b)

    def shown_number():
        """the number the five still bulbs show: a lit bulb is 1"""
        bits = ''.join(stage.locator('.q-card .bulbs.small .bulb-b').all_inner_texts())
        check(re.fullmatch(r'[01]{5}', bits) is not None, 'cannot read the bulbs: %r' % bits)
        return int(bits, 2)

    def arabic_keys(text):
        """a real keyboard with the Arabic layout (a tutor's laptop, a tablet keyboard): its number row types ٠١٢…"""
        if phone.ENGINE != 'chromium':     # raw key commands (CDP) exist only in Chromium: send the same key events from the page
            for ch in text:
                page.evaluate("ch => ['keydown', 'keyup'].forEach(t => document.body.dispatchEvent(new KeyboardEvent(t, { key: ch, bubbles: true, cancelable: true })))", ch)
            return
        cdp = page.context.new_cdp_session(page)
        for ch in text:
            cdp.send('Input.dispatchKeyEvent', {'type': 'keyDown', 'key': ch, 'text': ch})
            cdp.send('Input.dispatchKeyEvent', {'type': 'keyUp', 'key': ch})
        cdp.detach()

    def arabic(n, width=0):
        return ''.join('٠١٢٣٤٥٦٧٨٩'[int(d)] for d in str(n).zfill(width))

    def bulb(v, scope=None):
        loc = (scope or stage).locator('button.bulb[aria-label="%d"]' % v)
        check(loc.count() == 1, 'bulb %d not found' % v)
        loc.click()

    # ---------- 0 welcome ----------
    check(scene() == 'welcome', 'the lecture did not open on the welcome screen')
    check(page.locator('#starOf').inner_text().strip() == '/%d' % TOTAL, 'the star total is not %d' % TOTAL)
    check(stars() == 0, 'stars do not start at 0')
    screen_ok('welcome')
    shot('welcome')
    with page.expect_navigation():
        tap_has('افتح الشيفرة')
    settle()
    check(scene() == 'warm', 'the welcome button did not open the warm-up page')
    check(page.evaluate('document.documentElement.dataset.page') == '2', 'the warm-up is not page 02')

    # ---------- 1 warm ----------
    n = stars()
    card = stage.locator('.q-card').first
    shot('warm')
    quiz({'أنت المتصفح': ('طلب (request) ثم استجابة (response)', 'ملف ثم مجلد'),
          'عنوان IP': ('DNS', 'HTTPS'),
          'ليست عند الخادم': ('404', '200')}, 'warm', card)
    finish('warm', n)

    # the phone's back button: back to the warm-up page, the star kept and Next still ready; then on again
    nxt('fingers')
    page.go_back()
    settle()
    check(scene() == 'warm' and page.evaluate('document.documentElement.dataset.page') == '2', 'back: the back button did not return to the warm-up page')
    check(stars() == 1 and 'ready' in page.locator('#next').get_attribute('class'), 'back: the warm-up star or the ready Next was lost')
    print('ok  back      the back button returned to page 02', flush=True)
    nxt('fingers')

    # ---------- 2 fingers ----------
    n = stars()
    box = stage.locator('.q-wrap')
    for i in range(4):
        page.locator(S + '.q-wrap .kicker', has_text='%d / 4' % (i + 1)).wait_for(state='visible', timeout=5000)
        page.wait_for_timeout(200)
        up = sum(int(x) for x in stage.locator('.l4-finger.up b').all_inner_texts())
        opts = [o.strip() for o in box.locator('button.opt').all_inner_texts()]
        check(str(up) in opts, 'fingers: the hand shows %d but the options are %r' % (up, opts))
        if i == 0:
            shot('fingers')
        tap([o for o in opts if o != str(up)][0], box)
        hint('fingers (wrong number)', '+')
        tap(up, box)
        page.locator(S + '.say.ok').wait_for(state='visible', timeout=3000)
    page.locator(S + '.l4-pad').wait_for(state='visible', timeout=5000)
    type_num(0)                                              # a beginner's first tries: 0, then a big number
    hint('fingers (age 0)', '31')
    type_num(45)
    hint('fingers (age 45)', '31')
    key_('1'); key_('8'); key_('del'); key_('7')            # 18, a slip, ⌫, 17
    check(stage.locator('.l4-out').inner_text().strip() == '17', 'fingers: the pad does not show 17')
    key_('ok')
    page.locator(S + '.mission').wait_for(state='visible', timeout=3000)
    check('17' in stage.locator('.mission').inner_text(), 'fingers: the mission does not ask for 17')
    fing = lambda v: stage.locator('.l4-finger[aria-label="%d"]' % v)
    fing(8).click(); fing(8).click()                         # two quick taps on one finger: up, then down again
    check(stage.locator('.bin-total').inner_text().strip() == '00000 = 0', 'fingers: two taps on a finger did not put it down again')
    fing(16).click(); fing(1).click()
    finish('fingers', n)
    check('10001' in stage.locator('.say').inner_text(), 'fingers: the message does not show 17 in binary')

    # ---------- 3 switch ----------
    n = nxt('switch')
    goals = stage.locator('ul.missions li')

    def send(gi, count):
        tap_has('أرسل')
        wait_text(goals.nth(gi), lambda t: t.endswith('%d/3' % count), 'switch: send %d did not arrive' % count)
        page.wait_for_timeout(150)
    send(0, 1)                                               # level 6: the noise turns it into 7
    hint('switch (noise)', 'التشويش')
    tap('+'); tap('+')
    btn = stage.locator('button.btn').filter(has_text='أرسل')
    btn.click(); btn.click()                                 # two quick taps on Send: one signal only
    wait_text(goals.nth(0), lambda t: t.endswith('2/3'), 'switch: the second signal did not arrive')
    page.wait_for_timeout(400)
    check(goals.nth(0).inner_text().endswith('2/3'), 'switch: two quick taps on Send sent two signals')
    send(0, 3)
    hint('switch (noise 2)', 'المفتاح')
    shot('switch')
    tap_has('مفتاح: حالتان')
    send(1, 1)
    stage.locator('button.l4-sw').click()                    # the switch off
    send(1, 2)
    send(1, 3)
    fq = stage.locator('.film-quiz')
    fq.wait_for(state='visible', timeout=3000)
    check('0 من 3' in fq.inner_text(), 'switch: the switch did not score 0 mistakes')
    tap('لأن الشاشة لا تعرض إلا رقمين', fq)
    hint('switch (question)')
    tap('لأن المفتاح له حالتان فقط: شغّال أو مطفأ، فلا تختلط الإشارة', fq)
    finish('switch', n)

    # ---------- 4 double ----------
    n = nxt('double')
    row = stage.locator('.bulbs').first
    row.locator('button.bulb').nth(0).click()                # the left bulb first: he must start from the right
    hint('double (wrong end)', 'اليمين')
    for k in (4, 3, 2):
        row.locator('button.bulb').nth(k).click()
        page.wait_for_timeout(120)
    check(row.locator('.bulb-v').all_inner_texts()[2:] == ['4', '2', '1'], 'double: the three values were not uncovered')
    shot('double')
    fq = stage.locator('.film-quiz')
    for right, wrong in [('8', '6'), ('16', '10'), ('ضعف الذي على يمينه', 'نصف الذي على يمينه')]:
        stage.locator('.film-quiz button.opt').first.wait_for(state='visible', timeout=3000)
        page.wait_for_timeout(150)
        tap(wrong, fq)
        hint('double (question)')
        tap(right, fq)
        page.wait_for_timeout(1150)
    check(row.locator('.bulb-v').all_inner_texts() == ['16', '8', '4', '2', '1'], 'double: not every value was uncovered')
    finish('double', n)

    # ---------- 5 bulbs ----------
    n = nxt('bulbs')
    mission = stage.locator('.mission')
    total = stage.locator('.bin-total')
    for target, taps in [(5, [4, 1]), (12, [8, 1]), (25, [16, 4, 1])]:
        check(mission.inner_text().strip().endswith(str(target)), 'bulbs: the mission is not %d: %s' % (target, mission.inner_text()))
        for v in taps:
            bulb(v)
        page.wait_for_timeout(150)
        if target == 12:
            shot('bulbs')
    check(mission.inner_text().strip().endswith('37'), 'bulbs: the mission is not 37')
    tap_has('لا أستطيع')                                    # five bulbs cannot make 37
    page.locator(S + '.film-quiz button.opt').first.wait_for(state='visible', timeout=3000)
    tap('20', stage.locator('.film-quiz'))
    hint('bulbs (sixth bulb)', '16')
    tap('32', stage.locator('.film-quiz'))
    page.wait_for_timeout(300)
    check(stage.locator('.bulbs button.bulb').count() == 6, 'bulbs: the sixth bulb did not come')
    for v in (32, 16, 8, 4):                                 # 25 → 57 → 41 → 33 → 37
        bulb(v)
    finish('bulbs', n)
    check(total.inner_text().strip() == '100101 = 37', 'bulbs: the total does not read 100101 = 37')
    shot('bulbs-six')

    # ---------- 6 read ----------
    n = nxt('read')
    card = stage.locator('.q-card')
    for i in range(6):
        page.locator(S + '.q-card button:enabled').first.wait_for(state='visible', timeout=5000)
        page.wait_for_timeout(200)
        done_dots = stage.locator('.film-dots i.on').count()
        check(done_dots == i, 'read: the progress dots show %d, expected %d' % (done_dots, i))
        if card.locator('.bulbs.small').count():             # read binary: type the decimal number
            v = shown_number()
            if i == 0:
                shot('read')
                type_num(int(format(v, 'b')))                # a beginner types the bits as a number: 110
                hint('read (bits typed as a number)', 'ليس')
            if i == 1:                                       # from a keyboard with Arabic digits, then Enter
                arabic_keys(arabic(v))
                check(stage.locator('.l4-out').inner_text().strip() == str(v), 'read: Arabic digits from a keyboard were ignored (%r)' % stage.locator('.l4-out').inner_text())
                page.keyboard.press('Enter')
            else:
                type_num(v)
        elif card.locator('.l4-slot b').count() and not card.locator('.l4-key').count():   # the guided method
            v = int(card.locator('.l4-count').inner_text())
            shot('read-guide')
            rest = v
            for k, val in enumerate([16, 8, 4, 2, 1]):
                fits = val <= rest
                if k == 0:
                    tap('لا = 0' if fits else 'نعم = 1', card)   # the wrong answer first
                    hint('read (guide)', 'تدخل')
                tap('نعم = 1' if fits else 'لا = 0', card)
                if fits:
                    rest -= val
                page.wait_for_timeout(80)
            check(card.locator('.q-text').inner_text().strip() == '%d = %s' % (v, format(v, '05b')), 'read: the guide did not end with %d = %s' % (v, format(v, '05b')))
        else:                                                # write binary on the 0 / 1 pad
            v = int(card.locator('.l4-count').inner_text())
            if v == 10:
                type_bits('01011')                           # off by one bulb
                hint('read (wrong bits)', '11')
                page.wait_for_timeout(100)
                check(''.join(card.locator('.l4-slot b').all_inner_texts()) == '', 'read: the places were not emptied after a wrong answer')
                type_bits('011'); key_('del'); type_bits('01')   # a slip, ⌫, then on
                b = stage.locator('button.l4-key').filter(has_text=re.compile('^0$')).bounding_box()
                for _ in range(2):                           # two quick taps on the last 0: the extra one is ignored
                    page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
            else:                                            # ٠ and ١ from an Arabic keyboard
                arabic_keys(arabic(format(v, '05b'), 5))
        page.locator(S + '.say.ok').wait_for(state='visible', timeout=3000)
    page.locator(S + '.q-card .badge').wait_for(state='visible', timeout=5000)
    finish('read', n)

    # ---------- 7 secret ----------
    n = nxt('secret')
    letters = stage.locator('.l4-abc button')
    shot('secret')
    letters.nth(ABC.index('K')).click()                      # 00011 read as eleven
    hint('secret (first slip)', 'اجمع')
    letters.nth(ABC.index('B')).click()
    hint('secret (second slip)', '2 + 1 = 3')
    for c in 'CODE':
        letters.nth(ABC.index(c)).click()
        page.wait_for_timeout(150)
    check(''.join(stage.locator('.l4-grp b').all_inner_texts()) == 'CODE', 'secret: the message is not CODE')
    finish('secret', n)
    check(stage.locator('.l4-abc').is_hidden(), 'secret: the letter keys did not go away')

    # ---------- 8 encode ----------
    n = nxt('encode')
    letters = stage.locator('.l4-abc button')
    go_btn = stage.locator('button.btn').filter(has_text='شفّر هذه الكلمة')
    for c in 'HI':
        letters.nth(ABC.index(c)).click()
    check(go_btn.is_disabled(), 'encode: Encode works with only two letters')
    for c in 'LALS':                                          # a sixth letter is refused
        letters.nth(ABC.index(c)).click()
    hint('encode (six letters)', 'خمسة')
    check(stage.locator('.l4-word').inner_text().strip() == 'HILAL', 'encode: the word is not HILAL: %s' % stage.locator('.l4-word').inner_text())
    stage.locator('.l4-del').click()
    letters.nth(ABC.index('L')).click()
    shot('encode')
    go_btn.click()
    word = 'HILAL'
    tot = stage.locator('.bin-total')
    for k, c in enumerate(word):
        wait_text(tot, lambda t: t.strip() == '00000 = 0', 'encode: the bulbs were not cleared for letter %d' % (k + 1))
        check(stage.locator('.mission b').inner_text().strip() == c, 'encode: the task is not letter %s' % c)
        num = ABC.index(c) + 1
        if k == 0:
            bulb(4); bulb(4)                                 # a wrong bulb, tapped off again
        for v in [16, 8, 4, 2, 1]:
            if num & v:
                bulb(v)
        wait_text(stage.locator('.l4-grp').nth(k), lambda t: re.search(r'[01]{5}', t) is not None, 'encode: letter %s was not coded' % c)
    finish('encode', n)
    code = stage.locator('.l4-code').inner_text().split()
    check(code == [format(ABC.index(c) + 1, '05b') for c in word], 'encode: the code is wrong: %r' % code)
    tap_has('أظهر الكلمة')
    check(stage.locator('.l4-word').inner_text().strip() == word, 'encode: Show the word does not show it')

    # ---------- 9 byte ----------
    n = nxt('byte')
    add = stage.locator('button.btn').filter(has_text='أضف مصباحاً')
    add.click(); add.click(); add.click()
    zone = stage.locator('.l4-stack')
    zone.locator('button.opt').first.wait_for(state='visible', timeout=3000)
    tap('10', zone)
    hint('byte (four bulbs)', '8')
    tap('16', zone)
    check(stage.locator('.l4-count').inner_text().strip() == '16', 'byte: four bulbs do not show 16')
    for _ in range(4):
        add.click()
        page.wait_for_timeout(120)
    check(stage.locator('.bulbs.l4-8 .bulb').count() == 8, 'byte: there are not eight bulbs')
    shot('byte')
    quiz({'كم بتاً': ('8', '4'), '256 قيمة': ('255', '256')}, 'byte', stage.locator('.q-card'), stays=False)
    sliders = stage.locator('.l4-ch input[type=range]')
    sliders.first.wait_for(state='visible', timeout=3000)
    cdp = page.context.new_cdp_session(page) if phone.ENGINE == 'chromium' else None   # raw touch commands exist only in Chromium

    def drag(i, to_max):
        """a finger on the slider's thumb, dragged past the end (an iPhone does not jump to a tap on the track)"""
        s = sliders.nth(i)
        s.scroll_into_view_if_needed()
        b = s.bounding_box()
        v = int(s.input_value())
        x0, y = b['x'] + 8 + (b['width'] - 16) * v / 255, b['y'] + b['height'] / 2
        x1 = b['x'] + b['width'] + 30 if to_max else b['x'] - 30
        if cdp:
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x0, 'y': y}]})
            for k in range(1, 13):
                cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x0 + (x1 - x0) * k / 12, 'y': y}]})
                page.wait_for_timeout(16)
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
        else:                               # other engines: the same drag from the thumb, with the pointer
            page.mouse.move(x0, y); page.mouse.down()
            for k in range(1, 13):
                page.mouse.move(x0 + (x1 - x0) * k / 12, y)
                page.wait_for_timeout(16)
            page.mouse.up()
        page.wait_for_timeout(150)
        want = 255 if to_max else 0
        check(int(s.input_value()) == want, 'byte: dragging slider %d did not reach %d (it is %s)' % (i, want, s.input_value()))
    drag(0, True); drag(1, False); drag(2, False)
    check('أحمر صافٍ' in stage.locator('.say').inner_text(), 'byte: pure red was not recognised')
    check(stage.locator('.l4-ch b').first.inner_text() == '255' and stage.locator('.l4-ch').first.locator('.bit-row i.on').count() == 8, 'byte: red 255 does not show eight lit bits')
    drag(1, True)
    finish('byte', n)
    check(stage.locator('ul.missions li.ok').count() == 2, 'byte: the two colour goals are not ticked')
    shot('byte-colour')

    # ---------- 10 sizes ----------
    n = nxt('sizes')
    tap_has('فيلم كامل')                                     # not the smallest
    hint('sizes (order)', 'أصغر')
    shot('sizes')
    for t in ['رسالة واتساب نصية', 'صورة من كاميرا الجوال', 'أغنية', 'فيلم كامل', 'ذاكرة الجوال كلها']:
        stage.locator('button.l4-thing').filter(has_text=t).click()
        page.wait_for_timeout(120)
    check(stage.locator('.l4-rung').count() == 5, 'sizes: the ladder does not have five rungs')
    unit = lambda u: stage.locator('button.l4-unit').filter(has_text=u)
    for k, u in enumerate(['KB', 'MB', 'MB', 'GB', 'GB']):
        page.locator(S + 'button.l4-unit').first.wait_for(state='visible', timeout=3000)
        if k == 0:
            unit('GB').click()
            hint('sizes (unit too big)', 'أصغر من ذلك')
        if k == 3:
            unit('MB').click()
            hint('sizes (unit too small)', 'أكبر من ذلك')
        unit(u).click()
        page.wait_for_timeout(150)
    finish('sizes', n)
    check(stage.locator('.l4-chain').is_visible(), 'sizes: the KB → MB → GB chain is not shown')

    # ---------- 11 and ----------
    n = nxt('and')
    sws = stage.locator('button.l4-sw')
    for k in (0, 1, 0):                                      # 10, 11, 01 (00 is seen at the start)
        sws.nth(k).click()
        page.wait_for_timeout(150)
    check(stage.locator('.l4-tr.seen').count() == 4, 'and: the truth table did not fill all four rows')
    shot('and')
    fq = stage.locator('.film-quiz')
    fq.wait_for(state='visible', timeout=3000)
    tap('نعم: يكفي شرط واحد', fq)
    hint('and (question)', 'السيارة')
    tap('لا: AND يحتاج الشرطين معاً', fq)
    finish('and', n)

    # ---------- 12 ornot ----------
    n = nxt('ornot')
    sws = stage.locator('button.l4-sw')
    for k in (0, 1, 0):
        sws.nth(k).click()
        page.wait_for_timeout(150)
    check(stage.locator('.l4-tr.seen').count() == 4, 'ornot: the OR table did not fill')
    tap_has('التالي: NOT')
    page.wait_for_timeout(300)
    check(stage.locator('button.l4-sw').count() == 1, 'ornot: the NOT gate did not open')
    stage.locator('button.l4-sw').click()
    check(stage.locator('.l4-tr.seen').count() == 2, 'ornot: the NOT table did not fill')
    check('OR ✓' in stage.locator('.l4-tabs').inner_text() and 'NOT ✓' in stage.locator('.l4-tabs').inner_text(), 'ornot: the tabs are not both ticked')
    shot('ornot')
    quiz({'تلفاز OR جوال': ('نعم: OR يكفيه شرط واحد', 'لا: لا بدّ من الاثنين'), 'NOT إجازة': ('خطأ (0)', 'صح (1)')}, 'ornot', stage.locator('.q-card'))
    finish('ornot', n)

    # ---------- 13 alarm ----------
    n = nxt('alarm')
    rows = stage.locator('.l4-row')
    for k, rings in enumerate([True, False, False, False]):
        r = rows.nth(k)
        if k == 1:
            r.get_by_role('button', name='يرنّ', exact=True).click()   # the Eid Sunday: a beginner says it rings
            hint('alarm (Eid)', 'إجازة')
        r.get_by_role('button', name='يرنّ' if rings else 'لا يرنّ', exact=True).click()
        page.wait_for_timeout(150)
        check('ok' in r.get_attribute('class'), 'alarm: row %d was not accepted' % (k + 1))
        if k == 0:
            shot('alarm')
    finish('alarm', n)

    # ---------- 14 challenge ----------
    n = nxt('challenge')
    card = stage.locator('.q-card')
    lit = lambda: stage.locator('.l4-lamps i.on').count()
    wrong_done = False
    for _ in range(12):
        if lit() == 6:
            break
        page.locator(S + '.q-card button.l4-key:enabled').first.wait_for(state='visible', timeout=5000)
        page.wait_for_timeout(200)
        before = lit()
        if card.locator('.bulbs.small').count():
            v = shown_number()
            if not wrong_done:
                shot('challenge')
                type_num(v + 1)                              # one too many: no bulb is switched off, he takes a new number
                hint('challenge (wrong)', 'رقماً جديداً')
                check(lit() == 0, 'challenge: a wrong answer lit a bulb')
                tap_has('رقم جديد')
                wrong_done = True
                continue
            type_num(v)
        else:
            v = int(stage.locator('.q-card .l4-count').inner_text())
            type_bits(format(v, '05b'))
        wait_text(stage.locator('.l4-lamps'), lambda t: lit() == before + 1, 'challenge: a right answer did not light a bulb')
    check(lit() == 6, 'challenge: six bulbs are not lit')
    finish('challenge', n)
    check(stage.locator('.q-card .badge').inner_text().strip() == '🏆', 'challenge: no trophy')

    # ---------- 15 dict ----------
    n = nxt('dict')
    D = {'data': 'بيانات', 'bit': 'بت: خانة واحدة، 0 أو 1', 'byte': 'بايت: 8 بتات', 'binary': 'النظام الثنائي', 'decimal': 'النظام العشري',
         'kilobyte · megabyte · gigabyte': 'كيلوبايت · ميغابايت · غيغابايت', 'logic': 'المنطق', 'AND': 'و', 'OR': 'أو', 'NOT': 'ليس (النفي)', 'truth table': 'جدول الصواب'}
    box = stage.locator('.q-card').first
    for i in range(len(D)):
        page.locator(S + '.q-card .kicker', has_text='%d / %d' % (i + 1, len(D))).wait_for(state='visible', timeout=5000)
        w = box.locator('.bigen').inner_text().strip()
        check(w in D, 'dict: word not in the answer key: ' + w)
        if i == 0:
            shot('dict')
            others = [b.strip() for b in box.locator('button.opt').all_inner_texts() if b.strip() != D[w]]
            tap(others[0], box)
            hint('dict')
        tap(D[w], box)
    finish('dict', n)
    check(stage.locator('.terms .term').count() == len(D), 'dict: the word table did not show')

    # ---------- 16 teach ----------
    n = nxt('teach')
    for c in stage.locator('.teachcard').all():
        c.locator('button.btn').click()
        c.locator('button.chk').click()
    shot('teach')
    tap('AND needs both. OR needs one.')
    finish('teach', n)

    # ---------- finale ----------
    nxt('finale')
    got = page.locator('#starNum').inner_text().strip() + page.locator('#starOf').inner_text().strip()
    check(got == '%d/%d' % (TOTAL, TOTAL), 'finale: not all stars: ' + got)
    check(stage.locator('.const .st.on').count() == TOTAL, 'finale: the constellation does not show every star')
    txt = stage.inner_text()
    check('جمع %d من %d نجمة' % (TOTAL, TOTAL) in txt, 'finale: the certificate does not show all the stars')
    check('15 سؤالاً' in txt and 'من 21' in txt, 'finale: the homework card must say 15 questions and out of 21')
    badges = stage.locator('.cert-badges').inner_text()
    check('10001 = 17' in badges and 'HILAL' in badges and '6 من 6' in badges, 'finale: the badges are wrong: %r' % badges)
    check('ready' not in (page.locator('#next').get_attribute('class') or ''), 'finale: start over should not glow as ready')
    screen_ok('finale')
    shot('finale')
    print('ok  finale    %s' % got, flush=True)

    # ---------- start over, then every page once in English ----------
    with page.expect_navigation():
        page.locator('#next').click()                        # «من البداية»
    settle()
    check(scene() == 'welcome' and page.evaluate('document.documentElement.dataset.page') == '1', 'start over did not return to page 01')
    check(stars() == TOTAL, 'start over lost the stars')
    page.locator('#btnLang').click()
    page.wait_for_timeout(300)
    check(page.evaluate('document.documentElement.dir') == 'ltr', 'the language did not switch to English')
    seen = []
    for i in range(TOTAL + 2):
        sid = scene()
        seen.append(sid)
        check(page.evaluate('document.documentElement.dataset.page') == str(i + 1), 'English: %s is not page %02d' % (sid, i + 1))
        check(page.evaluate('document.documentElement.dir') == 'ltr', 'English: page %02d is not in English' % (i + 1))
        title = page.locator('#stage .sc-title, #stage .w-line').first.inner_text()
        check(re.search(r'[A-Za-z]', title) and not re.search(r'[؀-ۿ]', title), 'English: the title of %s is not in English: %r' % (sid, title))
        check(len(stage.inner_text().strip()) > 60, 'English: station %s is nearly empty' % sid)
        screen_ok('English ' + sid)
        check(not errors, 'English %s: errors: %s' % (sid, ' | '.join(errors)))
        if sid in ('fingers', 'switch', 'encode'):
            shot('en-' + sid)
        if i < TOTAL + 1:
            with page.expect_navigation():
                page.locator('#next').click()
            settle()
    check(len(set(seen)) == TOTAL + 2 and seen[-1] == 'finale', 'English: not every station was visited: ' + ', '.join(seen))
    print('ok  english   %d pages rendered' % len(seen), flush=True)
    return got


def main():
    if not PAGE.exists():
        print('RESULT: FAIL %s missing %s: run  python build.py %s  first' % (NN, PAGE, NN))
        return 1
    with sync_playwright() as p:
        browser = getattr(p, phone.ENGINE).launch(headless=True)
        ctx = browser.new_context(viewport={'width': 375, 'height': 812}, is_mobile=True, has_touch=True)
        ctx.add_init_script(phone.IPHONE_FOCUS)   # taps keep the focus like on an iPhone
        page = ctx.new_page()
        page.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
        page.on('console', lambda m: errors.append('console: ' + m.text) if m.type == 'error' and not phone.artifact(m.text) else None)
        page.goto(PAGE.as_uri())
        page.wait_for_selector('#stage .scene')
        page.wait_for_timeout(600)
        try:
            got = run(page)
            check(not errors, 'errors: ' + ' | '.join(errors))
            print('RESULT: PASS %s %s stars, %d errors' % (NN, got, len(errors)))
            return 0
        except Exception as e:
            if not isinstance(e, Fail):
                print('    detail:', str(e)[:1500])
                e = '%s: %s' % (type(e).__name__, str(e).splitlines()[0])
            try:
                SHOTS.mkdir(exist_ok=True)
                phone.fail_shot(page, SHOTS / ('%s-FAIL.png' % NN))
            except Exception:
                pass
            print('RESULT: FAIL %s %s' % (NN, e))
            return 1
        finally:
            browser.close()


if __name__ == '__main__':
    sys.exit(main())
