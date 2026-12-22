"""Lead's check of one lesson: build, syntax, play-through, notes rules, contact sheets of the screenshots.  python tests/verify.py 06"""
import sys, re, subprocess, pathlib, json
from PIL import Image
n = sys.argv[1]; root = pathlib.Path(__file__).resolve().parent.parent
run = lambda *a: subprocess.run(a, cwd=root, capture_output=True, text=True, encoding='utf-8', errors='replace')
r = run(sys.executable, 'build.py', n); print('build:', r.stdout.strip() or r.stderr[-300:])
r = run('node', '--check', f'build/bundle-{n}.js'); print('syntax:', 'ok' if r.returncode == 0 else r.stderr[-300:])
src = ''.join(p.read_text(encoding='utf-8') for p in sorted((root / 'src' / f'lesson-{n}').glob('scenes-*.js')))
stars = len(re.findall(r'star:\s*true', src)); cfg = (root / 'src' / f'lesson-{n}' / 'config.js').read_text(encoding='utf-8')
print('star scenes:', stars, '| bad deps:', re.findall(r'animationend|transitionend|requestAnimationFrame|onfinish', src) or 'none')
t = (root / 'tests' / f'play_{n}.py').read_text(encoding='utf-8')
print('test: evaluate() calls', len(re.findall(r'\.evaluate\(', t)), '| clicks/taps', len(re.findall(r'\.(click|tap)\(', t)), '| force=True', t.count('force=True'), '| localStorage', t.count('localStorage'), '| dispatch', t.count('dispatch_event'))
r = run(sys.executable, f'tests/play_{n}.py'); out = (r.stdout + r.stderr).strip().splitlines()
print('play exit', r.returncode); print('\n'.join(out[-28:]))
notes = root.parent / 'platform' / 'content' / 'notes' / f'{n}.md'
s = notes.read_text(encoding='utf-8')
bad = [b[:50] for b in re.findall(r'```[^\n]*\n(.*?)```', s, flags=re.S) if re.search(r'[؀-ۿ]', b)]
print('notes:', len(s), 'chars | arabic in code box:', bad or 'none', '| numbered lists:', len(re.findall(r'^[ 	]*\d+\.[ 	]', s, flags=re.M)), '| nested lists:', len(re.findall(r'^[ 	]+- ', s, flags=re.M)), '| odd fences:', s.count('```') % 2,
      '| code lines over 32 chars (too wide for a phone):', sum(len(l) > 32 for b in re.findall(r'```[^\n]*\n(.*?)```', s, flags=re.S) for l in b.split('\n')))
q = root.parent / 'platform' / 'content' / 'quizzes' / f'{n}.json'
if q.exists():
    qs = json.loads(q.read_text(encoding='utf-8')); qs = qs['questions'] if isinstance(qs, dict) else qs
    pts = sum(len(x.get('pairs', [])) if x['type'] == 'match' else (1 if x['type'] in ('choice', 'fill') else 0) for x in qs)
    print('quiz:', len(qs), 'questions', pts, 'points | finale mentions:', bool(re.search(rf'\b{len(qs)}\b', src)) and bool(re.search(rf'\b{pts}\b', src)))
shots = sorted((root / 'tests' / 'shots').glob(f'{n}-*.png'), key=lambda p: p.stat().st_mtime)
for i in range(0, len(shots), 5):
    ims = [Image.open(p).convert('RGB') for p in shots[i:i + 5]]
    ims = [im.crop((0, 0, im.width, min(im.height, im.width * 812 // 375))).resize((300, 650)) for im in ims]
    sheet = Image.new('RGB', (300 * len(ims), 650)); [sheet.paste(im, (300 * k, 0)) for k, im in enumerate(ims)]
    sheet.save(root / 'tests' / 'shots' / f'sheet-{n}-{i // 5}.jpg', quality=80)
print('shots:', [p.name for p in shots])
