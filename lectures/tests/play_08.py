"""Plays lesson 8 from start to finish like a student, on a 375x812 phone, with real taps.
Run:  python tests/play_08.py   (after  python build.py 08)
Prints one line per station and a final  RESULT: PASS 08 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '08'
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

    def no_scroll(where):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))

    def shot(name):
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint(where):
        """a wrong answer must show a red hint with some text"""
        loc = page.locator('#stage .say.no:visible')
        loc.first.wait_for(state='visible', timeout=3000)
        check(any(len(t.strip()) > 5 for t in loc.all_inner_texts()), where + ': no hint text after a wrong answer')

    def opt(text):
        page.locator('#stage .opt:visible', has_text=re.compile('^' + re.escape(text) + '$')).first.click()

    def wrong_then_right(where, wrong, right):
        page.locator('#stage .opt:visible', has_text=re.compile('^' + re.escape(right) + '$')).first.wait_for(state='visible', timeout=6000)
        opt(wrong)
        hint(where)
        opt(right)

    def cell(ref):
        return page.locator('#stage .l8-c[aria-label="%s"]' % ref)

    def key(k):
        page.locator('#stage .l8-key', has_text=re.compile('^' + re.escape(k) + '$')).click()

    def build(target, tokens):
        """tap a cell, then build a formula: a token like B2 is a tap on that cell, anything else is a key"""
        cell(target).click()
        for t in tokens:
            if re.fullmatch(r'[A-G][1-9]', t):
                cell(t).click()
            else:
                key(t)

    def value(ref, want, where):
        got = cell(ref).inner_text().strip()
        check(got == want, '%s: cell %s shows %r, expected %r' % (where, ref, got, want))

    def button(text):
        page.locator('#stage button:visible', has_text=text).first.click()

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

    def sort_game(where, table, wrong_bin, cards):
        """table = [(text on the card, bin id)]; the first card is answered wrong once"""
        first = True
        for _ in range(cards):
            txt = page.locator('#stage .sort-card').inner_text()
            hit = [b for t, b in table if t in txt]
            check(len(hit) == 1, '%s: unknown card %r' % (where, txt))
            if first:
                page.locator('#stage .bin.b-' + (wrong_bin if hit[0] != wrong_bin else table[0][1] if table[0][1] != wrong_bin else table[1][1])).click()
                hint(where)
                shot(where)
                first = False
            page.locator('#stage .bin.b-' + hit[0]).click()
            page.wait_for_timeout(120)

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
    wrong_then_right('warm', 'التشفير (encryption)', 'التصيّد (phishing)')
    shot('warm')
    wrong_then_right('warm', 'ثلاثة جوالات', 'ثلاث نسخ من ملفاتك')
    wrong_then_right('warm', 'التوفّر (availability)', 'السرّية (confidentiality)')
    finish('warm', n)

    # ----- 2 wall -----
    nxt('wall'); n = stars()
    page.locator('#stage .l8-pick.l8-wall').click()
    hint('wall')
    shot('wall')
    page.locator('#stage .l8-pick:not(.l8-wall)').click()
    wrong_then_right('wall', 'الورقة أ أقصر', 'الكلام نفسه، والشكل مختلف')
    finish('wall', n)

    # ----- 3 magic -----
    nxt('magic'); n = stars()
    value('E4', '180', 'magic'); value('F4', '60', 'magic')
    cell('D4').click()
    page.locator('#stage .l8-num').fill('500')
    key('✓')
    hint('magic')
    page.locator('#stage .l8-num').fill('45')
    key('✓')
    hint('magic (same number)')
    check(page.locator('#stage .opt:visible').count() == 0, 'magic: the question opened although nothing changed')
    page.locator('#stage .l8-num').fill('٧٥')
    key('✓')
    value('D4', '75', 'magic'); value('E4', '210', 'magic'); value('F4', '70', 'magic')
    shot('magic')
    wrong_then_right('magic', 'حُذف من الجدول', 'تغيّر وحده')
    finish('magic', n)

    # ----- 4 three -----
    nxt('three'); n = stars()
    sort_game('three', [('درجات خمسة طلاب', 'l8x'), ('صفحة «عنّي»', 'l8w'), ('تعرض موضوعك', 'l8p'), ('مصروفك', 'l8x'), ('خطاباً رسمياً', 'l8w'),
                        ('مخططاً من أرقام', 'l8x'), ('بصورة كبيرة', 'l8p'), ('تقريراً من صفحتين', 'l8w')], 'l8p', 8)
    finish('three', n)

    # ----- 5 word -----
    nxt('word'); n = stars()
    fb = lambda f: page.locator('#stage .l8-fb[data-f="%s"]' % f).click()
    line = lambda i: page.locator('#stage .l8-doc button.l8-ln').nth(i).click()
    fb('t'); hint('word (no line picked)')
    line(4); fb('t'); hint('word (title on a hobby)')
    fb('pdf'); hint('word (PDF too early)')
    line(0); fb('t')
    line(1); fb('hd')
    line(3); fb('hd')
    line(2); fb('b')
    line(4); fb('li')
    line(5); fb('li')
    fb('table'); hint('word (table too early)')
    line(6); fb('li')
    fb('table')
    check(page.locator('#stage .l8-tbl').is_visible(), 'word: the table did not appear')
    shot('word')
    fb('pdf')
    wrong_then_right('word', 'لأنها تصحّح أخطاء الإملاء', 'لأنها صيغة ثابتة للمشاركة والطباعة: تظهر بالشكل نفسه على كل جهاز')
    finish('word', n)

    # ----- 6 cells -----
    nxt('cells'); n = stars()
    cell('C3').click(); hint('cells')
    cell('B2').click(); cell('C4').click()
    shot('cells')
    cell('D6').click()
    page.locator('#stage input.l8-num').fill('3D')
    button('تحقّق'); hint('cells (3D)')
    page.locator('#stage input.l8-num').fill(' d٣ ')
    button('تحقّق')
    wrong_then_right('cells', 'الصفوف (rows)', 'الأعمدة (columns)')
    finish('cells', n)

    # ----- 7 formula -----
    nxt('formula'); n = stars()
    cell('E2').click()
    key('+'); hint('formula (no = first)')
    build('E2', ['=', 'B2', '+', 'C2', '✓']); hint('formula (two cells only)')
    value('E2', '150', 'formula')
    build('E2', ['=', 'B2', '+', 'C2', '+', 'D2'])
    shot('formula')
    key('✓')
    value('E2', '240', 'formula')
    wrong_then_right('formula', ':', '=')
    finish('formula', n)

    # ----- 8 sum -----
    nxt('sum'); n = stars()
    build('E2', ['=', 'SUM(', 'B2', ':', 'D2', '✓']); hint('sum (no closing bracket)')
    shot('sum')
    key(')'); key('✓')
    value('E2', '240', 'sum')
    button('انسخ المعادلة')
    value('E3', '270', 'sum'); value('E6', '54', 'sum')
    wrong_then_right('sum', '=SUM(B2:D2)', '=SUM(B3:D3)')
    finish('sum', n)

    # ----- 9 avg -----
    nxt('avg'); n = stars()
    page.locator('#stage input.l8-num').fill('70')
    button('تحقّق'); hint('avg (prediction)')
    page.locator('#stage input.l8-num').fill('80')
    button('تحقّق')
    build('F2', ['=', 'AVERAGE(', 'B2', ':', 'C2', ')', '✓']); hint('avg (two marks only)')
    build('F2', ['=', 'AVERAGE(', 'B2', ':', 'D2', ')'])
    shot('avg')
    key('✓')
    value('F2', '80', 'avg')
    button('انسخ المعادلة')
    value('F3', '90', 'avg'); value('F6', '18', 'avg')
    wrong_then_right('avg', 'فهد', 'سارة')
    finish('avg', n)

    # ----- 10 max -----
    nxt('max'); n = stars()
    build('E7', ['=', 'MIN(', 'E2', ':', 'E6', ')', '✓']); hint('max (MIN instead)')
    value('E7', '54', 'max')
    build('E7', ['=', 'MAX(', 'E2', ':', 'E6', ')', '✓'])
    value('E7', '270', 'max')
    shot('max')
    wrong_then_right('max', '240', '90')
    page.locator('#stage .kicker', has_text='2 / 2').wait_for(state='visible', timeout=5000)
    wrong_then_right('max', '90', '70')
    finish('max', n)

    # ----- 11 chart -----
    nxt('chart'); n = stars()
    check(page.locator('#stage button', has_text='ارسم مخططاً').is_disabled(), 'chart: the chart button should wait for the sort')
    button('رتّب حسب المجموع')
    for ref, want in [('A2', 'سارة'), ('A3', 'فهد'), ('A4', 'نورة'), ('A5', 'خالد'), ('A6', 'ماجد'), ('E2', '270'), ('E6', '54')]:
        value(ref, want, 'chart (sorted)')
    button('ارسم مخططاً')
    check(page.locator('#stage .l8-bar').count() == 5, 'chart: expected five bars')
    wrong_then_right('chart', 'معادلة (formula)', 'مخطط بياني (chart)')
    finish('chart', n)
    page.locator('#stage .l8-chart').scroll_into_view_if_needed()
    page.wait_for_timeout(700)
    shot('chart')
    cell('B6').click()
    page.locator('#stage .l8-num').fill('90')
    key('✓')
    check(page.locator('#stage .l8-bar b').nth(4).inner_text() == '124', 'chart: the last bar did not follow the changed mark')

    # ----- 12 if -----
    nxt('if'); n = stars()
    build('G2', ['=', 'IF(', 'E2', '>=', '60', ',', '"Fail"', ',', '"Pass"', ')', '✓']); hint('if (swapped)')
    value('G2', 'Fail', 'if')
    build('G2', ['=', 'IF(', 'E2', '>=', '60', ',', '"Pass"', ',', '"Fail"', ')'])
    shot('if')
    key('✓')
    value('G2', 'Pass', 'if')
    button('انسخ المعادلة')
    value('G5', 'Pass', 'if'); value('G6', 'Fail', 'if')
    wrong_then_right('if', 'لأن اسمه في آخر الجدول', 'لأن مجموعه 54، وهو أقل من 60')
    finish('if', n)

    # ----- 13 slides -----
    nxt('slides'); n = stars()
    step = lambda t: page.locator('#stage .l8-choose .step', has_text=t).click()
    for k, (bad, good) in enumerate([('سأتكلم اليوم', 'هوايتي: كرة القدم'), ('وأحبّ أيضاً القراءة', 'ألعب كل خميس مع أصدقائي'), ('في الختام', 'شكراً لكم. هل من سؤال؟')]):
        step(bad); hint('slides %d' % (k + 1))
        if k == 0:
            shot('slides-crowded')
        page.locator('#stage .l8-choose .step', has_text=re.compile('^' + re.escape(good) + '$')).click()
        page.locator('#stage .l8-pic').first.click()
    button('اعرض الشرائح')
    shot('slides')
    button('الشريحة التالية'); button('الشريحة التالية'); button('أنهِ العرض')
    wrong_then_right('slides', 'نص طويل بخط صغير', 'فكرة واحدة، كلمات قليلة، صورة واحدة')
    finish('slides', n)

    # ----- 14 files -----
    nxt('files'); n = stars()
    sort_game('files', [('.docx', 'l8d'), ('.xlsx', 'l8s'), ('.pptx', 'l8t'), ('.pdf', 'l8f')], 'l8f', 8)
    button('ارفع الملف إلى السحابة')
    button('افتحه من حاسوب الجامعة')
    check(page.locator('#stage .l8-cf').count() == 3, 'files: the file should now be in three places')
    shot('files-cloud')
    wrong_then_right('files', 'يجعل الملف أصغر', 'تفتح ملفك من أي جهاز')
    finish('files', n)

    # ----- 15 alone -----
    nxt('alone'); n = stars()
    button('تلميح')
    check(page.locator('#stage .say.gold').inner_text().strip() != '', 'alone: the hint button shows nothing')
    build('E2', ['=', 'B2', '+', 'C2', '+', 'D2', '✓']); hint('alone (plus instead of SUM)')
    build('E2', ['=', 'SUM(', 'B2', ':', 'D2', ')', '✓'])
    value('E2', '6', 'alone'); value('E6', '12', 'alone')
    build('F2', ['=', 'AVERAGE(', 'B2', ':', 'D2', ')', '✓'])
    value('F2', '2', 'alone'); value('F6', '4', 'alone')
    build('E7', ['=', 'MAX(', 'E2', ':', 'E6', ')'])
    shot('alone')
    key('✓')
    value('E7', '12', 'alone')
    wrong_then_right('alone', 'تركي', 'ياسر')
    finish('alone', n)

    # ----- 16 dict -----
    nxt('dict'); n = stars()
    terms = {'word processor': 'معالج النصوص', 'spreadsheet': 'جدول بيانات', 'cell reference': 'مرجع الخلية', 'formula': 'معادلة', 'SUM': 'دالة المجموع', 'AVERAGE': 'دالة المتوسط',
             'chart': 'مخطط بياني', 'slide': 'شريحة', 'format': 'تنسيق الشكل', 'PDF': 'صيغة ملف ثابتة', 'cloud storage': 'التخزين السحابي'}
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

    # ----- 17 teach -----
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
        if scene() in ('magic', 'if', 'word', 'slides', 'alone', 'files'):
            shot('en-' + scene())
        count += 1
    check(scene() == 'welcome', 'the English walk did not reach the welcome scene')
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
            print('RESULT: FAIL %s %s: %s' % (NN, type(e).__name__, ' | '.join(str(e).splitlines()[:14])))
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
