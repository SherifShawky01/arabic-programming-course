"""Check lessons on the LOCAL test server (npm run dev / port 3210, test codes only) at phone size:
   python tests/site_check.py 6 7 8
For each lesson: the explanation tab (no Arabic in code boxes, nothing wider than the screen), the homework tab
(number of questions), and the gold lecture button (opens the right lecture, whose Next loads the next station page).
Saves tests/shots/site-NN-*.png."""
import sys, re, json, pathlib
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent
URL = 'http://localhost:3210'
bad = 0
with sync_playwright() as pw:
    b = pw.chromium.launch()
    pg = b.new_page(viewport={'width': 375, 'height': 812}, is_mobile=True, has_touch=True)
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append('console: ' + m.text) if m.type == 'error' and 'favicon' not in m.text else None)
    pg.goto(URL); pg.wait_for_timeout(1200)
    out = pg.locator('button', has_text='خروج')
    if out.count(): out.first.click(); pg.wait_for_timeout(800)
    pg.fill('input[type=password]', 'admin-test'); pg.locator('button', has_text='دخول').first.click(); pg.wait_for_timeout(1500)
    for n in sys.argv[1:]:
        n = int(n)
        pg.goto(URL); pg.wait_for_timeout(1200)
        pg.locator('.t', has_text=re.compile(r'^\s*%d\s·' % n)).first.click(); pg.wait_for_timeout(1500)
        pg.locator('button', has_text='الشرح').first.click(); pg.wait_for_timeout(500)
        info = pg.evaluate("""() => ({ sw: document.documentElement.scrollWidth,
            arabicPre: [...document.querySelectorAll('.notes pre')].filter(p => /[\\u0600-\\u06FF]/.test(p.textContent)).length,
            widePre: [...document.querySelectorAll('.notes pre')].filter(p => p.scrollWidth > p.clientWidth + 2).map(p => p.textContent.slice(0, 40)),
            heads: document.querySelectorAll('.notes h3').length,
            raw: [...document.querySelectorAll('.notes p, .notes li')].filter(p => /^\\s*(#|>|```|\\d+\\.\\s)/.test(p.textContent)).length })""")
        pg.screenshot(path=str(ROOT / 'shots' / ('site-%02d-notes.png' % n)), full_page=True)
        pg.locator('button', has_text='الواجب').first.click(); pg.wait_for_timeout(700)
        qn = pg.evaluate("() => document.querySelectorAll('.quiz .q, .qz, [data-q]').length")
        txt = pg.inner_text('body')
        m = re.search(r'\((\d+) سؤالًا\)', txt)
        pg.screenshot(path=str(ROOT / 'shots' / ('site-%02d-hw.png' % n)), full_page=False)
        # the lecture button
        lec = pg.locator('text=افتح المحاضرة التفاعلية').first
        lec_ok, fr = 'NO LECTURE BUTTON', []
        if lec.count():
            # the button opens lectures/lesson-NN.html in the same tab, which forwards to a station page lesson-NN/01.html …
            page_of = lambda u: re.search(r'/lectures/lesson-%02d/(\d\d)\.html' % n, u)
            title = lec.inner_text().strip()
            lec.click()
            try:
                pg.wait_for_url(re.compile(r'/lectures/lesson-%02d/\d\d\.html' % n), timeout=10000)
            except Exception:
                pass
            if page_of(pg.url):
                pg.wait_for_selector('#stage .scene'); a = page_of(pg.url).group(1)
                pg.locator('#next').tap(); pg.wait_for_timeout(1500); pg.wait_for_selector('#stage .scene')
                b2 = page_of(pg.url).group(1) if page_of(pg.url) else pg.url
                back = pg.locator('#back')
                bw = back.bounding_box() if back.count() else None
                sw = pg.evaluate('document.documentElement.scrollWidth')
                pg.screenshot(path=str(ROOT / 'shots' / ('site-%02d-lecture.png' % n)))
                if back.count():
                    back.tap(); pg.wait_for_timeout(2500)
                home = pg.url.rstrip('/') == URL and pg.get_by_text(title, exact=True).count() > 0   # the same lesson, by its lecture button
                lec_ok = 'address shows page %s, Next changes it to page %s, «✕ الدرس» %s wide, page width %d, back on the lesson: %s' % (a, b2, int(bw['width']) if bw else 'MISSING', sw, home)
                fr = b2 != a and bw is not None and sw <= 375 and home
            else:
                lec_ok = 'NOT OPENED (address: %s)' % pg.url
            loc = pg.request.get(URL + '/lectures/lesson-%02d.html' % n)
            js = pg.request.get(URL + '/lectures/lesson-%02d/lecture.js' % n)
            t = re.search(r'<title>(.*?)</title>', loc.text())
            lec_ok += ' | local copy: %d %s, lecture.js %d' % (loc.status, t.group(1) if t else '', js.status)
            fr = fr and loc.status == 200 and js.status == 200
            back = pg.locator('button', has_text='رجوع للدرس')
            if back.count(): back.first.click(); pg.wait_for_timeout(600)
        ok = info['sw'] <= 375 and not info['arabicPre'] and not info['widePre'] and not info['raw'] and info['heads'] >= 3 and fr
        bad += not ok
        print('lesson %d: %s | notes sections %d, page width %d, arabic code boxes %d, wide code boxes %s, raw markdown lines %d | hw text says %s questions | lecture: %s'
              % (n, 'OK' if ok else 'PROBLEM', info['heads'], info['sw'], info['arabicPre'], info['widePre'] or 'none', info['raw'], m.group(1) if m else '?', lec_ok))
    print('page errors:', errs or 'none')
    b.close()
sys.exit(1 if bad or errs else 0)
