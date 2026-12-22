"""Plays lesson 13 (the mock exam) from start to finish like a student, on a 375x812 phone, with real taps.
Run:  python tests/play_13.py   (after  python build.py 13)
Prints one line per station and a final  RESULT: PASS 13 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '13'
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
S = '#stage '

# ---------- the answer key: [paper version, redo version] for every task ----------
TOOLS = ['التفكيك (decomposition)', 'التعرّف على النمط (pattern recognition)', 'التجريد (abstraction)', 'الخوارزمية (algorithm)']
KEYS = {
    't1': [[TOOLS[0], TOOLS[2], TOOLS[1], TOOLS[3]], [TOOLS[1], TOOLS[3], TOOLS[0], TOOLS[2]]],
    't2': [['oval', 'box', 'box', 'dia', 'box', 'box', 'back', 'para', 'oval'], ['oval', 'box', 'dia', 'para', 'box', 'back', 'para', 'oval']],
    't3': [['START', 'INPUT speed', 'IF speed > 120 THEN', 'OUTPUT "slow down"', 'ELSE', 'OUTPUT "ok"', 'ENDIF', 'END'],
           ['START', 'INPUT battery', 'IF battery < 20 THEN', 'OUTPUT "charge"', 'ELSE', 'OUTPUT "ok"', 'ENDIF', 'END']],
    't4': [[1, 3, 4, 5, 9, 7, 16, 9, 'لا، نخرج من الحلقة', 16], [2, 4, 6, 6, 12, 8, 'لا، نخرج من الحلقة', 12]],
    't5': [dict(bad=2, wrong_fix='WHILE n > 4', fix='WHILE n <= 4', why='لأن count لا يتغيّر داخل الحلقة، فجواب سؤالها «نعم» دائماً', miss='SET count ← count - 1'),
           dict(bad=2, wrong_fix='WHILE n > 3', fix='WHILE n <= 3', why='لأن n لا يتغيّر داخل الحلقة، فجواب سؤالها «نعم» دائماً', miss='SET n ← n + 1')],
    't6': [dict(nums=[21, 14], rings=[True, False, False, False]), dict(nums=[27, 11], rings=[False, True, False, False])],
}
NAMES = {'أدوات التفكير': 't1', 'ارسم المخطط': 't2', 'اكتب الشيفرة الزائفة': 't3', 'أكمل جدول التتبّع': 't4', 'صحّح الخطأ': 't5', 'الثنائي وجدول الصواب': 't6'}
# with the wrong answers this test gives on the paper (one per task, two in tasks 2, 4 and 5), these are the marks it must get
PAPER = {'t1': (12, 16), 't2': (12, 16), 't3': (12, 16), 't4': (14, 18), 't5': (8, 16), 't6': (15, 18)}


class Fail(Exception):
    pass


def check(cond, why):
    if not cond:
        raise Fail(why)


class P:
    """the student's hands: taps, typing and looking at the screen"""
    def __init__(self, page):
        self.page = page

    def stars(self):
        return int(self.page.locator('#starNum').inner_text())

    def scene(self):
        return self.page.locator('#stage .scene').get_attribute('id').replace('scene-', '')

    def no_scroll(self, where):
        w = self.page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))

    def shot(self, name):
        if name:
            self.page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint(self, where):
        """a wrong answer must show a red hint with some text"""
        loc = self.page.locator(S + '.say.no:visible')
        loc.first.wait_for(state='visible', timeout=3000)
        check(any(len(t.strip()) > 5 for t in loc.all_inner_texts()), where + ': no hint text after a wrong answer')

    def opt_loc(self, text):
        return self.page.locator(S + '.opt:visible', has_text=re.compile('^' + re.escape(text) + '$'))

    def opt(self, text):
        o = self.opt_loc(text).first
        o.wait_for(state='visible', timeout=8000)
        o.click()

    def wrong_then_right(self, where, wrong, right):
        self.opt_loc(right).first.wait_for(state='visible', timeout=8000)
        self.opt(wrong)
        self.hint(where)
        self.opt(right)

    def wait_text(self, sel, text, timeout=8000):
        self.page.locator(S + sel, has_text=text).first.wait_for(state='visible', timeout=timeout)

    def click(self, sel, nth=0):
        self.page.locator(S + sel).nth(nth).click()

    def finish(self, sid, before):
        """the star counter repaints about 1.1 s after the award"""
        try:
            self.page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=8000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %s)' % (sid, self.stars(), before + 1))
        self.no_scroll(sid)
        print('ok  %-8s star %d' % (sid, before + 1))

    def nxt(self, expect):
        self.page.locator('#next').click()
        self.page.wait_for_timeout(350)
        check(self.scene() == expect, 'expected scene %s, got %s' % (expect, self.scene()))
        self.no_scroll(expect + ' (on open)')


# ---------- the six tasks; v = 0 on the paper, 1 in the redo ----------
def play_t1(p, v, where, shot):
    for k, right in enumerate(KEYS['t1'][v]):
        p.wait_text('.q-card .kicker', 'القصة %d / 4' % (k + 1))
        if k == 0:
            p.opt([t for t in TOOLS if t != right][1]); p.hint(where)
            p.shot(shot)
        p.opt(right)


def play_t2(p, v, where, shot):
    steps = KEYS['t2'][v]
    for k, s in enumerate(steps):
        p.wait_text('.l13-ask .kicker', '%d / %d' % (k + 1, len(steps)))
        if s == 'back':
            p.click('.l13-node[data-id="s"]'); p.hint(where + ' (the arrow back)')
            p.shot(shot)
            p.click('.l13-node[data-id="q"]')
            p.page.locator(S + '.l13-rail:not([hidden])').wait_for(state='visible', timeout=3000)
            continue
        if k == 0:
            p.click('.l13-shape[data-s="box"]'); p.hint(where)
        p.click('.l13-shape[data-s="%s"]' % s)
    p.wait_text('.l13-ask', 'المخطط كامل')
    check(p.page.locator(S + '.l13-ph').count() == 0, where + ': a symbol was left empty')


def play_t3(p, v, where, shot):
    ans = KEYS['t3'][v]
    add = lambda t: p.page.locator(S + '.l13-pool .l13-ln', has_text=re.compile('^' + re.escape(t) + '$')).first.click()
    for t in ans[:3] + [ans[5], ans[4], ans[3]] + ans[6:]:     # the two OUTPUT lines swapped: a wrong program
        add(t)
    check(p.page.locator(S + '.l13-prog .l13-ln').count() == 8, where + ': the program should have 8 lines')
    p.shot(shot)
    p.click('.l13-check'); p.hint(where)
    check(p.page.locator(S + '.l13-prog .l13-ln.l13-okd').count() == 6 and p.page.locator(S + '.l13-prog .l13-ln.l13-bad').count() == 2, where + ': the check should mark 6 green and 2 red')
    for _ in range(5):                                         # send back the first red line and everything after it
        p.click('.l13-prog .l13-ln', 3)
    for t in ans[3:]:
        add(t)
    p.click('.l13-check')
    p.page.locator(S + '.say.ok:visible').first.wait_for(state='visible', timeout=3000)
    check(p.page.locator(S + '.l13-prog .l13-ln.l13-okd').count() == 8, where + ': the right program is not all green')


def play_t4(p, v, where, shot_at):
    """fill the trace table: a value offered as a chip, or a number to type when there are no chips.
    The first chip is answered wrong once; the typed number is answered wrong once, then typed in Arabic-Indic digits."""
    done_wrong = False
    for k, want in enumerate(KEYS['t4'][v]):
        p.page.wait_for_function(
            '''() => { const a = document.querySelector("#stage .l13-ctl .l13-ask");
                      return !!a && a.children.length > 0 && !a.querySelector(".opts[data-locked]") && !a.querySelector("input[disabled]"); }''', timeout=8000)
        ask = p.page.locator(S + '.l13-ctl .l13-ask')
        chips = ask.locator('.opt')
        if chips.count():
            texts = [t.strip() for t in chips.all_inner_texts()]
            check(str(want) in texts, '%s: step %d, the value %r is not offered (%r)' % (where, k + 1, want, texts))
            if not done_wrong:
                chips.nth([i for i, t in enumerate(texts) if t != str(want)][0]).click()
                p.hint(where)
                done_wrong = True
            if shot_at == k:
                p.shot(where)
            chips.nth(texts.index(str(want))).click()
        else:
            inp = ask.locator('.l13-num')
            inp.fill(str(want + 1)); ask.locator('.l13-go').click(); p.hint(where)
            inp.fill(''.join(AR_DIGITS[int(d)] for d in str(want))); ask.locator('.l13-go').click()
    p.page.locator(S + '.l13-tt td.l13-new', has_text=re.compile('^%s$' % KEYS['t4'][v][-1])).last.wait_for(state='visible', timeout=4000)


def play_t5(p, v, where, shot):
    K = KEYS['t5'][v]
    lines = p.page.locator(S + '.l13-code.l13-hot .l13-cl')
    lines.nth(0).wait_for(state='visible', timeout=8000)
    lines.nth(0).click(); p.hint(where + ' (a line that is fine)')
    p.shot(shot)
    lines.nth(K['bad']).click()
    p.wrong_then_right(where, K['wrong_fix'], K['fix'])
    check(p.page.locator(S + '.l13-cl.l13-fixed').inner_text().strip().endswith(K['fix']), where + ': the line was not repaired')
    p.wait_text('.kicker', 'الخطأ 2 من 2')
    p.opt(K['why'])
    p.opt(K['miss'])
    p.page.locator(S + '.l13-cl.l13-fixed').wait_for(state='visible', timeout=3000)
    check(p.page.locator(S + '.l13-cl.l13-fixed').inner_text().strip().endswith(K['miss']), where + ': the missing line was not added')


def play_t6(p, v, where, shot):
    K = KEYS['t6'][v]
    for k, num in enumerate(K['nums']):
        p.wait_text('.l13-bin .kicker', 'الرقم %d من 2' % (k + 1))
        on = [b for b in (16, 8, 4, 2, 1) if num & b]
        if k == 0:                                             # first press: the smallest bulb is missing
            for b in on[:-1]:
                p.click('.l13-bulbs .bulb[aria-label="%d"]' % b)
            p.click('.l13-check'); p.hint(where)
            p.click('.l13-bulbs .bulb[aria-label="%d"]' % on[-1])
            p.shot(shot)
        else:
            for b in on:
                p.click('.l13-bulbs .bulb[aria-label="%d"]' % b)
        bits = ''.join('1' if num & b else '0' for b in (16, 8, 4, 2, 1))
        check(p.page.locator(S + '.l13-bits').inner_text().strip() == bits, '%s: the bits should read %s' % (where, bits))
        p.click('.l13-check')
        p.wait_text('.l13-bits', '%d = %s' % (num, bits))
    for r, ring in enumerate(K['rings']):
        p.wait_text('.l13-ask .q-text', 'الصف %d:' % (r + 1))
        if r == 1:
            p.shot(shot and shot + '-table')
        p.click('.l13-ring' if ring else '.l13-quiet')
    p.wait_text('.say.ok', 'حالة واحدة فقط')
    got = [t.strip() for t in p.page.locator(S + '.l13-truth .l13-res').all_inner_texts()]
    check(got == ['🔔 يرنّ' if x else '🔕 لا يرنّ' for x in K['rings']], '%s: the alarm column reads %r' % (where, got))


PLAY = {'t1': play_t1, 't2': play_t2, 't3': play_t3, 't4': play_t4, 't5': play_t5, 't6': play_t6}


def run(page):
    p = P(page)

    # ----- 0 welcome -----
    check(p.scene() == 'welcome', 'the lecture did not open on the welcome scene')
    check(p.stars() == 0, 'stars should start at 0')
    total = int(page.locator('#starOf').inner_text().replace('/', ''))
    check(total == 14, 'expected 14 star stations, the page says %d' % total)
    p.no_scroll('welcome')
    p.shot('welcome')
    page.locator(S + '.btn.big').click()
    page.wait_for_timeout(350)
    check(p.scene() == 'warm', 'the welcome button did not open the warm-up')

    # ----- 1 warm: lesson 12 -----
    n = p.stars()
    p.wrong_then_right('warm', 'الذاكرة المؤقتة (RAM)', 'ذاكرة القراءة فقط (ROM)')
    p.shot('warm')
    p.wrong_then_right('warm', 'شبكة واسعة (WAN)', 'شبكة محلية (LAN)')
    p.wrong_then_right('warm', 'اذكر مثالًا فقط', 'عرِّف: اكتب ما هي RAM')
    p.finish('warm', n)

    # ----- 2 hook: then and now -----
    p.nxt('hook'); n = p.stars()
    for i in range(4):
        p.click('.l13-now .tile', i)
    p.opt_loc('حلقة تكرار (loop) مع عدّاد (counter)').first.wait_for(state='visible', timeout=4000)
    p.shot('hook')
    p.wrong_then_right('hook', 'سطر INPUT (إدخال) واحد', 'حلقة تكرار (loop) مع عدّاد (counter)')
    p.finish('hook', n)

    # ----- 3 english: read the six questions -----
    p.nxt('english'); n = p.stars()
    right = ['أكتب اسم الأداة التي استُخدمت في كل قصة', 'أرسم الخطوات بالرموز والأسهم', 'أكتب سطور الشيفرة: كل خطوة في سطر، بالترتيب',
             'أملأ قيم المتغيّرات في الجدول، ثم أكتب ما يظهر على الشاشة', 'أجد السطر الخاطئ وأكتبه صحيحًا', 'أكتب 21 و 14 بالأصفار والآحاد، ثم أملأ جدول الصواب']
    for k, r in enumerate(right):
        p.wait_text('.l13-encard .kicker', '%d / 6' % (k + 1))
        page.locator(S + '.l13-read:visible').click()
        if k == 0:
            p.shot('english')
            p.wrong_then_right('english', 'أكتب قصة جديدة', r)
        else:
            p.opt(r)
    p.finish('english', n)
    check(page.locator(S + '.l13-cmd').count() == 6, 'english: the six question words are not listed')

    # ----- 4-9 the six tasks of the paper -----
    p.nxt('t1'); n = p.stars(); play_t1(p, 0, 't1', 't1'); p.finish('t1', n)
    p.nxt('t2'); n = p.stars(); play_t2(p, 0, 't2', 't2'); p.finish('t2', n)
    p.nxt('t3'); n = p.stars(); play_t3(p, 0, 't3', 't3'); p.finish('t3', n)
    p.nxt('t4'); n = p.stars(); play_t4(p, 0, 't4', 6); p.finish('t4', n)
    p.nxt('t5'); n = p.stars(); play_t5(p, 0, 't5', 't5'); p.finish('t5', n)
    p.nxt('t6'); n = p.stars(); play_t6(p, 0, 't6', 't6'); p.finish('t6', n)

    # ----- 10 mark: the marks, the pass question, the weak list -----
    p.nxt('mark'); n = p.stars()
    for i in range(6):
        p.click('.l13-markbtn:visible')
        page.wait_for_timeout(120)
    vals = [t.strip() for t in page.locator(S + '.l13-mk').all_inner_texts()]
    want = ['%d / %d' % PAPER[t] for t in ('t1', 't2', 't3', 't4', 't5', 't6')]
    check(vals == want, 'mark: the marks are %r, expected %r' % (vals, want))
    tot = sum(m for m, _ in PAPER.values())
    check(page.locator(S + '.l13-sum').inner_text().strip() == '%d / 100' % tot, 'mark: the total should be %d / 100' % tot)
    passed = tot >= 70
    p.shot('mark')
    p.wrong_then_right('mark', 'ليس بعد' if passed else 'نعم، نجحت ✅', 'نعم، نجحت ✅' if passed else 'ليس بعد')
    p.finish('mark', n)
    weakest = min(PAPER, key=lambda t: PAPER[t][0] / PAPER[t][1])
    first = page.locator(S + '.l13-witem.l13-top').inner_text()
    check([k for k in NAMES if k in first] and NAMES[[k for k in NAMES if k in first][0]] == weakest, 'mark: the weak list should start with %s, it starts with %r' % (weakest, first))

    # ----- 11 redo: the weakest task, a new version -----
    p.nxt('redo'); n = p.stars()
    name = page.locator(S + '.l13-tname').inner_text()
    tid = [NAMES[k] for k in NAMES if k in name]
    check(tid and tid[0] == weakest, 'redo: it should redo %s, the page says %r' % (weakest, name))
    tid = tid[0]
    PLAY[tid](p, 1, 'redo', 6 if tid == 't4' else 'redo')
    p.finish('redo', n)

    # ----- 12 alone: six quick questions -----
    p.nxt('alone'); n = p.stars()
    p.wait_text('.q-card .kicker', '1 / 6')
    p.shot('alone')
    p.wrong_then_right('alone', 'win', 'try again')
    p.wait_text('.q-card .kicker', '2 / 6'); p.opt('مرتّبة (sorted)، من الأصغر إلى الأكبر')
    p.wait_text('.q-card .kicker', '3 / 6'); p.opt('المدخلات (input)')
    for k, num in ((4, 26), (5, 2)):
        p.wait_text('.q-card .kicker', '%d / 6' % k)
        inp = page.locator(S + '.q-card .l13-num')
        if k == 4:
            inp.fill('25'); p.click('.q-card .l13-go'); p.hint('alone (typed)')
        inp.fill(''.join(AR_DIGITS[int(d)] for d in str(num))); p.click('.q-card .l13-go')
    p.wait_text('.q-card .kicker', '6 / 6'); p.opt('البحث الثنائي')
    p.finish('alone', n)

    # ----- 13 dict -----
    p.nxt('dict'); n = p.stars()
    terms = {'what is the output?': 'ما الناتج؟', 'complete the table': 'أكمل الجدول', 'draw': 'ارسم', 'correct the error': 'صحّح الخطأ', 'step by step': 'خطوة بخطوة',
             'convert to binary': 'حوِّل إلى النظام الثنائي', 'variable': 'متغيّر', 'selection': 'الاختيار', 'loop': 'حلقة تكرار', 'trace table': 'جدول التتبّع',
             'swap': 'تبديل قيمتين', 'efficiency': 'الكفاءة'}
    for k in range(len(terms)):
        p.wait_text('.kicker', '%d / %d' % (k + 1, len(terms)), timeout=5000)
        word = page.locator(S + '.bigen').inner_text().strip()
        check(word in terms, 'dict: unknown word %r' % word)
        if k == 0:
            others = [t for t in page.locator(S + '.opt').all_inner_texts() if t.strip() != terms[word]]
            p.opt(others[0].strip()); p.hint('dict')
            p.shot('dict')
        p.opt(terms[word])
    p.finish('dict', n)
    check(page.locator(S + '.term').count() == len(terms), 'dict: the table of terms is incomplete')

    # ----- 14 teach -----
    p.nxt('teach'); n = p.stars()
    for i in range(2):
        c = page.locator(S + '.teachcard').nth(i)
        c.locator('.btn').click()
        c.locator('.chk').click()
    p.shot('teach')
    page.locator(S + '.opt.ltr').nth(1).click()
    p.finish('teach', n)

    # ----- finale -----
    p.nxt('finale')
    text = page.locator('#stage').inner_text()
    check('18 سؤالاً' in text and 'من 26' in text, 'finale: the homework card must say 18 questions and out of 26')
    check('الشيفرة الزائفة (pseudocode)' in text and 'نجمع الأرقام من 1 إلى 10' in text, 'finale: the cards must restate questions 17 and 18')
    check(('%d من 100' % tot) in text, 'finale: the certificate badge should show the paper mark')
    check(p.stars() == total, 'finale: %d of %d stars' % (p.stars(), total))
    check(page.locator('#starOf').inner_text() == '/%d' % total, 'finale: star total changed')
    page.wait_for_timeout(600)
    p.shot('finale')
    p.no_scroll('finale')

    # ----- every scene once in English: render only -----
    page.locator('#btnLang').click()
    page.wait_for_timeout(300)
    check(page.evaluate('document.documentElement.dir') == 'ltr', 'the language toggle did not switch to English')
    count = 1
    p.no_scroll('finale (English)')
    while page.locator('#prev').is_visible():
        page.locator('#prev').click()
        page.wait_for_timeout(300)
        p.no_scroll(p.scene() + ' (English)')
        check(len(page.locator('#stage .sc-title, #stage .w-line').first.inner_text().strip()) > 3, p.scene() + ' (English): the scene did not render')
        if p.scene() in ('t2', 't4', 'mark', 'english'):
            p.shot('en-' + p.scene())
        count += 1
    check(p.scene() == 'welcome', 'the English walk did not reach the welcome scene')
    check(count == total + 2, 'the English walk saw %d scenes, expected %d' % (count, total + 2))
    print('ok  English walk: %d scenes rendered' % count)
    return total


def main():
    if not PAGE.exists():
        print('RESULT: FAIL %s the page is not built (%s)' % (NN, PAGE.name))
        return 1
    with sync_playwright() as pw:
        browser = getattr(pw, phone.ENGINE).launch(headless=True)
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
