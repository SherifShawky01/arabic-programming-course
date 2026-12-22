"""Real play-through of lesson 3 (Mazen's Click Trip) on a 375x812 phone, through the website pages (one page per station).
Plays every station with the taps a student would make: one wrong answer first where a wrong answer is possible, then the right ones.
Typed boxes are typed on the keyboard and committed by tapping the button next to them (taps keep the focus like on an iPhone).
The Command Prompt is played both ways: typed on the phone keyboard (with a beginner's mistakes) and by tapping the ready commands.
Run:  python tests/play_03.py   (after  python build.py 03)     exit code 0 = PASS
"""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '03'
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
TOTAL = 14
ORDER = ['welcome', 'warm', 'paper', 'net', 'dns', 'cloud', 'url', 'lock', 'trip', 'inspect', 'reqs', 'phish', 'cmd', 'dict', 'teach', 'finale']
HEADLINE = 'مازن يكسب الدوري'           # the headline he types in "Your own copy"; the finale must show it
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
    return re.sub(r'\s+', ' ', t.replace('⁦', '').replace('⁩', '')).strip()


def run(page):
    S = '#stage '
    stage = page.locator('#stage')
    kb = page.keyboard

    def stars():
        return int(page.locator('#starNum').inner_text().strip())

    def scene_id():
        return page.locator('#stage .scene').get_attribute('id').replace('scene-', '')

    def page_no():
        return int(page.evaluate('document.documentElement.dataset.page'))

    def shot(name):
        SHOTS.mkdir(exist_ok=True)
        page.wait_for_timeout(300)
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def no_scroll(where):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))
        over = page.evaluate("(() => { const s = document.querySelector('#stage'); return s.scrollWidth - s.clientWidth; })()")
        check(over <= 0, '%s: the stage overflows sideways by %dpx' % (where, over))
        check('`' not in stage.inner_text(), '%s: a backtick shows on the screen (code not turned into a code chip)' % where)
        # presenter notes are plain text in a right-to-left list: code must sit inside the isolate marks, or it shows backwards
        page.locator('#btnNotes').click()
        bad = page.evaluate(r"""() => [...document.querySelectorAll('#notes li')].map(li => li.textContent)
            .filter(t => t.includes('`') || /[<>]|="/.test(t.replace(/⁦[^⁩]*⁩/g, '')))""")
        page.locator('#btnNotes').click()
        check(not bad, '%s: a presenter note has code outside the isolate marks: %r' % (where, bad[:2]))
        # tap targets: everything he can tap in the station must be at least 32 px (a box inside a <label> counts as the label)
        small = page.evaluate(r"""() => [...document.querySelectorAll('#stage button, #stage a[href], #stage input, #nav button')]
            .map(e => e.closest('label') || e)
            .filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; })
            .map(e => { const r = e.getBoundingClientRect(); return [(e.textContent || e.value || e.tagName).trim().slice(0, 30), Math.round(r.width), Math.round(r.height)]; })
            .filter(([n, w, h]) => w < 32 || h < 32)""")
        check(not small, '%s: tap targets smaller than 32 px: %r' % (where, small[:3]))

    def hint(where, has=None):
        """a wrong answer must show a red hint with some text (and, when given, the words `has`)"""
        loc = page.locator(S + 'p.say.no:visible')
        try:
            loc.first.wait_for(state='visible', timeout=3000)
        except Exception:
            raise Fail(where + ': no red hint after a wrong answer')
        texts = [norm(t) for t in loc.all_inner_texts()]
        check(any(len(t) > 5 for t in texts), where + ': no hint text after a wrong answer')
        check('`' not in ' '.join(texts), where + ': the hint shows a backtick')
        if has:
            check(any(phone.says(t, has) for t in texts), '%s: the hint does not say %r: %r' % (where, has, texts))

    def opt(text, scope=S):
        """tap the visible answer button whose text is exactly `text` (waits for it to appear)"""
        want = norm(text)
        for _ in range(50):
            for el in page.locator(scope + ' .opt:visible').all():
                if norm(el.inner_text()).replace(' ', '') == want.replace(' ', ''):   # WebKit leaves out the space before a code chip that wrapped to a new line
                    el.scroll_into_view_if_needed()
                    el.click()
                    return
            page.wait_for_timeout(150)
        raise Fail('option %r not found; visible: %r' % (text, [norm(t) for t in page.locator(scope + ' .opt:visible').all_inner_texts()]))

    def button(text, scope=S):
        b = page.locator(scope + ' button:visible', has_text=text).first
        try:
            b.wait_for(state='visible', timeout=8000)
        except Exception:
            raise Fail('button not found: ' + text)
        b.scroll_into_view_if_needed()
        b.click()

    def wait_js(expr, why, arg=None, timeout=8000):
        try:
            page.wait_for_function(expr, arg=arg, timeout=timeout)
        except Exception:
            raise Fail(why)

    def wait_kicker(scope, k, sid):
        """questions shown one at a time say "k / n" on top: wait for question k"""
        wait_js('([s, k]) => { const e = document.querySelector(s + " .kicker"); return e && e.textContent.trim().startsWith(k + " /"); }',
                '%s: question %d did not come' % (sid, k), [scope, k])

    def quiz(key, sid, scope, gap=1450):
        """questions one at a time. key = {part of the question: (right answer, wrong answer)}; the first gets a wrong tap first"""
        first = True
        for i in range(len(key)):
            box = page.locator(scope).first
            wait_kicker(scope, i + 1, sid)
            q = norm(box.locator('.q-text').first.inner_text())
            hit = [k for k in key if k in q]
            check(len(hit) == 1, '%s: question not in the answer key: %s' % (sid, q))
            right, wrong = key[hit[0]]
            if first:
                opt(wrong, scope)
                hint(sid)
                first = False
            opt(right, scope)
            page.wait_for_timeout(gap)

    def final_q(sid, wrong, right):
        """the closing question of a station (finalQ): a wrong answer first, then the right one"""
        opt(wrong, S + '.film-quiz')
        hint(sid + ' (last question)')
        opt(right, S + '.film-quiz')

    def finish(sid, before):
        """the star counter repaints about 1.1 s after the award; Next must turn 'ready'"""
        try:
            page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=8000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %s)' % (sid, stars(), before + 1))
        check('ready' in (page.locator('#next').get_attribute('class') or ''), sid + ': Next is not "ready" after the star')
        no_scroll(sid)
        check(not errors, sid + ': errors: ' + ' | '.join(errors))
        print('ok  %-8s star %d/%d' % (sid, before + 1, TOTAL), flush=True)

    def arrive(expect):
        page.wait_for_selector('#stage .scene')
        page.wait_for_timeout(450)
        check(scene_id() == expect, 'expected station %s, got %s' % (expect, scene_id()))
        check(page_no() == ORDER.index(expect) + 1, '%s: wrong page number %s' % (expect, page_no()))
        no_scroll(expect + ' (on open)')

    def nxt(expect, btn=None):
        """Next loads another page (location.href): wait for it"""
        with page.expect_navigation(timeout=10000):
            (btn or page.locator('#next')).click()
        arrive(expect)

    # ---------- 0 welcome ----------
    check(scene_id() == 'welcome', 'the lecture did not open on the welcome screen')
    check(page.locator('#starOf').inner_text().strip() == '/%d' % TOTAL, 'the star total is not %d' % TOTAL)
    check('14 نجمة' in stage.inner_text(), 'welcome: it does not promise 14 stars')
    no_scroll('welcome')
    shot('welcome')
    nxt('warm', page.locator(S + 'button.btn.big'))

    # ---------- 1 warm ----------
    n = stars()
    quiz({
        'انقطعت الكهرباء': ('في التخزين (Storage): الدولاب', 'في الذاكرة (RAM): الطاولة'),
        'أيّ ملف يفتحه المتصفح': ('hello.html', 'hello.txt'),
        'مدير الورشة': ('نظام التشغيل (Operating system)', 'لوحة المفاتيح'),
    }, 'warm', S + '.q-card')
    finish('warm', n)
    nxt('paper')

    # ---------- 2 paper: request and response ----------
    n = stars()
    addr = S + '.l3-win .browser-bar span'

    def ask(path, status, double=False):
        slip = page.locator(S + '.l3-slips button', has_text=re.compile('^GET ' + re.escape(path) + '$'))
        slip.scroll_into_view_if_needed()
        slip.click()
        if double:                                           # a nervous double tap: the second one must be ignored while the first travels
            slip.click()
            check(page.locator('.float-emoji').count() == 1, 'paper: the double tap sent two requests')
        want = 'mazen-food.com' + ('' if path == '/' else path)
        wait_js('([s, a, st]) => document.querySelector(s).textContent === a && (document.querySelector("#stage .l3-status") || {}).textContent === st',
                'paper: no answer from the server for GET ' + path, [addr, want, status], 6000)
        page.wait_for_timeout(150)

    ask('/', '200 OK', double=True)
    ask('/menu', '200 OK')
    shot('paper')
    ask('/prices', '404 Not Found')
    check('404' in page.locator(S + '.l3-win').inner_text(), 'paper: the 404 page did not show')
    check(page.locator(S + '.film-quiz:visible').count() == 0, 'paper: the last question opened before all three pages were asked for')
    ask('/contact', '200 OK')
    check(page.locator(S + '.missions li.ok').count() == 2, 'paper: the two missions are not both ticked')
    final_q('paper', 'الإنترنت مقطوع عندك', 'الصفحة التي طلبتها ليست عند الخادم')
    finish('paper', n)
    nxt('net')

    # ---------- 3 net: home network, then the internet ----------
    n = stars()
    home = page.locator(S + '.l3-netbox').first
    for i in range(4):
        dev = home.locator('g.dev[data-d="%d"] circle' % i)
        dev.scroll_into_view_if_needed()
        dev.click()
        if i == 0:
            home.locator('g.dev[data-d="0"] circle').click()     # tapped twice: still one device
        page.wait_for_timeout(120)
    check(home.locator('g.dev.on').count() == 4, 'net: the four devices did not connect')
    shot('net')
    button('وصّل الشبكات ببعضها')
    final_q('net', 'المعالج (CPU)', 'الراوتر (Router)')
    finish('net', n)
    nxt('dns')

    # ---------- 4 dns: you are the name book ----------
    n = stars()
    BOOK = {'mazen.com': '203.0.113.7', 'kabsa-house.com': '198.51.100.24', 'falcon-news.com': '192.0.2.55', 'example.com': '203.0.113.90'}
    check(page.locator(S + '.l3-dns:visible').count() == 0, 'dns: the game showed before he tapped a contact')
    button('أمي', S + '.l3-contacts')
    card = S + '.l3-dns .q-card'
    for i in range(4):
        page.locator(card + ' .q-text').wait_for(state='visible', timeout=5000)
        wait_js('k => document.querySelector("#stage .l3-dns .q-card .kicker").textContent.trim().startsWith(k + " /")', 'dns: round %d did not come' % (i + 1), str(i + 1))
        name = norm(page.locator(card + ' .q-text .ltr').inner_text())
        check(name in BOOK, 'dns: name not in the answer key: ' + name)
        if i == 0:
            shot('dns')
            opt([ip for k, ip in BOOK.items() if k != name][0], card)
            hint('dns', 'انظر في الدليل')
        opt(BOOK[name], card)
        page.wait_for_timeout(1500)
    final_q('dns', 'يحفظ صورك', 'يحوّل اسم الموقع إلى عنوان IP')
    finish('dns', n)
    nxt('cloud')

    # ---------- 5 cloud: on your device or on a far server ----------
    n = stars()
    SORT = {'الآلة الحاسبة': 'mine', 'صورة التقطتها': 'mine', 'يوتيوب': 'far', 'Gmail': 'far', 'خرائط': 'far', 'أغنية': 'mine', 'Drive': 'far', 'iCloud': 'far'}
    sc = page.locator(S + '.sort-card')
    for i in range(len(SORT)):
        t = sc.inner_text()
        hit = [k for k in SORT if k in t]
        check(len(hit) == 1, 'cloud: card not in the answer key: ' + t)
        b = SORT[hit[0]]
        if i == 0:
            shot('cloud')
            page.locator(S + 'button.bin.b-' + ('far' if b == 'mine' else 'mine')).click()
            hint('cloud', 'فكّر')
        page.locator(S + 'button.bin.b-' + b).click()
        page.wait_for_timeout(120)
    check('✅' in sc.inner_text(), 'cloud: the sorting did not finish')
    final_q('cloud', 'غيمة في السماء تحفظ الصور', 'خوادم يملكها غيرك وتعمل دائماً')
    finish('cloud', n)
    nxt('url')

    # ---------- 6 url: protocol, domain, path ----------
    n = stars()
    prompt = page.locator(S + 'p.q-text.center')
    for u in range(3):
        wait_js('() => document.querySelectorAll("#stage .l3-url .l3-piece.hit").length === 0', 'url: address %d did not come' % (u + 1))
        for j in range(3):
            check(prompt.inner_text().strip().startswith('%d / 3' % (u + 1)), 'url: the prompt does not say %d / 3: %s' % (u + 1, prompt.inner_text()))
            a = int(re.search(r'\bu(\d)\b', prompt.locator('.l3-ask').get_attribute('class')).group(1))
            pieces = page.locator(S + '.l3-url button.l3-piece')
            if u == 0 and j == 0:
                pieces.nth((a + 1) % 3).click()
                hint('url', 'المطلوب')
            pieces.nth(a).click()
            page.wait_for_timeout(200)
        if u == 0:
            shot('url')
        page.wait_for_timeout(1300)
    wait_js('() => document.querySelector("#stage p.q-text.center").textContent.includes("✅")', 'url: the station did not finish')
    finish('url', n)
    nxt('lock')

    # ---------- 7 lock: http against https ----------
    n = stars()
    box = page.locator(S + '.l3-send input')
    send = page.locator(S + '.l3-send button')
    spy = page.locator(S + '.l3-spysay')
    box.select_text()                                        # "Select All" on the phone, then delete: an empty message
    kb.press('Backspace')
    send.click()
    hint('lock (empty)', 'اكتب رسالة أولاً')
    kb.type('   ')                                           # only spaces is still empty
    send.click()
    hint('lock (spaces)', 'اكتب رسالة أولاً')
    box.select_text()
    kb.type('رقمي السري ١٢٣٤')                                # his own message, with Arabic digits
    send.click()                                             # committed by tapping Send, the keyboard still up
    send.click()                                             # a nervous second tap while it travels
    wait_js('() => document.querySelector("#stage .l3-spysay").classList.contains("no")', 'lock: the spy did not read the http message')
    check('رقمي السري ١٢٣٤' in spy.inner_text(), 'lock: the spy does not show the message he typed: ' + spy.inner_text())
    wait_js('() => document.querySelector("#stage .missions li.ok")', 'lock: sending with http was not ticked')
    page.wait_for_timeout(1100)
    shot('lock')
    page.locator(S + '.tabs button.tab').nth(1).click()      # https
    check('https://' in page.locator(S + '.l3-proto').inner_text(), 'lock: the https tab did not switch the address')
    send.click()
    wait_js('() => document.querySelector("#stage .l3-spysay").classList.contains("ok")', 'lock: the spy did not get the https message')
    check('رقمي' not in spy.inner_text(), 'lock: the spy can read the https message')
    final_q('lock', 'الموقع سريع جداً', 'لا أحد في الطريق يستطيع قراءة رسالتك')
    finish('lock', n)
    nxt('trip')

    # ---------- 8 trip: six steps in order, then watch it travel ----------
    n = stars()
    TRIP = ['تكتب العنوان في المتصفح', 'المتصفح يسأل DNS', 'DNS يردّ بعنوان IP', 'المتصفح يرسل طلباً', 'الخادم يردّ باستجابة', 'المتصفح يرسم الصفحة']
    pool = S + '.l3-pool'
    button(TRIP[2], pool)                                    # the middle first
    hint('trip', 'من يبدأ كل شيء')
    for k, t in enumerate(TRIP):
        button(t, pool)
        page.wait_for_timeout(120)
        if k == 2:
            button(TRIP[4], pool)                            # skipping a step
            hint('trip (skip)', 'ليس بعد')
    check(page.locator(S + '.l3-done .step').count() == 6, 'trip: the six steps are not in order')
    play = page.locator(S + 'button.btn.big')
    play.scroll_into_view_if_needed()
    play.click()
    play.click(force=True)                                   # a second tap while it plays (the button is disabled)
    page.wait_for_timeout(2500)
    shot('trip')
    check(stars() == n, 'trip: the star came before the trip finished playing')
    page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=n + 1, timeout=25000)
    check('↺' in play.inner_text(), 'trip: the play button did not turn into "replay"')
    finish('trip', n)
    nxt('inspect')

    # ---------- 9 inspect: your own copy ----------
    n = stars()
    h1 = page.locator(S + '.browser-body h1')
    orig = h1.inner_text().strip()
    button('حدّث الصفحة')                                    # refresh before changing anything
    hint('inspect', 'غيّر العنوان أولاً')
    button('افحص')
    inp = page.locator(S + '.l3-devtools input')
    check(inp.is_visible() and inp.input_value() == orig, 'inspect: the tools did not open with the headline in the box')
    button('مازن يفوز', S + '.l3-devtools')                # a ready headline first
    check('مازن يفوز' in h1.inner_text(), 'inspect: the ready headline did not change the page')
    inp.select_text()
    kb.type(HEADLINE)                                        # then his own, typed on the keyboard
    check(h1.inner_text().strip() == HEADLINE, 'inspect: the page does not show what he typed: ' + h1.inner_text())
    shot('inspect')
    button('حدّث الصفحة')                                    # committed by tapping Refresh, not Enter
    check(h1.inner_text().strip() == orig, 'inspect: the refresh did not bring the old headline back')
    check(page.locator(S + '.missions li.ok').count() == 3, 'inspect: the three missions are not ticked')
    final_q('inspect', 'لأن المتصفح تعطّل', 'لأنني غيّرت نسختي أنا، لا نسخة الخادم')
    finish('inspect', n)
    nxt('reqs')

    # ---------- 10 reqs: one page, many requests ----------
    n = stars()
    rows = S + '.l3-reqs button.l3-req'
    reload = page.locator(S + 'button.btn', has_text='أعد التحميل')
    reload.click()
    reload.click()                                           # double tap: still one load
    page.wait_for_timeout(1300)
    page.locator(rows).first.click()                         # tapping a row while it loads: nothing
    wait_js('() => document.querySelectorAll("#stage .l3-reqs button.l3-req").length === 8 && !document.querySelector("#stage .film-quiz").hidden',
            'reqs: the reload did not finish with 8 requests', timeout=10000)
    check(page.locator(rows).count() == 8, 'reqs: the double tap loaded twice (%d rows)' % page.locator(rows).count())
    shot('reqs')
    page.locator(rows, has_text='logo.png').click()          # before counting
    hint('reqs', 'العدّ')
    opt('3', S + '.film-quiz')
    hint('reqs (count)', 'عُدّ')
    opt('8', S + '.film-quiz')
    page.locator(rows, has_text='style.css').click()         # not an image
    hint('reqs (not an image)', 'ليس صورة')
    page.locator(rows, has_text='photo-2.jpg').click()
    check('photo-2.jpg' in page.locator(S + '.browser-bar span').first.inner_text(), 'reqs: the image did not open alone')
    finish('reqs', n)
    nxt('phish')

    # ---------- 11 phish: real or fake ----------
    n = stars()
    REAL = {'paypal.com': True, 'paypa1.com': False, 'google.com': True, 'g00gle.com': False, 'wikipedia.org': True}
    addr_card = page.locator(S + '.l3-addr')
    yes = page.locator(S + 'button.l3-yes')
    no = page.locator(S + 'button.danger')
    doubled = False
    for k in range(5):
        wait_js('k => document.querySelector("#stage .l3-addr small") && document.querySelector("#stage .l3-addr small").textContent.trim() === k + " / 5"',
                'phish: address %d did not come' % (k + 1), str(k + 1))
        a = norm(addr_card.locator('.l3-big-addr').inner_text()).replace('🔒', '').replace(' ', '')
        check(a in REAL, 'phish: address not in the answer key: ' + a)
        if k == 0:
            shot('phish')
            (no if REAL[a] else yes).click()
            hint('phish', 'العنوان' if REAL[a] else 'حرفاً حرفاً')
        if REAL[a]:
            yes.click()
        else:
            no.click()
            if not doubled:                                  # a double tap on Fake: counted once
                no.click()
                doubled = True
        page.wait_for_timeout(200)
    check(doubled, 'phish: no fake address came')
    wait_js('() => !document.querySelector("#stage .q-card").hidden', 'phish: the questions did not open', timeout=6000)
    quiz({
        'رابط غريب': ('لا أكتب كلمة السر: قد يكون تصيّداً (phishing)', 'أكتبها بسرعة قبل أن يُغلق الحساب'),
        'الأقوى': ('Camel-Rides-47-Blue-Dunes', '123456'),
    }, 'phish', S + '.q-card')
    finish('phish', n)
    nxt('cmd')

    # ---------- 12 cmd: the Command Prompt ----------
    n = stars()
    term = page.locator(S + '.l3-term')
    cmd = page.locator(S + '.l3-cmd input')
    enter = page.locator(S + '.l3-slips button.btn')
    lines = page.locator(S + '.l3-out .l3-ln')
    out_text = lambda: norm(page.locator(S + '.l3-out').inner_text())
    check('Microsoft Windows' in term.inner_text(), 'cmd: the terminal did not open')
    count = lines.count()
    enter.tap()                                              # Enter with nothing written: nothing happens, nothing breaks
    check(lines.count() == count, 'cmd: Enter on an empty line printed something')

    def typed(text, commit):
        """type a command on the phone keyboard, then commit it with the Enter key or by tapping the Enter button"""
        cmd.click()
        kb.type(text)
        check(cmd.input_value() == text, 'cmd: the box does not hold what he typed: %r' % cmd.input_value())
        if commit == 'key':
            kb.press('Enter')
        else:
            enter.tap()
        page.wait_for_timeout(250)
        check(cmd.input_value() == '', 'cmd: the line was not cleared after Enter')
        check(cmd.evaluate('e => e === document.activeElement'), 'cmd: the line lost the focus after a tap (the keyboard would close)')

    def not_recognized(text, word):
        check("'%s' is not recognized" % word in out_text(), 'cmd: %r was not answered with "not recognized"' % text)
        hint('cmd (%s)' % text, 'لم يفهم')

    typed('هحؤخدبهل', 'button')                              # "ipconfig" typed with the Arabic keyboard still on
    not_recognized('هحؤخدبهل', 'هحؤخدبهل')
    typed('ip config', 'key')                                # an extra space in the middle
    not_recognized('ip config', 'ip')
    typed('ipconfg', 'button')                               # a typo
    not_recognized('ipconfg', 'ipconfg')
    shot('cmd-wrong')
    typed('  IpConfig ', 'button')                           # capitals and spaces: Windows accepts them, so must this
    wait_js('() => document.querySelectorAll("#stage .l3-out button.l3-ln.tap").length === 3', 'cmd: ipconfig did not print the three address lines')
    check('Windows IP Configuration' in out_text(), 'cmd: ipconfig printed no configuration')
    check(page.locator(S + '.missions li.ok').count() == 1, 'cmd: running ipconfig was not ticked')
    ip_lines = page.locator(S + '.l3-out button.l3-ln.tap')
    for ln in ip_lines.all():
        box_ = ln.bounding_box()
        out_box = page.locator(S + '.l3-out').bounding_box()
        check(box_['y'] >= out_box['y'] - 1 and box_['y'] + box_['height'] <= out_box['y'] + out_box['height'] + 1,
              'cmd: the address lines are not in view after ipconfig (he would have to scroll the black window)')
    shot('cmd-ipconfig')
    ip_lines.filter(has_text='Default Gateway').tap()
    hint('cmd (gateway)', 'الراوتر')
    ip_lines.filter(has_text='Subnet Mask').tap()
    hint('cmd (mask)', 'Address')
    v4 = ip_lines.filter(has_text='IPv4 Address')
    v4.tap()
    v4.tap()                                                 # tapped twice
    check('hit' in v4.get_attribute('class'), 'cmd: the IP line did not light up')
    check(page.locator(S + '.missions li.ok').count() == 2, 'cmd: finding the IP was not ticked')
    check(stars() == n, 'cmd: the star came before ping')
    typed('pinggoogle.com', 'button')                        # the space forgotten
    not_recognized('pinggoogle.com', 'pinggoogle.com')
    page.locator(S + '.l3-slips button.pick', has_text='ping google.com').tap()   # now the ready command
    check(cmd.input_value() == 'ping google.com', 'cmd: tapping the ready command did not write it on the line')
    enter.tap()
    enter.tap()                                              # a second tap while it pings: ignored
    wait_js('() => document.querySelector("#stage .l3-out").textContent.includes("Packets: Sent = 4, Received = 4")', 'cmd: ping did not finish', timeout=8000)
    check(out_text().count('Pinging google.com') == 1, 'cmd: the second Enter ran ping again')
    check(out_text().count('Reply from') == 4, 'cmd: ping did not print 4 replies')
    finish('cmd', n)
    shot('cmd-ping')
    nxt('dict')

    # ---------- 13 dict ----------
    n = stars()
    D = {'network': 'شبكة', 'internet': 'الإنترنت', 'router': 'الراوتر (الموجّه)', 'client': 'العميل', 'server': 'الخادم', 'browser': 'المتصفح',
         'request': 'طلب', 'response': 'استجابة (ردّ)', 'IP address': 'عنوان الجهاز على الشبكة', 'domain': 'اسم النطاق', 'DNS': 'دليل الأسماء',
         'protocol': 'بروتوكول', 'HTTPS': 'اتصال مشفّر آمن'}
    box = S + '.q-card'
    for i in range(len(D)):
        wait_kicker(box, i + 1, 'dict')
        word = norm(page.locator(box + ' .bigen').inner_text())
        check(word in D, 'dict: word not in the answer key: %r' % word)
        if i == 0:
            shot('dict')
            others = [norm(t) for t in page.locator(box + ' .opt').all_inner_texts() if norm(t) != D[word]]
            opt(others[0], box)
            hint('dict')
        opt(D[word], box)
        page.wait_for_timeout(1400)
    check(page.locator(S + '.terms .term:visible').count() == len(D), 'dict: the word table did not show')
    finish('dict', n)
    nxt('teach')

    # ---------- 14 teach ----------
    n = stars()
    for b in page.locator(S + '.teachcard button.btn').all():
        b.scroll_into_view_if_needed()
        b.click()
    check(page.locator(S + '.teachcard .ans:visible').count() == 2, 'teach: the answers did not show')
    for b in page.locator(S + '.teachcard button.chk').all():
        b.scroll_into_view_if_needed()
        b.click()
    check(stars() == n, 'teach: the star came before he said the English sentence')
    shot('teach')
    opt('The browser sends a request.')
    finish('teach', n)
    nxt('finale')

    # ---------- finale ----------
    got = page.locator('#starNum').inner_text().strip() + page.locator('#starOf').inner_text().strip()
    check(got == '%d/%d' % (TOTAL, TOTAL), 'finale: not all stars: ' + got)
    txt = stage.inner_text()
    check('جمع %d من %d نجمة' % (TOTAL, TOTAL) in txt, 'finale: the certificate does not show all the stars')
    check(page.locator(S + '.const .st.on').count() == TOTAL, 'finale: the constellation does not show all the stars lit')
    check(HEADLINE in page.locator(S + '.cert').inner_text(), 'finale: the certificate does not show the headline he typed')
    check('15 سؤالاً' in txt and 'من 23' in txt, 'finale: the homework card must say 15 questions and out of 23')
    no_scroll('finale')
    shot('finale')
    print('ok  finale   %s, his headline on the certificate' % got, flush=True)

    # ---------- start over: back to page 01 ----------
    check('من البداية' in page.locator('#next').inner_text(), 'finale: the last button does not say "start over"')
    with page.expect_navigation(timeout=10000):
        page.locator('#next').click()
    arrive('welcome')
    check(page.url.endswith('/01.html'), 'start over did not load page 01: ' + page.url)
    print('ok  start over -> 01.html', flush=True)

    # ---------- English: every page renders ----------
    page.locator('#btnLang').click()
    page.wait_for_timeout(400)
    check(page.evaluate('document.documentElement.dir') == 'ltr', 'the language did not switch to English')
    seen = []
    for i, sid in enumerate(ORDER):
        check(scene_id() == sid, 'English: expected %s, got %s' % (sid, scene_id()))
        seen.append(sid)
        check(page.evaluate('document.documentElement.lang') == 'en', 'English: page %s is not in English' % sid)
        check(len(stage.inner_text().strip()) > 40, 'English: page %s is empty' % sid)
        check(re.search(r'[A-Za-z]{4,}', page.locator('.sc-title, .w-line').first.inner_text()) is not None, 'English: the title of %s is not in English' % sid)
        check(not errors, 'English %s: errors: %s' % (sid, ' | '.join(errors)))
        if sid in ('lock', 'cmd'):
            shot('en-' + sid)
        if i < len(ORDER) - 1:
            nxt(ORDER[i + 1])
    print('ok  english  %d pages rendered' % len(seen), flush=True)

    # ---------- the browser's back button: the previous station ----------
    page.go_back()
    page.wait_for_selector('#stage .scene')
    page.wait_for_timeout(450)
    check(scene_id() == 'teach' and page_no() == 15, 'back button: expected the teach page (15), got %s (%s)' % (scene_id(), page_no()))
    check(page.evaluate('document.documentElement.lang') == 'en', 'back button: the page lost the language')
    check(page.locator('#starNum').inner_text().strip() == str(TOTAL), 'back button: the stars were lost')
    print('ok  back     finale -> teach', flush=True)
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
        page.wait_for_selector('#stage .scene')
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
