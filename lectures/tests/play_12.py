"""Plays lesson 12 (the IT Fundamentals mock exam) from start to finish like a student, on a 375x812 phone, with real taps.
Run:  python tests/play_12.py   (after  python build.py 12)
Prints one line per station and a final  RESULT: PASS 12 x/x stars, 0 errors  (exit code 1 on failure)."""
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import phone

NN = '12'
ROOT = Path(__file__).resolve().parent.parent
PAGE = phone.first_page(NN)          # the website version: one page per station
SHOTS = Path(__file__).resolve().parent / 'shots'
SHOTS.mkdir(exist_ok=True)
try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

errors = []

# ---------- the answer key (what a student who studied the lessons would tap) ----------
# the mock paper: English question -> the right option (English)
PAPER = {
    'Which part is emptied when the power goes off?': 'RAM',
    'OS is short for:': 'Operating System',
    'True or false: the CPU is the part that works and calculates.': 'True',
    'True or false: WhatsApp is hardware.': 'False',
    'Which shortcut saves your work?': 'Ctrl + S',
    'Which one turns a domain name into an IP address?': 'DNS',
    'Which protocol is encrypted and safe (the lock icon)?': 'HTTPS',
    'True or false: code 404 means the page you asked for is not there.': 'True',
    'In https://example.com/menu, which part is the domain?': 'example.com',
    'True or false: the client is the computer that answers requests.': 'False',
    'Which one is the largest?': 'gigabyte',
    'How many bits are in one byte?': '8',
    'What is the binary number 00101 in decimal?': '5',
    'True or false: a bit is 0 or 1.': 'True',
    'True or false: AND needs only one condition to be true.': 'False',
    'Which one is system software?': 'A driver',
    'Which one is an input device?': 'Keyboard',
    'Which port carries picture and sound to a TV?': 'HDMI',
    'True or false: open source software has its code open to everyone.': 'True',
    'True or false: when you troubleshoot, change many things at the same time.': 'False',
    'A fake message with a strange link asks for your password. What is this attack called?': 'Phishing',
    'The exam site is down on exam day. Which one of the CIA triad is broken?': 'Availability',
    'Which malware locks your files and asks for money?': 'Ransomware',
    'True or false: a bank never asks for your password in a message.': 'True',
    'True or false: using one password for every site is safe.': 'False',
    'Which file is an Excel spreadsheet?': 'marks.xlsx',
    'Cells B2, C2 and D2 hold 70, 80 and 90. What does =SUM(B2:D2) show?': '240',
    'True or false: every formula starts with the = sign.': 'True',
    'The cell in column C and row 4 is called:': 'C4',
    'True or false: =AVERAGE(B2:D2) shows the largest number.': 'False',
}
RACE1 = [('CPU', 'Central Processing Unit', 'المعالج: وحدة المعالجة المركزية'), ('RAM', 'Random Access Memory', 'الذاكرة المؤقتة: تُفرَّغ عند انقطاع الكهرباء'),
         ('ROM', 'Read-Only Memory', 'ذاكرة للقراءة فقط: تحفظ تعليمات التشغيل'), ('OS', 'Operating System', 'نظام التشغيل: مدير الجهاز'),
         ('USB', 'Universal Serial Bus', 'منفذ توصيل للفأرة ولوحة المفاتيح والفلاشة'), ('GB', 'Gigabyte', 'غيغابايت: بحجم فيلم كامل تقريباً'),
         ('PDF', 'Portable Document Format', 'صيغة ملف ثابتة للمشاركة والطباعة')]
RACE2 = [('IP', 'Internet Protocol', 'بروتوكول الإنترنت: عنوان IP رقم كل جهاز على الشبكة'), ('DNS', 'Domain Name System', 'نظام أسماء النطاقات: يحوّل اسم الموقع إلى عنوان IP'),
         ('URL', 'Uniform Resource Locator', 'عنوان الموقع أو الصفحة'), ('HTTP', 'HyperText Transfer Protocol', 'قواعد نقل صفحات الويب، بلا تشفير'),
         ('HTTPS', 'HyperText Transfer Protocol Secure', 'النسخة الآمنة المشفّرة: علامة القفل 🔒'), ('LAN', 'Local Area Network', 'شبكة محلية: في بيت أو مبنى'),
         ('WAN', 'Wide Area Network', 'شبكة واسعة: بين المدن والدول')]
LESSON_OF = {'الرام: طاولة': 'l12b2', 'الملف والمجلد': 'l12b2', 'دليل الأسماء': 'l12b3', 'HTTP و HTTPS': 'l12b3', 'النظام الثنائي': 'l12b4', 'البت والبايت': 'l12b4',
             'أجهزة الإدخال': 'l12b6', 'برمجيات النظام': 'l12b6', 'البرمجيات الخبيثة': 'l12b7', 'السرّية والسلامة': 'l12b7', 'جدول البيانات': 'l12b8', 'المعادلة': 'l12b8'}
NET_OF = {'الجوالات والتلفاز': 'l12lan', 'حواسيب معمل': 'l12lan', 'الحواسيب والطابعة': 'l12lan', 'بنك يربط': 'l12wan', 'متجر يربط': 'l12wan', 'الإنترنت': 'l12wan'}
SENTENCES = [('RAM', ['is a', 'memory', 'that', 'holds the programs you have open now'], 'printer'),
             ('A server', ['is a', 'computer', 'that', 'answers requests'], 'is made to harm'),
             ('A browser', ['is a', 'program', 'that', 'shows web pages'], 'computer'),
             ('Malware', ['is a', 'program', 'that', 'is made to harm'], 'memory'),
             ('An operating system', ['is a', 'program', 'that', 'runs the device'], 'answers requests')]
TERMS = {'multiple choice': 'اختيار من متعدد', 'true or false': 'صح أو خطأ', 'define': 'عرِّف', 'compare': 'قارن', 'explain': 'اشرح', 'give an example': 'اذكر مثالًا',
         'abbreviation': 'اختصار', 'ROM': 'ذاكرة للقراءة فقط', 'LAN': 'شبكة محلية', 'WAN': 'شبكة واسعة'}


class Fail(Exception):
    pass


def check(cond, why):
    if not cond:
        raise Fail(why)


def exact(text):
    return re.compile('^' + re.escape(text) + '$')


def run(page):
    stars = lambda: int(page.locator('#starNum').inner_text())
    scene = lambda: page.locator('#stage .scene').get_attribute('id').replace('scene-', '')
    S = '#stage '

    def no_scroll(where):
        w = page.evaluate('document.documentElement.scrollWidth')
        check(w <= 375, '%s: the page scrolls sideways (scrollWidth %s)' % (where, w))

    def shot(name):
        page.wait_for_timeout(450)  # let the pop / fade animations settle so the picture shows the real layout
        page.screenshot(path=str(SHOTS / ('%s-%s.png' % (NN, name))))

    def hint(where):
        """a wrong answer must show a red hint with some text"""
        loc = page.locator(S + '.say.no:visible')
        loc.first.wait_for(state='visible', timeout=3000)
        check(any(len(t.strip()) > 5 for t in loc.all_inner_texts()), where + ': no hint text after a wrong answer')

    def opt(text):
        """an answer button whose whole text is `text`"""
        b = page.locator(S + '.opt:visible', has_text=exact(text)).first
        b.wait_for(state='visible', timeout=8000)
        b.click()

    def eopt(text, cls='.opt'):
        """an answer button whose English line is `text` (the Arabic sits under it)"""
        b = page.locator(S + cls + ':visible').filter(has=page.locator('.l12-o > b', has_text=exact(text))).first
        b.wait_for(state='visible', timeout=8000)
        b.click()

    def wrong_then_right(where, wrong, right, english=False):
        (eopt if english else opt)(wrong)
        hint(where)
        (eopt if english else opt)(right)

    def wait_q(en):
        """wait until the exam question in English is `en`"""
        page.locator(S + '.l12-qen:visible', has_text=exact(en)).first.wait_for(state='visible', timeout=8000)

    def chip(text):
        page.locator(S + '.l12-w:visible', has_text=exact(text)).first.click()

    def finish(sid, before):
        """the star counter repaints about 1.1 s after the award"""
        try:
            page.wait_for_function('n => +document.querySelector("#starNum").textContent === n', arg=before + 1, timeout=6000)
        except Exception:
            raise Fail('%s: the star was not awarded (counter %s, expected %s)' % (sid, stars(), before + 1))
        no_scroll(sid)
        print('ok  %-8s star %d' % (sid, before + 1))

    def nxt(expect):
        page.locator('#next').click()
        page.wait_for_timeout(350)
        check(scene() == expect, 'expected scene %s, got %s' % (expect, scene()))
        no_scroll(expect + ' (on open)')

    def sort(where, key, total, shot_at):
        """a sorting game: read the card, tap a wrong bin once (a hint must show), then the right bin"""
        for k in range(total):
            page.locator(S + '.sort-card small', has_text='%d / %d' % (k + 1, total)).wait_for(state='visible', timeout=5000)
            text = page.locator(S + '.sort-card span').first.inner_text().strip()
            bin_id = next((v for t, v in key.items() if text.startswith(t)), None)
            check(bin_id, '%s: unknown card %r' % (where, text))
            if k == 0:
                other = [b for b in set(key.values()) if b != bin_id][0]
                page.locator(S + '.bin.b-' + other).click(); hint(where)
            if k == shot_at:
                shot(where)
            page.locator(S + '.bin.b-' + bin_id).click()
        page.locator(S + '.sort-card', has_text='✅').wait_for(state='visible', timeout=5000)

    def race(where, items):
        for k, (letters, full, ar) in enumerate(items):
            page.locator(S + '.l12-abbr', has_text=exact(letters)).wait_for(state='visible', timeout=8000)
            check(page.locator(S + '.chip', has_text='%d / %d' % (k + 1, len(items))).count() == 1, '%s: the progress chip is wrong' % where)
            row1 = page.locator(S + '.l12-rrow').nth(0)
            if k == 0:
                wrong = [t for t in row1.locator('.opt').all_inner_texts() if t.strip() != full][0].strip()
                row1.locator('.opt', has_text=exact(wrong)).click(); hint(where + ' (full words)')
            row1.locator('.opt', has_text=exact(full)).click()
            row2 = page.locator(S + '.l12-rrow').nth(1)
            row2.wait_for(state='visible', timeout=4000)
            check(page.locator(S + '.l12-full').inner_text().replace(' ', '').startswith(full.replace(' ', '')[:4]), '%s: the full words did not appear' % where)
            if k == 0:
                wrong = [t for t in row2.locator('.opt').all_inner_texts() if t.strip() != ar][0].strip()
                row2.locator('.opt', has_text=exact(wrong)).click(); hint(where + ' (Arabic)')
                shot(where)
            row2.locator('.opt', has_text=exact(ar)).click()
        page.locator(S + '.l12-sum').wait_for(state='visible', timeout=6000)
        check(page.locator(S + '.l12-srow').count() == len(items), '%s: the summary table is incomplete' % where)

    def sit_paper(where, wrong_count, shot_at=None):
        """answer the 30 questions one by one: the first `wrong_count` wrong on purpose, the rest from the key (always found by its text).
        Returns the sitting as seen: [(question, [answers in the order shown])]"""
        seen = []
        for i in range(30):
            page.locator(S + '.l12-ptop b', has_text='السؤال %d من 30' % (i + 1)).wait_for(state='visible', timeout=8000)
            en = page.locator(S + '.l12-sheet .l12-qen').inner_text().strip()
            check(en in PAPER, '%s: unknown question %r' % (where, en))
            right = PAPER[en]
            texts = [t.strip() for t in page.locator(S + '.l12-pick .l12-o > b').all_inner_texts()]
            check(right in texts, '%s: the right answer %r is not offered for %r (%r)' % (where, right, en, texts))
            check(page.locator(S + '.l12-go').is_disabled(), '%s: Next is active before an answer is chosen' % where)
            seen.append((en, texts))
            pick = right if i >= wrong_count else [t for t in texts if t != right][0]
            eopt(pick, '.l12-pick')
            if i == shot_at:
                shot(where)
            page.locator(S + '.l12-go').click()
        page.locator(S + '.l12-score').wait_for(state='visible', timeout=6000)
        return seen

    def fix_weak(where, n, wrong_first, sitting):
        """fix every item on the weak list: one wrong tap first (a hint must show), then the right answer.
        The answers must stay in the order this sitting showed them"""
        shown = dict(sitting)
        for k in range(n):
            page.locator(S + '.l12-fix .kicker', has_text='صحّح الخطأ %d من %d' % (k + 1, n)).wait_for(state='visible', timeout=8000)
            en = page.locator(S + '.l12-fix .l12-qen').inner_text().strip()
            right = PAPER[en]
            texts = [t.strip() for t in page.locator(S + '.l12-fix .opt .l12-o > b').all_inner_texts()]
            check(texts == shown[en], '%s: the fix step shows the answers in another order (%r, the paper had %r)' % (where, texts, shown[en]))
            if wrong_first:
                eopt([t for t in texts if t != right][0]); hint(where + ' (fix)')
            eopt(right)
            page.wait_for_timeout(200)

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

    # ----- 1 warm -----
    n = stars()
    wrong_then_right('warm', 'طويلة', 'مرتّبة (sorted)')
    shot('warm')
    wrong_then_right('warm', 'بعد أول تبديل', 'حين تمرّ جولة كاملة بلا أي تبديل')
    wrong_then_right('warm', '500', '10')
    finish('warm', n)

    # ----- 2 four: one fact, four ways -----
    nxt('four'); n = stars()
    A = {'def': 'RAM is a memory that is emptied when the power goes off.', 'cmp': 'RAM is emptied when the power goes off, but storage keeps your files.', 'ex': 'A printer.', 'tf': 'False.'}
    for q, right, wrong in [('Define RAM.', 'def', 'cmp'), ('Compare RAM and storage.', 'cmp', 'tf'), ('Give an example of an output device.', 'ex', 'def'),
                            ('True or false: RAM keeps data when the power is off.', 'tf', 'ex')]:
        wait_q(q)
        wrong_then_right('four', A[wrong], A[right], english=True)
        if right == 'cmp':
            shot('four')
    check(page.locator(S + '.l12-kind').count() == 4, 'four: the four answer shapes were not listed')
    wrong_then_right('four', 'طول السؤال', 'كلمة الأمر في السؤال: define أو compare…')
    finish('four', n)

    # ----- 3 read: the command word and the topic word -----
    nxt('read'); n = stars()
    for k, (words_wrong_c, cmd, filler, topics, mean_wrong, mean) in enumerate([
            ('the word', 'Define', 'the word', ['malware'], 'قارن', 'عرِّف'),
            ('RAM', 'Compare', 'and', ['RAM', 'storage'], 'اشرح', 'قارن'),
            ('DNS', 'Explain', 'what', ['DNS'], 'عرِّف', 'اشرح'),
            ('input device', 'Give an example', 'of an', ['input device'], 'قارن', 'اذكر مثالًا')]):
        page.locator(S + '.kicker', has_text='%d / 4' % (k + 1)).wait_for(state='visible', timeout=8000)
        chip(words_wrong_c); hint('read (command word)')
        chip(cmd)
        check('l12-cmd' in page.locator(S + '.l12-w', has_text=exact(cmd)).get_attribute('class'), 'read: the command word was not underlined')
        spill = page.locator(S + '.l12-w.l12-cmd').evaluate('b => b.scrollWidth - b.clientWidth')
        check(spill <= 1, 'read: the underlined command word spills out of its chip (%spx)' % spill)
        chip(filler); hint('read (topic word)')
        for t in topics:
            chip(t)
        if k == 1:
            shot('read')
        wrong_then_right('read', mean_wrong, mean)
    finish('read', n)

    # ----- 4 answer only what was asked -----
    nxt('answer'); n = stars()
    for q, wrong, right in [('Give an example of malware.', 'A firewall.', 'A virus.'),
                            ('Define a server.', 'Google has many servers.', 'A server is a computer that answers requests.'),
                            ('Compare HTTP and HTTPS.', 'HTTPS has the lock icon.', 'HTTP is not encrypted, but HTTPS is encrypted.'),
                            ('Explain why we press Ctrl + S.', 'Ctrl + S is a shortcut.', 'Because saving moves our work from RAM to storage, so it stays when the power goes off.'),
                            ('True or false: HTTPS has the lock icon.', 'False.', 'True.')]:
        wait_q(q)
        if q.startswith('Compare'):
            shot('answer')
        wrong_then_right('answer', wrong, right, english=True)
    finish('answer', n)

    # ----- 5 cross: multiple choice -----
    nxt('cross'); n = stars()
    for q, right, cross, last in [('Which one is an output device?', 'Printer', ['Keyboard', 'Mouse'], 'Microphone'),
                                  ('Which one turns a domain name into an IP address?', 'DNS', ['HTTPS', 'Router'], 'Browser'),
                                  ('Which one is system software?', 'A driver', ['A game', 'Word'], 'A browser')]:
        wait_q(q)
        eopt(right, '.l12-c'); hint('cross (striking the right answer)')
        for c in cross:
            eopt(c, '.l12-c')
        check(page.locator(S + '.l12-c.l12-x').count() == 2, 'cross: two answers should be struck out')
        if right == 'DNS':
            shot('cross')
        eopt(last, '.l12-c'); hint('cross (the wrong one of two)')
        eopt(right, '.l12-c')
    finish('cross', n)

    # ----- 6 tf: true or false -----
    nxt('tf'); n = stars()
    # (is the sentence true, a word whose change cannot make it true, the word he taps, the correction that must show)
    # card 4 taps the subject "A printer": any word whose change makes the sentence true is accepted (here → "A keyboard")
    for k, (is_true, no_fix, bad, fixed_to) in enumerate([(False, 'its data', 'keeps', 'loses'), (True, None, None, None), (False, None, 'HTTP', 'HTTPS'),
                                                          (False, None, 'A printer', 'A keyboard'), (True, None, None, None)]):
        page.locator(S + '.kicker', has_text='%d / 5' % (k + 1)).wait_for(state='visible', timeout=8000)
        if k < 2:
            page.locator(S + ('.l12-false' if is_true else '.l12-true')).click(); hint('tf (true or false)')
        page.locator(S + ('.l12-true' if is_true else '.l12-false')).click()
        if not is_true:
            if no_fix:
                chip(no_fix); hint('tf (a word that is not the problem)')
            chip(bad)
            page.locator(S + '.l12-w.l12-fixed').wait_for(state='visible', timeout=3000)
            got = page.locator(S + '.l12-w.l12-fixed b').inner_text().strip()
            check(got == fixed_to, 'tf: tapping %r should correct it to %r, the chip shows %r' % (bad, fixed_to, got))
            if k == 0:
                shot('tf')
    finish('tf', n)

    # ----- 7 lessons: six lessons on one map -----
    nxt('lessons'); n = stars()
    sort('lessons', LESSON_OF, 12, shot_at=6)
    wrong_then_right('lessons', 'ليس له فائدة', 'لأعرف أيّ درس أراجع')
    finish('lessons', n)

    # ----- 8 rom -----
    nxt('rom'); n = stars()
    page.locator(S + '.l12-off').click()
    page.locator(S + '.l12-on').wait_for(state='visible', timeout=6000)
    check(page.locator(S + '.l12-ram .l12-empty').count() == 1, 'rom: RAM was not emptied by the power cut')
    check(page.locator(S + '.l12-rom .l12-mitem').count() == 1 and page.locator(S + '.l12-sto .l12-mitem').count() == 2, 'rom: ROM or storage lost its contents')
    shot('rom')
    page.locator(S + '.l12-on').click()
    wait_q('Which memory keeps the start-up instructions of the device?')
    wrong_then_right('rom', 'RAM', 'ROM', english=True)
    wait_q('Which part is emptied when the power goes off?')
    wrong_then_right('rom', 'ROM', 'RAM', english=True)
    wait_q('ROM is short for:')
    wrong_then_right('rom', 'Random Access Memory', 'Read-Only Memory', english=True)
    finish('rom', n)

    # ----- 9 lanwan -----
    nxt('lanwan'); n = stars()
    sort('lanwan', NET_OF, 6, shot_at=2)
    wait_q('A network in one home or one building is called a:')
    wrong_then_right('lanwan', 'WAN', 'LAN', english=True)
    wait_q('Which one is the largest WAN in the world?')
    wrong_then_right('lanwan', 'Your home Wi-Fi', 'The internet', english=True)
    finish('lanwan', n)

    # ----- 10, 11 the abbreviation race -----
    nxt('race1'); n = stars()
    race('race1', RACE1)
    finish('race1', n)
    nxt('race2'); n = stars()
    race('race2', RACE2)
    finish('race2', n)

    # ----- 12 the mock paper (the boss) -----
    nxt('paper'); n = stars()
    page.locator(S + '.l12-start').click()
    first = sit_paper('paper', 7, shot_at=2)
    tf_at = [i for i, (q, texts) in enumerate(first) if texts == ['True', 'False']]
    check(len(tf_at) == 12 and min(tf_at) < 10 and len([i for i in tf_at if i >= 25]) < 5,
          'paper: the true-or-false questions are bunched at the end of the first sitting (positions %r)' % tf_at)
    score = page.locator(S + '.l12-score b').inner_text().strip()
    check(score == '23 / 30', 'paper: 7 wrong answers should score 23 / 30, the page says %r' % score)
    rows = page.locator(S + '.l12-wrow')
    check(rows.count() == 7, 'paper: the weak list should have 7 rows, it has %d' % rows.count())
    lessons = [t.strip() for t in page.locator(S + '.l12-wrow .l12-les').all_inner_texts()]
    check(all(re.fullmatch(r'الدرس [234678]', t) for t in lessons), 'paper: a weak row has no lesson number (%r)' % lessons)
    check(page.locator(S + '.l12-weakest').count() == 1, 'paper: the two weakest lessons are not named')
    page.wait_for_timeout(1500)
    check(stars() == n, 'paper: a star was given for 23 / 30')
    shot('paper-weak')
    no_scroll('paper (weak list)')
    fix_weak('paper', 7, wrong_first=True, sitting=first)
    page.locator(S + '.l12-again').wait_for(state='visible', timeout=6000)
    check(page.locator(S + '.l12-wrow.l12-okd').count() == 7, 'paper: the fixed rows were not ticked')
    check(stars() == n, 'paper: a star was given before passing')
    shot('paper-fixed')
    page.locator(S + '.l12-again').click()
    second = sit_paper('paper (second)', 1)
    check([q for q, _ in second] != [q for q, _ in first], 'paper: the second sitting asks the questions in the same order')
    o1, o2 = dict(first), dict(second)
    check(any(o1[q] != o2[q] for q in o1 if len(o1[q]) > 2), 'paper: the answers did not move between the two sittings')
    score = page.locator(S + '.l12-score b').inner_text().strip()
    check(score == '29 / 30', 'paper: the second paper should score 29 / 30, the page says %r' % score)
    finish('paper', n)
    shot('paper-pass')
    fix_weak('paper', 1, wrong_first=False, sitting=second)
    page.locator(S + '.l12-fix .q-text', has_text='🏆').wait_for(state='visible', timeout=6000)

    # ----- 13 english: the definition sentence -----
    nxt('english'); n = stars()
    for k, (subj, tiles, wrong) in enumerate(SENTENCES):
        page.locator(S + '.kicker', has_text='%d / 5' % (k + 1)).wait_for(state='visible', timeout=8000)
        check(page.locator(S + '.l12-sent b').inner_text().strip() == subj, 'english: sentence %d starts with %r' % (k + 1, subj))
        page.locator(S + '.l12-tile', has_text=exact(tiles[0])).click()
        page.locator(S + '.l12-tile', has_text=exact(wrong)).click(); hint('english')
        for t in tiles[1:]:
            page.locator(S + '.l12-tile', has_text=exact(t)).click()
        built = re.sub(r'\s+', ' ', page.locator(S + '.l12-sent').inner_text()).strip()
        check(built.replace(' .', '.') == ' '.join([subj] + tiles) + '.', 'english: built %r' % built)
        if k == 1:
            shot('english')
        if k < 4:
            page.locator(S + '.l12-nexts').click()
    finish('english', n)

    # ----- 14 dict -----
    nxt('dict'); n = stars()
    for k in range(len(TERMS)):
        page.locator(S + '.kicker', has_text='%d / %d' % (k + 1, len(TERMS))).wait_for(state='visible', timeout=5000)
        word = page.locator(S + '.bigen').inner_text().strip()
        check(word in TERMS, 'dict: unknown word %r' % word)
        if k == 0:
            others = [t for t in page.locator(S + '.opt').all_inner_texts() if t.strip() != TERMS[word]]
            opt(others[0].strip()); hint('dict')
            shot('dict')
        opt(TERMS[word])
    finish('dict', n)
    check(page.locator(S + '.term').count() == len(TERMS), 'dict: the table of terms is incomplete')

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
    check('18 سؤالاً' in text and 'من 26' in text, 'finale: the homework card must say 18 questions and out of 26')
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
        if scene() in ('paper', 'rom', 'race1', 'four', 'lessons'):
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
