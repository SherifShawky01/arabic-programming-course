"""Real play-through of lesson 6 (Mazen the Phone Doctor) on a 375x812 phone.
Plays every station with the taps a student would make: one wrong answer first where a wrong answer is possible, then the right ones.
Run:  python tests/play_06.py        (exit code 0 = PASS)
"""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '06'
ROOT = Path(__file__).resolve().parent.parent
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
TOTAL = 16
try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

errors = []
lines = []


class Fail(Exception):
    pass


def check(cond, why):
    if not cond:
        raise Fail(why)


def run(page):
    stage = page.locator('#stage')

    def stars():
        return int(page.locator('#starNum').inner_text().strip())

    def scene_id():
        return page.locator('#stage > section.scene').get_attribute('id').replace('scene-', '')

    def no_sideways(where):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: page is %dpx wide (sideways scroll)' % (where, w))
        over = page.evaluate("(() => { const s = document.querySelector('#stage'); return s.scrollWidth - s.clientWidth; })()")
        check(over <= 0, '%s: the stage overflows sideways by %dpx' % (where, over))

    def shot(name):
        SHOTS.mkdir(exist_ok=True)
        page.wait_for_timeout(750)                           # let the entrance animation finish
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint_shown(where):
        """after a wrong tap: a red hint with text must be on screen"""
        page.wait_for_timeout(150)
        h = stage.locator('p.say.no')
        check(h.count() >= 1 and h.first.inner_text().strip() != '', where + ': no hint after a wrong answer')

    def tap(text, exact=True, scope=None):
        loc = (scope or stage).get_by_role('button', name=text, exact=exact)
        check(loc.count() >= 1, 'button not found: ' + text)
        loc.first.scroll_into_view_if_needed()
        loc.first.click()

    def tap_has(text, scope=None):
        loc = (scope or stage).locator('button:visible').filter(has_text=text)
        check(loc.count() >= 1, 'button not found (contains): ' + text)
        loc.first.scroll_into_view_if_needed()
        loc.first.click()

    def type_answer(value):
        inp = stage.locator('input.l6-in:visible').last
        inp.scroll_into_view_if_needed()
        inp.fill(value)
        stage.locator('button.l6-check:visible').last.click()

    def finish(sid, before):
        """the star counter must go up by exactly one (it repaints about 1.1 s after the award)"""
        try:
            page.wait_for_function("n => document.querySelector('#starNum').textContent.trim() === String(n)", arg=before + 1, timeout=6000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter shows %s, expected %d)' % (sid, page.locator('#starNum').inner_text(), before + 1))
        no_sideways(sid)
        check(not errors, sid + ': errors: ' + ' | '.join(errors))
        lines.append('ok  %-9s star %d/%d' % (sid, before + 1, TOTAL))
        print(lines[-1], flush=True)
        page.locator('#next').click()
        page.wait_for_timeout(450)

    def quiz(key, sid, card='.q-card', shoot=False):
        """one question at a time. key = {part of the question: (right answer, a wrong answer)}; the first question gets a wrong tap first"""
        box = stage.locator(card).first
        first = True
        for _ in range(len(key)):
            q = box.locator('.q-text').first.inner_text().strip()
            hit = [k for k in key if k in q]
            check(len(hit) == 1, '%s: question not in the answer key: %s' % (sid, q))
            right, wrong = key[hit[0]]
            if first:
                if shoot:
                    shot(sid)
                tap(wrong, scope=box)
                hint_shown(sid)
                first = False
            tap(right, scope=box)
            page.wait_for_timeout(1450)
        check('✅' in box.inner_text(), sid + ': the quiz did not finish')

    def sort(key, bins, sid):
        """the sorting game. key = {part of the card: bin id}; the first card is put in a wrong bin first"""
        card = stage.locator('.sort-card').first
        first = True
        for _ in range(len(key) + 1):
            t = card.inner_text()
            if '✅' in t:
                break
            hit = [k for k in key if k in t]
            check(len(hit) == 1, '%s: card not in the answer key: %s' % (sid, t))
            b = key[hit[0]]
            if first:
                shot(sid)
                stage.locator('button.bin.b-' + [x for x in bins if x != b][0]).click()
                hint_shown(sid)
                first = False
            stage.locator('button.bin.b-' + b).click()
            page.wait_for_timeout(120)
        check('✅' in card.inner_text(), sid + ': the sorting did not finish')

    def case(box, checks, bad, sid, tease):
        """a trouble case: the bad move first (hint), a good check too early (hint), then the three checks in order"""
        tap(bad, scope=box)
        hint_shown(sid)
        if tease:
            tap(checks[1], scope=box)
            hint_shown(sid)
        for c in checks:
            tap(c, scope=box)
            page.wait_for_timeout(120)

    # ---------- 0 welcome ----------
    check(scene_id() == 'welcome', 'the lecture did not open on the welcome screen')
    check(page.locator('#starOf').inner_text().strip() == '/%d' % TOTAL, 'the star total is not %d' % TOTAL)
    no_sideways('welcome')
    shot('welcome')
    tap_has('افتح العيادة')
    page.wait_for_timeout(450)

    # ---------- 1 warm ----------
    n = stars(); check(scene_id() == 'warm', 'expected warm')
    quiz({
        'صبّ الماء': ('لأنه ينفّذ الكلام حرفياً ولا يخمّن', 'لأن الروبوت معطّل'),
        'قسّمت مهمة كبيرة': ('التفكيك (decomposition)', 'النمط (pattern)'),
        'في أيّ شكل نكتب السؤال': ('المعيّن ◇', 'المستطيل ▭'),
    }, 'warm', shoot=True)
    finish('warm', n)

    # ---------- 2 doctor ----------
    n = stars(); check(scene_id() == 'doctor', 'expected doctor')
    CUST = [
        (5, 'أعد تشغيل الجوال (restart)، ثم أزِل (uninstall) الألعاب التي لا تلعبها', 'اشترِ جوالاً جديداً'),
        (3, 'ألغِ الوضع الصامت وارفع مستوى الصوت', 'أزِل تطبيق الواتساب'),
        (3, 'حدّث التطبيق (update) من المتجر', 'أزِل كل التطبيقات'),
    ]
    for i, (need, fix, wrong) in enumerate(CUST):
        stage.locator('button.l6-suggest').click()          # guessing before asking
        hint_shown('doctor (early guess)')
        check(stage.locator('.l6-fix .opt').count() == 0, 'doctor: the fixes opened before he asked enough')
        for k in range(need):
            stage.locator('.l6-qs button.step:not(.okd)').first.click()
            page.wait_for_timeout(100)
            if i == 0 and k == 2:
                shot('doctor')
        check(stage.locator('.l6-qs .l6-qa').count() == need, 'doctor: the answers did not show')
        stage.locator('button.l6-suggest').click()
        tap(wrong, scope=stage.locator('.l6-fix'))
        hint_shown('doctor (wrong fix)')
        tap(fix, scope=stage.locator('.l6-fix'))
        if i < 2:
            stage.locator('button.l6-next').click()
            page.wait_for_timeout(200)
    finish('doctor', n)

    # ---------- 3 families ----------
    n = stars(); check(scene_id() == 'families', 'expected families')
    sort({'Windows': 'l6sys', 'Android': 'l6sys', 'iOS': 'l6sys', 'تعريف الطابعة': 'l6sys', 'تعريف سمّاعة الرأس': 'l6sys', 'تنظيف القرص': 'l6sys',
          'Chrome': 'l6app', 'Word': 'l6app', 'واتساب': 'l6app', 'لعبة كرة قدم': 'l6app', 'يوتيوب': 'l6app', 'سناب شات': 'l6app'}, ['l6sys', 'l6app'], 'families')
    finish('families', n)

    # ---------- 4 driver ----------
    n = stars(); check(scene_id() == 'driver', 'expected driver')
    stage.locator('button.l6-print').click()                 # no driver yet: it cannot print
    hint_shown('driver')
    shot('driver')
    stage.locator('button.l6-inst').click()
    page.wait_for_selector('#stage .l6-link.on', timeout=5000)
    stage.locator('button.l6-print').click()
    tap('يزيد سرعة الإنترنت')
    hint_shown('driver (question)')
    tap('يجعل النظام يفهم قطعة عتاد')
    finish('driver', n)

    # ---------- 5 store ----------
    n = stars(); check(scene_id() == 'store', 'expected store')
    stage.locator('button.l6-act[data-act=uninstall]').click()   # nothing is installed yet
    hint_shown('store')
    shot('store')
    for act in ['install', 'update', 'uninstall']:
        stage.locator('button.l6-act[data-act=%s]' % act).click()
        page.wait_for_selector('#stage button.l6-act.okd[data-act=%s]' % act, timeout=5000)
    type_answer('remove')
    hint_shown('store (typed)')
    type_answer(' UnInstall ')
    finish('store', n)

    # ---------- 6 licence ----------
    n = stars(); check(scene_id() == 'licence', 'expected licence')
    sort({'Windows': 'l6paid', '250': 'l6paid', 'Chrome': 'l6free', 'VS Code': 'l6open', 'Linux': 'l6open', 'Firefox': 'l6open', '30': 'l6trial'},
         ['l6paid', 'l6free', 'l6trial', 'l6open'], 'licence')
    tap('تدفع ثمنه كل شهر')
    hint_shown('licence (question)')
    tap('كوده متاح للجميع')
    finish('licence', n)

    # ---------- 7 devices ----------
    n = stars(); check(scene_id() == 'devices', 'expected devices')
    sort({'keyboard': 'l6in', 'mouse': 'l6in', 'microphone': 'l6in', 'camera': 'l6in', '(screen)': 'l6out', 'speaker': 'l6out', 'printer': 'l6out',
          'hard disk': 'l6st', 'USB stick': 'l6st', 'touch screen': 'l6both'}, ['l6in', 'l6out', 'l6both', 'l6st'], 'devices')
    finish('devices', n)

    # ---------- 8 ports ----------
    n = stars(); check(scene_id() == 'ports', 'expected ports')
    PORT = {'فأرة': 'usb', 'تلفاز': 'hdmi', 'فلاشة': 'usb', 'جهاز عرض': 'hdmi', 'لوحة مفاتيح': 'usb'}
    card = stage.locator('.l6-plug')
    for i in range(5):
        t = card.inner_text()
        hit = [k for k in PORT if k in t]
        check(len(hit) == 1, 'ports: card not in the answer key: ' + t)
        p = PORT[hit[0]]
        if i == 0:
            shot('ports')
            stage.locator('button.l6-port[data-port=%s]' % ('hdmi' if p == 'usb' else 'usb')).click()
            hint_shown('ports')
        stage.locator('button.l6-port[data-port=%s]' % p).click()
        page.wait_for_timeout(120)
    type_answer('usb')
    hint_shown('ports (typed)')
    type_answer('hdmi')
    finish('ports', n)

    # ---------- 9 six ----------
    n = stars(); check(scene_id() == 'six', 'expected six')
    SIX = ['سمِّ المشكلة بالضبط: ماذا يحدث؟', 'اسأل: ما الذي تغيّر؟', 'جرّب أبسط شيء أولاً', 'غيّر شيئاً واحداً في كل مرة', 'ابحث عن نص رسالة الخطأ بالضبط', 'اكتب ما الذي حلّ المشكلة']
    more = stage.locator('button.l6-more')
    for i in range(6):
        more.click()
        page.wait_for_timeout(150)
    check(stage.locator('.l6-six .step').count() == 6, 'six: the six steps were not revealed')
    shot('six')
    more.click()                                             # now from memory
    pool = stage.locator('.l6-pool')
    tap(SIX[3], scope=pool)                                  # out of order
    hint_shown('six')
    for s in SIX:
        tap(s, scope=pool)
        page.wait_for_timeout(120)
    shot('six-order')
    type_answer('5')
    hint_shown('six (typed)')
    type_answer('٦')                                         # Arabic-Indic digit
    finish('six', n)

    # ---------- 10 search ----------
    n = stars(); check(scene_id() == 'search', 'expected search')
    tap('أغلقها وأنساها')
    hint_shown('search')
    tap('أبحث عن نص الرسالة بالضبط')
    stage.locator('button.l6-go').click()
    page.wait_for_selector('#stage .l6-hit', timeout=3000)
    shot('search')
    page.wait_for_timeout(1200)
    tap('الإنترنت مقطوع')
    hint_shown('search (meaning)')
    tap('برنامج تعريف الطابعة (driver) غير متاح: أثبّته من جديد')
    finish('search', n)

    # ---------- 11 cases ----------
    n = stars(); check(scene_id() == 'cases', 'expected cases')
    CASES = {
        'الطابعة لا تطبع': (['هل هي مضاءة؟ وهل تظهر رسالة؟', 'ما الذي تغيّر منذ آخر مرة طبعت؟', 'أتأكد من الكابل والورق'], 'أشتري طابعة جديدة'),
        'لا يوجد إنترنت': (['كل المواقع لا تفتح أم موقع واحد؟', 'ما الذي تغيّر؟ هل انتهت الباقة؟', 'أعيد تشغيل الراوتر (restart)'], 'أغيّر خمسة إعدادات معاً'),
        'برنامج متجمّد': (['برنامج واحد متجمّد أم الجهاز كله؟', 'ما الذي تغيّر؟ ماذا فعلت قبل أن يتجمّد؟', 'أغلق البرنامج وأفتحه من جديد'], 'أزيل كل البرامج من الجهاز'),
        'الحاسوب بطيء': (['بطيء دائماً أم مع برنامج معيّن؟', 'ما الذي تغيّر؟ هل ثبّتّ برنامجاً جديداً؟', 'أعيد تشغيل الحاسوب (restart)'], 'أشتري حاسوباً جديداً'),
        'لا يوجد صوت': (['لا صوت في كل شيء أم في برنامج واحد؟', 'ما الذي تغيّر؟ هل وصّلت سمّاعة جديدة؟', 'أتأكد من مستوى الصوت وكابل السمّاعة'], 'أغيّر خمسة أشياء معاً'),
    }
    box = stage.locator('.l6-case').first
    for i in range(5):
        page.wait_for_function("k => document.querySelector('#stage section > .kicker').textContent.trim().startsWith(k + ' /')", arg=str(i + 1), timeout=5000)
        page.wait_for_timeout(250)
        t = box.locator('.q-text').inner_text()
        hit = [k for k in CASES if k in t]
        check(len(hit) == 1, 'cases: case not in the answer key: ' + t)
        if i == 0:
            shot('cases')
        case(box, CASES[hit[0]][0], CASES[hit[0]][1], 'cases', tease=(i == 0))
    finish('cases', n)

    # ---------- 12 myphone ----------
    n = stars(); check(scene_id() == 'myphone', 'expected myphone')
    for i in range(3):
        stage.locator('.l6-ticks button.chk').nth(i).click()
    shot('myphone')
    tap('نظام التشغيل')
    hint_shown('myphone')
    tap('تطبيق كبير لا أستخدمه')
    finish('myphone', n)

    # ---------- 13 about ----------
    n = stars(); check(scene_id() == 'about', 'expected about')
    win = stage.locator('.l6-win')
    tap_has('Apps', scope=win)                               # the wrong door
    hint_shown('about (menu)')
    tap_has('System', scope=win)
    tap_has('Sound', scope=win)
    hint_shown('about (menu 2)')
    tap_has('About', scope=win)
    KIND = {'Processor': 'hw', 'Installed RAM': 'hw', 'Storage': 'hw', 'Edition': 'sw', 'Version': 'sw'}
    for i in range(5):
        name = win.locator('.l6-spec.cur b').inner_text().strip()
        check(name in KIND, 'about: line not in the answer key: ' + name)
        k = KIND[name]
        if i == 0:
            shot('about')
            stage.locator('button.l6-kind[data-kind=%s]' % ('sw' if k == 'hw' else 'hw')).click()
            hint_shown('about')
        stage.locator('button.l6-kind[data-kind=%s]' % k).click()
        page.wait_for_timeout(150)
    finish('about', n)

    # ---------- 14 alone ----------
    n = stars(); check(scene_id() == 'alone', 'expected alone')
    S, A = 'برمجيات النظام (system software)', 'البرمجيات التطبيقية (application software)'
    I, O, T = 'جهاز إدخال (input device)', 'جهاز إخراج (output device)', 'تخزين'
    quiz({'macOS': (S, A), 'Excel': (A, S), 'تيليجرام': (A, S), 'تعريف الفأرة': (S, A), 'Safari': (A, S),
          'scanner': (I, O), 'game controller': (I, T), 'Bluetooth speaker': (O, I), 'headphones': (O, I), 'memory card': (T, 'إدخال وإخراج معاً')}, 'alone', shoot=True)
    fault = stage.locator('.l6-case').first
    fault.scroll_into_view_if_needed()
    case(fault, ['ماذا يحدث بالضبط؟ هل تظهر رسالة؟', 'ما الذي تغيّر؟ هل كان يعمل أمس؟', 'أطفئ التلفاز وأشغّله (restart)'], 'أشتري تلفازاً جديداً', 'alone', tease=True)
    shot('alone-fault')
    finish('alone', n)

    # ---------- 15 dict ----------
    n = stars(); check(scene_id() == 'dict', 'expected dict')
    D = {'system software': 'برمجيات النظام', 'application software': 'البرمجيات التطبيقية', 'driver': 'برنامج تعريف', 'install': 'تثبيت', 'uninstall': 'إزالة',
         'update': 'تحديث', 'licence': 'رخصة الاستخدام', 'open source': 'مفتوح المصدر', 'freeware': 'برنامج مجاني', 'input device': 'جهاز إدخال',
         'output device': 'جهاز إخراج', 'peripheral': 'جهاز طرفي', 'port': 'منفذ توصيل', 'troubleshooting': 'تشخيص الأعطال وحلّها', 'restart': 'إعادة التشغيل'}
    box = stage.locator('.q-card').first
    for i in range(len(D)):
        word = box.locator('.bigen').inner_text().strip()
        check(word in D, 'dict: word not in the answer key: ' + word)
        if i == 0:
            shot('dict')
            others = [b for b in box.locator('button.opt').all_inner_texts() if b.strip() != D[word]]
            tap(others[0].strip(), scope=box)
            hint_shown('dict')
        tap(D[word], scope=box)
        page.wait_for_timeout(1450)
    check(stage.locator('.terms .term').count() == len(D), 'dict: the word table did not show')
    finish('dict', n)

    # ---------- 16 teach ----------
    n = stars(); check(scene_id() == 'teach', 'expected teach')
    for b in stage.locator('.teachcard button.btn').all():
        b.click()
    for b in stage.locator('.teachcard button.chk').all():
        b.scroll_into_view_if_needed()
        b.click()
    shot('teach')
    sent = stage.get_by_role('button', name='I restart the phone first.', exact=True)
    sent.scroll_into_view_if_needed()
    sent.click()
    finish('teach', n)

    # ---------- finale ----------
    check(scene_id() == 'finale', 'expected finale')
    got = page.locator('#starNum').inner_text().strip() + page.locator('#starOf').inner_text().strip()
    check(got == '%d/%d' % (TOTAL, TOTAL), 'not all stars: ' + got)
    txt = stage.inner_text()
    check('15 سؤالاً' in txt and 'من 21' in txt, 'finale: the homework card must say 15 questions and out of 21')
    check('جمع %d من %d نجمة' % (TOTAL, TOTAL) in txt, 'finale: the certificate does not show all the stars')
    no_sideways('finale')
    shot('finale')
    stage.evaluate('s => { s.scrollTop = s.scrollHeight * .45; }')
    page.wait_for_timeout(200)
    shot('finale-homework')
    lines.append('ok  finale    %s' % got)
    print(lines[-1], flush=True)

    # ---------- English: every scene renders ----------
    page.locator('#next').click()                            # "start over" goes back to the welcome screen
    page.wait_for_timeout(400)
    check(scene_id() == 'welcome', 'start over did not return to the welcome screen')
    page.locator('#btnLang').click()
    page.wait_for_timeout(300)
    check(page.evaluate('document.documentElement.dir') == 'ltr', 'the language did not switch to English')
    seen = []
    for i in range(TOTAL + 2):
        sid = scene_id()
        seen.append(sid)
        check(len(stage.inner_text().strip()) > 40, 'English: scene %s is empty' % sid)
        check(re.search(r'[A-Za-z]{4,}', page.locator('.sc-title, .w-line').first.inner_text()) is not None, 'English: the title of %s is not in English' % sid)
        no_sideways('English ' + sid)
        check(not errors, 'English %s: errors: %s' % (sid, ' | '.join(errors)))
        if sid in ('doctor', 'store', 'about'):
            shot('en-' + sid)
        if i < TOTAL + 1:
            page.locator('#next').click()
            page.wait_for_timeout(350)
    check(len(set(seen)) == TOTAL + 2 and seen[-1] == 'finale', 'English: not every scene was visited: ' + ', '.join(seen))
    lines.append('ok  english   %d scenes rendered' % len(seen))
    print(lines[-1], flush=True)
    return got


def main():
    check(PAGE.exists(), 'missing %s: run  python build.py %s  first' % (PAGE, NN))
    with sync_playwright() as p:
        browser = getattr(p, phone.ENGINE).launch(headless=True)
        ctx = browser.new_context(viewport={'width': 375, 'height': 812}, is_mobile=True, has_touch=True)
        ctx.add_init_script(phone.IPHONE_FOCUS)   # taps keep the focus like on an iPhone
        page = ctx.new_page()
        page.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
        page.on('console', lambda m: errors.append('console: ' + m.text) if m.type == 'error' and not phone.artifact(m.text) else None)
        page.goto(PAGE.as_uri())
        page.wait_for_selector('#stage > section.scene')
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
    try:
        code = main()
    except Fail as e:
        print('RESULT: FAIL %s %s' % (NN, e))
        code = 1
    sys.exit(code)
