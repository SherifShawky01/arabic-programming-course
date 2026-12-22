/* Mazen's platform: everything the page can ask the server to do. Postgres holds the data, Vercel Blob holds the files. */
import { del, issueSignedToken, presignUrl } from '@vercel/blob';
import { query } from './db.js';

/* What the student's browser is allowed to record in the activity log. */
const LOG_ACTIONS = ['lecture_open', 'notes_read', 'terms_read', 'homework_read', 'video_play', 'video_watched', 'file_open', 'link_open'];
const STUDENT_NAME = 'مازن';

/* An error whose message is meant for the person using the page. */
export class Oops extends Error {}

const now = () => new Date().toISOString();
const newId = () => crypto.randomUUID().slice(0, 8);
const text = (v, max) => String(v === undefined || v === null ? '' : v).slice(0, max);

/* Who is calling: the two entry codes are environment variables of the Vercel project. */
export async function roleOf(pin) {
  pin = String(pin || '').trim();
  if (pin && pin === process.env.ADMIN_PIN) return 'admin';
  if (pin && pin === process.env.STUDENT_PIN) return 'student';
  await new Promise(r => setTimeout(r, 800)); /* slows down guessing */
  throw new Oops('رمز الدخول غير صحيح');
}

function log(who, action, lesson, detail) {
  return query('insert into activity (at, who, action, lesson, detail) values ($1, $2, $3, $4, $5)',
    [now(), who, action, Number(lesson) || null, text(detail, 300)]);
}

async function findLesson(n) {
  const [l] = await query('select * from lessons where n = $1', [Number(n) || 0]);
  if (!l) throw new Oops('الدرس غير موجود');
  return l;
}

/* An uploaded file arrives as { name, path }: the browser has already sent the bytes to the file store. */
function filePath(file, folder) {
  if (!file || !file.path) return '';
  const path = String(file.path);
  if (path.indexOf(folder + '/') !== 0 || path.length > 400) throw new Oops('الملف غير صالح');
  return path;
}

/* ---------- homework questions ----------
   A lesson's quiz is a list of questions. type: choice (options, answer = index), fill (answer = accepted spellings),
   match (pairs of [term, meaning]), text (free writing) or file (an upload). The last two wait for the teacher. */

function parse(json, fallback) { try { return JSON.parse(json) || fallback; } catch (e) { return fallback; } }
/* Two answers are the same if they differ only in capital letters, extra spaces, Arabic digits (٤٠٤ = 404),
   or the curly quote marks a phone keyboard types instead of " and '. */
const same = v => String(v === undefined || v === null ? '' : v).trim().toLowerCase().replace(/\s+/g, ' ')
  .replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 0x6f0)
  .replace(/[“”„]/g, '"').replace(/[‘’‚]/g, "'");

/* What the page gets: the questions without their answers, and the meanings of a matching question in a random order. */
function quizForPage(quiz) {
  return quiz.map(q => {
    const out = { type: q.type, q: q.q, code: q.code || '' };
    if (q.type === 'choice') out.options = q.options;
    if (q.type === 'match') { out.left = q.pairs.map(p => p[0]); out.right = q.pairs.map(p => p[1]).sort(() => Math.random() - 0.5); }
    return out;
  });
}

/* Marks the answers. Every choice, blank and matched pair is one point. */
function mark(quiz, answers, hasFile) {
  const items = [];
  let missing = false;
  const point = (q, given, correct) => items.push({ q, given, ok: same(given) === same(correct), correct });
  quiz.forEach((q, i) => {
    const a = answers[i];
    if (q.type === 'choice') {
      const given = Number.isInteger(a) ? q.options[a] : undefined;
      if (given === undefined) missing = true; else point(q.q, given, q.options[q.answer]);
    } else if (q.type === 'fill') {
      const given = text(a, 200).trim();
      if (!given) missing = true;
      else point(q.q, given, q.answer.find(x => same(x) === same(given)) || q.answer[0]);
    } else if (q.type === 'match') {
      q.pairs.forEach((p, j) => {
        const given = text(Array.isArray(a) ? a[j] : '', 200);
        if (!given) missing = true; else point(p[0], given, p[1]);
      });
    } else if (q.type === 'file') {
      if (!hasFile) missing = true; else items.push({ q: q.q, given: '📎', ok: null });
    } else {
      const given = text(a, 3000).trim();
      if (!given) missing = true; else items.push({ q: q.q, given, ok: null });
    }
  });
  if (missing) throw new Oops('أجب عن كل الأسئلة أولًا، ثم سلّم الواجب.');
  const marked = items.filter(it => it.ok !== null);
  return { items, score: marked.filter(it => it.ok).length, total: marked.length };
}

/* A private link to one stored file. It stops working after ten minutes. */
async function linkTo(path) {
  const validUntil = Date.now() + 10 * 60 * 1000;
  const token = await issueSignedToken({ pathname: path, operations: ['get'], validUntil });
  const { presignedUrl } = await presignUrl(token, { operation: 'get', pathname: path, access: 'private', validUntil });
  return presignedUrl;
}

const ACTIONS = {

  login: { run: async (req, role) => {
    if (role === 'student') await log('student', 'login', '', '');
    return { role, name: STUDENT_NAME };
  } },

  /* The list of lessons for the home screen. A locked lesson shows its title only. */
  home: { run: async () => {
    const subs = {};
    (await query(`select lesson, count(*)::int as sent, (count(*) filter (where status <> 'reviewed'))::int as waiting
                  from submissions group by lesson`)).forEach(s => { subs[s.lesson] = s; });
    const rows = await query('select n, phase, title_ar, title_en, open, star from lessons order by n');
    return { lessons: rows.map(l => ({ ...l, sent: subs[l.n] ? subs[l.n].sent : 0, waiting: subs[l.n] ? subs[l.n].waiting : 0 })) };
  } },

  lesson: { run: async (req, role) => {
    const l = await findLesson(req.n);
    if (role === 'student' && !l.open) throw new Oops('هذا الدرس لم يُفتح بعد');
    if (role === 'student') await log('student', 'lesson_open', l.n, l.title_ar);
    const terms = parse(l.terms, []);
    const materials = (await query('select * from materials where lesson = $1 order by at, id', [l.n]))
      .filter(m => role === 'admin' || !m.hidden)
      .map(m => ({ id: m.id, type: m.type, title: m.title, url: m.url, at: m.at, hidden: m.hidden }));
    const submissions = (await query('select * from submissions where lesson = $1 order by at', [l.n])).map(s => (
      { id: s.id, at: s.at, text: s.text, link: s.link, file_name: s.file_name, has_file: role === 'admin' && !!s.file_path,
        answers: parse(s.answers, null), status: s.status, feedback: s.feedback, reviewed_at: s.reviewed_at }));
    return { n: l.n, phase: l.phase, title_ar: l.title_ar, title_en: l.title_en, open: l.open, star: l.star,
      goal: l.goal, terms, homework: l.homework, quiz: quizForPage(parse(l.quiz, [])), star_when: l.star_when, notes: l.notes,
      materials, submissions };
  } },

  /* The student's browser reports what he did: played a video, opened a file, read the notes. */
  log: { run: async (req, role) => {
    if (role !== 'student') return { ok: true };
    if (LOG_ACTIONS.indexOf(req.what) === -1) throw new Oops('طلب غير معروف');
    await log('student', req.what, req.n, req.detail);
    return { ok: true };
  } },

  submit: { run: async (req, role) => {
    const l = await findLesson(req.n);
    if (role === 'student' && !l.open) throw new Oops('هذا الدرس لم يُفتح بعد');
    const note = text(req.text, 5000), link = text(req.link, 500), path = filePath(req.file, 'submissions');
    const quiz = parse(l.quiz, []);
    const marked = quiz.length ? mark(quiz, Array.isArray(req.answers) ? req.answers : [], !!path) : null;
    if (!marked && !note && !link && !path) throw new Oops('اكتب شيئًا أو أرفق ملفًا أو رابطًا');
    if (link && !/^https?:\/\//i.test(link)) throw new Oops('الرابط يجب أن يبدأ بـ https://');
    const name = path ? text(req.file.name, 150) : '';
    await query(`insert into submissions (id, lesson, at, text, link, file_name, file_path, answers) values ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [newId(), l.n, now(), note, link, name, path, marked ? JSON.stringify(marked) : '']);
    await log(role, 'homework_sent', l.n, marked ? 'النتيجة ' + marked.score + ' من ' + marked.total : name || link || note);
    return marked ? { ok: true, score: marked.score, total: marked.total } : { ok: true };
  } },

  /* A fresh private link to a lecture file (student and admin) or to a file handed in (admin only). */
  fileUrl: { run: async (req, role) => {
    let path = '';
    if (req.kind === 'submission') {
      if (role !== 'admin') throw new Oops('هذه العملية للمشرف فقط');
      const [s] = await query('select file_path from submissions where id = $1', [String(req.id)]);
      path = s && s.file_path;
    } else {
      const [m] = await query('select m.path, l.open from materials m join lessons l on l.n = m.lesson where m.id = $1', [String(req.id)]);
      if (m && role === 'student' && !m.open) throw new Oops('هذا الدرس لم يُفتح بعد');
      path = m && m.path;
    }
    if (!path) throw new Oops('الملف غير موجود');
    return { url: await linkTo(path) };
  } },

  /* ----- admin only ----- */

  saveLesson: { admin: true, run: async (req) => {
    const l = await findLesson(req.n), p = req.patch || {}, patch = {};
    ['title_ar', 'title_en', 'goal', 'homework', 'star_when'].forEach(k => { if (k in p) patch[k] = text(p[k], 3000); });
    if ('notes' in p) patch.notes = text(p.notes, 45000);
    if ('open' in p) patch.open = !!p.open;
    if ('star' in p) patch.star = !!p.star;
    if ('phase' in p) patch.phase = Number(p.phase) || 0;
    const keys = Object.keys(patch); /* column names come from the fixed lists above, never from the request */
    if (keys.length) await query('update lessons set ' + keys.map((k, i) => k + ' = $' + (i + 2)).join(', ') + ' where n = $1',
      [l.n, ...keys.map(k => patch[k])]);
    return { ok: true };
  } },

  addLesson: { admin: true, run: async (req) => {
    const title = text(req.title_ar, 200);
    if (!title) throw new Oops('اكتب عنوان الدرس');
    const [row] = await query(`insert into lessons (n, phase, title_ar, title_en, goal)
      select coalesce(max(n), 0) + 1, $1, $2, $3, $4 from lessons returning n`,
      [Number(req.phase) || 18, title, text(req.title_en, 200), text(req.goal, 3000)]);
    return { n: row.n };
  } },

  addMaterial: { admin: true, run: async (req) => {
    const l = await findLesson(req.n);
    let type = ['lecture', 'video', 'file', 'link'].indexOf(req.type) === -1 ? 'link' : req.type;
    let url = text(req.url, 1000);
    const path = filePath(req.file, 'materials');
    if (path) { type = 'file'; url = ''; }
    else if (!/^https?:\/\//i.test(url)) throw new Oops('أرفق ملفًا أو اكتب رابطًا يبدأ بـ https://');
    await query('insert into materials (id, lesson, type, title, url, path, at) values ($1, $2, $3, $4, $5, $6, $7)',
      [newId(), l.n, type, text(req.title, 200) || (path ? text(req.file.name, 150) : url), url, path, now()]);
    return { ok: true };
  } },

  delMaterial: { admin: true, run: async (req) => {
    const [m] = await query('delete from materials where id = $1 returning path', [String(req.id)]);
    if (!m) throw new Oops('المادة غير موجودة');
    if (m.path) await del(m.path);
    return { ok: true };
  } },

  /* Switch a lecture off or on. Off: the student no longer sees it in the lesson.
     On also opens its lesson: a lecture switched on inside a locked lesson would still be out of his reach. */
  hideMaterial: { admin: true, run: async (req) => {
    const [m] = await query('update materials set hidden = $2 where id = $1 returning lesson, type', [String(req.id), !!req.hidden]);
    if (!m) throw new Oops('المادة غير موجودة');
    if (!req.hidden && m.type === 'lecture') await query('update lessons set open = true where n = $1', [m.lesson]);
    return { ok: true };
  } },

  /* One tap for the admin: open a lesson for the student together with its lectures, or lock it again. */
  setOpen: { admin: true, run: async (req) => {
    const l = await findLesson(req.n), open = !!req.open;
    await query('update lessons set open = $2 where n = $1', [l.n, open]);
    if (open) await query(`update materials set hidden = false where lesson = $1 and type = 'lecture'`, [l.n]);
    return { ok: true, open: open };
  } },

  review: { admin: true, run: async (req) => {
    const [s] = await query(`update submissions set status = 'reviewed', feedback = $2, reviewed_at = $3 where id = $1 returning lesson`,
      [String(req.id), text(req.feedback, 3000), now()]);
    if (!s) throw new Oops('التسليم غير موجود');
    if (req.star) await query('update lessons set star = true where n = $1', [s.lesson]);
    return { ok: true };
  } },

  inbox: { admin: true, run: async () => {
    const rows = await query(`select s.*, coalesce(l.title_ar, '') as title from submissions s left join lessons l on l.n = s.lesson order by s.at desc`);
    return { items: rows.map(s => ({ id: s.id, lesson: s.lesson, title: s.title, at: s.at, text: s.text, link: s.link,
      file_name: s.file_name, has_file: !!s.file_path, answers: parse(s.answers, null), status: s.status, feedback: s.feedback })) };
  } },

  activity: { admin: true, run: async () => {
    const rows = await query('select at, who, action, lesson, detail from activity order by id desc limit 500');
    return { items: rows.map(r => ({ ...r, lesson: r.lesson || '' })) };
  } }
};

/* The one function the page calls. */
export async function api(req) {
  req = req || {};
  const role = await roleOf(req.pin);
  const a = Object.hasOwn(ACTIONS, req.action) && ACTIONS[req.action];
  if (!a) throw new Oops('طلب غير معروف');
  if (a.admin && role !== 'admin') throw new Oops('هذه العملية للمشرف فقط');
  return a.run(req, role);
}
