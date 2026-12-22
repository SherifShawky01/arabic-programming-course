"""Run several play tests at once and print each one's RESULT line.  python tests/run_all.py 06 07 …  (no numbers: every play test)
JOBS=3 sets how many run together (default 5), ENGINE=webkit the browser, LIMIT=900 the seconds one test may take.
MINFREE=1500 waits (up to 10 minutes) for that many MB of free memory before each test: a browser that runs out of memory
crashes or hangs, and that looks like a failed test."""
import os, sys, time, ctypes, subprocess, pathlib
from concurrent.futures import ThreadPoolExecutor
here = pathlib.Path(__file__).resolve().parent
nums = sys.argv[1:] or sorted(p.stem[5:] for p in here.glob('play_*.py'))
(here / 'shots').mkdir(exist_ok=True)
LIMIT = int(os.environ.get('LIMIT', '900'))
MINFREE = int(os.environ.get('MINFREE', '0'))


def free_mb():
    class Mem(ctypes.Structure):
        _fields_ = [('len', ctypes.c_ulong), ('load', ctypes.c_ulong)] + [(k, ctypes.c_ulonglong) for k in ('total', 'avail', 'tpage', 'apage', 'tvirt', 'avirt', 'ext')]
    m = Mem(); m.len = ctypes.sizeof(Mem)
    ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m))
    return m.avail // 2 ** 20


def one(n):
    for _ in range(60):
        if not MINFREE or free_mb() >= MINFREE:
            break
        time.sleep(10)
    mem = free_mb()
    p = subprocess.Popen([sys.executable, str(here / ('play_%s.py' % n))], cwd=here.parent, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                         text=True, encoding='utf-8', errors='replace', env={**os.environ, 'PYTHONIOENCODING': 'utf-8'})
    try:
        out = p.communicate(timeout=LIMIT)[0]
    except subprocess.TimeoutExpired:       # a hung browser must not hold the whole run: stop the test and its browser
        subprocess.run(['taskkill', '/PID', str(p.pid), '/T', '/F'], capture_output=True)
        out = (p.communicate()[0] or '') + '\nRESULT: FAIL %s hung: stopped after %d seconds' % (n, LIMIT)
    out = out.strip().splitlines()
    res = [l for l in out if l.startswith('RESULT')]
    (here / 'shots' / ('log-%s.txt' % n)).write_text('\n'.join(out), encoding='utf-8')
    return n, p.returncode, (res[-1] if res else ('no RESULT line; last: ' + (out[-1] if out else ''))) + ' | free memory at start %d MB' % mem


with ThreadPoolExecutor(int(os.environ.get('JOBS', '5'))) as ex:
    for n, code, line in ex.map(one, nums):
        print(n, 'exit', code, '|', line, flush=True)
