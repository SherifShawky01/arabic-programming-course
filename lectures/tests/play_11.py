"""Plays lesson 11 from start to finish like a student, on a 375x812 phone, with real taps.
Run:  python tests/play_11.py   (after  python build.py 11)
Prints one line per station and a final  RESULT: PASS 11 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '11'
ROOT = Path(__file__).resolve().parent.parent
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
SHOTS.mkdir(exist_ok=True)
try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

errors = []
AR_DIGITS = '٠١٢٣٤٥٦٧٨٩'


class Fail(Exception):
    pass


def check(cond, why):
    if not cond:
        raise Fail(why)


def run(page):
    stars = lambda: int(page.locator('#starNum').inner_text())
    scene = lambda: page.locator('#stage .scene').get_attribute('id').replace('scene-', '')
    S = '#stage '

    def no_scroll(where):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))

    def shot(name):
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint(where):
        """a wrong answer must show a red hint with some text"""
        loc = page.locator(S + '.say.no:visible')
        loc.first.wait_for(state='visible', timeout=3000)
        check(any(len(t.strip()) > 5 for t in loc.all_inner_texts()), where + ': no hint text after a wrong answer')

    def opt_loc(text):
        return page.locator(S + '.opt:visible', has_text=re.compile('^' + re.escape(text) + '$'))

    def opt(text):
        opt_loc(text).first.click()

    def wrong_then_right(where, wrong, right):
        opt_loc(right).first.wait_for(state='visible', timeout=8000)
        opt(wrong)
        hint(where)
        opt(right)

    def button(text):
        b = page.locator(S + 'button:visible', has_text=text).first
        b.wait_for(state='visible', timeout=8000)
        b.click()

    def type_num(where, wrong, right):
        """a typed answer: one wrong number first (a hint must show), then the right one"""
        inp = page.locator(S + '.film-quiz .l11-num:not([disabled])')
        inp.wait_for(state='visible', timeout=8000)
        inp.fill(str(wrong)); page.locator(S + '.film-quiz .l11-check').click()
        hint(where)
        inp.fill(str(right)); page.locator(S + '.film-quiz .l11-check').click()

    def card(i):
        return page.locator(S + '.l11-cards .l11-card').nth(i)

    def card_val(i):
        return int(card(i).locator('b').inner_text())

    def has(i, cls):
        return cls in card(i).get_attribute('class').split()

    def finish(sid, before):
        """the star counter repaints about 1.1 s after the award"""
        try:
            page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=6000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %s)' % (sid, stars(), before + 1))
        no_scroll(sid)
        print('ok  %-8s star %d' % (sid, before + 1))

    def nxt(expect):
        page.locator('#next').click()
        page.wait_for_timeout(350)
        check(scene() == expect, 'expected scene %s, got %s' % (expect, scene()))
        no_scroll(expect + ' (on open)')

    def trace(where, cells, shot_at):
        """fill a trace table. cells = the answers in order: a value offered as a chip, or a number to type when there are no chips.
        The first chip is answered wrong once; every typed number is answered wrong once, then typed in Arabic-Indic digits."""
        done_wrong = False
        for k, want in enumerate(cells):
            page.wait_for_function(
                '''() => { const a = document.querySelector("#stage .l11-trace .l11-ask");
                          return !!a && a.children.length > 0 && !a.dataset.locked && !a.querySelector(".opts[data-locked]"); }''', timeout=8000)
            ask = page.locator(S + '.l11-trace .l11-ask')
            chips = ask.locator('.opt')
            if chips.count():
                texts = [t.strip() for t in chips.all_inner_texts()]
                check(str(want) in texts, '%s: step %d, the value %r is not offered (%r)' % (where, k + 1, want, texts))
                if not done_wrong:
                    chips.nth([i for i, t in enumerate(texts) if t != str(want)][0]).click()
                    hint(where)
                    done_wrong = True
                if shot_at == k:
                    shot(where)
                chips.nth(texts.index(str(want))).click()
            else:
                inp = ask.locator('.l11-num')
                inp.fill(str(want + 1)); ask.locator('.l11-check').click(); hint(where)
                inp.fill(''.join(AR_DIGITS[int(d)] for d in str(want))); ask.locator('.l11-check').click()

    def binary(where, vals, target, wrongs=True):
        """binary search with real taps: a wrong card first, then the middle; a wrong side first, then the right side. Returns the looks."""
        lo, hi, looks = 0, len(vals) - 1, 0
        page.locator(S + '.l11-cards.c7').wait_for(state='visible', timeout=8000)
        while True:
            mid = (lo + hi) // 2
            if wrongs and looks == 0:
                card(lo).click(); hint(where + ' (not the middle)')
                check(not has(lo, 'open'), where + ': a card that is not the middle opened')
            card(mid).click(); looks += 1
            v = card_val(mid)
            check(v == vals[mid], '%s: card %d shows %s, expected %s' % (where, mid + 1, v, vals[mid]))
            if v == target:
                break
            right = target > v
            if wrongs and looks == 1:
                page.locator(S + ('.l11-left' if right else '.l11-right')).click(); hint(where + ' (wrong side)')
                shot(where)
            page.locator(S + ('.l11-right' if right else '.l11-left')).click()
            if right:
                lo = mid + 1
            else:
                hi = mid - 1
            check(has(mid, 'out'), where + ': the opened card was not thrown away')
        check(int(page.locator(S + '.l11-count b').last.inner_text()) == looks, where + ': the looks counter is wrong')
        return looks

    def bubble(where, vals, max_pass=None):
        """bubble sort with the swap / do-not-swap buttons; the first pair is answered wrong once. Returns [(row, swaps)] per pass."""
        a, log, first = list(vals), [], True
        while True:
            swaps = 0
            for j in range(len(a) - 1):
                need = a[j] > a[j + 1]
                shown = [int(t) for t in page.locator(S + '.l11-row .l11-card b').all_inner_texts()]
                check(shown == a, '%s: the row shows %r, expected %r' % (where, shown, a))
                if first:
                    page.locator(S + ('.l11-no' if need else '.l11-yes')).click(); hint(where)
                    shot(where)
                    first = False
                page.locator(S + ('.l11-yes' if need else '.l11-no')).click()
                if need:
                    a[j], a[j + 1] = a[j + 1], a[j]; swaps += 1
            log.append((list(a), swaps))
            lines = page.locator(S + '.l11-logline')
            check(lines.count() == len(log), '%s: %d log lines after pass %d' % (where, lines.count(), len(log)))
            line = lines.last.inner_text()
            check(re.sub(r'\s+', ' ', line).find(' '.join(map(str, a))) >= 0 and line.strip().endswith(str(swaps)), '%s: log line %r does not match %r / %d swaps' % (where, line, a, swaps))
            if swaps == 0 or len(log) == max_pass:
                return log

    def halve(where, n):
        """tap the halving button until the number is found; returns the number of taps"""
        taps = 0
        btn = page.locator(S + '.l11-cut')
        btn.wait_for(state='visible', timeout=8000)
        while n:
            check(page.locator(S + '.l11-big').inner_text().replace(',', '') == str(n), '%s: the big number is not %d' % (where, n))
            btn.click(); taps += 1; n //= 2
            if taps == 4:
                shot(where)
        check(btn.is_disabled(), where + ': the button is still active after the number was found')
        check(int(page.locator(S + '.l11-count b').inner_text()) == taps, where + ': the looks counter is wrong')
        return taps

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
    wrong_then_right('warm', '▭ المستطيل', '◇ المعيّن')
    shot('warm')
    wrong_then_right('warm', 'سهم في المخطط', 'اسم يحفظ قيمة')
    wrong_then_right('warm', 'يسأل المستخدم عن رقم', 'يضع القيمة 0 في المتغيّر total')
    finish('warm', n)

    # ----- 2 cards: the hook -----
    nxt('cards'); n = stars()
    turns = 0
    for i in range(10):                      # round 1: turn the cards one by one until 37 shows
        card(i).click(); turns += 1
        if card_val(i) == 37:
            break
    check(card_val(turns - 1) == 37 and 6 <= turns <= 9, 'cards: 37 did not come out between turn 6 and 9 (turns %d)' % turns)
    check(int(page.locator(S + '.l11-count b').inner_text()) == turns, 'cards: the turn counter is wrong')
    button('الجولة 2')
    page.wait_for_timeout(200)
    sorted10 = [4, 9, 15, 21, 26, 30, 37, 42, 48, 55]
    lo, hi, t2 = 0, 9, 0
    while True:                              # round 2: open the middle of what is left
        mid = (lo + hi) // 2
        card(mid).click(); t2 += 1
        v = card_val(mid)
        check(v == sorted10[mid], 'cards: sorted card %d shows %s' % (mid + 1, v))
        if t2 == 1:
            shot('cards')
            check(has(0, 'out') and not has(5, 'out'), 'cards: the smaller cards were not thrown away')
        if v == 37:
            break
        if v < 37:
            lo = mid + 1
        else:
            hi = mid - 1
    check(t2 <= 4, 'cards: the sorted round took %d turns, more than 4' % t2)
    button('لماذا كانت أسرع؟')
    wrong_then_right('cards', 'الأرقام في الجولة الثانية أصغر', 'البطاقات مرتّبة: كل بطاقة أفتحها ترمي كل ما قبلها أو كل ما بعدها')
    finish('cards', n)

    # ----- 3 trace -----
    nxt('trace'); n = stars()
    wrong_then_right('trace', 'اسم طالب', 'اسم متغيّر (variable)')
    page.locator(S + '.l11-trace').wait_for(state='visible', timeout=8000)
    trace('trace', [2, 5, 7, 7], shot_at=2)
    wrong_then_right('trace', 'loop', 'dry run')
    check(page.locator(S + '.l11-tt tbody tr').count() == 4, 'trace: the table should have 4 rows')
    finish('trace', n)

    # ----- 4 sum: 1 to 5 -----
    nxt('sum'); n = stars()
    trace('sum', [0, 1, 1, 2, 3, 3, 6, 4, 10, 5, 15, 6, 'لا: الحلقة تتوقف', 15], shot_at=8)
    finish('sum', n)
    cells = [t.strip() for t in page.locator(S + '.l11-tt tbody tr').last.locator('td').all_inner_texts()]
    check(cells[1:] == ['15', '6', '15'], 'sum: the last row is %r' % cells)
    check(page.locator(S + '.l11-tt tbody tr').count() == 7, 'sum: the table should have 7 rows')

    # ----- 5 bug -----
    nxt('bug'); n = stars()
    for _ in range(5):
        page.locator(S + '.l11-run').click()
        page.wait_for_timeout(120)
    out = [t.strip() for t in page.locator(S + '.l11-tt tbody tr').last.locator('td').all_inner_texts()]
    check(out[1:] == ['10', '5', '10'] and page.locator(S + '.l11-tt td.bad').inner_text().strip() == '10', 'bug: the End row of the broken program should be 10 / 5 / 10, it is %r' % out)
    wrong_then_right('bug', '4', '5')
    page.locator(S + '.l11-code.hot').wait_for(state='visible', timeout=6000)
    page.locator(S + '.l11-ln').nth(3).click(); hint('bug (wrong line)')
    shot('bug')
    page.locator(S + '.l11-ln').nth(2).click()
    wrong_then_right('bug', 'WHILE n < 4', 'WHILE n <= 5')
    check(page.locator(S + '.l11-ln').nth(2).inner_text().strip().endswith('WHILE n <= 5'), 'bug: the line was not repaired')
    cells = [t.strip() for t in page.locator(S + '.l11-tt tbody tr').last.locator('td').all_inner_texts()]
    check(cells[1:] == ['15', '6', '15'], 'bug: the repaired End row should be 15 / 6 / 15, it is %r' % cells)
    finish('bug', n)

    # ----- 6 linear -----
    nxt('linear'); n = stars()
    vals = [12, 45, 7, 23, 31, 18, 9]
    card(4).click(); hint('linear (jump)')
    check(not has(4, 'open'), 'linear: a jump opened a card')
    for i in range(4):
        card(i).click()
        check(card_val(i) == vals[i], 'linear: card %d' % (i + 1))
    shot('linear')
    check(page.locator(S + '.l11-count b').inner_text() == '4', 'linear: 23 should take 4 looks')
    button('جولة ثانية')
    page.wait_for_timeout(200)
    for i in range(7):
        card(i).click()
    check(page.locator(S + '.l11-count b').inner_text() == '7', 'linear: 9 should take 7 looks')
    type_num('linear', 6, 7)
    wrong_then_right('linear', '500', '1000')
    finish('linear', n)

    # ----- 7 binary -----
    nxt('binary'); n = stars()
    vals = [5, 11, 18, 24, 32, 40, 47]
    check(binary('binary', vals, 40) == 2, 'binary: 40 should take 2 looks')
    button('جولة ثانية')
    page.wait_for_timeout(200)
    check(binary('binary', vals, 5, wrongs=False) == 3, 'binary: 5 should take 3 looks')
    type_num('binary', 7, '٣')
    finish('binary', n)

    # ----- 8 sorted -----
    nxt('sorted'); n = stars()
    card(0).click(); hint('sorted (not the middle)')
    card(3).click()
    check(card_val(3) == 18, 'sorted: the middle card should be 18')
    wrong_then_right('sorted', 'في اليمين بالتأكيد', 'لا نعرف: البطاقات غير مرتّبة')
    check(card_val(0) == 40 and has(0, 'hit'), 'sorted: 40 was not revealed on the left')
    shot('sorted')
    wrong_then_right('sorted', 'أن تكون القائمة قصيرة', 'أن تكون القائمة مرتّبة (sorted)')
    finish('sorted', n)

    # ----- 9 count -----
    nxt('count'); n = stars()
    check(halve('count', 1000) == 10, 'count: 1000 items must take exactly 10 looks')
    type_num('count', 1000, 10)
    wrong_then_right('count', 'كلاهما يحتاج 1000 نظرة', 'البحث الخطّي (linear search) يحتاج 1000 والبحث الثنائي يحتاج 10')
    finish('count', n)

    # ----- 10 swap: four cards -----
    nxt('swap'); n = stars()
    log = bubble('swap', [6, 3, 9, 2], max_pass=1)
    check(log == [([3, 6, 2, 9], 2)], 'swap: pass 1 gave %r' % log)
    wrong_then_right('swap', '6', '9')
    for k, (row, sw) in enumerate([('3 2 6 9', 1), ('2 3 6 9', 1), ('2 3 6 9', 0)]):
        button('الجولة التالية')
        page.wait_for_timeout(150)
        line = page.locator(S + '.l11-logline').nth(k + 1).inner_text()
        check(row in re.sub(r'\s+', ' ', line) and line.strip().endswith(str(sw)), 'swap: log line %d is %r' % (k + 2, line))
    wrong_then_right('swap', 'بعد أول تبديل (swap)', 'حين تمرّ جولة (pass) كاملة بلا أي تبديل')
    finish('swap', n)

    # ----- 11 bubble: six cards -----
    nxt('bubble'); n = stars()
    log = bubble('bubble', [4, 2, 7, 1, 9, 5])
    check([s for _, s in log] == [3, 2, 1, 0] and log[-1][0] == [1, 2, 4, 5, 7, 9], 'bubble: the passes were %r' % log)
    type_num('bubble', 2, 3)
    type_num('bubble', 3, 4)
    finish('bubble', n)

    # ----- 12 guess -----
    nxt('guess'); n = stars()
    inp = page.locator(S + '.l11-num')
    inp.fill('500'); page.locator(S + '.l11-check').click(); hint('guess (out of range)')
    guesses = 0
    while not inp.is_disabled():
        lo = int(page.locator(S + '.l11-lo').inner_text()); hi = int(page.locator(S + '.l11-hi').inner_text())
        check(lo <= hi, 'guess: the range is empty')
        inp.fill(str((lo + hi) // 2)); page.locator(S + '.l11-check').click(); guesses += 1
        if guesses == 2:
            shot('guess')
        check(guesses <= 7, 'guess: more than 7 guesses with the middle strategy')
        page.wait_for_timeout(80)
    check(int(page.locator(S + '.l11-count b').inner_text()) == guesses, 'guess: the guess counter is wrong')
    finish('guess', n)

    # ----- 13 million -----
    nxt('million'); n = stars()
    page.locator(S + '.l11-pred').nth(1).click()
    check(halve('million', 1000000) == 20, 'million: 1,000,000 numbers must take exactly 20 guesses')
    type_num('million', 1000000, 20)
    finish('million', n)

    # ----- 14 alone -----
    nxt('alone'); n = stars()
    trace('alone', [0, 1, 'لا', 2, 'لا', 3, 'نعم', 3, 4, 'نعم', 7, 5, 7], shot_at=8)
    button('المهمة الثانية')
    check(binary('alone', [2, 6, 13, 19, 25, 31, 44], 44) == 3, 'alone: 44 should take 3 looks')
    finish('alone', n)

    # ----- 15 dict -----
    nxt('dict'); n = stars()
    terms = {'trace table': 'جدول التتبّع', 'dry run': 'تنفيذ على الورق بلا حاسوب', 'linear search': 'البحث الخطّي', 'binary search': 'البحث الثنائي', 'sorted': 'مرتَّب',
             'bubble sort': 'الترتيب بالفقاعات', 'swap': 'تبديل قيمتين', 'pass': 'جولة كاملة على القائمة', 'worst case': 'أسوأ حالة'}
    for k in range(len(terms)):
        page.locator(S + '.kicker', has_text='%d / %d' % (k + 1, len(terms))).wait_for(state='visible', timeout=5000)
        word = page.locator(S + '.bigen').inner_text().strip()
        check(word in terms, 'dict: unknown word %r' % word)
        if k == 0:
            others = [t for t in page.locator(S + '.opt').all_inner_texts() if t.strip() != terms[word]]
            opt(others[0].strip()); hint('dict')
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
    text = page.locator('#stage').inner_text()
    check('15 سؤالاً' in text and 'من 20' in text, 'finale: the homework card must say 15 questions and out of 20')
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
        if scene() in ('alone', 'bubble', 'sum', 'cards'):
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
