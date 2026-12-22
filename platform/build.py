"""Builds vercel/lib/lessons.json: the 105 lessons that the setup script loads into the database.

Sources: ../lesson_plan.md (phase and terms of each lesson), content/lessons_ar.json (Arabic titles,
goals, homework), content/notes/NN.md (what the student reads), content/materials.json (first videos and links).
Run:  python build.py
"""
import io, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
read = lambda *p: io.open(os.path.join(HERE, *p), encoding='utf-8').read()

# phase and terms from the plan
phase, n, plan = 0, 0, {}
for line in read('..', 'lesson_plan.md').splitlines():
    m = re.match(r'# Phase (\d+)', line)
    if m: phase = int(m.group(1))
    m = re.match(r'### Lesson (\d+)', line)
    if m:
        n = int(m.group(1)); plan[n] = {'phase': phase, 'terms': []}
    if line.startswith('**New terms:**') and n:
        for part in line[len('**New terms:**'):].split(' · '):
            m = re.match(r'\s*(.+?)\s*\((.+)\)\s*$', part)
            if m: plan[n]['terms'].append([m.group(1), m.group(2)])

materials = json.loads(read('content', 'materials.json'))
lessons = json.loads(read('content', 'lessons_ar.json'))
assert [l['n'] for l in lessons] == list(range(1, 106)), 'lessons_ar.json must hold lessons 1 to 105 in order'
OPEN, STARRED = {1, 2}, {1}
for l in lessons:
    k = l['n']
    l['phase'], l['terms'] = plan[k]['phase'], plan[k]['terms']
    l['star_when'] = l.pop('star')
    l['open'], l['star'] = k in OPEN, k in STARRED
    notes = os.path.join(HERE, 'content', 'notes', '%02d.md' % k)
    l['notes'] = io.open(notes, encoding='utf-8').read() if os.path.exists(notes) else ''
    l['materials'] = materials.get(str(k), [])
    quiz = os.path.join(HERE, 'content', 'quizzes', '%02d.json' % k)
    l['quiz'] = json.loads(io.open(quiz, encoding='utf-8').read()) if os.path.exists(quiz) else []
    for q in l['quiz']:
        assert q['type'] in ('choice', 'fill', 'match', 'text', 'file') and q['q'], (k, q)
        if q['type'] == 'choice': assert 0 <= q['answer'] < len(q['options']), (k, q['q'])
        if q['type'] == 'fill': assert q['answer'] and all(isinstance(a, str) for a in q['answer']), (k, q['q'])
        if q['type'] == 'match': assert len(set(p[1] for p in q['pairs'])) == len(q['pairs']) > 1, (k, q['q'])
    assert sum(q['type'] == 'file' for q in l['quiz']) <= 1, 'one file question per lesson at most: %d' % k

seed = json.dumps(lessons, ensure_ascii=False, indent=1) + '\n'
io.open(os.path.join(HERE, 'vercel', 'lib', 'lessons.json'), 'w', encoding='utf-8', newline='\n').write(seed)

print('lessons:', len(lessons), '| terms:', sum(len(l['terms']) for l in lessons),
      '| with notes:', sum(1 for l in lessons if l['notes']), '| lessons.json bytes:', len(seed.encode('utf-8')))
