"""Plays lesson 7 (Mazen's Shield) like a student on a 375x812 phone: real taps, one wrong answer per station, then the right ones.
Run from mazen-lecture:  python tests/play_07.py
Prints one line per station and a final RESULT line; exits non-zero on failure."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = "07"
ROOT = Path(__file__).resolve().parent.parent
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / "shots"
SHOTS.mkdir(exist_ok=True)
for stream in (sys.stdout, sys.stderr):
    stream.reconfigure(encoding="utf-8")

errors = []
lines = []


class Fail(Exception):
    pass


def check(cond, why):
    if not cond:
        raise Fail(why)


def run(page):
    def stars():
        return int(page.locator("#starNum").inner_text())

    def scene_id():
        return page.locator("#stage > section").get_attribute("id").replace("scene-", "")

    def no_sideways(where):
        w = page.evaluate("document.documentElement.scrollWidth")
        check(w <= 375, f"{where}: page scrolls sideways (scrollWidth {w})")
        sw = page.evaluate("document.querySelector('#stage').scrollWidth")
        check(sw <= 375, f"{where}: the stage scrolls sideways (scrollWidth {sw})")
        out = page.evaluate("""() => [...document.querySelectorAll('#stage > section *')].filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.left < 15 || b.right > 360); }).map(e => e.tagName + '.' + e.className).slice(0, 3)""")
        check(not out, f"{where}: elements stick out of the 16px side gutters: {out}")

    def hint(where):
        """a wrong answer must show a rose hint with text in it"""
        loc = page.locator(".say.no")
        loc.first.wait_for(state="visible", timeout=3000)
        check(len(loc.first.inner_text().strip()) > 5, f"{where}: wrong answer gave no hint")

    def by(sel, text):
        return page.locator(sel).filter(has_text=text).first

    def exact(sel, text):
        return page.locator(sel).filter(has_text=re.compile("^" + re.escape(text) + "$")).first

    def shot(sid):
        page.screenshot(path=str(SHOTS / f"{NN}-{sid}.png"))

    def quiz(where, pairs, sel=".q-card .opt"):
        """runQuiz: for each question tap a wrong option (hint), then the right one; the next question comes 1.2 s later"""
        for wrong, right in pairs:
            by(sel, wrong).click()
            hint(where)
            by(sel, right).click()
            page.wait_for_timeout(1400)

    def station(sid, play):
        check(scene_id() == sid, f"expected scene {sid}, found {scene_id()}")
        before = stars()
        play()
        try:
            page.wait_for_function("n => document.querySelector('#starNum').textContent === String(n)", arg=before + 1, timeout=6000)
        except Exception:
            raise Fail(f"{sid}: the star counter did not go from {before} to {before + 1} (it shows {stars()})")
        no_sideways(sid)
        check("ready" in (page.locator("#next").get_attribute("class") or ""), f"{sid}: Next is not ready")
        lines.append(f"ok  {sid:9s} star {before + 1}")
        print(lines[-1])
        page.locator("#next").click()
        page.wait_for_timeout(700)

    # ---------- 0 welcome ----------
    check(scene_id() == "welcome", "the lecture did not open on the welcome scene")
    check(stars() == 0, "stars are not zero at the start")
    no_sideways("welcome")
    shot("welcome")
    by(".btn.big", "ارفع درعك").click()
    page.wait_for_timeout(700)

    # ---------- 1 warm ----------
    def warm():
        shot("warm")
        quiz("warm", [("برمجيات النظام", "البرمجيات التطبيقية"), ("جهاز إخراج", "جهاز إدخال"), ("أشتري جوالاً جديداً", "أبسط شيء")])
    station("warm", warm)

    # ---------- 2 bank ----------
    def bank():
        by(".opt", "أضغط الرابط بسرعة").click(); hint("bank")
        by(".opt", "أتصل أنا بالبنك").click()
        page.wait_for_timeout(1600)
        by(".l7-seg", "شكراً لثقتكم").click(); hint("bank neutral part")
        for part in ["من: 05", "تجمييد", "خلال ساعة واحدة", "verify-now", "كلمة المرور ورمز التحقق"]:
            by(".l7-seg", part).click()
            page.wait_for_timeout(250)
        check(page.locator(".l7-sign.on").count() == 5, "bank: five signs were not all lit")
        page.wait_for_timeout(700)
        shot("bank")
        by(".opt", "backup").click(); hint("bank name")
        by(".opt", "phishing").click()
    station("bank", bank)

    # ---------- 3 cia ----------
    def cia():
        for t in page.locator(".tile").all():
            t.click(); page.wait_for_timeout(200)
        page.locator(".l7-in").fill("abc")
        by(".btn", "تحقّق").click(); hint("cia letters")
        page.locator(".l7-in").fill("c i a")
        shot("cia")
        by(".btn", "تحقّق").click()
        page.wait_for_timeout(500)
        quiz("cia", [("integrity", "confidentiality"), ("availability", "integrity"), ("confidentiality", "availability")])
    station("cia", cia)

    # ---------- 4 broken ----------
    def sort(where, key, bins, n):
        for i in range(n):
            text = page.locator(".sort-card span").first.inner_text()
            right = next((b for k, b in key.items() if k in text), None)
            check(right, f"{where}: unknown card: {text}")
            if i == 0:
                page.locator(".bin.b-" + next(b for b in bins if b != right)).click(); hint(where)
                shot(where)
            page.locator(".bin.b-" + right).click()
            page.wait_for_timeout(350)

    station("broken", lambda: sort("broken", {"تسرّبت": "l7c", "غيّر درجته": "l7i", "متوقف": "l7a", "سارق فتح": "l7c", "حُذف": "l7a"}, ["l7c", "l7i", "l7a"], 5))

    # ---------- 5 malware ----------
    def malware():
        for t in page.locator(".tile").all():
            t.click(); page.wait_for_timeout(200)
        shot("malware")
        quiz("malware", [("spyware", "ransomware"), ("spyware", "trojan"), ("worm", "virus"), ("worm", "spyware"), ("virus", "worm"), ("hardware", "malware")])
    station("malware", malware)

    # ---------- 6 doors ----------
    station("doors", lambda: sort("doors", {"ربحت جائزة": "l7no", "من مرسل لا تعرفه": "l7no", "غير رسمي": "l7no", "موقف السيارات": "l7no",
                                             "المتجر الرسمي": "l7ok", "تحديث النظام": "l7ok", "عنوان موقع البنك": "l7ok", "أستاذك": "l7ok"}, ["l7ok", "l7no"], 8))

    # ---------- 7 social ----------
    def social():
        cases = [("أعطيه الرمز: هو موظف البنك", "أغلق الخط، وأتصل أنا بالبنك"), ("أرسل الرمز: خالد صديقي", "أتصل بخالد على رقمه القديم"), ("أطلب منه أن يتصل بي غداً", "أغلق الخط: لم أشترك")]
        for i, (wrong, right) in enumerate(cases):
            by(".l7-replies .step", wrong).click(); hint("social")
            by(".l7-replies .step", right).click()
            page.locator(".l7-trick").wait_for(state="visible", timeout=3000)
            if i == 0:
                shot("social")
            page.locator(".l7-replies .btn").click()
            page.wait_for_timeout(400)
        exact(".opt", "الجهاز").click(); hint("social name")
        by(".opt", "الإنسان نفسه").click()
    station("social", social)

    # ---------- 8 realfake ----------
    def realfake():
        sign = {"hurry": "الاستعجال", "link": "الرابط الغريب", "spell": "أخطاء الإملاء", "sender": "المرسل الغريب", "pass": "طلب كلمة المرور"}
        msgs = [["link", "spell", "sender"], [], ["hurry", "link"], [], ["sender", "pass"], ["hurry", "link"], [], ["sender", "hurry"]]
        for i, signs in enumerate(msgs):
            check(page.locator(".l7-from small").inner_text().strip() == f"{i + 1} / 8", f"realfake: message {i + 1} is not on screen")
            fake = bool(signs)
            page.locator(".l7-fine" if fake else ".l7-fake").click(); hint("realfake judge")
            page.locator(".l7-fake" if fake else ".l7-fine").click()
            if fake:
                wrong = next(k for k in sign if k not in signs)
                by("button.l7-sign", sign[wrong]).click(); hint("realfake sign")
                for k in signs:
                    by("button.l7-sign", sign[k]).click()
                    page.wait_for_timeout(200)
                if i == 0:
                    shot("realfake")
            page.locator(".say.ok, .say.gold").first.wait_for(state="visible", timeout=3000)
            if i < len(msgs) - 1:
                by(".btn", "الرسالة التالية").click()
                page.wait_for_timeout(350)
    station("realfake", realfake)

    # ---------- 9 pass ----------
    def passwords():
        by(".l7-pw", "tiger-lamp-river-cloud").click(); hint("pass order")
        page.wait_for_timeout(700)
        shot("pass")
        for p in ["123456", "qwerty", "ahmed2005", "Ahmed@2005", "tiger-lamp-river-cloud"]:
            by(".l7-pw", p).click()
            page.wait_for_timeout(250)
        check(page.locator(".l7-ranked .step").count() == 5, "pass: five passwords were not ranked")
        by(".btn", "اخترع عبارتك").click()
        page.wait_for_timeout(300)
        for w in ["falcon", "bridge", "lemon", "moon"]:
            by(".l7-word", w).click()
            page.wait_for_timeout(200)
        check(page.locator(".l7-phrase").inner_text().strip() == "falcon-bridge-lemon-moon", "pass: the phrase is not the four tapped words")
        page.screenshot(path=str(SHOTS / f"{NN}-pass-phrase.png"))
        quiz("pass", [("نعم: هي قوية", "للتمرين فقط"), ("واحدة قوية تكفي", "لكل موقع كلمة مرور مختلفة")])
    station("pass", passwords)

    # ---------- 10 twofa ----------
    def twofa():
        by(".l7-login .btn", "دخول").click()
        code = page.locator(".l7-note b").inner_text().strip()
        check(re.fullmatch(r"\d{4}", code) is not None, f"twofa: no 4-digit code on the phone note ({code})")
        page.locator(".l7-in").fill("0000")
        by(".btn", "تحقّق").click(); hint("twofa code")
        shot("twofa")
        page.locator(".l7-in").fill("".join("٠١٢٣٤٥٦٧٨٩"[int(d)] for d in code))  # Arabic-Indic digits must be accepted
        by(".btn", "تحقّق").click()
        by(".l7-login .btn", "لصّ عرف كلمة المرور").click()
        page.locator(".l7-logline.no").wait_for(state="visible", timeout=9000)
        page.locator(".q-card").wait_for(state="visible", timeout=3000)
        quiz("twofa", [("CIA", "2FA"), ("مكتوبة مرتين", "شيء تعرفه"), ("مهذّباً", "لا أعطيه لأحد")])
    station("twofa", twofa)

    # ---------- 11 guards ----------
    def guards():
        for t in page.locator(".tile").all():
            t.click(); page.wait_for_timeout(200)
        by(".btn", "شفّر الرسالة").click()
        check(page.locator(".l7-cipher.on").count() == 1, "guards: the message did not turn into symbols")
        shot("guards")
        by(".btn", "افتحها بالمفتاح").click()
        page.locator(".q-card").wait_for(state="visible", timeout=3000)
        quiz("guards", [("update", "firewall"), ("antivirus", "encryption"), ("firewall", "antivirus"), ("كلمة مرور واحدة", "تثبّت التحديثات")])
    station("guards", guards)

    # ---------- 12 defend ----------
    def defend():
        key = {"الفدية": "backup", "فيروس": "antivirus", "كلمة مرورك": "2FA", "اتصال غريب": "firewall", "سُرق جوالك": "screen lock", "ثغرة": "update"}
        for i in range(6):
            text = page.locator(".l7-case span").first.inner_text()
            right = next((d for k, d in key.items() if k in text), None)
            check(right, f"defend: unknown case: {text}")
            if i == 0:
                by(".l7-def", next(d for d in key.values() if d != right)).click(); hint("defend")
                shot("defend")
            by(".l7-def", right).click()
            page.wait_for_timeout(300)
    station("defend", defend)

    # ---------- 13 perms ----------
    def perms():
        by(".l7-perm", "الكاميرا").click(); hint("perms")
        by(".l7-perm", "جهات الاتصال").click()
        shot("perms")
        by(".l7-perm", "موقعك").click()
        page.wait_for_timeout(1900)
        by(".l7-perm", "قراءة رسائلك").click(); by(".l7-perm", "سجل مكالماتك").click()
        page.wait_for_timeout(1900)
        by(".l7-perm", "جهات الاتصال").click()
        page.wait_for_timeout(1900)
        by(".opt", "availability").click(); hint("perms privacy")
        by(".opt", "privacy").click()
        page.wait_for_timeout(2000)
        by(".l7-replies .step", "سأنظر في البيت").click()
    station("perms", perms)

    # ---------- 14 backup ----------
    def backup():
        go = by(".btn.big", "افحص خطتي")
        by(".l7-place", "مجلد ثانٍ").click(); by(".l7-place", "ذاكرة USB في درج").click()
        go.click(); hint("backup, two copies")
        by(".l7-place", "حاسوب البيت").click()
        go.click(); hint("backup, nothing away")
        shot("backup")
        by(".l7-place", "التخزين السحابي").click()
        go.click()
        page.locator(".l7-in").wait_for(state="visible", timeout=3000)
        check(page.locator(".l7-r.on").count() == 3, "backup: the three rule lights are not all on")
        page.locator(".l7-in").fill("2")
        by(".btn", "تحقّق").click(); hint("backup number")
        page.locator(".l7-in").fill("٣")
        by(".btn", "تحقّق").click()
        by(".opt", "نسخة واحدة تكفي").click(); hint("backup the 1")
        by(".opt", "في مكان آخر").click()
    station("backup", backup)

    # ---------- 15 dict ----------
    def dictionary():
        key = {"malware": "برمجيات خبيثة", "virus": "فيروس", "ransomware": "برنامج الفدية", "spyware": "برنامج تجسّس", "phishing": "التصيّد",
               "social engineering": "الهندسة الاجتماعية", "antivirus": "مضاد الفيروسات", "firewall": "جدار الحماية", "encryption": "التشفير",
               "two-factor authentication (2FA)": "التحقق بخطوتين", "confidentiality": "السرّية", "integrity": "سلامة البيانات", "availability": "التوفّر", "privacy": "الخصوصية"}
        for i in range(len(key)):
            word = page.locator(".bigen").inner_text().strip()
            check(word in key, f"dict: unknown word {word}")
            if i == 0:
                shot("dict")
                opts = [o.inner_text().strip() for o in page.locator(".q-card .opt").all()]
                exact(".q-card .opt", next(o for o in opts if o != key[word])).click(); hint("dict")
            exact(".q-card .opt", key[word]).click()
            page.wait_for_timeout(1400)
        check(page.locator(".terms .term").count() == 14, "dict: the table does not show 14 terms")
    station("dict", dictionary)

    # ---------- 16 teach ----------
    def teach():
        for card in page.locator(".teachcard").all():
            card.locator(".btn").click()
            card.locator(".step.chk").click()
        shot("teach")
        by(".opt.ltr", "I never share my password.").click()
    station("teach", teach)

    # ---------- finale ----------
    check(scene_id() == "finale", f"expected the finale, found {scene_id()}")
    page.wait_for_timeout(1300)
    total = page.locator("#starOf").inner_text().strip().lstrip("/")
    check(f"{stars()}/{total}" == "16/16", f"stars at the end: {stars()}/{total}")
    hw = page.locator(".hw").inner_text()
    check("15 سؤالاً" in hw and "من 23" in hw, "finale: homework card must say 15 questions and out of 23")
    no_sideways("finale")
    shot("finale")
    page.locator(".hw").scroll_into_view_if_needed()
    page.screenshot(path=str(SHOTS / f"{NN}-finale-hw.png"))
    print("ok  finale    16/16 stars, homework says 15 questions out of 23")

    # ---------- every scene once in English (render only) ----------
    page.locator("#btnLang").click()
    page.wait_for_timeout(500)
    check(page.evaluate("document.documentElement.dir") == "ltr", "English: the page did not turn left-to-right")
    page.locator("#next").click()  # on the last scene this is "Start over"
    page.wait_for_timeout(600)
    seen = []
    for _ in range(18):
        sid = scene_id()
        seen.append(sid)
        check(len(page.locator("#stage").inner_text().strip()) > 30, f"English {sid}: the scene is empty")
        no_sideways("English " + sid)
        if sid == "finale":
            break
        page.locator("#next").click()
        page.wait_for_timeout(600)
    check(len(seen) == 18 and seen[0] == "welcome" and seen[-1] == "finale", f"English walk saw {len(seen)} scenes: {seen}")
    page.screenshot(path=str(SHOTS / f"{NN}-english-finale.png"))
    print("ok  english   18 scenes rendered")
    return f"{stars()}/{total}"


def main():
    check(PAGE.exists(), f"{PAGE} is missing: run python build.py {NN} first")
    result, reason = "", ""
    with sync_playwright() as p:
        browser = getattr(p, phone.ENGINE).launch(headless=True)
        ctx = browser.new_context(viewport={"width": 375, "height": 812}, is_mobile=True, has_touch=True)
        ctx.add_init_script(phone.IPHONE_FOCUS)   # taps keep the focus like on an iPhone
        page = ctx.new_page()
        page.on("pageerror", lambda e: errors.append("pageerror: " + str(e)))
        # a blocked web font is the network's business, not the lecture's: everything else on the console counts
        page.on("console", lambda m: errors.append("console: " + m.text) if m.type == "error" and not phone.artifact(m.text) and "Failed to load resource" not in m.text else None)
        page.goto(PAGE.as_uri())
        page.wait_for_selector("#stage > section")
        try:
            result = run(page)
        except Fail as e:
            reason = str(e)
        except Exception as e:  # a tap that could not be made, a timeout
            print('    detail:', str(e)[:1500])
            reason = type(e).__name__ + ": " + str(e).splitlines()[0]
        if reason:
            page.screenshot(path=str(SHOTS / f"{NN}-FAILED.png"))
        browser.close()
    if not reason and errors:
        reason = f"{len(errors)} errors: " + " | ".join(errors[:3])
    if reason:
        print(f"RESULT: FAIL {NN} {reason}")
        sys.exit(1)
    print(f"RESULT: PASS {NN} {result} stars, {len(errors)} errors")


if __name__ == "__main__":
    main()
