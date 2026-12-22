"""Plays lesson 9 from start to finish like a student, on a 375x812 phone, with real taps.
Run:  python tests/play_09.py   (after  python build.py 09)
Prints one line per station and a final  RESULT: PASS 09 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '09'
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

    def kicker(text):
        page.locator('#stage .kicker', has_text=text).first.wait_for(state='visible', timeout=6000)

    def cards(where, table, tap, wrong_of, done_text, snap=None):
        """one card at a time. table = [(text on the card, answer)]; tap(answer) taps it; the first card is answered wrong once"""
        first = True
        for _ in range(len(table)):
            txt = page.locator('#stage .l9-card:visible').inner_text()
            hit = [a for t, a in table if t in txt]
            check(len(hit) == 1, '%s: unknown card %r' % (where, txt))
            if first:
                tap(wrong_of(hit[0]))
                hint(where)
                if snap:
                    shot(snap)
                first = False
            tap(hit[0])
            page.wait_for_timeout(150)
        if done_text:
            check(done_text in page.locator('#stage .l9-card').inner_text(), '%s: the cards did not finish' % where)

    def ipo(where, table, snap=None):
        col = lambda c: page.locator('#stage .l9-col-' + c).click()
        cards(where, table, col, lambda a: 'out' if a != 'out' else 'in', 'الجدول اكتمل', snap)
        for c in ('in', 'proc', 'out'):
            want = len([1 for _, a in table if a == c])
            got = page.locator('#stage .l9-col-%s .l9-ipo-list span' % c).count()
            check(got == want, '%s: column %s holds %d items, expected %d' % (where, c, got, want))

    def type_num(where, wrong, right):
        box = page.locator('#stage input.l9-num')
        box.wait_for(state='visible', timeout=6000)
        box.fill(wrong); button('تحقّق'); hint(where)
        box.fill(right); button('تحقّق')

    def sort_game(where, table, wrong_bin):
        first = True
        for _ in range(len(table)):
            txt = page.locator('#stage .sort-card').inner_text()
            hit = [b for t, b in table if t in txt]
            check(len(hit) == 1, '%s: unknown card %r' % (where, txt))
            if first:
                page.locator('#stage .bin.b-' + (wrong_bin if hit[0] != wrong_bin else 'l9a')).click()
                hint(where)
                shot(where)
                first = False
            page.locator('#stage .bin.b-' + hit[0]).click()
            page.wait_for_timeout(120)

    T = {'dec': 'التفكيك (decomposition)', 'pat': 'التعرّف على النمط (pattern recognition)', 'abs': 'التجريد (abstraction)', 'alg': 'الخوارزمية (algorithm)',
         'in': 'مدخلات (input)', 'proc': 'معالجة (process)', 'out': 'مخرجات (output)'}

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
    wrong_then_right('warm', '+', '=')
    shot('warm')
    wrong_then_right('warm', 'مجموع الخلايا من B2 إلى D2', 'متوسط الخلايا من B2 إلى D2')
    wrong_then_right('warm', 'في شريحة (slide)', 'في التخزين السحابي (cloud storage)')
    finish('warm', n)

    # ----- 2 metro -----
    nxt('metro'); n = stars()
    page.locator('#stage .l9-pic-sat').click(); hint('metro (satellite)')
    shot('metro-two')
    page.locator('#stage .l9-pic-map').click()
    check(not page.locator('#stage .l9-pic-sat').is_visible(), 'metro: the satellite photo should step aside')
    wrong_then_right('metro', '5', '2')
    shot('metro')
    wrong_then_right('metro', 'الخطوط والمحطات', 'المباني والشوارع والمسافات الحقيقية')
    wrong_then_right('metro', T['dec'], T['abs'])
    finish('metro', n)

    # ----- 3 ipo -----
    nxt('ipo'); n = stars()
    ipo('ipo', [('البطاقة والرقم السري', 'in'), ('المبلغ الذي تطلبه', 'in'), ('يتحقق من الرقم السري', 'proc'), ('يخصم 200 ريال', 'proc'), ('النقود التي تخرج لك', 'out'), ('الإيصال', 'out')], 'ipo-wrong')
    shot('ipo')
    wrong_then_right('ipo', T['in'], T['out'])
    finish('ipo', n)

    # ----- 4 tree -----
    nxt('tree'); n = stars()
    check(not page.locator('#stage .l9-branches').is_visible(), 'tree: the branches should wait for a tap on the big job')
    page.locator('#stage .l9-root').click()
    br = {'go': 'السفر', 'stay': 'السكن', 'eat': 'الأكل', 'see': 'الأماكن'}
    cards('tree', [('تذكرة الطيران', 'go'), ('التوصيل إلى المطار', 'go'), ('اختيار الفندق', 'stay'), ('حجز الغرفة', 'stay'), ('مطعم العشاء', 'eat'), ('وجبات خفيفة', 'eat'), ('جبل السودة', 'see'), ('التلفريك', 'see')],
          lambda a: page.locator('#stage .l9-br', has_text=br[a]).click(), lambda a: 'eat' if a != 'eat' else 'go', None)
    check(page.locator('#stage .l9-leaf').count() == 8, 'tree: expected eight leaves')
    shot('tree')
    wrong_then_right('tree', T['abs'], T['dec'])
    kicker('2 / 2')
    wrong_then_right('tree', 'نموذج (model)', 'مشكلة فرعية (sub-problem)')
    finish('tree', n)

    # ----- 5 seq -----
    nxt('seq'); n = stars()
    kicker('1 / 5'); type_num('seq 1', '14', '١٥')
    wrong_then_right('seq 1', 'نضيف 6 كل مرة', 'نضيف 3 كل مرة')
    kicker('2 / 5'); type_num('seq 2', '18', '32')
    shot('seq')
    wrong_then_right('seq 2', 'نضيف 2 كل مرة', 'نضرب في 2 كل مرة (الضعف)')
    kicker('3 / 5'); type_num('seq 3', 'abc', ' 8 ')
    wrong_then_right('seq 3', 'نضيف 3 كل مرة', 'نطرح 3 كل مرة')
    kicker('4 / 5'); wrong_then_right('seq 4', '🔴', '🔵')
    wrong_then_right('seq 4', 'أحمر ثم أزرق، ثم يتكرر', 'أحمر ثم أزرقان، ثم يتكرر')
    kicker('5 / 5'); wrong_then_right('seq 5', '⭐⭐⭐', '⭐⭐⭐⭐')
    shot('seq-shapes')
    wrong_then_right('seq 5', 'نضاعف النجوم كل مرة', 'نزيد نجمة واحدة كل مرة')
    finish('seq', n)

    # ----- 6 model -----
    nxt('model'); n = stars()
    cards('model', [('بيتك', 'keep'), ('الشارع، وأين تنعطف', 'keep'), ('المسجد', 'keep'), ('البقالة', 'keep'), ('السيارات', 'drop'), ('لون أبواب', 'drop'), ('الأشجار', 'drop'), ('القطة', 'drop'), ('نوافذ', 'drop')],
          lambda a: page.locator('#stage .l9-' + a).click(), lambda a: 'drop' if a == 'keep' else 'keep', 'الخريطة جاهزة', 'model-wrong')
    check(page.locator('#stage .l9-mapbox [data-m].on').count() == 4, 'model: the map should show four things')
    check(page.locator('#stage .l9-left .chip').count() == 5, 'model: expected five things left out')
    shot('model')
    wrong_then_right('model', T['in'], 'نموذج (model)')
    finish('model', n)

    # ----- 7 ipo4 -----
    nxt('ipo4'); n = stars()
    kicker('1 / 3')
    ipo('ipo4 average', [('الدرجات: 80', 'in'), ('جمع الدرجات', 'proc'), ('المتوسط: 80', 'out')])
    wrong_then_right('ipo4 average', T['out'], T['proc'])
    kicker('2 / 3')
    ipo('ipo4 light', [('المؤقّت', 'in'), ('هل انتهى وقت اللون', 'proc'), ('يضيء اللون التالي', 'out')])
    kicker('3 / 3')
    ipo('ipo4 alarm', [('وقت المنبّه الذي ضبطته', 'in'), ('\nالساعة الآن', 'in'), ('يقارن', 'proc'), ('الرنين', 'out')], 'ipo4-wrong')
    shot('ipo4')
    finish('ipo4', n)

    # ----- 8 judge -----
    nxt('judge'); n = stars()
    cap = lambda t: page.locator('#stage .mission', has_text=t).wait_for(state='visible', timeout=6000)
    cap('الحل أ: 5 خطوات')
    opt('نعم، يصل'); hint('judge A')
    shot('judge')
    opt('لا، لا يصل')
    cap('الحل ب: 12 خطوة'); opt('نعم، يصل')
    cap('الحل ج: 6 خطوات'); opt('نعم، يصل')
    wrong_then_right('judge best', 'الحل أ: 5 خطوات', 'الحل ج: 6 خطوات')
    wrong_then_right('judge two', 'هل هو طويل؟ وهل هو صعب؟', 'هل هو صحيح؟ وهل هو كفء، أي بأقل خطوات؟')
    finish('judge', n)

    # ----- 9 search -----
    nxt('search'); n = stars()
    looks = lambda: int(page.locator('#stage .l9-looks b').inner_text())
    check(page.locator('#stage .l9-cell').count() == 32, 'search: expected 32 names')
    for _ in range(4):
        button('اقرأ الاسم التالي')
    check(looks() == 4, 'search: four looks expected, got %d' % looks())
    check('بدر' in page.locator('#stage .l9-name').inner_text(), 'search: the fourth name should be shown')
    button('أكمل القراءة')
    page.wait_for_function('+document.querySelector("#stage .l9-looks b").textContent === 32', timeout=10000)
    check('ياسر' in page.locator('#stage .l9-name').inner_text(), 'search: way 1 should end on the name')
    shot('search-way1')
    button('جرّب الطريقة 2')
    check(looks() == 0, 'search: the counter should restart for way 2')
    for k, mid in enumerate(['سعد', 'ماجد', 'ناصر', 'هاني', 'وليد']):
        button('افتح في المنتصف')
        check(mid in page.locator('#stage .l9-name').inner_text(), 'search: middle name %d should be %s' % (k + 1, mid))
        if k == 0:
            opt('قبل «%s»' % mid); hint('search (before)')
        if k == 2:
            shot('search')
        opt('بعد «%s»' % mid)
        page.wait_for_timeout(150)
    check(looks() == 5, 'search: way 2 should take 5 looks, got %d' % looks())
    check(page.locator('#stage .l9-cell.out').count() == 31 and page.locator('#stage .l9-cell.found').count() == 1, 'search: 31 names dropped and 1 found expected')
    type_num('search', '6', '٥')
    wrong_then_right('search', 'تقرأ الأسماء واحداً واحداً، وتقرأ كل اسم مرتين لتتأكد', 'تفتح في المنتصف كل مرة وتترك النصف الذي لا تحتاجه')
    check(not any('من الآخر' in t for t in page.locator('#stage .opt').all_inner_texts()), 'search: the «from the end» option should be gone')
    finish('search', n)

    # ----- 10 general -----
    nxt('general'); n = stars()
    row = lambda i: page.locator('#stage .l9-algo .step').nth(i)
    row(0).click(); hint('general (step 1)')
    row(2).click(); row(4).click()
    check(page.locator('#stage .l9-blank').count() == 2, 'general: two blanks expected')
    page.locator('#stage .l9-drink', has_text='القهوة').click()
    check('ملعقة قهوة' in row(2).inner_text() and 'القهوة' in row(4).inner_text(), 'general: the coffee did not fill the blanks')
    shot('general')
    page.locator('#stage .l9-drink', has_text='الشوكولاتة').click()
    wrong_then_right('general', 'التقييم (evaluate)', 'التعميم (generalise)')
    finish('general', n)

    # ----- 11 logic -----
    nxt('logic'); n = stars()
    wrong_then_right('logic 1', 'لا نستطيع أن نعرف', 'مازن يدرس مادة HTML')
    kicker('2 / 3'); wrong_then_right('logic 2', '«أنس» يأتي بعد «ياسر»', '«ياسر» يأتي بعد «أنس»')
    kicker('3 / 3'); wrong_then_right('logic 3', 'نعم، بالتأكيد', 'لا نستطيع أن نعرف: قد يكون موظفاً أو طالباً في قسم آخر')
    shot('logic')
    finish('logic', n)

    # ----- 12 which -----
    nxt('which'); n = stars()
    sort_game('which', [('تنظيف البيت', 'l9a'), ('مذاكرة مادة', 'l9a'), ('كل خميس', 'l9b'), ('فاتورة الجوال', 'l9b'), ('تصف الطريق', 'l9c'), ('أيقونة البطارية', 'l9c'), ('الكبسة', 'l9g'), ('تركيب الطاولة', 'l9g')], 'l9g')
    finish('which', n)

    # ----- 13 alone -----
    nxt('alone'); n = stars()
    ipo('alone table', [('المباراة التي اخترتها', 'in'), ('بيانات الدفع', 'in'), ('المقاعد متاحة', 'proc'), ('يخصم ثمن', 'proc'), ('التذكرة على شاشة', 'out'), ('رسالة تأكيد', 'out')])
    shot('alone-table')
    kicker('1 / 3'); wrong_then_right('alone tools 1', T['abs'], T['dec'])
    kicker('2 / 3'); wrong_then_right('alone tools 2', T['dec'], T['pat'])
    kicker('3 / 3'); wrong_then_right('alone tools 3', T['alg'], T['abs'])
    step = lambda t: page.locator('#stage .l9-pool .step', has_text=t).click()
    page.locator('#stage .l9-pool').wait_for(state='visible', timeout=6000)
    step('ادفع ثمن التذكرة'); hint('alone order')
    for i, t in enumerate(['افتح تطبيق التذاكر', 'اختر المباراة', 'اختر المقعد', 'ادفع ثمن التذكرة', 'احفظ التذكرة']):
        step(t)
        if i == 2:
            shot('alone')
    check(page.locator('#stage .l9-order .step').count() == 5, 'alone: five ordered steps expected')
    finish('alone', n)

    # ----- 14 dict -----
    nxt('dict'); n = stars()
    terms = {'problem': 'مشكلة، مسألة', 'solution': 'حلّ', 'input': 'مدخلات', 'process': 'معالجة', 'output': 'مخرجات', 'sub-problem': 'مشكلة فرعية', 'model': 'نموذج',
             'generalise': 'التعميم', 'efficiency': 'الكفاءة', 'evaluate': 'تقييم الحل', 'logical reasoning': 'الاستدلال المنطقي'}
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
        if scene() in ('metro', 'tree', 'search', 'which', 'ipo', 'alone'):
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
