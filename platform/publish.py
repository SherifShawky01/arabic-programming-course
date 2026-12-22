"""Put finished lectures on the site (local files only; then sync the database and deploy).
   python publish.py 06 07 08
Copies the website version built by ../lectures/build.py into vercel/public/lectures/:
  site/lesson-NN/   -> lectures/lesson-NN/   one page per station (01.html, 02.html …) with lecture.js and lecture.css
  site/lesson-NN.html -> lectures/lesson-NN.html   the link of the lecture button: it opens the station he reached last time
Then adds the lecture button to content/materials.json (a new one takes its title from the lesson's brand) and rebuilds lessons.json."""
import sys, re, json, shutil, subprocess, pathlib
root = pathlib.Path(__file__).parent; lec = root.parent / 'lectures'
dest = root / 'vercel' / 'public' / 'lectures'
mat_p = root / 'content' / 'materials.json'; mat = json.loads(mat_p.read_text(encoding='utf-8'))
for nn in sys.argv[1:]:
    site = lec / 'site' / f'lesson-{nn}'
    pages = sorted(site.glob('[0-9][0-9].html'))
    assert pages and (site / 'lecture.js').exists() and (lec / 'site' / f'lesson-{nn}.html').exists(), f'lesson {nn} is not built: run python build.py {nn} in lectures'
    shutil.rmtree(dest / f'lesson-{nn}', ignore_errors=True)
    shutil.copytree(site, dest / f'lesson-{nn}')
    shutil.copyfile(lec / 'site' / f'lesson-{nn}.html', dest / f'lesson-{nn}.html')
    cfg = lec / 'src' / f'lesson-{nn}' / 'config.js'
    brand = re.search(r"brand:\s*\[\s*'([^']+)'", cfg.read_text(encoding='utf-8')).group(1) if cfg.exists() else 'رحلة مازن'
    items = [m for m in mat.get(str(int(nn)), []) if m.get('type') != 'lecture']
    old = [m for m in mat.get(str(int(nn)), []) if m.get('type') == 'lecture']      # keep a button title that already exists
    title = old[0]['title'] if old else 'افتح المحاضرة التفاعلية: ' + brand
    mat[str(int(nn))] = [{'type': 'lecture', 'title': title, 'url': f'/lectures/lesson-{nn}.html'}] + items
    print('copied', nn, '|', len(pages), 'pages |', brand)
mat = {k: mat[k] for k in sorted(mat, key=int)}
mat_p.write_text(json.dumps(mat, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(subprocess.run([sys.executable, 'build.py'], cwd=root, capture_output=True, text=True, encoding='utf-8', errors='replace').stdout.strip().splitlines()[-1])
