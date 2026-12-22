"""Plays lesson 19 from start to finish like a student, on a 375x812 phone, with real taps and real typing.
The code is typed into the practice editor the way Mazen types it: the symbol keys above the box (CSS: { } : ; # .
HTML: < > / " = !) and the word keys are tapped on the screen, everything else comes from the keyboard. Wrong answers a
reviewer would try are typed too, and the test checks that they are refused (no tick, a red hint, no star).
Run:  python tests/play_19.py   (after  python build.py 19)
Prints one line per station and a final  RESULT: PASS 19 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '19'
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
        check(not re.search(r'\b(null|undefined|NaN)\b', page.locator('#stage').inner_text()), '%s: null, undefined or NaN shows on the screen' % where)
        bare = page.evaluate(r"""() => document.documentElement.dir !== 'rtl' ? [] :
            [...document.querySelectorAll('#stage .sc-title, #stage .sc-sub, #stage .say, #stage .q-text, #stage .opt, #stage .mission, #stage .ck-goals li, #stage .kicker')]
            .map(el => { const c = el.cloneNode(true); c.querySelectorAll('code, pre, bdi, textarea').forEach(x => x.remove()); return c.textContent.replace(/⁦[^⁩]*⁩/g, ''); })
            .filter(t => /[<>{}]/.test(t))""")
        check(not bare, '%s: a < > { } shows outside a code chip, so it is mirrored in Arabic: %r' % (where, bare[:2]))
        page.locator('#btnNotes').click()
        bad = page.evaluate(r"""() => [...document.querySelectorAll('#notes li')].map(li => li.textContent)
            .filter(t => t.includes('`') || /[<>{}]|="/.test(t.replace(/⁦[^⁩]*⁩/g, '')))""")
        page.locator('#btnNotes').click()
        check(not bad, '%s: a presenter note has code outside the isolate marks: %r' % (where, bad[:2]))
        small = page.evaluate(r"""() => [...document.querySelectorAll('#stage button[class*="l19-"]')].filter(b => b.offsetParent)
            .map(b => [b.className, b.getBoundingClientRect()]).filter(([c, r]) => r.width < 43.5 || r.height < 43.5).map(([c, r]) => c + ' ' + Math.round(r.width) + 'x' + Math.round(r.height))""")
        check(not small, '%s: a button smaller than 44px: %r' % (where, small[:3]))

    def shot(name):
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint(where, has=None):
        loc = page.locator(S + '.say.no:visible')
        loc.first.wait_for(state='visible', timeout=3000)
        texts = [norm(t) for t in loc.all_inner_texts()]
        check(any(len(t) > 5 for t in texts), where + ': no hint text after a wrong answer')
        check('`' not in ' '.join(texts), where + ': the hint shows a backtick')
        if has:
            check(any(phone.says(t, has) for t in texts), '%s: the hint does not say %r: %r' % (where, has, texts))

    def opt(text):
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

    def finish(sid, before):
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

    # ---------- the practice editor, used like a student (cur picks the editor when a station has two) ----------
    cur = {'ed': 0}
    E = lambda: page.locator(S + '.ck').nth(cur['ed'])
    ta = lambda: E().locator('.ck-ta')
    code = lambda: ta().input_value()

    def key(label):
        k = E().locator('.ck-key', has_text=re.compile('^' + re.escape(label) + '$'))
        check(k.count() > 0, 'no key %r above the code box' % label)
        k.first.tap()

    def syms():
        return set(t.strip() for t in E().locator('.ck-row').first.locator('.ck-key').all_inner_texts() if len(t.strip()) == 1)

    def focus(where='end'):
        ta().click()
        kb.press('Control+Home' if where == 'start' else 'Control+End')

    def typ(text, words=()):
        """symbols and word keys are tapped on screen, newlines are Enter, the rest is typed.
        A word is the key's text, or (text, label) when the key types more than its label (' class="' under 'class="')"""
        sy = syms()
        words = sorted(((w, w) if isinstance(w, str) else w for w in words), key=lambda w: len(w[0]), reverse=True)
        i, buf = 0, ''
        while i < len(text):
            w = next((w for w in words if text.startswith(w[0], i)), None)
            c = text[i]
            if w or c in sy or c == '\n':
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

    def run_code():
        E().locator('.ck-run').click()
        page.wait_for_timeout(250)

    def reset():
        E().locator('.ck-reset').click()

    def goal_ok(i):
        return 'ck-ok' in (E().locator('.ck-goals li').nth(i).get_attribute('class') or '').split()

    def all_ok():
        n = E().locator('.ck-goals li').count()
        return all(goal_ok(i) for i in range(n)) and bool({'ok', 'gold'} & set(msg_kind().split()))

    def u16(i):
        return len(code()[:i].encode('utf-16-le')) // 2

    def select(text, start=0):
        i = code().find(text, start)
        check(i >= 0, 'cannot find %r in the code' % text)
        ta().evaluate('(t, r) => { t.focus(); t.setSelectionRange(r[0], r[1]); }', [u16(i), u16(i + len(text))])

    def tap_at(i):
        ta().evaluate('(t, i) => { t.focus(); t.setSelectionRange(i, i); }', u16(i))

    def caret():
        u, s = ta().evaluate('t => t.selectionStart'), code()
        return next((i for i in range(len(s) + 1) if len(s[:i].encode('utf-16-le')) // 2 >= u), len(s))

    def msg_kind():
        return E().locator('.ck-code .say').get_attribute('class') or ''

    def refused(where, n, has=None, goal=None):
        check('no' in msg_kind().split(), where + ': the wrong code was accepted (no red hint)')
        texts = norm(E().locator('.ck-code .say').inner_text())
        check(len(texts) > 5 and '`' not in texts, where + ': no hint text, or a backtick shows')
        if has:
            check(has in texts, '%s: the hint does not say %r: %r' % (where, has, texts))
        if goal is not None:
            check(not goal_ok(goal), '%s: goal %d is ticked for wrong code' % (where, goal + 1))
        check(stars() == n, where + ': a star was given for wrong code')

    def accepted(where):
        check(all_ok(), '%s: the right code was refused: %r' % (where, norm(E().locator('.ck-code .say').inner_text())))

    def css_of(sel, prop, frame_sel=S + '.ck-frame', nth=0):
        """what the preview's browser computed (the preview is a real page: this reads it, it changes nothing)"""
        return page.frame_locator(frame_sel).nth(nth).locator(sel).first.evaluate('(e, p) => getComputedStyle(e)[p]', prop)

    pv = lambda sel, prop: css_of(sel, prop, S + '.ck-frame', cur['ed'])
    att = lambda a: (' %s="' % a, '%s="' % a)

    # ----- 0 welcome -----
    check(scene() == 'welcome', 'the lecture did not open on the welcome scene')
    check(stars() == 0, 'stars should start at 0')
    total = int(page.locator('#starOf').inner_text().replace('/', ''))
    check(total == 17, 'expected 17 star stations, the page says %d' % total)
    no_scroll('welcome')
    shot('welcome')
    page.locator(S + '.btn.big').click()
    page.wait_for_timeout(350)
    check(scene() == 'warm', 'the welcome button did not open the warm-up')

    # ----- 1 warm: three questions from lesson 18 -----
    n = stars()
    wrong_then_right('warm', '<footer>', '<nav>')
    shot('warm')
    wrong_then_right('warm', 'يلوّن الصفحة', 'يجد الأخطاء في كود HTML، واللعبة أن تصل إلى صفر أخطاء')
    wrong_then_right('warm', 'لأنها تجعل الصفحة ملوّنة', 'اسم الوسم يشرح معناه: يقرؤه محرّك البحث وقارئ الشاشة والمبرمج التالي')
    finish('warm', n)

    # ----- 2 paint: one word in <link>, two stylesheets -----
    nxt('paint'); n = stars()
    bg = lambda: css_of('body', 'backgroundColor', S + '.ck-frame')
    page.locator(S + '.l19-file[data-f="dark.css"]').click()
    check(bg() == 'rgb(18, 18, 18)', 'paint: dark.css did not paint the page dark (%s)' % bg())
    check('dark.css' in page.locator(S + '.l19-fname').inner_text(), 'paint: the <link> line does not show dark.css')
    page.locator(S + '.l19-file[data-f="falcons.css"]').click()
    check(bg() == 'rgb(243, 239, 230)', 'paint: falcons.css did not paint the page (%s)' % bg())
    nav = page.frame_locator(S + '.ck-frame').locator('nav')
    check(norm(nav.inner_text()) == 'الرئيسية · حقائق · الترتيب', 'paint: the nav is not lesson 18\'s nav (%r)' % nav.inner_text())
    check([a.get_attribute('href') for a in nav.locator('a').all()] == ['index.html', 'facts.html', 'ranking.html'], 'paint: the nav links are not lesson 18\'s pages')
    check(css_of('a', 'pointerEvents') == 'none', 'paint: a tap on a nav link in the preview would leave the page')
    shot('paint')
    page.locator(S + '.l19-file[data-f=""]').click()
    check(bg() == 'rgba(0, 0, 0, 0)', 'paint: with no CSS the page is not plain (%s)' % bg())
    wrong_then_right('paint', 'كُتبت الصفحة كلها من جديد', 'كلمة واحدة فقط: اسم الملف في سطر <link>')
    wrong_then_right('paint', 'بناء هيكل الصفحة: العناوين والفقرات', 'تنسيق شكل الصفحة: الألوان والخطوط والأحجام')
    finish('paint', n)

    # ----- 3 rule: selector, property, value -----
    nxt('rule'); n = stars()
    page.locator(S + '.l19-p-prop').click(); hint('rule (property before selector)', 'المحدِّد')
    page.locator(S + '.l19-p-sel').click()
    page.locator(S + '.l19-p-ob').click(); hint('rule (a brace is not the property)', 'الخاصية')
    page.locator(S + '.l19-p-prop').click()
    page.locator(S + '.l19-p-val').click()
    check(page.locator(S + '.l19-part.l19-on').count() == 3, 'rule: the three parts are not marked')
    shot('rule')
    wrong_then_right('rule', '=', ':')
    page.locator(S + '.q-card .kicker', has_text='2 / 2').wait_for(state='visible', timeout=5000)   # ':' is right above and wrong here
    wrong_then_right('rule', ':', ';')
    finish('rule', n)

    # ----- 4 first: the first rule he types -----
    nxt('first'); n = stars()
    W1 = ['h1', 'color', 'green', 'red', 'blue']
    run_code(); refused('first (empty)', n, 'h1', 0)
    ta().focus(); typ('h1 color: green;', W1)                  # refused: no braces
    run_code(); refused('first (no braces)', n, 'هل نسيت', 0)
    reset(); ta().focus(); kb.type('h1 { colour: green; }')    # refused: British spelling (typed by hand)
    run_code(); refused('first (colour)', n, 'الأمريكي', 1)
    reset(); ta().focus(); typ('h1 { color green; }', W1)     # refused: no colon
    run_code(); refused('first (no colon)', n, 'النقطتان', 1)
    reset(); ta().focus(); kb.type('h1 { color: gren; }')      # refused: a colour the browser does not know
    run_code(); refused('first (gren)', n, 'لا يعرف لوناً', 1)
    reset(); ta().focus(); kb.type('h1 { color: black; }')     # refused: black is the colour it already has
    run_code(); refused('first (black)', n, 'أسود', 1)
    reset(); ta().focus(); kb.type('h1 { color: red; } }')     # refused: an extra }
    run_code(); refused('first (extra })', n, 'زائد')
    for label, wrong, has, g in [                              # the review's wrong answers: each is refused with a true hint
            ('#ff00 (4 digits: see-through)', 'h1 { color: #ff00; }', '6 خانات', 1),
            ('white on the white page', 'h1 { color: white; }', 'لون خلفيته نفسه', 1),
            ('transparent', 'h1 { color: transparent; }', 'شفّاف', 1),
            ('yellow (contrast below WCAG)', 'h1 { color: yellow; }', 'WCAG', 1),
            ('rgb(300,0,0)', 'h1 { color: rgb(300,0,0); }', 'من 0 إلى 255', 0),
            ('rgb (255,0,0)', 'h1 { color: rgb (255,0,0); }', 'لا مسافة', 0),
            ('h1, p', 'h1, p { color: red; }', 'المطلوب العنوان', 2),
            ('h1 and p rules', 'h1 { color: red; }\np { color: blue; }', 'الفقرات', 2),
            ('body reaches all', 'h1 { }\nbody { color: green; }', 'كل ما بداخلها', 2),
            ('Arabic ؛', 'h1 { color: green؛ }', 'الإنجليزية', 0),
            ('Arabic ،', 'h1 { color: rgb(255، 0، 0); }', 'فاصلة عربية', 0),
            ('Arabic digits', 'h1 { color: red; font-size: ٤٠px; }', 'رقم عربي', 0),
            ('h1 {{', 'h1 {{ color: red; }', 'زائد بعد المحدِّد', 0)]:
        reset(); ta().focus(); kb.type(wrong)
        run_code(); refused('first (%s)' % label, n, has, g)
    reset(); ta().focus(); typ('H1 { color: GREEN }', ['color'])   # capitals and no final ; : the browser accepts both
    run_code(); accepted('first (H1, GREEN, no ;)')
    check(pv('h1', 'color') == 'rgb(0, 128, 0)', 'first: the preview heading is not green')
    check(pv('p', 'color') == 'rgb(0, 0, 0)', 'first: the paragraph changed too')
    shot('first')
    finish('first', n)

    # ----- 5 link: <link rel="stylesheet" href="style.css"> -----
    nxt('link'); n = stars()
    check(caret() == code().index('\n</head>'), 'link: the caret does not wait on the empty line above </head>')
    WL = ['link', att('rel'), 'stylesheet', att('href'), 'style.css']
    typ('<link rel="stylesheet" href="Style.css">', WL)          # refused: a capital S
    check('<link rel="stylesheet" href="Style.css">' in code(), 'link: the attribute keys did not type a space first (%r)' % code())
    run_code(); refused('link (Style.css)', n, 'الحرف الصغير غير الكبير', 2)
    files = norm(page.locator(S + '.l19-files').inner_text())
    check(all(f in files for f in ('index.html', 'facts.html', 'ranking.html', 'boss.html')) and 'gallery' not in files and 'contact' not in files, 'link: the folder is not lesson 18\'s site (%r)' % files)
    select('Style.css'); kb.type('/style.css')                   # refused: a leading /
    run_code(); refused('link (/style.css)', n, 'احذف', 2)
    reset(); ta().focus(); typ('<link rel="stylesheet" href="style.css"', WL)   # refused: no > at the end
    run_code(); refused('link (no >)', n, 'ينقصه', 1)
    kb.press('Enter'); kb.type('</head>')                        # the old false hint said "add </head>": still refused, the hint still names the >
    run_code(); refused('link (no >, two </head>)', n, 'ينقصه', 1)
    reset(); ta().focus(); typ('<link rel="stylesheet" href="style.css>', WL)   # refused: the quote after style.css is missing
    run_code(); refused('link (href quote not closed)', n, 'لم تُغلق', 2)
    reset(); ta().focus(); typ('<link rel="stylesheet href="style.css">', WL)   # refused: the quote after stylesheet is missing
    run_code(); refused('link (rel quote not closed)', n, 'لم تُغلق', 1)
    reset(); ta().focus(); typ('<link rel="stylesheet"', WL); kb.type('href="style.css">')   # refused: href glued to the quote
    run_code(); refused('link (glued)', n, 'ملتصق', 2)
    reset(); ta().focus(); typ('<link rel="stylesheet" href=style.css>', WL[:3] + ['style.css'])   # refused: no quote marks
    run_code(); refused('link (no quotes)', n, 'علامتي تنصيص', 2)
    reset(); ta().focus(); typ('<link rel="stylesheet" href="style.css"></link>', WL)   # refused: </link>
    run_code(); refused('link (</link>)', n, 'ليس له وسم إغلاق')
    reset(); tap_at(code().index('<body>') + len('<body>')); kb.press('Enter'); typ('<link rel="stylesheet" href="style.css">', WL)   # refused: in the body
    run_code(); refused('link (in the body)', n, 'العادة الجيدة', 0)
    reset(); ta().focus(); typ('<link rel="stylesheet" href="style.css">', WL)
    run_code(); accepted('link')
    check(pv('h1', 'backgroundColor') == 'rgb(11, 107, 58)', 'link: the preview is not painted by style.css')
    shot('link')
    wrong_then_right('link', 'أنسخ ملف style.css أربع مرات بأسماء مختلفة', 'أضع سطر <link> نفسه في <head> كل صفحة')
    finish('link', n)

    # ----- 6 mixer: three lights -----
    nxt('mixer'); n = stars()
    ch = lambda c: page.locator(S + '.l19-ch[data-c="%s"]' % c).click()
    mixok = lambda: page.locator(S + '.l19-mixok').click()
    mixok(); hint('mixer (black is not red)', 'أضئ')
    ch('r'); mixok()
    page.locator(S + '.l19-mission .kicker', has_text='2 / 3').wait_for(state='visible', timeout=3000)
    ch('b'); mixok(); hint('mixer (red + blue is not yellow)', 'أطفئ')
    ch('b'); ch('g')
    check('#ffff00' in norm(page.locator(S + '.l19-codes').inner_text()), 'mixer: red + green does not show #ffff00')
    shot('mixer')
    mixok(); ch('b'); mixok()
    check(page.locator(S + '.l19-sw').evaluate('e => e.style.background') == 'rgb(255, 255, 255)', 'mixer: three lights do not make white')
    wrong_then_right('mixer', 'لأن 255 أكبر رقم في الرياضيات', 'كل رقم بايت واحد: ثمانية مصابيح تصنع 256 قيمة، من 0 إلى 255')
    wrong_then_right('mixer', 'rgb(0, 0, 255)', 'rgb(255, 0, 0)')
    finish('mixer', n)

    # ----- 7 three: red by name, hex and rgb() -----
    nxt('three'); n = stars()
    W3 = ['ff', '00', 'rgb(|)', '255', ',']
    check(caret() == code().index(';\n}\np'), 'three: the caret does not wait after color: in the h2 rule')
    typ('#ff000', W3)                                            # refused: five hex digits
    run_code(); refused('three (#ff000)', n, 'خانات', 1)
    ta().focus(); kb.type('0')
    run_code(); refused('three (p still empty)', n, 'قيمة', 2)
    check(goal_ok(1), 'three: #ff0000 for h2 was refused')
    tap_at(code().index(';\n}', code().index('p {'))); kb.type('rgb(0,255,0)')   # refused: green, not red
    run_code(); refused('three (rgb green)', n, 'لون آخر', 2)
    select('rgb(0,255,0)'); kb.type('rgb(300,0,0)')             # refused: 300 is more than one byte
    run_code(); refused('three (rgb 300)', n, 'من 0 إلى 255', 2)
    select('rgb(300,0,0)'); kb.type('rgb(255,0,0')              # refused: the bracket is not closed
    run_code(); refused('three (no closing bracket)', n, 'القوس', 2)
    ta().focus(); kb.type(')')                                   # rgb() with no spaces is fine
    run_code(); accepted('three')
    check(pv('h2', 'color') == 'rgb(255, 0, 0)' and pv('p', 'color') == 'rgb(255, 0, 0)', 'three: the preview is not red')
    shot('three')
    finish('three', n)
    select('#ff0000'); kb.type('#F00')                           # three capital digits are the same red
    run_code(); accepted('three (#F00)')
    focus(); kb.type('\nh2, p { color: blue; }')                # refused: a later rule paints them blue, and the hint names it
    run_code(); refused('three (a later rule)', n + 1, 'h2, p', 1)
    check('أحمر صافٍ' in norm(E().locator('.ck-code .say').inner_text()), 'three: the hint for a later rule does not say #F00 is pure red')

    # ----- 8 props: five properties -----
    nxt('props'); n = stars()
    for p in ('color', 'background', 'font-family', 'font-size', 'text-align'):
        page.locator(S + '.l19-prop[data-p="%s"]' % p).click()
    check(css_of('h1', 'textAlign') == 'center' and css_of('h1', 'fontSize') == '40px', 'props: the preview heading is not centred and 40px')
    shot('props')
    wrong_then_right('props', 'font-size', 'text-align')
    wrong_then_right('props', 'حجم الخط', 'نوع الخط')
    finish('props', n)

    # ----- 9 picker: three colours from the picture -----
    nxt('picker'); n = stars()
    reg = lambda k: page.locator(S + '.l19-reg[data-k="%s"]' % k).click()
    add = lambda: page.locator(S + '.l19-add').click()
    done = lambda: page.locator(S + '.l19-pdone').click()
    reg('sky')
    check('#0b1a3a' in page.locator(S + '.l19-loupe').inner_text(), 'picker: the loupe does not show the sky colour')
    add(); add(); hint('picker (the same colour twice)', 'من قبل')
    reg('stands'); add()
    done(); hint('picker (two colours)', 'ثلاثة')
    reg('shirt'); add()
    reg('ball'); add(); hint('picker (a fourth colour)', 'ثلاثة')
    done(); hint('picker (three dark colours)', 'متقاربة')
    page.locator(S + '.l19-slot[data-i="2"]').click()          # remove the shirt
    reg('pitch'); add()
    done(); hint('picker (sky, stands, pitch: best pair 4.19:1, below 4.5)', 'متقاربة')
    page.locator(S + '.l19-slot[data-i="2"]').click()          # remove the pitch
    page.locator(S + '.l19-slot[data-i="1"]').click()          # remove the stands
    reg('light'); add(); reg('ball'); add()
    shot('picker')
    done()
    wrong_then_right('picker', 'لأن CSS لا تقبل أكثر من ثلاثة ألوان', 'عادة جيدة في التصميم: ألوان قليلة تجعل الموقع مرتّباً ومتناسقاً')
    finish('picker', n)

    # ----- 10 style: his page in his three colours -----
    nxt('style'); n = stars()
    PAL = ['#0b1a3a', '#ffd34d', '#ffffff']
    check([norm(t) for t in E().locator('.ck-snip').all_inner_texts()][:3] == PAL, 'style: the colour keys are not his three colours')
    check(caret() == code().index(';\n  color'), 'style: the caret does not wait after background:')

    def fill(v):
        tap_at(code().index(': ;') + 2); typ(v, PAL)
    typ('#0b1a3a', PAL)
    for v in ('#0b1a3a', '#ffd34d', '#ffd34d', '#ffffff', '#ffd34d'):   # body text the same as its background
        fill(v)
    run_code(); refused('style (the nav dots take body\'s colour)', n, 'النقطتان', 4)
    check(all(goal_ok(i) for i in range(4)), 'style: the colours from his palette were refused')
    select('#0b1a3a', code().index('color: #0b1a3a')); key('#ffffff')
    select('#ffffff', code().index('p {')); kb.type('red')       # refused: red is not one of his colours
    run_code(); refused('style (red)', n, 'ألوانك', 2)
    select('red'); key('#ffffff')
    focus(); typ('\nfooter {\nbackground: navy;\n}')              # refused: navy is readable, but not his
    run_code(); refused('style (navy)', n, 'ليس من ألوانك')
    select('\nfooter {\nbackground: navy;\n}'); kb.press('Backspace')
    run_code(); accepted('style')
    check(pv('body', 'backgroundColor') == 'rgb(11, 26, 58)' and pv('a', 'color') == 'rgb(255, 211, 77)', 'style: the preview is not in his colours')
    E().locator('.ck-view').scroll_into_view_if_needed()
    shot('style')
    finish('style', n)

    # ----- 11 class: class="news" and id="top" in the HTML -----
    nxt('class'); n = stars()
    WC = [att('class'), att('id'), 'news', 'top']
    check(caret() == code().index('>فاز'), 'class: the caret does not wait inside the first <p>')
    typ(' class="news"', WC)
    check('<p class="news">فاز' in code(), 'class: the class key did not type a space first (%r)' % code())
    select('class="news"'); kb.type('class="news')              # refused: the closing quote is missing
    run_code(); refused('class (quote not closed)', n, 'لم تُغلق', 0)
    select('class="news'); kb.type('class="news"')
    tap_at(code().index('<p>') + 2); kb.type(' class=news')     # refused: no quote marks
    run_code(); refused('class (no quotes)', n, 'علامتي تنصيص', 0)
    select('class=news'); typ('class="news"', WC[2:])
    run_code(); refused('class (no id yet)', n, 'المعرّف', 1)
    check(goal_ok(0), 'class: two paragraphs with class="news" were refused')
    tap_at(code().index('"news"') + len('"news"')); typ(' id="top', WC)   # refused: the quote after top is missing
    run_code(); refused('class (id quote not closed)', n, 'لم تُغلق', 1)
    select(' id="top'); kb.press('Backspace')
    select('class="news"'); kb.type('class="news id="top"')     # refused: the quote after news is missing
    run_code(); refused('class (class quote not closed)', n, 'لم تُغلق')
    select('class="news id="top"'); kb.type('class="news"')
    tap_at(code().index('"news"') + len('"news"')); kb.type('id="top"')   # refused: glued to the quote
    run_code(); refused('class (glued)', n, 'ملتصق', 1)
    select('id="top"'); kb.press('Backspace'); typ(' id="top"', WC)
    tap_at(code().index('<p>') + 2); typ(' id="top"', WC)        # refused: the same id twice
    run_code(); refused('class (two ids)', n, 'واحد', 1)
    for _ in range(3):
        E().locator('.ck-undo').click()
    tap_at(code().index('<p>') + 2); typ(' class="news"', WC)    # refused: the third paragraph is not news
    run_code(); refused('class (third paragraph)', n, 'ليست خبراً', 0)
    for _ in range(3):
        E().locator('.ck-undo').click()
    run_code(); accepted('class')
    check(pv('#top', 'backgroundColor') == 'rgb(255, 211, 77)', 'class: the top story is not on gold')
    check(css_of('p:nth-of-type(2)', 'color', S + '.ck-frame') == 'rgb(11, 107, 58)' and css_of('p:nth-of-type(3)', 'color', S + '.ck-frame') == 'rgb(0, 0, 0)', 'class: the wrong paragraphs are green')
    shot('class')
    wrong_then_right('class', 'لا فرق بينهما', 'الصنف اسم لمجموعة عناصر، والمعرّف اسم لعنصر واحد فقط')
    wrong_then_right('class', '#news', '.news')
    finish('class', n)

    # ----- 12 drill: only that one -----
    nxt('drill'); n = stars()
    WD = ['news', 'top', 'color', 'background']
    ta().focus(); typ('#news { color: green; }', WD)             # refused: a class written as an id
    run_code(); refused('drill (#news)', n, 'بنقطة', 0)
    reset(); ta().focus(); typ('news { color: green; }', WD)     # refused: no dot
    run_code(); refused('drill (news without a dot)', n, 'بدون النقطة', 0)
    reset(); ta().focus(); typ('p { color: green; }', WD)        # refused: every paragraph
    run_code(); refused('drill (p)', n, '.news', 0)
    reset(); ta().focus(); typ('.news { color: green; }\n.top { background: gold; }', WD)   # refused: an id written as a class
    run_code(); refused('drill (.top)', n, 'بعلامة #', 1)
    select('.top'); typ('.news', WD)                             # refused: the second story gets the background too
    run_code(); refused('drill (background on both)', n, 'الخبر الثاني', 1)
    select('.news', code().index('\n')); typ('#top', WD)
    select('gold'); kb.type('#ff00')                             # refused: #ff00 is a see-through colour
    run_code(); refused('drill (#top #ff00)', n, '6 خانات', 1)
    select('#ff00'); kb.type('white')                            # refused: a white background on the white page
    run_code(); refused('drill (white background)', n, 'بلون الصفحة', 1)
    select('white'); kb.type('gold'); select('green'); kb.type('#ff00')   # refused: see-through text
    run_code(); refused('drill (.news #ff00)', n, '6 خانات', 0)
    select('#ff00'); kb.type('white')                            # refused: white text on the white page
    run_code(); refused('drill (white text)', n, 'لون خلفيته نفسه', 0)
    select('white'); kb.type('green')
    run_code(); accepted('drill')
    check(pv('#top', 'backgroundColor') == 'rgb(255, 215, 0)' and css_of('p:nth-of-type(3)', 'color', S + '.ck-frame') == 'rgb(0, 0, 0)', 'drill: the preview is wrong')
    shot('drill')
    finish('drill', n)

    # ----- 13 devtools: change it live, refresh, it is gone -----
    nxt('devtools'); n = stars()
    node = lambda k: page.locator(S + '.l19-node[data-n="%s"]' % k).click()
    mh1 = lambda p: page.locator(S + '.l19-mh1').evaluate('(e, p) => getComputedStyle(e)[p]', p)
    sheet = norm(page.locator(S + '.l19-sheet').inner_text())
    check(all(r in sheet for r in ('body {', 'font-family: Tahoma, sans-serif;', 'h1 {', 'p {')), 'devtools: the file on the server does not hold the rules Styles shows (%r)' % sheet)
    node('p'); hint('devtools (the paragraph)', 'المطلوب')
    node('h1')
    page.locator(S + '.l19-val').click(); page.locator(S + '.l19-swatch').first.click()
    check(mh1('color') == 'rgb(11, 107, 58)', 'devtools: the colour did not change live')
    page.locator(S + '.l19-reload').click()                      # a refresh too early: back to the start, not stuck
    check(mh1('color') == 'rgb(34, 34, 34)', 'devtools: the refresh did not undo the colour')
    check('<h1>' in page.locator(S + '.l19-step').inner_text(), 'devtools: after an early refresh the first step is not asked again')
    node('h1')
    page.locator(S + '.l19-plus').click()                        # the size before the colour is fine
    page.locator(S + '.l19-val').click(); page.locator(S + '.l19-swatch').nth(1).click()
    for _ in range(3):
        page.locator(S + '.l19-plus').click()
    check(mh1('fontSize') == '40px' and mh1('color') == 'rgb(200, 16, 46)', 'devtools: the size or the colour did not change')
    shot('devtools')
    page.locator(S + '.l19-reload').click()
    check(mh1('fontSize') == '32px' and mh1('color') == 'rgb(34, 34, 34)', 'devtools: the refresh did not bring style.css back')
    check(page.locator(S + '.l19-node.l19-on').count() == 0, 'devtools: a node is still selected after the refresh')
    wrong_then_right('devtools', 'لأن الإنترنت انقطع', 'أدوات المطوّر تغيّر نسخة المتصفح فقط، لا الملف style.css')
    wrong_then_right('devtools', 'أضغط التحديث مرة ثانية', 'أنسخها إلى ملف style.css')
    finish('devtools', n)

    # ----- 14 night: night.css, then one word in <link> -----
    nxt('night'); n = stars()
    check(page.locator(S + '.l19-partb').is_hidden(), 'night: the switch shows before night.css is written')
    WN = ['black', 'white', '#111111', '#eeeeee', 'color']
    check(caret() == code().index(';\n  color'), 'night: the caret does not wait after background:')
    typ('white', WN); tap_at(code().index(': ;') + 2); typ('black', WN)   # refused: a light background
    run_code(); refused('night (white background)', n, 'أغمق', 0)
    select('white'); key('#111111'); select('black'); key('#eeeeee')
    run_code(); refused('night (dark-blue links)', n, 'الروابط', 2)
    check(goal_ok(0) and goal_ok(1), 'night: the dark background and light text were refused')
    select('#eeeeee'); kb.type('transparent')                    # refused: see-through text
    run_code(); refused('night (transparent text)', n, 'شفّاف', 1)
    select('transparent'); kb.type('#fff0')                      # refused: #fff0 is see-through white
    run_code(); refused('night (#fff0)', n, '6 خانات', 1)
    select('#fff0'); key('#eeeeee')
    focus(); typ('a { color: #eeeeee; }', WN)
    run_code(); accepted('night.css')
    page.locator(S + '.l19-partb').wait_for(state='visible', timeout=3000)
    cur['ed'] = 1
    check(caret() == code().index('.css">'), 'night: the caret does not wait after the word style in <link>')
    ta().focus(); key('night')                                   # refused: stylenight.css
    run_code(); refused('night (stylenight.css)', n, 'night.css')
    E().locator('.ck-undo').click()
    ta().focus()                                                 # back to the box (Run took the focus): the caret is where undo left it
    for _ in range(5):
        kb.press('Backspace')
    check(code().count('href=".css"') == 1, 'night: undo and five Backspaces did not leave href=".css" (%r)' % code())
    key('night'); select('.css"'); kb.type('"')                # refused: night without .css
    run_code(); refused('night (night without .css)', n, '.css')
    select('night"'); kb.type('./night.css"')                  # ./ means "this folder": a real browser takes it, so the check does too
    run_code()
    check('ok' in msg_kind().split() and 'style.css' in norm(E().locator('.ck-code .say').inner_text()), 'night: the switch to night.css was not accepted, or it does not ask to go back')
    check(pv('body', 'backgroundColor') == 'rgb(17, 17, 17)', 'night: the preview is not in night.css')
    check(stars() == n, 'night: the star came before going back to style.css')
    shot('night')
    select('night.css'); kb.type('style.css')
    run_code()
    check(pv('body', 'backgroundColor') == 'rgb(243, 239, 230)', 'night: the preview is not back in style.css')
    finish('night', n)
    cur['ed'] = 0

    # ----- 15 alone: the captain by his class -----
    nxt('alone'); n = stars()
    RULE = ' { background: gold; color: navy; font-size: 24px; text-align: center; }'
    ta().focus(); typ('captain' + RULE)                          # refused: no dot
    run_code(); refused('alone (captain without a dot)', n, 'بدون النقطة', 0)
    reset(); ta().focus(); typ('#captain' + RULE)                 # refused: # for a class
    run_code(); refused('alone (#captain)', n, 'بنقطة', 0)
    reset(); ta().focus(); typ('.Captain' + RULE)                 # refused: a capital C
    run_code(); refused('alone (.Captain)', n, 'الصغيرة والكبيرة', 0)
    reset(); ta().focus(); typ('.captain' + RULE + '\nbody { font-size: 20px; }')   # refused: body's size reaches everyone inside it
    run_code(); refused('alone (body font-size)', n, 'يصل إلى كل ما بداخله', 4)
    reset(); ta().focus(); typ('p' + RULE)                        # refused: every player
    run_code(); refused('alone (p)', n, 'تصل إلى', 4)
    check(all(goal_ok(i) for i in range(4)), 'alone: the captain\'s four styles were not ticked')
    select('p {'); typ('.captain {')
    select('24px'); kb.type('16px')                             # refused: 16px is not bigger
    run_code(); refused('alone (16px)', n, 'أكبر من', 2)
    for label, wrong, has, g in [                              # the review's wrong answers
            ('#ff00 text', '.captain { background: navy; color: #ff00; font-size: 24px; text-align: center; }', '6 خانات', 1),
            ('white background on the white page', '.captain { background: white; color: navy; font-size: 24px; text-align: center; }', 'بلون الصفحة', 0),
            ('red on yellow at 20px: below 4.5:1', '.captain { background: yellow; color: red; font-size: 20px; text-align: center; }', '4.5:1', 1),
            ('Arabic digits', '.captain { background: gold; color: navy; font-size: ٢٤px; text-align: center; }', 'رقم عربي', 1)]:
        reset(); ta().focus(); kb.type(wrong)
        run_code(); refused('alone (%s)' % label, n, has, g)
    reset(); ta().focus(); kb.type('.captain { background: gold; color: black; font-size: 24px; text-align: center; }')   # black on gold reads well (about 15:1)
    run_code(); accepted('alone (black on gold)')
    check(pv('.captain', 'textAlign') == 'center' and css_of('p', 'textAlign', S + '.ck-frame') == 'start', 'alone: the preview is wrong')
    E().locator('.ck-view').scroll_into_view_if_needed()
    shot('alone')
    finish('alone', n)
    select('gold'); kb.type('yellow'); select('black'); kb.type('red')   # red on yellow is 3.7:1: enough for large text (24px)
    run_code(); accepted('alone (red on yellow at 24px)')

    # ----- 16 dict -----
    nxt('dict'); n = stars()
    terms = {'CSS': 'لغة تنسيق شكل الصفحة', 'style': 'تنسيق', 'stylesheet': 'ملف التنسيقات', 'selector': 'المحدِّد: يختار العنصر',
             'class': 'صنف: اسم لمجموعة عناصر', 'id': 'معرّف: اسم لعنصر واحد', 'property': 'خاصية', 'value': 'قيمة', 'font': 'خط'}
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

    # ----- 17 teach -----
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
    check('15 سؤالاً' in text and 'من 20' in text, 'finale: the homework card must say 15 questions and out of 20')
    check('13 منها تُصحَّح فوراً' in text and 'يصحّحهما الأستاذ' in text, 'finale: the homework card does not say that the teacher marks the last two questions')
    check('السؤال 14' in text and 'لوّن صفحتك' in text, 'finale: the text and file questions are not restated')
    check('كل شيء صندوق' in text, 'finale: the next lesson is not named')
    check(stars() == total, 'finale: %d of %d stars' % (stars(), total))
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
        if scene() in ('mixer', 'picker', 'devtools', 'night'):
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
