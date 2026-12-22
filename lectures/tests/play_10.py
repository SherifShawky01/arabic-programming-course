"""Plays lesson 10 from start to finish like a student, on a 375x812 phone, with real taps.
Run:  python tests/play_10.py   (after  python build.py 10)
Prints one line per station and a final  RESULT: PASS 10 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '10'
ROOT = Path(__file__).resolve().parent.parent
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
SHOTS.mkdir(exist_ok=True)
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
    stars = lambda: int(page.locator('#starNum').inner_text())
    scene = lambda: page.locator('#stage .scene').get_attribute('id').replace('scene-', '')
    exact = lambda t: re.compile('^' + re.escape(t) + '$')

    def no_scroll(where):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))

    def shot(name):
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint(where):
        """a wrong answer must show a red hint with some text"""
        loc = page.locator('#stage .say.no:visible')
        try:
            loc.first.wait_for(state='visible', timeout=3000)
        except Exception:
            raise Fail(where + ': no red hint after a wrong answer')
        check(any(len(t.strip()) > 5 for t in loc.all_inner_texts()), where + ': the hint is empty')

    def opt(text):
        page.locator('#stage .opt:visible', has_text=exact(text)).first.click()

    def wrong_then_right(where, wrong, right):
        try:
            page.locator('#stage .opt:visible', has_text=exact(right)).first.wait_for(state='visible', timeout=8000)
        except Exception:
            raise Fail('%s: the answer %r never appeared' % (where, right))
        opt(wrong)
        hint(where)
        opt(right)

    def button(text):
        b = page.locator('#stage button:visible', has_text=text).first
        try:
            b.wait_for(state='visible', timeout=9000)
        except Exception:
            raise Fail('button %r never appeared in %s' % (text, scene()))
        b.click()

    def wait_q(text, where):
        try:
            page.locator('#stage .q-text:visible', has_text=text).first.wait_for(state='visible', timeout=9000)
        except Exception:
            raise Fail('%s: the question %r never appeared' % (where, text))

    def wait_say(text, where):
        try:
            page.locator('#stage .say:visible', has_text=text).first.wait_for(state='visible', timeout=9000)
        except Exception:
            raise Fail('%s: the message %r never appeared' % (where, text))

    def yn(word):
        page.locator('#stage .l10-ctl .btn:visible', has_text=exact(word)).click()

    def key(word):
        page.locator('#stage .l10-key:visible', has_text=exact(word)).click()

    def shape(s):
        page.locator('#stage .l10-shape[data-s="%s"]' % s).click()

    def pick(node):
        page.locator('#stage .l10-pick[data-id="%s"]' % node).click()

    def typed(value):
        page.locator('#stage input.l10-num:enabled').fill(value)
        page.locator('#stage button:visible', has_text='تحقّق').click()

    def finish(sid, before):
        """the star counter repaints about 1.1 s after the award"""
        try:
            page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=9000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %s)' % (sid, stars(), before + 1))
        no_scroll(sid)
        print('ok  %-8s star %d' % (sid, before + 1))

    def nxt(expect):
        page.locator('#next').click()
        page.wait_for_timeout(350)
        check(scene() == expect, 'expected scene %s, got %s' % (expect, scene()))
        no_scroll(expect + ' (on open)')

    YES, NO = 'نعم', 'لا'

    # ----- 0 welcome -----
    check(scene() == 'welcome', 'the lecture did not open on the welcome scene')
    check(stars() == 0, 'stars should start at 0')
    total = int(page.locator('#starOf').inner_text().replace('/', ''))
    no_scroll('welcome')
    shot('welcome')
    page.locator('#stage .btn.big').click()
    page.wait_for_timeout(350)
    check(scene() == 'warm', 'the welcome button did not open the warm-up')

    # ----- 1 warm -----
    n = stars()
    wrong_then_right('warm', 'التفكيك (decomposition)', 'التجريد (abstraction)')
    shot('warm')
    wrong_then_right('warm', 'المعالجة (process)', 'المدخلات (input)')
    wrong_then_right('warm', 'أقرأ الأسماء واحداً واحداً', 'أفتح من المنتصف كل مرة')
    finish('warm', n)

    # ----- 2 machine: walk the chart, go round three times, get stuck -----
    nxt('machine'); n = stars()
    button('اتبع السهم')
    button('أدخل ريالين')
    wait_q('هل المال يكفي', 'machine')
    yn(YES); hint('machine (yes at the diamond)')
    yn(NO)
    check(page.locator('#stage button:visible', has_text='أنا عالق').count() == 0, 'machine: the stuck button came too early')
    button('اتبع السهم'); wait_q('هل المال يكفي', 'machine'); yn(NO)
    button('اتبع السهم'); wait_q('هل المال يكفي', 'machine'); yn(NO)
    wait_q('الدورة 3', 'machine')
    page.wait_for_timeout(500)
    shot('machine')
    button('اتبع السهم'); wait_q('هل المال يكفي', 'machine'); yn(NO)
    wait_q('الدورة 4', 'machine')
    button('أنا عالق')
    wrong_then_right('machine', 'لأن المشروب غالٍ جداً', 'لأن السهم يرجع إلى السؤال نفسه، والمال لا يتغيّر')
    wrong_then_right('machine', 'ينتهي المخطط فوراً', 'ندور في حلقة لا تنتهي (infinite loop)')
    finish('machine', n)

    # ----- 3 symbols -----
    nxt('symbols'); n = stars()
    tiles = page.locator('#stage .l10-syms .tile')
    check(tiles.count() == 5, 'symbols: expected five cards')
    for i in range(5):
        tiles.nth(i).click()
        if i == 3:
            page.wait_for_timeout(700)
            shot('symbols')
    wait_q('رمز القرار', 'symbols')
    wrong_then_right('symbols', 'المستطيل', 'المعيّن')
    wait_q('كم عمرك', 'symbols')
    wrong_then_right('symbols', 'المستطيل', 'متوازي الأضلاع')
    wait_q('الاسم الرسمي للشكل البيضاوي', 'symbols')
    wrong_then_right('symbols', 'رمز العملية (process symbol)', 'رمز البداية والنهاية (terminator)')
    wait_q('اجمع الرقمين', 'symbols')
    wrong_then_right('symbols', 'رمز القرار: المعيّن (decision symbol)', 'رمز العملية: المستطيل (process symbol)')
    wait_q('يربط الرموز', 'symbols')
    wrong_then_right('symbols', 'رمز القرار (decision symbol)', 'سهم الاتجاه (flow line)')
    finish('symbols', n)

    # ----- 4 names -----
    nxt('names'); n = stars()
    name = lambda t: page.locator('#stage .l10-name[data-t="%s"]' % t).click()
    name('flow line'); hint('names')
    shot('names')
    for t in ['terminator', 'input and output symbol', 'flow line', 'decision symbol', 'process symbol']:
        name(t)
        page.wait_for_timeout(250)
    finish('names', n)

    # ----- 5 vars -----
    nxt('vars'); n = stars()
    button('نفّذ السطر التالي')
    button('نفّذ السطر التالي')
    typed('9'); hint('vars (total)')
    shot('vars')
    typed('٧')
    wrong_then_right('vars', 'يعرض الرقم 0 على الشاشة', 'يضع القيمة 0 في المتغيّر (variable) الذي اسمه total')
    wait_q('صندوقان هذه المرة', 'vars')
    typed('5'); hint('vars (trace)')
    typed('10')
    finish('vars', n)
    shot('vars-trace')

    # ----- 6 keys -----
    nxt('keys'); n = stars()
    key('END'); hint('keys (END first)')
    key('START'); key('INPUT'); key('IF')
    page.wait_for_timeout(400)
    shot('keys')
    key('ENDIF'); hint('keys (ENDIF before ELSE)')
    key('ELSE'); key('ENDIF'); key('END')
    wait_q('المستخدم كتب 45', 'keys')
    wrong_then_right('keys', 'pass', 'fail')
    wait_q('المستخدم كتب 60', 'keys')
    wrong_then_right('keys', 'fail', 'pass')
    wait_q('لا توجد ELSE', 'keys')
    page.wait_for_timeout(600)
    shot('keys-noelse')
    wrong_then_right('keys', 'study more', 'لا شيء')
    wait_q('بأيّ كلمات نكتبه', 'keys')
    shot('keys-run')
    wrong_then_right('keys', 'START ... END', 'IF ... THEN ... ELSE ... ENDIF')
    finish('keys', n)

    # ----- 7 p2f -----
    nxt('p2f'); n = stars()
    shape('box'); hint('p2f (START in a rectangle)')
    for s in ['oval', 'para', 'dia', 'para']:
        shape(s)
        page.wait_for_timeout(250)
    shape('dia'); hint('p2f (OUTPUT in a diamond)')
    shape('para'); page.wait_for_timeout(250); shape('oval')
    check(page.locator('#stage .l10-flow .l10-ph').count() == 0, 'p2f: a placeholder is left in the chart')
    button('الدرجة 45')
    wait_say('جرّب الدرجة الأخرى', 'p2f')
    shot('p2f')
    button('الدرجة 75')
    wrong_then_right('p2f', 'حلقة تكرار (loop)', 'الاختيار (selection)')
    finish('p2f', n)

    # ----- 8 loop -----
    nxt('loop'); n = stars()
    button('▶ شغّل')
    wait_q('count = 4', 'loop')
    yn(NO); hint('loop (no at 4)')
    yn(YES)
    for c in [3, 2, 1]:
        wait_q('count = %d' % c, 'loop')
        if c == 2:
            page.wait_for_timeout(500)
            shot('loop')
        yn(YES)
    wait_q('count = 0', 'loop')
    yn(YES); hint('loop (yes at 0)')
    yn(NO)
    wait_q('كم مرة', 'loop')
    check('4 3 2 1 go!' in page.locator('#stage .l10-screen b').inner_text(), 'loop: the screen should show 4 3 2 1 go!')
    typed('5'); hint('loop (count of outputs)')
    typed('٤')
    wrong_then_right('loop', 'شكل بيضاوي في آخر المخطط', 'سهم يرجع إلى أعلى')
    finish('loop', n)

    # ----- 9 sum -----
    nxt('sum'); n = stars()
    button('ابدأ: المستخدم كتب 4')
    wait_q('الدورة 1', 'sum')
    typed('5'); hint('sum (round 1)')
    for k, v in enumerate(['1', '3', '٦', '10']):
        wait_q('الدورة %d' % (k + 1), 'sum')
        if k == 2:
            shot('sum-trace')
        typed(v)
    wait_q('count = 5', 'sum')
    yn(YES); hint('sum (5 <= 4)')
    yn(NO)
    wait_q('في أيّ رمز نرسمه', 'sum')
    shape('dia'); hint('sum (SET in a diamond)')
    shape('box')
    wait_q('إلى أين يذهب السهم', 'sum')
    pick('s2'); hint('sum (arrow to SET count)')
    page.wait_for_timeout(500)
    shot('sum-wrong-arrow')
    pick('out'); hint('sum (arrow to OUTPUT)')
    pick('q')
    finish('sum', n)
    shot('sum')

    # ----- 10 atm -----
    nxt('atm'); n = stars()
    button('الرقم 1234')
    button('بطاقة جديدة')
    for k in range(3):
        wait_q('المحاولة %d من 3' % (k + 1), 'atm')
        button('رقم خاطئ')
    wait_say('رأيت النهايتين', 'atm')
    check(page.locator('#stage .l10-screen b').inner_text() == 'card blocked', 'atm: three wrong tries should block the card')
    shot('atm-chart')
    button('اكتب شيفرتها')
    page.wait_for_timeout(400)
    key('IF'); hint('atm (IF for the loop)')
    key('WHILE'); key('INPUT')
    key('ENDIF'); hint('atm (ENDIF for the loop)')
    page.wait_for_timeout(400)
    shot('atm')
    key('ENDWHILE'); key('IF'); key('ELSE'); key('ENDIF')
    wrong_then_right('atm', 'كلاهما: كل معيّن حلقة', 'الأول: لأن سهماً يرجع إليه من الأسفل')
    finish('atm', n)

    # ----- 11 avg -----
    nxt('avg'); n = stars()
    key('-1'); hint('avg (-1 first)')
    key('80'); wait_say('count = 1', 'avg')
    key('60'); wait_say('count = 2', 'avg')
    shot('avg')
    key('70'); wait_say('count = 3', 'avg')
    key('-1')
    wait_q('الحلقة توقفت', 'avg')
    typed('210'); hint('avg (the total instead of the average)')
    typed('70')
    m1 = '⁦-1⁩'  # -1 is wrapped in direction marks so the minus sign stays on its left inside Arabic text
    wrong_then_right('avg', 'لأن %s رقم صغير جداً' % m1, 'لأن الحلقة تتوقف حين يكون mark يساوي %s' % m1)
    # the same algorithm as a chart: choose the symbol for three of its lines
    wait_q('في أيّ رمز نرسمه', 'avg')
    check(page.locator('#stage .l10-flow .l10-ph').count() == 3, 'avg: the chart should start with three empty symbols')
    shape('box'); hint('avg (WHILE in a rectangle)')
    shape('dia'); wait_say('سؤال الحلقة في المعيّن', 'avg')
    shape('para'); hint('avg (SET in a parallelogram)')
    shape('box'); wait_say('مكانه المستطيل', 'avg')
    shape('dia'); hint('avg (INPUT in a diamond)')
    shape('para'); wait_say('خوارزمية واحدة', 'avg')
    check(page.locator('#stage .l10-flow .l10-ph').count() == 0, 'avg: a placeholder is left in the chart')
    page.wait_for_timeout(500)
    shot('avg-chart')
    wrong_then_right('avg', 'total', 'count')
    finish('avg', n)

    # ----- 12 fix -----
    nxt('fix'); n = stars()
    pick('q'); hint('fix (same mistake)')
    pick('end'); hint('fix (to the end)')
    shot('fix')
    pick('in')
    button('اتبع السهم')
    button('أدخل ريالين')
    wait_q('هل المال يكفي', 'fix'); yn(NO)
    button('اتبع السهم')
    button('أضف ريالاً واحداً')
    wait_q('في الآلة 3', 'fix')
    yn(NO); hint('fix (no with 3 riyals)')
    yn(YES)
    page.wait_for_timeout(400)
    shot('fix-drink')
    button('اتبع السهم')
    finish('fix', n)

    # ----- 13 alone -----
    nxt('alone'); n = stars()
    button('شغّل بالدرجة 85')
    wait_q('mark >= 90', 'alone')
    yn(YES); hint('alone (85 >= 90)')
    yn(NO)
    wait_q('mark >= 80', 'alone')
    shot('alone')
    yn(YES)
    button('شغّل بالدرجة 62')
    for t in [90, 80, 70]:
        wait_q('mark >= %d' % t, 'alone'); yn(NO)
    wait_q('mark >= 60', 'alone'); yn(YES)
    wait_q('الدرجة 70', 'alone')
    check(page.locator('#stage .l10-screen b').inner_text() == '?', 'alone: the screen should be reset before the typed question')
    typed('D'); hint('alone (70 is D)')
    typed('c')
    wait_q('الدرجة 59', 'alone')
    typed('7'); hint('alone (a digit)')
    typed('F')
    wrong_then_right('alone', 'WHILE داخل WHILE', 'IF جديدة داخل ELSE')
    finish('alone', n)
    shot('alone-code')

    # ----- 14 dict -----
    nxt('dict'); n = stars()
    terms = {'terminator': 'رمز البداية والنهاية', 'process symbol': 'رمز العملية', 'decision symbol': 'رمز القرار', 'input and output symbol': 'رمز الإدخال والإخراج', 'flow line': 'سهم الاتجاه',
             'variable': 'متغيّر', 'assignment': 'الإسناد', 'selection': 'الاختيار', 'loop': 'حلقة تكرار', 'counter': 'عدّاد'}
    for k in range(len(terms)):
        page.locator('#stage .kicker', has_text='%d / %d' % (k + 1, len(terms))).wait_for(state='visible', timeout=5000)
        word = page.locator('#stage .bigen').inner_text().strip()
        check(word in terms, 'dict: unknown word %r' % word)
        if k == 0:
            others = [t for t in page.locator('#stage .opt').all_inner_texts() if t.strip() != terms[word]]
            opt(others[0].strip()); hint('dict')
            shot('dict')
        opt(terms[word])
    finish('dict', n)
    check(page.locator('#stage .term').count() == len(terms), 'dict: the table of terms is incomplete')

    # ----- 15 teach -----
    nxt('teach'); n = stars()
    for i in range(2):
        card = page.locator('#stage .teachcard').nth(i)
        card.locator('.btn').click()
        card.locator('.chk').click()
    shot('teach')
    page.locator('#stage .opt.ltr').first.click()
    finish('teach', n)

    # ----- finale -----
    nxt('finale')
    text = page.locator('#stage').inner_text()
    check('15 سؤالاً' in text and 'من 21' in text, 'finale: the homework card must say 15 questions and out of 21')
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
        if scene() in ('machine', 'keys', 'loop', 'atm', 'alone'):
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
