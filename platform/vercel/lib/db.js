/* The database: Postgres (Neon, added to the Vercel project). query() returns an array of row objects. */
import { neon } from '@neondatabase/serverless';

let run = null;

/* dev.js plugs in a local in-memory Postgres here, so local tests never touch the real data. */
export function useDatabase(fn) { run = fn; }

export function query(text, params = []) {
  if (!run) {
    const sql = neon(process.env.DATABASE_URL);
    run = (t, p) => sql.query(t, p);
  }
  return run(text, params);
}

const TABLES = [
  `create table if not exists lessons (
     n int primary key, phase int not null default 0, title_ar text not null, title_en text not null default '',
     open boolean not null default false, star boolean not null default false, goal text not null default '',
     terms text not null default '[]', homework text not null default '', star_when text not null default '', notes text not null default '')`,
  `create table if not exists materials (
     id text primary key, lesson int not null, type text not null, title text not null,
     url text not null default '', path text not null default '', at text not null)`,
  `create table if not exists submissions (
     id text primary key, lesson int not null, at text not null, text text not null default '', link text not null default '',
     file_name text not null default '', file_path text not null default '', status text not null default 'new',
     feedback text not null default '', reviewed_at text not null default '')`,
  `create table if not exists activity (
     id bigserial primary key, at text not null, who text not null, action text not null, lesson int, detail text not null default '')`,
  /* added 2026-11-26: homework questions (lessons.quiz) and the marked answers of a hand-in (submissions.answers), both JSON */
  `alter table lessons add column if not exists quiz text not null default ''`,
  `alter table submissions add column if not exists answers text not null default ''`,
  /* added 2026-11-26: the admin can switch a lecture off, so the student no longer sees it in the lesson */
  `alter table materials add column if not exists hidden boolean not null default false`
];

/* Creates the tables and loads the lessons. Safe to run again: lessons already in the database keep everything the admin
   can edit. Only the homework questions are refreshed, because they are written in content/quizzes and nowhere else. */
export async function setup(seed) {
  for (const t of TABLES) await query(t);
  const quizOf = l => (l.quiz && l.quiz.length ? JSON.stringify(l.quiz) : '');
  const [{ count }] = await query('select count(*)::int as count from lessons');
  if (count > 0) {
    let changed = 0;
    for (const l of seed) changed += (await query('update lessons set quiz = $2 where n = $1 and quiz <> $2 returning n', [l.n, quizOf(l)])).length;
    return 'Tables ready. Lessons were already loaded (' + count + '). Homework questions updated in ' + changed + ' lesson(s).';
  }
  const now = new Date().toISOString();
  const lessons = seed.map(l => ({ n: l.n, phase: l.phase, title_ar: l.ar, title_en: l.en, open: !!l.open, star: !!l.star,
    goal: l.goal, terms: JSON.stringify(l.terms || []), homework: l.hw, star_when: l.star_when, notes: l.notes || '', quiz: quizOf(l) }));
  const materials = seed.flatMap(l => (l.materials || []).map(m => (
    { id: crypto.randomUUID().slice(0, 8), lesson: l.n, type: m.type, title: m.title, url: m.url, path: '', at: now, hidden: false })));
  await query('insert into lessons select * from json_populate_recordset(null::lessons, $1::json)', [JSON.stringify(lessons)]);
  await query('insert into materials select * from json_populate_recordset(null::materials, $1::json)', [JSON.stringify(materials)]);
  return 'Tables ready. Loaded ' + lessons.length + ' lessons and ' + materials.length + ' materials.';
}
