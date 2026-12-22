"""Plays lesson 18 from start to finish like a student, on a 375x812 phone, with real taps and real typing.
The code is typed into the practice editor the way Mazen types it: the symbol keys (< > / " = !) and the word keys
are tapped on the screen, everything else comes from the keyboard. Wrong answers and wrong code a reviewer would try are
given too, and the test checks that they are refused (a red hint, no tick, no star).
Run:  python tests/play_18.py   (after  python build.py 18)
Prints one line per station and a final  RESULT: PASS 18 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '18'
ROOT = Path(__file__).resolve().parent.parent
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
SHOTS.mkdir(exist_ok=True)
try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

errors = []
SYMS = set('<>/"=!')


class Fail(Exception):
    pass


def check(cond, why):
    if not cond:
        raise Fail(why)


def norm(t):
    return re.sub(r'\s+', ' ', t.replace('⁦', '').replace('⁩', '')).strip()


def run(page):
    stars = lambda: int(page.locator('#starNum').inner_text())
    scene = lambda: page.locator('#stage .scene').get_attribute('id').replace('scene-', '')
    S = '#stage '
    ED = S + '.ck:visible '      # the practice editor on the screen (samenav has two, one hidden)
    kb = page.keyboard

    def no_scroll(where):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))
        check('`' not in page.locator('#stage').inner_text(), '%s: a backtick shows on the screen (code not turned into a code chip)' % where)
        # in Arabic a bare < or > between words shows mirrored: every sign on the screen sits in a code chip or isolate marks
        bare = page.evaluate(r"""() => document.documentElement.dir !== 'rtl' ? [] :
            [...document.querySelectorAll('#stage .sc-title, #stage .sc-sub, #stage .say, #stage .q-text, #stage .opt, #stage .mission, #stage .ck-goals li, #stage .kicker, #stage .l18-err-tip, #stage .l18-step, #stage .l18-whosay, #stage .l18-sab')]
            .map(el => { const c = el.cloneNode(true); c.querySelectorAll('code, pre, bdi, textarea').forEach(x => x.remove()); return c.textContent.replace(/⁦[^⁩]*⁩/g, ''); })
            .filter(t => /[<>]/.test(t))""")
        check(not bare, '%s: a < or > shows outside a code chip, so it is mirrored in Arabic: %r' % (where, bare[:2]))
        # presenter notes are plain text in a right-to-left list: code must sit inside the isolate marks, or it shows backwards
        page.locator('#btnNotes').click()
        bad = page.evaluate(r"""() => [...document.querySelectorAll('#notes li')].map(li => li.textContent)
            .filter(t => t.includes('`') || /[<>]|="/.test(t.replace(/⁦[^⁩]*⁩/g, '')))""")
        page.locator('#btnNotes').click()
        check(not bad, '%s: a presenter note has code outside the isolate marks: %r' % (where, bad[:2]))

    def shot(name):
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint(where, has=None):
        """a wrong answer must show a red hint with some text (and, when given, the words `has`)"""
        loc = page.locator(S + '.say.no:visible')
        loc.first.wait_for(state='visible', timeout=3000)
        texts = [norm(t) for t in loc.all_inner_texts()]
        check(any(len(t) > 5 for t in texts), where + ': no hint text after a wrong answer')
        check('`' not in ' '.join(texts), where + ': the hint shows a backtick')
        if has:
            check(any(phone.says(t, has) for t in texts), '%s: the hint does not say %r: %r' % (where, has, texts))

    def opt(text):
        """tap the visible answer button whose text is exactly `text` (waits for it to appear)"""
        want = norm(text)
        for _ in range(60):
            for el in page.locator(S + '.opt:visible').all():
                if norm(el.inner_text()).replace(' ', '') == want.replace(' ', ''):   # WebKit leaves out the space before a code chip that wrapped to a new line
                    el.click()
                    return
            page.wait_for_timeout(200)
        raise Fail('option %r not found; visible: %r' % (text, [norm(t) for t in page.locator(S + '.opt:visible').all_inner_texts()]))

    def wrong_then_right(where, wrong, right):
        opt(wrong)
        hint(where)
        opt(right)

    def step(k, of):
        """the questions come one at a time: wait for the card «k / of» before answering"""
        page.locator(S + '.kicker', has_text='%d / %d' % (k, of)).wait_for(state='visible', timeout=6000)

    def button(text):
        b = page.locator(S + 'button:visible', has_text=text).first
        b.wait_for(state='visible', timeout=15000)
        b.click()

    def finish(sid, before):
        """the star counter repaints about 1.1 s after the award"""
        try:
            page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=6000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %s)' % (sid, stars(), before + 1))
        no_scroll(sid)
        print('ok  %-9s star %d' % (sid, before + 1))

    def nxt(expect):
        page.locator('#next').click()
        page.wait_for_timeout(350)
        check(scene() == expect, 'expected scene %s, got %s' % (expect, scene()))
        no_scroll(expect + ' (on open)')

    # ---------- the practice editor, used like a student ----------
    ta = lambda: page.locator(ED + '.ck-ta')
    code = lambda: ta().input_value()

    def key(label):
        """tap one of the big keys above the code box"""
        k = [el for el in page.locator(ED + '.ck-key').all() if el.inner_text().strip() == label]
        check(k, 'no key %r above the code box' % label)
        k[0].tap()

    def u16(i):
        """the textarea counts in UTF-16 units"""
        return len(code()[:i].encode('utf-16-le')) // 2

    def tap_at(i):
        """tap the code at character i (the caret lands there)"""
        ta().evaluate('(t, i) => { t.focus(); t.setSelectionRange(i, i); }', u16(i))

    def caret():
        """where the caret is, as a Python character index"""
        u, s = ta().evaluate('t => t.selectionStart'), code()
        return next((i for i in range(len(s) + 1) if len(s[:i].encode('utf-16-le')) // 2 >= u), len(s))

    def select(text, start=0):
        """select a piece of the code, as his long-press and drag does"""
        i = code().find(text, start)
        check(i >= 0, 'cannot find %r in the code' % text)
        ta().evaluate('(t, r) => { t.focus(); t.setSelectionRange(r[0], r[1]); }', [u16(i), u16(i + len(text))])

    def sel(i, j):
        """select the code from character i to character j"""
        ta().evaluate('(t, r) => { t.focus(); t.setSelectionRange(r[0], r[1]); }', [u16(i), u16(j)])

    def first_hint(where, has):
        """the editor's red line (the first problem found) says `has`"""
        t = norm(page.locator(ED + '.ck-code .say').inner_text())
        check(phone.says(t, has), '%s: the first hint is not %r: %r' % (where, has, t))

    def go_line(n):
        """tap the end of line n (1-based). Long lines wrap on a phone, so ArrowDown would count screen lines, not code lines"""
        tap_at(sum(len(l) + 1 for l in code().split('\n')[:n]) - 1)

    def typ(text, words=()):
        """type text: symbols and word keys are tapped on screen, newlines are Enter, the rest is typed.
        A word is the key's text, or (text, label) when the key types more than its label. An attribute key such as
        href="" types both quote marks with the caret between them: after the value he taps just past the closing quote."""
        words = sorted(((w, w) if isinstance(w, str) else w for w in words), key=lambda w: len(w[0]), reverse=True)
        i, buf, inq = 0, '', False
        while i < len(text):
            w = next((w for w in words if text.startswith(w[0], i)), None)
            c = text[i]
            if w or c in SYMS or c == '\n':
                if buf:
                    kb.type(buf); buf = ''
                if w:
                    key(w[1]); i += len(w[0])
                    if w[1].endswith('=""'):
                        inq = True
                    continue
                if c == '\n':
                    kb.press('Enter')
                elif c == '"' and inq:
                    tap_at(caret() + 1); inq = False
                else:
                    key(c)
            else:
                buf += c
            i += 1
        if buf:
            kb.type(buf)

    def run_code():
        page.locator(ED + '.ck-run').click()
        page.wait_for_timeout(250)

    def goal_ok(i):
        return 'ck-ok' in (page.locator(ED + '.ck-goals li').nth(i).get_attribute('class') or '').split()

    def goals_ok():
        return all(goal_ok(i) for i in range(page.locator(ED + '.ck-goals li').count()))

    def msg_kind():
        return page.locator(ED + '.ck-code .say').get_attribute('class') or ''

    def refused(where, n, has=None, goal=None):
        """after Run: a red hint (with `has`), the goal `goal` not ticked, and no star"""
        check('no' in msg_kind().split(), where + ': the wrong code was accepted (no red hint)')
        hint(where, has)
        if goal is not None:
            check(not goal_ok(goal), '%s: goal %d is ticked for wrong code' % (where, goal + 1))
        check(stars() == n, where + ': a star was given for wrong code')

    def accepted(where):
        check(goals_ok() and {'ok', 'gold'} & set(msg_kind().split()), where + ': the right code was refused: %r' % norm(page.locator(ED + '.ck-code .say').inner_text()))

    frame = lambda: page.frame_locator(ED + '.ck-frame')
    undo = lambda: page.locator(ED + '.ck-undo').click()
    errs_shown = lambda: page.locator(S + '.l18-err:visible').count()
    count_chip = lambda: norm(page.locator(S + '.l18-count:visible').inner_text())

    # ----- 0 welcome -----
    check(scene() == 'welcome', 'the lecture did not open on the welcome scene')
    check(stars() == 0, 'stars should start at 0')
    total = int(page.locator('#starOf').inner_text().replace('/', ''))
    check(total == 15, 'expected 15 star stations, the page says %d' % total)
    no_scroll('welcome')
    shot('welcome')
    page.locator(S + '.btn.big').click()
    page.wait_for_timeout(350)
    check(scene() == 'warm', 'the welcome button did not open the warm-up')

    # ----- 1 warm: three questions from lesson 17 -----
    n = stars()
    wrong_then_right('warm', 'مشغّلاً كاملاً بأزراره', 'لا شيء: الصوت بلا أزرار لا يظهر')
    shot('warm')
    wrong_then_right('warm', '<video>', '<iframe>')
    wrong_then_right('warm', 'اضغط هنا', 'ترتيب الدوري كاملًا')
    finish('warm', n)

    # ----- 2 checker: the page looks fine, the checker finds 4 errors -----
    nxt('checker'); n = stars()
    check(errs_shown() == 0, 'checker: errors show before Check is pressed')
    button('🔍 تحقّق (Check)')
    check(errs_shown() == 4 and '4 أخطاء' in count_chip(), 'checker: the panel does not show 4 errors (%d, %r)' % (errs_shown(), count_chip()))
    check('validator.w3.org' in page.locator(S + '.l18-val').inner_text(), 'checker: the panel does not name validator.w3.org')
    num = page.locator(S + '.l18-num')
    num.fill('3'); button('تأكّد ✓'); hint('checker (3 errors)', 'عُدّ مرة أخرى')
    page.wait_for_timeout(500)
    page.locator(S + '.q-card').scroll_into_view_if_needed()
    shot('checker')
    num.fill('٤'); button('تأكّد ✓')                       # an Arabic digit counts
    finish('checker', n)

    # ----- 3 xray: which tag wraps the glowing part -----
    nxt('xray'); n = stars()
    XR = [('header', '<footer>'), ('nav', '<section>'), ('main', '<article>'), ('section', '<article>'), ('article', '<section>'), ('footer', '<header>')]
    for k, (tag, wrong) in enumerate(XR):
        step(k + 1, 6)
        check(page.locator(S + '.l18-z-%s.l18-cur' % tag).count() == 1, 'xray: the %s part does not glow' % tag)
        if k == 0:
            shot('xray')
        wrong_then_right('xray', wrong, '<%s>' % tag)
    page.locator(S + '.l18-z.l18-on').nth(5).wait_for(state='attached', timeout=3000)
    finish('xray', n)
    check(page.locator(S + '.l18-z.l18-on').count() == 6, 'xray: not all six parts are named')

    # ----- 4 secart: section or article -----
    nxt('secart'); n = stars()
    first = True
    for _ in range(6):
        item = page.locator(S + '.sort-card').inner_text()
        right = '.b-l18s' if 'جزء' in item else '.b-l18a'
        if first:
            page.locator(S + ('.b-l18a' if right == '.b-l18s' else '.b-l18s')).click(); hint('secart (wrong box)')
            shot('secart')
            first = False
        page.locator(S + right).click()
        page.wait_for_timeout(150)
    finish('secart', n)

    # ----- 5 why: three readers, then two questions -----
    nxt('why'); n = stars()
    who = page.locator(S + '.l18-who')
    check(who.count() == 3, 'why: there are not three readers')
    who.nth(0).click()
    check(page.locator(S + '.l18-whosay').nth(0).is_visible(), 'why: tapping a reader shows nothing')
    check(any('بقي 2 من 3' in norm(t) for t in page.locator(S + '.say:visible').all_inner_texts()), 'why: the count of readers left is not shown')
    who.nth(1).click(); who.nth(2).click()
    step(1, 2)
    shot('why')
    wrong_then_right('why', 'لا أحد: هي للزينة فقط', 'محرّك البحث وقارئ الشاشة والمبرمج الذي بعدك')
    step(2, 2)
    wrong_then_right('why', 'نعم: تصير الروابط ملوّنة', 'لا: الشكل نفسه، لكن المعنى صار واضحاً')
    finish('why', n)

    # ----- 6 wrap: header, nav, main and footer on the five empty lines -----
    nxt('wrap'); n = stars()
    check(caret() == code().index('\n<h1>'), 'wrap: the caret does not wait on the first empty line')
    key('<header>')                                            # line 8
    go_line(10); key('<nav>')                                  # refused below: </header> forgotten
    go_line(14); key('</nav>'); key('<main>')
    go_line(17); key('<footer>')                               # refused below: </main> forgotten here ...
    go_line(19); key('</footer>'); key('</main>')              # ... and typed after </footer>: valid HTML, but not the page's plan
    run_code(); refused('wrap (</header> forgotten)', n, 'لم يُغلق', 0)
    tap_at(code().index('<nav>')); key('</header>')
    run_code(); refused('wrap (footer inside main)', n, 'لا جزء من المحتوى الرئيسي', 4)
    check(goal_ok(0), 'wrap: a footer inside main is valid HTML, the checker must say zero errors')
    check(goal_ok(0) and goal_ok(2) and goal_ok(3), 'wrap: header and nav are right but not ticked')
    select('</main>', code().index('</footer>')); kb.press('Backspace')
    tap_at(code().index('<footer>')); key('</main>')
    run_code()
    accepted('wrap')
    for t in ('header', 'nav', 'main', 'footer'):
        check(frame().locator(t).count() == 1, 'wrap: the preview has no %s' % t)
    check(frame().locator('nav a').count() == 3 and frame().locator('footer p').count() == 1, 'wrap: the preview parts do not hold the links and the © line')
    page.locator(ED + '.ck-view').scroll_into_view_if_needed()
    shot('wrap')
    finish('wrap', n)

    # ----- 7 samenav: the same nav on every page, then a tour by links -----
    nxt('samenav'); n = stars()
    url = lambda: page.locator(S + '.l18-url').inner_text().strip()
    link = lambda t: page.locator(S + '.l18-page .l18-a', has_text=t)
    check(url() == 'index.html', 'samenav: the phone does not open on index.html')
    link('حقائق').click()
    hint('samenav (stuck on facts.html)', 'لا قائمة هنا')
    check(url() == 'facts.html' and page.locator(S + '.l18-page .l18-a').count() == 0, 'samenav: facts.html already has links')
    shot('samenav-stuck')
    page.locator(S + '.l18-back').click()
    check(url() == 'index.html', 'samenav: the back button did not go back to index.html')
    check(caret() == code().index('\n<main>'), 'samenav: the caret does not wait on the empty line under </header> (facts.html)')
    key('📋 لصق القائمة'); key('📋 لصق القائمة')              # refused: pasted twice
    run_code(); refused('samenav (two navs)', n, 'لا اثنتان', 1)
    undo()
    check(code().count('<nav>') == 1, 'samenav: undo did not remove the second nav')
    run_code(); accepted('samenav facts.html')
    page.locator(S + '.l18-ftab', has_text='ranking.html').click()
    check('ranking' in page.locator(ED + '.ck-file').inner_text(), 'samenav: the ranking.html tab did not open its file')
    check(caret() == code().index('\n<main>'), 'samenav: the caret does not wait on the empty line under </header> (ranking.html)')
    go_line(13); kb.press('Enter'); key('📋 لصق القائمة')      # refused: the nav inside <main>, under the paragraph
    run_code(); refused('samenav (nav inside main)', n, 'تحت </header> مباشرة', 1)
    page.locator(ED + '.ck-reset').click()
    key('📋 لصق القائمة')
    run_code(); accepted('samenav ranking.html')
    page.locator(S + '.l18-trip').first.wait_for(state='visible', timeout=3000)
    check(stars() == n, 'samenav: the star came before the tour')
    for w, f in (('الرئيسية', 'index.html'), ('حقائق', 'facts.html'), ('الترتيب', 'ranking.html')):
        link(w).click()
        check(url() == f, 'samenav: the link %s did not open %s' % (w, f))
        check(page.locator(S + '.l18-page nav .l18-a').count() == 3, 'samenav: %s has no nav of three links' % f)
    page.locator(S + '.l18-phone').scroll_into_view_if_needed()
    shot('samenav')
    finish('samenav', n)
    check(page.locator(S + '.l18-trip.l18-done').count() == 3, 'samenav: the tour chips are not all ticked')

    # ----- 8 h1title: good titles, and one h1 -----
    nxt('h1title'); n = stars()
    tab = lambda i: norm(page.locator(S + '.l18-tab').nth(i).inner_text())
    step(1, 4)
    wrong_then_right('h1title', 'صفحة 2', 'حقائق عن نادي الصقور')
    check('حقائق عن نادي الصقور' in tab(1), 'h1title: the facts tab did not take its title')
    step(2, 4)
    wrong_then_right('h1title', 'اضغط هنا', 'ترتيب الدوري · نادي الصقور')
    step(3, 4)
    wrong_then_right('h1title', 'في أعلى الصفحة بخط كبير', 'في تبويب المتصفح، وكثيراً ما يظهر في نتائج البحث')
    step(4, 4)
    check(page.locator(S + '.l18-outline').is_visible() and page.locator(S + '.l18-ol.l18-bad').count() == 1, 'h1title: the outline with two h1 is not shown')
    page.wait_for_timeout(700)
    shot('h1title')
    wrong_then_right('h1title', 'كل عنوان مهم يكون <h1>', '<h1> واحد هو اسم الصفحة، والثاني <h2>')
    finish('h1title', n)
    check(page.locator(S + '.l18-ol.l18-bad').count() == 0, 'h1title: the second h1 did not become h2')

    # ----- 9 messages: read the checker's English -----
    nxt('messages'); n = stars()
    MS = [('الصورة كبيرة جداً', 'الصورة يجب أن يكون لها نص بديل alt'),
          ('ينقص وسم الإغلاق </h2>', 'وسم إغلاق </h2> زائد: لا يوجد قبله <h2> مفتوح'),
          ('ينقص id', 'الاسم id="email" مكتوب مرتين'),
          ('الوسم <nav> زائد', 'الوسم <nav> فُتح ولم يُغلق'),
          ('<title> مكتوب مرتين', 'ينقص <head> عنوانُ الصفحة <title>')]
    for k, (wrong, right) in enumerate(MS):
        step(k + 1, 5)
        check(page.locator(S + '.l18-errq').is_visible(), 'messages: the English message is not shown')
        check(page.locator(S + '.l18-errq .l18-err-en > span').evaluate('e => getComputedStyle(e).color') == 'rgb(32, 33, 36)', 'messages: the English message is not dark on its pale row (unreadable)')
        if k == 1:
            shot('messages')
        wrong_then_right('messages', wrong, right)
    finish('messages', n)

    # ----- 10 validate: fix the facts page down to zero -----
    nxt('validate'); n = stars()
    check(caret() == 0, 'validate: the caret does not wait at the very start')
    check(errs_shown() == 0, 'validate: errors show before Run')
    run_code(); refused('validate (6 errors)', n, 'لا تبدأ', 0)
    check(errs_shown() == 6 and '6 أخطاء' in count_chip(), 'validate: the checker does not count 6 errors (%d)' % errs_shown())
    weight = lambda: frame().locator('p').last.evaluate('e => +getComputedStyle(e).fontWeight')   # the browser carries the open <strong> on
    check(weight() >= 600, 'validate: the unclosed <strong> does not make the last paragraph bold (the lecture says it does)')
    key('<!DOCTYPE html>')
    check(code().startswith('<!DOCTYPE html>\n<html'), 'validate: the doctype key did not type its own line')
    run_code(); check(errs_shown() == 5, 'validate: 5 errors expected after the doctype (%d)' % errs_shown())
    go_line(4); kb.press('Enter'); key('<title></title>')     # refused: an empty title
    run_code(); refused('validate (empty title)', n, 'اسماً للصفحة', 0)
    ta().focus(); kb.type('حقائق عن نادي الصقور')
    run_code(); check(errs_shown() == 4, 'validate: 4 errors expected after the title (%d)' % errs_shown())
    tap_at(code().index('>', code().index('<img'))); key('alt=""')   # an empty alt, filled in at the end
    run_code(); check(errs_shown() == 3, 'validate: an empty alt="" must pass the checker (%d errors)' % errs_shown())
    shot('validate')
    go_line(11); key('</strong>')                              # refused: </strong> after </p>
    run_code(); refused('validate (</p></strong>)', n, 'ترتيب الإغلاق', 0)
    check(errs_shown() == 3, 'validate: the wrong order should replace the unclosed <strong> (%d)' % errs_shown())
    select('</p></strong>'); typ('</strong></p>', ['</strong>'])
    run_code(); check(errs_shown() == 2, 'validate: 2 errors expected after </strong> (%d)' % errs_shown())
    second = code().index('<h2 id="team">', code().index('<h2 id="team">') + 1)
    select('team', second); kb.type('our stadium')            # refused: a space in an id
    run_code(); refused('validate (id with a space)', n, 'بلا مسافات', 0)
    select('our stadium'); kb.type('stadium')
    run_code(); check(errs_shown() == 1 and 'خطأ واحد' in count_chip(), 'validate: 1 error expected after the id')
    select('</br>'); typ('<br>')
    run_code(); refused('validate (alt="" empty)', n, 'فارغاً', 2)
    check(page.locator(S + '.l18-count.l18-zero').count() == 1 and page.locator(S + '.l18-allok').count() == 1, 'validate: the panel does not say zero errors')
    select('\n<img src="images/team.jpg" alt="">'); kb.press('Backspace')   # refused: the picture deleted to silence it
    run_code(); refused('validate (picture deleted)', n, 'لا تحذف الصورة', 2)
    undo()
    check('<img src="images/team.jpg" alt="">' in code(), 'validate: undo did not bring the picture back')
    tap_at(code().index('alt=""') + 5); kb.type('لاعبو فريقنا في الملعب')
    run_code(); accepted('validate')
    page.wait_for_timeout(300)
    check(weight() < 600 and 'لم تعد عريضة' in page.locator(ED + '.ck-code .say').inner_text(), 'validate: the last paragraph is still bold, or the win message does not say what changed')
    finish('validate', n)

    # ----- 11 swap: Mazen hides 3 mistakes, the tutor finds them -----
    nxt('swap'); n = stars()
    hide = 'أخفيتها: أعطِ الجوال للأستاذ 🤝'
    sab = lambda t: page.locator(S + '.l18-sab', has_text=t)
    pick = lambda: norm(page.locator(S + '.l18-pick').first.inner_text())
    button(hide); hint('swap (none chosen)', 'بالضبط')
    sab('DOCTYPE').click(); sab('alt').click(); sab('id').click()
    check(pick() == '3 / 3', 'swap: three picks not counted (%r)' % pick())
    sab('</h1>').click(); hint('swap (a fourth mistake)', '3 أخطاء فقط')
    check(pick() == '3 / 3', 'swap: a fourth pick was taken')
    sab('id').click()                                          # cancel one, choose another
    check(pick() == '2 / 3', 'swap: tapping a chosen mistake did not cancel it')
    sab('</h1>').click()
    shot('swap-hide')
    button(hide)
    lines = page.locator(S + '.l18-ln')
    lines.first.wait_for(state='visible', timeout=3000)
    check(lines.count() == 15, 'swap: the page should have 15 lines (%d)' % lines.count())
    check('DOCTYPE' not in page.locator(S + '.l18-lines').inner_text(), 'swap: the doctype was not removed')
    lines.filter(has_text='<p>').click(); hint('swap (a line with no mistake)', 'لا خطأ في هذا السطر')
    for t in ('<html', '<img', '<h1>'):
        lines.filter(has_text=t).click()
    check(page.locator(S + '.l18-ln.l18-found').count() == 3, 'swap: the three lines are not marked found')
    shot('swap')
    button('🔍 تحقّق بالمدقّق (Check)')
    check(errs_shown() == 3 and '3 أخطاء' in count_chip(), 'swap: the checker does not find the 3 hidden mistakes (%d)' % errs_shown())
    finish('swap', n)

    # ----- 12 english: our own short paragraph about <img> -----
    nxt('english'); n = stars()
    check('MDN' in page.locator(S + '.sc-sub').inner_text(), 'english: the real MDN page is not named')
    done = 'علّمت الكلمات التي أعرفها ✓'
    button(done); hint('english (no words marked)', '3 كلمات')
    word = lambda w: page.locator(S + '.l18-w', has_text=re.compile('^' + re.escape(w) + '$')).first
    for w in ('picture', 'page.', 'browser', 'text'):
        word(w).click()
    check('l18-on' in (word('picture').get_attribute('class') or ''), 'english: a tapped word is not marked')
    check('4' in page.locator(S + '.l18-pick').inner_text(), 'english: the count of words is wrong')
    shot('english')
    button(done)
    step(1, 3); wrong_then_right('english', 'لون الصورة', 'أين ملف الصورة')
    step(2, 3); wrong_then_right('english', 'للمتصفح فقط', 'لمن لا يستطيع أن يرى')
    step(3, 3); wrong_then_right('english', 'نعم: </img>', 'لا')
    finish('english', n)

    # ----- 13 boss: a whole page from a blank file -----
    nxt('boss'); n = stars()
    check(page.locator(S + '.ck').count() == 0, 'boss: the editor shows before the fight starts')
    shot('boss-start')
    button('ابدأ المعركة ⚔️')
    ta().wait_for(state='visible', timeout=4000)
    check(code() == '', 'boss: the file is not blank')
    clock = lambda: page.locator(S + '.l18-clock').inner_text()
    check(clock().startswith('⏱ 0:0') and '/ 20:00' in clock(), 'boss: the clock does not start at 0 (%r)' % clock())
    check(page.locator(S + '.l18-clock').get_attribute('dir') == 'ltr', 'boss: the clock is not written left to right')
    check(page.locator(S + '.l18-file').count() == 3, 'boss: the images folder is not shown')
    run_code(); refused('boss (blank)', n, 'الهيكل', 0)
    BW = ['<!DOCTYPE html>\n', 'nav', 'img', 'li', 'label', 'input', 'button', 'images/',
          (' href="', 'href=""'), (' src="', 'src=""'), (' alt="', 'alt=""')]
    BW = [('<!DOCTYPE html>\n', '<!DOCTYPE html>')] + BW[1:]
    ta().click()
    typ('<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n<title>صفحتي</title>\n</head>\n<body>\n', BW)
    typ('<nav>\n<a href="index.html">الرئيسية</a>\n<a href="facts.html">حقائق</a>\n<a href="ranking.html">الترتيب</a>\n</nav>\n', BW)
    typ('<h1>نادي الصقور</h1>\n', BW)
    typ('<img src="/images/team.jpg"', BW)                    # refused below: a path from / ...
    typ('alt="لاعبو فريقنا">\n', BW[:-1])                      # ... and alt typed by hand, glued to the quote
    typ('<ul>\n<li>نتدرّب كل يوم</li>\n<li>ملعبنا في بريدة</li>\n<li>فريقنا الثالث في الدوري</li>\n</ul>\n', BW)
    typ('<form>\n<label for="name">الاسم</label>\n<input id="nam" type="text">\n', BW)          # refused below: for="name", id="nam"
    typ('<label for="email">البريد</label>\n<input id="email" type="email">\n', BW)
    typ('<label for="phone">الجوال</label>\n<input id="phone" type=tel>\n', BW)                # refused below: no quote marks
    typ('<button type="button">إرسال</button>\n</form>\n</body>\n</html>', BW)                # refused below: type="button"
    check('<a href="index.html">الرئيسية</a>' in code() and '<img src="/images/team.jpg"alt=' in code(), 'boss: the keys did not type as planned (%r)' % code())
    run_code(); refused('boss (alt glued to the quote)', n, 'ملتصق', 1)
    tap_at(code().index('"alt=') + 1); kb.type(' ')
    run_code(); refused('boss (type=tel)', n, 'علامتي تنصيص', 2)
    select('tel>'); typ('"tel">')
    run_code(); refused('boss (path from /)', n, 'لا تبدأ المسار', 5)
    check(all(goal_ok(i) for i in range(5)), 'boss: the skeleton, the nav or the h1 was refused')
    tap_at(code().index('/images') + 1); kb.press('Backspace')
    run_code(); refused('boss (label for="name", input id="nam")', n, 'بلا تسمية تعمل', 7)
    check(goal_ok(5) and goal_ok(6), 'boss: the picture or the list was refused')
    tap_at(code().index('"nam"') + 4); kb.type('e')
    run_code(); refused('boss (type="button")', n, 'احذف', 7)
    # the independent review's wrong pages: each one is refused with its real reason
    sel(code().index('">\n<ul>') + 1, code().index('">\n<ul>') + 2); kb.press('Backspace')     # <img …"  (no >) before <ul>
    run_code(); refused('boss (img missing its >)', n, None, 1)
    first_hint('boss (img missing its >)', 'ينقص >')
    key('>')
    select('<h1>نادي'); typ('<h1 نادي')                         # <h1 Falcons</h1>
    run_code(); refused('boss (<h1 with no >)', n, None, 1)
    first_hint('boss (<h1 with no >)', 'ينقص >')
    select('<h1 نادي'); typ('<h1>نادي')
    h1_end = code().index('</h1>') + 5
    tap_at(h1_end); typ('\n<h1>صفحتي</h1>')                     # a second <h1>
    run_code(); refused('boss (two h1)', n, 'اجعل العنوان الثاني', 4)
    select('\n<h1>صفحتي</h1>'); kb.press('Backspace')
    extra = '\n<main><p>أهلاً</p></main>\n<main><p>مرحباً</p></main>'
    tap_at(h1_end); typ(extra)                                  # two <main>
    run_code(); refused('boss (two main)', n, 'واحد فقط في الصفحة', 1)
    select(extra); kb.press('Backspace')
    extra = '\n<section><main><p>أهلاً</p></main></section>'
    tap_at(h1_end); typ(extra)                                  # <main> inside <section>
    run_code(); refused('boss (main inside section)', n, 'لا يوضع داخل <section>', 1)
    select(extra); kb.press('Backspace')
    extra = '\n<center>أهلاً</center>'
    tap_at(h1_end); typ(extra)                                  # an obsolete tag
    run_code(); refused('boss (<center>)', n, 'ملغى في HTML5', 1)
    select(extra); kb.press('Backspace')
    tap_at(code().index('<ul>')); typ('<p>قائمتي:\n')            # a list inside a paragraph, closed after the list
    tap_at(code().index('</ul>') + 5); typ('\n</p>')
    run_code(); refused('boss (</p> after the list)', n, 'المتصفح أغلق الفقرة', 1)
    select('\n</p>', code().index('</ul>')); kb.press('Backspace')   # he deletes the </p> the hint calls extra ...
    run_code(); refused('boss (list inside an open paragraph)', n, 'داخل فقرة', 2)   # ... and is told the real problem, not "add </p>"
    tap_at(code().index('<ul>')); typ('</p>')
    run_code(); refused('boss (still type="button")', n, 'احذف', 7)
    check(goal_ok(1) and goal_ok(2), 'boss: the paragraph closed before the list was refused')
    li1 = code().index('نتدرّب كل يوم') + len('نتدرّب كل يوم')
    sel(li1, li1 + 5); kb.press('Backspace')                    # <li>Fast ⏎ <li>Strong</li> …
    run_code(); refused('boss (an <li> left open)', n, 'أغلق </li> قبل', 2)
    tap_at(code().index('</ul>') + 5); typ('</li>')              # </li> added after the list
    run_code(); refused('boss (</li> after the list)', n, 'المتصفح أغلق <li>', 1)
    select('</li>', code().index('</ul>')); kb.press('Backspace')
    tap_at(li1); typ('</li>')
    lab = '<label for="name">الاسم</label>\n'
    select('<form>\n' + lab); typ(lab + '<form>\n', BW)          # the label above the form
    run_code(); refused('boss (label outside the form)', n, 'خارج <form>', 7)
    select(lab + '<form>\n'); typ('<form>\n' + lab, BW)
    tap_at(len(code())); typ('\n</html>')                        # </html> twice: one error
    run_code(); refused('boss (</html> twice)', n, '</html> زائد', 1)
    check('بعد </body>' not in norm(page.locator(ED + '.ck-code .say').inner_text()), 'boss: </html> twice is reported as something after </body>')
    select('\n</html>'); kb.press('Backspace')
    select(' type="button"'); kb.press('Backspace')
    run_code(); accepted('boss')
    check(frame().locator('nav a').count() == 3 and frame().locator('li').count() == 3 and frame().locator('input').count() == 3, 'boss: the preview does not show the page')
    for _ in range(30):
        if frame().locator('img').evaluate('i => i.naturalWidth') > 0:
            break
        page.wait_for_timeout(100)
    check(frame().locator('img').evaluate('i => i.naturalWidth') > 0, 'boss: the picture does not show in the preview')
    stop = clock()
    page.locator(ED + '.ck-view').scroll_into_view_if_needed()
    shot('boss')
    finish('boss', n)
    page.wait_for_timeout(1200)
    check(clock() == stop, 'boss: the clock kept running after the win')

    # ----- 14 dict -----
    nxt('dict'); n = stars()
    terms = {'semantic': 'دلالي: وسم اسمه يشرح معناه', 'header': 'رأس الصفحة', 'navigation (nav)': 'قائمة التنقّل', 'main': 'المحتوى الرئيسي',
             'section': 'قسم', 'article': 'مقال: قطعة كاملة تُفهم وحدها', 'footer': 'تذييل الصفحة', 'validator': 'مدقِّق الأخطاء',
             'accessibility': 'سهولة الوصول لكل الناس', 'search engine': 'محرّك بحث'}
    for k in range(len(terms)):
        step(k + 1, len(terms))
        w = norm(page.locator(S + '.bigen').inner_text())
        check(w in terms, 'dict: unknown word %r' % w)
        if k == 0:
            others = [norm(t) for t in page.locator(S + '.opt').all_inner_texts() if norm(t) != terms[w]]
            opt(others[0]); hint('dict')
            shot('dict')
        opt(terms[w])
    finish('dict', n)
    check(page.locator(S + '.term').count() == len(terms), 'dict: the table of terms is incomplete')

    # ----- 15 teach -----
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
    check('15 سؤالاً' in text and 'من 21' in text, 'finale: the homework card must say 15 questions and out of 21')
    check('13 منها تُصحَّح فوراً' in text and 'يصحّحهما الأستاذ' in text, 'finale: the homework card does not say that the teacher marks the last two')
    check('السؤال 14' in text and '🚩 الزعيم' in text, 'finale: the text and file questions are not restated')
    check('CSS' in text, 'finale: the next lesson (CSS) is not named')
    check('اعرض صورة الشاشة لصفحة الزعيم' in text, 'finale: the family card asks him to show a page the editor does not save')
    check('🚩 الزعيم في ' in text, 'finale: the boss time badge is missing')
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
        if scene() in ('boss', 'swap', 'samenav', 'wrap'):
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
            tb = [l for l in __import__('traceback').format_exc().splitlines() if 'play_18.py' in l]
            print('    detail:', str(e)[:1500])
            print('RESULT: FAIL %s %s: %s (%s)' % (NN, type(e).__name__, str(e).splitlines()[0], tb[-1].strip() if tb else ''))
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
