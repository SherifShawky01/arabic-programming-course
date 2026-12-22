"""Shared by the play tests: where the website pages are, and how an iPhone handles focus.

On an iPhone (Safari), tapping a button, a picture or plain text does not take the focus from a text box: the box keeps it,
so its blur and change events never come. Chromium moves the focus on every tap, which hid a real bug (lesson 2: folder
names typed on an iPhone were lost). IPHONE_FOCUS makes the test browser keep the focus the way an iPhone does."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def first_page(nn):
    """the website version of a lesson: one page per station, starting at 01.html"""
    return ROOT / 'site' / ('lesson-%s' % nn) / '01.html'


def artifact(text):
    """True for a console message caused by the test itself, not by the lecture: IPHONE_FOCUS is injected into every
    frame, and a code preview frame (sandbox="", no scripts by design) refuses to run it."""
    return "Blocked script execution in 'about:srcdoc'" in text


IPHONE_FOCUS = """
document.addEventListener('mousedown', e => {
  if (!(e.target instanceof Element) || !e.target.closest('input, textarea, select, [contenteditable]')) e.preventDefault();
}, true);
"""

# the browser engine: chromium (Android phones) by default;  ENGINE=webkit python tests/play_NN.py  runs the same test in
# WebKit, the engine of every iPhone browser (Playwright's WebKit is close to iPhone Safari, not identical)
import os
ENGINE = os.environ.get('ENGINE', 'chromium')


def says(text, has):
    """is `has` in the text? Spaces are not compared: WebKit's innerText drops the space before a code chip that wrapped"""
    return has.replace(' ', '') in text.replace(' ', '')


def wait_count(loc, n, ms=3000):
    """the preview frame reloads after every change: give it a moment before counting what it shows"""
    for _ in range(ms // 50):
        if loc.count() == n:
            return True
        loc.page.wait_for_timeout(50)
    return loc.count() == n


def fail_shot(page, path):
    """the picture of a failure must never hide the failure itself: a crashed or frozen page cannot be photographed"""
    try:
        page.screenshot(path=str(path), timeout=8000)
    except Exception as x:
        print('    (no picture of the failure: %s)' % str(x).splitlines()[0], flush=True)
