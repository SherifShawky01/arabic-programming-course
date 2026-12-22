/* Run once after the database is added to the Vercel project:
     vercel env pull .env.local
     npm run setup
   Creates the tables and loads the 105 lessons. Safe to run again: lessons already in the database are never overwritten. */
import { readFileSync } from 'node:fs';
import { setup } from './lib/db.js';

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is missing. Run "vercel env pull .env.local" first.');
console.log(await setup(JSON.parse(readFileSync(new URL('./lib/lessons.json', import.meta.url), 'utf8'))));
