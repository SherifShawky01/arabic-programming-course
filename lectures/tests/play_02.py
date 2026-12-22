"""Plays lesson 2 (Mazen's Workshop) from start to finish like a student, on a 375x812 phone, with real taps and real typing.
The practice computer (sim.js) gets the most care: names are typed and then kept the way an iPhone user keeps them
(tap the next button or the picture, no return key), folders open with two quick taps, Notepad saves with its button,
VS Code is set up with Open Folder, Live Server, Go Live and three saves from the File menu.
Run:  python tests/play_02.py   (after  python build.py 02)
Prints one line per station and a final  RESULT: PASS 02 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '02'
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
TOTAL = 16
ORDER = ['welcome', 'warm', 'race', 'hwsw', 'shop', 'power', 'os', 'mypc', 'ext', 'rename', 'path', 'names',
         'build', 'live', 'keys', 'dict', 'teach', 'finale']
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


def norm(t):
    return re.sub(r'\s+', ' ', (t or '').replace('\u2066', '').replace('\u2069', '')).strip()


def exact(text):
    return re.compile('^' + re.escape(text) + '$')


def run(page):
    stage = page.locator('#stage')
    S = '#stage '
    kb = page.keyboard
    stars = lambda: int(page.locator('#starNum').inner_text().strip())
    scene = lambda: page.locator('#stage .scene').get_attribute('id').replace('scene-', '')

    # ---------- screen checks ----------
    def no_scroll(where, notes=False):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))
        over = page.evaluate("(() => { const s = document.querySelector('#stage'); return s.scrollWidth - s.clientWidth; })()")
        check(over <= 0, '%s: the stage overflows sideways by %dpx' % (where, over))
        check('`' not in stage.inner_text(), '%s: a backtick shows on the screen' % where)
        if notes:                                   # the presenter notes are on screen too when opened
            page.locator('#btnNotes').click()
            txt = page.locator('#notes').inner_text()
            page.locator('#btnNotes').click()
            check('`' not in txt, '%s: a backtick shows in the presenter notes' % where)
        check(not errors, '%s: errors: %s' % (where, ' | '.join(errors)))

    def shot(name):
        SHOTS.mkdir(exist_ok=True)
        page.wait_for_timeout(400)
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint(where, has=None):
        """a wrong answer must show a red hint with some text (and, when given, the words `has`)"""
        loc = page.locator(S + 'p.say.no')
        try:
            loc.first.wait_for(state='visible', timeout=3000)
        except Exception:
            raise Fail(where + ': no hint after a wrong answer')
        texts = [norm(t) for t in loc.all_inner_texts()]
        check(any(len(t) > 5 for t in texts), where + ': no hint text after a wrong answer')
        if has:
            check(any(phone.says(t, has) for t in texts), '%s: the hint does not say %r: %r' % (where, has, texts))

    # ---------- taps ----------
    small = {}

    def measure(loc, what):
        """remember every control under about 32 px that his finger had to hit (layout size: a card's flip animation does not count)"""
        w, h = loc.evaluate('e => [e.offsetWidth, e.offsetHeight]')
        if w < 31.5 or h < 31.5:
            small[what] = (w, h, scene())

    def tap(loc, what=None):
        """a finger tap"""
        loc = loc.first
        try:
            loc.wait_for(state='visible', timeout=6000)
        except Exception:
            raise Fail('not on screen: %s' % (what or loc))
        loc.scroll_into_view_if_needed()
        measure(loc, what or norm(loc.inner_text())[:30])
        try:
            loc.tap(timeout=8000)
        except Exception as e:
            raise Fail('%s: cannot tap %s (%s)' % (scene(), what or loc, str(e).splitlines()[-1][:160]))

    def btn(text, scope=None, what=None):
        tap((scope or stage).get_by_role('button', name=text, exact=True), what or text)

    def btn_has(text, scope=None):
        tap((scope or stage).locator('button:visible', has_text=text), text)

    def two_taps(loc, what):
        """two quick taps on the same spot, as the station says ("بضغطتين")"""
        loc = loc.first
        loc.wait_for(state='visible', timeout=5000)
        loc.scroll_into_view_if_needed()
        measure(loc, what)
        bb = loc.bounding_box()
        x, y = bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2
        page.touchscreen.tap(x, y)
        page.wait_for_timeout(120)
        page.touchscreen.tap(x, y)
        page.wait_for_timeout(250)

    def wrong_then_right(where, wrong, right, scope=None, has=None):
        btn(wrong, scope)
        hint(where, has)
        btn(right, scope)

    def quiz(sid, key, card=None):
        """runQuiz: one question at a time; key = {part of the question: (right, wrong)}; every question gets a wrong tap first"""
        box = card or stage.locator('.q-card').first
        for _ in range(len(key)):
            box.locator('.kicker').first.wait_for(state='visible', timeout=5000)
            q = norm(box.locator('.q-text').first.inner_text())
            hit = [k for k in key if k in q]
            check(len(hit) == 1, '%s: question not in the answer key: %s' % (sid, q))
            right, wrong = key[hit[0]]
            wrong_then_right(sid, wrong, right, box)
            page.wait_for_timeout(1350)
        check('✅' in box.inner_text(), sid + ': the quiz did not finish')

    def sort(sid, key, bins):
        """sortGame: key(card text) -> bin id; the first card goes to a wrong bin first"""
        card = stage.locator('.sort-card')
        first = True
        for _ in range(20):
            t = norm(card.inner_text())
            if '✅' in t:
                break
            b = key(t)
            check(b in bins, '%s: card not in the answer key: %s' % (sid, t))
            if first:
                tap(stage.locator('button.bin.b-' + [x for x in bins if x != b][0]), 'bin')
                hint(sid)
                first = False
            tap(stage.locator('button.bin.b-' + b), 'bin')
            page.wait_for_timeout(80)
        check('✅' in card.inner_text(), sid + ': the sorting did not finish')

    def finish(sid, before):
        """the star counter repaints about 1.1 s after the award; Next must then be ready"""
        try:
            page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=7000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %s)' % (sid, stars(), before + 1))
        check('ready' in (page.locator('#next').get_attribute('class') or ''), sid + ': Next is not "ready" after the star')
        no_scroll(sid)
        print('ok  %-8s star %d/%d' % (sid, before + 1, TOTAL), flush=True)

    def wait_page(expect):
        page.wait_for_selector('#stage .scene')
        page.wait_for_timeout(450)
        check(scene() == expect, 'expected station %s, got %s' % (expect, scene()))
        want = '%02d.html' % (ORDER.index(expect) + 1)
        check(page.url.endswith(want), '%s: the address is %s, not %s' % (expect, page.url.rsplit('/', 1)[-1], want))

    def nxt(expect):
        with page.expect_navigation():
            page.locator('#next').click()
        wait_page(expect)
        no_scroll(expect + ' (on open)', notes=True)

    # =====================================================================
    # 0 welcome
    # =====================================================================
    wait_page('welcome')
    check(stars() == 0, 'stars should start at 0')
    check(page.locator('#starOf').inner_text().strip() == '/%d' % TOTAL, 'the star total is not %d' % TOTAL)
    no_scroll('welcome', notes=True)
    shot('welcome')
    with page.expect_navigation():
        btn_has('افتح الورشة')
    wait_page('warm')

    # =====================================================================
    # 1 warm
    # =====================================================================
    n = stars()
    check(stage.locator('.q-card').is_hidden(), 'warm: the questions show before he picks a station')
    tap(stage.locator('.mood').nth(5), 'favourite station')
    quiz('warm', {
        'يفهم شيئين': ('0 و 1', 'الحروف والأرقام'),
        'Algorithm': ('الخوارزمي', 'ابن سينا'),
        'مطعم': ('الواجهة الخلفية Back end', 'الواجهة الأمامية Front end'),
    })
    finish('warm', n)

    # =====================================================================
    # 2 race: the messy desktop, then the tidy one
    # =====================================================================
    nxt('race'); n = stars()
    btn_has('ابدأ السباق')
    clock0 = page.locator(S + '.timer').inner_text()
    page.wait_for_timeout(400)
    check(page.locator(S + '.timer').inner_text() != clock0, 'race: the clock does not run')
    files = stage.locator('.desk .files .fico')
    check(files.count() == 30, 'race: round 1 has %d files, not 30' % files.count())
    for i in [0, 4, 13, 22, 28, 29]:                 # files from the top, the middle and the bottom of the desktop
        f = files.nth(i)
        name = norm(f.locator('span').inner_text())
        if name == 'mmm.txt':
            continue
        tap(f, 'race file')
        view = stage.locator('.viewer')
        check(name in view.inner_text(), 'race: the viewer does not show the file he opened (%s)' % name)
        r = view.bounding_box()
        check(r['y'] >= 50 and r['y'] + r['height'] <= 812 - 60, 'race: he opened %s (file %d) but what is inside is off the screen (y=%d)' % (name, i + 1, r['y']))
    shot('race')
    tap(stage.locator('.desk .fico', has=page.locator('span', has_text=exact('mmm.txt'))), 'mmm.txt')
    check('good' in stage.locator('.viewer').get_attribute('class'), 'race: mmm.txt was not accepted')
    btn_has('الجولة 2')
    tap(stage.locator('.fico.dir', has=page.locator('span', has_text=exact('football'))), 'folder')
    tap(stage.locator('.fico', has=page.locator('span', has_text=exact('team-colors.txt'))), 'file')
    btn_has('سطح المكتب')                           # back to the desktop
    tap(stage.locator('.fico.dir', has=page.locator('span', has_text=exact('university'))), 'folder')
    tap(stage.locator('.fico', has=page.locator('span', has_text=exact('exam-dates.txt'))), 'file')
    check('ليس هذا' in stage.locator('.viewer').inner_text(), 'race: a wrong file in round 2 gives no hint')
    tap(stage.locator('.fico', has=page.locator('span', has_text=exact('lesson-02-homework.txt'))), 'file')
    stage.locator('.racebars').wait_for(state='visible', timeout=3000)
    wrong_then_right('race', 'عدد الملفات', 'الأسماء والمجلدات')
    finish('race', n)

    # =====================================================================
    # 3 hwsw: hardware or software
    # =====================================================================
    nxt('hwsw'); n = stars()
    HW = ['لوحة المفاتيح', 'الذاكرة RAM', 'الشاشة', 'القرص SSD', 'الفأرة']
    sort('hwsw', lambda t: 'hw' if any(x in t for x in HW) else 'sw', ['hw', 'sw'])
    fin = stage.locator('.film-quiz')
    wrong_then_right('hwsw', 'Chrome', 'Windows', fin)
    shot('hwsw')
    finish('hwsw', n)

    # =====================================================================
    # 4 shop: the carpenter's workshop
    # =====================================================================
    nxt('shop'); n = stars()
    check(stage.locator('.match').is_hidden(), 'shop: the matching game shows before the cards are flipped')
    for i in range(4):
        tap(stage.locator('.tile').nth(i), 'tile')
        page.wait_for_timeout(150)
    stage.locator('.match').wait_for(state='visible', timeout=3000)
    L_, R_ = stage.locator('.match-col').nth(0), stage.locator('.match-col').nth(1)
    tap(L_.locator('[data-k="0"]'), 'left'); tap(R_.locator('[data-k="1"]'), 'right')
    hint('shop', 'قرينه')
    for k in range(4):
        tap(L_.locator('[data-k="%d"]' % k), 'left'); tap(R_.locator('[data-k="%d"]' % k), 'right')
        page.wait_for_timeout(100)
    shot('shop')
    finish('shop', n)

    # =====================================================================
    # 5 power: RAM against storage
    # =====================================================================
    nxt('power'); n = stars()
    pick = lambda name: stage.locator('.picks .pick', has_text=name)
    doc = stage.locator('input.field.wide')
    btn_has('احفظ')                                  # nothing typed yet
    hint('power (save empty)', 'اكتب جملة')
    for a in ['Chrome', 'WhatsApp', 'لعبة']:         # 3 + 1 + 4 = 8 GB: the bench is full
        tap(pick(a), a)
    tap(pick('VS Code'), 'VS Code')
    hint('power (bench full)', 'امتلأت')
    tap(doc, 'document'); kb.type('أحب كرة القدم')
    check('لم يُحفظ' in stage.locator('.pc .hint.warn').inner_text(), 'power: the unsaved sentence is not marked')
    btn_has('اقطع الكهرباء')                         # the box still has the focus (iPhone): no blur needed
    hint('power (lost)', 'ضاعت')
    page.wait_for_timeout(1400)                      # the blackout animation
    btn_has('شغّل الجهاز')
    tap(doc, 'document'); kb.type('أحب كرة القدم')
    btn_has('احفظ')
    check('note.txt' in stage.locator('.cup').inner_text(), 'power: the saved file is not in the cupboard')
    shot('power')
    btn_has('اقطع الكهرباء')
    finish('power', n)
    check(stage.locator('.missions li.ok').count() == 4, 'power: not every goal is ticked')
    page.wait_for_timeout(1300)

    # =====================================================================
    # 6 os
    # =====================================================================
    nxt('os'); n = stars()
    quiz('os', {
        'الآيفون': ('iOS', 'Android'),
        'سامسونج': ('Android', 'iOS'),
        'خوادم': ('Linux', 'WhatsApp'),
        'ليس نظام تشغيل': ('Chrome', 'Windows'),
    })
    finish('os', n)

    # =====================================================================
    # 7 mypc: the practice computer, Settings and This PC
    # =====================================================================
    nxt('mypc'); n = stars()
    pc = stage.locator('.simpc')
    chrome = pc.locator('.pc-desk .fico', has_text='Chrome')
    tap(chrome, 'Chrome icon')
    check(pc.locator('.pc-desk .fico.sel').count() == 1, 'mypc: one tap did not select the icon')
    tap(pc.locator('.pc-desk .fico', has_text='Chrome'), 'Chrome icon')     # the second tap opens it
    check('Chrome' in pc.locator('.win-bar').inner_text(), 'mypc: two taps did not open Chrome')
    tap(pc.locator('.win-x'), 'window ✕')
    tap(pc.locator('.pc-bar button[aria-label="Start"]'), 'Start')
    start = pc.locator('.pc-start')
    check(start.is_visible(), 'mypc: the Start menu did not open')
    tap(start.locator('.fico', has_text='Settings'), 'Start: Settings')
    tap(pc.locator('.set-item', has_text='Apps'), 'Settings: Apps')         # a wrong door
    hint('mypc (settings)', 'ليس هنا')
    tap(pc.locator('.set-item', has_text='System'), 'Settings: System')
    tap(pc.locator('.set-item', has_text='About'), 'System: About')
    spec = pc.locator('.spec').first.inner_text()
    check('8.00 GB' in spec and 'Intel' in spec, 'mypc: the About page does not show the RAM and processor')
    shot('mypc')
    tap(pc.locator('.win-x'), 'window ✕')
    tap(pc.locator('.pc-bar button[aria-label="File Explorer"]'), 'File Explorer (taskbar)')
    tap(pc.locator('.fx-quick button[data-p="pc"]'), 'This PC')
    check('237 GB' in pc.locator('.drive').inner_text(), 'mypc: This PC does not show drive C')
    card = stage.locator('.q-card')
    card.wait_for(state='visible', timeout=3000)
    quiz('mypc', {
        'طاولة': ('8 GB', '237 GB'),
        'الدولاب': ('237 GB', '142 GB'),
        'النجّار': ('Intel Core i5', 'MAZEN-PC'),
    }, card)
    finish('mypc', n)

    # =====================================================================
    # 8 ext: file extensions
    # =====================================================================
    nxt('ext'); n = stars()
    EXT = {'.jpg': 'img', '.png': 'img', '.mp3': 'med', '.mp4': 'med', '.txt': 'doc', '.docx': 'doc', '.html': 'web'}
    sort('ext', lambda t: next((EXT[e] for e in sorted(EXT, key=len, reverse=True) if e in t), None), ['img', 'med', 'doc', 'web'])
    finish('ext', n)

    # =====================================================================
    # 9 rename: the extension trick
    # =====================================================================
    nxt('rename'); n = stars()
    big = stage.locator('button.bigfile')
    fname = stage.locator('input.fname')
    tap(big, 'the big file')
    check('hello.txt · Notepad' in stage.locator('.viewslot').inner_text(), 'rename: hello.txt did not open in Notepad')
    tap(fname, 'file name box')
    kb.press('End')
    for _ in range(4):
        kb.press('Backspace')
    kb.type('. html')                                # a slip: a space after the dot
    tap(big, 'the big file')                         # the box keeps the focus (iPhone)
    hint('rename (". html")', 'لا يعرف')
    for _ in range(6):
        kb.press('Backspace')
    kb.type('.HTML')                                 # capitals are fine for the computer
    check(fname.input_value() == 'hello.HTML', 'rename: the name box holds %r' % fname.input_value())
    check(stage.locator('.missions li.ok').count() == 2, 'rename: the rename goal did not tick')
    tap(big, 'the big file')
    check(stage.locator('.viewslot .browser h1').inner_text().strip() == 'Mazen', 'rename: the browser did not show the heading')
    shot('rename')
    quizbox = stage.locator('.film-quiz')
    quizbox.wait_for(state='visible', timeout=3000)
    wrong_then_right('rename', 'الكود تغيّر', 'لا شيء. تغيّر الامتداد فقط', quizbox)
    finish('rename', n)

    # =====================================================================
    # 10 path
    # =====================================================================
    nxt('path'); n = stars()
    exp = stage.locator('.explorer')

    def into(*names):
        for d in names:
            tap(exp.locator('.fico', has=page.locator('span', has_text=exact(d))), d)
    into('Users', 'Mazen', 'Desktop', 'mazen-code', 'images')      # the wrong folder first
    btn_has('مجلد للأعلى')
    into('site', 'about.html')
    hint('path', 'ليس هذا')
    into('index.html')
    check('C:\\Users\\Mazen\\Desktop\\mazen-code\\site\\index.html' in stage.locator('p.say.ok').inner_text(), 'path: the full address is not shown')
    into('Users', 'Mazen', 'Desktop', 'mazen-code', 'images', 'stadium.jpg')
    into('Users', 'Mazen', 'Downloads', 'movie.mp4')
    shot('path')
    finish('path', n)

    # =====================================================================
    # 11 names
    # =====================================================================
    nxt('names'); n = stars()
    GOOD = {'team-logo.png', 'stadium.jpg', 'about.html', 'lesson-02-homework.txt'}
    for k in range(8):
        fn = norm(stage.locator('.myth q.fn').inner_text())
        good = fn in GOOD
        if k == 0:                                   # the first one judged wrongly
            tap(stage.locator('.myth-f' if good else '.myth-t'), 'verdict')
            check('✗' in stage.locator('.verdict').inner_text(), 'names: a wrong verdict is not marked')
        else:
            tap(stage.locator('.myth-t' if good else '.myth-f'), 'verdict')
            check('✓' in stage.locator('.verdict').inner_text(), 'names: a right verdict is not marked (%s)' % fn)
        if k == 3:
            shot('names')
        btn('التالي', stage.locator('.myth'))
    finish('names', n)

    # =====================================================================
    # 12 build: «ابنِ ورشتك» in the practice computer (today's iPhone bug lived here)
    # =====================================================================
    nxt('build'); n = stars()
    pc = stage.locator('.simpc')
    fx = pc.locator('.fx')
    msg = stage.locator('.simlab p.say')
    steps = stage.locator('.steps.way .step')
    ticks = lambda: [('okd' in (steps.nth(i).get_attribute('class') or '')) for i in range(steps.count())]
    names = lambda: page.evaluate("""() => [...document.querySelectorAll('#stage .fx .files > .fico')]
        .map(e => e.querySelector('input') ? '[' + e.querySelector('input').value + ']' : e.querySelector('span').textContent)""")
    addr = lambda: fx.locator('.fx-addr').inner_text().strip()
    new = lambda: tap(fx.locator('.fx-new > button'), 'New')
    menu_item = lambda t: tap(fx.locator('.fx-menu button', has_text=t), 'New menu: ' + t)
    rename_btn = lambda: tap(fx.locator('button.fx-btn', has_text='Rename'), 'Rename')
    item = lambda name: fx.locator('.files > button.fico', has=page.locator('span', has_text=exact(name)))
    picture = lambda: tap(fx.locator('.files > div.fico.sel > i'), 'the picture of the file being named')

    def typed_name(where, value):
        box = fx.locator('input.fx-name')
        check(box.count() == 1, where + ': no name box')
        check(box.evaluate('e => document.activeElement === e'), where + ': the name box does not have the focus')
        kb.type(value)

    def kept(where, name):
        check(fx.locator('input.fx-name').count() == 0, where + ': the name box is still open')
        check(name in names(), '%s: the name %r was not kept (the folder shows %r)' % (where, name, names()))

    def msg_now():
        return norm(msg.inner_text()), msg.get_attribute('class') or ''

    def ticked(k, where):
        check(ticks()[:k] == [True] * k, '%s: steps ticked %r, expected the first %d' % (where, ticks(), k))
        check(not any(ticks()[k:]), '%s: later steps ticked too early %r' % (where, ticks()))

    check(steps.count() == 6 and not any(ticks()), 'build: the six steps do not start unticked')
    check('run' in steps.nth(0).get_attribute('class'), 'build: the first step is not marked as current')
    shot('build-start')
    # the Chrome icon is there to be found and closed again
    two_taps(pc.locator('.pc-desk .fico', has_text='Chrome'), 'Chrome icon')
    check('Chrome' in pc.locator('.win-bar').inner_text(), 'build: two quick taps did not open Chrome')
    tap(pc.locator('.win-x'), 'window ✕')

    # --- step 1: mazen-code, first with capitals (kept by tapping the folder picture) ---
    tap(pc.locator('.pc-bar button[aria-label="File Explorer"]'), 'File Explorer (taskbar)')
    check(addr() == 'C:\\Users\\Mazen\\Desktop', 'build: File Explorer did not open on the Desktop (%s)' % addr())
    new(); menu_item('Folder')
    typed_name('build (mazen-code)', 'Mazen-Code')
    picture()                                        # no return key: he taps the picture
    kept('build (Mazen-Code by the picture)', 'Mazen-Code')
    hint('build (capitals)', 'mazen-code')
    ticked(0, 'build (Mazen-Code)')
    shot('build-capitals')
    tap(item('Mazen-Code'), 'Mazen-Code')        # «حدّده واضغط Rename»: one tap selects
    check(addr() == 'C:\\Users\\Mazen\\Desktop', 'build: one tap on Mazen-Code opened it (%s)' % addr())
    rename_btn()
    typed_name('build (rename to mazen-code)', 'mazen-code')
    kb.press('Enter')                                # the «done» key of the iPhone keyboard
    kept('build (mazen-code by Enter)', 'mazen-code')
    ticked(1, 'build (mazen-code)')
    check('no' not in msg_now()[1], 'build: the red hint still shows after the name was fixed: %r' % msg_now()[0])

    # --- step 2: phase1, site, images (each name kept by tapping the next button, never Enter) ---
    two_taps(item('mazen-code'), 'mazen-code folder')
    check(addr().endswith('\\Desktop\\mazen-code'), 'build: two quick taps did not open mazen-code (%s)' % addr())
    new(); menu_item('Folder')
    typed_name('build (phase1)', 'phase١')           # Arabic digit from the Arabic keyboard
    new()                                            # the next button: the iPhone keeps the focus in the box
    kept('build (phase١ by New)', 'phase١')
    hint('build (Arabic digit)', 'phase1')
    menu_item('Folder')                               # the menu is open: he makes the next folder
    typed_name('build (site)', ' site ')             # extra spaces
    new()
    kept('build (site by New)', 'site')
    menu_item('Folder')
    typed_name('build (images)', 'images')
    picture()
    kept('build (images by the picture)', 'images')
    ticked(1, 'build (phase١ not fixed yet)')
    tap(item('phase١'), 'phase١')                    # select it, then Rename
    check(addr().endswith('\\mazen-code'), 'build: one tap on phase١ opened it (%s)' % addr())
    rename_btn()
    typed_name('build (rename phase1)', 'phase1')
    new()                                            # kept by tapping New
    kept('build (phase1 by New)', 'phase1')
    ticked(2, 'build (three folders)')

    # --- step 3: notes.md and bug-jar.md ---
    menu_item('Text Document')                       # the menu is still open after the tap on New
    typed_name('build (notes.md)', 'notes.md')
    new()
    kept('build (notes.md by New)', 'notes.md')
    menu_item('Text Document')
    typed_name('build (bug-jar.md)', 'bug jar.md')   # a space instead of the dash
    picture()
    kept('build (bug jar.md)', 'bug jar.md')
    hint('build (space)', 'bug-jar.md')
    tap(item('bug jar.md'), 'bug jar.md')
    rename_btn()
    typed_name('build (rename bug-jar.md)', 'bug-jar.md')
    picture()
    kept('build (bug-jar.md)', 'bug-jar.md')
    ticked(3, 'build (two files)')
    shot('build-folders')

    # --- step 4 and 5, with the first bug from the notes: renamed to .html before the code was written ---
    two_taps(item('phase1'), 'phase1 folder')
    check(addr().endswith('\\mazen-code\\phase1'), 'build: two quick taps did not open phase1 (%s)' % addr())
    new(); menu_item('Text Document')
    typed_name('build (hello.txt)', 'hello.txt')
    picture()
    kept('build (hello.txt)', 'hello.txt')
    tap(item('hello.txt'), 'hello.txt'); rename_btn()
    typed_name('build (hello.html too early)', 'hello.html')
    tap(pc.locator('.fx-addr'), 'address bar')        # a tap on plain space keeps the name too
    kept('build (hello.html too early)', 'hello.html')
    two_taps(item('hello.html'), 'hello.html')
    check(pc.locator('.browser').count() == 1, 'build: hello.html did not open in the browser')
    hint('build (no code yet)', 'hello.txt')
    tap(pc.locator('.win-x'), 'window ✕')
    check(fx.count() == 1, 'build: closing the browser did not bring File Explorer back')
    tap(item('hello.html'), 'hello.html')             # «select the file, then Rename»
    check(pc.locator('.browser').count() == 0, 'build: one tap on the file opened it again instead of selecting it')
    rename_btn()
    typed_name('build (back to hello.txt)', 'hello.txt')
    picture()
    kept('build (back to hello.txt)', 'hello.txt')
    two_taps(item('hello.txt'), 'hello.txt')
    ta = pc.locator('.npad textarea')
    check(ta.count() == 1, 'build: hello.txt did not open in Notepad')
    tap(ta, 'Notepad text')
    kb.type('<h1>Mazen</h1>')
    check('لم يُحفظ' in pc.locator('.fx-state').inner_text(), 'build: Notepad does not say "not saved"')
    tap(pc.locator('.npad button.fx-btn'), 'Notepad Save')   # the box keeps the focus: Save must read it anyway
    check('حُفظ' in pc.locator('.fx-state').inner_text(), 'build: Notepad did not save')
    ticked(4, 'build (saved)')
    shot('build-notepad')
    tap(pc.locator('.win-x'), 'window ✕')
    tap(item('hello.txt'), 'hello.txt')
    check(pc.locator('.npad').count() == 0, 'build: one tap on hello.txt opened Notepad again instead of selecting it')
    rename_btn()
    typed_name('build (hello.html)', 'hello.html')
    new()                                            # the iPhone way: no return key
    kept('build (hello.html by New)', 'hello.html')
    tap(fx.locator('.fx-new > button'), 'New')       # he closes the menu he opened
    ticked(5, 'build (renamed)')

    # --- step 6: open it ---
    two_taps(item('hello.html'), 'hello.html')
    check(pc.locator('.browser-body h1').inner_text().strip() == 'Mazen', 'build: the browser does not show the heading Mazen')
    finish('build', n)
    check(all(ticks()), 'build: not every step is ticked after the star')
    check('gold' in msg_now()[1], 'build: no closing message')
    shot('build-done')

    # his workshop stays after a reload, and its folder opens from the desktop
    page.reload(); wait_page('build')
    check(all(ticks()), 'build: the steps were lost after a reload')
    pc = stage.locator('.simpc'); fx = pc.locator('.fx')
    two_taps(pc.locator('.pc-desk .fico', has_text='mazen-code'), 'mazen-code on the desktop')
    check(addr().endswith('\\Desktop\\mazen-code'), 'build: the desktop folder did not open in File Explorer')
    check(set(['phase1', 'site', 'images', 'notes.md', 'bug-jar.md']) <= set(names()), 'build: the workshop is not all there: %r' % names())

    # «امسح الورشة» (the homework starts with it)
    btn_has('امسح الورشة')
    page.wait_for_timeout(300)
    check(scene() == 'build', 'build: wipe left the station')
    steps = stage.locator('.steps.way .step')
    check(steps.count() == 6 and not any(ticks()), 'build: wipe did not untick the steps: %r' % ticks())
    pc = stage.locator('.simpc'); fx = pc.locator('.fx')
    check(pc.locator('.pc-desk .fico', has_text='mazen-code').count() == 0, 'build: the folder is still on the desktop after wipe')
    check(stars() == n + 1 and 'ready' in page.locator('#next').get_attribute('class'), 'build: wipe took the star or Next away')
    tap(pc.locator('.pc-bar button[aria-label="File Explorer"]'), 'File Explorer (taskbar)')
    check(names() == [], 'build: the Desktop is not empty after wipe: %r' % names())
    new(); menu_item('Folder')                       # the rebuild starts fine
    typed_name('build (after wipe)', 'mazen-code')
    new()
    kept('build (after wipe)', 'mazen-code')
    ticked(1, 'build (after wipe)')
    no_scroll('build (after wipe)')
    print('ok  build    reload kept it, wipe cleared it, the rebuild starts', flush=True)

    # =====================================================================
    # 13 live: VS Code and Live Server
    # =====================================================================
    nxt('live'); n = stars()
    pc = stage.locator('.simpc')
    vsc = pc.locator('.vsc')
    goals = stage.locator('.missions li')
    gok = lambda: [('ok' in (goals.nth(i).get_attribute('class') or '')) for i in range(goals.count())]
    status = pc.locator('.vsc-status')
    preview = stage.locator('.lab > div').nth(1)
    two_taps(pc.locator('.pc-desk .fico', has_text='VS Code'), 'VS Code icon')
    check(vsc.count() == 1 and gok()[0], 'live: VS Code did not open')
    tap(vsc.locator('.vsc-menu > button', has_text='File'), 'VS Code File menu')
    tap(vsc.locator('.vsc-menu .fx-menu button', has_text='Open Folder'), 'File: Open Folder…')
    tap(vsc.locator('.vsc-welcome .vsc-file', has_text='games'), 'folder games')
    tap(vsc.locator('.vsc-welcome button.vsc-blue'), 'Select Folder')
    hint('live (wrong folder)', 'mazen-code')
    tap(vsc.locator('.vsc-welcome .vsc-file', has_text='mazen-code'), 'folder mazen-code')
    tap(vsc.locator('.vsc-welcome button.vsc-blue'), 'Select Folder')
    check(gok()[:2] == [True, True], 'live: Open Folder did not tick')
    check(vsc.locator('.vsc-side .vsc-file', has_text='hello.html').count() == 1, 'live: hello.html is not in the side bar')
    tap(vsc.locator('.vsc-act button[aria-label="Extensions"]'), 'Extensions')
    tap(vsc.locator('.vsc-ext', has_text='Prettier').locator('button'), 'Install (Prettier)')
    hint('live (wrong extension)', 'Live Server')
    tap(vsc.locator('input.vsc-q'), 'Search Extensions')
    kb.type('live server')
    check(vsc.locator('.vsc-ext').count() == 1, 'live: the search did not find Live Server alone')
    tap(vsc.locator('.vsc-ext', has_text='Live Server').locator('button'), 'Install (Live Server)')
    status.locator('button', has_text='Go Live').wait_for(state='visible', timeout=4000)
    check(gok()[2], 'live: the install did not tick')
    tap(status.locator('button', has_text='Go Live'), 'Go Live')        # before a file is open
    hint('live (Go Live too early)', 'hello.html')
    tap(vsc.locator('.vsc-act button[aria-label="Explorer"]'), 'Explorer')
    tap(vsc.locator('.vsc-side .vsc-file', has_text='hello.html'), 'hello.html')
    ed = vsc.locator('.vsc-ed textarea')
    check(ed.input_value() == '<h1>Mazen</h1>', 'live: hello.html does not hold its code')
    tap(status.locator('button', has_text='Go Live'), 'Go Live')
    check(gok()[3], 'live: Go Live did not tick')
    check('5500' in status.inner_text(), 'live: the status bar does not show the port')
    check(preview.locator('.browser-body h1').inner_text().strip() == 'Mazen', 'live: the browser does not show the page')
    shot('live-golive')

    def file_save():
        tap(vsc.locator('.vsc-menu > button', has_text='File'), 'VS Code File menu')
        tap(vsc.locator('.vsc-menu .fx-menu button', has_text='Save'), 'File: Save')

    file_save()                                      # nothing changed yet
    hint('live (nothing to save)', 'لا يوجد تغيير')
    EDITS = [(' the coder', 'Mazen the coder'), ('\n<p>My first page</p>', 'My first page'), ('\n<p>Saved three times</p>', 'Saved three times')]
    for k, (more, shows) in enumerate(EDITS):
        tap(ed, 'the code')
        if k == 0:
            kb.press('Control+End'); kb.press('Home')
            for _ in range(len('Mazen')):
                kb.press('ArrowRight')
            for _ in range(len('<h1>')):
                kb.press('ArrowRight')
        else:
            kb.press('Control+End')
        kb.type(more)
        if k == 0:
            hint('live (typed, not saved)', 'لم تحفظ')
            check('the coder' not in preview.inner_text(), 'live: the browser changed before the save')
        file_save()
        page.wait_for_timeout(150)
        check(shows in preview.inner_text(), 'live: save %d did not update the browser (%r)' % (k + 1, norm(preview.inner_text())))
        check('●' not in vsc.locator('.vsc-tab').inner_text(), 'live: the tab still shows unsaved after save %d' % (k + 1))
    check(all(gok()), 'live: not every goal is ticked: %r' % gok())
    shot('live')
    finish('live', n)

    # =====================================================================
    # 14 keys: the shortcut race, tapped on the drawn keys
    # =====================================================================
    nxt('keys'); n = stars()
    ACT = {'احفظ': 'S', 'تراجع': 'Z', 'انسخ': 'C', 'الصق': 'V', 'حدّد الكل': 'A'}
    for r in range(3):
        btn_has('ابدأ الجولة')
        for k in range(5):
            act = norm(stage.locator('.keyprompt').inner_text())
            check(act in ACT, 'keys: unknown action %r' % act)
            if r == 0 and k == 0:
                wrong = [x for x in 'SZCVA' if x != ACT[act]][0]
                tap(stage.locator('.keycap', has_text='Ctrl + ' + wrong), 'keycap')
                check(norm(stage.locator('.keyprompt').inner_text()) == act, 'keys: a wrong key moved on')
                shot('keys')
            tap(stage.locator('.keycap', has_text='Ctrl + ' + ACT[act]), 'keycap')
            page.wait_for_timeout(60)
        page.wait_for_timeout(200)
    check(stage.locator('.chip').count() == 3, 'keys: three times are not listed')
    finish('keys', n)

    # =====================================================================
    # 15 dict
    # =====================================================================
    nxt('dict'); n = stars()
    T = {'hardware': 'العتاد', 'software': 'البرمجيات', 'operating system': 'نظام التشغيل', 'processor (CPU)': 'المعالج',
         'memory (RAM)': 'الذاكرة المؤقتة', 'storage': 'التخزين', 'file': 'ملف', 'folder': 'مجلد', 'extension': 'امتداد الملف',
         'path': 'مسار', 'editor': 'محرّر الأكواد'}
    box = stage.locator('.q-card')
    for k in range(len(T)):
        box.locator('.kicker', has_text='%d / %d' % (k + 1, len(T))).wait_for(state='visible', timeout=5000)
        word = norm(box.locator('.bigen').inner_text())
        check(word in T, 'dict: unknown word %r' % word)
        if k == 0:
            other = [norm(t) for t in box.locator('button.opt').all_inner_texts() if norm(t) != T[word]][0]
            wrong_then_right('dict', other, T[word], box)
            shot('dict')
        else:
            btn(T[word], box)
    stage.locator('.terms').wait_for(state='visible', timeout=4000)
    check(stage.locator('.terms .term').count() == len(T), 'dict: the word table is incomplete')
    finish('dict', n)

    # =====================================================================
    # 16 teach
    # =====================================================================
    nxt('teach'); n = stars()
    for i in range(2):
        c = stage.locator('.teachcard').nth(i)
        tap(c.locator('.btn'), 'show the answer')
        tap(c.locator('.chk'), 'tick')
    shot('teach')
    btn('I save with Control S.')
    finish('teach', n)

    # =====================================================================
    # 17 finale
    # =====================================================================
    nxt('finale')
    check(stars() == TOTAL, 'finale: %d of %d stars' % (stars(), TOTAL))
    txt = norm(stage.inner_text())
    check('جمع %d من %d نجمة' % (TOTAL, TOTAL) in txt, 'finale: the certificate does not show all the stars')
    check('لابتوب' in txt, 'finale: the full constellation text is missing')
    check('السباق:' in txt and 'الاختصارات في' in txt, 'finale: the race and shortcut badges are missing')
    check(stage.locator('.const .st.on').count() == TOTAL, 'finale: not every star of the constellation is lit')
    shot('finale')
    print('ok  finale   %d/%d' % (stars(), TOTAL), flush=True)

    # «من البداية» goes back to page 01
    check('من البداية' in page.locator('#next').inner_text(), 'finale: Next is not «من البداية»')
    with page.expect_navigation():
        page.locator('#next').click()
    wait_page('welcome')
    check(stars() == TOTAL, 'start over lost the stars')

    # ---------- every station once in English ----------
    page.locator('#btnLang').click()
    page.wait_for_timeout(400)
    check(page.evaluate('document.documentElement.dir') == 'ltr', 'the language did not switch to English')
    seen = []
    for i, sid in enumerate(ORDER):
        if i:
            with page.expect_navigation():
                page.locator('#next').click()
            wait_page(sid)
        check(page.evaluate('document.documentElement.lang') == 'en', 'English %s: the page is not in English' % sid)
        title = norm(page.locator('#stage .sc-title, #stage .w-line').first.inner_text())
        check(re.search(r'[A-Za-z]{4,}', title), 'English %s: the title is not English (%r)' % (sid, title))
        check(len(norm(stage.inner_text())) > 60, 'English %s: the station is empty' % sid)
        no_scroll('English ' + sid)
        if sid in ('build', 'live', 'mypc'):
            shot('en-' + sid)
        seen.append(sid)
        if sid == 'race':                            # the phone's back button: one station back
            page.go_back()
            wait_page('warm')
            check(page.evaluate('document.documentElement.lang') == 'en', 'back: the page lost the language')
            with page.expect_navigation():
                page.locator('#next').click()
            wait_page('race')
    check(seen == ORDER, 'English: not every station was visited: %r' % seen)
    print('ok  English  %d stations rendered, back button returns one station' % len(seen), flush=True)

    check(not small, 'controls smaller than a finger (32 px): ' + ', '.join('%s %dx%d (%s)' % (k, v[0], v[1], v[2]) for k, v in small.items()))
    print('ok  taps     every control he tapped is at least 32 px', flush=True)
    return stars()


def main():
    if not PAGE.exists():
        print('RESULT: FAIL %s the pages are not built: run  python build.py %s' % (NN, NN))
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
            got = run(page)
        except Exception as e:
            SHOTS.mkdir(exist_ok=True)
            try:
                phone.fail_shot(page, SHOTS / ('%s-FAIL.png' % NN))
            except Exception:
                pass
            print('    detail:', str(e)[:1500])
            why = str(e) if isinstance(e, Fail) else '%s: %s' % (type(e).__name__, str(e).splitlines()[0] if str(e) else '')
            for m in errors:
                print('   ', m)
            print('    at', page.url.rsplit('/', 1)[-1])
            print('RESULT: FAIL %s %s' % (NN, why))
            return 1
        finally:
            browser.close()
    if errors:
        for e in errors:
            print('   ', e)
        print('RESULT: FAIL %s %d errors' % (NN, len(errors)))
        return 1
    if got != TOTAL:
        print('RESULT: FAIL %s %d/%d stars' % (NN, got, TOTAL))
        return 1
    print('RESULT: PASS %s %d/%d stars, 0 errors' % (NN, got, TOTAL))
    return 0


if __name__ == '__main__':
    sys.exit(main())
