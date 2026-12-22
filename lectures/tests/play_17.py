"""Plays lesson 17 from start to finish like a student, on a 375x812 phone, with real taps and real typing.
The code is typed into the practice editor the way Mazen types it: the symbol keys (< > / " = !) and the word keys
are tapped on the screen, everything else comes from the keyboard. Wrong answers a reviewer would try are typed too,
and the test checks that they are refused (no tick, a red hint, no star).
Run:  python tests/play_17.py   (after  python build.py 17)
Prints one line per station and a final  RESULT: PASS 17 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '17'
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
        check('`' not in page.locator('#stage').inner_text(), '%s: a backtick shows on the screen (code not turned into a code chip)' % where)
        # in Arabic a bare < or > between words shows mirrored (< as >): every sign on the screen sits in a code chip or isolate marks
        bare = page.evaluate(r"""() => document.documentElement.dir !== 'rtl' ? [] :
            [...document.querySelectorAll('#stage .sc-title, #stage .sc-sub, #stage .say, #stage .q-text, #stage .opt, #stage .mission, #stage .ck-goals li, #stage .kicker')]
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
    ta = lambda: page.locator(S + '.ck-ta')
    code = lambda: ta().input_value()

    def key(label):
        """tap one of the big keys above the code box"""
        k = page.locator(S + '.ck-key', has_text=re.compile('^' + re.escape(label) + '$'))
        check(k.count() > 0, 'no key %r above the code box' % label)
        k.first.tap()

    def focus(where='end'):
        """tap the code box, then put the caret at the start or the end of the code"""
        ta().click()
        kb.press('Control+Home' if where == 'start' else 'Control+End')

    def typ(text, words=()):
        """type text: symbols and word keys are tapped on screen, newlines are Enter, the rest is typed.
        A word is the key's text, or (text, label) when the key types more than its label (' width="' under 'width="')"""
        words = sorted(((w, w) if isinstance(w, str) else w for w in words), key=lambda w: len(w[0]), reverse=True)
        i, buf = 0, ''
        while i < len(text):
            w = next((w for w in words if text.startswith(w[0], i)), None)
            c = text[i]
            if w or c in SYMS or c == '\n':
                if buf:
                    kb.type(buf); buf = ''
                if w:
                    key(w[1]); i += len(w[0]); continue
                if c == '\n':
                    kb.press('Enter')
                else:
                    key(c)
            else:
                buf += c
            i += 1
        if buf:
            kb.type(buf)

    def go_line(n):
        """tap the end of line n (1-based). Long lines wrap on a phone, so ArrowDown would count screen lines, not code lines"""
        tap_at(sum(len(l) + 1 for l in code().split('\n')[:n]) - 1)

    def run_code():
        page.locator(S + '.ck-run').click()
        page.wait_for_timeout(250)

    def goal_ok(i):
        return 'ck-ok' in (page.locator(S + '.ck-goals li').nth(i).get_attribute('class') or '').split()

    def u16(i):
        """the textarea counts in UTF-16 units: an emoji such as 📢 is two of them, one character in Python"""
        return len(code()[:i].encode('utf-16-le')) // 2

    def select(text, start=0):
        """select a piece of the code, as his long-press and drag does"""
        i = code().find(text, start)
        check(i >= 0, 'cannot find %r in the code' % text)
        ta().evaluate('(t, r) => { t.focus(); t.setSelectionRange(r[0], r[1]); }', [u16(i), u16(i + len(text))])

    def tap_at(i):
        """tap the code at character i (the caret lands there)"""
        ta().evaluate('(t, i) => { t.focus(); t.setSelectionRange(i, i); }', u16(i))

    def caret():
        """where the caret is, as a Python character index"""
        u, s = ta().evaluate('t => t.selectionStart'), code()
        return next((i for i in range(len(s) + 1) if len(s[:i].encode('utf-16-le')) // 2 >= u), len(s))

    def msg_kind():
        return page.locator(S + '.ck-code .say').get_attribute('class') or ''

    def refused(where, n, has=None, goal=None):
        """after Run: a red hint (with `has`), the goal `goal` not ticked, and no star"""
        check('no' in msg_kind().split(), where + ': the wrong code was accepted (no red hint)')
        hint(where, has)
        if goal is not None:
            check(not goal_ok(goal), '%s: goal %d is ticked for wrong code' % (where, goal + 1))
        check(stars() == n, where + ': a star was given for wrong code')

    frame = lambda: page.frame_locator(S + '.ck-frame')
    undo = lambda: page.locator(S + '.ck-undo').click()
    # the attribute keys type a leading space: ' controls', ' width="' (he types the value, then taps the " key)
    CONTROLS = (' controls', 'controls')
    att = lambda a: (' %s="' % a, '%s="' % a)
    words_alone = ['video', CONTROLS, att('poster'), att('width'), att('title'), 'figure', 'figcaption', att('alt')]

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

    # ----- 1 warm: three questions from lesson 16 -----
    n = stars()
    wrong_then_right('warm', '<td>', '<tr>')
    shot('warm')
    wrong_then_right('warm', 'أن يكونا قريبين فقط', 'for في التسمية يساوي id الحقل')
    wrong_then_right('warm', 'يرسل النموذج فارغاً', 'يوقف الإرسال ويطلب منك ملء الحقل')
    finish('warm', n)

    # ----- 2 reader: the screen reader hook -----
    nxt('reader'); n = stars()
    button('▶ شغّل قارئ الشاشة')
    page.wait_for_function('() => (document.querySelector("#stage .l17-sr") || {}).textContent.includes("IMG_2041.jpg")', timeout=8000)
    check(page.locator(S + '.l17-focus').count() == 1, 'reader: the element being read is not framed')
    shot('reader')
    wrong_then_right('reader', 'الصورتان لملعب وكأس', 'لا شيء: لا أعرف ما في الصورتين، ولا أين يذهب الرابطان')
    button('▶ الصفحة نفسها، مكتوبة جيداً')
    page.locator(S + '.l17-cmp').wait_for(state='visible', timeout=20000)
    check('ترتيب الدوري كاملًا' in page.locator(S + '.l17-site').inner_text(), 'reader: the good page does not say where the link goes')
    wrong_then_right('reader', 'الصور صارت أكبر', 'نص بديل alt يصف كل صورة، ونص رابط يقول أين يذهب')
    finish('reader', n)

    # ----- 3 player: the drawn play buttons -----
    nxt('player'); n = stars()
    vol = page.locator(S + '.l17-pb', has_text='🔊')
    vol.click(); hint('player (mute before play)')           # refused: the first ask is play
    check(page.locator(S + '.l17-lg.l17-on').count() == 0, 'player: a wrong button lit the legend')
    page.locator(S + '.l17-ppb').click()                      # play
    page.wait_for_timeout(31500)                               # the reviewer waited past the 30 s clip while the tutor talked
    check(page.locator(S + '.l17-ppb').inner_text() == '❚❚', 'player: the clip stopped at its end before pause was learnt (pause can never be tapped)')
    page.locator(S + '.l17-ppb').click()                      # pause
    check(page.locator(S + '.l17-lg.l17-on').count() == 2, 'player: pause was not counted')
    tr = page.locator(S + '.l17-ptrack'); box = tr.bounding_box()
    tr.click(position={'x': box['width'] * 0.9, 'y': box['height'] / 2})   # seek near the end
    check(page.locator(S + '.l17-ptm').inner_text().split(' / ')[0] != '0:00', 'player: seeking did not move the time')
    page.locator(S + '.l17-pb', has_text='🔊').click()        # mute
    page.locator(S + '.l17-pb', has_text='⛶').click()         # full screen
    check(page.locator(S + '.l17-lg.l17-on').count() == 5, 'player: not all five buttons were learnt')
    page.wait_for_timeout(1900)
    shot('player')
    wrong_then_right('player', 'poster', 'controls')
    finish('player', n)

    # ----- 4 audio: <audio> without and with controls -----
    nxt('audio'); n = stars()
    check(caret() == code().index('></audio>'), 'audio: the caret does not wait inside the opening tag')
    run_code(); refused('audio (no controls)', n, 'controls', 2)
    check(frame().locator('.l17-au').count() == 0, 'audio: a player shows without controls')
    focus(); typ(' controls', [CONTROLS])                     # refused: controls after </audio>, outside the tag
    run_code(); refused('audio (controls outside the tag)', n, 'خارج وسم الفتح', 2)
    page.locator(S + '.ck-reset').click()
    check(caret() == code().index('></audio>'), 'audio: start over did not bring the caret back')
    ta().focus(); kb.type('controls')                          # refused: typed with no space, src="goal.mp3"controls
    run_code(); refused('audio (controls glued to the quote)', n, 'ملتصق', 0)
    page.locator(S + '.ck-reset').click()
    ta().focus(); typ(' controls', [CONTROLS])
    check('<audio src="goal.mp3" controls></audio>' in code(), 'audio: the controls key did not type a space first (%r)' % code())
    focus(); typ('</audio>')                                   # refused: an extra </audio>
    run_code(); refused('audio (an extra </audio>)', n, 'زائد', 3)
    ta().focus()
    for _ in range(8):
        kb.press('Backspace')
    run_code()
    check(all(goal_ok(i) for i in range(4)) and 'ok' in msg_kind(), 'audio: the right code was refused')
    frame().locator('.l17-pp').click()
    check(frame().locator('.l17-say').is_visible(), 'audio: pressing play in the preview did nothing')
    shot('audio')
    wrong_then_right('audio', 'رسالة خطأ حمراء', 'لا شيء: الصوت في الصفحة، لكن بلا أزرار فلا يظهر')
    finish('audio', n)

    # ----- 5 video: width and poster -----
    nxt('video'); n = stars()
    check(caret() == code().index('></video>'), 'video: the caret does not wait inside the opening tag')
    run_code(); refused('video (too wide)', n, 'أعرض من الجوال', 2)
    ta().focus(); typ('width="300"')                           # refused: typed with no space, controlswidth="300"
    run_code(); refused('video (controlswidth)', n, 'ملتصقتان', 0)
    select('width="300"'); kb.press('Backspace')
    ta().focus(); kb.type(' width=300')                        # refused: no quote marks
    run_code(); refused('video (width without quotes)', n, 'علامتي تنصيص', 2)
    ta().focus()                                               # back to the box: the caret is where he left it
    for _ in range(3):
        kb.press('Backspace')
    kb.type("'300'")                                           # single quotes are fine
    run_code()
    check(goal_ok(2), "video: width='300' in single quotes was refused")
    refused('video (no poster)', n, 'poster', 3)
    ta().focus(); typ(' poster="match.jpg', [att('poster')])  # refused: the closing quote is missing
    run_code(); refused('video (a quote mark missing)', n, 'ناقصة', 0)
    ta().focus(); key('"')
    check('<video src="match.mp4" controls width=\'300\' poster="match.jpg"></video>' in code(), 'video: the keys did not type the tag as planned (%r)' % code())
    run_code()
    check(all(goal_ok(i) for i in range(5)), 'video: the right code was refused')
    check('300px' in (frame().locator('.l17-vd').get_attribute('style') or ''), 'video: the preview is not 300 wide')
    frame().locator('.l17-big').click()
    shot('video')
    wrong_then_right('video', 'اسم الفيديو', 'صورة تظهر مكان الفيديو قبل أن يبدأ التشغيل')
    finish('video', n)

    # ----- 6 embed: Share, Embed a map, Copy HTML, paste -----
    nxt('embed'); n = stars()
    page.locator(S + '.l17-mbtn', has_text='الاتجاهات').click(); hint('embed (directions)')
    page.locator(S + '.l17-mbtn', has_text='مشاركة').click()
    page.locator(S + '.l17-mtab', has_text='إرسال رابط').click(); hint('embed (a link, not an embed)', 'بعيداً')
    page.locator(S + '.l17-mtab', has_text='تضمين خريطة').click()
    shot('embed-share')
    button('نسخ HTML')
    ta().wait_for(state='visible', timeout=4000)
    check(caret() == len(code()), 'embed: the caret does not wait on the empty last line')
    key('📋 لصق')
    check('<iframe src="https://www.google.com/maps/embed' in code(), 'embed: the paste key did not paste the map code')
    run_code(); refused('embed (600 wide)', n, '600', 2)
    ta().focus(); key('📋 لصق')                                # refused: pasted twice
    run_code(); refused('embed (two maps)', n, 'واحدة', 1)
    undo()
    check(code().count('<iframe') == 1, 'embed: undo did not remove the second map')
    select('600'); kb.type('300')
    tap_at(code().index('></iframe>')); typ('title="خريطة ملعب النادي"')   # refused: typed with no space, "450"title=
    run_code(); refused('embed (title glued to the quote)', n, 'ملتصق', 0)
    select('title="خريطة ملعب النادي"'); kb.press('Backspace')
    typ(' title=""', [att('title')])                           # refused: an empty title
    run_code(); refused('embed (empty title)', n, 'قصير', 3)
    ta().focus(); kb.press('ArrowLeft'); kb.type('خريطة ملعب النادي')
    run_code()
    check(all(goal_ok(i) for i in range(5)), 'embed: the right code was refused')
    check(frame().locator('.l17-pin').is_visible() and '300px' in frame().locator('.l17-if').get_attribute('style'), 'embed: the preview has no 300-wide map')
    shot('embed')
    wrong_then_right('embed', 'رابط يفتح موقع الخرائط', 'إطار يعرض صفحة من موقع آخر داخل صفحتك')
    finish('embed', n)

    # ----- 7 which: audio, video or iframe -----
    nxt('which'); n = stars()
    first = True
    for _ in range(6):
        item = page.locator(S + '.sort-card').inner_text()
        right = '.b-l17a' if '.mp3' in item else '.b-l17v' if '.mp4' in item else '.b-l17i'
        if first:
            page.locator(S + ('.b-l17i' if right != '.b-l17i' else '.b-l17v')).click(); hint('which (wrong bin)')
            shot('which')
            first = False
        page.locator(S + right).click()
        page.wait_for_timeout(150)
    wrong_then_right('which', '<audio>', 'بالتضمين (embed): الوسم <iframe>')
    finish('which', n)

    # ----- 8 figure: two more pictures in <figure> with a caption -----
    nxt('figure'); n = stars()
    check(caret() == code().index('\n<img src="team.jpg"'), 'figure: the caret does not wait on the empty line above the team picture')
    key('<figure>')
    go_line(7); key('<figcaption>…</figure>')
    kb.press('End'); kb.type('فريقنا')                         # refused below: the caption typed after </figcaption>
    go_line(9); key('<figure>')
    go_line(11); key('<figcaption>…</figure>'); kb.type('جمهورنا')
    run_code(); refused('figure (empty caption, text outside it)', n, 'فارغ', 2)
    check(goal_ok(0) and goal_ok(1), 'figure: the three figures are not counted')
    select('فريقنا'); kb.press('Backspace')
    tap_at(code().index('</figcaption>', code().index('team.jpg'))); kb.type('فريقنا')
    key('<figcaption>…</figure>')                              # refused: the caption key tapped twice, a caption inside a caption
    run_code(); refused('figure (a caption inside a caption)', n, 'تعليق داخل تعليق', 2)
    check(not goal_ok(3), 'figure: the extra </figcaption> and </figure> were not refused')
    undo()
    run_code()
    check(all(goal_ok(i) for i in range(4)), 'figure: the right code was refused')
    check(frame().locator('figure').count() == 3 and frame().locator('figcaption').nth(1).inner_text().strip() == 'فريقنا', 'figure: the preview does not show three captioned figures')
    shot('figure')
    wrong_then_right('figure', 'لا فرق بينهما', 'التعليق يراه كل الزوار تحت الصورة، والنص البديل يُقرأ مكان الصورة لمن لا يراها')
    finish('figure', n)

    # ----- 9 entity: &lt;h1&gt; and &copy; -----
    nxt('entity'); n = stars()
    check(caret() == code().index('\n', code().index('<h1>')), 'entity: the caret does not wait at the end of the <h1> line')
    run_code(); refused('entity (a real <h1>)', n, '&lt;', 0)
    check(frame().locator('h1').count() == 1, 'entity: the browser did not turn the sentence into a heading')
    ta().focus()
    for _ in range(4):
        kb.press('Backspace')
    key('&lt;'); kb.type('h1'); key('&gt;')
    focus(); kb.press('Enter'); typ('<p>&copy 2026 نادي الصقور</p>')   # refused: no ; at the end of &copy
    run_code(); refused('entity (&copy without ;)', n, 'ينتهي', 1)
    select('&copy'); kb.type('&Copy;')                         # refused: a capital C
    run_code(); refused('entity (&Copy;)', n, 'بحروف صغيرة', 1)
    select('&Copy;'); key('&copy;')
    run_code()
    check(all(goal_ok(i) for i in range(3)), 'entity: the right code was refused')
    body = frame().locator('body').inner_text()
    check('<h1>' in body and '©' in body and frame().locator('h1').count() == 0, 'entity: the preview does not show <h1> and ©')
    shot('entity')
    wrong_then_right('entity', 'الكلمة copy', '©')
    wrong_then_right('entity', '&and;', '&amp;')
    finish('entity', n)

    # ----- 10 tab: the Tab test -----
    nxt('tab'); n = stars()
    tab, typek, enter = (page.locator(S + '.l17-k', has_text=t) for t in ('Tab', 'اكتب', 'Enter'))
    enter.click(); hint('tab (Enter before Tab)', 'Tab')
    tab.click()
    check('الاسم، حقل تحرير، إلزامي' in page.locator(S + '.l17-srline').inner_text(), 'tab: the screen reader line does not read the label')
    for _ in range(3):
        tab.click()
    check('شريط العنوان' in page.locator(S + '.l17-srline').inner_text(), 'tab: four Tabs did not reach the address bar (the <div> must be skipped)')
    shot('tab')
    wrong_then_right('tab', 'حقل الاسم', 'زر «إرسال»')
    ta().wait_for(state='visible', timeout=4000)
    check(caret() == code().index(' class="send">'), 'tab: the caret does not wait after <div')
    focus(); kb.press('Enter'); typ('<button>إرسال</button>', ['button'])   # refused: a button after </form>
    run_code(); refused('tab (button outside the form)', n, 'خارج النموذج', 0)
    select('\n<button>إرسال</button>'); kb.press('Backspace')
    div = '<div class="send">إرسال</div>'
    select(div); typ('<input type="submit" value="إرسال">')   # refused: a real button, but not the <button> tag of this lesson
    run_code(); refused('tab (input type=submit)', n, 'نستعمل الوسم', 0)
    select('<input type="submit" value="إرسال">'); typ(div)
    tap_at(code().index(' class="send">'))
    for _ in range(3):
        kb.press('Backspace')
    key('button')                                              # refused: <button class="send">إرسال</div>
    run_code(); refused('tab (</div> closes the button)', n, 'غيّر', 2)
    go_line(8); typ('</button>', ['button'])                   # refused: the hint's </button> added, </div> still there
    run_code(); refused('tab (an extra </div>)', n, 'زائد', 2)
    select('</div></button>'); typ('</button>', ['button'])
    check('<button class="send">إرسال</button>' in code(), 'tab: the button was not typed as planned (%r)' % code().split('\n')[7])
    run_code()
    check(all(goal_ok(i) for i in range(3)) and 'ok' in msg_kind(), 'tab: the real button was refused')
    for _ in range(4):
        tab.click()                                            # name, email, message, Send
    check('إرسال، زر' in page.locator(S + '.l17-srline').inner_text(), 'tab: Tab does not reach the real button')
    enter.click(); hint('tab (required box empty)', 'يُرجى ملء هذا الحقل')
    typek.click(); tab.click(); typek.click(); tab.click(); typek.click(); tab.click()
    enter.click()
    page.locator(S + '.l17-sent').wait_for(state='visible', timeout=3000)
    shot('tab-sent')
    finish('tab', n)

    # ----- 11 habits: the page checker -----
    nxt('habits'); n = stars()
    wrong_then_right('habits', 'alt="صورة"', 'alt="ملعب النادي في الليل، والجمهور يشجّع"')
    opt('ترتيب الدوري كاملًا')
    wrong_then_right('habits', '<h1> مرة ثانية', '<h2>')
    shot('habits')
    page.locator(S + '.l17-fix .kicker', has_text='4 / 6').wait_for(state='visible', timeout=5000)
    check('placeholder' not in page.locator(S + '.l17-fix .ck-show').first.inner_text(), 'habits: the box with no label has a placeholder (it would be read as its name)')
    wrong_then_right('habits', 'نص إرشادي (placeholder) مكان التسمية', '<label for="email">البريد الإلكتروني</label>')
    wrong_then_right('habits', 'dir="ltr"', 'lang="ar"')
    wrong_then_right('habits', 'لون أفتح', 'فرق كبير بين لون الكلام ولون الخلفية، مثل غامق على فاتح')
    page.locator(S + '.l17-crow.l17-fixed').nth(5).wait_for(state='attached', timeout=3000)
    finish('habits', n)
    check('صفر' in page.locator(S + '.l17-count').inner_text(), 'habits: the checker does not say zero problems')

    # ----- 12 meta: a description and the headings in order -----
    nxt('meta'); n = stars()
    title_at = code().index('\n<title>')
    check(caret() == title_at, 'meta: the caret does not wait at the end of the charset line')
    check(page.locator(S + '.l17-serp .l17-auto').count() == 1, 'meta: the search result does not show the fallback line')
    meta_ar = '<meta name="description" content="صفحة نادي الصقور في بريدة">'
    MW = ['meta', att('name'), 'description', att('content')]
    go_line(8); kb.press('Enter'); typ(meta_ar, MW)           # refused: inside <body>
    run_code(); refused('meta (description in the body)', n, 'المكان الخطأ', 1)
    select('\n' + meta_ar); kb.press('Backspace')
    tap_at(code().index('</head>') + len('</head>')); kb.press('Enter'); typ(meta_ar, MW)   # refused: between </head> and <body>
    run_code(); refused('meta (description after </head>)', n, 'خارج', 1)
    select('\n' + meta_ar); kb.press('Backspace')
    tap_at(title_at); kb.press('Enter')
    typ("<meta name='description' content='صفحة نادي الصقور في بريدة: المباريات والأخبار'>", ['meta', 'description'])   # single quotes
    run_code()
    check(goal_ok(1), "meta: the description in single quotes was refused")
    refused('meta (h3 after h1)', n, '<h3>', 2)
    select('<h3>'); typ('<h2>')                                # refused: </h3> still there
    run_code(); refused('meta (</h3> not changed)', n, '</h2>', 3)
    tap_at(code().index('</h3>') + len('</h3>')); typ('</h2>')   # refused: the hint's </h2> added, </h3> still there
    run_code(); refused('meta (an extra </h3>)', n, 'زائد', 3)
    select('</h3></h2>'); typ('</h2>')
    run_code()
    check(all(goal_ok(i) for i in range(4)), 'meta: the right code was refused')
    check('المباريات والأخبار' in page.locator(S + '.l17-serp').inner_text() and page.locator(S + '.l17-ol.l17-bad').count() == 0, 'meta: the search result or the outline did not update')
    shot('meta')
    finish('meta', n)

    # ----- 13 alone: a media page -----
    nxt('alone'); n = stars()
    check(caret() == code().index('\n</body>'), 'alone: the caret does not wait on the empty line in <body>')
    tap_at(code().index('</head>')); typ('<video src="match.mp4" controls></video>\n', words_alone)   # refused: inside <head>
    run_code(); refused('alone (video in <head>)', n, 'خارج', 1)
    select('<video src="match.mp4" controls></video>\n'); kb.press('Backspace')
    tap_at(code().index('\n</body>'))
    # the keys tapped one after another (the reviewer got controlswidth="300"poster=…); a capital MATCH.JPG and a folder before FANS.JPG
    typ('<video src="match.mp4" controls width="300" poster="MATCH.JPG"></video>\n', words_alone)
    check('<video src="match.mp4" controls width="300" poster="MATCH.JPG">' in code(), 'alone: the keys did not put a space before each attribute (%r)' % code())
    key('📋 لصق الخريطة'); kb.press('Enter')
    typ('<figure>\n<img src="images/FANS.JPG" alt="الجمهور يشجّع">\n<figcaption>جمهورنا</figcaption>\n</figure>', words_alone)
    run_code(); refused('alone (poster MATCH.JPG)', n, 'بالضبط', 2)
    check(goal_ok(0) and goal_ok(1), 'alone: the video was refused')
    select('MATCH.JPG'); kb.type('match.jpg')
    run_code(); refused('alone (map 600 wide)', n, '600', 3)
    select('"600"'); typ('"300"')
    tap_at(code().index('></iframe>')); typ(' title="خريطة الملعب"', words_alone)
    run_code(); refused('alone (img images/FANS.JPG)', n, 'بالضبط', 5)
    check(all(goal_ok(i) for i in range(5)), 'alone: the video and the map were refused')
    select('images/FANS.JPG'); kb.type('fans.jpg')
    select('</body>'); kb.press('Backspace')                  # refused: </body> deleted by mistake
    run_code(); refused('alone (</body> deleted)', n, '</body>', 1)
    check('ناقص' in page.locator(S + '.ck-code .say').inner_text(), 'alone: the hint does not say that </body> is missing')
    typ('</body>')
    run_code()
    check(all(goal_ok(i) for i in range(7)), 'alone: not every goal is ticked')
    check(frame().locator('.l17-vd').count() == 1 and frame().locator('.l17-if').count() == 1 and frame().locator('figure').count() == 1, 'alone: the preview does not show the video, the map and the figure')
    page.locator(S + '.ck-view').scroll_into_view_if_needed()
    shot('alone')
    finish('alone', n)

    # ----- 14 dict -----
    nxt('dict'); n = stars()
    terms = {'audio': 'صوت', 'video': 'فيديو', 'controls': 'أزرار التشغيل والإيقاف', 'embed': 'تضمين محتوى من موقع آخر', 'iframe': 'إطار يعرض صفحة داخل صفحة',
             'figure and caption': 'شكل وتعليقه', 'HTML entity': 'رمز خاص يُكتب بكود مثل &copy;', 'meta tag': 'وسم معلومات عن الصفحة',
             'screen reader': 'قارئ الشاشة: برنامج يقرأ الصفحة للكفيف', 'keyboard navigation': 'التنقّل بلوحة المفاتيح فقط'}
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
    check('13 منها تُصحَّح فوراً' in text and 'يصحّحهما الأستاذ' in text, 'finale: the homework card does not say that the teacher marks the last two questions')
    check('السؤال 14' in text and 'وحدك: الوسائط' in text, 'finale: the text and file questions are not restated')
    check('الزعيم' in text, 'finale: the next lesson is not named')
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
        if scene() in ('tab', 'habits', 'embed', 'reader'):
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
