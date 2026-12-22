"""Real play-through of lesson 5 (Mazen's Literal Robot) on a 375x812 phone, through the website pages (one page per station).
Plays every station the way a beginner does on an iPhone: a wrong answer first, numbers typed in Western and Arabic-Indic
digits (with extra spaces and letters too), answers committed by tapping the Check button instead of pressing Enter, an
impatient double tap, then the right moves.
Run:  python build.py 05   then   python tests/play_05.py        (exit code 0 = PASS)
"""
import re
import sys
import time
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '05'
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
TOTAL = 16
SCENES = ['welcome', 'warm', 'robot', 'tools', 'decomp', 'pattern', 'abstract', 'blocks', 'flow', 'max3', 'pseudo',
          'trace', 'swap', 'english', 'boss', 'dict', 'teach', 'finale']
try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

errors = []
BIDI = re.compile('[‎‏⁦-⁩]')


def norm(s):
    """the text as he reads it: no invisible direction marks, single spaces"""
    return ' '.join(BIDI.sub('', s or '').split())


class Fail(Exception):
    pass


def check(cond, why):
    if not cond:
        raise Fail(why)


# every visible control on the stage and in the top and bottom bars that is smaller than a finger (about 32 px).
# The brand (#brand, 22 px wide on a phone) is left out: it only opens the map, and the 40 px map button does the same.
SMALL_JS = """() => [...document.querySelectorAll('#stage button, #stage a, #stage input, #bar .tool, #nav button')]
  .filter(e => !e.disabled && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden')
  .map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), (e.className + ' ' + e.textContent).trim().slice(0, 40)]; })
  .filter(([w, h]) => w < 32 || h < 32)"""
# text that is cut off, or anything that sticks out of the 375 px screen sideways
CUT_JS = """() => { const out = [];
  for (const e of document.querySelectorAll('#stage *')) {
    const r = e.getBoundingClientRect();
    if (!r.width || e.closest('.sr, .l5-rocket, .float-emoji')) continue;    /* .sr is for screen readers only */
    if (r.left < -1 || r.right > innerWidth + 1) out.push('outside ' + Math.round(r.left) + '..' + Math.round(r.right) + ' ' + e.tagName + '.' + e.className + ' ' + e.textContent.trim().slice(0, 30));
    const cs = getComputedStyle(e);
    if (e.children.length === 0 && e.textContent.trim() && e.scrollWidth > e.clientWidth + 1 && /hidden|clip/.test(cs.overflowX + cs.textOverflow))
      out.push('cut ' + e.tagName + '.' + e.className + ' ' + e.textContent.trim().slice(0, 30));
  }
  return out.slice(0, 6); }"""


def run(page):
    stage = page.locator('#stage')

    def stars():
        return int(page.locator('#starNum').inner_text().strip())

    def scene_id():
        return page.locator('#stage > section.scene').get_attribute('id').replace('scene-', '')

    def text():
        return norm(stage.inner_text())

    def screen_ok(where):
        """no sideways scroll, nothing sticking out or cut off, no backtick, no tiny tap targets, no errors"""
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: page is %dpx wide (sideways scroll)' % (where, w))
        over = page.evaluate("(() => { const s = document.querySelector('#stage'); return s.scrollWidth - s.clientWidth; })()")
        check(over <= 0, '%s: the stage overflows sideways by %dpx' % (where, over))
        check('`' not in stage.inner_text(), '%s: a backtick shows on the screen' % where)
        cut = page.evaluate(CUT_JS)
        check(not cut, '%s: content outside the screen or cut off: %s' % (where, ' | '.join(cut)))
        small = page.evaluate(SMALL_JS)
        check(not small, '%s: tap targets smaller than 32px: %s' % (where, small[:3]))
        check(not errors, '%s: errors: %s' % (where, ' | '.join(errors)))

    def notes_ok(where):
        """the presenter notes (sheet button): plain text, so a backtick would show as it is"""
        page.locator('#btnNotes').click()
        t = page.locator('#notes').inner_text()
        page.locator('#btnNotes').click()
        check(len(t.strip()) > 20 and '`' not in t, '%s: the presenter notes are empty or show a backtick' % where)

    def shot(name):
        SHOTS.mkdir(exist_ok=True)
        page.wait_for_timeout(700)                           # let the entrance animation finish
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def wait_text(sub, where, timeout=8000, scope='#stage'):
        try:
            page.wait_for_function('([s, q]) => { const e = document.querySelector(q); return !!e && e.innerText.replace(/[\\u2066-\\u2069\\u200e\\u200f]/g, "").replace(/\\s+/g, " ").includes(s); }',
                                   arg=[norm(sub), scope], timeout=timeout)
        except Exception:
            raise Fail('%s: the screen never showed %r' % (where, sub))

    def button(label, scope=None, has=False, timeout=6000):
        """the visible button whose text is `label` (or contains it, has=True); waits for it to appear"""
        want, end = norm(label), time.time() + timeout / 1000
        loc = (scope or stage).locator('button:visible')
        while True:
            for i, t in enumerate(loc.all_inner_texts()):
                t = norm(t)
                if (want in t) if has else (t == want):
                    return loc.nth(i)
            if time.time() > end:
                raise Fail('button not found: %r' % label)
            page.wait_for_timeout(100)

    def tap(label, scope=None, has=False):
        b = button(label, scope, has)
        b.scroll_into_view_if_needed()
        b.click()
        return b

    def hint(where, has=None):
        """after a wrong move: a red hint with real text (saying `has` when given) must show, and he must see it on the
        phone screen without scrolling: not below the bottom bar, not under a sticky panel"""
        js = """([h, seen]) => [...document.querySelectorAll('#stage .say.no')].some(p => {
            if (!p.getClientRects().length || p.textContent.trim().length <= 5) return false;
            if (h && !p.textContent.replace(/[\\u2066-\\u2069]/g, '').includes(h)) return false;
            if (!seen) return true;
            const r = p.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + Math.min(r.height / 2, 12));
            return !!e && p.contains(e); })"""
        try:
            page.wait_for_function(js, arg=[has, False], timeout=5000)
        except Exception:
            said = [norm(t) for t in stage.locator('.say').all_inner_texts()]
            raise Fail('%s: no clear hint after a wrong answer%s; the messages say %r' % (where, ' (wanted %r)' % has if has else '', said))
        try:
            page.wait_for_function(js, arg=[has, True], timeout=2000)     # give a smooth scroll time to land
        except Exception:
            raise Fail('%s: the hint is off the phone screen (he would have to scroll to find it): %r' % (where, norm(stage.locator('.say.no').first.inner_text())))
        check('`' not in stage.locator('.say.no').first.inner_text(), where + ': the hint shows a backtick')

    def type_in(inp, value):
        """tap the box, delete what is in it, type like on the phone keyboard"""
        inp.scroll_into_view_if_needed()
        inp.click()
        page.keyboard.press('End')
        for _ in range(4):
            page.keyboard.press('Backspace')
        if value:
            page.keyboard.type(value)
        check(inp.input_value() == value, 'the box did not take %r (it shows %r)' % (value, inp.input_value()))

    def answer(value, enter=False):
        """type a number in the station's box and commit it: by tapping Check (what he does on an iPhone) or with Enter"""
        type_in(stage.locator('input.l5-num:visible').last, value)
        if enter:
            page.keyboard.press('Enter')
        else:
            tap('تحقّق ✓')

    def finish(sid, before):
        """the star counter must go up by exactly one (it repaints about 1.1 s after the award), and Next must be ready"""
        try:
            page.wait_for_function("n => document.querySelector('#starNum').textContent.trim() === String(n)", arg=before + 1, timeout=8000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter shows %s, expected %d)' % (sid, page.locator('#starNum').inner_text(), before + 1))
        check('ready' in (page.locator('#next').get_attribute('class') or ''), sid + ': Next is not ready after the star')
        screen_ok(sid)
        print('ok  %-9s star %d/%d' % (sid, before + 1, TOTAL), flush=True)

    def nxt(expect):
        """tap Next: another page loads"""
        with page.expect_navigation():
            page.locator('#next').click()
        page.wait_for_selector('#stage > section.scene')
        page.wait_for_timeout(450)
        check(scene_id() == expect, 'expected station %s, got %s' % (expect, scene_id()))
        screen_ok(expect + ' (on open)')
        notes_ok(expect)

    def quiz(key, sid, card, shoot=False):
        """questions one at a time. key = {part of the question: (right answer, wrong answer)}; the first gets a wrong tap first"""
        first, last = True, None
        for _ in range(len(key)):
            end = time.time() + 6
            while True:                                      # wait for the next question to flip in
                q = norm(card.locator('.q-text').first.inner_text()) if card.locator('.q-text').count() else ''
                hit = [k for k in key if k in q]
                if len(hit) == 1 and q != last and card.locator('button.opt:visible').count():
                    break
                check(time.time() < end, '%s: question not in the answer key: %s' % (sid, q))
                page.wait_for_timeout(100)
            right, wrong = key[hit[0]]
            if first:
                if shoot:
                    shot(sid)
                tap(wrong, scope=card)
                hint(sid)
                first = False
            tap(right, scope=card)
            last = q
        wait_text('✅', sid, scope='#stage .q-card')

    # ---------- 0 welcome ----------
    check(scene_id() == 'welcome', 'the lecture did not open on the welcome screen')
    check(page.locator('#starOf').inner_text().strip() == '/%d' % TOTAL, 'the star total is not %d' % TOTAL)
    screen_ok('welcome')
    notes_ok('welcome')
    shot('welcome')
    with page.expect_navigation():
        tap('واجه الروبوت ✦')
    page.wait_for_selector('#stage > section.scene')
    page.wait_for_timeout(450)

    # ---------- 1 warm ----------
    n = stars(); check(scene_id() == 'warm', 'expected warm')
    screen_ok('warm (on open)')
    quiz({
        'خمسة مصابيح مضاءة': ('16 8 4 2 1', '5 4 3 2 1'),
        'كم بتاً': ('8', '2'),
        'أخرج إذا أنهيت واجبي': ('لا: AND تحتاج الشرطين معاً', 'نعم: شرط واحد يكفي'),
    }, 'warm', stage.locator('.q-card'), shoot=True)
    finish('warm', n)

    # ---------- 2 robot: the literal robot makes tea ----------
    nxt('robot')
    n = stars()
    check('«صبّ الماء.»' in text(), 'robot: the hurried instruction is not shown')
    shot('robot')
    tap('▶ شغّل')
    tap('لأن الروبوت معطّل')                                # appears after the water lands on the table
    hint('robot (why)')
    tap('لأنه ينفّذ الكلام حرفياً، والتعليمة لم تقل «في الكوب»')
    TEA = [('ضع الماء.', 'املأ الغلاية بالماء من الصنبور.'),
           ('شغّل الغلاية.', 'شغّل الغلاية وانتظر حتى يغلي الماء.'),
           ('ضع الشاي.', 'ضع كيس شاي واحداً في الكوب.'),
           ('صبّ الماء في الكوب.', 'صبّ الماء المغلي في الكوب حتى يمتلئ، ثم توقّف.'),
           ('حرّك الشاي.', 'حرّك الشاي بالملعقة خمس مرات.')]
    choices = stage.locator('.l5-choices')
    for i, (wrong, right) in enumerate(TEA):
        wait_text('الخطوة %d من 5' % (i + 1), 'robot step %d' % (i + 1), scope='#stage .mission')
        tap('«%s»' % wrong, scope=choices)                    # the vague instruction a beginner picks
        hint('robot step %d' % (i + 1), has='اختر تعليمة أدقّ')
        page.wait_for_function("() => document.querySelector('#stage .l5-bot').textContent === '🤖'", timeout=6000)   # the gag is over
        b = button('«%s»' % right, scope=choices)
        b.click()
        if i == 0:
            b.click()                                        # an impatient double tap must not skip step 2
    wait_text('الشاي جاهز', 'robot', scope='#stage .mission')
    check(stage.locator('.l5-prog .step').count() == 5, 'robot: the tea algorithm does not list the five exact steps')
    finish('robot', n)
    shot('robot-tea')

    # ---------- 3 tools ----------
    nxt('tools')
    n = stars()
    # the phone's back button: the tea station comes back finished, with its star
    page.go_back(wait_until='load')
    page.wait_for_selector('#stage > section.scene')
    page.wait_for_timeout(450)
    check(scene_id() == 'robot', 'back button: expected the robot station, got %s' % scene_id())
    check('الشاي جاهز' in text() and stars() == n, 'back button: the robot station lost its finished tea or its star')
    print('ok  back      the browser back button returned to the robot station, tea and star kept', flush=True)
    nxt('tools')
    tiles = stage.locator('button.tile')
    check(tiles.count() == 4, 'tools: expected 4 cards')
    for i in range(4):
        tiles.nth(i).click()
        page.wait_for_timeout(120)
    shot('tools')
    quiz({
        'قسّمت «اصنع الشاي»': ('التفكيك (decomposition)', 'النمط (pattern)'),
        'لون الكوب غير مهم': ('التجريد (abstraction)', 'التفكيك (decomposition)'),
        'الشاي والقهوة يبدآن': ('النمط (pattern)', 'التجريد (abstraction)'),
        'كتبت الخطوات بالترتيب': ('الخوارزمية (algorithm)', 'النمط (pattern)'),
        'كم أداة': ('4', '3'),
    }, 'tools', stage.locator('.q-card'))
    finish('tools', n)

    # ---------- 4 decomp ----------
    nxt('decomp')
    n = stars()
    jobs = stage.locator('.l5-jobs')
    tap('شاهد مباراة في التلفاز', scope=jobs, has=True)
    hint('decomp')
    for j in ['اختر اليوم والساعة', 'احجز الملعب', 'ادعُ الأصدقاء', 'أحضر الكرة والماء', 'قسّم اللاعبين فريقين']:
        tap(j, scope=jobs, has=True)
        page.wait_for_timeout(120)
    shot('decomp')
    fin = stage.locator('.film-quiz')
    tap('التجريد (abstraction)', scope=fin)
    hint('decomp (name)')
    tap('التفكيك (decomposition)', scope=fin)
    finish('decomp', n)

    # ---------- 5 pattern: typed numbers ----------
    nxt('pattern')
    n = stars()
    shot('pattern')
    answer('٦٤')                                             # wrong, in Arabic-Indic digits
    hint('pattern (64)', has='كم مرة يكبر')
    answer('abc')                                            # letters
    hint('pattern (letters)', has='اكتب رقماً')
    answer(' ٣٢ ')                                           # right: Arabic-Indic 32 with extra spaces
    wait_text('نعم، 32!', 'pattern (typed 32)')
    tap('نضيف 2')
    hint('pattern (rule)')
    tap('نضرب في 2 (الضعف)')
    tap('20')                                                # the sixth bulb
    hint('pattern (bulb)')
    tap('32')
    tap('30')                                                # the add-5 pattern (appears 2.6 s later)
    hint('pattern (add 5)')
    tap('25')
    finish('pattern', n)

    # ---------- 6 abstract ----------
    nxt('abstract')
    n = stars()
    grid = stage.locator('.l5-details')
    tap('كمية الماء', scope=grid, has=True)                  # this one matters
    hint('abstract')
    for d in ['لون الكوب', 'ماركة الغلاية', 'لون قميصك', 'ما يُعرض في التلفاز']:
        tap(d, scope=grid, has=True)
        page.wait_for_timeout(120)
    sw = stage.locator('button.l5-sw')
    sw.first.wait_for(state='visible', timeout=5000)
    shot('abstract')
    sw.nth(1).click()
    fin = stage.locator('.film-quiz')
    tap('النمط (pattern)', scope=fin)
    hint('abstract (name)')
    tap('التجريد (abstraction)', scope=fin)
    finish('abstract', n)

    # ---------- 7 blocks: the sorting game ----------
    nxt('blocks')
    n = stars()
    KEY = {'ضع الكيس': 'l5s', 'البس الجورب': 'l5s', 'افتح الباب': 'l5s', 'السماء تمطر': 'l5c', 'الإشارة حمراء': 'l5c',
           'البطارية': 'l5c', 'حرّك الشاي': 'l5r', 'اركض حول': 'l5r', 'كرّر قراءة': 'l5r'}
    card = stage.locator('.sort-card')
    for i in range(len(KEY)):
        t = norm(card.inner_text())
        hit = [k for k in KEY if k in t]
        check(len(hit) == 1, 'blocks: card not in the answer key: ' + t)
        b = KEY[hit[0]]
        if i == 0:
            shot('blocks')
            stage.locator('button.bin.b-' + ('l5c' if b != 'l5c' else 'l5r')).click()
            hint('blocks')
        stage.locator('button.bin.b-' + b).click()
        page.wait_for_timeout(150)
    check('✅' in card.inner_text(), 'blocks: the sorting did not finish')
    fin = stage.locator('.film-quiz')
    tap('العتاد والبرمجيات والبيانات', scope=fin)
    hint('blocks (three)')
    tap('التسلسل (sequence) والشرط (condition) والتكرار (repetition)', scope=fin)
    finish('blocks', n)

    # ---------- 8 flow: shapes, then run it twice ----------
    nxt('flow')
    n = stars()
    SHAPE = {'البداية': 'oval', 'هل تمطر؟': 'dia', 'خذ المظلة': 'box', 'اخرج بلا مظلة': 'box', 'النهاية': 'oval'}
    flow = stage.locator('.l5-flowcard')
    for i in range(5):
        wait_text('%d / 5' % (i + 1), 'flow', scope='#stage .l5-flowcard')
        q = norm(flow.locator('.q-text').inner_text())
        hit = [k for k in SHAPE if k in q]
        check(len(hit) == 1, 'flow: sentence not in the answer key: ' + q)
        idx = ['oval', 'box', 'dia'].index(SHAPE[hit[0]])
        if i in (0, 1):                                      # a wrong shape first
            flow.locator('button.l5-shape').nth((idx + 1) % 3).click()
            hint('flow (shape)')
        if i == 2:
            shot('flow')
        flow.locator('button.l5-shape').nth(idx).click()
    rain = button('🌧️ تمطر', scope=flow)
    rain.click()
    rain.click()                                             # "run it twice": an impatient double tap
    tap('☀️ لا تمطر', scope=flow)                            # tapped while the first run is still walking: ignored
    wait_text('الآن جرّب الطريق الآخر', 'flow (first run)')
    check(stars() == n, 'flow: the star came before both paths were run')
    tap('☀️ لا تمطر', scope=flow)
    finish('flow', n)

    # ---------- 9 max3: walk the chart, then his own numbers ----------
    nxt('max3')
    n = stars()
    ask = stage.locator('.l5-ask')
    tap('▶ شغّل المخطط', scope=ask)
    wait_text('هل B أكبر', 'max3', scope='#stage .l5-ask')
    shot('max3')
    tap('لا', scope=ask)                                     # 12 is bigger than 7
    hint('max3 (B)', has='قارن')
    tap('نعم', scope=ask)
    wait_text('هل C أكبر', 'max3', scope='#stage .l5-ask')
    tap('لا', scope=ask)
    abc = stage.locator('.l5-abc input')
    abc.first.wait_for(state='visible', timeout=8000)
    type_in(abc.nth(1), '')                                  # empties a box
    tap('▶ شغّل المخطط', scope=ask)
    hint('max3 (empty box)', has='اكتب رقماً في كل خانة')
    type_in(abc.nth(0), '٤٠')                                # Arabic-Indic 40
    type_in(abc.nth(1), '40')                                # Western 40: the same number
    type_in(abc.nth(2), '٧')
    tap('▶ شغّل المخطط', scope=ask)                          # committed by a tap, the last box still has the focus
    wait_text('A = 40', 'max3 (own numbers)', scope='#stage .l5-mem')
    wait_text('هل B أكبر', 'max3 (own numbers)', scope='#stage .l5-ask')
    tap('نعم', scope=ask)                                    # equal is not bigger
    hint('max3 (equal)', has='متساويان')
    tap('لا', scope=ask)
    wait_text('هل C أكبر', 'max3 (own numbers)', scope='#stage .l5-ask')
    tap('لا', scope=ask)
    wait_text('الأكبر هو 40', 'max3 (own numbers)')
    finish('max3', n)

    # ---------- 10 pseudo: the countdown ----------
    nxt('pseudo')
    n = stars()
    pool, prog = stage.locator('.tea > .panel').nth(0), stage.locator('.tea > .panel').nth(1)
    check(not button('▶ شغّل').is_enabled(), 'pseudo: Run works before all five lines are in')
    for line in ['ضع العدّاد = 10', 'كرّر ما دام', 'اعرض العدّاد على الشاشة', 'اعرض «انطلاق!»', 'أنقص العدّاد 1']:
        tap(line, scope=pool, has=True)                      # the classic slip: launch inside the repeat, before "take 1 off"
    tap('▶ شغّل')
    hint('pseudo (never stops)', has='لن يتوقف أبداً')
    shot('pseudo')
    tap('اعرض «انطلاق!»', scope=prog, has=True)              # take it out of the program ...
    tap('اعرض «انطلاق!»', scope=pool, has=True)              # ... and put it back at the end
    check([norm(t) for t in prog.locator('.step').all_inner_texts()][-1].startswith('اعرض «انطلاق!»'), 'pseudo: launch is not the last line')
    tap('▶ شغّل')
    stage.locator('.film-quiz').wait_for(state='visible', timeout=15000)
    check(norm(stage.locator('.l5-count').inner_text()) == '🚀', 'pseudo: the screen does not show the launch')
    fin = stage.locator('.film-quiz')
    tap('رسم بالأشكال والأسهم', scope=fin)
    hint('pseudo (name)')
    tap('خطوات الحل مكتوبة بكلام عادي قبل كتابة الكود', scope=fin)
    finish('pseudo', n)

    # ---------- 11 trace: typed answers ----------
    nxt('trace')
    n = stars()
    shot('trace')
    answer('6')                                              # one turn only
    hint('trace 1 (6)', has='مرتين')
    answer('abc')
    hint('trace 1 (letters)', has='اكتب رقماً')
    answer('١٢')                                             # right, Arabic-Indic, committed by tapping Check
    tap('المسألة التالية ▶')
    wait_text('2 / 3', 'trace 2', scope='#stage .q-wrap')
    answer('7', enter=True)                                  # Enter works too
    hint('trace 2 (7)', has='بقيت مرتان')
    answer(' 11 ', enter=True)                               # right, with extra spaces
    tap('المسألة التالية ▶')
    wait_text('3 / 3', 'trace 3', scope='#stage .q-wrap')
    answer('٣٠')                                             # forgot the condition
    hint('trace 3 (30)', has='نسيت الشرط')
    answer('18')
    finish('trace', n)

    # ---------- 12 swap: find the holes ----------
    nxt('swap')
    n = stars()
    lst = stage.locator('.l5-swap')
    tap('خذ الشاحن من الدرج.', scope=lst)                    # a clear step
    hint('swap 1')
    tap('وصّله.', scope=lst)
    tap('انتظر.', scope=lst)
    shot('swap')
    tap('البرنامج التالي ▶')
    wait_text('2 / 2', 'swap 2', scope='#stage .q-wrap')
    tap('ضع القطعة الثانية فوق الجبن.', scope=lst)
    hint('swap 2')
    for s in ['ضع الجبن.', 'سخّنه قليلاً.', 'قدّمه.']:
        tap(s, scope=lst)
    finish('swap', n)

    # ---------- 13 english: three real messages ----------
    nxt('english')
    n = stars()
    MSG = {'File not found': (('الملف غير موجود', 'الملف ممتلئ'), ('أتأكد من اسم الملف ومن مكانه (المسار path)', 'أشتري جهازاً جديداً')),
           'Access denied': (('الدخول مرفوض: ليس عندك إذن', 'الإنترنت مقطوع'), ('أتأكد أنني دخلت بحسابي الصحيح، أو أطلب الإذن من صاحب الملف', 'أحذف الملف')),
           'No internet connection': (('لا يوجد اتصال بالإنترنت', 'الإنترنت سريع جداً'), ('أتأكد من الواي فاي أو بيانات الجوال، ثم أحاول مرة أخرى', 'أحذف التطبيق فوراً'))}
    card = stage.locator('.q-card')
    for k, en in enumerate(MSG):
        wait_text('Message %d / 3' % (k + 1), 'english', scope='#stage .l5-dlg')
        check(norm(stage.locator('.l5-dlg-body b').inner_text()) == en, 'english: expected the message %r' % en)
        if k == 0:
            shot('english')
        quiz({'ما معنى': MSG[en][0], 'ماذا تفعل': MSG[en][1]}, 'english %d' % (k + 1), card)
    finish('english', n)

    # ---------- 14 boss: three rounds ----------
    nxt('boss')
    n = stars()
    tap('ابدأ المعركة ⚔️')
    pool, prog = stage.locator('.tea > .panel').nth(0), stage.locator('.tea > .panel').nth(1)
    wait_text('الجولة 1', 'boss round 1')
    shot('boss')
    check(not button('هاجم ⚔️').is_enabled(), 'boss: Attack works before the five sentences are in')
    for s in ['أكتب العنوان', 'دليل الأسماء', 'يرسل طلباً', 'يرسم الصفحة', 'الخادم يردّ']:     # the last two swapped
        tap(s, scope=pool, has=True)
    tap('هاجم ⚔️')
    hint('boss round 1', has='3 من 5')
    tap('يرسم الصفحة', scope=prog, has=True)
    tap('يرسم الصفحة', scope=pool, has=True)
    tap('هاجم ⚔️')
    wait_text('الجولة 2', 'boss round 2', timeout=6000)
    bulbs = stage.locator('.l5-pane .bulbs')
    for v in ['32', '4', '2']:                               # 38: one bulb too many
        bulbs.locator('button[aria-label="%s"]' % v).click()
    tap('هاجم ⚔️')
    hint('boss round 2', has='تساوي 38')
    for v in ['2', '1']:
        bulbs.locator('button[aria-label="%s"]' % v).click()
    tap('هاجم ⚔️')
    wait_text('الجولة 3', 'boss round 3', timeout=6000)
    pool, prog = stage.locator('.tea > .panel').nth(0), stage.locator('.tea > .panel').nth(1)
    for s in ['افتح تطبيق واتساب', 'اختر شخصاً.', 'اضغط على خانة الكتابة', 'اكتب: «السلام عليكم».', 'اضغط زر الإرسال']:
        tap(s, scope=pool, has=True)
    tap('هاجم ⚔️')
    hint('boss round 3', has='اقرأ ردّه')
    check('مجموعة العائلة' in norm(stage.locator('.l5-phonewrap .bubble').inner_text()), 'boss round 3: the robot did not say what went wrong')
    shot('boss-r3')
    for _ in range(4):                                       # take back everything after the first line
        prog.locator('button.step').nth(1).click()
    for s in ['اضغط على اسم «خالد»', 'اضغط على خانة الكتابة', 'اكتب: «السلام عليكم».', 'اضغط زر الإرسال']:
        tap(s, scope=pool, has=True)
    tap('هاجم ⚔️')
    wait_text('هزمت الزعيم وحدك', 'boss (victory)', timeout=20000)
    finish('boss', n)

    # ---------- 15 dict ----------
    nxt('dict')
    n = stars()
    D = {'computational thinking': 'التفكير الحسابي', 'decomposition': 'التفكيك', 'pattern': 'نمط', 'abstraction': 'التجريد',
         'algorithm': 'خوارزمية', 'sequence': 'تسلسل', 'condition': 'شرط', 'repetition': 'تكرار', 'flowchart': 'مخطط انسيابي', 'pseudocode': 'شيفرة زائفة'}
    box = stage.locator('.q-card')
    last = None
    for i in range(len(D)):
        end = time.time() + 6
        while True:
            word = norm(box.locator('.bigen').inner_text()) if box.locator('.bigen').count() else ''
            if word in D and word != last and box.locator('button.opt:visible').count():
                break
            check(time.time() < end, 'dict: word not in the answer key: %r' % word)
            page.wait_for_timeout(100)
        if i == 0:
            shot('dict')
            others = [norm(t) for t in box.locator('button.opt').all_inner_texts() if norm(t) != D[word]]
            tap(others[0], scope=box)
            hint('dict')
        tap(D[word], scope=box)
        last = word
    stage.locator('.terms').wait_for(state='visible', timeout=6000)
    check(stage.locator('.terms .term').count() == len(D), 'dict: the word table did not show')
    finish('dict', n)

    # ---------- 16 teach ----------
    nxt('teach')
    n = stars()
    for b in stage.locator('.teachcard button.btn').all():
        b.scroll_into_view_if_needed()
        b.click()
    for b in stage.locator('.teachcard button.chk').all():
        b.scroll_into_view_if_needed()
        b.click()
    shot('teach')
    tap('An algorithm is steps in order.')
    finish('teach', n)

    # ---------- 17 finale ----------
    nxt('finale')
    got = page.locator('#starNum').inner_text().strip() + page.locator('#starOf').inner_text().strip()
    check(got == '%d/%d' % (TOTAL, TOTAL), 'finale: not all stars: ' + got)
    txt = text()
    check('جمع %d من %d نجمة' % (TOTAL, TOTAL) in txt, 'finale: the certificate does not show all the stars')
    check('15 سؤالاً' in txt and 'من 21' in txt, 'finale: the homework card must say 15 questions and out of 21')
    check('هزم الزعيم وحده' in txt, 'finale: the boss badge is missing')
    check(stage.locator('.const .st.on').count() == TOTAL, 'finale: the constellation does not light all %d stars' % TOTAL)
    shot('finale')
    print('ok  finale    %s' % got, flush=True)

    # ---------- start over, then every page once in English ----------
    with page.expect_navigation():
        page.locator('#next').click()                        # «من البداية»
    page.wait_for_selector('#stage > section.scene')
    page.wait_for_timeout(400)
    check(page.url.endswith('/01.html') and scene_id() == 'welcome', 'start over did not return to page 01')
    print('ok  restart   «من البداية» returned to 01.html', flush=True)
    page.locator('#btnLang').click()
    page.wait_for_timeout(400)
    check(page.evaluate('document.documentElement.dir') == 'ltr', 'the language did not switch to English')
    seen = []
    for i, sid in enumerate(SCENES):
        if i:
            with page.expect_navigation():
                page.locator('#next').click()
            page.wait_for_selector('#stage > section.scene')
            page.wait_for_timeout(350)
        check(scene_id() == sid, 'English: expected %s, got %s' % (sid, scene_id()))
        check(page.url.endswith('/%02d.html' % (i + 1)), 'English: %s is not page %02d' % (sid, i + 1))
        check(len(text()) > 40, 'English: station %s is empty' % sid)
        title = page.locator('#stage .sc-title, #stage .w-line').first.inner_text()
        check(re.search(r'[A-Za-z]{4,}', title) is not None, 'English: the title of %s is not in English: %r' % (sid, title))
        screen_ok('English ' + sid)
        if sid in ('robot', 'boss', 'max3'):
            shot('en-' + sid)
        seen.append(sid)
    print('ok  english   %d pages rendered' % len(seen), flush=True)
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
