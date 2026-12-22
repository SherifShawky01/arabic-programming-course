"""Plays lesson 15 from start to finish like a student, on a 375x812 phone, with real taps and real typing.
Code is typed into the practice editor the way Mazen types it: the symbol keys (< > / " = !) and the lesson's keys are tapped
on the screen, everything else comes from the keyboard. Links and pictures are tapped in the lesson's phone browser.
Wrong answers a reviewer would type on a phone (text after </html>, a link with its words outside it, </img>, content inside <head>,
a broken path, a different picture) are typed too, and each must be refused with a red hint.
Long code lines wrap in the narrow box, so the caret is placed where a finger would tap: just before or after a piece of the code.
Run:  python tests/play_15.py   (after  python build.py 15)
Prints one line per station and a final  RESULT: PASS 15 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '15'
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
    kb = page.keyboard

    def no_scroll(where):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))

    def nav_one_line(where):
        """a long scene name squeezes the bottom buttons onto two lines"""
        hs = page.evaluate("['#prev', '#next'].map(s => document.querySelector(s)).filter(b => b && b.offsetParent).map(b => b.getBoundingClientRect().height)")
        check(all(x < 56 for x in hs), '%s: the bottom nav buttons wrap onto two lines (heights %r)' % (where, hs))

    def shot(name):
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def no_hint_now():
        return page.locator(S + '.say.no:visible').count() == 0

    def hint(where, must=None):
        """a wrong answer must show a red hint; with `must`, the hint must say that"""
        loc = page.locator(S + '.say.no:visible')
        try:
            if must:
                page.locator(S + '.say.no:visible', has_text=must).first.wait_for(state='visible', timeout=3000)
            else:
                loc.first.wait_for(state='visible', timeout=3000)
        except Exception:
            raise Fail('%s: no red hint%s; hints shown: %r' % (where, (' saying %r' % must) if must else '', [norm(t) for t in loc.all_inner_texts()]))
        check(any(len(t.strip()) > 5 for t in loc.all_inner_texts()), where + ': no hint text after a wrong answer')

    def opt(text):
        """tap the visible answer button whose text is exactly `text` (waits for it to appear)"""
        want = norm(text)
        for _ in range(50):
            for el in page.locator(S + '.opt:visible').all():
                if norm(el.inner_text()).replace(' ', '') == want.replace(' ', ''):   # WebKit leaves out the space before a code chip that wrapped to a new line
                    el.click()
                    return
            page.wait_for_timeout(200)
        raise Fail('option %r not found; visible: %r' % (text, [norm(t) for t in page.locator(S + '.opt:visible').all_inner_texts()]))

    def quiz(where, pairs):
        """each question: wait for it, tap a wrong answer (refused with a red hint), then the right one"""
        n = len(pairs)
        for i, (wrong, right) in enumerate(pairs):
            page.locator(S + '.q-card:visible .kicker', has_text='%d / %d' % (i + 1, n)).wait_for(state='visible', timeout=6000)
            check(no_hint_now(), '%s q%d: a red hint is already showing before the wrong answer' % (where, i + 1))
            opt(wrong)
            hint('%s q%d (%s)' % (where, i + 1, wrong))
            check(page.locator(S + '.q-card:visible .kicker', has_text='%d / %d' % (i + 1, n)).count() == 1, '%s q%d: a wrong answer moved the quiz on' % (where, i + 1))
            opt(right)

    def button(text):
        b = page.locator(S + 'button:visible', has_text=text).first
        b.wait_for(state='visible', timeout=8000)
        b.click()

    def finish(sid, before):
        """the star counter repaints about 1.1 s after the award"""
        try:
            page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=6000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %s)' % (sid, stars(), before + 1))
        no_scroll(sid)
        nav_one_line(sid)
        print('ok  %-9s star %d' % (sid, before + 1))

    def nxt(expect):
        page.locator('#next').click()
        page.wait_for_timeout(350)
        check(scene() == expect, 'expected scene %s, got %s' % (expect, scene()))
        no_scroll(expect + ' (on open)')

    # ---------- the practice editor, used like a student ----------
    ED = S + '.ck:visible '
    ta = lambda: page.locator(ED + '.ck-ta')
    code = lambda: ta().input_value()

    def key(label):
        """tap one of the big keys above the code box"""
        k = page.locator(ED + '.ck-key', has_text=re.compile('^' + re.escape(label) + '$'))
        check(k.count() > 0, 'no key %r above the code box' % label)
        k.first.tap()

    def typ(text, words=()):
        """type text: symbols and word keys are tapped on screen, newlines are Enter, the rest is typed"""
        words = sorted(words, key=len, reverse=True)
        i, buf = 0, ''
        while i < len(text):
            w = next((w for w in words if text.startswith(w, i)), None)
            c = text[i]
            if w or c in SYMS or c == '\n':
                if buf:
                    kb.type(buf); buf = ''
                if w:
                    key(w); i += len(w); continue
                if c == '\n':
                    kb.press('Enter')
                else:
                    key(c)
            else:
                buf += c
            i += 1
        if buf:
            kb.type(buf)

    def caret(before=None, after=None):
        """tap the code box just before or just after a piece of the code"""
        ta().click()
        ok = ta().evaluate('''(el, a) => { const v = el.value, p = a.before != null ? v.indexOf(a.before) : v.indexOf(a.after);
            if (p < 0) return false; const i = a.before != null ? p : p + a.after.length; el.setSelectionRange(i, i); return true; }''', {'before': before, 'after': after})
        check(ok, 'the piece %r is not in the code' % (before or after))

    def select(piece):
        """select a piece of the code, as with a long press and the handles"""
        ta().click()
        ok = ta().evaluate('(el, s) => { const p = el.value.indexOf(s); if (p < 0) return false; el.setSelectionRange(p, p + s.length); return true; }', piece)
        check(ok, 'the piece %r is not in the code' % piece)

    def caret_at():
        return ta().evaluate('el => el.selectionStart')

    def run_code():
        page.locator(ED + '.ck-run').click()
        page.wait_for_timeout(300)

    def refused(where, must):
        """the Run was refused: a red hint that says `must`, and at least one goal not ticked"""
        hint(where, must)
        check('no' in page.locator(ED + '.ck-code > .say').get_attribute('class').split(), where + ': the editor did not refuse the code')
        check(page.locator(ED + '.ck-goals li:not(.ck-ok)').count() >= 1, where + ': every goal is ticked although the code is wrong')

    def passed(where):
        cls = page.locator(ED + '.ck-code > .say').get_attribute('class')
        check('no' not in cls.split(), '%s: the editor refused the right code: %r' % (where, norm(page.locator(ED + '.ck-code > .say').inner_text())))
        check(page.locator(ED + '.ck-goals li:not(.ck-ok)').count() == 0, where + ': not every goal is ticked')

    # ---------- the lesson's phone browser ----------
    BR = S + '.l15-phone:visible '

    def tap_link(text, exact=True):
        loc = page.locator(BR + '.l15-page .l15-a', has_text=re.compile('^' + re.escape(text) + '$') if exact else text)
        check(loc.count() > 0, 'no link %r on the phone page; links: %r' % (text, page.locator(BR + '.l15-page .l15-a').all_inner_texts()))
        loc.first.click()
        page.wait_for_timeout(250)

    url = lambda: page.locator(BR + '.l15-url').first.inner_text().strip()

    # ----- 0 welcome -----
    check(scene() == 'welcome', 'the lecture did not open on the welcome scene')
    check(stars() == 0, 'stars should start at 0')
    total = int(page.locator('#starOf').inner_text().replace('/', ''))
    check(total == 16, 'expected 16 star stations, the page says %d' % total)
    no_scroll('welcome')
    page.wait_for_timeout(900)
    shot('welcome')
    page.locator(S + '.btn.big').click()
    page.wait_for_timeout(350)
    check(scene() == 'warm', 'the welcome button did not open the warm-up')

    # ----- 1 warm -----
    n = stars()
    quiz('warm', [('داخل <head>', 'داخل <body>'),
                  ('أظهر رسالة خطأ حمراء وتوقف', 'اعتبر كل ما بعد العنوان جزءاً منه، فصار النص كله كبيراً وعريضاً'),
                  ('وسم (tag)', 'خاصية (attribute)')])
    shot('warm')
    finish('warm', n)

    # ----- 2 race: from Football to Coffee by links only -----
    nxt('race'); n = stars()
    check(url().endswith('/football'), 'race: the race does not start on Football (%s)' % url())
    page.locator(BR + '.l15-back').click()                     # nothing to go back to yet
    check(url().endswith('/football'), 'race: back left the first page')
    tap_link('كأس العالم')
    check(url().endswith('/world-cup'), 'race: the World Cup link did not open its page')
    page.locator(BR + '.l15-back').click()
    check(url().endswith('/football'), 'race: back did not return to Football')
    tap_link('الرياض'); tap_link('السعودية')
    check(page.locator(BR + '.l15-page h1').inner_text().strip() == 'السعودية', 'race: the Saudi Arabia page is not shown')
    shot('race')
    tap_link('القهوة')
    check(url().endswith('/coffee'), 'race: the Coffee page was not reached')
    check('4' in page.locator(S + '.l15-taps').inner_text(), 'race: the taps are not counted (%s)' % page.locator(S + '.l15-taps').inner_text())
    quiz('race', [('زر البحث', 'الروابط (links)')])
    finish('race', n)

    # ----- 3 lists: <ol>, <ul>, <li> -----
    nxt('lists'); n = stars()
    kind = lambda t: page.locator(S + '.l15-kind', has_text=t).first
    kind('<ul>').click(); hint('lists (wrong step)', 'اضغط')
    kind('<ol>').click()
    check(phone.wait_count(page.frame_locator(S + '.ck-frame').locator('ol > li'), 3), 'lists: the list did not become ordered')
    kind('<ul>').click()
    kind('+ <li>').click()
    check(phone.wait_count(page.frame_locator(S + '.ck-frame').locator('ul > li'), 4), 'lists: the new item is not on the phone')
    shot('lists')
    quiz('lists', [('<ul>', '<ol> قائمة مرتّبة (ordered list)'), ('<p>', '<li> عنصر في القائمة (list item)')])
    finish('lists', n)

    # ----- 4 sort: ordered or unordered -----
    nxt('sort'); n = stars()
    OL = ('ترتيب الدوري', 'خطوات صنع القهوة', 'أفضل 5 لاعبين')
    first = True
    for _ in range(6):
        item = page.locator(S + '.sort-card').inner_text()
        is_ol = any(w in item for w in OL)
        if first:
            page.locator(S + ('.b-l15ul' if is_ol else '.b-l15ol')).click(); hint('sort (wrong box)')
            shot('sort')
            first = False
        page.locator(S + ('.b-l15ol' if is_ol else '.b-l15ul')).click()
        page.wait_for_timeout(150)
    finish('sort', n)

    # ----- 5 top5: his two lists -----
    nxt('top5'); n = stars()
    START5 = code(); WAIT5 = START5.index('\n\n') + 1
    check(caret_at() == WAIT5, 'top5: the caret is not waiting on the empty line under the first heading')
    run_code(); refused('top5 (nothing typed)', 'اضغط')
    key('<ol>')                                                 # «↺ من البداية» brings the code back and the caret back to its waiting place
    page.locator(ED + '.ck-reset').click()
    check(code() == START5 and caret_at() == WAIT5, 'top5: after Start over the caret is not waiting on the empty line (%d)' % caret_at())
    LW = ['<ol>', '</ol>', '<ul>', '</ul>', '<li>', '</li>']
    typ('<ul>\n' + ''.join('<li>%s</li>\n' % c for c in ['الهلال', 'النصر', 'الاتحاد', 'الأهلي', '7']) + '</ul>', LW)   # reviewer slips: bullets for the top 5, a one-character item
    run_code(); refused('top5 (unordered top 5)', 'يجب أن تكون مرتّبة')
    select('<ul>'); key('<ol>'); select('</ul>'); key('</ol>')
    run_code(); refused('top5 (one-character item)', 'حرف واحد')
    select('7'); kb.type('التعاون')
    run_code(); refused('top5 (no unordered list yet)', 'أشياء أحتاجها')
    LATE = '\n<ul>\n<li>كرة</li>\n<li>حذاء</li>\n<li>ماء</li>\n</ul>'
    ta().click(); kb.press('Control+End')                       # reviewer slip: the second list after </html>
    typ(LATE, LW)
    run_code(); refused('top5 (list after </html>)', 'بعد')
    select(LATE); kb.press('Delete')
    caret(after='أشياء أحتاجها</h2>\n')
    typ('<p>' + LATE.strip() + '</p>', LW)                      # reviewer slip: the list inside a paragraph
    run_code(); refused('top5 (list inside <p>)', 'داخل عنوان أو فقرة')
    select('<p>'); kb.press('Delete'); select('</p>'); kb.press('Delete')
    select('</li>\n</ol>'); typ('</ol>\n</li>', LW)              # code-kit ckTagProblems: closing tags in the wrong order
    run_code(); refused('top5 (</ol> before </li>)', 'ترتيب الإغلاق')
    select('</ol>\n</li>'); typ('</li>\n</ol>', LW)
    select('أفضل 5 عندي</h2>'); typ('أفضل 5 عندي</h2></h2>')      # an extra closing tag (lesson 14's </h1></h1>)
    run_code(); refused('top5 (</h2></h2>)', 'يُغلق وسماً لم يُفتح')
    select('</h2></h2>'); typ('</h2>')
    run_code(); passed('top5')
    fr = page.frame_locator(S + '.ck-frame')
    check(fr.locator('body > ol > li').count() == 5 and fr.locator('body > ul > li').count() == 3, 'top5: the phone does not show 5 numbered and 3 bulleted items')
    shot('top5')
    finish('top5', n)

    # ----- 6 anatomy of a link -----
    nxt('anatomy'); n = stars()
    page.locator(S + '.l15-p-text').click(); hint('anatomy (text before the tag name)', 'اسم الوسم')
    for p in ('tag', 'href', 'text', 'close'):
        page.locator(S + '.l15-p-' + p).click()
        page.wait_for_timeout(120)
    check(page.locator(S + '.l15-part.l15-on').count() == 4, 'anatomy: the four parts are not all lit')
    tap_link('حقائق عن النادي')
    check(url() == 'facts.html', 'anatomy: the link did not open facts.html (%s)' % url())
    shot('anatomy')
    quiz('anatomy', [('لون الرابط', 'وجهة الرابط: الصفحة التي يذهب إليها الزائر')])
    finish('anatomy', n)

    # ----- 7 kinds: four destinations -----
    nxt('kinds'); n = stars()
    tap_link('حقائق عن النادي')
    check(url() == 'facts.html', 'kinds: the page link did not open facts.html')
    page.locator(BR + '.l15-back').click()
    tap_link('كرة القدم في الموسوعة')
    check(url().startswith('https://') and url().endswith('/football'), 'kinds: the outside link did not open the encyclopedia (%s)' % url())
    page.locator(BR + '.l15-back').click()
    check(url() == 'index.html', 'kinds: back did not return to index.html')
    tap_link('انزل إلى اللاعبين ↓')
    check(url() == 'index.html#players', 'kinds: the #players link did not stay on the page (%s)' % url())
    # like a real browser: the players heading comes to the top, or the page scrolls as far down as it can
    jump = page.evaluate("""(() => { const p = document.querySelector('#stage .l15-page'), h = p.querySelector('[data-l15id=players]');
        return { top: h.getBoundingClientRect().top - p.getBoundingClientRect().top, y: p.scrollTop, end: p.scrollHeight - p.clientHeight - p.scrollTop, h: p.clientHeight }; })()""")
    check(jump['y'] > 0 and 0 <= jump['top'] < jump['h'] and (jump['top'] < 60 or jump['end'] < 2), 'kinds: the page did not scroll down to the players (%r)' % jump)
    tap_link('القهوة في تبويب جديد')
    check(page.locator(BR + '.l15-tabs b').inner_text() == '2', 'kinds: no second tab')
    check(url().endswith('/coffee'), 'kinds: the new tab does not show Coffee')
    page.locator(BR + '.l15-tabs').click()
    check(url().startswith('index.html'), 'kinds: the tab button did not go back to the first tab')
    check(page.locator(S + '.l15-checks li.l15-ok').count() == 4, 'kinds: the four kinds are not all ticked')
    shot('kinds')
    quiz('kinds', [('إلى صفحة اسمها players.html', 'إلى العنصر الذي فيه id="players" في الصفحة نفسها'), ('تحذف الرابط', 'تفتح الرابط في تبويب جديد')])
    finish('kinds', n)

    # ----- 8 pages: index.html and facts.html link to each other -----
    nxt('pages'); n = stars()
    on_empty = lambda: code()[caret_at() - 1] == '\n' and code()[caret_at()] == '\n'
    check(on_empty() and code()[caret_at() - 5:caret_at()] == '</p>\n', 'pages: the caret is not waiting on the empty line under the paragraph')
    key('<a href="'); kb.type('facts.html'); key('">'); key('</a>'); kb.type('حقائق')     # reviewer slip: the words outside the link
    run_code(); refused('pages (words outside <a>)', 'اكتب بين')
    select('<a href="facts.html"></a>حقائق')
    typ('<a href="/facts.html">حقائق</a>')                                                   # reviewer slip: a path from the root
    run_code(); refused('pages (/facts.html)', 'لا تبدأ المسار')
    select('<a href="/facts.html">حقائق</a>')
    typ("<a href='facts.html'>حقائق عن النادي</a>")                                       # single quote marks are fine
    run_code(); passed('pages index.html')
    page.locator(S + '.l15-ftab', has_text='facts.html').click()
    check('facts.html' in page.locator(ED + '.ck-file').inner_text(), 'pages: the facts.html tab did not open its file')
    START8 = code(); WAIT8 = START8.index('\n\n') + 1
    key('<a href="'); page.locator(ED + '.ck-reset').click()                               # Start over keeps the waiting caret
    check(code() == START8 and caret_at() == WAIT8, 'pages: after Start over the caret is not waiting on the empty line')
    caret(after='</title>')                                                                  # reviewer slip: the link inside <head>
    typ('<a href="index.html">الرئيسية</a>')
    run_code(); refused('pages (link inside <head>)', 'داخل')
    select('<a href="index.html">الرئيسية</a>'); kb.press('Delete')
    caret(after='بريدة.</p>\n')
    key('<a href="'); kb.type('index.html'); key('">'); kb.type('الرئيسية'); key('</a>')
    run_code(); passed('pages facts.html')
    check(url() == 'facts.html', 'pages: the phone does not show facts.html after its Run')
    tap_link('الرئيسية')
    check(url() == 'index.html', 'pages: the link back did not open index.html')
    tap_link('حقائق عن النادي')
    check(url() == 'facts.html', 'pages: the link did not open facts.html')
    check(page.locator(S + '.chip.l15-trip.l15-done').count() == 2, 'pages: the two trips are not ticked')
    shot('pages')
    finish('pages', n)

    # ----- 9 paths -----
    nxt('paths'); n = stars()
    piece = lambda t: page.locator(S + '.l15-piece', has_text=re.compile('^' + re.escape(t) + '$')).first.click()
    built = lambda: page.locator(S + '.l15-built').inner_text().strip()
    for p in ('../', 'images/', 'stadium.jpg'):
        piece(p)
    check(built() == '../images/stadium.jpg', 'paths: the pieces did not build the path (%s)' % built())
    button('تحقّق'); hint('paths (../ from index.html)', 'لا تحتاج')
    for _ in range(3):
        button('احذف قطعة')
    for path in (['images/', 'stadium.jpg'], ['facts.html'], ['../', 'images/', 'logo.png'], ['../', 'index.html']):
        for p in path:
            piece(p)
        if path == ['../', 'images/', 'logo.png']:
            shot('paths')
        button('تحقّق')
        page.wait_for_timeout(200)
    quiz('paths', [('مسار نسبي (relative path)', 'مسار مطلق: العنوان كاملاً (absolute path)'), ('احذف الملف', 'اصعد مجلداً واحداً إلى الأعلى')])
    finish('paths', n)

    # ----- 10 pictures: three pictures with src, alt and width -----
    nxt('pictures'); n = stars()
    check(code()[caret_at():caret_at() + 1] == '\n' and code()[caret_at() - 1] == '\n', 'pictures: the caret is not waiting on the empty line')
    key('<img src="'); kb.type('images/stadium.jpg'); key('" alt="'); kb.type('ملعب النادي'); key('"'); key('width="'); kb.type('200'); key('"')
    kb.press('Enter')                                                                          # reviewer slip: the tag has no >
    key('<img src="'); kb.type('images/teem.jpg'); key('" alt="'); kb.type('فريق النادي'); key('">'); kb.press('Enter')   # a misspelt file
    key('<img src="'); kb.type('/images/logo.png'); key('" alt="'); kb.type('شعار النادي'); key('">'); typ('</img>')       # a path from the root, and </img>
    run_code(); refused('pictures (no >)', 'ينقصه')
    caret(after='width="200"'); key('>')
    run_code(); refused('pictures (</img>)', 'لا يُغلق')
    select('</img>'); kb.press('Delete')
    run_code(); refused('pictures (images/teem.jpg)', 'لا توجد صورة بهذا المسار')
    check(page.locator(BR + '.l15-page .l15-broken', has_text='فريق النادي').count() == 1, 'pictures: the broken picture does not show its alt text')
    select('teem'); kb.type('team')
    run_code(); refused('pictures (/images/logo.png)', 'لا تبدأ المسار')
    select('/images/logo.png'); kb.type('images/logo.png')
    prev = 'width="200"'
    for bad, must in (('width="2000"', 'لا يصغّر'), ('width=200', 'width="…"'), ('width="200px"', 'بلا')):   # reviewer slips on the width
        select(prev); typ(bad)
        run_code(); refused('pictures (%s)' % bad, must)
        prev = bad
    select(prev); typ('width="200"')
    select('" width="200"'); typ('"width="200"')                   # code-kit ckTagProblems: an attribute glued to the quote before it
    run_code(); refused('pictures (alt="…"width="200")', 'ملتصقاً')
    select('"width="200"'); typ('" width="200"')
    run_code(); passed('pictures')
    check(page.locator(BR + '.l15-page img.l15-img').count() == 3 and page.locator(BR + '.l15-page .l15-broken').count() == 0, 'pictures: the phone does not show three pictures')
    check(page.locator(BR + '.l15-page img.l15-img').first.get_attribute('width') == '200', 'pictures: width="200" is not used')
    ws = page.evaluate("[...document.querySelectorAll('#stage .l15-page img.l15-img')].map(i => Math.round(i.getBoundingClientRect().width))")
    check(ws[0] == 200 and ws[1] > 250, 'pictures: width="200" does not make the picture smaller than one with no width (%r)' % ws)
    shot('pictures')
    finish('pictures', n)

    # ----- 11 alt: switch the pictures off -----
    nxt('alt'); n = stars()
    check(page.locator(BR + '.l15-page img.l15-img').count() == 3, 'alt: the three pictures are not shown')
    button('أطفئ الصور')
    check(page.locator(BR + '.l15-page .l15-broken').count() == 3, 'alt: the alt text did not replace the pictures')
    check(page.locator(BR + '.l15-page .l15-broken', has_text='ملعب النادي الأخضر').count() == 1, 'alt: the stadium alt text is not shown')
    shot('alt')
    quiz('alt', [('لا شيء أبداً', 'النص البديل الذي يصفها (alt)'), ('صورة', 'ملعب كرة قدم أخضر، وحوله مدرجات فيها جمهور'), ('.jpg', '.png'), ('.html', '.jpg')])
    finish('alt', n)

    # ----- 12 mystery: three broken pictures -----
    nxt('mystery'); n = stars()
    run_code(); refused('mystery (all broken)', 'قارن اسم المجلد')
    check(page.locator(BR + '.l15-page .l15-broken').count() == 3, 'mystery: the three pictures are not broken at the start')
    select('img/stadium.jpg'); kb.type('/images/stadium.jpg')                                 # reviewer slip: a path from the root
    run_code(); refused('mystery (/images/stadium.jpg)', 'لا تبدأ المسار')
    select('/images/stadium.jpg'); kb.type('images/stadium.jpg')
    run_code(); refused('mystery (team misspelt)', 'اقرأ اسم الملف')
    check(page.locator(S + '.l15-clue.l15-done').count() == 1, 'mystery: the first clue is not solved')
    select('teem.jpg'); kb.type('ball.jpg')                                                   # reviewer slip: a different picture
    run_code(); refused('mystery (a different picture)', 'صورة أخرى')
    select('ball.jpg'); kb.type('team.jpg')
    run_code(); refused('mystery (logo extension)', 'آخر الاسم')
    shot('mystery')
    select('logo.jpg'); kb.type('logo.png')
    select(' alt="شعار النادي"'); kb.press('Delete')                                         # reviewer slip: the alt text deleted
    run_code(); refused('mystery (alt deleted)', 'لا تحذف النص البديل')
    caret(after='images/logo.png"'); typ(' alt="شعار النادي"')
    run_code(); passed('mystery')
    check(page.locator(S + '.l15-clue.l15-done').count() == 3 and page.locator(BR + '.l15-page .l15-broken').count() == 0, 'mystery: not every picture is fixed')
    quiz('mystery', [('حجم الشاشة', 'المسار: اسم المجلد، واسم الملف، والامتداد')])
    finish('mystery', n)

    # ----- 13 piclink: the logo is a link -----
    nxt('piclink'); n = stars()
    START13 = code()
    check(caret_at() == START13.index('<img'), 'piclink: the caret is not waiting before <img')
    key('<a href="'); kb.type('index.html'); key('">'); key('</a>')                          # reviewer slip: an empty link before the logo
    run_code(); refused('piclink (empty link)', 'ليس داخل رابطك')
    page.locator(ED + '.ck-reset').click()                                                    # Start over: the caret waits before <img again
    check(code() == START13 and caret_at() == START13.index('<img'), 'piclink: after Start over the caret is not waiting before <img')
    key('<a href="'); kb.type('index.html'); key('">')
    caret(after='</h1>'); key('</a>')                                                          # reviewer slip: </a> after the heading
    run_code(); refused('piclink (</a> after the heading)', 'جاء بعد العنوان')
    select('</a>'); kb.press('Delete')
    caret(after='width="80">'); key('</a>')
    select(' alt="شعار نادي الصقور"'); kb.press('Delete')                                   # reviewer slip: the logo's alt deleted
    run_code(); refused('piclink (alt deleted)', 'لا تحذف النص البديل')
    caret(after='images/logo.png"'); typ(' alt="شعار نادي الصقور"')
    run_code(); passed('piclink')
    page.locator(BR + '.l15-page .l15-a img').click()
    page.wait_for_timeout(250)
    check(url() == 'index.html', 'piclink: tapping the logo did not open index.html')
    shot('piclink')
    finish('piclink', n)

    # ----- 14 alone: the third page -----
    nxt('alone'); n = stars()
    check('⏱' in page.locator(S + '.ck-timer').inner_text(), 'alone: no clock')
    W = ['href', 'img', 'src', 'alt', 'li', '.html', 'images/']
    typ('<p><a href="index.html"></a> · <a href="facts.html"></a> · <a href="gallery.html"></a></p>\n<h1>معرض الصور</h1>\n'
        '<img src="images/bal.jpg" alt="كرة على العشب الأخضر" width=200>', W)                  # reviewer slips: links with no words, a misspelt file, width=200
    run_code(); refused('alone (links with no words)', 'رابط بلا كلمات')
    for page_, words in (('index.html', 'الرئيسية'), ('facts.html', 'حقائق'), ('gallery.html', 'الصور')):
        caret(after=page_ + '">'); kb.type(words)
    NAVL = '<p><a href="index.html">الرئيسية</a> · <a href="facts.html">حقائق</a> · <a href="gallery.html">الصور</a></p>'
    check(NAVL in code(), 'alone: the nav line is not as typed')
    run_code(); refused('alone (broken picture)', 'صورة مكسورة')
    select('bal.jpg'); kb.type('ball.jpg')
    LIST = '\n<ul>\n<li>كرة</li>\n<li>حذاء</li>\n<li>ماء</li>\n</ul>'
    ta().click(); kb.press('Control+End')                                                     # reviewer slip: the list after </html>
    typ(LIST, W)
    run_code(); refused('alone (list after </html>)', 'بعد')
    select(LIST); kb.press('Delete')
    caret(after='width=200>')
    typ(LIST + '\n<li>قميص</li>', W)                                                          # reviewer slip: an item outside the list
    run_code(); refused('alone (<li> outside the list)', 'خارج القائمة')
    select('\n<li>قميص</li>'); kb.press('Delete')
    run_code(); refused('alone (width=200)', 'width="…"')
    select('width=200'); typ('width="200"')
    select(NAVL + '\n'); kb.press('Delete')                                                   # reviewer slip: the three links at the bottom
    caret(after='</ul>'); typ('\n' + NAVL, W)
    run_code(); refused('alone (links at the bottom)', 'قبل العنوان')
    select('\n' + NAVL); kb.press('Delete')
    caret(before='<h1>'); typ(NAVL + '\n', W)
    run_code(); passed('alone')
    page.locator(S + '.chip.l15-trip').first.wait_for(state='visible', timeout=3000)
    check(url() == 'gallery.html', 'alone: the phone does not show gallery.html')
    tap_link('الرئيسية'); check(url() == 'index.html', 'alone: Home did not open index.html')
    tap_link('حقائق'); check(url() == 'facts.html', 'alone: Facts did not open facts.html')
    tap_link('الصور'); check(url() == 'gallery.html', 'alone: Pictures did not open gallery.html')
    check(page.locator(S + '.chip.l15-trip.l15-done').count() == 3, 'alone: the three pages are not ticked')
    shot('alone')
    finish('alone', n)

    # ----- 15 dict -----
    nxt('dict'); n = stars()
    terms = {'list': 'قائمة', 'ordered list': 'قائمة مرتّبة', 'unordered list': 'قائمة غير مرتّبة', 'list item': 'عنصر في القائمة', 'link (hyperlink)': 'رابط',
             'href': 'وجهة الرابط', 'image': 'صورة', 'source (src)': 'مصدر الصورة', 'alternative text (alt)': 'نص بديل يصف الصورة',
             'relative path': 'مسار نسبي', 'absolute path': 'مسار مطلق'}
    for k in range(len(terms)):
        page.locator(S + '.kicker', has_text='%d / %d' % (k + 1, len(terms))).wait_for(state='visible', timeout=5000)
        word = page.locator(S + '.bigen').inner_text().strip()
        check(word in terms, 'dict: unknown word %r' % word)
        if k == 0:
            others = [norm(t) for t in page.locator(S + '.opt').all_inner_texts() if norm(t) != terms[word]]
            opt(others[0]); hint('dict')
            shot('dict')
        opt(terms[word])
    finish('dict', n)
    check(page.locator(S + '.term').count() == len(terms), 'dict: the table of terms is incomplete')
    check('⁦' in page.locator(S + '.term small').nth(1).inner_text() or '<ol>' in page.locator(S + '.terms').inner_text(), 'dict: the code in the terms is missing')

    # ----- 16 teach -----
    nxt('teach'); n = stars()
    for i in range(2):
        c = page.locator(S + '.teachcard').nth(i)
        c.locator('.btn').click()
        c.locator('.chk').click()
    shot('teach')
    page.locator(S + '.opt.ltr').nth(0).click()
    finish('teach', n)

    # ----- finale -----
    nxt('finale')
    text = page.locator('#stage').inner_text()
    check('15 سؤالاً' in text and 'من 21' in text, 'finale: the homework card must say 15 questions and out of 21')
    check('السؤال 14' in text and 'على ورقة' in text, 'finale: the text and file questions are not restated')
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
        if scene() != 'dict':   # “Today’s dictionary” is the shared kit's name (lesson 14 wraps there too): not this lesson's to change
            nav_one_line(scene() + ' (English)')
        check(len(page.locator('#stage .sc-title, #stage .w-line').first.inner_text().strip()) > 3, scene() + ' (English): the scene did not render')
        if scene() in ('kinds', 'pages', 'mystery', 'paths'):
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
