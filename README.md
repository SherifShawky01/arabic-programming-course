# Arabic Programming Course

**دورة برمجة تفاعلية بالعربية، من الصفر إلى مطوّر ويب**

A complete one-to-one web development course in Arabic: a plan for 105 lessons, 20 interactive lectures
that work like small games, and a learning platform with homework, automatic marking and progress.
It was designed for a beginner who has only a phone and little English.

<p>
<img src="media/platform.png" width="32%" alt="Learning platform on a phone">
<img src="media/lecture-binary.png" width="32%" alt="Interactive station">
<img src="media/lecture-code.png" width="32%" alt="Code editor station">
</p>

`JavaScript` without a framework · `Python` build scripts · `Vercel Functions` · `Neon Postgres` · `Vercel Blob` · `Playwright`

## What is inside

| Part | What it is |
|---|---|
| [`lesson_plan.md`](lesson_plan.md) | 105 lessons in 18 phases: goals, activities, homework, and 900+ terms in English and Arabic |
| [`lectures/`](lectures) | 20 interactive lectures, from how computers work to HTML forms, accessibility and CSS |
| [`platform/`](platform) | The student site: lessons, notes, quizzes, homework, stars, messages and a tutor's dashboard |

### The lectures

Every lecture is a chain of "stations". The student does something in each one instead of only reading:
switch binary bulbs, program a robot that takes every order literally, trace a flowchart, spot a phishing
message, or fix broken HTML in a real editor.

- **A practice computer in the browser.** The learner had no PC, so lesson 2 carries one: a desktop, File
  Explorer, Notepad, Settings and a small VS Code with Live Server.
- **A code editor with a checker** from lesson 14 on. It reads the page the student built and gives a hint for
  the actual mistake instead of saying "wrong".
- **Arabic and English side by side**, right to left, with a language switch on every page.
- **Works offline.** Each lecture also builds into a single HTML file that opens with a double-click.

### The platform

- Five question types: choice, fill in, match, free text and file upload. The first three are marked at once.
- The tutor sees answers and activity, gives stars, replies to homework and opens the next lesson.
- Marking happens on the server, so the browser never receives the answers before the student submits.
- Entry is by a private code for the student and one for the tutor.

## Run it

Needs Python 3.10+, Node 20+ and Playwright's Chromium, which the build uses to count the stations.

```bash
pip install playwright && playwright install chromium

# 1. build the lectures (all of them, or for example: python build.py 04)
cd lectures
python build.py

# 2. copy them into the platform
cd ../platform
python publish.py 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20

# 3. start the platform
cd vercel
npm install
npm run build:client
npm run dev            # http://localhost:3210
```

The local server uses a throwaway in-memory database and needs no accounts. Its entry codes are
`student-test` and `admin-test`.

### Deploy

1. Create a Vercel project from `platform/vercel` and add the Neon Postgres and Blob integrations.
2. Set `STUDENT_PIN` and `ADMIN_PIN` to long random codes in the project settings.
   [`.env.example`](platform/vercel/.env.example) lists every variable.
3. Run `vercel env pull .env.local`, then `npm run setup` once to create the tables and load the lessons.
4. Set `PLATFORM` in `lectures/src/kit.js` to your address, rebuild, publish, and run `vercel deploy --prod`.

## Tests

Each lecture has a Playwright script that plays it from start to finish the way a student would, including
wrong answers, on a phone-sized screen.

```bash
cd lectures
python tests/run_all.py 01 05 14     # some lectures
python tests/run_all.py              # all twenty
```

`JOBS` sets how many run together and `MINFREE` makes each test wait for free memory (in MB).

## Notes

- "Mazen" (مازن) is a fictional student. To use another name, replace it in `lectures/src` and `platform/content`.
- Lessons 21 to 105 are planned in detail but do not have an interactive lecture yet.
