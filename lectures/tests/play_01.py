"""Real play-through of lesson 1 (Mazen's Code Journey) on a 375x812 phone, through the website pages (one page per station).
Plays every station with the taps a student would make: a beginner's slip first where one is possible, then the right moves.
Typed boxes are committed by tapping the next control (not Enter), and IPHONE_FOCUS keeps the focus in the box the way an iPhone does.
Run:  python build.py First   then   python tests/play_01.py        (exit code 0 = PASS)
"""
import re
import sys
import traceback
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '01'
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
TOTAL = 16
SCENES = ['welcome', 'mood', 'everywhere', 'computer', 'binary', 'magic', 'khwarizmi', 'tea', 'maze', 'lab', 'journey',
          'restaurant', 'trio', 'persona', 'dream', 'myths', 'bugs', 'road', 'quiz', 'finale']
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


# every visible control in the station that is too small to hit with a thumb. Left out: the unstyled "Add to cart" button
# (it is meant to look like a bare browser button until CSS is switched on) and the page drawn from the code he types
SMALL = r"""() => [...document.querySelectorAll('#stage button, #stage input, #stage textarea, #stage a')].filter(e => {
  const r = e.getBoundingClientRect();
  if (!r.width || !r.height || getComputedStyle(e).visibility === 'hidden') return false;
  if (e.matches('.shop:not(.css-on) .buy, .browser-body *')) return false;
  return r.width < 28 || r.height < 28;
}).map(e => { const r = e.getBoundingClientRect(); return `${e.tagName.toLowerCase()}.${e.className} ${Math.round(r.width)}x${Math.round(r.height)}`; })"""
# anything in the station that sticks out of the phone screen sideways (cut off, even when a box hides the scroll)
OUTSIDE = r"""() => [...document.querySelectorAll('#stage *')].filter(e => {
  const r = e.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && (r.right > innerWidth + 2 || r.left < -2) && getComputedStyle(e).visibility !== 'hidden';
}).slice(0, 3).map(e => { const r = e.getBoundingClientRect(); return `${e.tagName.toLowerCase()}.${e.className} ${Math.round(r.left)}..${Math.round(r.right)}`; })"""
# presenter notes are plain text in a right-to-left list: code must sit inside the isolate marks, or it shows backwards
NOTES = r"""() => [...document.querySelectorAll('#notes li')].map(li => li.textContent)
  .filter(t => t.includes('`') || /[<>]|="/.test(t.replace(/⁦[^⁩]*⁩/g, '')))"""


def run(page):
    stage = page.locator('#stage')

    def stars():
        return int(page.locator('#starNum').inner_text().strip())

    def scene_id():
        return page.locator('#stage > section.scene').get_attribute('id').replace('scene-', '')

    def ready():
        return 'ready' in (page.locator('#next').get_attribute('class') or '')

    def screen_ok(where, notes=False):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: page is %dpx wide (sideways scroll)' % (where, w))
        over = page.evaluate("(() => { const s = document.querySelector('#stage'); return s.scrollWidth - s.clientWidth; })()")
        check(over <= 0, '%s: the stage overflows sideways by %dpx' % (where, over))
        out = page.evaluate(OUTSIDE)
        check(not out, '%s: cut off at the screen edge: %s' % (where, out))
        check('`' not in stage.inner_text(), '%s: a backtick shows on the screen' % where)
        small = page.evaluate(SMALL)
        check(not small, '%s: tap targets smaller than 28px: %s' % (where, small))
        check(not errors, where + ': errors: ' + ' | '.join(errors))
        if notes:
            page.locator('#btnNotes').click()
            bad = page.evaluate(NOTES)
            page.locator('#btnNotes').click()
            check(not bad, '%s: a presenter note has code outside the isolate marks: %r' % (where, bad[:2]))

    def arrive(expect, notes=True):
        """a tap on Next (or on a station button) loads another page: wait for it"""
        n = SCENES.index(expect) + 1
        try:
            page.wait_for_url(re.compile(r'/%02d\.html$' % n), timeout=8000)
            page.wait_for_selector('#stage > section.scene', timeout=8000)
        except Exception:
            raise Fail('expected page %02d (%s), but the browser is on %s' % (n, expect, page.url.rsplit('/', 1)[-1]))
        page.wait_for_timeout(350)
        check(scene_id() == expect, 'page %02d shows %s, expected %s' % (n, scene_id(), expect))
        screen_ok(expect + ' (on open)', notes)

    def nxt(expect, notes=True):
        page.locator('#next').click()
        arrive(expect, notes)

    def opened(sid):
        """a star station that is not done yet: Next must not be 'ready'"""
        check(not ready(), sid + ': Next is "ready" before the star was earned')
        return stars()

    def shot(name):
        SHOTS.mkdir(exist_ok=True)
        page.wait_for_timeout(700)                           # let the entrance animation finish
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))   # the viewport = the phone screen

    def hint_shown(where, has=None):
        """after a wrong move: a red hint with text must be on screen"""
        page.wait_for_timeout(150)
        h = stage.locator('p.say.no:visible')
        check(h.count() >= 1 and h.first.inner_text().strip() != '', where + ': no hint after a wrong move')
        if has:
            check(has in h.first.inner_text(), '%s: the hint does not say %r: %s' % (where, has, h.first.inner_text()))

    def say_text():
        return ' '.join(t.strip() for t in stage.locator('p.say:visible').all_inner_texts())

    def tap(text, scope=None):
        loc = (scope or stage).get_by_role('button', name=text, exact=True)
        check(loc.count() >= 1, 'button not found: ' + text)
        loc.first.scroll_into_view_if_needed()
        loc.first.click()

    def tap_has(text, scope=None):
        loc = (scope or stage).locator('button:visible').filter(has_text=text)
        check(loc.count() >= 1, 'button not found (contains): ' + text)
        loc.first.scroll_into_view_if_needed()
        loc.first.click()

    def finish(sid, before, timeout=6000):
        """the star counter must go up by exactly one (it repaints about 1.1 s after the award), then Next is ready"""
        try:
            page.wait_for_function("n => document.querySelector('#starNum').textContent.trim() === String(n)", arg=before + 1, timeout=timeout)
        except Exception:
            raise Fail('%s: the star was not awarded (counter shows %s, expected %d)' % (sid, page.locator('#starNum').inner_text(), before + 1))
        check(ready(), sid + ': Next is not "ready" after the star')
        screen_ok(sid)
        print('ok  %-11s star %d/%d' % (sid, before + 1, TOTAL), flush=True)

    # ---------- 01 welcome ----------
    check(scene_id() == 'welcome', 'the lecture did not open on the welcome screen')
    check(page.locator('#starOf').inner_text().strip() == '/%d' % TOTAL, 'the star total is not %d' % TOTAL)
    check('16 نجمة' in stage.inner_text(), 'welcome: it does not promise 16 stars')
    screen_ok('welcome', notes=True)
    shot('welcome')
    tap_has('ابدأ الرحلة')
    arrive('mood')

    # ---------- 02 mood ----------
    n = opened('mood')
    stage.locator('button.mood').nth(1).click()              # 😕 unsure: the finale compares with this
    check(stage.locator('.promises').is_visible(), 'mood: the three promises did not show')
    check('طبيعي' in say_text(), 'mood: no kind answer to "unsure"')
    shot('mood')
    finish('mood', n)

    # ---------- 03 everywhere ----------
    nxt('everywhere')
    n = opened('everywhere')
    tiles = stage.locator('button.tile')
    check(tiles.count() == 12, 'everywhere: expected 12 tiles')
    tiles.nth(0).click()
    page.wait_for_timeout(250)
    tiles.nth(0).click()                                     # he flips it back to see the front again
    page.wait_for_timeout(300)
    for i in (0, 3, 7):
        tiles.nth(i).scroll_into_view_if_needed()
        tiles.nth(i).click()
        page.wait_for_timeout(300)
    check('3' in say_text(), 'everywhere: the message does not count 3 things: ' + say_text())
    shot('everywhere')
    finish('everywhere', n)

    # ---------- 04 computer ----------
    nxt('computer')
    n = opened('computer')
    PART = {'لوحة المفاتيح': 'in', 'الميكروفون': 'in', 'الكاميرا': 'in', 'المعالج': 'proc', 'القرص': 'store',
            'الشاشة': 'out', 'السماعة': 'out', 'الطابعة': 'out', 'شاشة اللمس': 'in'}
    card = stage.locator('.sort-card')
    for i in range(len(PART)):
        t = card.inner_text()
        hit = [k for k in PART if k in t]
        check(len(hit) == 1, 'computer: card not in the answer key: ' + t)
        b = PART[hit[0]]
        if i == 0:
            shot('computer')
            stage.locator('button.bin.b-' + ('store' if b != 'store' else 'out')).click()
            hint_shown('computer', 'فكّر')
        stage.locator('button.bin.b-' + b).click()
        page.wait_for_timeout(150)
    check('✅' in card.inner_text(), 'computer: the sorting did not finish')
    check('ذكي' in say_text(), 'computer: the touchscreen (input and output) was not praised')
    finish('computer', n)

    # ---------- 05 binary ----------
    nxt('binary')
    n = opened('binary')
    total = stage.locator('.bin-total')
    mission = stage.locator('.mission')

    def bulb(v):
        stage.locator('button.bulb[aria-label="%d"]' % v).click()
        page.wait_for_timeout(120)

    def mission_is(k):
        try:
            page.wait_for_function("k => document.querySelector('#stage .mission').textContent.includes(k)", arg=k, timeout=3000)
        except Exception:
            raise Fail('binary: the mission did not move on to %r: %s' % (k, mission.inner_text()))

    check('5' in mission.inner_text(), 'binary: the first mission is not 5')
    bulb(2)                                                  # the wrong bulb first
    check(total.inner_text().strip() == '000010 = 2', 'binary: the total does not follow the bulbs: ' + total.inner_text())
    bulb(2)                                                  # and off again
    for v in (4, 1):                                         # 5 = 4 + 1
        bulb(v)
    mission_is('المهمة 2')
    shot('binary')
    for v in (1, 8):                                         # 12 = 8 + 4
        bulb(v)
    mission_is('المهمة 3')
    for v in (4, 16, 1):                                     # 25 = 16 + 8 + 1
        bulb(v)
    mission_is('مهمة حرّة')
    name = stage.locator('#bin-name')                        # "this is how a computer sees your name": any name, Arabic digits too
    name.scroll_into_view_if_needed()
    name.click()
    page.keyboard.press('Control+A')
    page.keyboard.type('سارة ٣')
    chars = stage.locator('.bits .bit-ch')
    check(chars.count() == 5, 'binary: the name box did not draw 5 letters (the space is skipped): %d' % chars.count())
    check(chars.nth(4).locator('.bit-row').count() == 2, 'binary: an Arabic digit should take 2 bytes')
    finish('binary', n)

    # ---------- 06 magic ----------
    nxt('magic')
    n = opened('magic')
    tap('اخترت رقمي ✓')
    for _ in range(5):                                       # a beginner's slip: "no" on every card
        tap('لا')
        page.wait_for_timeout(120)
    check('🤔' in stage.locator('.magic').inner_text(), 'magic: "no" on every card did not get an explanation')
    tap('من جديد')
    tap('اخترت رقمي ✓')
    NUM = 13                                                 # he thinks of 13 and answers each card honestly
    for k in range(5):
        nums = [x.strip() for x in stage.locator('.magic-grid span').all_inner_texts()]
        check(len(nums) == 16, 'magic: card %d does not show 16 numbers' % (k + 1))
        if k == 2:
            shot('magic')
        tap('نعم' if str(NUM) in nums else 'لا')
        page.wait_for_timeout(120)
    how = stage.locator('button:visible').filter(has_text='كيف عرفت')   # it shows when the number stops rolling
    try:
        how.wait_for(timeout=8000)
    except Exception:
        raise Fail('magic: the number never stopped rolling')
    check(stage.locator('.magic-num').inner_text().strip() == str(NUM), 'magic: the magician did not find 13: ' + stage.locator('.magic-num').inner_text())
    how.click()
    check('8 + 4 + 1 = 13' in stage.locator('.bin-total').inner_text(), 'magic: the explanation does not add up to 13')
    finish('magic', n)

    # ---------- 07 khwarizmi ----------
    nxt('khwarizmi')
    n = opened('khwarizmi')
    cont = stage.get_by_role('button', name='أكمل القصة', exact=True)
    for i in range(4):
        cont.click()
        page.wait_for_timeout(1800 if i == 1 else 400)      # beat 3 turns the name into "Algorithm"
    check(not cont.is_visible(), 'khwarizmi: the story button is still there after the last beat')
    quiz = stage.locator('.film-quiz')
    check(quiz.is_visible(), 'khwarizmi: the question did not appear after the story')
    quiz.scroll_into_view_if_needed()
    tap('لغة برمجة', scope=quiz)
    hint_shown('khwarizmi')
    shot('khwarizmi')
    tap('خطوات مرتّبة لحل مشكلة', scope=quiz)
    finish('khwarizmi', n)

    # ---------- 08 tea ----------
    nxt('tea')
    n = opened('tea')
    STEP = {'water': 'ضع الماء في الغلاية', 'on': 'شغّل الغلاية', 'wait': 'انتظر حتى يغلي الماء',
            'bag': 'ضع كيس الشاي في الكوب', 'pour': 'صبّ الماء في الكوب', 'serve': 'قدّم الشاي للضيف'}
    pool = stage.locator('.tea .panel').first
    runb = stage.get_by_role('button', name='▶ شغّل البرنامج', exact=True)
    check(runb.is_disabled(), 'tea: Run works before all the steps are in the program')
    for s in ['on', 'water', 'wait', 'bag', 'pour', 'serve']:   # the kettle switched on before the water
        tap(STEP[s], scope=pool)
    check(runb.is_enabled(), 'tea: Run stays off with all six steps in the program')
    shot('tea')
    runb.click()
    page.wait_for_selector('#stage p.say.no', timeout=8000)
    check('احترقت' in stage.locator('.bubble').inner_text(), 'tea: the robot did not burn the empty kettle')
    tap('مسح')
    for s in ['water', 'on', 'wait', 'bag', 'pour', 'serve']:
        tap(STEP[s], scope=pool)
    runb.click()
    finish('tea', n, timeout=16000)

    # ---------- 09 maze ----------
    nxt('maze')
    n = opened('maze')
    side = stage.locator('.maze-side')
    msg = side.locator('p.say')
    runm = side.get_by_role('button', name='▶ شغّل', exact=True)

    def pad(moves):
        for d in moves:
            side.locator('.pad button.' + d).click()
            page.wait_for_timeout(60)

    def run_maze(has, ok):
        old = msg.inner_text()
        runm.click()
        try:
            page.wait_for_function("o => { const m = document.querySelector('#stage .maze-side p.say'); return m.textContent && m.textContent !== o }", arg=old, timeout=10000)
        except Exception:
            raise Fail('maze: the robot never finished its run')
        t = msg.inner_text()
        check(has in t and ('ok' in msg.get_attribute('class')) == ok, 'maze: expected %r, got %r' % (has, t))

    pad('rrr')                                               # level 1: one step short
    run_maze('توقّف قبل النجمة', False)
    tap('مسح', scope=side)
    pad('rrrr')
    run_maze('وصل', True)
    tap('المستوى التالي ←', scope=side)
    page.wait_for_timeout(200)
    pad('rr')                                                # level 2: straight into the cactus
    run_maze('اصطدم', False)
    tap('مسح', scope=side)
    pad('uuurrrr')
    run_maze('ممتاز', True)
    tap('المستوى التالي ←', scope=side)
    page.wait_for_timeout(200)
    pad('uru')                                               # level 3 has two slots: the third arrow is not taken
    check(side.locator('.prog .cmd:not(.empty)').count() == 2, 'maze: level 3 took more than two commands')
    shot('maze')
    run_maze('توقّف قبل النجمة', False)                       # two commands once: not far enough
    for _ in range(3):
        side.get_by_role('button', name='+', exact=True).click()
    check(side.locator('.rep b').inner_text().strip() == '×4', 'maze: repeat did not count up to 4')
    run_maze('عبقري', True)
    finish('maze', n)

    # ---------- 10 lab ----------
    nxt('lab')
    n = opened('lab')
    nm = stage.locator('#c-name')
    nm.scroll_into_view_if_needed()
    nm.click()
    page.keyboard.press('End')
    page.keyboard.type(' العتيبي')
    check(stage.locator('.pcard h4').inner_text().strip() == 'مازن العتيبي', 'lab: the card did not show the typed name')
    stage.locator('button.sw').nth(2).click()                # no Enter: he taps the next thing, a colour
    check(page.evaluate('document.activeElement.id') == 'c-name', 'test setup: the tap took the focus from the box (not like an iPhone)')
    bg = stage.locator('.pcard').evaluate('e => getComputedStyle(e).backgroundImage')
    check('123, 92, 255' in bg, 'lab: the colour did not change: ' + bg)   # the third swatch starts at #7b5cff
    rad = stage.locator('#c-rad')                            # drag the corner slider with a finger
    rad.scroll_into_view_if_needed()
    box = rad.bounding_box()
    y = box['y'] + box['height'] / 2
    page.mouse.move(box['x'] + box['width'] * 14 / 60, y)
    page.mouse.down()
    page.mouse.move(box['x'] + box['width'] * .5, y, steps=5)
    page.mouse.move(box['x'] + box['width'] * .8, y, steps=5)
    page.mouse.up()
    check(int(rad.input_value()) > 30, 'lab: the corner slider did not move: ' + rad.input_value())
    check(stage.locator('.missions li.ok').count() == 3, 'lab: not all three missions are ticked')
    shot('lab')
    finish('lab', n)
    tap('اكتب بحرّية')                                       # the free-typing tab, after the star
    ta = stage.locator('#free-code')
    ta.click()
    page.keyboard.press('Control+End')
    page.keyboard.type('\n<p>I love football</p>')
    check('I love football' in stage.locator('.lab.free .browser-body').inner_text(), 'lab: the typed line did not show in the page')
    shot('lab-free')
    screen_ok('lab (free typing)')

    # ---------- 11 journey ----------
    nxt('journey')
    n = opened('journey')
    url = stage.locator('#site-url')
    url.click()
    page.keyboard.press('Control+A')
    page.keyboard.type(' Google.COM ')                       # capitals and extra spaces, as he types them
    go = stage.locator('.urlbar button.btn')
    cap = stage.locator('.bubble.cap')
    for s in range(8):
        if s == 3:
            go.dblclick()                                    # two quick taps: the second must not skip a step
        else:
            go.click()                                       # the first tap on Go also commits the typed name
        want = 'أعد الرحلة' if s == 7 else '(%d/8)' % (s + 2)
        try:
            page.wait_for_function("t => document.querySelector('#stage .urlbar .btn').textContent.includes(t)", arg=want, timeout=5000)
        except Exception:
            raise Fail('journey: step %d did not finish (button shows %r)' % (s + 1, go.inner_text()))
        if s == 0:
            check('Google.COM' in cap.inner_text() and ' Google.COM ' not in cap.inner_text(), 'journey: the typed site is not in the first step: ' + cap.inner_text())
        if s == 3:
            page.wait_for_timeout(300)
            check('الخادم' in cap.inner_text() and '(5/8)' in go.inner_text(), 'journey: a double tap skipped a step: ' + cap.inner_text())
            shot('journey')
    res = stage.locator('.browser.result')
    check(res.is_visible() and 'https://Google.COM' in res.inner_text(), 'journey: the page did not arrive with the typed name')
    quiz = stage.locator('.film-quiz')
    quiz.scroll_into_view_if_needed()
    tap('CSS', scope=quiz)
    hint_shown('journey')
    tap('DNS', scope=quiz)
    finish('journey', n)

    # ---------- 12 restaurant ----------
    nxt('restaurant')
    n = opened('restaurant')
    cols = stage.locator('.match-col')

    def item(col, text):
        """the card whose bold title is exactly `text` (the waiter's subtitle also says "kitchen")"""
        loc = cols.nth(col).locator('button.m-item').filter(has=page.locator('b', has_text=re.compile('^%s$' % re.escape(text))))
        check(loc.count() == 1, 'restaurant: no card %r' % text)
        loc.scroll_into_view_if_needed()
        loc.click()
        page.wait_for_timeout(120)

    item(0, 'الصالة وقائمة الطعام')
    item(1, 'Back-End')
    hint_shown('restaurant')
    shot('restaurant')
    for a, b in [('الصالة وقائمة الطعام', 'Front-End'), ('المطبخ', 'Back-End'), ('المخزن', 'Database')]:
        item(0, a)
        item(1, b)
    item(1, 'Request / Response')                            # right column first: the order must not matter
    item(0, 'النادل')
    check(stage.locator('.finale-note').is_visible(), 'restaurant: the Full-Stack note did not show')
    finish('restaurant', n)

    # ---------- 13 trio ----------
    nxt('trio')
    n = opened('trio')
    buy = stage.locator('button.buy')
    sw = lambda name: stage.locator('button.switch').filter(has_text=name)
    # the star needs a tap on the cart button with both switches on: the instruction must say so (flipping only gives no hint)
    check('«أضف إلى السلة»' in stage.locator('.sc-sub').inner_text(), 'trio: the instruction does not mention the «أضف إلى السلة» button')
    buy.click()
    hint_shown('trio', 'JavaScript')
    sw('HTML').click()
    check('لا تُطفأ' in say_text(), 'trio: HTML did not say it cannot be switched off')
    sw('JavaScript').click()
    buy.click()
    check('شغّل CSS' in say_text(), 'trio: the working button did not ask for CSS')
    check(not ready(), 'trio: the star came without CSS')
    sw('CSS').click()
    page.wait_for_timeout(900)                               # the shop takes .8 s to get dressed
    shot('trio')
    buy.scroll_into_view_if_needed()
    buy.click()
    finish('trio', n)

    # ---------- 14 persona ----------
    nxt('persona')
    n = opened('persona')
    for i in range(4):
        opts = stage.locator('.q-opts button.opt')
        check(opts.count() == 3, 'persona: question %d does not have 3 answers' % (i + 1))
        if i == 0:
            shot('persona')
        opts.nth(i % 3).click()
        page.wait_for_timeout(200)
    check(stage.locator('.result h2').inner_text().strip() != '', 'persona: no result')
    finish('persona', n)

    # ---------- 15 dream ----------
    nxt('dream')
    n = opened('dream')
    need = stage.get_by_role('button', name='ماذا أحتاج لأبنيه؟', exact=True)
    need.click()                                             # no name yet
    hint_shown('dream', 'اكتب اسم تطبيقك')
    check(page.evaluate('document.activeElement.id') == 'app-name', 'dream: the cursor was not put in the name box')
    page.keyboard.type('   ')                                # only spaces
    need.click()
    hint_shown('dream (spaces)', 'اكتب اسم تطبيقك')
    check(not ready(), 'dream: a name of spaces earned the star')
    page.keyboard.press('Control+A')
    page.keyboard.type('وصّلني')
    stage.locator('button.pick').filter(has_text='رياضة').click()   # no Enter: he taps on, the box keeps the focus
    stage.locator('button.pick.col').nth(2).click()
    stage.locator('button.pick.ico').filter(has_text='🐪').click()
    check(stage.locator('.phone .app-name').inner_text().strip() == 'وصّلني', 'dream: the phone does not show the typed name')
    check('مباريات اليوم' in stage.locator('.phone').inner_text(), 'dream: the phone does not show the sports screens')
    need.click()
    check(stage.locator('.needs').is_visible(), 'dream: the three skills did not show')
    shot('dream')
    finish('dream', n)

    # ---------- 16 myths ----------
    nxt('myths')
    n = opened('myths')
    TRUTH = {'عبقرياً': False, 'يحفظون': False, 'فاشل': False, 'مبتدئاً': True, 'الإنجليزية': False, 'الذكاء الاصطناعي': False, 'أسابيع': True}
    for i in range(7):
        q = stage.locator('.myth q').inner_text()
        hit = [k for k in TRUTH if k in q]
        check(len(hit) == 1, 'myths: card not in the answer key: ' + q)
        guess = TRUTH[hit[0]] != (i == 0)                   # the first guess is wrong
        stage.locator('button.myth-t' if guess else 'button.myth-f').click()
        page.wait_for_timeout(150)
        v = stage.locator('.verdict').inner_text()
        check(('مفاجأة' if i == 0 else 'أصبت') in v, 'myths: card %d verdict: %s' % (i + 1, v))
        if i == 0:
            shot('myths')
        tap('النتيجة' if i == 6 else 'البطاقة التالية')
        page.wait_for_timeout(150)
    check('أصبت في 6 من 7' in stage.inner_text(), 'myths: the result is not 6 of 7')
    finish('myths', n)

    # ---------- 17 bugs ----------
    nxt('bugs')
    n = opened('bugs')
    for r, bug in enumerate([1, 2, 2]):
        lines = stage.locator('.bug-code button.bug-line')
        check(lines.count() == 3, 'bugs: round %d does not have 3 lines' % (r + 1))
        lines.nth(0).click()                                 # a line that is fine
        hint_shown('bugs')
        if r == 1:
            shot('bugs')
        lines.nth(bug).click()
        check('hit' in lines.nth(bug).get_attribute('class'), 'bugs: round %d bug not marked' % (r + 1))
        if r < 2:
            tap('الجولة التالية')
            page.wait_for_timeout(150)
    finish('bugs', n)

    # ---------- 18 road (no star) ----------
    nxt('road')
    check(ready(), 'road: Next is not ready on a station without a star')
    for lv in stage.locator('button.lvl').all():
        lv.scroll_into_view_if_needed()
        lv.click()
        page.wait_for_timeout(250)
    check('26 مادة' in say_text(), 'road: the closing line did not show after the four levels')
    shot('road')
    screen_ok('road')
    print('ok  road        4 levels opened', flush=True)

    # ---------- 19 quiz (no star) ----------
    nxt('quiz')
    check(ready(), 'quiz: Next is not ready on a station without a star')
    KEY = {'بالمعالجة': 'CPU', 'الرقم 5': '101', 'Algorithm': 'الخوارزمي', 'يراه المستخدم': 'Front-End', 'ألوانها': 'CSS', 'ظهر خطأ': 'شيء طبيعي: أقرؤه وأصلحه'}
    for i in range(6):
        box = stage.locator('.q-card')
        q = box.locator('.q-text').inner_text()
        hit = [k for k in KEY if k in q]
        check(len(hit) == 1, 'quiz: question not in the answer key: ' + q)
        if i == 0:
            wrong = [t.strip() for t in box.locator('button.opt').all_inner_texts() if t.strip() != KEY[hit[0]]]
            tap(wrong[0], scope=box)
            hint_shown('quiz')
            shot('quiz')
        tap(KEY[hit[0]], scope=box)
        page.wait_for_timeout(1000)
    check('5 / 6' in stage.inner_text(), 'quiz: the score is not 5 / 6 (one slip on the first question)')
    screen_ok('quiz')
    print('ok  quiz        5 / 6', flush=True)

    # ---------- 20 finale ----------
    nxt('finale')
    got = page.locator('#starNum').inner_text().strip() + page.locator('#starOf').inner_text().strip()
    check(got == '%d/%d' % (TOTAL, TOTAL), 'not all stars: ' + got)
    txt = stage.inner_text()
    check('</>' in txt, 'finale: the full constellation </> is not named')
    check('وجمع %d من %d نجمة' % (TOTAL, TOTAL) in txt, 'finale: the certificate does not show all the stars')
    check('وصّلني' in txt and '5/6' in txt, 'finale: the certificate lacks the dream app or the quiz score')
    check(stage.locator('.const .st.on').count() == TOTAL, 'finale: not every star of the constellation is lit')
    screen_ok('finale')
    shot('finale')
    moods = stage.locator('button.mood')
    moods.nth(4).scroll_into_view_if_needed()
    moods.nth(4).click()                                     # 🤩 now, 😕 at the start
    after = stage.locator('.before-after')
    check(after.is_visible() and '😕' in after.inner_text() and '🤩' in after.inner_text(), 'finale: the before/after mood did not show')
    check('جلسة واحدة' in say_text(), 'finale: no message for the better mood')
    stage.locator('.cert').scroll_into_view_if_needed()
    shot('finale-cert')
    print('ok  finale      %s' % got, flush=True)

    # ---------- start over, English on every page, the browser's back button ----------
    page.locator('#next').click()                            # «من البداية»
    arrive('welcome', notes=False)
    check(page.url.endswith('/01.html'), 'start over did not return to page 01')
    page.locator('#btnLang').click()
    page.wait_for_timeout(400)
    check(page.evaluate('document.documentElement.dir') == 'ltr', 'the language did not switch to English')
    for i, sid in enumerate(SCENES):
        if i:
            nxt(sid, notes=False)
        check(len(stage.inner_text().strip()) > 40, 'English: page %02d (%s) is empty' % (i + 1, sid))
        title = page.locator('.sc-title, .w-line').first.inner_text()
        check(re.search(r'[A-Za-z]{4,}', title) is not None, 'English: the title of %s is not in English: %s' % (sid, title))
        check(page.evaluate('document.documentElement.dir') == 'ltr', 'English: page %02d went back to Arabic' % (i + 1))
        if sid in ('maze', 'lab', 'journey'):
            shot('en-' + sid)
    print('ok  english     %d pages rendered' % len(SCENES), flush=True)
    page.go_back()
    arrive('quiz', notes=False)
    print('ok  back        the back button returned to page 19 (quiz)', flush=True)
    return got


def main():
    check(PAGE.exists(), 'missing %s: run  python build.py First  first' % PAGE)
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
            if not isinstance(e, Fail):   # a Playwright error: say which line of this test it came from
                line = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == __file__][-1]
                print('    detail:', str(e)[:1500])
                e = '%s: %s (play_01.py line %d)' % (type(e).__name__, str(e).splitlines()[0], line)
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
