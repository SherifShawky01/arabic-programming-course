/* Local test server:  npm run dev  then open http://localhost:3210
   It runs the real api code on a throwaway in-memory database, so it never touches the real data.
   Entry codes here are student-test and admin-test. File uploads work only if .env.local holds BLOB_READ_WRITE_TOKEN. */
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { useDatabase, setup } from './lib/db.js';
import { POST as api } from './api/index.js';
import { POST as upload } from './api/upload.js';

const here = p => new URL(p, import.meta.url);
if (existsSync(here('.env.local'))) {
  const m = readFileSync(here('.env.local'), 'utf8').match(/^BLOB_READ_WRITE_TOKEN="?([^"\r\n]+)/m);
  if (m) process.env.BLOB_READ_WRITE_TOKEN = m[1];
}
process.env.STUDENT_PIN = 'student-test';
process.env.ADMIN_PIN = 'admin-test';

const db = new PGlite();
useDatabase(async (text, params) => (await db.query(text, params)).rows);
console.log(await setup(JSON.parse(readFileSync(here('./lib/lessons.json'), 'utf8'))));

const ROUTES = { '/api': api, '/api/upload': upload };
const HTML = 'text/html; charset=utf-8';
const STATIC = { '/': ['index.html', HTML], '/blob-client.js': ['blob-client.js', 'text/javascript'] };
/* the lectures: lectures/lesson-NN.html opens one, lectures/lesson-NN/01.html … are its pages, with lecture.js and lecture.css */
const LECTURE = /^\/lectures\/lesson-\d\d(\.html|\/(index\.html|\d\d\.html|lecture\.js|lecture\.css))$/;
const TYPES = { html: HTML, js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8' };

createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  if (req.method === 'POST' && ROUTES[path]) {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const out = await ROUTES[path](new Request('http://localhost:3210' + req.url, { method: 'POST', headers: req.headers, body: Buffer.concat(chunks) }));
    res.writeHead(out.status, { 'Content-Type': 'application/json' }).end(await out.text());
  } else if (req.method === 'GET' && STATIC[path]) {
    res.writeHead(200, { 'Content-Type': STATIC[path][1] }).end(readFileSync(here('./public/' + STATIC[path][0])));
  } else if (req.method === 'GET' && LECTURE.test(path) && existsSync(here('./public' + path))) {
    res.writeHead(200, { 'Content-Type': TYPES[path.split('.').pop()] }).end(readFileSync(here('./public' + path)));
  } else res.writeHead(404).end('Not found');
}).listen(3210, () => console.log('http://localhost:3210'));
