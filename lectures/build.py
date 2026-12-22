"""Bundle src/ into pages for each lesson:
  site/lesson-NN/    - the website version: one page per station (01.html, 02.html …) sharing lecture.js and lecture.css,
                       plus site/lesson-NN.html that opens the station he reached last time (needs Playwright's Chromium)
  build/<artifact>   - the page published as an artifact (no doctype: the host adds it)
  <offline>          - the same page with a full HTML shell, opens offline by double-click
Shared by every lesson: core.js, helpers.js, main.js, styles.css, page.html. Lessons 2 and later also share kit.js.
Run:  python build.py        (every lesson)
      python build.py 04     (only the lessons whose output name contains "04")
"""
import sys
from pathlib import Path

root = Path(__file__).parent
src = root / "src"
read = lambda name: (src / name).read_text(encoding="utf-8")

LESSONS = [
    dict(title="Mazen's Code Journey", pre=[], files=["links.js", "scenes-a.js", "scenes-b.js", "scenes-c.js"], css=[],
         artifact="mazen-code-journey.html", bundle="bundle.js", offline="Mazen-First-Lecture.html", num="01"),
    dict(title="Mazen's Workshop", pre=["lesson-02/config.js"],
         files=["kit.js", "lesson-02/links.js", "lesson-02/sim.js", "lesson-02/scenes-a.js", "lesson-02/scenes-b.js", "lesson-02/scenes-c.js"], css=["lesson-02/styles.css"],
         artifact="mazen-lesson-02.html", bundle="bundle-02.js", offline="Mazen-Lecture-02.html", num="02"),
]
# lessons 3 and later all have the same file layout
for n, title in [("03", "Mazen's Click Trip"), ("04", "Mazen's Secret Switches"), ("05", "Mazen's Literal Robot"),
                 ("06", "Mazen the Phone Doctor"), ("07", "Mazen's Shield"), ("08", "Mazen's Office"),
                 ("09", "Mazen's Four Tools"), ("10", "Mazen's Flowcharts"), ("11", "Mazen the Detective"),
                 ("12", "Mock Exam: IT Fundamentals"), ("13", "Mock Exam: Computational Thinking"),
                 ("14", "Mazen's First Page"), ("15", "Lists, Links and Pictures"), ("16", "Tables and Forms"),
                 ("17", "Pages for Everyone"), ("18", "Mazen's Site, Version 1"), ("19", "Mazen's Paint"), ("20", "Everything Is a Box")]:
    if not (src / ("lesson-" + n)).is_dir():
        continue  # not built yet
    d = "lesson-" + n + "/"
    code = ["code-kit.js"] if int(n) >= 14 else []  # lessons 14+ share the practice code editor
    LESSONS.append(dict(title=title, pre=[d + "config.js"], files=["kit.js"] + code + [d + "links.js", d + "scenes-a.js", d + "scenes-b.js", d + "scenes-c.js"],
                        css=["lesson-02/styles.css"] + [c.replace(".js", ".css") for c in code] + [d + "styles.css"],
                        artifact="mazen-lesson-" + n + ".html", bundle="bundle-" + n + ".js", offline="Mazen-Lecture-" + n + ".html", num=n))
LESSONS = [l for l in LESSONS if not sys.argv[1:] or any(a in l["offline"] for a in sys.argv[1:])]

VIEWPORT = (
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    # an iPhone zooms the whole page in when a text box with small letters is tapped; maximum-scale stops that (pinch zoom still works there)
    "<script>if(/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)))"
    "document.querySelector('meta[name=viewport]').content+=',maximum-scale=1'</script>\n"
)
RESET = "body{margin:0}img{max-width:100%}[hidden]{display:none!important}"

(root / "build").mkdir(exist_ok=True)
built = []
for lesson in LESSONS:
    js = "\n".join(read(n) for n in lesson["pre"] + ["core.js", "helpers.js"] + lesson["files"] + ["main.js"])
    assert "</script" not in js.lower(), "JS must not contain a closing script tag"
    js = "(function(){\n'use strict';\n" + js + "\n})();"
    css = "\n".join(read(n) for n in ["styles.css"] + lesson["css"])
    page = read("page.html").replace("__TITLE__", lesson["title"]).replace("/*__CSS__*/", css).replace("/*__JS__*/", js)

    (root / "build" / lesson["artifact"]).write_text(page, encoding="utf-8")
    (root / "build" / lesson["bundle"]).write_text(js, encoding="utf-8")
    shell = (
        '<!doctype html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n' + VIEWPORT +
        "<style>" + RESET + "</style>\n"
        "</head>\n<body>\n" + page + "\n</body>\n</html>\n"
    )
    (root / lesson["offline"]).write_text(shell, encoding="utf-8")
    built.append((lesson, js, css))
    print("built", lesson["offline"], len(page) // 1024, "KB")

# ----- the website: every station is its own page -----
#   site/lesson-NN/01.html, 02.html …  one page per station; all of them share lecture.js and lecture.css
#   site/lesson-NN.html and site/lesson-NN/index.html  open the station he reached last time
# The number of stations is read from the finished page in a headless browser (lesson 13 adds its tasks in a loop).
if built:
    import re, shutil
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = p.chromium.launch()
        tab = browser.new_page()
        counts = []
        for lesson, _, _ in built:
            tab.goto((root / lesson["offline"]).as_uri(), wait_until="domcontentloaded")
            tab.wait_for_selector("#dots .dot", state="attached")
            counts.append(tab.locator("#dots .dot").count())
        browser.close()
    tpl = read("page.html")
    fonts = re.search(r'<link rel="stylesheet" href="https://fonts[^>]*>\n', tpl).group(0)
    body = tpl[tpl.index('<div id="app">'):tpl.index("<script>")]
    for (lesson, js, css), total in zip(built, counts):
        nn = lesson["num"]
        cfg = read(lesson["pre"][0]) if lesson["pre"] else ""
        key = (re.search(r"key:\s*'([^']+)'", cfg) or re.search(r"key:\s*'([^']+)'", read("core.js"))).group(1)
        out = root / "site" / ("lesson-" + nn)
        shutil.rmtree(out, ignore_errors=True)
        out.mkdir(parents=True)
        (out / "lecture.js").write_text(js, encoding="utf-8")
        (out / "lecture.css").write_text(RESET + "\n" + css, encoding="utf-8")
        for k in range(1, total + 1):
            (out / ("%02d.html" % k)).write_text(
                '<!doctype html>\n<html lang="ar" dir="rtl" data-page="%d" data-pages="%d">\n<head>\n<meta charset="utf-8">\n' % (k, total)
                + VIEWPORT + "<title>%d · %s</title>\n" % (k, lesson["title"]) + fonts
                + '<link rel="stylesheet" href="lecture.css">\n</head>\n<body>\n' + body
                + '<script src="lecture.js"></script>\n</body>\n</html>\n', encoding="utf-8")
        def entry(prefix):
            return ('<!doctype html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n'
                    '<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>%s</title>\n'
                    "<style>html{background:#0e0c27;color:#fff8ec;font:18px/1.7 system-ui,sans-serif;text-align:center}a{color:#ffc65c}</style>\n"
                    "<script>/* open the lecture on the station he reached last time */\n"
                    "(function(){var i=0;try{i=JSON.parse(localStorage.getItem('%s')).i|0}catch(e){}i=Math.max(0,Math.min(%d,i));"
                    "location.replace('%s'+(i<9?'0':'')+(i+1)+'.html')})();</script>\n"
                    '</head>\n<body>\n<p><a href="%s01.html">افتح المحاضرة · Open the lecture</a></p>\n</body>\n</html>\n'
                    % (lesson["title"], key, total - 1, prefix, prefix))
        (out / "index.html").write_text(entry(""), encoding="utf-8")
        (root / "site" / ("lesson-%s.html" % nn)).write_text(entry("lesson-%s/" % nn), encoding="utf-8")
        print("site  ", "lesson-%s/" % nn, total, "pages")
