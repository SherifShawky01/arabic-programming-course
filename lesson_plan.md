# 105 lessons: from complete beginner to web developer

The teaching plan behind this course, written for one-to-one lessons of about two hours with a learner who starts from zero. "Mazen" is a fictional student.

**Goal:** after 105 lessons he can build a small working website alone (HTML, CSS, JavaScript, jQuery, PHP, MySQL, Git) that is live on the internet with his name on it, and he has seen every technical subject of a typical two-year web development diploma.

`platform/build.py` reads the phases, lesson numbers and **New terms** lines from this file, so keep their format.

---

## The map

| Phase | Lessons | Topic | Boss (end of phase) |
|---|---|---|---|
| 0 | 1 | The journey (done) | |
| 1 | 2 to 5 | The computer, networks, data, thinking in steps | The literal robot |
| 2 | 6 to 13 | Level 1 exam pack: software, safety, office tools, algorithms on paper | Two mock exams |
| 3 | 14 to 18 | HTML | His site, version 1 |
| 4 | 19 to 25 | CSS, responsive pages, UX | The client brief |
| 5 | 26 to 39 | JavaScript | Guess the number |
| 6 | 40 to 42 | Modern JavaScript and classes | |
| 7 | 43 to 48 | jQuery, JSON, APIs and waiting for answers | |
| 8 | 49 to 57 | Databases and SQL | The library case |
| 9 | 58 to 62 | Advanced databases | |
| 10 | 63 to 70 | PHP and MySQL | The guestbook |
| 11 | 71 to 82 | Real web applications: CRUD, uploads, login, security, APIs, OOP | |
| 12 | 83 to 87 | Software engineering | Mock exam |
| 13 | 88 to 90 | User experience | |
| 14 | 91 to 94 | Testing | |
| 15 | 95 to 99 | Git and GitHub | His site live online |
| 16 | 100 to 102 | The cloud | |
| 17 | 103 to 105 | Final project: plan, build, test, present | Demo day |

---

## The eight ideas that make this plan work

1. **One topic, one site.** In lesson 2 he picks a topic he loves: a football club, cars, a game, coffee, falcons. Every exercise uses it. His "topic site" starts as one plain page in lesson 14 and grows every phase until it is a real site online in lesson 97.
2. **Stars.** Lecture 1 gave him a sky. Every lesson has a "Star when" line. He earns the star only by doing that thing alone. 105 stars finish the constellation.
3. **Boss lessons** (🚩). Each phase ends with a small build he does alone. Fail means repeat the last two lessons, then try again.
4. **The Bug Jar.** A file `bug-jar.md`. Every bug he fixes goes in as three lines: what I saw, what was wrong, how I fixed it. It becomes his own book of solved problems.
5. **Role swap.** Once per phase he plants bugs or sets a challenge for you.
6. **Teach-back.** In the last 10 minutes he explains today's idea to you as if you were his younger brother.
7. **Something to show.** Every phase ends with something he can send on WhatsApp.
8. **Arabic first, English beside it.** English is new to him, so no English term is ever used alone the first time. See the next section.

## The language rule (English and Arabic)

- **Every lesson starts with "New terms".** Each term has its Arabic meaning. Say the Arabic meaning first, then the English word, then have him say the English word aloud. Write both on the board.
- **Explain in Arabic, name in English.** The code, the error messages, the documentation and his university exams use the English words, so he must own them. But the explanation is always Arabic.
- **His notes file has a dictionary page**: English term, Arabic meaning, one example. He adds today's terms in the last 10 minutes.
- **One English sentence per lesson.** In teach-back he says one sentence in English using a new term ("A variable stores a value."). One is enough.
- **English corner** in every boss lesson: one small reading, listening, writing or speaking task tied to real developer work. This is his preparation for the five English courses in the plan.
- The full dictionary is at the end of this file.

## How every lesson runs (2 hours)

| Minutes | What happens |
|---|---|
| 10 | **Warm-up:** he redoes one piece of last lesson from a blank file. You look at the homework. |
| 10 | **Hook:** the creative opener. No code yet. |
| 5 | **New terms:** Arabic meaning first, then the English word, he repeats it. |
| 25 | **Teach:** you show, he retypes. |
| 55 | **Practice:** he builds, easiest first. You give hints, never the keyboard. ⭐ is a stretch; skipping it is fine. |
| 10 | **Teach-back,** one English sentence, terms into his dictionary. |
| 5 | Homework and the star. |

## Homework rules

Two parts, 20 to 30 minutes in total:

- **A. Redo (إعادة):** one task from class, from a blank file, no notes.
- **B. Mission (مهمة):** something small and creative, usually for his topic site or for a family member to try.

He hands it in on the platform before the next lesson. If it was not done, do part A together in the warm-up and say nothing more about it.

## House rules

- He types everything. No copy and paste.
- Predict, then run.
- Stuck for 20 minutes means ask for a hint.
- Red error text is a clue, not a failure. Read it aloud, then translate it together.
- **Bad-day rule:** if he arrives tired or discouraged, drop the new material. One easy task he already can do, one small visible improvement to his site, end early on a win.

**Tools (all free):** VS Code with Live Server, Chrome, XAMPP from lesson 49, Git and GitHub from lesson 95.

---

# Phase 0: The journey

### Lesson 1 · Mazen's Code Journey

The interactive app. He has written a line of HTML, switched binary bulbs, guided the maze and hunted bugs.

**Carry over:** start lesson 2 by asking which station he liked most. It tells you what kind of work he enjoys and helps him choose his topic.

---

# Phase 1: The computer, networks, data, thinking in steps

These four lessons are his IT Fundamentals and Computational Thinking courses in small. Phase 2 then goes deeper into both.

### Lesson 2 · Your workshop: inside the computer

**Serves:** IT Fundamentals.
**No computer needed yet:** Mazen has no PC yet. The lesson 2 screen lecture carries a practice computer (desktop, Settings, File Explorer, Notepad, VS Code), and practice 1, 3, 4, 5 and 7 happen inside it. When he gets a PC, repeat those five on the real machine in about half an hour.
**New terms:** hardware (العتاد: الأجزاء التي تلمسها) · software (البرمجيات: البرامج) · operating system (نظام التشغيل) · processor, CPU (المعالج) · memory, RAM (الذاكرة المؤقتة) · storage (التخزين) · file (ملف) · folder (مجلد) · extension (امتداد الملف) · path (مسار) · editor (محرّر الأكواد)

**Hook.** Put 30 badly named files on the desktop (`new1`, `aaa`, `final2`). Time him finding one. Then show the same files in named folders and time him again. A programmer's first skill is knowing where things are.

**Teach.** A computer is hardware plus software. The three hardware parts that matter: the processor thinks, RAM is the desk he works on (emptied when the power goes), storage is the cupboard (kept). The operating system is the manager between programs and hardware: Windows, macOS, Linux, Android, iOS. Then files: name, extension, folder, path. Then his tools: VS Code and Live Server. The five shortcuts: Ctrl+S, Ctrl+Z, Ctrl+C, Ctrl+V, Alt+Tab.

**Practice.**
1. Know the machine: in the practice computer, open Settings, System, About, then File Explorer, This PC. He reads out the processor, the RAM and the size of drive C, and says which is the desk and which is the cupboard.
2. Sort ten cards into hardware or software (keyboard, Chrome, RAM, Windows, WhatsApp, screen, VS Code, hard disk, a game, mouse).
3. Build his workshop in the practice computer's File Explorer: a folder `mazen-code` with `phase1`, `site` and `images` inside. (On a real PC later: `phase1` to `phase17`.)
4. Create `notes.md` and `bug-jar.md`. (On a real PC later: write one line in each.)
5. Make `hello.txt`, open it in Notepad, type `<h1>Mazen</h1>` and save. Rename it to `hello.html` and open it again. What changed, and why?
6. Shortcut race: you call an action, he presses the shortcut, on a keyboard or on the keys drawn in the lecture.
7. ⭐ In the practice VS Code: open the folder, install Live Server, press Go Live, change the text, save, and watch the page update by itself.

**Homework.** A) Open the lecture at home, wipe the workshop in the "Build your workshop" station and build it again without help, until `hello.html` opens. B) **Choose your topic**, save 5 pictures of it on his phone and write a clear English file name for each (`stadium.jpg`, not `IMG_2231.jpg`). C) Revise the eleven terms from his notebook with the Arabic column covered, and say the five Ctrl shortcuts from memory. (When he has a PC: 10 minutes on a typing site such as monkeytype.com.)

**Star when:** he opens his own page with Live Server in the practice computer without help, and can say what RAM and storage are in Arabic.

### Lesson 3 · Networks and the trip of a click

**Serves:** IT Fundamentals, Cloud Computing Basics.
**New terms:** network (شبكة) · internet (الإنترنت: شبكة الشبكات) · router (الموجّه، الراوتر) · client (العميل: جهازك والمتصفح) · server (الخادم: حاسوب يخدم الآخرين) · browser (المتصفح) · request (طلب) · response (استجابة، ردّ) · IP address (عنوان الجهاز على الشبكة) · domain (اسم النطاق) · DNS (دليل الأسماء: يحوّل الاسم إلى عنوان) · protocol (بروتوكول: قواعد التخاطب) · HTTPS (اتصال مشفّر آمن)

**Hook.** Role-play with paper. He is the browser, you are the server holding three sheets (home, menu, contact). He writes a request on a slip ("GET /menu") and hands it over; you hand back the sheet. Then he asks for a page you do not have. You hand back a slip that says **404**. Now he knows what that number means.

**Teach.** A network is computers joined together; the internet is networks joined together. His Wi-Fi router joins the home to the internet. Every device has an IP address, like a phone number; DNS is the contact list that turns a name into that number. A server is just a computer that is always on and answers requests; "the cloud" (السحابة) is other people's servers. Parts of a URL. The lock icon: HTTPS means nobody on the way can read the message. Two safety habits: a long password that is different for each site, and never typing a password on a page reached from a strange link (phishing, التصيّد).

**Practice.**
1. Take three real URLs and label the parts: protocol, domain, path.
2. Press F12 on a news site. In Elements, change the main headline to "Mazen signs for Real Madrid" (or his topic). Refresh: it is gone. Why? He changed his copy, not the server's.
3. Network tab: reload and count the requests one page makes.
4. Find the address of one image and open it alone in a new tab.
5. Real or fake? Show him five addresses, two of them phishing look-alikes (`paypa1.com`). He spots them.
6. ⭐ Open the Command Prompt, type `ipconfig` and find his own IP address. Then `ping google.com`.

**Homework.** A) Redraw the request and response trip from memory. B) Make one funny fake headline with F12, screenshot it and hand it in. Then draw the trip of a click as a 4-panel comic with Arabic captions and the English terms on the arrows.

**Star when:** he explains, with his drawing, what happens between pressing Enter and seeing the page.

### Lesson 4 · Data: the secret language of switches

**Serves:** IT Fundamentals, Computational Thinking.
**New terms:** data (بيانات) · bit (بت: خانة واحدة، 0 أو 1) · byte (بايت: 8 بتات) · binary (النظام الثنائي) · decimal (النظام العشري) · kilobyte, megabyte, gigabyte (كيلوبايت، ميغابايت، غيغابايت) · logic (المنطق) · AND (و) · OR (أو) · NOT (ليس، النفي) · truth table (جدول الصواب)

**Hook.** Finger binary. Each finger of one hand is a bulb: 16, 8, 4, 2, 1. Show him numbers with your hand and let him decode them; then he signals his age to you. One hand counts to 31.

**Teach.** Computers use two states because a switch is either on or off. Each bulb is worth double the one on its right; the number is the sum of the lit bulbs. Eight bits make a byte. Sizes: a short message is a few kilobytes, a photo a few megabytes, a film a few gigabytes; each step is about a thousand times bigger. Everything is numbers underneath: letters, colours, sound. Logic: AND, OR, NOT.

**Practice.**
1. Bulb missions: 5, 12, 25, 37.
2. Secret message. Letters are numbered A=1 to Z=26, five bits each. Decode `00011 01111 00100 00101`. (It spells CODE.)
3. Size sense: put five things in order from smallest to largest (a WhatsApp text, a photo, a song, a film, his phone's whole storage) and guess each unit. Check two of them in file Properties.
4. Life logic. Write with AND, OR, NOT: "I go out if my homework is done AND I have the car." "The alarm rings if it is a weekday AND NOT a holiday."
5. Fill the truth table for the alarm.
6. ⭐ How many values can 8 bulbs show? (256.) That is why a colour value goes from 0 to 255.

**Homework.** A) Convert 9, 18 and 30 on paper. B) Encode a 4-letter word in five-bit code and hand it in for you to decode. Find three AND/OR decisions in his own day and write them in Arabic with the English word in capitals.

**Star when:** he converts any number under 32 both ways without help.

### Lesson 5 · 🚩 Boss: the literal robot (computational thinking)

**Serves:** Computational Thinking.
**New terms:** computational thinking (التفكير الحسابي) · decomposition (التفكيك: تقسيم المشكلة إلى أجزاء صغيرة) · pattern (نمط متكرر) · abstraction (التجريد: إهمال التفاصيل غير المهمة) · algorithm (خوارزمية: خطوات مرتبة ودقيقة) · sequence (تسلسل) · condition (شرط) · repetition (تكرار) · flowchart (مخطط انسيابي) · pseudocode (شيفرة زائفة: خطوات بكلام عادي)

**Hook.** You are a robot. He writes instructions for making tea and you follow them exactly and stupidly. "Pour the water": you pour it on the table, because nobody said cup. He rewrites until the tea is made. Use a real cup if you can.

**Teach.** The four tools of computational thinking, each with his tea: break the job into parts (decomposition), notice what repeats (pattern), ignore what does not matter such as the cup's colour (abstraction), write exact ordered steps (algorithm). Every algorithm is built from three things only: sequence, condition, repetition. Two ways to write one before coding: pseudocode and a flowchart (oval for start and end, box for an action, diamond for a question).

**Practice.**
1. Fix the tea algorithm until the robot succeeds.
2. Decomposition: break "organise a football match with friends" into five smaller jobs.
3. Pattern: he looks at 2, 4, 8, 16 and at the bulbs from lesson 4, and names what repeats.
4. Flowchart: "Should I take an umbrella?" Then the largest of three numbers.
5. Pseudocode: count down from 10, then "launch".
6. **Role swap:** he is the robot, you write deliberately vague steps, he finds the holes.

**Boss (alone, 20 minutes).** Explain in five Arabic sentences, using the English terms, what happens from typing a URL to seeing a page. Convert 37 to binary. Write steps for "send a WhatsApp message" that survive the literal robot.

**English corner (reading).** Give him three real error or system messages in English ("File not found", "Access denied", "No internet connection"). He translates each with any tool he likes and says what he would do about it.

**Homework.** A) Redraw the largest-of-three flowchart. B) Write an algorithm for a real task (making a sandwich, parking the car) and have a family member follow it literally. Report where it broke.

**Star when:** the boss is passed.

---

# Phase 2: The level 1 exam pack

Six lessons finish his two level 1 courses, and two mock exams close them. These are the lessons his first university exams can touch, so do not skip them.

**No computer needed.** Everything here works with paper, cards, his phone and the practice computer inside the lesson 2 lecture.

### Lesson 6 · Software, devices and fixing problems

**Serves:** IT Fundamentals.
**New terms:** system software (برمجيات النظام: تشغّل الجهاز نفسه) · application software (البرمجيات التطبيقية: برامج يستخدمها الناس) · driver (برنامج تعريف: يجعل النظام يفهم قطعة عتاد) · install and uninstall (تثبيت وإزالة) · update (تحديث) · licence (رخصة الاستخدام) · open source (مفتوح المصدر: كوده متاح للجميع) · freeware (برنامج مجاني) · input device (جهاز إدخال) · output device (جهاز إخراج) · peripheral (جهاز طرفي: يُوصَل بالحاسوب) · port (منفذ توصيل مثل USB) · troubleshooting (تشخيص الأعطال وحلّها) · restart (إعادة التشغيل)

**Hook.** The phone doctor. You are a customer with a complaint: "My phone is slow." He must ask you five questions before he is allowed to suggest anything. Then two more customers: "No sound" and "The app closes by itself." A good technician asks first and guesses last.

**Teach.** Software has two families. System software runs the machine: the operating system, drivers, small utility programs. Application software is what people use: a browser, Word, a game. How software arrives and leaves: install, update, uninstall. Licences: paid, free (freeware), trial, and open source (Linux, VS Code, Firefox). Devices: input (keyboard, mouse, microphone, camera), output (screen, speaker, printer), both (touch screen), storage (hard disk, USB stick). Ports: USB, HDMI. Then the six steps of troubleshooting: name the problem exactly; ask what changed; try the simplest thing first (restart, cable, update); change one thing at a time; search the exact error message; write down what fixed it.

**Practice.**
1. Sort twelve program cards into system or application.
2. Sort ten device cards into input, output, both or storage.
3. On his phone: find the operating system version, the storage used, and the three apps that take the most space. Which one could he uninstall?
4. Licence match: Windows, VS Code, Chrome, Linux and a paid game, each to its licence kind.
5. Five trouble cases (printer does not print, no internet, a frozen program, a slow computer, no sound). For each, he writes the first three things to check, in order.
6. ⭐ In the practice computer from lesson 2, open Settings, System, About again. Which lines on that screen describe hardware and which describe system software?

**Homework.** A) Write the six troubleshooting steps from memory. B) Diagnose one real problem at home (a slow phone, a TV app, the Wi-Fi) with the six steps and write what he tried, in order.

**Star when:** he sorts ten new programs and devices correctly, and gives the first three checks for a problem he has not seen before.

### Lesson 7 · Staying safe

**Serves:** IT Fundamentals.
**New terms:** malware (برمجيات خبيثة) · virus (فيروس: برنامج خبيث ينسخ نفسه) · ransomware (برنامج الفدية: يقفل ملفاتك ويطلب مالًا) · spyware (برنامج تجسّس) · phishing (التصيّد: رسالة مزيّفة تسرق بياناتك) · social engineering (الهندسة الاجتماعية: خداع الإنسان لا الجهاز) · antivirus (مضاد الفيروسات) · firewall (جدار الحماية: يمنع الاتصالات غير المسموحة) · encryption (التشفير: تحويل البيانات إلى رموز لا يقرؤها غير صاحبها) · two-factor authentication, 2FA (التحقق بخطوتين) · confidentiality (السرّية: لا يطّلع إلا المصرَّح له) · integrity (سلامة البيانات: لا تتغيّر بلا إذن) · availability (التوفّر: الخدمة تعمل حين تحتاجها) · privacy (الخصوصية)

**Hook.** Show him a message you wrote yourself: "Your bank account is frozen. Confirm your details here within one hour," with a strange link. Ask what he would do. Then find five signs together that it is fake: the hurry, the link, the spelling, the sender, the request for a password.

**Teach.** Security protects three things, and exams ask for them by name: confidentiality, integrity, availability (the CIA triad). Kinds of malware: virus, worm, trojan, ransomware, spyware. How it gets in: a link, an attachment, a cracked program, a USB stick. Social engineering attacks the person, not the machine. The defences: updates, antivirus, a firewall, a long password that is different for each site, two-step verification, a locked screen, and backups. The 3-2-1 backup rule: three copies, on two kinds of storage, one of them in another place.

**Practice.**
1. Real or fake: eight messages on cards. He marks every warning sign.
2. Put five passwords in order from weakest to strongest and say why. Then he invents a strong pass-phrase from four unrelated words. It is for practice only; he never uses it.
3. Match six attacks to six defences.
4. On his phone he checks the permissions of three apps. Does any ask for more than it needs?
5. Which of the three is broken? A leaked list of grades, a mark changed by a student, a site that is down on exam day, a stolen phone with no lock, a deleted project with no backup.
6. ⭐ A 3-2-1 backup plan for his own photos.

**Homework.** A) From memory: the three words of the CIA triad and five kinds of malware, one Arabic line each. B) He turns on two-step verification on one account of his own, himself, and teaches one family member the five signs of a phishing message.

**Star when:** he explains confidentiality, integrity and availability with his own examples, and finds the warning signs in a message he has not seen.

### Lesson 8 · Office tools: documents, sheets and slides

**Serves:** IT Fundamentals.
**New terms:** word processor (معالج النصوص مثل Word) · spreadsheet (جدول بيانات مثل Excel) · cell reference (مرجع الخلية مثل B2) · formula (معادلة تبدأ بعلامة =) · SUM and AVERAGE (دالتا المجموع والمتوسط) · chart (مخطط بياني) · slide (شريحة) · format (تنسيق الشكل) · PDF (صيغة ملف ثابتة للمشاركة والطباعة) · cloud storage (التخزين السحابي: ملفاتك على خوادم الإنترنت)

He has no computer, so use the free Word, Excel and PowerPoint apps on his phone, or office.com in the browser. His university account includes Office 365; he signs in himself.

**Hook.** Two versions of the same homework: one is a grey wall of text, the other has a title, headings and a short list. Which one would a teacher rather mark? Then the spreadsheet trick: change one mark and watch the total and the average change by themselves.

**Teach.** Three tools for three jobs. Word for documents: title, headings, bold, lists, a table, save as PDF. Excel for numbers: rows have numbers, columns have letters, so every cell has a name like B2. A formula starts with `=`. `=B2+C2`, `=SUM(B2:D2)`, `=AVERAGE(B2:B6)`, `=MAX(...)`, `=MIN(...)`. Copying a formula down a column. Sorting. A chart. PowerPoint for presenting: one idea per slide, few words, one picture. File types: `.docx`, `.xlsx`, `.pptx`, `.pdf`. Cloud storage keeps the file online so he can open it from any device.

**Practice.**
1. Word: a one-page "About me" with a title, two headings, a list and a small table of his weekly timetable. Save it as PDF.
2. Excel: a marks sheet for five students and three subjects, with the total and the average for each student.
3. Change one mark and watch. Find the highest total with `MAX`. Sort by total.
4. A bar chart of the totals.
5. PowerPoint: three slides about his topic.
6. ⭐ `=IF(E2>=60,"Pass","Fail")`. This is a decision, the same diamond he drew in lesson 5.

**Homework.** A) Rebuild the marks sheet from blank. B) A sheet of his real spending for one week with a total and a chart, and a five-slide presentation of his topic.

**Star when:** he writes a formula with a cell reference and a function alone, and saves a document as PDF.

### Lesson 9 · The four thinking tools, one at a time

**Serves:** Computational Thinking.
**New terms:** problem (مشكلة، مسألة) · solution (حلّ) · input, process, output (مدخلات، معالجة، مخرجات) · sub-problem (مشكلة فرعية) · model (نموذج مبسّط للواقع) · generalise (التعميم: حلّ واحد لمسائل متشابهة) · efficiency (الكفاءة: الحلّ بأقل خطوات) · evaluate (تقييم الحل: هل هو صحيح وسريع؟) · logical reasoning (الاستدلال المنطقي)

**Hook.** Put a metro map of Riyadh beside a satellite photo of the same city. Which one helps you ride the metro? The map threw away almost everything: buildings, streets, real distances. That throwing away is abstraction, and it is why the map works.

**Teach.** Lesson 5 named the four tools. An exam asks for each one alone, so today he practises each one alone. Decomposition is drawn as a tree: the big job on top, smaller jobs under it. Pattern recognition is finding the rule, in numbers or between two problems that look different. Abstraction is choosing what to keep; the result is a model. An algorithm is then judged, and that is evaluation: is it correct, and is it efficient? For any problem, start with an input, process, output table.

**Practice.**
1. Decomposition tree for "plan a three-day trip to Abha", three levels deep.
2. Five sequences of numbers and shapes. He gives the next item and says the rule in words.
3. Abstraction: he draws a map from his home to the nearest shop for a stranger. Then he lists five real things he left out, and why.
4. Input, process, output tables for four problems: a cash machine withdrawal, a grade average, a traffic light, a morning alarm.
5. Two ways to find a name in a sorted class list of 32: one by one, or opening in the middle each time. Count the steps of each. Which is more efficient?
6. ⭐ Generalise his tea algorithm from lesson 5 into "make any hot drink".

**Homework.** A) An input, process, output table and a decomposition tree for "order food with an app". B) Find one real example of each of the four tools in his own day and write them in Arabic with the English name.

**Star when:** given a new problem, he fills the input, process, output table alone and says which tool he is using at each step.

### Lesson 10 · Pseudocode and flowcharts that decide and repeat

**Serves:** Computational Thinking.
**New terms:** terminator (رمز البداية والنهاية: الشكل البيضاوي) · process symbol (رمز العملية: المستطيل) · decision symbol (رمز القرار: المعيّن) · input and output symbol (رمز الإدخال والإخراج: متوازي الأضلاع) · flow line (سهم الاتجاه) · variable (متغيّر: اسم يحفظ قيمة) · assignment (الإسناد: وضع قيمة في متغيّر) · selection (الاختيار: تنفيذ طريق من طريقين) · loop (حلقة تكرار) · counter (عدّاد)

**Hook.** Hand him a flowchart of a drinks machine with a mistake in it: after "not enough money" the arrow goes back to the same question for ever. He walks through it with his finger and gets stuck going round. He has found his first infinite loop, on paper.

**Teach.** The five standard symbols and what each one is for. Pseudocode keywords, always in capitals: `START`, `INPUT`, `OUTPUT`, `SET total ← 0`, `IF ... THEN ... ELSE ... ENDIF`, `WHILE ... ENDWHILE`, `END`. A variable is a named box that holds one value. The three building blocks from lesson 5 each have a shape: sequence is boxes in a line, selection is a diamond with two ways out, a loop is an arrow that goes back up. Any algorithm can be written both ways, and exams ask him to turn one into the other.

**Practice.**
1. Name every symbol on a printed flowchart.
2. Pseudocode to flowchart: read a mark, print "pass" or "fail".
3. Flowchart to pseudocode: a cash machine that allows three tries for the PIN.
4. Both ways: add the numbers from 1 to N with a loop and a counter.
5. Both ways: read marks until the user types -1, then print the average.
6. Repair the drinks machine.
7. ⭐ Letters A to F from a mark: a decision inside a decision.

**Homework.** A) The pass or fail algorithm in both forms from blank. B) Both forms for "unlock a phone: three wrong tries lock it for 30 seconds".

**Star when:** he turns pseudocode with one decision and one loop into a correct flowchart, and back again.

### Lesson 11 · Trace, search and sort

**Serves:** Computational Thinking.
**New terms:** trace table (جدول التتبّع: قيم المتغيّرات خطوة بخطوة) · dry run (تنفيذ على الورق بلا حاسوب) · linear search (البحث الخطّي: واحدًا واحدًا) · binary search (البحث الثنائي: نصف ثم نصف) · sorted (مرتَّب) · bubble sort (الترتيب بالفقاعات: تبديل الجارين) · swap (تبديل قيمتين) · pass (جولة كاملة على القائمة) · worst case (أسوأ حالة)

**Hook.** Ten number cards face down. "Find 37." He turns them over one by one; count the turns. Now tell him the cards are in order from small to large and let him try again. He opens the middle card first and needs three or four turns. He has just met two famous algorithms.

**Teach.** A trace table is how a programmer runs code on paper: one column for each variable, one row for each step. Exams ask "what is the output?" and the trace table is how he answers without guessing. Linear search checks every item. Binary search halves the list each time, but only works on a sorted list. Bubble sort: compare two neighbours, swap them if they are in the wrong order, repeat until a full pass makes no swap. Counting steps: in 1000 items linear search may need 1000 looks, binary search needs 10.

**Practice.**
1. Trace table for the pseudocode that adds 1 to 5.
2. Trace a pseudocode with a planted mistake (it stops one step early). He finds the wrong line from the table.
3. Linear search with the cards. Count the looks in the worst case.
4. Binary search with the cards. Count again.
5. Bubble sort six cards. He writes the row of numbers after every pass.
6. ⭐ How many guesses does binary search need for a number from 1 to 1,000,000? (20.)

**Homework.** A) A trace table for a countdown from 5. B) Bubble sort eight playing cards and count the swaps. Then explain to a family member why binary search needs a sorted list.

**Star when:** he completes a trace table for a loop with a decision inside it without a mistake, and shows binary search on the cards.

### Lesson 12 · 🚩 Mock exam: IT Fundamentals

**Serves:** IT Fundamentals.
**New terms:** multiple choice (اختيار من متعدد) · true or false (صح أو خطأ) · define (عرِّف) · compare (قارن) · explain (اشرح) · give an example (اذكر مثالًا) · abbreviation (اختصار) · ROM (ذاكرة للقراءة فقط: تحفظ تعليمات تشغيل الجهاز) · LAN (شبكة محلية: في بيت أو مبنى) · WAN (شبكة واسعة: بين المدن والدول)

**Hook.** Many marks are lost on the question word, not on the subject. Show him one fact asked four ways: "Define RAM", "Compare RAM and storage", "Give an example of an output device", "True or false: RAM keeps data when the power is off". Each needs a different kind of answer.

**Teach.** How to read an English exam question: underline the command word and the topic word, and answer only what was asked. In multiple choice, cross out the two clearly wrong answers first. The abbreviations he must open on sight: CPU, RAM, ROM, OS, USB, IP, DNS, URL, HTTP, HTTPS, LAN, WAN, GB, PDF. Two small new facts: ROM keeps the start-up instructions and is not emptied when the power goes; a LAN is a network in one place and a WAN joins places far apart, the internet being the largest.

**Practice.**
1. Abbreviation race: you say the letters, he says the full words and the Arabic meaning.
2. A paper of 30 multiple choice and true or false questions on lessons 2, 3, 4, 6, 7 and 8. Thirty minutes, no help.
3. Mark it together. Every wrong answer goes on a "weak list" with its lesson number.
4. Five short questions answered in simple English sentences.
5. Twenty minutes of re-teaching on the two weakest topics.

**Boss.** 24 correct out of 30. If he scores less, repeat the lessons on the weak list and sit a second paper.

**English corner (writing).** The definition sentence: "X is a ___ that ___." He writes five: RAM, a server, a browser, malware, an operating system.

**Homework.** A) Rewrite every wrong answer correctly, with one line of why. B) He writes ten exam questions of his own with their answers. Writing questions is the best revision there is.

**Star when:** the boss is passed.

### Lesson 13 · 🚩 Mock exam: Computational Thinking

**Serves:** Computational Thinking.
**New terms:** what is the output (ما الناتج؟) · complete the table (أكمل الجدول) · draw (ارسم) · correct the error (صحّح الخطأ) · step by step (خطوة بخطوة) · convert to binary (حوِّل إلى النظام الثنائي)

**Hook.** Put his tea algorithm from lesson 5 on the table beside what he can do now. The first one was a list of sentences. Today he reads, draws, traces and repairs algorithms.

**Practice.**
1. A paper of six tasks, 45 minutes, no help: name the thinking tool used in four short stories; draw a flowchart from a paragraph; write the pseudocode of a given flowchart; complete a trace table; find and correct the error in an algorithm; convert two numbers to binary and fill one truth table from lesson 4.
2. Mark it together and make the weak list.
3. Redo the weakest task together, slowly, with him holding the pen.

**Boss.** 70 marks out of 100.

**English corner (reading).** Before he solves anything, he reads each of the six questions aloud and says in Arabic what it asks him to do.

**Homework.** A) Redo the two weakest tasks from blank. B) One page that holds all of level 1: the flowchart symbols, the pseudocode keywords, the four tools, the CIA triad, the abbreviations. It is for revision, and making it is the revision.

**Star when:** the boss is passed.
**Show:** his one-page summary of level 1.

---

# Phase 3: HTML

From here on, everything he builds is about his topic. This phase and the next are his Front End Programming 1 course.

**A computer is needed from here.** If he still has none when you reach lesson 14, tell me first. These lessons can be rebuilt around a practice editor inside a lecture, the way lesson 2 was.

Say this once at the start, because his course names use these words: **front end** (الواجهة الأمامية) is everything the visitor sees and touches in the browser: HTML, CSS, JavaScript. **Back end** (الواجهة الخلفية، and his plan calls it البنية التحتية) is what runs on the server where the visitor cannot see: PHP and the database. A **full-stack** developer (مطوّر شامل) does both, and that is what his diploma trains.

### Lesson 14 · The skeleton

**Serves:** Front End Programming 1.
**New terms:** HTML (لغة بناء هيكل الصفحة) · tag (وسم) · element (عنصر) · opening and closing tag (وسم الفتح ووسم الإغلاق) · heading (عنوان) · paragraph (فقرة) · attribute (خاصية داخل الوسم) · comment (تعليق لا يراه الزائر) · source code (الشيفرة المصدرية)

**Hook.** Open his favourite website, right-click, View Page Source. It is all text. Someone typed that. "By lesson 18 you will be able to read most of it."

**Teach.** `<!DOCTYPE html>`, `html`, `head`, `title`, `meta charset`, `body`. Headings `h1` to `h6`, `p`, `strong`, `em`, `br`, comments. Tags open and close like brackets, and they nest. Arabic pages: `lang="ar" dir="rtl"`.

**Practice.**
1. Skeleton speed-run: type the page skeleton three times against a timer. Write his record down; he will beat it all phase.
2. `index.html` in `site`: a heading with his topic and two paragraphs about why he loves it.
3. Make an Arabic copy. Try it with and without `dir="rtl"`.
4. Break it: delete one closing tag and see what the browser does. First entry in the Bug Jar.
5. ⭐ Add a comment that says who wrote the page and when.

**Homework.** A) Write the skeleton on paper from memory and hand in a photo. B) New page `facts.html`: "5 things you did not know about" his topic.

**Star when:** he types a working skeleton from memory in under two minutes.

### Lesson 15 · Lists, links and pictures

**Serves:** Front End Programming 1.
**New terms:** list (قائمة) · ordered and unordered (مرتّبة وغير مرتّبة) · link, hyperlink (رابط) · image (صورة) · source, `src` (مصدر الصورة) · alternative text, `alt` (نص بديل يصف الصورة) · relative path (مسار نسبي: بالنسبة لمكان الملف) · absolute path (مسار مطلق: العنوان كاملًا)

**Hook.** The link race. Open a Wikipedia article about his topic. He must reach a target article ("Saudi Arabia", or "Coffee") by clicking links only. The web is pages joined by links, and he is about to make his own.

**Teach.** `ul`, `ol`, `li`. `a href` to another site, to his own page, to a section with `#id`, and `target="_blank"`. `img src alt width`. Paths: `images/stadium.jpg`, and `../` to go up one folder. Image types: `.jpg` for photos, `.png` for logos.

**Practice.**
1. A top-5 list for his topic (ordered) and a "things I need" list (unordered).
2. Link `index.html` and `facts.html` to each other.
3. Put three of his pictures on the page, each with `alt` text.
4. Broken picture mystery: you secretly break three image paths (wrong folder, wrong spelling, wrong extension). He repairs them.
5. ⭐ Make a picture that is also a link.

**Homework.** A) Rebuild today's top-5 list from blank. B) Add a third page and put the same three links at the top of all three pages. Write `alt` text for three pictures as if describing them to someone who cannot see.

**Star when:** his three pages link to each other and no picture is broken.

### Lesson 16 · Tables and forms

**Serves:** Front End Programming 1.
**New terms:** table (جدول) · row (صف) · column (عمود) · cell (خلية) · form (نموذج) · input (حقل إدخال) · label (تسمية الحقل) · button (زر) · submit (إرسال) · required (إلزامي) · placeholder (نص إرشادي داخل الحقل) · dropdown (قائمة منسدلة)

**Hook.** Two real pages: a league table (or prayer times), and the sign-up page of an app he uses. Together, name every part. "Tables show data. Forms collect it. Every account you ever made went through a form."

**Teach.** Tables: `table`, `tr`, `th`, `td`, `caption`, `colspan`. Forms: `form`, `label` with `for`, `input` types (text, email, password, number, date, checkbox, radio), `select`, `textarea`, `button`, `placeholder`, `required`.

**Practice.**
1. A ranking table for his topic: 5 rows, 4 columns, a header row.
2. His weekly timetable with one merged cell for the break. Save it as `schedule.html`; he will use it for real.
3. Contact form: name, email, message, send.
4. Order form: size (radio), extras (checkboxes), quantity (number), notes. Pizza, coffee, or something from his topic.
5. Try to submit it empty with `required` on. Type a wrong email. The browser checks for him.
6. Click each label. Does the cursor jump into the right box? If not, the `for` is wrong.
7. ⭐ A dropdown with 5 choices and one chosen by default.

**Homework.** A) Rebuild the contact form from blank. B) Design a registration form for a tournament, club or event in his topic: at least 8 fields, every one with a label.

**Star when:** he builds a table with a header row, and a 5-field form where every label works.

### Lesson 17 · Sound, video and pages for everyone

**Serves:** Front End Programming 1.
**New terms:** audio (صوت) · video (فيديو) · controls (أزرار التشغيل والإيقاف) · embed (تضمين محتوى من موقع آخر) · iframe (إطار يعرض صفحة داخل صفحة) · figure and caption (شكل وتعليقه) · HTML entity (رمز خاص يُكتب بكود مثل `&copy;`) · meta tag (وسم معلومات عن الصفحة) · screen reader (قارئ الشاشة: برنامج يقرأ الصفحة للكفيف) · keyboard navigation (التنقّل بلوحة المفاتيح فقط)

**Hook.** He closes his eyes. You read one of his pages the way a screen reader does: "Image. Image. Link: click here. Link: click here." It tells him nothing. Then read a page done properly: "Image: the stadium at night. Link: see the full ranking." Same page, and now a blind visitor can use it.

**Teach.** `<audio controls>` and `<video controls width poster>`, with `.mp3` and `.mp4` files. `<iframe>` to embed a map or a video from another site. `<figure>` and `<figcaption>`. Entities for characters that HTML uses itself: `&lt;`, `&gt;`, `&amp;`, `&copy;`. `<meta name="description">`: the two lines a search engine shows under the title. Four habits of an accessible page: `alt` text that says something, link text that says where it goes, headings in order (`h1`, then `h2`, then `h3`), and a label for every input.

**Practice.**
1. A sound clip with controls.
2. A short video with a poster picture.
3. Embed a map of a place from his topic.
4. Put his three pictures inside `figure` with a caption each.
5. Show a line of HTML code on the page as text, using `&lt;` and `&gt;`.
6. The Tab test: he fills in his contact form with the keyboard only, no mouse. Fix what he cannot reach.
7. ⭐ A `meta` description on every page, and check the heading order.

**Homework.** A) A page with one video and one figure from blank. B) A "media" page on his topic site: one video or sound, one map, three figures. Replace every "click here" link with text that says where it goes.

**Star when:** he embeds a video and a map alone, and his form passes the Tab test.

### Lesson 18 · 🚩 Boss: his site, version 1

**Serves:** Front End Programming 1, Web Application Testing (first taste).
**New terms:** semantic (دلالي: وسم اسمه يشرح معناه) · header (رأس الصفحة) · navigation, `nav` (قائمة التنقّل) · main (المحتوى الرئيسي) · section (قسم) · footer (تذييل الصفحة) · validator (مدقِّق الأخطاء) · accessibility (سهولة الوصول لكل الناس) · search engine (محرّك بحث)

**Hook.** Paste one of his pages into validator.w3.org. Count the errors. The game is to reach zero.

**Teach.** `header`, `nav`, `main`, `section`, `article`, `footer`. Why names matter: a search engine such as Google reads them, a screen reader for a blind visitor reads them, and so does the next programmer. One `h1` per page, and a good `title`.

**Practice.**
1. Wrap his pages in semantic tags.
2. One `nav` with the same links on every page.
3. Validate each page down to 0 errors.
4. **Role swap:** he hides 3 HTML mistakes in a page; you find them while he watches.

**Boss (alone, 20 minutes, blank file).** A page with a nav of 3 links, a heading, a picture, a list and a 3-field form. It must validate with 0 errors.

**English corner (reading).** Open the MDN page for the `<img>` element. He reads only the first paragraph, underlines the words he knows, and tells you in Arabic what he understood. Understanding half is a pass.

**Homework.** A) Finish site version 1: home, facts, schedule or ranking, contact. B) Ask one family member to open it and give one comment. Write it in `notes.md`.

**Star when:** the boss is passed.
**Show:** screenshots of his first four-page site.

---

# Phase 4: CSS, responsive pages and user experience

### Lesson 19 · Paint

**Serves:** Front End Programming 1.
**New terms:** CSS (لغة تنسيق شكل الصفحة) · style (تنسيق) · stylesheet (ملف التنسيقات) · selector (المحدِّد: يختار العنصر) · class (صنف: اسم لمجموعة عناصر) · id (معرّف: اسم لعنصر واحد) · property (خاصية) · value (قيمة) · font (خط)

**Hook.** Before the lesson, write two stylesheets for his own site: one dark and one in his topic's colours. In front of him, change one word in the `link` tag. His plain page transforms twice. "Same HTML. CSS is the paint."

**Teach.** Linking a stylesheet. A rule is selector, property, value. Selectors: tag, class, id. `color`, `background`, `font-family`, `font-size`, `text-align`. Colours as names, as hex and as `rgb()`, and here the 0 to 255 from lesson 4 returns. Editing live in DevTools.

**Practice.**
1. Create `style.css` and link it to every page.
2. Pick 3 colours from a picture of his topic with a colour picker and use only those.
3. Style the headings, the paragraphs and the nav links.
4. Class drill: two paragraphs with the same class, one with an extra id. Style only that one.
5. ⭐ A second file `night.css`; switch between the two by changing one line.

**Homework.** A) From blank: a page with a heading and paragraph, styled with a class. B) Choose his final palette of 3 colours (coolors.co helps) and apply it to all pages.

**Star when:** he styles one specific element using a class, alone.

### Lesson 20 · Everything is a box

**Serves:** Front End Programming 1.
**New terms:** box model (نموذج الصندوق) · content (المحتوى) · padding (الحشوة: المسافة داخل الصندوق) · border (الحدّ، الإطار) · margin (الهامش: المسافة خارج الصندوق) · width and height (العرض والارتفاع) · pixel (بكسل: نقطة على الشاشة) · shadow (ظلّ)

**Hook.** A gift box. The gift is the content, the bubble wrap is padding, the cardboard is the border, the space between boxes on the shelf is margin. Bring a real box if you can.

**Teach.** `width`, `height`, `padding`, `border`, `margin`, `border-radius`, `box-shadow`, `box-sizing: border-box`. Block and inline elements, and `div` and `span` as plain boxes. The box diagram in DevTools.

**Practice.**
1. Three boxes, 200px wide, with padding and border. Measure the real width in DevTools. Why is it not 200? Fix it with `box-sizing`.
2. A card for his topic: picture, name, two lines, rounded corners, shadow.
3. Turn a square picture into a circle with `border-radius: 50%`.
4. ⭐ Outline every element with `* { outline: 1px solid red; }` and see that the whole page is boxes.

**Homework.** A) Rebuild the card from blank. B) His own business card in HTML and CSS: name, "Web Developer in training", university, a circle photo or initials.

**Star when:** he can point at any gap on a page and say whether it is padding or margin.

### Lesson 21 · Flexbox, a real navbar and cards

**Serves:** Front End Programming 1.
**New terms:** layout (تخطيط الصفحة) · flexbox (الصندوق المرن: طريقة ترتيب العناصر) · container (الحاوية) · align (محاذاة) · center (توسيط) · gap (فجوة) · hover (مرور المؤشر فوق العنصر) · transition (انتقال ناعم) · grid (شبكة)

**Hook.** Fifteen minutes of Flexbox Froggy (flexboxfroggy.com), levels 1 to 10. He moves frogs onto lily pads with real CSS. No explanation first; let him discover it. Then put a screenshot of a professional site's top bar beside his plain list of links: "In one hour yours looks like theirs."

**Teach.** `display: flex`, `justify-content`, `align-items`, `gap`, `flex-direction`, `flex-wrap`. Turning a list into a navbar. `:hover` and `transition`. Styling links and buttons, `cursor: pointer`.

**Practice.**
1. Centre one box exactly in the middle of the screen.
2. A header with the logo on one side and the links on the other (`space-between`).
3. Navbar: horizontal, coloured, with a hover effect, on every page of his site.
4. Three of his cards in a row with equal gaps, lifting slightly on hover.
5. ⭐ The same three cards with CSS Grid: `display: grid; grid-template-columns: repeat(3, 1fr);`. Two tools for the same job; his course may use either.

**Homework.** A) From blank: centre a box in the page. B) Froggy up to level 20 and hand in the screenshot. Add a "top 3" section to his home page using the cards.

**Star when:** he centres a box in both directions from memory, and his site has the same working navbar on every page.

### Lesson 22 · Pin it in place: position and states

**Serves:** Front End Programming 1.
**New terms:** position (موضع العنصر) · relative (نسبي: يتحرّك من مكانه الأصلي) · absolute (مطلق: يتموضع داخل أقرب أب له موضع) · fixed (ثابت على الشاشة مهما مرّرت) · sticky (لاصق: يثبت عند الوصول إليه بالتمرير) · z-index (ترتيب الطبقات: مَن فوق مَن) · overflow (ما يزيد عن حجم الصندوق) · pseudo-class (حالة خاصة للعنصر مثل `:hover`) · pseudo-element (جزء وهمي من العنصر مثل `::before`) · specificity (الأولوية: أيّ قاعدة تفوز) · inheritance in CSS (الوراثة: الابن يأخذ تنسيق أبيه)

**Hook.** Open a shop site. Point at three things: the "NEW" badge on the corner of a product, the top bar that stays while he scrolls, and the chat button fixed in the bottom corner. "Flexbox arranges things in a row. Position pins one thing exactly where you want it."

**Teach.** `position: relative` with `top` and `left`. `absolute` inside a `relative` parent: this pair is the whole trick. `fixed`. `sticky`. `z-index` when things overlap. `overflow: hidden` and `auto`. States and parts: `:hover`, `:focus`, `:first-child`, `:nth-child(even)`, `::before`, `::after`. Selecting inside something: `nav a`, `ul > li`. When two rules fight: an id beats a class, a class beats a tag, and between equals the later one wins. Some properties pass down from parent to child (colour, font); most do not (border, margin).

**Practice.**
1. A badge on the top corner of one of his cards.
2. Make his navbar sticky.
3. A "back to top" button fixed in the bottom corner.
4. Stripe his ranking table with `:nth-child(even)`.
5. A clear outline on the field he is typing in, with `:focus`.
6. Five pairs of rules: he bets which colour wins, then checks in the browser.
7. ⭐ A large picture with a heading on top of it and a dark layer between them, made with `::before`.

**Homework.** A) The badge from blank. B) A top section for his home page with text over a picture, and the sticky navbar on every page.

**Star when:** he pins an element to a corner of its parent alone, and predicts which of two rules wins.

### Lesson 23 · Grid: rows and columns together

**Serves:** Front End Programming 1.
**New terms:** grid container (حاوية الشبكة) · track (مسار: صف أو عمود في الشبكة) · fraction, `fr` (جزء من المساحة المتاحة) · span (امتداد العنصر على أكثر من خانة) · grid area (منطقة لها اسم في الشبكة) · gallery (معرض صور) · CSS variable (متغيّر CSS: قيمة لها اسم تُستخدم مرات) · unit (وحدة قياس مثل `px` و`%` و`rem`)

**Hook.** Fifteen minutes of Grid Garden (cssgridgarden.com). Then the front page of a newspaper: one big story, a column of small ones, a strip along the bottom. "Flexbox thinks in one line. Grid thinks in rows and columns at once."

**Teach.** `display: grid`. `grid-template-columns: 1fr 2fr` and `repeat(3, 1fr)`. `gap`. `grid-column: span 2`. A whole page with names: `grid-template-areas` for header, sidebar, main and footer. A gallery that fits any screen with no media query: `repeat(auto-fit, minmax(200px, 1fr))`. When to use which: flexbox for a row of things, grid for a page or a gallery. CSS variables: `:root { --main: #0a5; }` and `color: var(--main)`. Units: `px` is fixed, `%` is of the parent, `rem` follows the text size, `vw` and `vh` follow the screen.

**Practice.**
1. A gallery of six pictures in three columns.
2. One picture spans two columns.
3. A page layout with named areas: header, sidebar, main, footer.
4. The `auto-fit` gallery. Drag the window narrower and watch the columns drop.
5. Move the three colours of his palette into variables. Change one value and the whole site changes.
6. ⭐ Rebuild his night theme by changing the variables only.

**Homework.** A) A three-column grid from blank. B) A gallery page on his topic site, and Grid Garden up to level 20.

**Star when:** he builds the header, sidebar, main, footer layout with grid alone, and can say when he would choose flexbox instead.

### Lesson 24 · Any screen, and why design matters

**Serves:** Front End Programming 1, User Experience Foundations.
**New terms:** responsive (متجاوب: يتكيّف مع حجم الشاشة) · viewport (نافذة العرض) · media query (استعلام الوسائط: قاعدة لحجم شاشة معيّن) · breakpoint (نقطة التحوّل) · user experience, UX (تجربة المستخدم: شعور الزائر وسهولة الاستخدام) · user interface, UI (واجهة المستخدم: ما يراه ويضغطه) · contrast (التباين بين لون النص والخلفية) · usability (سهولة الاستخدام)

**Hook.** Open his site in DevTools device mode at phone width. It breaks. "More than half of visitors come from a phone. Today we fix it." Then show one ugly, confusing page you prepared with five design sins (tiny text, grey on grey, tiny buttons, no spacing, five fonts). He finds them.

**Teach.** The viewport meta tag. `@media (max-width: 600px)`. `max-width`, `%`, `rem`. `img { max-width: 100%; }`. UX basics: contrast, spacing, one or two fonts, buttons a thumb can hit, the most important thing first, and telling the visitor what happened after every click.

**Practice.**
1. Below 600px: cards stack in one column.
2. Below 600px: the navbar stacks or shrinks.
3. Pictures never overflow the screen.
4. Fix the ugly page's five sins.
5. ⭐ A third layout for tablets.

**Homework.** A) From blank: three boxes in a row that stack on a phone. B) UX review of an app he uses daily: three things it does well and one thing he would change, with screenshots.

**Star when:** his site works at 360px and at 1280px.

### Lesson 25 · 🚩 Boss: the client brief

**Serves:** Applied Project, Intro to Software Engineering, UX Foundations, English Communication Skills.
**New terms:** client (العميل: صاحب الطلب) · requirement (متطلَّب: ما يجب أن يفعله الموقع) · brief (ملخّص الطلب) · wireframe (مخطط هيكلي: رسم بسيط للصفحة قبل بنائها) · prototype (نموذج أولي) · deadline (موعد التسليم) · feedback (ملاحظات)

**Hook.** Role-play. You are a client, for example a café owner in Unaizah. Hand him a printed brief: "I need one page: big photo and name at the top, three things we sell, opening hours, a contact form. My colours are brown and cream. Most customers use phones." He may ask you questions like a real developer.

**Teach.** This is how real work starts, and it is the first step of software engineering: understand the requirements before building. He writes the requirements as a numbered list and you sign it. Then a wireframe on paper: boxes and labels only, no colours. Only then, code.

**Practice.** He asks, lists the requirements, draws the wireframe, then builds. You answer only as the client. At the end, check each requirement off together.

**Boss (alone).** The page matches every requirement, works at 360px and 1280px, and a three-column row becomes one column on a phone.

**English corner (writing).** He writes a three-line email to the client in English: "Hello, your page is ready. Here is the link. Please tell me your feedback." You fix it together. This is a real developer email.

**Homework.** A) Finish and polish the client page. B) Restyle his own topic site to the same standard. Show it to someone on their phone and note their reaction.

**Star when:** the boss is passed.
**Show:** his site, styled, on a phone.

---

# Phase 5: JavaScript

The longest phase: this is his Programming and Coding course, and where he learns to program. Go slowly, and expect lessons 31 to 35 to need repeats.

Say once: a **programming language** (لغة برمجة) gives the computer orders. HTML and CSS describe a page; JavaScript makes it do things. Whatever language his teacher uses, the ideas in this phase are the same ones: variables, conditions, loops, functions.

### Lesson 26 · Talk to the machine

**Serves:** Programming and Coding.
**New terms:** program (برنامج) · code (شيفرة، كود) · console (وحدة التحكم: نافذة الأوامر والرسائل) · variable (متغيّر: صندوق له اسم يحفظ قيمة) · value (قيمة) · constant (ثابت: لا تتغيّر قيمته) · data type (نوع البيانات) · string (نص) · number (رقم) · boolean (قيمة منطقية: صح أو خطأ)

**Hook.** Open any website, press F12, Console. He types `alert("Mazen was here")`, then `document.body.style.background = "gold"`. The page obeys him.

**Teach.** The console. `console.log`. `let` and `const`. Naming rules. Strings, numbers, booleans. `typeof`. Comments. Linking a `.js` file with `<script src>`.

**Practice.**
1. Variables for his name, age, city and topic. Print each.
2. Join them into one sentence with `+`.
3. Predict `typeof` for six values, then check.
4. The swap puzzle: two variables hold two drinks. Swap them. (He needs a third cup.)
5. ⭐ Change a `const` and read the error. Translate it together. Bug Jar.

**Homework.** A) Redo the swap from blank. B) A "player card" in the console: six variables about a person or thing from his topic, printed as three sentences.

**Star when:** he declares, changes and prints a variable alone.

### Lesson 27 · The calculator that never gets tired

**Serves:** Programming and Coding.
**New terms:** operator (عامل: رمز العملية مثل + و -) · expression (تعبير: عملية لها ناتج) · remainder (باقي القسمة) · input (إدخال: ما يكتبه المستخدم) · output (إخراج: ما يظهر له) · convert (تحويل النوع) · template string (نص فيه متغيّرات)

**Hook.** A betting quiz. Before running each line he bets what comes out: `"5" + 3`, `"5" - 3`, `10 / 3`, `10 % 3`, `0.1 + 0.2`. Keep score. He will lose some, and that is the lesson: the computer is exact, not sensible.

**Teach.** `+ - * / %`. Order of operations and brackets. Template strings with backticks. `prompt()` and `Number()`: input always arrives as text.

**Practice.**
1. Bill splitter: total and number of friends in, each share out.
2. Celsius to Fahrenheit. Test 0, 37, 100.
3. His age in days and in hours.
4. Remainders: print `n % 2` for several numbers. What pattern does he see?
5. ⭐ Minutes to "H hours and M minutes" using `/`, `%` and `Math.floor`.

**Homework.** A) Redo the bill splitter from blank. B) Trip calculator: distance, the car's fuel use per 100 km and the fuel price in; the cost of the trip out. Use a real trip he makes.

**Star when:** he writes a small calculation with a template-string answer alone.

### Lesson 28 · Text and types

**Serves:** Programming and Coding.
**New terms:** method (دالة تابعة لقيمة، تُكتب بعد نقطة) · character (حرف أو رمز واحد) · uppercase and lowercase (أحرف كبيرة وأحرف صغيرة) · substring (جزء من النص) · type conversion (تحويل نوع القيمة) · NaN (ليس رقمًا: ناتج عملية حسابية فاشلة) · undefined (غير معرَّف: متغيّر بلا قيمة) · null (فارغ عن قصد) · truthy and falsy (قيم تُعامَل كصح أو كخطأ) · rounding (التقريب)

**Hook.** The betting quiz is back. `"10" > "9"`, `"abc".length`, `Number("12px")`, `"5" * "2"`, `typeof null`. In lesson 27 he lost bets. Today he learns the rules behind them, so next time he wins.

**Teach.** Text has tools, called methods, written after a dot: `.length`, `[0]`, `.toUpperCase()`, `.toLowerCase()`, `.trim()`, `.includes()`, `.indexOf()`, `.slice()`, `.replace()`, `.split()`. Changing type: `Number()`, `parseInt()`, `parseFloat()`, `String()`, `.toFixed(2)`. When a conversion fails he gets `NaN`, and he tests for it with `isNaN()`. `undefined` means nobody gave a value; `null` means "empty on purpose". The `Math` tools: `round`, `floor`, `ceil`, `max`, `min`, `random`. Six values count as false in an `if`: `false`, `0`, `""`, `null`, `undefined`, `NaN`.

**Practice.**
1. Initials from a full name.
2. Username maker: lower case, no spaces, at most 12 characters.
3. Count the letters of a sentence without its spaces.
4. A price typed as `"12.5"` plus 15% tax, shown with two decimals.
5. Replace a word in a sentence with stars.
6. Safe input: ask for a number; if the answer is not a number, say so politely.
7. ⭐ Roll two dice with `Math.floor(Math.random() * 6) + 1` and print the sum.

**Homework.** A) The username maker from blank. B) A nickname generator for his topic: it takes a name and returns a new one built from its parts.

**Star when:** he cleans a messy text input and turns it into a number safely, alone.

### Lesson 29 · Decisions

**Serves:** Programming and Coding, Computational Thinking.
**New terms:** condition (شرط) · comparison (مقارنة) · true (صحيح) · false (خاطئ) · if (إذا) · else (وإلّا) · equal (يساوي) · block (كتلة: الأسطر بين القوسين { })

**Hook.** The gate. You are a stadium gate with secret rules (for example: has a ticket AND is over 12, OR is with an adult). He sends imaginary people and you say "enter" or "stop". He works out your rule, then writes it as code. The AND and OR from lesson 4 are back.

**Teach.** `if`, `else if`, `else`. `> < >= <= === !==`. `&&`, `||`, `!`. Why `=` and `===` are different things.

**Practice.**
1. The gate rule as code.
2. Grade calculator: 90+ A, 80+ B, 70+ C, 60+ D, else F. Test with 100, 90, 89, 60, 59, 0.
3. Ticket price by age: child, adult, senior.
4. Largest of three numbers, from his lesson 5 flowchart. Test with ties.
5. ⭐ Password check: too short, acceptable or strong, by length.

**Homework.** A) Grade calculator from blank. B) "Should I go out tonight?": three inputs (weather, homework done, money) and an answer with a reason.

**Star when:** he writes a three-way decision with correct test values alone.

### Lesson 30 · 🚩 Boss: the crime scene

**Serves:** Programming and Coding, Web Application Testing.
**New terms:** bug (علّة: خطأ في البرنامج) · debugging (تصحيح الأخطاء) · error message (رسالة الخطأ) · syntax error (خطأ في الكتابة) · logic error (خطأ منطقي: يعمل لكن الناتج غلط) · test case (حالة اختبار: قيمة تجرّبها ونتيجة تتوقّعها) · expected result (النتيجة المتوقعة)

**Hook.** Give him a file with five planted bugs and tell him it is a crime scene. The red messages in the console are the witnesses: each gives a file name and a line number. He reads each aloud and translates it before touching anything.

**Teach.** Reading an error: type, message, line. The usual suspects: a missing quote or bracket, a misspelled name, `=` where `===` was meant. `console.log` as a torch. Testing: a test case is an input plus the result you expect; good testers pick the edges (59 and 60, not 75). `switch` for many fixed choices.

**Practice.**
1. Solve the five-bug crime scene. Each goes in the Bug Jar.
2. Day name from a number 1 to 7 with `switch`.
3. Write a test table for the grade calculator: input, expected, actual, pass or fail.
4. Mini project: a text adventure with `prompt` and `if`. A desert night journey: "You see two paths. Type left or right." Three decisions and two endings in class.
5. **Role swap:** he writes one short program with a hidden bug for you. Solve it aloud and let him watch you get stuck and recover.

**Boss (alone, 30 minutes, blank file).** The grade calculator and a leap-year check (divisible by 4, except centuries, unless divisible by 400), each with four test cases. Years: 1900, 2000, 2024, 2023.

**English corner (reading).** Three real console errors: `Uncaught ReferenceError: x is not defined`, `Uncaught SyntaxError: Unexpected token`, `Uncaught TypeError: Cannot read properties of undefined`. He translates each and says where he would look.

**Homework.** A) Leap year from blank. B) Grow the adventure to at least four decisions, three endings and one secret ending. Let a family member play. Which ending did they reach?

**Star when:** the boss is passed.
**Show:** his adventure game.

### Lesson 31 · Loops

**Serves:** Programming and Coding, Computational Thinking.
**New terms:** loop (حلقة تكرار) · iteration (دورة واحدة من الحلقة) · counter (عدّاد) · increment (زيادة بواحد) · infinite loop (حلقة لا تنتهي) · nested (متداخل: حلقة داخل حلقة)

**Hook.** "Write 'I will not be late' one hundred times." Let him start typing lines. Stop him after five. Three lines of code do the hundred. Laziness is a programmer's virtue.

**Teach.** `for`: start, condition, step. `while`. `i++`. `break`. The infinite loop, and how to escape (close the tab).

**Practice.**
1. Count 1 to 10. Then 10 down to 1, then print "Launch!", from his lesson 5 pseudocode.
2. The sum of 1 to 100. (5050.)
3. The multiplication table of any number.
4. FizzBuzz for 1 to 30.
5. ⭐ A staircase of stars using `"*".repeat(i)`.

**Homework.** A) FizzBuzz from blank. B) Print the 12-times table of his age, and a star pyramid 7 rows high.

**Star when:** he writes a counting loop with a condition inside it alone.

### Lesson 32 · Functions: build your own tools

**Serves:** Programming and Coding, Advanced Programming and Coding.
**New terms:** function (دالة: مجموعة أوامر لها اسم) · call (استدعاء الدالة) · parameter (معامل: ما تستقبله الدالة) · argument (القيمة التي ترسلها عند الاستدعاء) · return (إرجاع الناتج) · scope (النطاق: أين يُرى المتغيّر) · reuse (إعادة الاستخدام)

**Hook.** The juicer. Fruit goes in, juice comes out, and nobody needs to know what happens inside. Draw three machines with an input and an output and have him name them.

**Teach.** Declaring a function. Parameters. `return` is not the same as `console.log`. Calling it many times. A variable made inside a function lives only there. Do not repeat yourself.

**Practice.**
1. `greet(name)`, `isEven(n)`, `toFahrenheit(c)`.
2. Turn last lesson into `sumTo(n)`, `table(n)`, `fizzBuzz(max)`.
3. Machine orders: you describe a machine in words ("takes a price and a discount percent, gives the new price"); he builds it.
4. ⭐ A function that calls another function.

**Homework.** A) `isEven` and `sumTo` from blank. B) `toolbox.js`: five functions of his own that are useful in real life, each tested with two values.

**Star when:** he writes a function with a parameter and a `return` and uses its result.

### Lesson 33 · Scope and smarter choices

**Serves:** Programming and Coding, Advanced Programming and Coding.
**New terms:** global (عامّ: يُرى في كل مكان) · local (محلّي: يُرى داخل دالته فقط) · block scope (نطاق الكتلة: داخل القوسين { } فقط) · switch (اختيار من حالات ثابتة) · case (حالة) · default (الحالة الافتراضية: حين لا يطابق شيء) · ternary (شرط مختصر في سطر واحد) · break and continue (اخرج من الحلقة، وتخطَّ هذه الدورة) · default parameter (قيمة افتراضية للمعامل) · hoisting (الرفع: JavaScript يقرأ التعريفات قبل التنفيذ)

**Hook.** A house. What is said in the living room everyone hears; what is said in a bedroom stays there. Show two functions that each have their own `let score`. They never collide. Then three "what does this print?" puzzles. He bets first.

**Teach.** Scope from lesson 32, now complete. A variable made outside everything is global. Made inside a function it is local. Made with `let` or `const` inside `{ }` it lives only in that block. Old code and exam questions use `var`, which ignores blocks; he should read it and not write it. `switch` properly: `case`, `break`, `default`, and several cases sharing one answer. The ternary: `age >= 18 ? "adult" : "child"`. Loops inside loops. `break` leaves the loop, `continue` skips one turn. `do ... while` runs at least once. A parameter can have a default: `function greet(name = "friend")`.

**Practice.**
1. Five scope bets.
2. Fix a bug where a variable was made inside an `if` block and used outside it.
3. Month number to season with `switch`, three months sharing each answer.
4. Rewrite three small `if` and `else` pairs as ternaries.
5. A 9 by 9 multiplication grid with a loop inside a loop.
6. Count 1 to 20, skip the multiples of 3 with `continue`, stop at 17 with `break`.
7. ⭐ A menu with `do ... while` that keeps asking until he types "exit".

**Homework.** A) The season `switch` from blank. B) Cinema seats: rows and seat numbers printed with nested loops, with one row marked VIP.

**Star when:** he predicts the output of a scope puzzle, and writes a `switch` with a `default` alone.

### Lesson 34 · Arrays: many things, one name

**Serves:** Programming and Coding, Advanced Programming and Coding.
**New terms:** array (مصفوفة: قائمة قيم مرتّبة) · item, element (عنصر في القائمة) · index (الفهرس: رقم مكان العنصر ويبدأ من صفر) · length (الطول: عدد العناصر) · push (إضافة في الآخر) · pop (حذف الأخير) · random (عشوائي)

**Hook.** Ask for his top five (players, cars, games) fast. Write them on the board in a row and number them from 0. "You just made an array. And yes, computers start counting at zero."

**Teach.** `[]`. Index. `length`. `push`, `pop`. `for...of`. `includes`. A random item with `Math.floor(Math.random() * arr.length)`.

**Practice.**
1. Print his top five as a numbered list starting from 1.
2. `max(arr)`, `average(arr)`, `countEven(arr)`.
3. "What do we eat tonight?": an array of meals and a random pick.
4. A shopping list: add three, remove the last, print what is left.
5. ⭐ Is a given name in the list or not?

**Homework.** A) `average(arr)` from blank. B) An advice machine: seven lines of advice in an array; each run prints one at random. Stretch: never the same one twice in a row.

**Star when:** he loops over an array and computes something from it alone.

### Lesson 35 · Objects: cards with details

**Serves:** Programming and Coding, Advanced Programming and Coding.
**New terms:** object (كائن: شيء واحد له عدة خصائص) · property (خاصية) · key (المفتاح: اسم الخاصية) · value (قيمتها) · filter (تصفية: اختيار ما يطابق شرطًا) · data structure (بنية بيانات: طريقة تنظيم البيانات)

**Hook.** His ID card, or a football card. One thing with many labelled details. Write one on paper as `name: ..., age: ..., position: ...`. That is an object.

**Teach.** `{ }`. Reading with a dot. Changing a property. Arrays of objects. Looping and filtering with `if`. Arrays and objects together are how almost all real data is organised.

**Practice.**
1. One object from his topic with five properties. Print a sentence from it.
2. Five students `{ name, score }`: print all, print those who passed, print the average.
3. Find the top scorer.
4. Card battle: two cards, compare one stat, print the winner.
5. ⭐ Add a new property to every object in the array with a loop.

**Homework.** A) The five-students task from blank. B) A "league" of six objects from his topic. Print the best one and how many are above average.

**Star when:** he loops over an array of objects and filters it alone.

### Lesson 36 · When things go wrong: errors on purpose

**Serves:** Programming and Coding, Advanced Programming and Coding.
**New terms:** runtime error (خطأ وقت التشغيل) · exception (استثناء: خطأ أثناء التشغيل) · crash (توقّف البرنامج فجأة) · try (حاوِل) · catch (التقط الخطأ) · throw (ارمِ خطأً عن قصد) · finally (في النهاية، في كل الأحوال) · handle (معالجة الخطأ بدل التوقّف) · debugger (المنقِّح: أداة توقف الكود سطرًا سطرًا) · pause point (نقطة توقّف تضعها في المنقِّح)

**Hook.** A program of twelve lines that dies on line 3. The nine lines after it never run. Then the same program with a net under it: it says "sorry, that did not work" and carries on. A circus performer does not plan to fall, and still has a net.

**Teach.** Three kinds of error, from lesson 30: syntax, runtime, logic. Today is about runtime errors. `try { } catch (error) { } finally { }`. `error.name` and `error.message`. He can raise his own error when a function is given nonsense: `throw new Error("Cannot divide by zero")`. The rule: a function that cannot do its job should say so loudly, not return a wrong answer quietly. The debugger in the Sources tab of DevTools: set a pause point, step one line at a time, and watch the variables. It is his trace table from lesson 11, done by the machine.

**Practice.**
1. Crash a program, then catch the same error and carry on.
2. `divide(a, b)` throws when `b` is zero. The caller catches it and prints a kind message.
3. `average(arr)` throws for an empty array.
4. Ask for his age. Throw if it is not a number or is negative, and ask again until it is valid.
5. Pause his FizzBuzz inside the loop and watch `i` change line by line.
6. ⭐ A `finally` that prints "done" whether the code worked or failed.

**Homework.** A) `divide` with `throw` and `catch` from blank. B) Add input checks with `throw` to three functions in his `toolbox.js`. Three new Bug Jar entries from errors he caused on purpose.

**Star when:** he writes a function that throws on bad input, and code that catches it and carries on.

### Lesson 37 · JavaScript meets the page

**Serves:** Front End Programming 2.
**New terms:** DOM (شجرة عناصر الصفحة كما يراها JavaScript) · event (حدث: مثل نقرة أو كتابة) · event listener (مستمع الحدث: كود ينتظر الحدث) · click (نقرة) · validation (التحقّق من صحة المدخلات) · interactive (تفاعلي) · dark mode (الوضع الليلي)

**Hook.** Remember the fake headline from lesson 3? Do it with code: `document.querySelector("h1").textContent = "..."`. Then put a button on his own site that does it. JavaScript just left the console.

**Teach.** `querySelector`, `getElementById`. `textContent`. `classList.toggle`. `addEventListener("click", ...)`. Reading `input.value`. Checking a form before it is sent, and showing the error on the page, not in an `alert`.

**Practice.**
1. Click counter: a number and a button.
2. Greeter: type a name, press the button, see "Hello, name".
3. **Dark mode switch** for his site with `classList.toggle` and his `night` colours.
4. Validate his contact form: empty name or a message under 10 characters shows a red message under the field and stops the send.
5. ⭐ A button that picks a random background colour from an array.

**Homework.** A) Click counter from a blank HTML file. B) Add the dark mode switch and a "like" counter to his topic site.

**Star when:** he connects a button to a change on the page alone.

### Lesson 38 · Events and forms in depth

**Serves:** Front End Programming 2.
**New terms:** event object (كائن الحدث: معلومات عمّا حصل) · target (الهدف: العنصر الذي وقع عليه الحدث) · keyboard event (حدث لوحة المفاتيح) · submit event (حدث إرسال النموذج) · prevent default (منع تصرّف المتصفح المعتاد) · bubbling (صعود الحدث من الابن إلى الأب) · delegation (التفويض: مستمع واحد على الأب يخدم كل الأبناء) · create element (إنشاء عنصر جديد بالكود) · regular expression (تعبير نمطي: قالب لفحص شكل النص) · live validation (تحقّق أثناء الكتابة) · timer (مؤقّت)

**Hook.** The sign-up page of a real site. As he types a password, the rules turn green one by one: eight characters, one number, one capital. "Today you build that."

**Teach.** More events: `input`, `change`, `keydown`, `submit`, `focus`, `blur`, `mouseover`. Every listener receives an event object: `event.target` is the element, `event.key` is the key. `event.preventDefault()` stops a form from sending until he says so. Building elements with code: `document.createElement`, `append`, `remove`. An event climbs from a child to its parents, so one listener on a list can serve every item in it, even items added later. A simple pattern test for an email: `/^\S+@\S+\.\S+$/.test(text)`. Timers: `setTimeout` once, `setInterval` again and again.

**Practice.**
1. A character counter under a text box (0/200) that turns red near the limit.
2. Live password strength: length, a number, a capital letter.
3. Full validation on submit with `preventDefault`: every error is shown under its own field, and the form is sent only when all pass.
4. To-do list: a delete button on every item, with one listener on the list.
5. Keyboard: Enter adds the item, Escape clears the box.
6. A live clock with `setInterval`.
7. ⭐ A stopwatch with start, stop and reset.

**Homework.** A) The character counter from blank. B) Live validation for every field of his tournament registration form from lesson 16.

**Star when:** he validates a form on submit, shows every error in the page, and sends it only when all checks pass.

### Lesson 39 · 🚩 Boss: guess the number

**Serves:** Programming and Coding, Front End Programming 2, Applied Project.
**New terms:** game logic (منطق اللعبة) · attempt (محاولة) · state (الحالة: ما يتذكّره البرنامج الآن) · reset (إعادة الضبط) · user (المستخدم)

**Hook.** Play it aloud first. You think of a number from 1 to 100 and answer "higher" or "lower". Then swap. Ask how few guesses he can guarantee. Let him discover that halving every time needs at most seven. He has just found a famous algorithm (binary search, البحث الثنائي).

**Practice.**
1. To-do list: an input and an Add button; each click adds an item; empty input is refused.
2. Guess the number: the program picks 1 to 100, says higher or lower on the page, counts attempts, announces the win.

**Boss (alone, blank files).** FizzBuzz as a function. The click counter.

**English corner (listening).** A short English video about JavaScript with subtitles on (5 minutes, any beginner channel, slowed to 0.75 if needed). He writes down five words he recognised from his dictionary.

**Homework.** A) To-do list from blank. B) Add "attempts left" and "Play again" to the game. Let two people play and record their scores.

**Star when:** the boss is passed.
**Show:** his game, sent to family to play.

---

# Phase 6: Modern JavaScript and classes

Three lessons for his Advanced Programming and Coding course. They build on functions, arrays and objects from lessons 32 to 35.

### Lesson 40 · Modern JavaScript: short and sharp

**Serves:** Advanced Programming and Coding.
**New terms:** arrow function (دالة سهمية: كتابة مختصرة للدالة) · callback (دالة تُرسَل إلى دالة أخرى لتستدعيها) · map (تحويل كل عنصر إلى عنصر جديد) · reduce (اختزال القائمة إلى قيمة واحدة) · find (إيجاد أول عنصر يطابق) · chaining (السلسلة: استدعاءات متتابعة بالنقطة) · destructuring (تفكيك البنية: سحب القيم إلى متغيّرات) · spread (النشر: فرد عناصر المصفوفة) · module (وحدة: ملف كود يستورده ملف آخر) · import and export (استيراد وتصدير)

**Hook.** His "students who passed" loop from lesson 35 is six lines. Write it beside one line: `students.filter(s => s.score >= 60)`. Same result. Give him a sheet with the old way on the left and an empty right column, and fill it together through the lesson.

**Teach.** An arrow function is a shorter way to write a function: `const double = n => n * 2`. A callback is a function handed to another function. The array tools that take a callback: `forEach`, `map`, `filter`, `find`, `some`, `every`, `reduce`, and `sort` with a compare function. Chaining them with dots. Pulling values out: `const { name, score } = student` and `const [first, second] = list`. Spreading: `[...a, ...b]`. Modules: `export` in one file, `import` in another, with `<script type="module">`, opened through Live Server.

**Practice.**
1. Rewrite three functions from his `toolbox.js` as arrows.
2. `map`: a list of names in capitals.
3. `filter` the students who passed, then chain `map` to get only their names.
4. `reduce`: the total of the scores, then the average.
5. Sort his league by score, highest first.
6. Destructure one player card into three variables.
7. ⭐ Turn `toolbox.js` into a module and import two functions from it.

**Homework.** A) The `filter` and `map` chain from blank. B) For his league of six objects: the top three names and the average, each in one line. Finish the old way and new way sheet with five rows.

**Star when:** he chains `filter` and `map` on an array of objects alone, and explains what a callback is.

### Lesson 41 · Classes: one drawing, many objects

**Serves:** Advanced Programming and Coding.
**New terms:** OOP (البرمجة كائنية التوجّه) · blueprint (المخطط الذي يُبنى منه) · instance (نسخة: كائن مصنوع من الصنف) · constructor (الباني: يجهّز الكائن عند إنشائه) · this (هذا الكائن نفسه) · new (أمر إنشاء كائن جديد) · static (تابع للصنف نفسه لا لكائن معيّن) · getter and setter (قارئ الخاصية وكاتبها)

**Hook.** An architect draws one plan and a builder makes twenty houses from it. Each house has its own colour and its own owner, but all have the same rooms. In lesson 35 he wrote six league objects by hand and typed the same keys six times. A class writes the shape once.

**Teach.** `class Player { constructor(name, team) { this.name = name; ... } }`. `new Player("...", "...")` makes one object, called an instance. `this` means "the object I am inside". Functions inside a class are its methods. An array of instances works with every tool from lesson 40. `static` belongs to the class itself. `get` and `set` make a method look like a property. This way of programming, building a program from objects that hold their own data and actions, is object-oriented programming.

**Practice.**
1. A `Player` class with name, team and goals.
2. A method `score()` that adds a goal, and `card()` that returns a sentence.
3. Six players in an array. Find the top scorer with the tools from lesson 40.
4. A `BankAccount` with `deposit` and `withdraw`. Taking out more than the balance throws an error, as in lesson 36.
5. A getter that returns "name (team)".
6. ⭐ A static counter of how many players were created.

**Homework.** A) The `Player` class from blank. B) A class for his topic with three properties and two methods. Make five objects and show them on a page as cards.

**Star when:** he makes two objects from one class and calls a method on each, alone.

### Lesson 42 · Families of classes: inheritance and encapsulation

**Serves:** Advanced Programming and Coding.
**New terms:** inheritance (الوراثة: صنف يأخذ صفات صنف آخر) · parent class and child class (الصنف الأب والصنف الابن) · extends (يرث من) · super (استدعاء الصنف الأب) · override (إعادة تعريف دالة الأب في الابن) · polymorphism (تعدّد الأشكال: الأمر نفسه يتصرّف حسب الكائن) · encapsulation (التغليف: إخفاء التفاصيل الداخلية) · private (خاص: لا يُرى من خارج الصنف) · public (عام: يُرى من الخارج)

**Hook.** A school has teachers, guards and drivers. Each has a name and a salary. A teacher also has a subject, a guard has a shift, a driver has a bus. Nobody wants to write "name and salary" three times. Draw the family tree: Employee on top, three children under it.

**Teach.** `class Goalkeeper extends Player`: the child gets everything the parent has. `super(...)` calls the parent's constructor. A child can replace a parent's method; that is an override. Then call the same method on a mixed list and each object answers in its own way: polymorphism. Hiding data: `#balance` is private, so only the class's own methods can change it; that is encapsulation. The test for inheritance is the words "is a": a goalkeeper is a player, but a car is not a wheel. The four words exams ask for: encapsulation, inheritance, polymorphism, abstraction.

**Practice.**
1. `Goalkeeper extends Player`, with saves.
2. Override `card()` in the child.
3. A mixed array of players and goalkeepers. One loop calls `card()` on each.
4. Make `#balance` private in `BankAccount`. Try to change it from outside and read the error.
5. `Shape`, with children `Circle` and `Rectangle`, each with its own `area()`.
6. "Is a" quiz: ten pairs. Which may inherit and which may not?
7. ⭐ A chain of three levels.

**Homework.** A) `Shape`, `Circle` and `Rectangle` from blank. B) A family of three classes for his topic. One page with the class tree drawn, and the four words defined in Arabic with the English name.

**Star when:** he writes a child class with `super` and an overridden method, and explains each of the four words in one Arabic sentence.

---

# Phase 7: jQuery, JSON, APIs and waiting for answers

Six lessons that finish his Front End Programming 2 course, cover the topics of the jQuery certificate, and open the door to Web API Development.

### Lesson 43 · jQuery: write less, do more

**Serves:** Front End Programming 2 and 3, the jQuery certificate.
**New terms:** library (مكتبة: كود جاهز كتبه غيرك لتستخدمه) · framework (إطار عمل: هيكل جاهز تبني داخله) · CDN (شبكة توصيل: رابط تحمّل منه المكتبة) · animation (حركة) · toggle (تبديل بين حالتين) · plugin (إضافة)

**Hook.** Put his click counter in plain JavaScript on the left and the jQuery version on the right. Count the characters. Then the story: for about ten years most of the web's interactive pages were written with this, and many still run on it.

**Teach.** Loading it: `<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>`. `$(document).ready(...)`. `$("selector")`. `.on("click", ...)`, `.text()`, `.val()`, `.append()`, `.addClass()`, `.hide()`, `.show()`, `.toggle()`, `.slideToggle()`, `.fadeIn()`.

**Practice.**
1. Rewrite the click counter in jQuery.
2. Rewrite the to-do list in jQuery.
3. An FAQ: click a question and the answer slides open with `slideToggle`.
4. A gallery: click a small picture and it appears large.
5. ⭐ Fade the whole page in when it loads.

**Homework.** A) The FAQ from blank. B) Add an FAQ about his topic to his site. Write a five-row table: the plain JavaScript line and the jQuery line that does the same.

**Star when:** he writes a click handler in jQuery that changes the page, alone.

### Lesson 44 · jQuery: find anything on the page

**Serves:** Front End Programming 2, the jQuery certificate.
**New terms:** traversal (التنقّل بين العناصر: الأب والأبناء والإخوة) · parent and children (الأب والأبناء) · sibling (الأخ: عنصر له الأب نفسه) · attribute selector (محدِّد بالخاصية) · each (لكل عنصر) · data attribute (خاصية بيانات تبدأ بـ `data-`) · accordion (أكورديون: أقسام تُفتح وتُغلق) · tabs (ألسنة تبويب)

**Hook.** A page of twenty coloured boxes in four rows. You name a target ("every second box", "the last box in row three", "all the red ones except the first"). He lights it up with one line in the console. Keep score.

**Teach.** Selectors beyond tag, class and id: `[type="email"]`, `:first`, `:last`, `:even`, `:odd`, `:checked`, `:not(...)`. Moving from an element to its relatives: `.parent()`, `.children()`, `.find()`, `.siblings()`, `.next()`, `.prev()`, `.closest()`, `.eq(2)`. `.each()` to visit every match. `$(this)` is the element that was clicked. Reading and changing: `.attr()`, `.prop()`, `.data()`, `.css()`, `.hasClass()`. Chaining several actions in one line.

**Practice.**
1. The selector game, ten targets.
2. Stripe his ranking table with `:even`.
3. An accordion: clicking a heading opens its own panel and closes the others.
4. A "select all" checkbox with `.prop()`.
5. Tabs driven by a `data-tab` attribute.
6. Number the items of a list with `.each()`.
7. ⭐ Clicking any cell highlights its whole row, with `.closest("tr")`.

**Homework.** A) The accordion from blank. B) A tabs section on his topic site, and ten selectors written and tested in the console.

**Star when:** from a clicked element he reaches its parent, a sibling and a child with traversal, alone.

### Lesson 45 · jQuery: move it and build it

**Serves:** Front End Programming 2, the jQuery certificate.
**New terms:** effect (تأثير حركي) · fade effect (تأثير التلاشي التدريجي) · slide effect (تأثير الانزلاق) · duration (المدّة بالملّي ثانية) · animate (تحريك خاصية تدريجيًا) · append and prepend (إضافة في الآخر وإضافة في الأول) · remove (حذف العنصر من الصفحة) · modal (نافذة منبثقة داخل الصفحة) · overlay (طبقة تغطّي الصفحة) · slider (عارض صور متحرّك)

**Hook.** On a real site, open a pop-up window and a picture slider. "These are two of the things clients ask a web developer for most. Both are ten lines of jQuery."

**Teach.** Effects with a duration: `.hide(400)`, `.show()`, `.toggle()`, `.fadeIn()`, `.fadeOut()`, `.fadeTo()`, `.slideUp()`, `.slideDown()`. `.animate({ width: "80%" }, 600)`. A callback that runs when the effect ends. `.delay()` and `.stop()`. Building the page: `.append()`, `.prepend()`, `.before()`, `.after()`, `.remove()`, `.empty()`, `.html()`, `.text()`, `.val()`. Elements added later need the listener on their parent: `$("#list").on("click", ".delete", ...)`, the delegation idea from lesson 38.

**Practice.**
1. A modal: a button opens it over a dark overlay; the X or a click on the overlay closes it.
2. A picture slider with next and previous, using fade.
3. Make the slider change by itself every four seconds.
4. A message that slides down from the top and leaves after three seconds.
5. To-do list with `.append()`, and a delete that fades the item out and then removes it.
6. A progress bar that fills with `.animate()`.
7. ⭐ "Read more": a long text that opens and closes.

**Homework.** A) The modal from blank. B) A picture slider on the home page of his topic site.

**Star when:** he builds a modal that opens and closes with an effect, and adds and removes elements whose buttons still work.

### Lesson 46 · Asking other servers: JSON and APIs

**Serves:** Web API Development, Front End Programming 3.
**New terms:** API (واجهة برمجة التطبيقات: باب يطلب منه برنامجٌ بياناتٍ من برنامج آخر) · JSON (صيغة نصية لتبادل البيانات) · endpoint (نقطة النهاية: عنوان الطلب في الـ API) · fetch (جلب البيانات) · asynchronous (غير متزامن: الكود يكمل ولا ينتظر الرد) · live data (بيانات حيّة)

**Hook.** "How does the weather app on your phone know the weather? It does not. It asks another server." Open this address in the browser: `https://api.open-meteo.com/v1/forecast?latitude=26.08&longitude=43.99&current_weather=true`. That is the weather in Unaizah right now, as raw data. Ask him what the shape reminds him of. It is the objects and arrays from lessons 34 and 35.

**Teach.** An API is a menu of questions a server agrees to answer. JSON is objects and arrays written as text. `fetch(url).then(r => r.json()).then(data => ...)`. Asynchronous with the restaurant picture: you order, you keep talking, the food arrives later. The jQuery way: `$.getJSON(url, function (data) { ... })`.

**Practice.**
1. Read the JSON by eye: find the temperature and the wind speed.
2. `fetch` it and `console.log` the whole answer, then only the temperature.
3. Show "The temperature in Unaizah is X°" on his page.
4. The same with `$.getJSON`.
5. ⭐ Two buttons for two cities (Riyadh is 24.71, 46.68).

**What comes next (5 minutes, no code).** Modern sites are often built with front-end frameworks such as React, Vue or Angular, and styled with ready-made kits such as Bootstrap or Tailwind. They are built on exactly what he now knows: HTML, CSS, JavaScript, and fetching JSON. His Front End 3 course may teach one of them.

**Homework.** A) Fetch and print the temperature from blank, notes allowed. B) A live weather box on his topic site's home page.

**Star when:** his page shows live data from another server.

### Lesson 47 · jQuery AJAX: pages that update themselves

**Serves:** Front End Programming 2 and 3, Web API Development, the jQuery certificate.
**New terms:** AJAX (طلب بيانات من الخادم دون إعادة تحميل الصفحة) · success and error (نجاح الطلب وفشله) · loading indicator (مؤشر التحميل) · query parameter (معامل في الرابط بعد علامة ؟) · partial update (تحديث جزء من الصفحة فقط) · timeout (انتهاء المهلة) · search as you type (بحث أثناء الكتابة)

**Hook.** Type slowly into a search engine with the Network tab open. Every letter sends a request, and the suggestions change, and the page never reloads. That is AJAX, and it is why modern sites feel fast.

**Teach.** `$.ajax({ url, method, data, dataType, success, error })` is the full form. The short forms: `$.get`, `$.getJSON`, `$.post`, and `.load()` to drop a piece of HTML into an element. `.done()`, `.fail()`, `.always()`. Show something while waiting, and say something useful when it fails. Building HTML from an array of JSON objects with `$.each`. These requests need Live Server; a file opened by double-click is blocked.

**Practice.**
1. A file `players.json` about his topic, loaded and shown as cards.
2. "Loading..." appears while he waits and goes when the data arrives.
3. Break the address on purpose and show a friendly message with `.fail()`.
4. Weather for a city chosen from a dropdown, from the API in lesson 46.
5. A search box that filters the loaded list as he types.
6. `.load()` a shared `footer.html` into every page.
7. ⭐ A "load more" button that shows three more cards each click.

**Homework.** A) Load a JSON file and show it, from blank, notes allowed. B) His topic site reads its cards from a JSON file and has a search box.

**Star when:** his page loads JSON with jQuery and shows a loading state and an error state.

After this lesson he has met every topic of the jQuery certificate: selectors, events, effects, changing the page, traversal and AJAX.

### Lesson 48 · Waiting properly: promises and async

**Serves:** Advanced Programming and Coding, Front End Programming 3.
**New terms:** synchronous (متزامن: سطر بعد سطر وكل سطر ينتظر ما قبله) · promise (وعد: قيمة ستصل لاحقًا) · pending, fulfilled, rejected (معلّق، تحقّق، رُفض) · then (ثمّ: ماذا تفعل عند وصول القيمة) · async and await (دالة غير متزامنة، وانتظر النتيجة) · event loop (حلقة الأحداث: تقرّر أي كود يعمل بعد أي كود) · parallel (بالتوازي: في الوقت نفسه)

**Hook.** He bets on the order of the output: `console.log("1"); setTimeout(() => console.log("2"), 0); console.log("3");`. He will say 1, 2, 3. It prints 1, 3, 2. Then the restaurant from lesson 46: he orders and gets a buzzer. The buzzer is not the food. It is a promise of food.

**Teach.** Synchronous code runs line by line. Asynchronous work (a timer, a request) is started now and finished later. A promise is in one of three states: pending, fulfilled or rejected. `.then()` for success, `.catch()` for failure, `.finally()` for both. `async` and `await` are a calmer way to write the same thing: the code reads top to bottom again. Errors with `await` are caught with `try` and `catch` from lesson 36. Always check `response.ok`. `Promise.all` runs several requests at once.

**Practice.**
1. Four order-of-output bets.
2. A `wait(ms)` function that returns a promise, and a countdown that uses `await wait(1000)`.
3. Rewrite the weather request from lesson 46 with `async` and `await`.
4. A wrong address: the page shows a friendly message, the console shows the real error.
5. The weather of two cities at the same time with `Promise.all`.
6. A loading sign that is switched off in `finally`.
7. ⭐ Try again once if the first request fails.

**Homework.** A) An `async` request with `try` and `catch` from blank, notes allowed. B) Change the weather box on his site to `async` and `await`, with a loading state and an error state.

**Star when:** he gets data with `async` and `await`, handles a failure on the page, and explains the three states of a promise with the buzzer.

---

# Phase 8: Databases and SQL

His Database Principles course: the design half (lessons 49 to 51) and the SQL half (lessons 52 to 57).

### Lesson 49 · Where does data live?

**Serves:** Database Principles, Advanced Databases.
**New terms:** database (قاعدة بيانات) · table (جدول) · record, row (سجل، صف) · field, column (حقل، عمود) · primary key (المفتاح الأساسي: رقم فريد لكل سجل) · foreign key (المفتاح الأجنبي: رقم يشير إلى سجل في جدول آخر) · relationship (علاقة بين جدولين) · ER diagram (مخطط الكيانات والعلاقات: رسم الجداول وروابطها) · normalization (التطبيع: إزالة التكرار بتقسيم الجداول) · DBMS (نظام إدارة قواعد البيانات، مثل MySQL)

**Hook.** "When your phone is off, where is your WhatsApp history? Where is your bank balance?" Then a messy spreadsheet you prepared: one customer spelled three ways, the same phone number typed ten times, one of them wrong. Ask him to count that customer's orders. He cannot be sure. That is why databases exist.

**Teach.** Table, row, column, data types (`INT`, `VARCHAR`, `DATE`, `DECIMAL`). Primary key. Foreign key. One-to-many (one customer, many orders). Splitting a repeated mess into clean tables has a name, normalization, and the drawing of tables and their links has a name too, an ER diagram. Then the paper database: rows on index cards. He is the database; you ask questions ("all players older than 30") and he answers by sorting cards.

**Practice.**
1. Split the messy spreadsheet into two clean tables on paper: customers and orders.
2. Draw the ER diagram of a school: students, courses, and the table that joins them.
3. Design two tables for his topic and mark the keys.
4. Install XAMPP, start Apache and MySQL, open phpMyAdmin, create a database called `mazen`.

**Homework.** A) Redraw the school diagram from memory. B) Design on paper the database of the restaurant app from lecture 1: customers, dishes, orders. Which table has foreign keys?

**Star when:** he explains primary key and foreign key with his own example.

If XAMPP will not install, do lessons 52 to 57 on sqlbolt.com and fix XAMPP before lesson 58.

### Lesson 50 · ER diagrams, drawn properly

**Serves:** Database Principles.
**New terms:** entity (كيان: شيء نحفظ عنه بيانات) · attribute of an entity (صفة الكيان: معلومة واحدة عنه) · cardinality (عدد الارتباط: كم سجلًّا يقابل كم) · one-to-one (واحد لواحد) · one-to-many (واحد لمتعدد) · many-to-many (متعدد لمتعدد) · junction table (جدول الربط بين جدولين) · composite key (مفتاح مركّب من عمودين) · crow's foot (رمز قدم الغراب: يدلّ على «متعدد») · schema (مخطط القاعدة: تعريف جداولها وأعمدتها)

**Hook.** Read him a paragraph about a small hospital: doctors, patients, appointments, rooms. He circles every noun, underlines every fact about a noun, and boxes every verb. The nouns become entities, the facts become attributes, the verbs become relationships. He has just done database analysis with a pen.

**Teach.** Two ways to draw the same thing, and an exam may use either: boxes with ovals around them, or boxes with the attributes listed inside and crow's foot lines between. The key attribute is underlined. Finding the cardinality by asking two questions: "Can one X have many Y?" and "Can one Y have many X?". One yes is one-to-many; two yeses is many-to-many. Turning the drawing into tables: every entity becomes a table; in one-to-many, the foreign key goes on the "many" side; many-to-many needs a third table, the junction table, holding two foreign keys.

**Practice.**
1. Nouns, facts and verbs in the hospital paragraph.
2. Cardinality quiz, eight pairs: a person and a passport, a mother and children, students and courses, a team and players.
3. Draw the hospital diagram in both styles.
4. Turn it into tables with their keys.
5. A diagram for an online shop: customers, orders, products, and the table between orders and products.
6. A diagram for his topic with at least three entities.
7. ⭐ Find the three mistakes in a diagram you prepared.

**Homework.** A) The shop diagram from memory. B) A diagram for a football league (teams, players, matches, goals), then the tables with their keys.

**Star when:** from a paragraph he draws a correct diagram with cardinalities and turns it into tables with keys, alone.

### Lesson 51 · Normalization: one fact in one place

**Serves:** Database Principles.
**New terms:** redundancy (التكرار غير الضروري للبيانات) · anomaly (خلل يظهر عند الإضافة أو التعديل أو الحذف) · atomic value (قيمة واحدة لا تُقسَّم) · repeating group (مجموعة أعمدة مكرّرة مثل phone1 و phone2) · dependency (اعتمادية: عمود تحدّد قيمتَه قيمةُ عمود آخر) · first normal form, 1NF (الشكل الطبيعي الأول: قيمة واحدة في كل خانة) · second normal form, 2NF (الشكل الثاني: كل عمود يعتمد على المفتاح كله) · third normal form, 3NF (الشكل الثالث: لا عمود يعتمد على عمود غير المفتاح)

**Hook.** The messy spreadsheet from lesson 49 is back, and bigger. One teacher's phone number appears in forty rows. The teacher changes his number. He must fix forty rows, and if he misses one the sheet now holds two different truths.

**Teach.** Repeated data causes three kinds of anomaly: update (change it in forty places), insert (cannot add a teacher who has no class yet), delete (remove the last class and the teacher's number is lost too). The cure has three steps. 1NF: one value in each cell, no lists, no `phone1, phone2, phone3`. 2NF: when the key is made of two columns, no other column may depend on only one of them. 3NF: no column may depend on a column that is not the key (a department's manager depends on the department, not on the student). The sentence to remember: every column depends on the key, the whole key, and nothing but the key.

**Practice.**
1. Name the anomaly in five short stories.
2. A table with a cell that says "0551..., 0502...". Bring it to 1NF.
3. An order lines table with the key (order, product) that also holds the product name. Bring it to 2NF.
4. A students table that holds the department name and the department manager. Bring it to 3NF.
5. One big invoice sheet, taken all the way to 3NF. He writes the tables after every step.
6. ⭐ Check his own topic tables from lesson 49 against the three forms.

**Homework.** A) The invoice again from blank. B) Normalise a "school trips" sheet that you give him, and write what was wrong at each step, in Arabic with the English name of the form.

**Star when:** he takes an unnormalised table to 3NF and names the rule he is applying at each step.

### Lesson 52 · Asking in SQL

**Serves:** Database Principles.
**New terms:** SQL (لغة الاستعلام: لغة التخاطب مع قاعدة البيانات) · query (استعلام: سؤال للقاعدة) · create (إنشاء) · insert (إدراج سجل) · select (اختيار، جلب) · statement (عبارة، أمر كامل) · NULL (قيمة فارغة)

**Hook.** Write `SELECT name FROM players WHERE age > 30;` on the board before teaching anything. Ask what he thinks it does. He will guess right. "You can already read SQL. Now you learn to write it."

**Teach.** `CREATE TABLE` with types and `PRIMARY KEY AUTO_INCREMENT`. `INSERT INTO`. `SELECT *`. Choosing columns. Running SQL in the phpMyAdmin SQL tab.

**Practice.**
1. Create his topic's main table (for example `players`: id, name, team, age, goals) by SQL.
2. Insert 8 rows by SQL, not with the buttons.
3. Select everything. Select two columns only.
4. Break it: insert a duplicate id; put text in a number column. Bug Jar.
5. ⭐ Add a ninth row with one value missing. What does the database store there?

**Homework.** A) Create a small `books` table and insert three rows from blank. B) Add ten more real rows to his topic table, and do lessons 1 to 3 on sqlbolt.com.

**Star when:** he creates a table and fills it by SQL alone.

### Lesson 53 · Building tables properly

**Serves:** Database Principles.
**New terms:** DDL (أوامر تعريف البنية: CREATE و ALTER و DROP) · DML (أوامر معالجة البيانات: INSERT و UPDATE و DELETE و SELECT) · alter (تعديل بنية الجدول) · drop (حذف الجدول كله) · NOT NULL (لا يقبل الفراغ) · UNIQUE (لا يقبل التكرار) · DEFAULT in SQL (قيمة تلقائية إن لم تُكتب قيمة) · CHECK (شرط على القيمة المسموحة) · referential integrity (سلامة المرجع: لا مفتاح أجنبي يشير إلى سجل غير موجود) · cascade (تتابع: الحذف ينتقل إلى السجلات المرتبطة)

**Hook.** In a table with no rules, insert an order for customer number 999, who does not exist. The database accepts it: a ghost order. Now add the foreign key and try again. The database refuses. "A good table defends itself."

**Teach.** Choosing a type for each column: `INT`, `DECIMAL(8,2)` for money, `VARCHAR(n)`, `TEXT`, `DATE`, `DATETIME`, `BOOLEAN`, `ENUM`. A phone number is text, not a number: nobody adds two phone numbers together, and the leading zero must survive. The rules a column can carry: `PRIMARY KEY`, `AUTO_INCREMENT`, `NOT NULL`, `UNIQUE`, `DEFAULT`, `CHECK`, and `FOREIGN KEY ... REFERENCES ...` with `ON DELETE RESTRICT` or `CASCADE`. Changing a table later: `ALTER TABLE ... ADD`, `MODIFY`, `DROP COLUMN`. Removing: `DROP TABLE`, `TRUNCATE`. Two family names for exams: DDL builds and changes the structure; DML works with the rows.

**Practice.**
1. Pick the type for twelve columns (a price, a phone number, a birth date, a yes or no, a long description).
2. Create `teams` and `players` by SQL, joined by a foreign key.
3. Try the ghost insert and read the error aloud.
4. `ALTER`: add a `position` column with a default value.
5. A `CHECK` that the age is between 15 and 50. Try to insert 200.
6. On a copy: delete a team under `RESTRICT`, then under `CASCADE`. What happened to its players?
7. ⭐ Build the hospital tables from his lesson 50 diagram in SQL.

**Homework.** A) Two joined tables from blank. B) Build the football league database from his lesson 50 homework with every rule, and list three bad rows that the database refused.

**Star when:** he creates two joined tables with the right types and rules by SQL, and shows the database refusing a bad row.

### Lesson 54 · The detective

**Serves:** Database Principles.
**New terms:** filter (تصفية) · sort (ترتيب) · ascending and descending (تصاعدي وتنازلي) · limit (حدّ أعلى للعدد) · count (عدّ) · average (المتوسط) · group (تجميع حسب فئة) · aggregate function (دالة تجميع: تحسب رقمًا واحدًا من صفوف كثيرة)

**Hook.** A case file. Prepare a table `suspects` (name, height, city, car colour, shoe size) with 15 rows and five clues on paper: "taller than 175", "not from Buraydah", "drives a white car". He finds the thief by writing queries, narrowing with each clue.

**Teach.** `WHERE` with `AND` and `OR`. `LIKE`. `ORDER BY ... ASC/DESC`. `LIMIT`. `COUNT`, `SUM`, `AVG`, `MAX`, `MIN`. `GROUP BY`.

**Practice.**
1. Solve the case.
2. On his own table: the top 3 by one number.
3. All rows in one category, sorted.
4. How many rows per category.
5. ⭐ The average of a number column per category.

**Homework.** A) Three queries on `books` from blank. B) Write five real questions about his table in Arabic, then the SQL that answers each. Bonus: the free SQL Murder Mystery at mystery.knightlab.com.

**Star when:** he turns a spoken question into a correct query alone.

### Lesson 55 · Groups, and questions inside questions

**Serves:** Database Principles.
**New terms:** DISTINCT (بلا تكرار) · BETWEEN (بين قيمتين) · IN (ضمن قائمة قيم) · IS NULL (هل الخانة فارغة؟) · wildcard (رمز بديل في البحث مثل %) · HAVING (شرط على المجموعات بعد التجميع) · subquery (استعلام فرعي داخل استعلام آخر) · order of execution (ترتيب تنفيذ أجزاء الاستعلام)

**Hook.** "Which teams have more than three players over 30?" He will try to put the count in `WHERE`, and the database will refuse. `WHERE` chooses rows before they are grouped. A second filter is needed for the groups after they are counted, and its name is `HAVING`.

**Teach.** `DISTINCT`. `BETWEEN ... AND ...`. `IN (...)` and `NOT IN`. `IS NULL`. `LIKE` with `%` for any text and `_` for one character. `GROUP BY` with `HAVING`. The order the database really works in: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`. A query inside a query: `WHERE goals > (SELECT AVG(goals) FROM players)`, and `WHERE team_id IN (SELECT ...)`.

**Practice.**
1. The list of cities or teams with no repeats.
2. Ages between two numbers; rows whose team is in a list of three.
3. Names that start with a letter; names that contain a word.
4. The count per category, only for categories with more than two rows.
5. Everyone above the average, with a subquery.
6. The name of the oldest one, with a subquery and `MAX`.
7. Card game: put the seven parts of a query in the order the database runs them.
8. ⭐ The categories whose average is above the overall average.

**Homework.** A) Three queries on `books`: one with `HAVING`, one with a subquery, one with `BETWEEN`. B) Five harder questions about his own tables in Arabic, each with its SQL.

**Star when:** from a spoken question he writes one query with `GROUP BY` and `HAVING`, and one with a subquery.

### Lesson 56 · Change with care

**Serves:** Database Principles, Advanced Databases.
**New terms:** update (تحديث) · delete (حذف) · backup (نسخة احتياطية) · export and import (تصدير واستيراد) · restore (استرجاع) · constraint (قيد: قاعدة تمنع البيانات الخاطئة) · index (فهرس يسرّع البحث) · transaction (معاملة: عمليات تنجح كلها أو تفشل كلها)

**Hook.** The horror story, live. Copy his table. On the copy, run `DELETE FROM players_copy;` with no `WHERE`. Every row is gone, with no undo. Then restore it from the export he made a minute earlier. He will never forget `WHERE`.

**Teach.** Export as backup. `UPDATE ... SET ... WHERE`. `DELETE ... WHERE`. Write the `SELECT` first, check the rows, then turn it into the `UPDATE` or `DELETE`. A second table with a foreign key, and constraints (`NOT NULL`, `UNIQUE`). Two ideas to know by name for the advanced course: an index is like the index at the back of a book, and a transaction is like a bank transfer, where taking money from one account and adding it to the other must both happen or neither.

**Practice.**
1. Export his database.
2. Update one row. Check it.
3. Delete one row. Check it.
4. The disaster and the rescue, on the copy.
5. Create a second table (for example `teams`) and add `team_id` to the first.
6. ⭐ Make the name column `UNIQUE`, then try to insert a duplicate.

**Homework.** A) One `UPDATE` and one `DELETE` on `books`, each tested with `SELECT` first. B) Fill the second table and connect every row of the first to it. Write a rule card for his desk: "SELECT first. WHERE always."

**Star when:** he changes exactly one row and proves nothing else changed.

### Lesson 57 · 🚩 Boss: the library case

**Serves:** Database Principles, Advanced Databases.
**New terms:** join (ربط جدولين في استعلام واحد) · inner join (ربط داخلي: الصفوف المتطابقة فقط) · left join (ربط يساري: كل صفوف الجدول الأول حتى بلا مطابق) · alias (اسم مستعار قصير) · view (عرض: استعلام محفوظ باسم)

**Hook.** Two paper lists side by side: players with a team number, and teams with their numbers. He draws lines from each player to the team. "You just did a JOIN by hand."

**Teach.** `INNER JOIN ... ON`. Aliases. Then one player with no team: he vanishes from the result. `LEFT JOIN` brings him back.

**Practice.**
1. Join his two tables: each row with the name from the other table.
2. Mini project: a library. `members`, `books`, `loans` (member_id, book_id, loan_date). Insert sample data.
3. Three questions: which books has member 1 borrowed, who borrowed book 3, how many loans per member.
4. ⭐ Members who never borrowed anything, with `LEFT JOIN`. Then save one query as a `VIEW`.

**Boss (alone).** Given a `products` table: the 5 most expensive products in one category. Explain a primary key in one Arabic sentence and one English sentence.

**English corner (reading and speaking).** SQL is nearly English. He reads three of his own queries aloud as English sentences ("select the name from players where the age is more than thirty").

**Homework.** A) One JOIN from blank. B) Three JOIN questions about his own two tables, with answers.

**Star when:** the boss is passed.
**Show:** a screenshot of his database answering a real question about his topic.

---

# Phase 9: Advanced databases

Five lessons for his Advanced Databases course. All of them run in phpMyAdmin on XAMPP.

### Lesson 58 · Views and more joins

**Serves:** Advanced Databases.
**New terms:** virtual table (جدول وهمي: لا يحفظ بيانات بل استعلامًا) · multi-table join (ربط أكثر من جدولين) · right join (ربط يميني: كل صفوف الجدول الثاني) · self join (ربط الجدول بنفسه) · union (توحيد نتيجتَي استعلامين في قائمة واحدة) · report (تقرير) · read-only (للقراءة فقط)

**Hook.** His manager asks the same question every morning: "Which books are still out, who has them, and since when?" That is eight lines of SQL over three tables. He can type it every day, or save it once under a name and write `SELECT * FROM late_loans;` for ever after.

**Teach.** Joining three tables in the library from lesson 57. `CREATE VIEW name AS SELECT ...`. A view is used like a table but stores no rows, only the query. `CREATE OR REPLACE VIEW` and `DROP VIEW`. Two reasons to use one: it makes hard questions short, and it can hide columns from people who should not see them. `RIGHT JOIN` is `LEFT JOIN` from the other side. A table joined to itself: every player and the name of his captain, who is also a player. `UNION` stacks two results, removing repeats; `UNION ALL` keeps them.

**Practice.**
1. Three tables in one query: member name, book title, loan date.
2. Save it as the view `loan_details`.
3. Ask the view a question with `WHERE`.
4. A view of members that hides the phone column.
5. Self join: each player with his captain's name.
6. `UNION`: one list of all names from two tables.
7. ⭐ A view with `GROUP BY` (loans per member), then the top three from that view.

**Homework.** A) A three-table join from blank. B) Two views for his topic database, each with one line saying which question it answers.

**Star when:** he joins three tables and saves the result as a view, alone.

### Lesson 59 · Stored procedures and functions

**Serves:** Advanced Databases.
**New terms:** built-in function (دالة جاهزة في القاعدة) · stored procedure (إجراء مخزَّن: أوامر SQL محفوظة باسم داخل القاعدة) · stored function (دالة مخزَّنة تعيد قيمة) · IN and OUT parameters (معاملات داخلة ومعاملات خارجة) · delimiter (الفاصل بين الأوامر) · declare (تعريف متغيّر داخل الإجراء) · routine (روتين: إجراء أو دالة محفوظة)

**Hook.** The juicer from lesson 32 again: something goes in, something comes out, and nobody needs to see inside. The database has the same idea. Run `CALL add_loan(1, 3);` and show him that one short line did three checks and an insert.

**Teach.** First the functions the database already has: `CONCAT`, `UPPER`, `LENGTH`, `ROUND`, `NOW`, `CURDATE`, `DATEDIFF`, `YEAR`, `IFNULL`. Then his own. `DELIMITER //`, `CREATE PROCEDURE name(IN x INT) BEGIN ... END //`, and `CALL name(5);`. Inside: `DECLARE`, `SET`, `SELECT ... INTO`, `IF ... THEN ... END IF`. `CREATE FUNCTION name(...) RETURNS DECIMAL(8,2) ... RETURN ...`. The difference: a function gives back one value and is used inside a `SELECT`; a procedure does a job and is started with `CALL`. Why keep code in the database: one place for a rule that every program must follow.

**Practice.**
1. Built-in functions: a full name with `CONCAT`, an age from a birth date, the days since a loan.
2. A procedure `list_team(IN team INT)`.
3. A procedure `add_player(...)` that inserts a row.
4. A function `with_tax(price)` that adds 15%, used inside a `SELECT`.
5. A procedure with a rule: refuse a new loan if the member already has three.
6. Find his routines in phpMyAdmin and drop one.
7. ⭐ An `OUT` parameter that gives back a count.

**Homework.** A) One procedure with a parameter from blank, notes allowed. B) One procedure and one function that are useful in his topic database.

**Star when:** he creates a procedure with a parameter and a function that returns a value, and uses both.

### Lesson 60 · Triggers: the database reacts by itself

**Serves:** Advanced Databases.
**New terms:** trigger (زناد: كود يعمل تلقائيًا عند حدث في الجدول) · BEFORE and AFTER (قبل الحدث وبعد الحدث) · NEW and OLD (القيمة الجديدة والقيمة القديمة) · audit log (سجل التدقيق: مَن غيّر ماذا ومتى) · automatic (تلقائي) · stock (المخزون)

**Hook.** Delete a row from his table. Then ask: "Who deleted it, and when?" Nobody can say. A bank can always say, because every change writes itself into a log. Nobody remembers to do that by hand. A trigger does it.

**Teach.** `CREATE TRIGGER name AFTER INSERT ON players FOR EACH ROW ...`. Six moments: before or after an insert, an update, a delete. `NEW` is the row coming in, `OLD` is the row as it was. `BEFORE INSERT` can clean a value: `SET NEW.name = TRIM(NEW.name)`. `AFTER UPDATE` can log the old and new values. `AFTER DELETE` can copy the row into an archive table. `SIGNAL` refuses a change with a message. A warning: triggers are hidden code, and a programmer who does not know they exist will be confused, so use few and name them clearly. `SHOW TRIGGERS`.

**Practice.**
1. A `log` table, and a trigger that writes a line after every insert into `players`.
2. After an update: log the old and the new number of goals.
3. After a delete: copy the row into `deleted_players`.
4. Before an insert: trim the spaces from the name.
5. A shop: after a row enters `order_items`, the stock of that product goes down.
6. Refuse a negative price with `SIGNAL`.
7. ⭐ `SHOW TRIGGERS`, and he explains each one to you.

**Homework.** A) The logging trigger from blank, notes allowed. B) An audit log on his topic table for insert, update and delete. Make three changes and screenshot the log.

**Star when:** a trigger of his writes to a log table by itself, and he explains `NEW` and `OLD`.

### Lesson 61 · Transactions: all or nothing

**Serves:** Advanced Databases.
**New terms:** COMMIT in SQL (تثبيت التغييرات نهائيًا) · ROLLBACK (التراجع عن كل ما جرى في المعاملة) · ACID (الخصائص الأربع للمعاملة الآمنة) · atomicity (الذرّية: الكل أو لا شيء) · consistency (الاتساق: القواعد تبقى صحيحة) · isolation (العزل: المعاملات لا تتداخل) · durability (الديمومة: ما ثُبِّت لا يضيع) · lock (قفل: يمنع غيرك من التعديل مؤقتًا) · concurrency (التزامن: مستخدمون كثيرون في الوقت نفسه) · deadlock (جمود: كل طرف ينتظر الآخر)

**Hook.** Two envelopes with paper money, A and B. A transfer is two steps: take 500 from A, put 500 in B. Do step one, then say "the power went out" and stop. The 500 is in your hand and in neither envelope. In a database, that money would be gone.

**Teach.** A transaction, named in lesson 56, wraps several changes so that all happen or none. `START TRANSACTION;` then the changes, then `COMMIT;` to keep them or `ROLLBACK;` to undo them all. The four letters exams ask for, each with the bank: atomicity (both steps or neither), consistency (the total money stays the same), isolation (two transfers at once do not mix), durability (after commit, a power cut loses nothing). Many users at once is concurrency; the database uses locks to keep them apart; two transactions each waiting for the other is a deadlock.

**Practice.**
1. An `accounts` table. A transfer inside a transaction, then `COMMIT`.
2. A transfer, then `ROLLBACK`. Check both balances.
3. Two phpMyAdmin tabs: change a balance in one without committing, read it in the other.
4. A procedure `transfer(from, to, amount)` that checks the balance and uses a transaction.
5. Four stories on cards, matched to the four letters.
6. ⭐ Two tabs updating the same row: watch the second one wait.

**Homework.** A) A transaction with a rollback from blank. B) ACID in Arabic with his own example for each letter. Find one place in his topic database where two changes must happen together, and wrap it.

**Star when:** he runs a transfer that rolls back cleanly when it fails, and explains the four letters with examples.

### Lesson 62 · Fast and safe: indexes, users and backups

**Serves:** Advanced Databases.
**New terms:** performance (الأداء: سرعة الاستجابة) · full scan (فحص الجدول كله صفًّا صفًّا) · EXPLAIN in SQL (أمر يشرح كيف سينفَّذ الاستعلام) · user account (حساب مستخدم في القاعدة) · privilege (صلاحية) · GRANT and REVOKE (منح الصلاحية وسحبها) · least privilege (أقل صلاحية تكفي للعمل) · dump (ملف تصدير كامل للقاعدة) · NoSQL (قواعد بيانات غير جدولية)

**Hook.** A phone book. "Find Saleh": ten seconds, because it is sorted by name. "Find the person whose number ends in 7391": he must read every line. An index, named in lesson 56, is a sorted copy of one column that the database keeps beside the table.

**Teach.** `CREATE INDEX`. `EXPLAIN SELECT ...` shows how many rows the database expects to read. An index is not free: it takes space and slows every insert, so only columns he searches by get one. Primary keys and `UNIQUE` columns already have one. Users: `root` can do everything, so a real program never logs in as root. `CREATE USER`, `GRANT SELECT ON mazen.* TO ...`, `REVOKE`. The rule is least privilege: give each user the smallest power that does the job. Backups: export a dump, keep it somewhere else, and test that it restores. One name to know: NoSQL databases such as MongoDB store documents, not tables.

**Practice.**
1. Load a table of 100,000 rows from a file you prepared.
2. A slow search. Run `EXPLAIN` and read the number of rows.
3. Add an index and run `EXPLAIN` again.
4. Six columns: which deserve an index and which do not?
5. Create a user `reader` who can only `SELECT`. Log in as him and try to delete.
6. Export the whole database, drop a copy, and restore it.
7. ⭐ A user `app` with only select, insert, update and delete on one database, ready for his PHP in phase 10.

**Homework.** A) An index and `EXPLAIN` from blank. B) Back up his database with the date in the file name, write a backup plan with the 3-2-1 rule from lesson 7, and create the `app` user.

**Star when:** he proves with `EXPLAIN` that his index helped, and creates a user who can read but cannot delete.

---

# Phase 10: PHP and MySQL

His Infrastructure Programming 1 course. "Infrastructure programming" (برمجة البنية التحتية) is the university's name for **back-end programming** (برمجة الواجهة الخلفية): the code that runs on the server.

### Lesson 63 · The kitchen

**Serves:** Infrastructure Programming 1.
**New terms:** back end (الواجهة الخلفية: ما يعمل على الخادم ولا يراه الزائر) · front end (الواجهة الأمامية: ما يراه الزائر في المتصفح) · server side (جهة الخادم) · client side (جهة العميل، المتصفح) · PHP (لغة برمجة تعمل على الخادم) · localhost (الخادم المحلي: جهازك يعمل كخادم) · dynamic page (صفحة ديناميكية: تُبنى عند كل طلب) · static page (صفحة ثابتة: ملف لا يتغيّر)

**Hook.** The restaurant from lecture 1. The dining room is the front end, the kitchen is the back end, the storeroom is the database. Run a PHP page, then View Page Source: no PHP anywhere. "The customer never sees the kitchen. He only gets the plate."

**Teach.** Files go in `C:\xampp\htdocs\mazen\`; open them at `http://localhost/mazen/`. `<?php ?>`. `echo`. Variables start with `$`. Join strings with a dot. Every statement ends with `;`. `date()`. His pages so far were static; from today they are dynamic.

**Practice.**
1. `hello.php` that prints his name.
2. Mix HTML and PHP in one page.
3. Show today's date and the time.
4. Open the file by double-click instead of through localhost. Why does it fail? Bug Jar.
5. ⭐ Greet with "Good morning" or "Good evening" from `date("H")`.

**Homework.** A) `hello.php` from blank. B) `about.php`: five variables about himself inside a styled page. Write three differences he has noticed between JavaScript and PHP.

**Star when:** he runs his own PHP page through localhost and explains in Arabic why View Source shows no PHP.

### Lesson 64 · Same ideas, new spelling: pages made from data

**Serves:** Infrastructure Programming 1.
**New terms:** syntax (قواعد كتابة اللغة) · associative array (مصفوفة ترابطية: كل قيمة لها اسم بدل رقم) · foreach (لكل عنصر: حلقة تمرّ على المصفوفة) · include (تضمين ملف داخل ملف) · template (قالب)

**Hook.** A Rosetta sheet: two columns. The left has JavaScript he wrote in phase 5; the right is empty. He fills in the PHP. He is not learning to program again, only a new accent. Then show a page of six cards, add one line to an array and refresh: seven cards. "Nobody at an online shop writes a page for each product."

**Teach.** `if`, `for`, `while` and `function` in PHP. The differences: `$`, the dot, `echo`. Arrays, associative arrays `["name" => "Ali", "score" => 80]`, `foreach`. `include` for a shared header and footer.

**Practice.**
1. Grade calculator and FizzBuzz in PHP, from the Rosetta sheet.
2. A multiplication table 12 by 12 as a real HTML table from two loops. Six lines of code, 144 cells.
3. Five students as associative arrays, printed as a table with `foreach`.
4. His phase 4 cards generated from an array of his topic.
5. Move the navbar into `header.php` and `include` it on every page.
6. ⭐ Print only the items that pass a condition.

**Homework.** A) FizzBuzz in PHP from blank. B) Convert his topic site's cards to PHP, generated from an array, with a shared header and footer.

**Star when:** he adds an item to an array and the page grows by itself.

### Lesson 65 · The PHP toolbox: text, arrays and dates

**Serves:** Infrastructure Programming 1, the PHP certificate.
**New terms:** manual (الدليل الرسمي للّغة) · string function (دالة جاهزة للنصوص) · array function (دالة جاهزة للمصفوفات) · explode and implode (تقطيع النص إلى مصفوفة، وجمع المصفوفة في نص) · key and value pair (زوج: مفتاح وقيمته) · multidimensional array (مصفوفة متعددة الأبعاد: مصفوفة داخل مصفوفة) · timestamp (طابع زمني: عدد الثواني منذ عام 1970) · date format (صيغة كتابة التاريخ) · `var_dump` (طباعة محتوى المتغيّر كاملًا للفحص)

**Hook.** PHP has more than a thousand ready functions, and nobody remembers them. The skill is finding one. Play the hunt: you describe a job ("count the words in a sentence", "turn the first letter into a capital"), he searches php.net and finds the function. Five jobs against the clock.

**Teach.** Text: `strlen`, `mb_strlen` for Arabic, `strtoupper`, `ucfirst`, `trim`, `str_replace`, `substr`, `strpos`, `explode`, `implode`, `number_format`. Arrays: `count`, `in_array`, `array_push`, `array_pop`, `sort`, `rsort`, `asort`, `ksort`, `array_keys`, `array_sum`, `max`, `min`, `array_search`, `array_merge`. An array inside an array for a table of data. Dates: `date("Y-m-d")`, `time()`, `strtotime("next friday")`. Looking inside any variable with `var_dump` and `print_r`. Fixed values with `define()`.

**Practice.**
1. The function hunt, five jobs.
2. Clean a name: remove the spaces around it and make the first letter a capital.
3. `strlen` and `mb_strlen` on an Arabic word. Why are the two numbers different?
4. The text `"ali,saleh,omar"` to an array, sorted, and back to text joined by dashes.
5. An array of scores: how many, the sum, the average, the highest.
6. Students as an array of arrays, sorted by score and printed as a table.
7. How many days until his next exam, with `strtotime`.
8. ⭐ A price shown with thousands separators and two decimals.

**Homework.** A) The score statistics from blank. B) A "statistics" page for his topic array: the count, the highest, the average and a sorted list. Three functions he found on php.net himself, each with one Arabic line on what it does.

**Star when:** he finds a function he has never used in the manual and uses it correctly, alone.

### Lesson 66 · Files: shared pieces and saved lines

**Serves:** Infrastructure Programming 1.
**New terms:** require (تضمين إلزامي: تتوقف الصفحة إن غاب الملف) · configuration file (ملف الإعدادات) · file handling (التعامل مع الملفات بالكود) · read and write (قراءة وكتابة) · append mode (وضع الإلحاق: الكتابة في آخر الملف) · permission (إذن الوصول إلى الملف) · CSV (ملف قيم مفصولة بفواصل) · log file (ملف سجل: سطر لكل حدث) · directory (مجلد، دليل)

**Hook.** At the bottom of a page: "You are visitor number 37." Refresh: 38. Close the browser, open it again: 39. Where does the number live? Not in the page and not in a database. In a tiny text file on the server.

**Teach.** `include` from lesson 64 carries on if the file is missing; `require` stops; `require_once` loads a file one time only. A real site keeps its shared parts apart: `config.php` for names and settings, `functions.php` for his helpers, `header.php` and `footer.php`. Files as storage: `file_exists`, `file_get_contents`, `file_put_contents` with `FILE_APPEND`, and `file()` to read lines into an array. A CSV file is a table saved as text. Files are fine for one counter or a log; for many users writing at once, or for searching, he needs the database, and that is lesson 69. One safety rule: never build a file name from what a visitor typed.

**Practice.**
1. `config.php` with the site title, used on every page.
2. `functions.php` with his helpers, loaded with `require_once`.
3. The visitor counter in `counter.txt`.
4. A log: every visit appends the date, the time and the page to `log.txt`.
5. Read the log and show the last ten lines as a table.
6. `products.csv` shown as an HTML table.
7. ⭐ A form that adds a line to the CSV.

**Homework.** A) The counter from blank. B) His topic site with `config.php`, `functions.php`, a header and a footer. A suggestion box that appends each suggestion to a file, and a page that lists them.

**Star when:** a page of his reads from a file and appends to it, and his site uses one shared config file.

### Lesson 67 · Forms that answer, and hacking your own page

**Serves:** Infrastructure Programming 1, Web Application Testing, Advanced Web Applications.
**New terms:** GET (طلب يضع البيانات في الرابط) · POST (طلب يرسل البيانات مخفية في جسم الطلب) · user input (مدخلات المستخدم) · validation (التحقق من المدخلات) · escape (تعطيل الرموز الخطرة قبل عرضها) · security (الأمان) · attack (هجوم) · XSS (هجوم حقن كود في الصفحة)

**Hook.** Build the greeting form together, quickly and unsafely. Then tell him to type `<h1>HACKED</h1>` as his name. The page obeys the visitor. Then `<script>alert("gotcha")</script>`. Now fix it with `htmlspecialchars()` and try again. He has met a real attack and stopped it.

**Teach.** `method="get"` shows the data in the address bar; `method="post"` hides it. `$_GET`, `$_POST`. `isset` and `empty`. `htmlspecialchars()`. The rule of all web security: never trust what a visitor types. Trying to break your own page on purpose is security testing.

**Practice.**
1. Greeting form, safe.
2. The same form with GET: watch the address bar. When would you want that? (A search page.)
3. Calculator form: two numbers and an operation.
4. The order form from lesson 16 now prints a receipt with a total.
5. **Role swap:** he tries to break your form; you try to break his.
6. ⭐ Refuse an empty name with a polite message.

**Homework.** A) Greeting form from blank, with escaping. B) His registration form from lesson 16 now leads to a confirmation page. Prove with a screenshot that an HTML attack no longer works.

**Star when:** he receives a form value and prints it safely alone.

### Lesson 68 · Checking input properly

**Serves:** Infrastructure Programming 1, Web Application Testing.
**New terms:** sanitise (تنظيف المدخلات من الرموز غير المرغوبة) · server-side validation (تحقّق على الخادم) · client-side validation (تحقّق في المتصفح) · sticky form (نموذج يحتفظ بما كتبه المستخدم بعد الخطأ) · error list (قائمة الأخطاء) · whitelist (قائمة المسموح فقط، وما عداها مرفوض) · validation pattern (قالب يجب أن يطابقه النص) · tamper (العبث بالبيانات قبل إرسالها)

**Hook.** Fill in a long form with one mistake and send it. The page comes back empty and everything he typed is gone. Everybody hates that site. Today his forms remember what was typed and say exactly what is wrong.

**Teach.** Three different jobs: validate (is this acceptable?), sanitise (clean it), escape (make it safe to show, from lesson 67). The pattern for every form: an empty `$errors` array; check each field and add a message for each problem; if the array is still empty, do the work; if not, show the form again with the errors and with the old values inside the fields. `trim`. `filter_var` with `FILTER_VALIDATE_EMAIL` and `FILTER_VALIDATE_INT` with a range. `preg_match` for a pattern such as a Saudi mobile number. For a dropdown or radio, accept only values on his own list. Checking in the browser is for the visitor's comfort; checking on the server is for safety. He does both.

**Practice.**
1. A registration form: name, email, age, mobile, city from a dropdown.
2. An errors array, shown as a list on top and under each field.
3. The fields keep what was typed.
4. The email and an age from 15 to 80, with `filter_var`.
5. The mobile number against a pattern.
6. In DevTools, change the dropdown's value to a city that is not on the list and send. The server must refuse it.
7. ⭐ A success page with a tidy summary, every value escaped.

**Homework.** A) A two-field sticky form with errors from blank. B) Server checks for every field of his tournament registration form, and a table of eight bad inputs with what the form answered.

**Star when:** his form refuses every bad input with a clear message, keeps what was typed, and survives the DevTools trick.

### Lesson 69 · Remembering forever

**Serves:** Infrastructure Programming 1 and 2.
**New terms:** connection (اتصال بقاعدة البيانات) · PDO (أداة PHP للاتصال بقواعد البيانات) · prepared statement (عبارة مُحضّرة: استعلام آمن بأماكن فارغة للقيم) · SQL injection (حقن SQL: هجوم بكتابة أوامر في الحقل) · exception (استثناء: خطأ أثناء التشغيل) · persist (حفظ دائم)

**Hook.** Submit the greeting form, refresh the page: the name is gone. "Our site has no memory. Today the kitchen meets the storeroom." At the end of the lesson he submits, closes the browser, reopens it, and the data is still there.

**Teach.** Connecting with PDO. Prepared statements with `?`: the visitor's text never becomes part of the SQL, which is what stops SQL injection. `try` and `catch` around the connection.

**Practice.**
1. Create `messages(id, name, body, created_at)` in phpMyAdmin.
2. Connect from PHP. Print "Connected".
3. `save.php`: insert a message from the form with a prepared statement.
4. Check the new row in phpMyAdmin.
5. ⭐ Break the database name in the connection on purpose and read the error.

```php
<?php
$pdo = new PDO('mysql:host=localhost;dbname=mazen;charset=utf8mb4', 'root', '');
$stmt = $pdo->prepare('INSERT INTO messages (name, body) VALUES (?, ?)');
$stmt->execute([$_POST['name'], $_POST['body']]);
echo 'Saved';
```

`root` with an empty password is XAMPP's default on his own laptop only. A real server never uses it.

**Homework.** A) Type the connect-and-insert code again from blank, notes allowed. B) A second form that adds a row to his topic table from the browser.

**Star when:** a form he built saves a row he can see in phpMyAdmin.

### Lesson 70 · 🚩 Boss: the guestbook

**Serves:** Infrastructure Programming 1 and 2, Applied Project.
**New terms:** guestbook (سجل الزوار) · fetch rows (جلب الصفوف) · display (عرض) · newest first (الأحدث أولًا) · character limit (حدّ عدد الأحرف)

**Hook.** Open his guestbook page in two browser windows. You write a message in one, he refreshes the other and sees it. Then he replies. Two people, one database.

**Teach.** `SELECT` from PHP and `foreach` over the rows. `ORDER BY created_at DESC`. Validation on the server: empty fields, a length limit. Why validate on the server even when JavaScript already did it in the browser.

**Practice.**
1. `list.php`: all messages in a table, escaped.
2. The form and the list on one page.
3. Refuse an empty name or body, and a body over 500 characters, with the reason shown.
4. Style it with his own CSS.

**Boss.** Explain in his own words the difference between JavaScript in the browser and PHP on the server, in Arabic with the terms front end and back end. Then build the form-to-database-to-list trip in a new folder. Notes allowed, copying not.

**English corner (reading).** Open php.net/manual for `htmlspecialchars`. He reads the one-line description and the first example only, and tells you what the function gives back.

**Homework.** A) `list.php` from blank. B) Get three family members to write in his guestbook on his laptop. Screenshot it.

**Star when:** the boss is passed.
**Show:** the guestbook with real messages from his family.

---

# Phase 11: Real web applications

Twelve lessons for the level 3 and 4 courses: Infrastructure Programming 2 and 3, Advanced Web Applications, Web API Development, Advanced Programming.

### Lesson 71 · Edit and delete: the full CRUD

**Serves:** Infrastructure Programming 2, Advanced Web Applications.
**New terms:** CRUD (العمليات الأربع: إنشاء، قراءة، تحديث، حذف) · create (إنشاء) · read (قراءة) · update (تحديث) · delete (حذف) · admin page (صفحة الإدارة) · id (المعرّف: رقم السجل) · redirect (إعادة توجيه لصفحة أخرى)

**Hook.** Write a rude message in his guestbook. "How do you remove it?" He has to open phpMyAdmin. "A real site owner cannot do that. Every real application is four actions on data, and you have built two of them."

**Teach.** CRUD is the heart of almost every web application: a shop, a school system, his university portal. Passing the id of a row: `edit.php?id=5` and `$_GET["id"]`. A delete button as a small POST form with a hidden id. An edit form filled with the current values, then `UPDATE ... WHERE id = ?`. `header("Location: ...")` to go back to the list.

**Practice.**
1. `admin.php`: the list of messages with Edit and Delete beside each.
2. Delete with a prepared statement and a redirect.
3. Edit: a form already filled in, saving with `UPDATE`.
4. A JavaScript `confirm("Are you sure?")` before deleting.
5. ⭐ Full CRUD for his own topic table.

**Homework.** A) The delete button from blank, notes allowed. B) Full CRUD for his topic table: add, list, edit, delete from the browser.

**Star when:** he adds, edits and deletes a row from the browser without phpMyAdmin.

### Lesson 72 · Search, and pages of results

**Serves:** Advanced Web Applications.
**New terms:** search box (مربع البحث) · keyword (كلمة البحث) · pagination (تقسيم النتائج إلى صفحات) · offset (الإزاحة: كم سجلًّا نتخطّى) · page number (رقم الصفحة) · query string (ما يأتي بعد علامة ؟ في الرابط) · sort order (اتجاه الترتيب) · empty state (ما يظهر حين لا توجد نتائج)

**Hook.** A small script puts 500 messages into his guestbook. Open the list: one endless, slow page. "A search engine has billions of results and shows you ten."

**Teach.** Searching: `WHERE body LIKE ?` with the value `"%" . $term . "%"`, still a prepared statement. A search form uses GET, so the result has an address that can be saved and shared (lesson 67). Paging: `LIMIT ? OFFSET ?`. The sums: offset is (page - 1) times the page size; the number of pages is `ceil(total / size)`. Next and previous links must carry the search word with them. The column to sort by cannot be a `?`, so he accepts only names from his own list. And when nothing is found, the page says so kindly.

**Practice.**
1. Run the script that adds 500 rows.
2. Ten rows per page with `?page=2`.
3. Next and previous links that stop at the first and last page.
4. A search box.
5. Search and paging together: page 2 of the results for one word.
6. Click a column heading to sort by it.
7. ⭐ "Showing 21 to 30 of 137".

**Homework.** A) Paging from blank, notes allowed. B) Search and paging on the admin list of his topic table.

**Star when:** his list searches and pages through hundreds of rows, and the links keep the search word.

### Lesson 73 · File uploads

**Serves:** Infrastructure Programming 2.
**New terms:** upload (رفع ملف إلى الخادم) · multipart form (نموذج متعدد الأجزاء: يحمل ملفات) · temporary file (ملف مؤقت) · file size limit (حدّ حجم الملف) · MIME type (نوع محتوى الملف الحقيقي) · unique name (اسم فريد لا يتكرّر) · uploads folder (مجلد المرفوعات) · profile picture (الصورة الشخصية)

**Hook.** His table has no pictures, and every real application lets a user choose a photo. Then the warning story: a site accepted any file with any name. Someone uploaded a file called `hack.php`, opened its address, and the server ran it. One careless form gave away the whole site.

**Teach.** The form needs `enctype="multipart/form-data"` and `<input type="file" accept="image/*">`. PHP receives `$_FILES["photo"]` with `name`, `tmp_name`, `size` and `error`. `move_uploaded_file()` puts it in his `uploads` folder. The five rules: check the error code; limit the size; check that it really is an image with `getimagesize()`, not by trusting the name; allow only a short list of extensions; and give it a new random name with `uniqid()`, never the visitor's name. Save the new file name in a column of the table. When the row is deleted, delete the file with `unlink()`.

**Practice.**
1. Upload one picture into `uploads/`.
2. Refuse anything over 2 MB.
3. Rename a text file to `test.jpg` and try to upload it. It must be refused.
4. Random file names.
5. A `photo` column in his topic table: the add form saves the picture and the list shows it.
6. Deleting the row deletes the file.
7. ⭐ Show the chosen picture on the page with JavaScript before it is uploaded.

**Homework.** A) An upload with three of the checks from blank, notes allowed. B) A picture for every row of his topic CRUD, and an edit form that can replace it.

**Star when:** his form uploads a picture safely, shows it in the list, and refuses a fake image.

### Lesson 74 · Login: sessions and passwords

**Serves:** Infrastructure Programming 2 and 3, Advanced Web Applications.
**New terms:** login (تسجيل الدخول) · logout (تسجيل الخروج) · authentication (المصادقة: التأكد من هوية المستخدم) · session (جلسة: ذاكرة الخادم عن زائر واحد أثناء تصفّحه) · cookie (ملف صغير يحفظه المتصفح ليتعرّف عليه الموقع) · hash (تجزئة: تحويل كلمة المرور إلى رموز لا تُعكس) · protected page (صفحة محمية)

**Hook.** Open his `admin.php` in a private window. Anyone can delete anything. "Your admin page has no door." Then the question: when you log in to a site and click to another page, how does it still know it is you? HTTP forgets everything between requests. The answer is a numbered ticket: the cookie holds the number, the session on the server holds what it means.

**Teach.** `session_start()`, `$_SESSION`. A `users` table. **Never store a password**: store `password_hash()` and check with `password_verify()`. Show him the hash in phpMyAdmin: even he cannot read it. Protecting a page: no session, redirect to login. Logout with `session_destroy()`.

**Practice.**
1. Create `users(id, username, password_hash)` and one user with a hashed password.
2. `login.php`: form, check, start the session.
3. `admin.php` refuses anyone who is not logged in.
4. `logout.php`.
5. ⭐ Show "Welcome, name" in the header on every page.

**Homework.** A) Session start and the page guard from blank, notes allowed. B) A sign-up page that creates new users with hashed passwords. Use a made-up test password, never one he uses on a real site.

**Star when:** his admin page opens only after login, and he can explain why the password is hashed.

### Lesson 75 · Cookies and sessions in depth

**Serves:** Infrastructure Programming 2, Advanced Web Applications.
**New terms:** expiry (تاريخ انتهاء الصلاحية) · session ID (رقم الجلسة) · session timeout (انتهاء الجلسة بعد مدّة خمول) · flash message (رسالة تظهر مرة واحدة بعد التحويل) · shopping cart (سلّة المشتريات) · preference (تفضيل المستخدم) · role (دور المستخدم: مدير أو عضو) · authorization (التفويض: ماذا يُسمح لهذا المستخدم أن يفعل) · HttpOnly (علامة تمنع JavaScript من قراءة الكوكي)

**Hook.** He logs in to his own site and opens DevTools, Application, Cookies. There is one cookie with a long number. He deletes it: he is logged out. He logs in again, copies the number into another browser: that browser is now logged in as him. "This number is the key to the account. Whoever holds it is you."

**Teach.** A cookie he sets himself: `setcookie("theme", "dark", time() + 30*24*3600)` and `$_COOKIE`. Cookies are for small harmless things, such as a language or a theme, because the visitor can change them. Anything the site must trust goes in the session. Inside a session: the number is in the cookie, the data is on the server. After a login, change the number with `session_regenerate_id(true)`. Time out a session that has been idle. A flash message is put in the session, shown once, then removed. A cart is an array in the session. Two different questions: authentication asks "who are you?", authorization asks "what may you do?". A `role` column answers the second.

**Practice.**
1. A theme preference in a cookie that lasts 30 days.
2. Delete the session cookie and see what happens.
3. A new session number at login.
4. Log out by itself after a short idle time (use 20 seconds for the test).
5. "Saved" appears once after a redirect and is gone on refresh.
6. A cart: add items, a count in the header, empty the cart.
7. A `role` column: a member can view, only an admin can delete.
8. ⭐ "Your last visit was ..." from a cookie.

**Homework.** A) The flash message from blank. B) A favourites list or a cart for his topic site in the session, and roles on his admin pages.

**Star when:** he says what is in the cookie and what is on the server, and his site has a timeout, a flash message and one admin-only action.

### Lesson 76 · Defending the application

**Serves:** Infrastructure Programming 2, Advanced Web Applications, Web Application Testing.
**New terms:** vulnerability (ثغرة أمنية) · CSRF (تزوير الطلب: موقع آخر يرسل طلبًا باسمك) · token (رمز سرّي عشوائي) · brute force (التخمين بالقوة: تجربة كلمات مرور كثيرة) · rate limit (حدّ عدد المحاولات) · access control (التحكّم في الوصول) · ownership check (التحقّق من أن السجل ملك لهذا المستخدم) · error disclosure (كشف تفاصيل الخطأ للزائر) · OWASP (منظمة تنشر أشهر ثغرات الويب) · defence in depth (الدفاع بطبقات متعددة)

**Hook.** Build an unsafe login together in five minutes, gluing the visitor's text straight into the SQL. Then he types `' OR '1'='1` as the password and walks in with no password at all. Now aim the same trick at his real login from lesson 74, which uses a prepared statement. Nothing happens.

**Teach.** Five attacks, each with its defence. SQL injection: prepared statements, always. XSS: escape everything on output. CSRF: a hidden random token in every form that changes data, compared with the copy in the session. Broken access control: every page checks the login, the role, and whether this row belongs to this user (anyone can type `edit.php?id=7`). Brute force: count wrong passwords and make the attacker wait. Around those: never show a raw database error to a visitor, write it to a log file; use the `app` database user from lesson 62, never root; HTTPS on a real server. No single wall is enough, so he builds several.

**Practice.**
1. Attack the unsafe login, then repair it.
2. A page `evil.html` that you prepared sends a delete request while he is logged in. Add the token; the attack fails.
3. Change the `id` in the address to edit a row that is not his. Add the ownership check.
4. Five wrong passwords lock the login for one minute.
5. Replace the raw error with a friendly page and a line in the log file from lesson 66.
6. Connect as `app`, not root.
7. ⭐ A table: every page of his application against the five attacks.

**Homework.** A) The CSRF token from blank, notes allowed. B) Finish the security table for his topic application and fix every "no".

**Star when:** he shows each of the five attacks failing against his application and names the defence that stopped it.

### Lesson 77 · Build your own API

**Serves:** Web API Development, Infrastructure Programming 3.
**New terms:** web API (واجهة برمجية للويب: صفحة تعيد بيانات لا تصميمًا) · REST (أسلوب شائع لتنظيم عناوين الـ API) · HTTP method (نوع الطلب: GET، POST، PUT، DELETE) · status code (رمز الحالة: مثل 200 نجاح و404 غير موجود) · header (ترويسة الطلب أو الرد) · encode and decode (تحويل إلى JSON ومنه)

**Hook.** In lesson 46 he asked someone else's API for the weather. "Today other programs ask yours." Open his new `api/messages.php` in the browser: his guestbook as raw JSON. A phone app could now read his data.

**Teach.** A web API is a PHP page that returns JSON, not HTML: `header("Content-Type: application/json"); echo json_encode($rows);`. Reading JSON that arrives: `json_decode(file_get_contents("php://input"), true)`. The REST idea: one address for a thing, and the method says what to do. GET reads, POST creates, PUT updates, DELETE deletes: his CRUD from lesson 71 again. Status codes with `http_response_code()`: 200, 201, 400, 404.

**Practice.**
1. `api/messages.php` returns all messages as JSON.
2. `?id=5` returns one message, and a 404 with an error message if it does not exist.
3. A plain HTML page that loads the messages with `fetch` and builds the list with JavaScript. No page reload.
4. POST to the API from JavaScript to add a message, and see it appear without reloading.
5. ⭐ Open the Network tab and watch his own request and its status code.

**Homework.** A) The GET endpoint from blank, notes allowed. B) An API for his topic table, and one page that shows it with `fetch`.

**Star when:** a page of his shows data that arrived from his own API as JSON.

### Lesson 78 · REST done right

**Serves:** Web API Development.
**New terms:** resource (مورد: الشيء الذي يقدّمه الـ API) · collection (مجموعة الموارد من النوع نفسه) · route (مسار: عنوان يقابله كود) · PUT and PATCH (تحديث كامل وتحديث جزئي) · request body (جسم الطلب: البيانات المرسَلة) · stateless (بلا حالة: كل طلب يحمل كل ما يلزمه) · idempotent (تكرار الطلب لا يغيّر النتيجة) · error response (ردّ الخطأ بصيغة موحّدة) · versioning (ترقيم إصدارات الـ API)

**Hook.** Two designs for the same API. One: `getAllPlayers.php`, `deletePlayerNow.php?id=3`, `player_update2.php`. The other: `GET /players`, `DELETE /players/3`. With no documentation, which one could he guess the next address of?

**Teach.** A resource is a noun, in the plural. The method is the verb. Five routes cover everything: `GET /players`, `GET /players/3`, `POST /players`, `PUT /players/3`, `DELETE /players/3`. In plain PHP: one file that looks at `$_SERVER["REQUEST_METHOD"]` and at the id. The answer always carries the right status: 200, 201 created, 204 no content, 400 bad request, 401, 403, 404, 405 method not allowed, 500. Errors always have the same shape: `{"error": "..."}`. Input is checked as in lesson 68. Each request stands alone; that is what stateless means. From the page: `fetch(url, { method: "POST", headers: {...}, body: JSON.stringify(data) })`.

**Practice.**
1. Write the table of five routes for his topic.
2. Get all, and get one.
3. `POST` with a JSON body, checked, answering 201.
4. `PUT` to update, with 404 if the id does not exist.
5. `DELETE`, answering 204.
6. A wrong method gets 405.
7. One HTML page that adds, lists, edits and deletes through `fetch`, with no reload.
8. ⭐ Filtering: `?team=2&limit=5`.

**Homework.** A) "Get one, or 404" from blank, notes allowed. B) The full API for his topic table: five routes with the right status codes.

**Star when:** his API serves all five routes with correct status codes, shown from a page that never reloads.

### Lesson 79 · Keys and tokens: who is calling?

**Serves:** Web API Development.
**New terms:** API key (مفتاح الـ API: رمز يعرّف البرنامج الطالب) · bearer token (رمز يُرسَل مع كل طلب بعد تسجيل الدخول) · Authorization header (ترويسة التفويض) · JWT (رمز موقَّع يحمل بيانات المستخدم داخله) · expire (تنتهي صلاحيته) · CORS (قاعدة في المتصفح تسمح أو تمنع طلبات المواقع الأخرى) · origin (الأصل: عنوان الموقع الطالب) · unauthorized (غير مصرَّح: رمز 401) · forbidden (ممنوع: رمز 403)

**Hook.** Anyone who knows the address of his API can delete his data. A session with a login page works for a person in a browser, but a phone app is not a person in a browser. The hotel: the desk checks his passport once and gives him a key card. The card opens his door until checkout. The passport check is the login; the card is a token.

**Teach.** The simple way: an API key sent in a header, `X-API-Key`, checked against a table. The fuller way: `POST /login` with a username and password returns a long random token, saved in a `tokens` table with the user and an expiry time. The client then sends `Authorization: Bearer ...` with every request. The server reads the header and answers 401 if the token is missing or expired, and 403 if the user is known but not allowed. A JWT is a token that carries the user's data inside it, signed so it cannot be changed; he should know the name. CORS: a browser blocks a page on one site from calling an API on another unless the API allows it with `Access-Control-Allow-Origin`. Keys never go into front-end code or into Git.

**Practice.**
1. Reading stays public. Adding, editing and deleting need an API key; without it, 401.
2. `api/login.php` returns a token.
3. The protected routes check the bearer token.
4. Tokens that expire after two minutes, for the test.
5. A page with a login form that keeps the token in a variable and sends it in the header.
6. Open the page from another address, read the CORS error in the console, then allow it.
7. ⭐ 403: a member's token tries to delete.

**Homework.** A) The API key check from blank, notes allowed. B) Token login for his topic API and a page that logs in and adds a row. A made-up test password only.

**Star when:** his protected routes refuse a request without a token and accept one with it, and he explains 401 and 403.

### Lesson 80 · Trying and documenting an API

**Serves:** Web API Development, Web Application Testing.
**New terms:** API client (برنامج لتجربة الـ API مثل Postman) · saved request (طلب محفوظ يُعاد إرساله) · base URL (العنوان الأساسي للـ API) · environment variable (متغيّر بيئة: قيمة تتغيّر بين التجربة والنشر) · documentation (التوثيق: شرح مكتوب لطريقة الاستخدام) · example request and response (مثال طلب ومثال ردّ) · consumer (المستهلك: مَن يستخدم الـ API) · OpenAPI, Swagger (صيغة قياسية لتوثيق الـ API) · curl (أمر في الطرفية يرسل طلب HTTP)

**Hook.** Give him the documentation page of the weather API from lesson 46 and a task: tomorrow's highest temperature in Riyadh, in ten minutes, with no help. He can do it, because the documentation is good. Now he gives you his own API with no documentation, and you fail in front of him.

**Teach.** An API client such as Postman, or the Thunder Client extension inside VS Code, sends any request without a page: choose the method, the address, the headers and the body, press send, read the status and the answer. Save the requests in a folder. Keep the base URL and the token in variables. Then the documentation, one block per route: the method and address, what it does, the parameters, an example body, an example answer, the possible errors. It lives in a file `API.md`. Large teams write it in a standard format called OpenAPI. `curl` does the same from the terminal in one line.

**Practice.**
1. Send a GET to the weather API from the client.
2. The five routes of his API as saved requests.
3. Variables for the base URL and the token.
4. Send ten bad requests and record the status of each in a table.
5. Write `API.md`: five routes with examples.
6. **Role swap:** you use his API from the document alone. Every question you have to ask is a hole in the document. He fixes it.
7. ⭐ One `curl` command that lists his data.

**Homework.** A) Document one route from blank in the same format. B) Finish `API.md` in English, with the ten-case test table at the end.

**Star when:** another person uses his API successfully from his document alone.

### Lesson 81 · Objects in PHP (OOP)

**Serves:** Advanced Programming and Coding, Infrastructure Programming 3.
**New terms:** OOP (البرمجة كائنية التوجّه) · class (صنف: القالب) · object (كائن: نسخة مصنوعة من القالب) · property (خاصية) · method (دالة داخل الصنف) · constructor (الباني: يجهّز الكائن عند إنشائه) · inheritance (الوراثة: صنف يأخذ صفات صنف آخر) · encapsulation (التغليف: إخفاء التفاصيل الداخلية)

**Hook.** A cookie cutter and cookies, or the blank card template and the printed cards. The cutter is the class; every cookie is an object. Draw one blank card and fill in three.

**Teach.** `class`. Properties. `__construct`. Methods. `$this`. `new`. Then two words his course will use: inheritance (`class Goalkeeper extends Player` gets everything a Player has, plus more) and encapsulation (`private` hides a property so only the class's own methods can change it). He met all of this in JavaScript in lessons 41 and 42. Today is the PHP spelling, and lesson 82 puts it to work.

**Practice.**
1. A `Student` class with `name` and `score`.
2. A method `passed()` that returns true or false.
3. Five objects in an array, looped, printing who passed.
4. A method `card()` that returns the student as an HTML card.
5. `GraduateStudent extends Student` with one extra property.
6. ⭐ Make `score` private and add a `setScore()` that refuses numbers above 100.

**Homework.** A) The `Student` class from blank. B) A class for his topic with three properties and two methods. Record a one-minute voice note explaining class and object with his own example, in Arabic, using the English words.

**Star when:** he creates two objects from one class and calls a method on each.

### Lesson 82 · OOP in a real application

**Serves:** Infrastructure Programming 2 and 3, Advanced Programming and Coding.
**New terms:** model class (صنف النموذج: يمثّل جدولًا ويتعامل معه) · controller (المتحكّم: يستقبل الطلب ويقرّر ما يحدث) · MVC (نموذج، عرض، متحكّم: تقسيم التطبيق إلى ثلاث طبقات) · separation of concerns (فصل المسؤوليات: كل جزء له عمل واحد) · static method (دالة تُستدعى من الصنف مباشرة) · refactor (إعادة تنظيم الكود دون تغيير عمله) · namespace (فضاء أسماء: يمنع تصادم الأسماء) · autoload (تحميل الأصناف تلقائيًا) · Composer (مدير حِزَم PHP) · package (حزمة كود جاهزة)

**Hook.** Open his `admin.php`: HTML, SQL, checks and redirects, all in one file of 150 lines. Ask him to find the SQL that deletes. Then show a version where the page says `Message::delete($id);` and nothing else. "Same application. Which one do you want to repair at two in the morning?"

**Teach.** A class `Database` with a static method that returns the one PDO connection. A model class for each table: `Message::all()`, `Message::find($id)`, `Message::create($data)`, `update`, `delete`. The pages become thin: ask the model, show the result. This split has a name, MVC. The model holds the data and the SQL, the view is the HTML, the controller receives the request and decides. In the restaurant: the waiter is the controller, the kitchen is the model, the plate is the view. Every PHP framework, Laravel included, is built on this idea, and his Infrastructure Programming 3 course will probably use one. Changing the structure without changing what the code does is called refactoring: one small step, then test, then the next. Three names to know: namespaces, autoload, and Composer, the tool that installs packages.

**Practice.**
1. `Database::connect()`.
2. A `Message` model with `all()` and `find()`.
3. Add `create`, `update` and `delete`.
4. Rewrite `list.php` and `admin.php` to use the model. No SQL is left in the pages.
5. Split one page in two: the decisions on top, the HTML in a separate file that is included.
6. A parent class `Model` that holds the shared code, and `Player extends Model`.
7. ⭐ An autoload function, so he never writes `require` for a class again.

**Homework.** A) A model with `all()` and `find()` from blank, notes allowed. B) Refactor his topic CRUD to models and check that everything still works. One Arabic paragraph that explains MVC with the restaurant.

**Star when:** his pages hold no SQL, all data goes through model classes, and he explains MVC with his own example.

---

# Phase 12: Software engineering

Four lessons and a mock exam for his Intro to Software Engineering course. This course is examined on definitions and diagrams. He has done most of it in practice already; these lessons give it the names. It is a level 2 course, so pull this phase forward if his class reaches it first. Nothing here needs code.

### Lesson 83 · How software gets built: the life cycle and its models

**Serves:** Intro to Software Engineering.
**New terms:** software engineering (هندسة البرمجيات: بناء البرامج بطريقة منظّمة) · life cycle, SDLC (دورة حياة البرنامج: تحليل، تصميم، بناء، اختبار، نشر، صيانة) · deliverable (مُخرَج يُسلَّم في نهاية مرحلة) · process model (نموذج العمل: ترتيب تنفيذ المراحل) · waterfall (نموذج الشلّال: مرحلة بعد مرحلة بلا رجوع) · iterative (تكراري: دورات متتالية تحسّن المنتج) · agile (الطريقة الرشيقة: العمل على دفعات صغيرة) · Scrum (سكرم: أشهر طرق العمل الرشيق) · sprint (دفعة عمل قصيرة من أسبوع إلى أربعة) · backlog (قائمة الأعمال المنتظرة) · product owner (مالك المنتج: يمثّل العميل ويرتّب الأولويات) · stakeholder (صاحب مصلحة: كل مَن يهمّه المشروع)

**Hook.** Two jobs. Building a house: nobody changes the foundations after the roof is on, so everything is planned first. Cooking for guests: he tastes, adjusts, tastes again. Software can be built either way. Then the sad story every teacher tells: a team spends two years building exactly what was written down, and on delivery day nobody wants it any more.

**Teach.** Software engineering is more than coding: it is building software that works, on time, that other people can maintain. The six phases, each with what it hands over: requirements (a requirements document), design (diagrams), implementation (code), testing (a test report), deployment (the release), maintenance (updates). Waterfall does the phases once, in order: clear and well documented, but the client sees the product late and changes are expensive. Iterative models repeat the phases in small rounds. Agile is the best known: working software early, the client close by, change welcomed. Scrum is one way to do agile: a product owner, a team, a backlog, sprints, a short daily meeting, a review at the end of each sprint. Neither is always right: fixed, well-known requirements suit waterfall; unclear or changing ones suit agile.

**Practice.**
1. Twelve activity cards placed into the six phases.
2. Match each phase to its deliverable.
3. A waterfall and agile comparison table with five rows, which he fills in.
4. Five project stories. Which model, and why?
5. A ten-minute sprint on his topic site: a backlog of six sticky notes, choose two, do them, review.
6. Which phase was each thing he did in lesson 25, the client brief?
7. ⭐ A stand-up in three English sentences: "Yesterday I ... Today I will ... My problem is ..."

**Homework.** A) The six phases and their deliverables from memory. B) One page comparing waterfall and agile, in Arabic with the English terms. Ask one working adult how their work is planned, and decide which model it is closer to.

**Star when:** he names the six phases in order with their deliverables, and argues for one model for a project story he has not heard.

### Lesson 84 · Requirements: what exactly should it do?

**Serves:** Intro to Software Engineering.
**New terms:** functional requirement (متطلَّب وظيفي: ما يفعله النظام) · non-functional requirement (متطلَّب غير وظيفي: كيف يكون النظام، مثل السرعة والأمان) · elicitation (استخلاص المتطلبات من الناس) · questionnaire (استبيان) · user story (قصة مستخدم: «كزائر، أريد أن… لكي…») · acceptance criteria (معايير القبول: كيف نعرف أن المتطلَّب تحقّق) · ambiguous (غامض: يحتمل أكثر من معنى) · priority (الأولوية) · project scope (نطاق المشروع: ما يدخل فيه وما لا يدخل) · SRS (وثيقة مواصفات المتطلبات) · use case (حالة استخدام: ما يفعله مستخدم معيّن بالنظام) · actor (الفاعل: مَن يستخدم النظام)

**Hook.** "Draw a house with a tree. Thirty seconds." You draw one too, without looking. Compare: different houses, different trees, different sides. The sentence felt clear to both of you. Most software that fails was built correctly from an unclear sentence.

**Teach.** A functional requirement says what the system does ("a member can borrow a book"). A non-functional one says how well: speed, security, ease of use, reliability. Ways to collect them: interviews, questionnaires, watching people work, reading the old forms. A good requirement is clear, about one thing, and testable: "the site is fast" is bad, "a page opens in two seconds" is good. A user story with acceptance criteria is the agile way to write one. Priority in four words: must, should, could, will not for now. Scope is the fence around the project; work that slips in without anyone deciding is how projects run late. The formal document is the SRS: purpose, users, functional list, non-functional list, limits.

**Practice.**
1. Sort twelve requirements into functional and non-functional.
2. Rewrite five vague requirements so that each can be tested.
3. He interviews you for ten minutes as the client of a football pitch booking app and writes eight requirements.
4. Four of them as user stories with acceptance criteria.
5. Mark all eight: must, should, could, will not.
6. A one-page SRS: purpose, users, the two lists, and what is out of scope.
7. ⭐ Find the two requirements that contradict each other in a list you prepared.

**Homework.** A) Five functional and three non-functional requirements for a library system, from blank. B) A one-page SRS for his own topic site.

**Star when:** he writes testable requirements from an interview and sorts functional from non-functional without a mistake.

### Lesson 85 · UML: drawing the system

**Serves:** Intro to Software Engineering.
**New terms:** design (التصميم: كيف سيُبنى النظام) · architecture (المعمارية: الأجزاء الكبيرة وكيف تتصل) · UML (لغة النمذجة الموحّدة: رسوم قياسية لوصف النظام) · use case diagram (مخطط حالات الاستخدام) · class diagram (مخطط الأصناف) · activity diagram (مخطط النشاط: خطوات العمل) · sequence diagram (مخطط التتابع: الرسائل بين الأجزاء بالترتيب) · association (ارتباط بين صنفين) · multiplicity (التعدّد: كم كائنًا يقابل كم) · lifeline (خط الحياة في مخطط التتابع) · include and extend (علاقتا التضمين والتمديد بين حالات الاستخدام)

**Hook.** He already draws three kinds of diagram: flowcharts (lesson 10), ER diagrams (lesson 50) and class trees (lesson 42). UML is the set of drawings the whole profession agreed on. Show four drawings of the same cash machine and ask what question each one answers.

**Teach.** Design starts with architecture, the big parts. His own application has three: what the visitor sees, the PHP that decides, and the database. Then four diagrams. Use case diagram: who uses the system and for what; stick figures for actors, ovals for use cases, a box for the system, `include` for a step that always happens and `extend` for one that sometimes does. Class diagram: a box in three parts (name, attributes, methods), `+` for public and `-` for private, a hollow arrow for inheritance, a line with numbers such as `1` and `*` for association. Activity diagram: the flowchart's cousin, with a black dot to start and decisions on the way. Sequence diagram: the parts stand in a row, each with a lifeline going down, and arrows show the messages in time order. It is the trip of a click from lesson 3, drawn properly.

**Practice.**
1. Four diagrams on cards: he names each and says which question it answers.
2. A use case diagram for a library with two actors, a member and a librarian.
3. A class diagram of his `Player` and `Goalkeeper` from lesson 42, with the `+` and `-` signs.
4. An activity diagram for "borrow a book", with one decision.
5. A sequence diagram of a login on his own site: browser, `login.php`, database.
6. Read a class diagram and write the empty classes in code.
7. ⭐ Find three mistakes in a use case diagram you prepared.

**Homework.** A) The library use case diagram from memory. B) All four diagrams for his topic site.

**Star when:** he draws a use case diagram and a class diagram for a system described in words, and reads a sequence diagram aloud correctly.

### Lesson 86 · Quality, maintenance and running a project

**Serves:** Intro to Software Engineering, Web Application Testing.
**New terms:** software quality (جودة البرمجيات) · verification and validation (التحقّق والمصادقة: بنيناه صحيحًا، وبنينا الشيء الصحيح) · unit testing (اختبار الوحدة: أصغر جزء وحده) · integration testing (اختبار التكامل: الأجزاء معًا) · system testing (اختبار النظام كاملًا) · acceptance testing (اختبار القبول: العميل يوافق) · maintenance (الصيانة) · corrective, adaptive, perfective, preventive (أنواع الصيانة: تصحيحية، تكيّفية، تحسينية، وقائية) · estimate (تقدير الوقت والتكلفة) · milestone (محطة رئيسية في الجدول) · Gantt chart (مخطط غانت: المهام على خط الزمن) · risk (خطر محتمل على المشروع)

**Hook.** A typing mistake caught while he writes costs ten seconds. The same mistake caught by a tester costs an hour. Found by a customer after release, it costs a day, an apology and sometimes the customer. The later a bug is found, the more it costs, and that is why quality is planned from the first day.

**Teach.** Two questions: verification asks "did we build it right?", validation asks "did we build the right thing?". Four levels of testing, from small to large: unit, integration, system, acceptance. The V-model draws each level opposite the phase it checks. Most of a program's life is maintenance, in four kinds: corrective (fix a bug), adaptive (a new browser or law), perfective (make it better), preventive (tidy it before it breaks). Running a project: break it into tasks, estimate each, set milestones, draw a Gantt chart, and keep a risk list (what could go wrong, how likely, what we would do). The usual roles: analyst, designer, developer, tester, project manager.

**Practice.**
1. Eight testing stories matched to the four levels.
2. Eight change requests matched to the four kinds of maintenance.
3. A Gantt chart on paper for a five-page site in two weeks.
4. A risk table for his final project: five risks, how likely, the plan.
5. Ten tasks given to the five roles.
6. He estimates three small tasks, does one, and compares. Estimating is hard for everyone.
7. ⭐ Draw the V-model and join each phase to its test level.

**Homework.** A) The four test levels and the four kinds of maintenance from memory, each with an example. B) A Gantt chart and a risk table for the next improvements to his topic site.

**Star when:** he puts any test or change into the right level or kind, and builds a small Gantt chart with milestones.

### Lesson 87 · 🚩 Mock exam: software engineering and database theory

**Serves:** Intro to Software Engineering, Database Principles.
**New terms:** short answer (إجابة قصيرة) · discuss (ناقِش) · justify (علِّل: اذكر السبب) · advantages and disadvantages (المزايا والعيوب) · label the diagram (سمِّ أجزاء المخطط) · scenario (سيناريو: قصة قصيرة يُبنى عليها السؤال) · list the steps (اذكر الخطوات بالترتيب)

**Hook.** Two courses that are examined with a pen, not a keyboard. Put the weak list from lessons 12 and 13 on the table: the same habits apply. Underline the command word, answer what was asked, and draw neatly.

**Practice.**
1. Paper A, software engineering, 40 minutes: fifteen multiple choice questions; define five terms; compare waterfall and agile; from a scenario, write four functional and two non-functional requirements; draw a use case diagram.
2. Paper B, database theory, 40 minutes: ten multiple choice questions; draw an ER diagram from a paragraph; take a table to 3NF; write `CREATE TABLE` for two joined tables; explain ACID; write three queries on paper.
3. Mark both together and make the weak list.
4. Re-teach the weakest question from each paper.

**Boss.** 70 out of 100 in each paper.

**English corner (writing).** The advantages paragraph, four sentences: "One advantage of agile is ... Another advantage is ... One disadvantage is ... I would choose it when ..."

**Homework.** A) Redo the weakest question from each paper, from blank. B) One summary page for software engineering and one for databases.

**Star when:** the boss is passed.

---

# Phase 13: User experience

Three lessons for his User Experience Foundations course. Lessons 24 and 25 gave him the basics; these give him the method.

### Lesson 88 · Users first: research and personas

**Serves:** User Experience Foundations.
**New terms:** design thinking (التفكير التصميمي: تعاطف، تحديد، أفكار، نموذج، اختبار) · empathy (التعاطف: فهم شعور المستخدم وحاجته) · user research (بحث المستخدمين: معرفة مَن هم وماذا يحتاجون) · target audience (الجمهور المستهدف) · survey (استطلاع رأي) · observation (الملاحظة: مراقبة المستخدم وهو يعمل) · persona (شخصية نموذجية تمثّل فئة من المستخدمين) · pain point (نقطة ألم: ما يزعج المستخدم) · user journey (رحلة المستخدم: خطواته من البداية إلى الهدف) · information architecture (هندسة المعلومات: تنظيم المحتوى والتنقّل) · site map (خريطة الموقع)

**Hook.** "Draw the screen for booking a football pitch. Three minutes." Then: "Your grandfather has to use it." He redraws. "Now a boy of twelve with his father's phone." He redraws again. The first drawing was made for himself. User experience begins when he stops doing that.

**Teach.** Design thinking has five steps: empathise, define, ideate, prototype, test. Today is the first two. Research: an interview with open questions ("Tell me about the last time you booked something"), never questions that suggest the answer; watching someone use a site; a survey when he needs many answers. The findings become a persona, a one-page invented person who stands for a group: name, age, goal, what annoys them, their device, one sentence in their own words. A journey map lays out their steps and how they feel at each one; the low points are the pain points. Then the content: what goes where, drawn as a site map, a tree of pages.

**Practice.**
1. Six interview questions. Rewrite the closed ones as open ones.
2. He interviews you or a family member for ten minutes about how they book or order something.
3. Two persona cards for two different people.
4. A journey map for one booking, with a line that goes up and down for the feeling.
5. Three pain points, each turned into a question that starts "How might we ...".
6. Card sorting: fifteen content cards for his topic site sorted into groups, then drawn as a site map.
7. ⭐ His site map now beside the one the cards gave him. What moves?

**Homework.** A) A persona card from blank. B) Interview two real people about what they would want from his topic site. Two personas and one journey map.

**Star when:** he builds a persona and a journey map from a real interview and names three pain points.

### Lesson 89 · From sketch to prototype

**Serves:** User Experience Foundations.
**New terms:** sketch (رسم يدوي سريع) · low fidelity and high fidelity (دقّة منخفضة ودقّة عالية) · mockup (تصميم ثابت بالألوان والخطوط النهائية) · clickable prototype (نموذج أولي يمكن النقر فيه) · Figma (برنامج تصميم واجهات يعمل في المتصفح) · frame (إطار: شاشة واحدة في Figma) · component (مكوّن يُصنع مرة ويُعاد استخدامه) · style guide (دليل الأسلوب: الألوان والخطوط والأزرار) · visual hierarchy (التسلسل البصري: الأهم يُرى أولًا) · white space (المساحة الفارغة حول العناصر) · call to action (زر الفعل الرئيسي في الصفحة)

He makes his own free Figma account for this lesson.

**Hook.** Fold a sheet into eight boxes. Eight different ideas for one screen in eight minutes, one minute each, ugly on purpose. Paper costs nothing and code costs days, so the bad ideas should die on paper.

**Teach.** The ladder: a sketch, then a wireframe in grey boxes (lesson 25), then a mockup with real colours and type, then a prototype he can click. Go up only when the step below is agreed. What makes a screen easy on the eye: hierarchy (the most important thing is the biggest), contrast, alignment, things that belong together sit together, the same thing looks the same everywhere, and white space. Two fonts, three colours, one main button per screen. Design for the phone first. Figma: a frame is a screen; rectangles, text and images; a component for anything used twice; links between frames in Prototype mode; Present to try it; Share to send a link. A style guide is one frame that holds his colours, fonts and buttons.

**Practice.**
1. Eight ideas in eight minutes for the home screen of the pitch booking app.
2. Choose the best and wireframe three screens on paper: home, choose a time, confirm.
3. In Figma: three phone frames in grey boxes.
4. A small style guide: three colours and two fonts. Apply it.
5. One button component used on all three screens.
6. Link the screens and try the prototype on his phone.
7. ⭐ Find the hierarchy mistakes in two screens you prepared.

**Homework.** A) Wireframes of three screens of an app he uses, from memory. B) A clickable prototype of a better home page and one inner page for his topic site, with a style guide.

**Star when:** he makes a three-screen prototype that another person can click through to reach a goal.

### Lesson 90 · Is it easy? Heuristics and usability testing

**Serves:** User Experience Foundations, Web Application Testing.
**New terms:** heuristic (قاعدة عامة مجرَّبة للحكم على التصميم) · heuristic evaluation (تقييم التصميم بالقواعد) · usability test (اختبار سهولة الاستخدام مع شخص حقيقي) · think aloud (التفكير بصوت مسموع أثناء الاستخدام) · error prevention (منع الخطأ قبل وقوعه) · recognition rather than recall (التعرّف بدل التذكّر) · success rate (نسبة النجاح في المهمة) · severity (شدّة المشكلة) · affordance (إيحاء الشكل بطريقة الاستخدام) · A/B test (مقارنة نسختين لمعرفة الأفضل)

**Hook.** A door with a handle that must be pushed. Everyone pulls it first. Then someone sticks on a sign that says PUSH. "If a design needs a sign to explain it, the design failed. Find me three of those doors on your phone."

**Teach.** Nielsen's ten heuristics, each in a few words: show what is happening; speak the user's language; give an undo and a way out; be consistent; prevent errors; let people recognise, not remember; give shortcuts to experts; keep it simple; help people recover from errors; offer help. An evaluation walks through a design and names every place a rule is broken, with a severity from 1 to 4. A usability test is different: real people do real tasks. Three to five people are enough. Give a task, not instructions ("book a pitch for Friday evening"). Ask them to think aloud. Do not help. Record whether they succeeded, how long it took, and where they stopped. Fix the worst problems and test again.

**Practice.**
1. Ten problem cards matched to the ten heuristics.
2. A heuristic evaluation of a site he uses every week: five problems, each with the rule and a severity.
3. Three tasks for his prototype from lesson 89.
4. You test it and think aloud. He stays silent and takes notes.
5. A results table: task, success, time, problems.
6. Fix the two worst problems in the prototype.
7. ⭐ Check the colour contrast of his site with a contrast checker.

**Homework.** A) The ten heuristics from memory, one Arabic line each. B) A usability test of his topic site with two people and three tasks. A results table, and two things fixed.

**Star when:** he runs a usability test without helping the tester, reports the problems by heuristic, and fixes the worst one.

---

# Phase 14: Testing

Four lessons for his Web Application Testing course. He has been testing since lesson 30; this is the course's vocabulary and its methods.

### Lesson 91 · The kinds of testing

**Serves:** Web Application Testing.
**New terms:** quality assurance, QA (ضمان الجودة) · defect (عيب: خطأ وُجد في المنتج) · functional testing (الاختبار الوظيفي: هل يعمل كما يجب؟) · non-functional testing (الاختبار غير الوظيفي: السرعة والأمان وسهولة الاستخدام) · black box (الصندوق الأسود: اختبار دون رؤية الكود) · white box (الصندوق الأبيض: اختبار مع معرفة الكود) · manual testing (اختبار يدوي) · automated testing (اختبار آلي: كود يختبر كودًا) · smoke test (اختبار الدخان: فحص سريع أن الأساسيات تعمل) · regression testing (اختبار الانحدار: التأكد أن الجديد لم يكسر القديم) · performance testing (اختبار الأداء) · load testing (اختبار الحِمل: مستخدمون كثيرون معًا) · compatibility testing (اختبار التوافق مع المتصفحات والأجهزة)

**Hook.** Give him a login form and two minutes. "Is it correct?" He tries one good login and says yes. Then you break it six ways while he watches. Testing can show that bugs exist. It can never show that there are none.

**Teach.** Nobody can test everything, so testers choose, and they test early. A map of the kinds. By what is tested: functional (does it do the job) and non-functional (performance, load, security, usability, compatibility). By what the tester knows: black box, white box. By who does it: manual, automated. By size: unit, integration, system, acceptance, from lesson 86. By moment: a smoke test after every change, regression testing so that old features still work, a retest after a fix. On the web there is more to check: several browsers, several screen sizes, every link, every form, a slow connection. DevTools can pretend the network is slow, and Lighthouse gives a page marks for speed and accessibility.

**Practice.**
1. Fifteen testing stories sorted into kinds.
2. A smoke test for his application: six checks that take two minutes.
3. Compatibility: his site in two browsers and three sizes, in a table.
4. Slow the network in DevTools. What does a visitor see?
5. Run Lighthouse, read the four scores, and choose one thing to fix.
6. Check every link on five pages by hand.
7. Change one thing, then run the smoke test again.
8. ⭐ Test his leap-year function as a black box, then as a white box. What changed in how he chose the values?

**Homework.** A) The map of kinds from memory, drawn as a tree. B) A compatibility table and a Lighthouse report for his topic site, with two findings fixed.

**Star when:** he names the kind of any test described to him, and has run a smoke test, a compatibility check and a speed check on his own site.

### Lesson 92 · Test cases and bug reports, done professionally

**Serves:** Web Application Testing.
**New terms:** test scenario (سيناريو اختبار: موقف يُختبَر) · precondition (شرط مسبق قبل بدء الاختبار) · test data (بيانات الاختبار) · positive and negative test (اختبار بمدخل صحيح واختبار بمدخل خاطئ) · equivalence partitioning (تقسيم التكافؤ: قيمة واحدة تمثّل كل فئة) · boundary value (القيمة الحدّية: عند حافة المدى) · decision table (جدول القرار: كل تركيبات الشروط) · steps to reproduce (خطوات إعادة إظهار الخطأ) · severity and priority (شدّة الخطأ وأولوية إصلاحه) · bug life cycle (دورة حياة الخطأ: جديد، مُسنَد، مُصلَح، مُغلَق) · traceability (التتبّع: ربط كل اختبار بمتطلَّبه) · coverage (التغطية: كم من النظام اختُبر)

**Hook.** Two bug reports. One says: "The site does not work!!". The other says what was done, in numbered steps, what should have happened, what happened, in which browser, with a screenshot. Which one gets fixed today?

**Teach.** A formal test case has a number, a title, a precondition, steps, data, the expected result, the actual result and a status. Choosing the values is the skill. Equivalence partitioning: for an age from 15 to 80 there are three groups (too low, valid, too high), and one value from each is enough. Boundary values: bugs live at the edges, so test 14, 15, 80 and 81. A decision table lists every combination of conditions, for example the four cases of a login. A professional bug report: title, steps to reproduce, expected, actual, environment, evidence, severity and priority. They are not the same: a spelling mistake in the site's name is low severity and high priority. A bug moves through a life cycle from new to closed. Traceability links every requirement to the tests that prove it.

**Practice.**
1. Partitions and boundaries for an age field, a password of 8 to 20 characters, and a quantity from 1 to 10.
2. A decision table for a login.
3. Twelve formal test cases for his registration form from lesson 68.
4. Run them and record the results. (Plant two bugs in the form before the lesson.)
5. A full bug report for each failure.
6. Severity and priority for eight bugs on cards.
7. Link the test cases to the requirements in his SRS from lesson 84.
8. ⭐ Find the requirement that has no test.

**Homework.** A) Partitions and boundary values for a discount code of 5 to 10 letters. B) Fifteen test cases for the login and the CRUD of his topic application, and three bug reports.

**Star when:** he derives test cases with partitions and boundaries for a field he has not seen, and writes a bug report that another person can reproduce.

### Lesson 93 · Code that tests code

**Serves:** Web Application Testing, Advanced Programming and Coding.
**New terms:** assertion (تأكيد: سطر يقول «يجب أن يساوي الناتج كذا») · test suite (مجموعة اختبارات تعمل معًا) · test runner (مشغِّل الاختبارات) · testing framework (إطار اختبار مثل Jest و PHPUnit) · edge case (حالة حدّية نادرة) · test-driven development, TDD (كتابة الاختبار قبل الكود) · red, green, refactor (أحمر، ثم أخضر، ثم تنظيم الكود) · mock (بديل مزيّف لجزء حقيقي أثناء الاختبار) · continuous integration, CI (التكامل المستمر: الاختبارات تعمل تلقائيًا مع كل تغيير)

**Hook.** He "improves" one function in `toolbox.js`. Something else breaks quietly, and he does not notice for a week. Now the same change with a test file beside it: one refresh, and a red line names the broken function within a second. "A test is a robot that checks everything again, every time, and never gets bored."

**Teach.** An assertion compares what the code gave with what it should give. He writes his own tiny tool first: `check(name, actual, expected)` prints a green tick or a red cross. Each test has three parts: prepare, act, check. Good tests include the edge cases: zero, empty, negative, very large. Real projects use a testing framework, Jest for JavaScript and PHPUnit for PHP, where a test reads `expect(sum(2, 3)).toBe(5)`. Test-driven development turns the order around: write a failing test (red), write just enough code to pass (green), tidy up (refactor). Things that are hard to test alone, such as a database, are replaced by a mock. On a team, the tests run by themselves on every change; that is continuous integration.

**Practice.**
1. Write `check()`.
2. Six tests for his leap-year function.
3. Tests for `average`, including the empty array that throws (lesson 36).
4. Plant a bug and watch the red cross appear.
5. Test first: five tests for `isStrongPassword`, then the function.
6. The same `check()` in PHP, for his validation from lesson 68.
7. A page `tests.html` that runs everything and shows how many passed and failed.
8. ⭐ Read a real Jest test file and say what each line checks.

**Homework.** A) `check()` and three tests from blank. B) A test file for `toolbox.js` with at least fifteen tests, and one new function written test first.

**Star when:** his tests catch a bug you planted, and he writes one function test first.

### Lesson 94 · Security testing

**Serves:** Web Application Testing, Advanced Web Applications.
**New terms:** penetration test (اختبار الاختراق: مهاجمة النظام بإذن صاحبه) · ethical hacking (الاختراق الأخلاقي: بإذن ولغرض الحماية) · attack surface (سطح الهجوم: كل مدخل يمكن مهاجمته) · payload (حمولة: النص الذي يُحقَن في الهجوم) · injection (الحقن) · broken access control (تحكّم وصول مكسور) · misconfiguration (إعدادات خاطئة تفتح ثغرة) · sensitive data (بيانات حسّاسة) · OWASP Top 10 (قائمة أخطر عشر ثغرات في الويب) · security report (تقرير الأمان: ما وُجد وكيف أُصلح)

**The rule of this lesson.** He attacks only his own application, on his own laptop. Testing a site that belongs to someone else without written permission is a crime under the Saudi Anti-Cyber Crime Law. A thief and a locksmith know the same things; the difference is permission.

**Hook.** Write that rule on the board and have him read it aloud. Then hand him his own application: "You built the walls in lesson 76. Today you are paid to climb them."

**Teach.** OWASP publishes a list of the ten most dangerous web weaknesses and renews it every few years. The ones he can test today: injection (SQL and XSS), broken access control, weak login, misconfiguration (raw errors on screen, default passwords, a folder that lists its files), sensitive data in the open (passwords stored as plain text, no HTTPS), old software. The method: first map the attack surface, which is every form field, every value in an address, every cookie, every upload and every API route. Then try payloads on each one, write down what happened, fix, and test again. Professionals also use scanners such as OWASP ZAP; he only needs the name.

**Practice.** On his own application on localhost only.
1. Map the attack surface: list every input.
2. Three SQL injection payloads in every field and every address value.
3. Two XSS payloads in every field that is shown again later.
4. Access control: every admin address while logged out, and every `id` while logged in as another user.
5. The upload tests from lesson 73.
6. Every protected API route with no token and with an expired one.
7. Misconfiguration: are raw errors shown? Can the `uploads` folder be listed? Is the database user still root?
8. The security report: a table of finding, severity, fix.
9. ⭐ **Role swap:** you attack for ten minutes while he watches the log file.

**Homework.** A) The attack surface of the guestbook from blank. B) The full security report for his topic application, every finding fixed and tested again.

**Star when:** he hands over a security report on his own application in which every test is recorded and every finding is fixed.

---

# Phase 15: Git and GitHub

His Version Control course. Lesson 97 is the boss in the middle: the day his site goes live.

### Lesson 95 · Save points

**Serves:** Version Control (Git).
**New terms:** version control (إدارة الإصدارات: حفظ تاريخ كل تغيير في الكود) · repository, repo (مستودع: مجلد المشروع مع تاريخه) · commit (إيداع: نقطة حفظ مع رسالة) · history, log (السجل) · staging (التجهيز قبل الإيداع) · restore (استرجاع) · terminal (الطرفية: نافذة الأوامر)

**Hook.** Show a folder: `site_final`, `site_final2`, `site_REAL_final`, `site_final_use_this`. Everyone has done it. Then the video-game idea: a save point before every boss. Git gives his code save points, with notes.

**Teach.** `git init`, `git status`, `git add`, `git commit -m`, `git log`, `git diff`, `git restore`. The three places: working folder, staging, repository. A good message says what changed.

**Practice.**
1. Turn his `site` folder into a repository. First commit.
2. Change a colour, commit. Add a section, commit. Read the log.
3. Time travel: wreck the home page badly, then bring it back with `git restore`.
4. Good or bad? Sort ten commit messages you prepared ("stuff", "fix", "add contact form").
5. ⭐ See exactly what changed with `git diff` before committing.

**Homework.** A) New folder, new repo, two commits, from memory. B) A three-day streak: one small improvement to his site and one commit each day, with a clear English message.

**Star when:** he commits a change and undoes another without help.

### Lesson 96 · Branches: try things without fear

**Serves:** Version Control (Git).
**New terms:** branch (فرع: نسخة جانبية للتجربة) · main branch (الفرع الرئيسي) · git switch (الانتقال إلى فرع آخر) · merge (دمج الفرع في الأصل) · fast-forward (دمج مباشر بلا إيداع جديد) · HEAD (المؤشّر على مكانك الحالي في السجل) · graph (رسم السجل كشجرة) · `.gitignore` (ملف يحدّد ما يتجاهله Git) · version tag (وسم إصدار مثل v1.0) · feature (ميزة جديدة)

**Hook.** In a game he keeps a safe save and tries the dangerous path on a second one. If it goes badly, the safe save is untouched. Draw a railway line that splits in two and joins again. That is a branch and a merge.

**Teach.** `git branch`, `git switch -c feature/gallery`, commits on the branch, `git switch main`. Switching really changes the files in the folder, and that surprises everyone the first time. `git merge`. Deleting a finished branch. Seeing the shape: `git log --oneline --graph --all`. `HEAD` is "where I am now". Branch names that say what they are for: `feature/gallery`, `fix/navbar`. The `.gitignore` file lists what Git must never save: the `uploads` folder, and any file with a password in it. A secret that was committed once stays in the history, so it must never go in. A tag marks a version: `git tag v1.0`.

**Practice.**
1. A branch `feature/gallery` with two commits.
2. Switch to `main`: the gallery is gone from the folder. Switch back: it returns.
3. Merge it into `main`.
4. Show the graph, and he draws the same shape on paper.
5. Two branches open at once, both merged.
6. A `.gitignore` for `uploads/` and a file `secrets.txt`. Prove with `git status` that Git no longer sees them.
7. Tag the site `v1.0`.
8. ⭐ Throw away an experiment: delete a branch that was never merged.

**Homework.** A) Branch, commit and merge from memory in a new folder. B) Every new thing on his site this week is built on its own well-named branch. Draw the graph at the end of the week.

**Star when:** he creates a branch, commits on it, merges it back and shows it in the graph, alone.

### Lesson 97 · 🚩 Boss: live on the internet (and what the cloud is)

**Serves:** Version Control (Git), Cloud Computing Basics, English Communication Skills.
**New terms:** branch (فرع: نسخة جانبية للتجربة) · merge (دمج الفرع في الأصل) · remote (المستودع البعيد على الإنترنت) · push (رفع) · pull (سحب) · clone (نسخ مستودع إلى جهازك) · cloud (السحابة: خوادم يملكها غيرك وتستخدمها عبر الإنترنت) · hosting (الاستضافة: وضع موقعك على خادم يعمل دائمًا) · deploy (نشر الموقع) · IaaS, PaaS, SaaS (أنواع الخدمات السحابية: بنية، منصة، برنامج جاهز)

**Hook.** Open the GitHub page of a famous project and its history: thousands of people, one codebase. Then: "By the end of today your site has a real address, and you can send it to anyone in the world."

**Teach.** Branches: `git branch`, `git switch`, `git merge`. Remote, `git push`, `git pull`, `git clone`. Then the cloud, in ten minutes. His laptop is off at night; a site needs a computer that never sleeps. Renting one is hosting, and those rented computers are the cloud. Three kinds, with things he already uses: **SaaS** is a finished program you just use (Gmail, WhatsApp); **PaaS** is a place that runs your code for you (GitHub Pages, today); **IaaS** is a bare server you set up yourself. The big providers: AWS, Microsoft Azure, Google Cloud. GitHub Pages serves HTML, CSS and JavaScript only, so today's live site is his front end; PHP needs a host that runs PHP.

**Practice.**
1. A branch `experiment`: change the layout. Switch back: the old site is still there. Merge it if he likes it.
2. He creates his own GitHub account.
3. Push the site.
4. Turn on GitHub Pages (Settings, Pages, deploy from the main branch) and open his live address on his phone.
5. Sort six services into SaaS, PaaS or IaaS.

**Boss.** His site opens on a phone from the live link, and the repository shows at least 8 clear commits.

**English corner (writing).** A `README.md` in English, five lines: the project name, what it is, what it is built with, how to open it, his name. This is the first thing an employer reads.

**Homework.** A) One more change, commit, push, and see it update online. B) Send the link to three people. Write their replies in `notes.md`.

**Star when:** the boss is passed.
**Show:** the link. This is the biggest moment of the course; make something of it.

### Lesson 98 · Conflicts and undo

**Serves:** Version Control (Git).
**New terms:** conflict (تعارض: تغييران مختلفان في السطر نفسه) · conflict markers (علامات التعارض التي يكتبها Git داخل الملف) · resolve (حلّ التعارض) · amend (تعديل آخر إيداع) · git reset (إرجاع الفرع إلى إيداع سابق) · revert (إيداع جديد يعكس إيداعًا قديمًا) · stash (تخبئة تغييرات غير مكتملة مؤقتًا) · force push (رفع بالقوة: قد يمحو عمل الآخرين) · abort (إلغاء العملية والرجوع كما كنت)

**Hook.** Two branches change the same line of the same file. He merges, and Git stops and fills the file with `<<<<<<<` and `>>>>>>>`. Let him feel the panic for ten seconds. Then: "Nothing is broken. Git is asking you one question: which line do you want?"

**Teach.** A conflict happens when two changes touch the same lines. Reading the markers: the part under `<<<<<<< HEAD` is his, the part after `=======` is the incoming one. He edits the file to what it should be, then `git add` and `git commit`. VS Code offers buttons: accept current, accept incoming, accept both. `git merge --abort` goes back to before the merge. Then undo, by situation. Changed but not staged: `git restore file`. Staged: `git restore --staged file`. A wrong message on the last commit: `git commit --amend`. Committed but not pushed: `git reset --soft HEAD~1`. Already pushed: `git revert`, which adds a new commit that undoes the old one. Half-finished work in the way: `git stash` and `git stash pop`. One rule: never rewrite history that has been pushed, and never force push to a shared branch.

**Practice.**
1. Make a conflict on purpose with two branches and resolve it by hand.
2. A second one, resolved with the VS Code buttons.
3. A conflict with GitHub: edit the README on the website and on his laptop, pull, resolve, push.
4. One exercise for each kind of undo.
5. Start a merge and abort it.
6. Stash, switch branch, come back, pop.
7. Eight situations on cards: which command?
8. ⭐ Bring back a file that was deleted three commits ago.

**Homework.** A) Create and resolve a conflict from memory. B) An "undo card" for his desk: the situation in Arabic, the command beside it. Three Bug Jar entries about Git mistakes he fixed.

**Star when:** he resolves a conflict calmly and alone, and chooses the right undo for three situations.

### Lesson 99 · Working with others: pull requests

**Serves:** Version Control (Git), English Communication Skills.
**New terms:** collaborator (مشارك له صلاحية على المستودع) · fork (نسخة من مستودع غيرك في حسابك) · pull request, PR (طلب دمج: اقتراح تغيير للمراجعة) · code review (مراجعة الكود قبل قبوله) · issue (بلاغ أو مهمة مسجّلة في المشروع) · upstream (المستودع الأصلي الذي نُسخ منه) · git fetch (جلب التغييرات دون دمجها) · workflow (سير العمل المتّفق عليه في الفريق) · contribution (مساهمة) · Markdown (صيغة كتابة بسيطة لملفات مثل README)

**Hook.** Open the pull requests of a famous open source project: strangers proposing changes, others commenting, someone approving. "Every software company works like this. Nobody pushes straight to the main branch."

**Teach.** The loop that teams use: an issue describes the job; a branch is made for it; commits; the branch is pushed; a pull request is opened; a teammate reviews and comments; fixes are pushed; it is merged; the branch is deleted; everyone pulls `main`. A good pull request says what changed, why, and how to test it. A good review is polite and exact: "This breaks on a phone at 360px", not "this is bad". Cloning copies a repository he may push to; forking copies someone else's into his account. `git fetch` brings the news without merging; `git pull` does both. Markdown for the README and the pull request: `#` headings, `**bold**`, lists, links, code in backticks, a screenshot.

**Practice.** You are his teammate, using your own GitHub account.
1. Add each other as collaborators on a small practice repository.
2. He opens an issue: "Add a contact page".
3. A branch, the fix, push the branch.
4. A pull request that mentions the issue, with three lines of description in English.
5. You review with two comments. He fixes them, you approve, he merges.
6. You change `main`; he pulls.
7. Swap: he reviews your pull request and finds the mistake you planted.
8. The README improved with headings, a list and a screenshot.
9. ⭐ Fork a public practice repository and open a real pull request.

**Homework.** A) The whole loop alone on his own repository: issue, branch, pull request, merge. B) Three issues for his topic site as a backlog (lesson 83), with one of them closed through a pull request.

**Star when:** he completes the issue, pull request, review and merge loop, and finds the planted mistake in a review.

---

# Phase 16: The cloud

Three lessons for his Cloud Computing Basics course. Lesson 97 put his site in the cloud; these explain what he used. The course is examined on definitions. No lesson here needs a paid account or a bank card: he reads public pages and uses the providers' public price calculators.

### Lesson 100 · What the cloud really is

**Serves:** Cloud Computing Basics.
**New terms:** cloud computing (الحوسبة السحابية: استئجار قدرة حاسوبية عبر الإنترنت) · provider (مزوّد الخدمة) · data centre (مركز بيانات: مبنى مليء بالخوادم) · on-premises (في مقرّ الشركة: خوادم تملكها وتديرها بنفسك) · service model (نموذج الخدمة: ما يديره المزوّد وما تديره أنت) · deployment model (نموذج النشر: عامة أو خاصة أو هجينة) · public cloud (سحابة عامة) · private cloud (سحابة خاصة) · hybrid cloud (سحابة هجينة) · on demand (عند الطلب) · scalability (قابلية التوسّع) · elasticity (المرونة: تكبر وتصغر تلقائيًا مع الحاجة) · pay as you go (الدفع حسب الاستخدام)

**Hook.** Nobody builds a power station at home. He plugs in and pays for what he uses. Now a ticket site on the morning that tickets for a big event open: a hundred times the usual visitors, for two hours. Should the company buy a hundred servers for two hours a year?

**Teach.** Cloud computing is renting computing over the internet and paying for what is used. Five features exams ask for: self-service on demand, reached over the network from anywhere, resources shared among many customers, elastic (it grows and shrinks quickly), and measured (he pays by the meter). The three service models from lesson 97, now with who manages what. The pizza picture: made at home is on-premises, a frozen pizza baked at home is IaaS, delivery is PaaS, the restaurant is SaaS. Deployment models: public (shared, such as AWS, Azure and Google Cloud), private (one organisation's own), hybrid (both). Why companies move: no large purchase at the start, scale, speed, reliability. Why they hesitate: security and privacy, the country where the data is kept, dependence on one provider, and the need for a connection.

**Practice.**
1. Fifteen services sorted into IaaS, PaaS and SaaS.
2. A table of who manages what (hardware, operating system, the program, the data) for on-premises and the three models.
3. Five short stories matched to the five features.
4. Public, private or hybrid for a bank, a new small company, a hospital, a university and a ministry. Why?
5. The ticket site: the cost of buying against renting, with simple invented prices.
6. A table of advantages and disadvantages.
7. ⭐ Five apps on his phone: which service model is each?

**Homework.** A) The three service models and the three deployment models from memory, with an example of each. B) One page: "Should my uncle's small shop move to the cloud?", for and against, in Arabic with the English terms.

**Star when:** he puts any service into its model and explains the five features with examples.

### Lesson 101 · Virtual machines and containers

**Serves:** Cloud Computing Basics.
**New terms:** virtualization (المحاكاة الافتراضية: تقسيم جهاز حقيقي إلى أجهزة وهمية) · virtual machine, VM (آلة افتراضية: حاسوب كامل داخل حاسوب) · hypervisor (المشرف: البرنامج الذي يشغّل الآلات الافتراضية) · host and guest (المضيف والضيف) · software container (حاوية برمجية: تطبيق مع كل ما يحتاجه في علبة واحدة) · container image (قالب الحاوية الجاهز للتشغيل) · Docker (أشهر أداة للحاويات) · scale up and scale out (تكبير الخادم نفسه، أو زيادة عدد الخوادم) · load balancer (موزّع الحِمل بين الخوادم) · auto scaling (توسّع تلقائي حسب الضغط) · serverless (بلا خادم: تكتب الدالة والمزوّد يدير الباقي) · region and availability zone (منطقة جغرافية، ومركز بيانات داخلها)

**Hook.** One piece of land. It can hold one villa, or a building of twenty flats, or a hotel of a hundred rooms. A cloud provider does the same with one powerful server. He has already seen the idea: the practice computer in lesson 2 was a computer inside a page inside a computer.

**Teach.** Virtualization cuts one real machine into several virtual ones. The program that does it is the hypervisor. Each virtual machine has its own whole operating system, so it is heavy and takes minutes to start. A container shares the host's operating system and carries only the application and what it needs, so it is light and starts in seconds. Containers cure the oldest complaint in programming: "but it works on my machine". Docker is the usual tool; an image is the recipe, a container is the running copy. Growing: scale up is a bigger server; scale out is more servers behind a load balancer; auto scaling adds and removes them by itself. Serverless: he writes one function and the provider runs it when needed. Providers have regions around the world; choose the one near the users, or the one the law requires.

**Practice.**
1. Draw both: a server, a hypervisor and three virtual machines; then a server, one operating system and three containers.
2. A comparison table: size, start time, isolation, typical use.
3. Read a six-line Dockerfile for a PHP application and say what each line does. Nothing is installed.
4. Scale up or scale out? Six stories.
5. Draw the ticket site: users, a load balancer, three web servers, a database. Then what auto scaling does on ticket morning.
6. Which region for a Saudi shop, and for a game played worldwide? Why?
7. ⭐ XAMPP on his laptop and a container: what is the same idea, and what is different?

**Homework.** A) The two drawings from memory. B) A drawing of how his final project would be laid out if it had ten thousand users.

**Star when:** he draws and explains virtual machines against containers, and scaling up against scaling out with a load balancer.

### Lesson 102 · Cloud services, cost and security

**Serves:** Cloud Computing Basics.
**New terms:** compute (الحوسبة: قدرة المعالجة المستأجَرة) · object storage (تخزين الكائنات: ملفات تُحفظ في «سلال») · bucket (سلّة تخزين) · managed database (قاعدة بيانات مُدارة: المزوّد يتولّى الصيانة والنسخ) · virtual network (شبكة خاصة داخل السحابة) · IAM (إدارة الهويّات والصلاحيات) · shared responsibility model (المسؤولية المشتركة: المزوّد يحمي السحابة وأنت تحمي ما تضعه فيها) · free tier (الشريحة المجانية) · pricing calculator (حاسبة التكلفة) · billing alert (تنبيه الفاتورة) · SLA (اتفاقية مستوى الخدمة: نسبة التشغيل الموعودة) · high availability (التوافر العالي: الخدمة لا تتوقف) · disaster recovery (التعافي من الكوارث) · compliance (الامتثال للأنظمة)

**Hook.** A student follows a tutorial, starts a large server, and forgets it. A month later a bill arrives for hundreds of dollars. On his own laptop, forgetting costs nothing. In the cloud, forgetting costs money.

**Teach.** Four families of service, with the names the three big providers use. Compute: EC2, Azure Virtual Machines, Compute Engine. Storage: S3, Blob Storage, Cloud Storage. Database: RDS, Azure SQL, Cloud SQL. Networking: virtual networks, DNS and the CDN from lesson 43. His own application on that map: the PHP runs on compute, the uploaded pictures go in object storage, MySQL becomes a managed database, his domain is DNS. Cost: by the hour, by the gigabyte, by the request; the free tier; the calculator; a billing alert; and switching things off. Security: the provider protects the buildings and the machines; the customer protects the data, the passwords and the settings. That split is the shared responsibility model. IAM gives each person the least power that does the job, as in lesson 62, with two-step login from lesson 7. An SLA promises a percentage of running time: 99.9% still allows almost nine hours of stoppage in a year.

**Practice.**
1. Twelve service names matched to the four families.
2. Draw his own application on cloud services.
3. On a provider's public price calculator, with no account: one small server, 20 GB of storage and a small database for a month.
4. The stoppage per year allowed by 99%, 99.9% and 99.99%.
5. Ten items: is the provider responsible, or the customer?
6. Three people, a developer, an accountant and a trainee. What may each one do?
7. Ten multiple choice questions on lessons 100 to 102.
8. ⭐ Where would his PHP and MySQL project really run? Compare shared hosting, a virtual machine and a platform service in a table.

**Homework.** A) The four families with one service each from memory, and the shared responsibility model in two sentences. B) A one-page cloud plan for his final project: the services, a monthly estimate, three security measures.

**Star when:** he maps an application onto cloud services, estimates a monthly cost with a calculator, and says who is responsible for what.

---

# Phase 17: The final project

This phase is a small rehearsal of three courses at once: Intro to Software Engineering (plan), Web Application Testing (test), and the Graduation Project (build and present).

He chooses the subject. The requirements do not change:

- HTML and CSS, responsive at 360px and 1280px.
- One form checked in the browser with JavaScript, the error shown in the page.
- PHP saves to MySQL and lists the rows, escaped.
- At least one of: edit and delete, a login, or a JSON API.
- At least 8 clear commits on GitHub and an English `README.md`.

He now knows more than this list asks for. Good extras, if he wants them: picture uploads, search with paging, an API protected by a token, a test file, a security report.

Ideas if he is stuck: a fan site with a guestbook, a small shop with an order form, a booking page for a football pitch, a family recipe book that anyone can add to.

### Lesson 103 · Plan it like an engineer

**Serves:** Intro to Software Engineering, UX Foundations, Graduation Project.
**New terms:** software engineering (هندسة البرمجيات: بناء البرامج بطريقة منظّمة) · life cycle, SDLC (دورة حياة البرنامج: تحليل، تصميم، بناء، اختبار، نشر، صيانة) · requirement (متطلَّب) · user story (قصة مستخدم: «كزائر، أريد أن… لكي…») · task (مهمة) · agile (الطريقة الرشيقة: العمل على دفعات صغيرة) · maintenance (الصيانة)

**Hook.** He is the developer and you are the client again, but this time he wrote the brief. He presents the idea in two minutes; you ask three hard client questions.

**Teach.** Software is built in stages: analysis, design, build, test, deploy, maintain. He met them by name in lesson 83; now he uses them on his own project. Requirements written as user stories. A wireframe for each page and an ER diagram for the data. A task board with three columns on paper or sticky notes: To do, Doing, Done. Working in small pieces and showing the client often has a name too: agile.

**Practice.**
1. Five user stories for his project.
2. A wireframe of every page on paper.
3. The ER diagram with keys.
4. Tasks on the board, each small enough for one hour.
5. New repository, first commit, then build all pages in HTML and CSS, static.

**Homework.** A) Finish the static pages. B) Check them on a real phone and fix what breaks. Commit after each fix and move the sticky notes.

**Star when:** the plan exists on paper and all pages exist, are linked and work on a phone.

### Lesson 104 · Build it, then try to break it

**Serves:** Web Application Testing, Graduation Project, UX Foundations.
**New terms:** testing (الاختبار) · test plan (خطة الاختبار) · test case (حالة اختبار) · expected and actual result (النتيجة المتوقعة والفعلية) · pass and fail (نجح وفشل) · bug report (تقرير خطأ: ما فعلتُ، ماذا توقعتُ، ماذا حدث) · usability test (اختبار سهولة الاستخدام مع شخص حقيقي) · automated test (اختبار آلي يكتبه المبرمج ليعمل وحده)

**Hook.** Write the three sentences of what the site must do on a sheet and stick it above the screen. Nothing else gets built today. Then: "A developer builds. A tester attacks. Today you are both."

**Teach.** A test plan is a table: number, what I do, what I expect, what happened, pass or fail. Good test cases attack the edges: empty, very long, wrong type, HTML in a field, the same thing twice, a phone screen. A bug report has three lines: what I did, what I expected, what happened. Name the kinds for his testing course: functional (does it work), usability (can a person use it), security (can it be broken into), and automated tests, which are code that tests code.

**Practice.**
1. JavaScript validation, the database tables, PHP to save and to list.
2. Write a test plan of ten cases before testing anything.
3. Run it. Fill in the actual results.
4. Write a proper bug report for each failure, then fix it and retest.
5. ⭐ Swap: you test his site for ten minutes and file bug reports in his format.

**Homework.** A) Fix the two worst bugs. B) A usability test: give the site to one person without explaining it. Watch silently. Note where they got confused, and fix one thing.

**Star when:** all ten test cases pass, and a stranger's input goes from the form into the database and back onto the page safely.

### Lesson 105 · 🚩 Demo day

**Serves:** Graduation Project, Cooperative Training, English Communication Skills.
**New terms:** demo (عرض حيّ للمشروع) · presentation (عرض تقديمي) · portfolio (معرض أعمالك) · CV, résumé (السيرة الذاتية) · internship, cooperative training (تدريب تعاوني في جهة عمل) · interview (مقابلة عمل)

**Hook.** Make it an event. Invite a family member or a friend to watch, in person or on a call.

**Practice.**
1. Thirty minutes of final fixes, then push.
2. He presents for ten minutes: what it is, a live demo, one bug he is proud of fixing (from the Bug Jar), what he would add next. The first minute is in English, prepared and practised; the rest in Arabic.
3. Open his Bug Jar and count the entries. Open lesson 14's first page beside the final project.
4. Portfolio: a "My projects" page on his live site with links to the adventure game, guess the number and the final project. This link goes on his CV, and it is what he shows when he applies for cooperative training.
5. The readiness checklist below, honestly.
6. He writes a short letter to "Mazen on graduation day", saves it as `letter.md` and commits it.

**English corner (speaking).** The one-minute English introduction: "My name is Mazen. I study web development. This is my project. It is built with HTML, CSS, JavaScript, PHP and MySQL."

**Star when:** he has presented. That is star 105.

---

## Readiness checklist

He is ready when he can do these alone:

- [ ] Name the main parts of a computer and say what an operating system does.
- [ ] Explain what a browser, a server and a URL do, and what front end and back end mean.
- [ ] Convert small numbers to binary and read a truth table.
- [ ] Name the three words of the CIA triad and spot a phishing message.
- [ ] Break a problem into steps, draw its flowchart, write its pseudocode and fill a trace table.
- [ ] Write a valid HTML page with a form, list, table, image and video.
- [ ] Style it with flexbox and grid and make it work on a phone.
- [ ] Write JavaScript with variables, `if`, loops, functions, arrays and objects.
- [ ] Catch an error with `try` and `catch`, and write a class with a child class.
- [ ] React to a click and change the page, in plain JavaScript and in jQuery.
- [ ] Fetch JSON from an API with `async` and `await` and show it on a page.
- [ ] Draw an ER diagram, take a table to 3NF, and create tables with keys and rules.
- [ ] Write `SELECT`, `INSERT`, `UPDATE`, `DELETE`, a `JOIN`, a `GROUP BY` with `HAVING` and a subquery.
- [ ] Create a view, a stored procedure and a trigger, and use a transaction.
- [ ] Receive a form in PHP, check it on the server and save it to MySQL safely.
- [ ] Build add, edit and delete for one table, with search, paging and a picture upload, behind a login.
- [ ] Explain SQL injection, XSS and CSRF, and show his application stopping each.
- [ ] Build an API with the five routes, protect it with a token and document it.
- [ ] Say what a class, an object and MVC are.
- [ ] Explain waterfall and agile, write testable requirements, and draw a use case diagram and a class diagram.
- [ ] Build a persona, make a clickable prototype and run a usability test.
- [ ] Write test cases with boundary values, a bug report and a small automated test.
- [ ] Commit, branch, merge, resolve a conflict, push to GitHub and open a pull request.
- [ ] Explain the service models of the cloud, virtual machines against containers, and shared responsibility.
- [ ] Read an English error message and say which line it points to.

Twenty or more ticks: well prepared. Each missing tick names the phase to revisit.

## Star log

Tick a star only when he did the "Star when" task alone. 🚩 marks a boss.

| Phase | Stars |
|---|---|
| 0 Journey | ☑ 1 |
| 1 Computer and thinking | ☐ 2 ☐ 3 ☐ 4 ☐ 5🚩 |
| 2 Level 1 exam pack | ☐ 6 ☐ 7 ☐ 8 ☐ 9 ☐ 10 ☐ 11 ☐ 12🚩 ☐ 13🚩 |
| 3 HTML | ☐ 14 ☐ 15 ☐ 16 ☐ 17 ☐ 18🚩 |
| 4 CSS and UX | ☐ 19 ☐ 20 ☐ 21 ☐ 22 ☐ 23 ☐ 24 ☐ 25🚩 |
| 5 JavaScript | ☐ 26 ☐ 27 ☐ 28 ☐ 29 ☐ 30🚩 ☐ 31 ☐ 32 ☐ 33 ☐ 34 ☐ 35 ☐ 36 ☐ 37 ☐ 38 ☐ 39🚩 |
| 6 Modern JavaScript | ☐ 40 ☐ 41 ☐ 42 |
| 7 jQuery and APIs | ☐ 43 ☐ 44 ☐ 45 ☐ 46 ☐ 47 ☐ 48 |
| 8 SQL | ☐ 49 ☐ 50 ☐ 51 ☐ 52 ☐ 53 ☐ 54 ☐ 55 ☐ 56 ☐ 57🚩 |
| 9 Advanced databases | ☐ 58 ☐ 59 ☐ 60 ☐ 61 ☐ 62 |
| 10 PHP | ☐ 63 ☐ 64 ☐ 65 ☐ 66 ☐ 67 ☐ 68 ☐ 69 ☐ 70🚩 |
| 11 Real web apps | ☐ 71 ☐ 72 ☐ 73 ☐ 74 ☐ 75 ☐ 76 ☐ 77 ☐ 78 ☐ 79 ☐ 80 ☐ 81 ☐ 82 |
| 12 Software engineering | ☐ 83 ☐ 84 ☐ 85 ☐ 86 ☐ 87🚩 |
| 13 User experience | ☐ 88 ☐ 89 ☐ 90 |
| 14 Testing | ☐ 91 ☐ 92 ☐ 93 ☐ 94 |
| 15 Git and GitHub | ☐ 95 ☐ 96 ☐ 97🚩 ☐ 98 ☐ 99 |
| 16 The cloud | ☐ 100 ☐ 101 ☐ 102 |
| 17 Final project | ☐ 103 ☐ 104 ☐ 105🚩 |

## What you prepare in advance

| Lesson | Prepare |
|---|---|
| 2 | 30 badly named files; ten hardware/software cards |
| 3 | Three paper "pages" and request slips; five real and fake addresses |
| 6 | Twelve program cards, ten device cards, five trouble cases |
| 7 | Eight real and fake messages on cards |
| 9 | A metro map and a satellite photo; five sequences |
| 10 | The drinks machine flowchart with the endless loop |
| 11 | Ten number cards; pseudocode with a planted mistake |
| 12 | A paper of 30 questions on lessons 2, 3, 4, 6, 7, 8 |
| 13 | A paper of six tasks |
| 15 | Three broken image paths in his page |
| 19 | Two stylesheets for his site |
| 22 | Five pairs of fighting CSS rules |
| 24 | One ugly page with five design sins |
| 25 | A printed client brief |
| 30 | A file with five planted bugs |
| 44 | A page of twenty coloured boxes |
| 49 | A messy spreadsheet; index cards |
| 50 | The hospital paragraph; a diagram with three mistakes |
| 51 | The invoice sheet and the school trips sheet |
| 54 | The `suspects` table and five clues |
| 62 | A SQL file that fills a table with 100,000 rows |
| 64 | The Rosetta sheet (JavaScript on the left, blank on the right) |
| 72 | A script that adds 500 rows |
| 76 | The unsafe login and the page `evil.html` |
| 83 | Twelve activity cards; five project stories |
| 84 | Twelve requirements to sort; a list with a contradiction |
| 87 | Two papers: software engineering and database theory |
| 90 | Ten problem cards for the heuristics |
| 91 | Fifteen testing stories |
| 92 | Two bugs planted in his form; eight bug cards |
| 95 | Ten commit messages to sort |
| 99 | A small practice repository on your GitHub account |
| 101 | A six-line Dockerfile on paper |

I can make any of these for you when you reach that lesson. Lesson 2 is ready in `mazen-lessons/lesson-02/`.

## When to change this plan

- **He gets a real syllabus, or his registered courses appear:** compare it with the course table at the top. Tell me any topic the table does not cover, and any lesson the syllabus does not need.
- **A level is about to start:** look at "The lessons by university level" and pull that level's lessons forward, so your lessons run a week or two ahead of his class.
- **"Programming and Coding" turns out to use Python or Java:** keep phase 5's order and swap the language for lessons 26 to 36. The ideas are identical.
- **A course names a framework** (Bootstrap, React, Laravel): I add lessons for it after lesson 48 for the front end, or after lesson 82 for the back end.
- **Time is short:** drop lesson 8 if no teacher mentions Office programs, and skip the ⭐ tasks. Do not drop phase 2 or the mock exams.
- **A boss fails twice:** stop adding new material. Spend two lessons on small wins from that phase, improve his site visibly, then try again. For a nervous student, confidence is worth more than the schedule.

## Dictionary: every term in this plan

Alphabetical. The number is the lesson where the term first appears. 884 terms.

| English | Arabic | Lesson |
|---|---|---|
| A/B test | مقارنة نسختين لمعرفة الأفضل | 90 |
| abbreviation | اختصار | 12 |
| abort | إلغاء العملية والرجوع كما كنت | 98 |
| absolute | مطلق: يتموضع داخل أقرب أب له موضع | 22 |
| absolute path | مسار مطلق: العنوان كاملًا | 15 |
| abstraction | التجريد: إهمال التفاصيل غير المهمة | 5 |
| acceptance criteria | معايير القبول: كيف نعرف أن المتطلَّب تحقّق | 84 |
| acceptance testing | اختبار القبول: العميل يوافق | 86 |
| access control | التحكّم في الوصول | 76 |
| accessibility | سهولة الوصول لكل الناس | 18 |
| accordion | أكورديون: أقسام تُفتح وتُغلق | 44 |
| ACID | الخصائص الأربع للمعاملة الآمنة | 61 |
| activity diagram | مخطط النشاط: خطوات العمل | 85 |
| actor | الفاعل: مَن يستخدم النظام | 84 |
| admin page | صفحة الإدارة | 71 |
| advantages and disadvantages | المزايا والعيوب | 87 |
| affordance | إيحاء الشكل بطريقة الاستخدام | 90 |
| aggregate function | دالة تجميع: تحسب رقمًا واحدًا من صفوف كثيرة | 54 |
| agile | الطريقة الرشيقة: العمل على دفعات صغيرة | 83 |
| AJAX | طلب بيانات من الخادم دون إعادة تحميل الصفحة | 47 |
| algorithm | خوارزمية: خطوات مرتبة ودقيقة | 5 |
| alias | اسم مستعار قصير | 57 |
| align | محاذاة | 21 |
| alter | تعديل بنية الجدول | 53 |
| alternative text, `alt` | نص بديل يصف الصورة | 15 |
| ambiguous | غامض: يحتمل أكثر من معنى | 84 |
| amend | تعديل آخر إيداع | 98 |
| AND | و | 4 |
| animate | تحريك خاصية تدريجيًا | 45 |
| animation | حركة | 43 |
| anomaly | خلل يظهر عند الإضافة أو التعديل أو الحذف | 51 |
| antivirus | مضاد الفيروسات | 7 |
| API | واجهة برمجة التطبيقات: باب يطلب منه برنامجٌ بياناتٍ من برنامج آخر | 46 |
| API client | برنامج لتجربة الـ API مثل Postman | 80 |
| API key | مفتاح الـ API: رمز يعرّف البرنامج الطالب | 79 |
| append and prepend | إضافة في الآخر وإضافة في الأول | 45 |
| append mode | وضع الإلحاق: الكتابة في آخر الملف | 66 |
| application software | البرمجيات التطبيقية: برامج يستخدمها الناس | 6 |
| architecture | المعمارية: الأجزاء الكبيرة وكيف تتصل | 85 |
| argument | القيمة التي ترسلها عند الاستدعاء | 32 |
| array | مصفوفة: قائمة قيم مرتّبة | 34 |
| array function | دالة جاهزة للمصفوفات | 65 |
| arrow function | دالة سهمية: كتابة مختصرة للدالة | 40 |
| ascending and descending | تصاعدي وتنازلي | 54 |
| assertion | تأكيد: سطر يقول «يجب أن يساوي الناتج كذا» | 93 |
| assignment | الإسناد: وضع قيمة في متغيّر | 10 |
| association | ارتباط بين صنفين | 85 |
| associative array | مصفوفة ترابطية: كل قيمة لها اسم بدل رقم | 64 |
| async and await | دالة غير متزامنة، وانتظر النتيجة | 48 |
| asynchronous | غير متزامن: الكود يكمل ولا ينتظر الرد | 46 |
| atomic value | قيمة واحدة لا تُقسَّم | 51 |
| atomicity | الذرّية: الكل أو لا شيء | 61 |
| attack | هجوم | 67 |
| attack surface | سطح الهجوم: كل مدخل يمكن مهاجمته | 94 |
| attempt | محاولة | 39 |
| attribute | خاصية داخل الوسم | 14 |
| attribute of an entity | صفة الكيان: معلومة واحدة عنه | 50 |
| attribute selector | محدِّد بالخاصية | 44 |
| audio | صوت | 17 |
| audit log | سجل التدقيق: مَن غيّر ماذا ومتى | 60 |
| authentication | المصادقة: التأكد من هوية المستخدم | 74 |
| authorization | التفويض: ماذا يُسمح لهذا المستخدم أن يفعل | 75 |
| Authorization header | ترويسة التفويض | 79 |
| auto scaling | توسّع تلقائي حسب الضغط | 101 |
| autoload | تحميل الأصناف تلقائيًا | 82 |
| automated test | اختبار آلي يكتبه المبرمج ليعمل وحده | 104 |
| automated testing | اختبار آلي: كود يختبر كودًا | 91 |
| automatic | تلقائي | 60 |
| availability | التوفّر: الخدمة تعمل حين تحتاجها | 7 |
| average | المتوسط | 54 |
| back end | الواجهة الخلفية: ما يعمل على الخادم ولا يراه الزائر | 63 |
| backlog | قائمة الأعمال المنتظرة | 83 |
| backup | نسخة احتياطية | 56 |
| base URL | العنوان الأساسي للـ API | 80 |
| bearer token | رمز يُرسَل مع كل طلب بعد تسجيل الدخول | 79 |
| BEFORE and AFTER | قبل الحدث وبعد الحدث | 60 |
| BETWEEN | بين قيمتين | 55 |
| billing alert | تنبيه الفاتورة | 102 |
| binary | النظام الثنائي | 4 |
| binary search | البحث الثنائي: نصف ثم نصف | 11 |
| bit | بت: خانة واحدة، 0 أو 1 | 4 |
| black box | الصندوق الأسود: اختبار دون رؤية الكود | 91 |
| block | كتلة: الأسطر بين القوسين { } | 29 |
| block scope | نطاق الكتلة: داخل القوسين { } فقط | 33 |
| blueprint | المخطط الذي يُبنى منه | 41 |
| boolean | قيمة منطقية: صح أو خطأ | 26 |
| border | الحدّ، الإطار | 20 |
| boundary value | القيمة الحدّية: عند حافة المدى | 92 |
| box model | نموذج الصندوق | 20 |
| branch | فرع: نسخة جانبية للتجربة | 96 |
| break and continue | اخرج من الحلقة، وتخطَّ هذه الدورة | 33 |
| breakpoint | نقطة التحوّل | 24 |
| brief | ملخّص الطلب | 25 |
| broken access control | تحكّم وصول مكسور | 94 |
| browser | المتصفح | 3 |
| brute force | التخمين بالقوة: تجربة كلمات مرور كثيرة | 76 |
| bubble sort | الترتيب بالفقاعات: تبديل الجارين | 11 |
| bubbling | صعود الحدث من الابن إلى الأب | 38 |
| bucket | سلّة تخزين | 102 |
| bug | علّة: خطأ في البرنامج | 30 |
| bug life cycle | دورة حياة الخطأ: جديد، مُسنَد، مُصلَح، مُغلَق | 92 |
| bug report | تقرير خطأ: ما فعلتُ، ماذا توقعتُ، ماذا حدث | 104 |
| built-in function | دالة جاهزة في القاعدة | 59 |
| button | زر | 16 |
| byte | بايت: 8 بتات | 4 |
| call | استدعاء الدالة | 32 |
| call to action | زر الفعل الرئيسي في الصفحة | 89 |
| callback | دالة تُرسَل إلى دالة أخرى لتستدعيها | 40 |
| cardinality | عدد الارتباط: كم سجلًّا يقابل كم | 50 |
| cascade | تتابع: الحذف ينتقل إلى السجلات المرتبطة | 53 |
| case | حالة | 33 |
| catch | التقط الخطأ | 36 |
| CDN | شبكة توصيل: رابط تحمّل منه المكتبة | 43 |
| cell | خلية | 16 |
| cell reference | مرجع الخلية مثل B2 | 8 |
| center | توسيط | 21 |
| chaining | السلسلة: استدعاءات متتابعة بالنقطة | 40 |
| character | حرف أو رمز واحد | 28 |
| character limit | حدّ عدد الأحرف | 70 |
| chart | مخطط بياني | 8 |
| CHECK | شرط على القيمة المسموحة | 53 |
| class | صنف: اسم لمجموعة عناصر | 19 |
| class diagram | مخطط الأصناف | 85 |
| click | نقرة | 37 |
| clickable prototype | نموذج أولي يمكن النقر فيه | 89 |
| client | العميل: جهازك والمتصفح | 3 |
| client side | جهة العميل، المتصفح | 63 |
| client-side validation | تحقّق في المتصفح | 68 |
| clone | نسخ مستودع إلى جهازك | 97 |
| cloud | السحابة: خوادم يملكها غيرك وتستخدمها عبر الإنترنت | 97 |
| cloud computing | الحوسبة السحابية: استئجار قدرة حاسوبية عبر الإنترنت | 100 |
| cloud storage | التخزين السحابي: ملفاتك على خوادم الإنترنت | 8 |
| code | شيفرة، كود | 26 |
| code review | مراجعة الكود قبل قبوله | 99 |
| collaborator | مشارك له صلاحية على المستودع | 99 |
| collection | مجموعة الموارد من النوع نفسه | 78 |
| column | عمود | 16 |
| comment | تعليق لا يراه الزائر | 14 |
| commit | إيداع: نقطة حفظ مع رسالة | 95 |
| COMMIT in SQL | تثبيت التغييرات نهائيًا | 61 |
| compare | قارن | 12 |
| comparison | مقارنة | 29 |
| compatibility testing | اختبار التوافق مع المتصفحات والأجهزة | 91 |
| complete the table | أكمل الجدول | 13 |
| compliance | الامتثال للأنظمة | 102 |
| component | مكوّن يُصنع مرة ويُعاد استخدامه | 89 |
| Composer | مدير حِزَم PHP | 82 |
| composite key | مفتاح مركّب من عمودين | 50 |
| computational thinking | التفكير الحسابي | 5 |
| compute | الحوسبة: قدرة المعالجة المستأجَرة | 102 |
| concurrency | التزامن: مستخدمون كثيرون في الوقت نفسه | 61 |
| condition | شرط | 5 |
| confidentiality | السرّية: لا يطّلع إلا المصرَّح له | 7 |
| configuration file | ملف الإعدادات | 66 |
| conflict | تعارض: تغييران مختلفان في السطر نفسه | 98 |
| conflict markers | علامات التعارض التي يكتبها Git داخل الملف | 98 |
| connection | اتصال بقاعدة البيانات | 69 |
| consistency | الاتساق: القواعد تبقى صحيحة | 61 |
| console | وحدة التحكم: نافذة الأوامر والرسائل | 26 |
| constant | ثابت: لا تتغيّر قيمته | 26 |
| constraint | قيد: قاعدة تمنع البيانات الخاطئة | 56 |
| constructor | الباني: يجهّز الكائن عند إنشائه | 41 |
| consumer | المستهلك: مَن يستخدم الـ API | 80 |
| container | الحاوية | 21 |
| container image | قالب الحاوية الجاهز للتشغيل | 101 |
| content | المحتوى | 20 |
| continuous integration, CI | التكامل المستمر: الاختبارات تعمل تلقائيًا مع كل تغيير | 93 |
| contrast | التباين بين لون النص والخلفية | 24 |
| contribution | مساهمة | 99 |
| controller | المتحكّم: يستقبل الطلب ويقرّر ما يحدث | 82 |
| controls | أزرار التشغيل والإيقاف | 17 |
| convert | تحويل النوع | 27 |
| convert to binary | حوِّل إلى النظام الثنائي | 13 |
| cookie | ملف صغير يحفظه المتصفح ليتعرّف عليه الموقع | 74 |
| correct the error | صحّح الخطأ | 13 |
| corrective, adaptive, perfective, preventive | أنواع الصيانة: تصحيحية، تكيّفية، تحسينية، وقائية | 86 |
| CORS | قاعدة في المتصفح تسمح أو تمنع طلبات المواقع الأخرى | 79 |
| count | عدّ | 54 |
| counter | عدّاد | 10 |
| coverage | التغطية: كم من النظام اختُبر | 92 |
| crash | توقّف البرنامج فجأة | 36 |
| create | إنشاء | 52 |
| create element | إنشاء عنصر جديد بالكود | 38 |
| crow's foot | رمز قدم الغراب: يدلّ على «متعدد» | 50 |
| CRUD | العمليات الأربع: إنشاء، قراءة، تحديث، حذف | 71 |
| CSRF | تزوير الطلب: موقع آخر يرسل طلبًا باسمك | 76 |
| CSS | لغة تنسيق شكل الصفحة | 19 |
| CSS variable | متغيّر CSS: قيمة لها اسم تُستخدم مرات | 23 |
| CSV | ملف قيم مفصولة بفواصل | 66 |
| curl | أمر في الطرفية يرسل طلب HTTP | 80 |
| CV, résumé | السيرة الذاتية | 105 |
| dark mode | الوضع الليلي | 37 |
| data | بيانات | 4 |
| data attribute | خاصية بيانات تبدأ بـ `data-` | 44 |
| data centre | مركز بيانات: مبنى مليء بالخوادم | 100 |
| data structure | بنية بيانات: طريقة تنظيم البيانات | 35 |
| data type | نوع البيانات | 26 |
| database | قاعدة بيانات | 49 |
| date format | صيغة كتابة التاريخ | 65 |
| DBMS | نظام إدارة قواعد البيانات، مثل MySQL | 49 |
| DDL | أوامر تعريف البنية: CREATE و ALTER و DROP | 53 |
| deadline | موعد التسليم | 25 |
| deadlock | جمود: كل طرف ينتظر الآخر | 61 |
| debugger | المنقِّح: أداة توقف الكود سطرًا سطرًا | 36 |
| debugging | تصحيح الأخطاء | 30 |
| decimal | النظام العشري | 4 |
| decision symbol | رمز القرار: المعيّن | 10 |
| decision table | جدول القرار: كل تركيبات الشروط | 92 |
| declare | تعريف متغيّر داخل الإجراء | 59 |
| decomposition | التفكيك: تقسيم المشكلة إلى أجزاء صغيرة | 5 |
| default | الحالة الافتراضية: حين لا يطابق شيء | 33 |
| DEFAULT in SQL | قيمة تلقائية إن لم تُكتب قيمة | 53 |
| default parameter | قيمة افتراضية للمعامل | 33 |
| defect | عيب: خطأ وُجد في المنتج | 91 |
| defence in depth | الدفاع بطبقات متعددة | 76 |
| define | عرِّف | 12 |
| delegation | التفويض: مستمع واحد على الأب يخدم كل الأبناء | 38 |
| delete | حذف | 56 |
| delimiter | الفاصل بين الأوامر | 59 |
| deliverable | مُخرَج يُسلَّم في نهاية مرحلة | 83 |
| demo | عرض حيّ للمشروع | 105 |
| dependency | اعتمادية: عمود تحدّد قيمتَه قيمةُ عمود آخر | 51 |
| deploy | نشر الموقع | 97 |
| deployment model | نموذج النشر: عامة أو خاصة أو هجينة | 100 |
| design | التصميم: كيف سيُبنى النظام | 85 |
| design thinking | التفكير التصميمي: تعاطف، تحديد، أفكار، نموذج، اختبار | 88 |
| destructuring | تفكيك البنية: سحب القيم إلى متغيّرات | 40 |
| directory | مجلد، دليل | 66 |
| disaster recovery | التعافي من الكوارث | 102 |
| discuss | ناقِش | 87 |
| display | عرض | 70 |
| DISTINCT | بلا تكرار | 55 |
| DML | أوامر معالجة البيانات: INSERT و UPDATE و DELETE و SELECT | 53 |
| DNS | دليل الأسماء: يحوّل الاسم إلى عنوان | 3 |
| Docker | أشهر أداة للحاويات | 101 |
| documentation | التوثيق: شرح مكتوب لطريقة الاستخدام | 80 |
| DOM | شجرة عناصر الصفحة كما يراها JavaScript | 37 |
| domain | اسم النطاق | 3 |
| draw | ارسم | 13 |
| driver | برنامج تعريف: يجعل النظام يفهم قطعة عتاد | 6 |
| drop | حذف الجدول كله | 53 |
| dropdown | قائمة منسدلة | 16 |
| dry run | تنفيذ على الورق بلا حاسوب | 11 |
| dump | ملف تصدير كامل للقاعدة | 62 |
| durability | الديمومة: ما ثُبِّت لا يضيع | 61 |
| duration | المدّة بالملّي ثانية | 45 |
| dynamic page | صفحة ديناميكية: تُبنى عند كل طلب | 63 |
| each | لكل عنصر | 44 |
| edge case | حالة حدّية نادرة | 93 |
| editor | محرّر الأكواد | 2 |
| effect | تأثير حركي | 45 |
| efficiency | الكفاءة: الحلّ بأقل خطوات | 9 |
| elasticity | المرونة: تكبر وتصغر تلقائيًا مع الحاجة | 100 |
| element | عنصر | 14 |
| elicitation | استخلاص المتطلبات من الناس | 84 |
| else | وإلّا | 29 |
| embed | تضمين محتوى من موقع آخر | 17 |
| empathy | التعاطف: فهم شعور المستخدم وحاجته | 88 |
| empty state | ما يظهر حين لا توجد نتائج | 72 |
| encapsulation | التغليف: إخفاء التفاصيل الداخلية | 42 |
| encode and decode | تحويل إلى JSON ومنه | 77 |
| encryption | التشفير: تحويل البيانات إلى رموز لا يقرؤها غير صاحبها | 7 |
| endpoint | نقطة النهاية: عنوان الطلب في الـ API | 46 |
| entity | كيان: شيء نحفظ عنه بيانات | 50 |
| environment variable | متغيّر بيئة: قيمة تتغيّر بين التجربة والنشر | 80 |
| equal | يساوي | 29 |
| equivalence partitioning | تقسيم التكافؤ: قيمة واحدة تمثّل كل فئة | 92 |
| ER diagram | مخطط الكيانات والعلاقات: رسم الجداول وروابطها | 49 |
| error disclosure | كشف تفاصيل الخطأ للزائر | 76 |
| error list | قائمة الأخطاء | 68 |
| error message | رسالة الخطأ | 30 |
| error prevention | منع الخطأ قبل وقوعه | 90 |
| error response | ردّ الخطأ بصيغة موحّدة | 78 |
| escape | تعطيل الرموز الخطرة قبل عرضها | 67 |
| estimate | تقدير الوقت والتكلفة | 86 |
| ethical hacking | الاختراق الأخلاقي: بإذن ولغرض الحماية | 94 |
| evaluate | تقييم الحل: هل هو صحيح وسريع؟ | 9 |
| event | حدث: مثل نقرة أو كتابة | 37 |
| event listener | مستمع الحدث: كود ينتظر الحدث | 37 |
| event loop | حلقة الأحداث: تقرّر أي كود يعمل بعد أي كود | 48 |
| event object | كائن الحدث: معلومات عمّا حصل | 38 |
| example request and response | مثال طلب ومثال ردّ | 80 |
| exception | استثناء: خطأ أثناء التشغيل | 36 |
| expected and actual result | النتيجة المتوقعة والفعلية | 104 |
| expected result | النتيجة المتوقعة | 30 |
| expire | تنتهي صلاحيته | 79 |
| expiry | تاريخ انتهاء الصلاحية | 75 |
| explain | اشرح | 12 |
| EXPLAIN in SQL | أمر يشرح كيف سينفَّذ الاستعلام | 62 |
| explode and implode | تقطيع النص إلى مصفوفة، وجمع المصفوفة في نص | 65 |
| export and import | تصدير واستيراد | 56 |
| expression | تعبير: عملية لها ناتج | 27 |
| extends | يرث من | 42 |
| extension | امتداد الملف | 2 |
| fade effect | تأثير التلاشي التدريجي | 45 |
| false | خاطئ | 29 |
| fast-forward | دمج مباشر بلا إيداع جديد | 96 |
| feature | ميزة جديدة | 96 |
| feedback | ملاحظات | 25 |
| fetch | جلب البيانات | 46 |
| fetch rows | جلب الصفوف | 70 |
| field, column | حقل، عمود | 49 |
| Figma | برنامج تصميم واجهات يعمل في المتصفح | 89 |
| figure and caption | شكل وتعليقه | 17 |
| file | ملف | 2 |
| file handling | التعامل مع الملفات بالكود | 66 |
| file size limit | حدّ حجم الملف | 73 |
| filter | تصفية: اختيار ما يطابق شرطًا | 35 |
| finally | في النهاية، في كل الأحوال | 36 |
| find | إيجاد أول عنصر يطابق | 40 |
| firewall | جدار الحماية: يمنع الاتصالات غير المسموحة | 7 |
| first normal form, 1NF | الشكل الطبيعي الأول: قيمة واحدة في كل خانة | 51 |
| fixed | ثابت على الشاشة مهما مرّرت | 22 |
| flash message | رسالة تظهر مرة واحدة بعد التحويل | 75 |
| flexbox | الصندوق المرن: طريقة ترتيب العناصر | 21 |
| flow line | سهم الاتجاه | 10 |
| flowchart | مخطط انسيابي | 5 |
| folder | مجلد | 2 |
| font | خط | 19 |
| footer | تذييل الصفحة | 18 |
| forbidden | ممنوع: رمز 403 | 79 |
| force push | رفع بالقوة: قد يمحو عمل الآخرين | 98 |
| foreach | لكل عنصر: حلقة تمرّ على المصفوفة | 64 |
| foreign key | المفتاح الأجنبي: رقم يشير إلى سجل في جدول آخر | 49 |
| fork | نسخة من مستودع غيرك في حسابك | 99 |
| form | نموذج | 16 |
| format | تنسيق الشكل | 8 |
| formula | معادلة تبدأ بعلامة = | 8 |
| fraction, `fr` | جزء من المساحة المتاحة | 23 |
| frame | إطار: شاشة واحدة في Figma | 89 |
| framework | إطار عمل: هيكل جاهز تبني داخله | 43 |
| free tier | الشريحة المجانية | 102 |
| freeware | برنامج مجاني | 6 |
| front end | الواجهة الأمامية: ما يراه الزائر في المتصفح | 63 |
| full scan | فحص الجدول كله صفًّا صفًّا | 62 |
| function | دالة: مجموعة أوامر لها اسم | 32 |
| functional requirement | متطلَّب وظيفي: ما يفعله النظام | 84 |
| functional testing | الاختبار الوظيفي: هل يعمل كما يجب؟ | 91 |
| gallery | معرض صور | 23 |
| game logic | منطق اللعبة | 39 |
| Gantt chart | مخطط غانت: المهام على خط الزمن | 86 |
| gap | فجوة | 21 |
| generalise | التعميم: حلّ واحد لمسائل متشابهة | 9 |
| GET | طلب يضع البيانات في الرابط | 67 |
| getter and setter | قارئ الخاصية وكاتبها | 41 |
| git fetch | جلب التغييرات دون دمجها | 99 |
| git reset | إرجاع الفرع إلى إيداع سابق | 98 |
| git switch | الانتقال إلى فرع آخر | 96 |
| `.gitignore` | ملف يحدّد ما يتجاهله Git | 96 |
| give an example | اذكر مثالًا | 12 |
| global | عامّ: يُرى في كل مكان | 33 |
| GRANT and REVOKE | منح الصلاحية وسحبها | 62 |
| graph | رسم السجل كشجرة | 96 |
| grid | شبكة | 21 |
| grid area | منطقة لها اسم في الشبكة | 23 |
| grid container | حاوية الشبكة | 23 |
| group | تجميع حسب فئة | 54 |
| guestbook | سجل الزوار | 70 |
| handle | معالجة الخطأ بدل التوقّف | 36 |
| hardware | العتاد: الأجزاء التي تلمسها | 2 |
| hash | تجزئة: تحويل كلمة المرور إلى رموز لا تُعكس | 74 |
| HAVING | شرط على المجموعات بعد التجميع | 55 |
| HEAD | المؤشّر على مكانك الحالي في السجل | 96 |
| header | رأس الصفحة | 18 |
| heading | عنوان | 14 |
| heuristic | قاعدة عامة مجرَّبة للحكم على التصميم | 90 |
| heuristic evaluation | تقييم التصميم بالقواعد | 90 |
| high availability | التوافر العالي: الخدمة لا تتوقف | 102 |
| history, log | السجل | 95 |
| hoisting | الرفع: JavaScript يقرأ التعريفات قبل التنفيذ | 33 |
| host and guest | المضيف والضيف | 101 |
| hosting | الاستضافة: وضع موقعك على خادم يعمل دائمًا | 97 |
| hover | مرور المؤشر فوق العنصر | 21 |
| HTML | لغة بناء هيكل الصفحة | 14 |
| HTML entity | رمز خاص يُكتب بكود مثل `&copy;` | 17 |
| HTTP method | نوع الطلب: GET، POST، PUT، DELETE | 77 |
| HttpOnly | علامة تمنع JavaScript من قراءة الكوكي | 75 |
| HTTPS | اتصال مشفّر آمن | 3 |
| hybrid cloud | سحابة هجينة | 100 |
| hypervisor | المشرف: البرنامج الذي يشغّل الآلات الافتراضية | 101 |
| IaaS, PaaS, SaaS | أنواع الخدمات السحابية: بنية، منصة، برنامج جاهز | 97 |
| IAM | إدارة الهويّات والصلاحيات | 102 |
| id | معرّف: اسم لعنصر واحد | 19 |
| idempotent | تكرار الطلب لا يغيّر النتيجة | 78 |
| if | إذا | 29 |
| iframe | إطار يعرض صفحة داخل صفحة | 17 |
| image | صورة | 15 |
| import and export | استيراد وتصدير | 40 |
| IN | ضمن قائمة قيم | 55 |
| IN and OUT parameters | معاملات داخلة ومعاملات خارجة | 59 |
| include | تضمين ملف داخل ملف | 64 |
| include and extend | علاقتا التضمين والتمديد بين حالات الاستخدام | 85 |
| increment | زيادة بواحد | 31 |
| index | الفهرس: رقم مكان العنصر ويبدأ من صفر | 34 |
| infinite loop | حلقة لا تنتهي | 31 |
| information architecture | هندسة المعلومات: تنظيم المحتوى والتنقّل | 88 |
| inheritance | الوراثة: صنف يأخذ صفات صنف آخر | 42 |
| inheritance in CSS | الوراثة: الابن يأخذ تنسيق أبيه | 22 |
| injection | الحقن | 94 |
| inner join | ربط داخلي: الصفوف المتطابقة فقط | 57 |
| input | حقل إدخال | 16 |
| input and output symbol | رمز الإدخال والإخراج: متوازي الأضلاع | 10 |
| input device | جهاز إدخال | 6 |
| input, process, output | مدخلات، معالجة، مخرجات | 9 |
| insert | إدراج سجل | 52 |
| install and uninstall | تثبيت وإزالة | 6 |
| instance | نسخة: كائن مصنوع من الصنف | 41 |
| integration testing | اختبار التكامل: الأجزاء معًا | 86 |
| integrity | سلامة البيانات: لا تتغيّر بلا إذن | 7 |
| interactive | تفاعلي | 37 |
| internet | الإنترنت: شبكة الشبكات | 3 |
| internship, cooperative training | تدريب تعاوني في جهة عمل | 105 |
| interview | مقابلة عمل | 105 |
| IP address | عنوان الجهاز على الشبكة | 3 |
| IS NULL | هل الخانة فارغة؟ | 55 |
| isolation | العزل: المعاملات لا تتداخل | 61 |
| issue | بلاغ أو مهمة مسجّلة في المشروع | 99 |
| item, element | عنصر في القائمة | 34 |
| iteration | دورة واحدة من الحلقة | 31 |
| iterative | تكراري: دورات متتالية تحسّن المنتج | 83 |
| join | ربط جدولين في استعلام واحد | 57 |
| JSON | صيغة نصية لتبادل البيانات | 46 |
| junction table | جدول الربط بين جدولين | 50 |
| justify | علِّل: اذكر السبب | 87 |
| JWT | رمز موقَّع يحمل بيانات المستخدم داخله | 79 |
| key | المفتاح: اسم الخاصية | 35 |
| key and value pair | زوج: مفتاح وقيمته | 65 |
| keyboard event | حدث لوحة المفاتيح | 38 |
| keyboard navigation | التنقّل بلوحة المفاتيح فقط | 17 |
| keyword | كلمة البحث | 72 |
| kilobyte, megabyte, gigabyte | كيلوبايت، ميغابايت، غيغابايت | 4 |
| label | تسمية الحقل | 16 |
| label the diagram | سمِّ أجزاء المخطط | 87 |
| LAN | شبكة محلية: في بيت أو مبنى | 12 |
| layout | تخطيط الصفحة | 21 |
| least privilege | أقل صلاحية تكفي للعمل | 62 |
| left join | ربط يساري: كل صفوف الجدول الأول حتى بلا مطابق | 57 |
| length | الطول: عدد العناصر | 34 |
| library | مكتبة: كود جاهز كتبه غيرك لتستخدمه | 43 |
| licence | رخصة الاستخدام | 6 |
| life cycle, SDLC | دورة حياة البرنامج: تحليل، تصميم، بناء، اختبار، نشر، صيانة | 83 |
| lifeline | خط الحياة في مخطط التتابع | 85 |
| limit | حدّ أعلى للعدد | 54 |
| linear search | البحث الخطّي: واحدًا واحدًا | 11 |
| link, hyperlink | رابط | 15 |
| list | قائمة | 15 |
| list the steps | اذكر الخطوات بالترتيب | 87 |
| live data | بيانات حيّة | 46 |
| live validation | تحقّق أثناء الكتابة | 38 |
| load balancer | موزّع الحِمل بين الخوادم | 101 |
| load testing | اختبار الحِمل: مستخدمون كثيرون معًا | 91 |
| loading indicator | مؤشر التحميل | 47 |
| local | محلّي: يُرى داخل دالته فقط | 33 |
| localhost | الخادم المحلي: جهازك يعمل كخادم | 63 |
| lock | قفل: يمنع غيرك من التعديل مؤقتًا | 61 |
| log file | ملف سجل: سطر لكل حدث | 66 |
| logic | المنطق | 4 |
| logic error | خطأ منطقي: يعمل لكن الناتج غلط | 30 |
| logical reasoning | الاستدلال المنطقي | 9 |
| login | تسجيل الدخول | 74 |
| logout | تسجيل الخروج | 74 |
| loop | حلقة تكرار | 10 |
| low fidelity and high fidelity | دقّة منخفضة ودقّة عالية | 89 |
| main | المحتوى الرئيسي | 18 |
| main branch | الفرع الرئيسي | 96 |
| maintenance | الصيانة | 86 |
| malware | برمجيات خبيثة | 7 |
| managed database | قاعدة بيانات مُدارة: المزوّد يتولّى الصيانة والنسخ | 102 |
| manual | الدليل الرسمي للّغة | 65 |
| manual testing | اختبار يدوي | 91 |
| many-to-many | متعدد لمتعدد | 50 |
| map | تحويل كل عنصر إلى عنصر جديد | 40 |
| margin | الهامش: المسافة خارج الصندوق | 20 |
| Markdown | صيغة كتابة بسيطة لملفات مثل README | 99 |
| media query | استعلام الوسائط: قاعدة لحجم شاشة معيّن | 24 |
| memory, RAM | الذاكرة المؤقتة | 2 |
| merge | دمج الفرع في الأصل | 96 |
| meta tag | وسم معلومات عن الصفحة | 17 |
| method | دالة تابعة لقيمة، تُكتب بعد نقطة | 28 |
| milestone | محطة رئيسية في الجدول | 86 |
| MIME type | نوع محتوى الملف الحقيقي | 73 |
| misconfiguration | إعدادات خاطئة تفتح ثغرة | 94 |
| mock | بديل مزيّف لجزء حقيقي أثناء الاختبار | 93 |
| mockup | تصميم ثابت بالألوان والخطوط النهائية | 89 |
| modal | نافذة منبثقة داخل الصفحة | 45 |
| model | نموذج مبسّط للواقع | 9 |
| model class | صنف النموذج: يمثّل جدولًا ويتعامل معه | 82 |
| module | وحدة: ملف كود يستورده ملف آخر | 40 |
| multi-table join | ربط أكثر من جدولين | 58 |
| multidimensional array | مصفوفة متعددة الأبعاد: مصفوفة داخل مصفوفة | 65 |
| multipart form | نموذج متعدد الأجزاء: يحمل ملفات | 73 |
| multiple choice | اختيار من متعدد | 12 |
| multiplicity | التعدّد: كم كائنًا يقابل كم | 85 |
| MVC | نموذج، عرض، متحكّم: تقسيم التطبيق إلى ثلاث طبقات | 82 |
| namespace | فضاء أسماء: يمنع تصادم الأسماء | 82 |
| NaN | ليس رقمًا: ناتج عملية حسابية فاشلة | 28 |
| navigation, `nav` | قائمة التنقّل | 18 |
| nested | متداخل: حلقة داخل حلقة | 31 |
| network | شبكة | 3 |
| new | أمر إنشاء كائن جديد | 41 |
| NEW and OLD | القيمة الجديدة والقيمة القديمة | 60 |
| newest first | الأحدث أولًا | 70 |
| non-functional requirement | متطلَّب غير وظيفي: كيف يكون النظام، مثل السرعة والأمان | 84 |
| non-functional testing | الاختبار غير الوظيفي: السرعة والأمان وسهولة الاستخدام | 91 |
| normalization | التطبيع: إزالة التكرار بتقسيم الجداول | 49 |
| NoSQL | قواعد بيانات غير جدولية | 62 |
| NOT | ليس، النفي | 4 |
| NOT NULL | لا يقبل الفراغ | 53 |
| null | فارغ عن قصد | 28 |
| number | رقم | 26 |
| object | كائن: شيء واحد له عدة خصائص | 35 |
| object storage | تخزين الكائنات: ملفات تُحفظ في «سلال» | 102 |
| observation | الملاحظة: مراقبة المستخدم وهو يعمل | 88 |
| offset | الإزاحة: كم سجلًّا نتخطّى | 72 |
| on demand | عند الطلب | 100 |
| on-premises | في مقرّ الشركة: خوادم تملكها وتديرها بنفسك | 100 |
| one-to-many | واحد لمتعدد | 50 |
| one-to-one | واحد لواحد | 50 |
| OOP | البرمجة كائنية التوجّه | 41 |
| open source | مفتوح المصدر: كوده متاح للجميع | 6 |
| OpenAPI, Swagger | صيغة قياسية لتوثيق الـ API | 80 |
| opening and closing tag | وسم الفتح ووسم الإغلاق | 14 |
| operating system | نظام التشغيل | 2 |
| operator | عامل: رمز العملية مثل + و - | 27 |
| OR | أو | 4 |
| order of execution | ترتيب تنفيذ أجزاء الاستعلام | 55 |
| ordered and unordered | مرتّبة وغير مرتّبة | 15 |
| origin | الأصل: عنوان الموقع الطالب | 79 |
| output | إخراج: ما يظهر له | 27 |
| output device | جهاز إخراج | 6 |
| overflow | ما يزيد عن حجم الصندوق | 22 |
| overlay | طبقة تغطّي الصفحة | 45 |
| override | إعادة تعريف دالة الأب في الابن | 42 |
| OWASP | منظمة تنشر أشهر ثغرات الويب | 76 |
| OWASP Top 10 | قائمة أخطر عشر ثغرات في الويب | 94 |
| ownership check | التحقّق من أن السجل ملك لهذا المستخدم | 76 |
| package | حزمة كود جاهزة | 82 |
| padding | الحشوة: المسافة داخل الصندوق | 20 |
| page number | رقم الصفحة | 72 |
| pagination | تقسيم النتائج إلى صفحات | 72 |
| pain point | نقطة ألم: ما يزعج المستخدم | 88 |
| paragraph | فقرة | 14 |
| parallel | بالتوازي: في الوقت نفسه | 48 |
| parameter | معامل: ما تستقبله الدالة | 32 |
| parent and children | الأب والأبناء | 44 |
| parent class and child class | الصنف الأب والصنف الابن | 42 |
| partial update | تحديث جزء من الصفحة فقط | 47 |
| pass | جولة كاملة على القائمة | 11 |
| pass and fail | نجح وفشل | 104 |
| path | مسار | 2 |
| pattern | نمط متكرر | 5 |
| pause point | نقطة توقّف تضعها في المنقِّح | 36 |
| pay as you go | الدفع حسب الاستخدام | 100 |
| payload | حمولة: النص الذي يُحقَن في الهجوم | 94 |
| PDF | صيغة ملف ثابتة للمشاركة والطباعة | 8 |
| PDO | أداة PHP للاتصال بقواعد البيانات | 69 |
| pending, fulfilled, rejected | معلّق، تحقّق، رُفض | 48 |
| penetration test | اختبار الاختراق: مهاجمة النظام بإذن صاحبه | 94 |
| performance | الأداء: سرعة الاستجابة | 62 |
| performance testing | اختبار الأداء | 91 |
| peripheral | جهاز طرفي: يُوصَل بالحاسوب | 6 |
| permission | إذن الوصول إلى الملف | 66 |
| persist | حفظ دائم | 69 |
| persona | شخصية نموذجية تمثّل فئة من المستخدمين | 88 |
| phishing | التصيّد: رسالة مزيّفة تسرق بياناتك | 7 |
| PHP | لغة برمجة تعمل على الخادم | 63 |
| pixel | بكسل: نقطة على الشاشة | 20 |
| placeholder | نص إرشادي داخل الحقل | 16 |
| plugin | إضافة | 43 |
| polymorphism | تعدّد الأشكال: الأمر نفسه يتصرّف حسب الكائن | 42 |
| pop | حذف الأخير | 34 |
| port | منفذ توصيل مثل USB | 6 |
| portfolio | معرض أعمالك | 105 |
| position | موضع العنصر | 22 |
| positive and negative test | اختبار بمدخل صحيح واختبار بمدخل خاطئ | 92 |
| POST | طلب يرسل البيانات مخفية في جسم الطلب | 67 |
| precondition | شرط مسبق قبل بدء الاختبار | 92 |
| preference | تفضيل المستخدم | 75 |
| prepared statement | عبارة مُحضّرة: استعلام آمن بأماكن فارغة للقيم | 69 |
| presentation | عرض تقديمي | 105 |
| prevent default | منع تصرّف المتصفح المعتاد | 38 |
| pricing calculator | حاسبة التكلفة | 102 |
| primary key | المفتاح الأساسي: رقم فريد لكل سجل | 49 |
| priority | الأولوية | 84 |
| privacy | الخصوصية | 7 |
| private | خاص: لا يُرى من خارج الصنف | 42 |
| private cloud | سحابة خاصة | 100 |
| privilege | صلاحية | 62 |
| problem | مشكلة، مسألة | 9 |
| process model | نموذج العمل: ترتيب تنفيذ المراحل | 83 |
| process symbol | رمز العملية: المستطيل | 10 |
| processor, CPU | المعالج | 2 |
| product owner | مالك المنتج: يمثّل العميل ويرتّب الأولويات | 83 |
| profile picture | الصورة الشخصية | 73 |
| program | برنامج | 26 |
| project scope | نطاق المشروع: ما يدخل فيه وما لا يدخل | 84 |
| promise | وعد: قيمة ستصل لاحقًا | 48 |
| property | خاصية | 19 |
| protected page | صفحة محمية | 74 |
| protocol | بروتوكول: قواعد التخاطب | 3 |
| prototype | نموذج أولي | 25 |
| provider | مزوّد الخدمة | 100 |
| pseudo-class | حالة خاصة للعنصر مثل `:hover` | 22 |
| pseudo-element | جزء وهمي من العنصر مثل `::before` | 22 |
| pseudocode | شيفرة زائفة: خطوات بكلام عادي | 5 |
| public | عام: يُرى من الخارج | 42 |
| public cloud | سحابة عامة | 100 |
| pull | سحب | 97 |
| pull request, PR | طلب دمج: اقتراح تغيير للمراجعة | 99 |
| push | إضافة في الآخر | 34 |
| PUT and PATCH | تحديث كامل وتحديث جزئي | 78 |
| quality assurance, QA | ضمان الجودة | 91 |
| query | استعلام: سؤال للقاعدة | 52 |
| query parameter | معامل في الرابط بعد علامة ؟ | 47 |
| query string | ما يأتي بعد علامة ؟ في الرابط | 72 |
| questionnaire | استبيان | 84 |
| random | عشوائي | 34 |
| ransomware | برنامج الفدية: يقفل ملفاتك ويطلب مالًا | 7 |
| rate limit | حدّ عدد المحاولات | 76 |
| read | قراءة | 71 |
| read and write | قراءة وكتابة | 66 |
| read-only | للقراءة فقط | 58 |
| recognition rather than recall | التعرّف بدل التذكّر | 90 |
| record, row | سجل، صف | 49 |
| red, green, refactor | أحمر، ثم أخضر، ثم تنظيم الكود | 93 |
| redirect | إعادة توجيه لصفحة أخرى | 71 |
| reduce | اختزال القائمة إلى قيمة واحدة | 40 |
| redundancy | التكرار غير الضروري للبيانات | 51 |
| refactor | إعادة تنظيم الكود دون تغيير عمله | 82 |
| referential integrity | سلامة المرجع: لا مفتاح أجنبي يشير إلى سجل غير موجود | 53 |
| region and availability zone | منطقة جغرافية، ومركز بيانات داخلها | 101 |
| regression testing | اختبار الانحدار: التأكد أن الجديد لم يكسر القديم | 91 |
| regular expression | تعبير نمطي: قالب لفحص شكل النص | 38 |
| relationship | علاقة بين جدولين | 49 |
| relative | نسبي: يتحرّك من مكانه الأصلي | 22 |
| relative path | مسار نسبي: بالنسبة لمكان الملف | 15 |
| remainder | باقي القسمة | 27 |
| remote | المستودع البعيد على الإنترنت | 97 |
| remove | حذف العنصر من الصفحة | 45 |
| repeating group | مجموعة أعمدة مكرّرة مثل phone1 و phone2 | 51 |
| repetition | تكرار | 5 |
| report | تقرير | 58 |
| repository, repo | مستودع: مجلد المشروع مع تاريخه | 95 |
| request | طلب | 3 |
| request body | جسم الطلب: البيانات المرسَلة | 78 |
| require | تضمين إلزامي: تتوقف الصفحة إن غاب الملف | 66 |
| required | إلزامي | 16 |
| requirement | متطلَّب: ما يجب أن يفعله الموقع | 25 |
| reset | إعادة الضبط | 39 |
| resolve | حلّ التعارض | 98 |
| resource | مورد: الشيء الذي يقدّمه الـ API | 78 |
| response | استجابة، ردّ | 3 |
| responsive | متجاوب: يتكيّف مع حجم الشاشة | 24 |
| REST | أسلوب شائع لتنظيم عناوين الـ API | 77 |
| restart | إعادة التشغيل | 6 |
| restore | استرجاع | 56 |
| return | إرجاع الناتج | 32 |
| reuse | إعادة الاستخدام | 32 |
| revert | إيداع جديد يعكس إيداعًا قديمًا | 98 |
| right join | ربط يميني: كل صفوف الجدول الثاني | 58 |
| risk | خطر محتمل على المشروع | 86 |
| role | دور المستخدم: مدير أو عضو | 75 |
| ROLLBACK | التراجع عن كل ما جرى في المعاملة | 61 |
| ROM | ذاكرة للقراءة فقط: تحفظ تعليمات تشغيل الجهاز | 12 |
| rounding | التقريب | 28 |
| route | مسار: عنوان يقابله كود | 78 |
| router | الموجّه، الراوتر | 3 |
| routine | روتين: إجراء أو دالة محفوظة | 59 |
| row | صف | 16 |
| runtime error | خطأ وقت التشغيل | 36 |
| sanitise | تنظيف المدخلات من الرموز غير المرغوبة | 68 |
| saved request | طلب محفوظ يُعاد إرساله | 80 |
| scalability | قابلية التوسّع | 100 |
| scale up and scale out | تكبير الخادم نفسه، أو زيادة عدد الخوادم | 101 |
| scenario | سيناريو: قصة قصيرة يُبنى عليها السؤال | 87 |
| schema | مخطط القاعدة: تعريف جداولها وأعمدتها | 50 |
| scope | النطاق: أين يُرى المتغيّر | 32 |
| screen reader | قارئ الشاشة: برنامج يقرأ الصفحة للكفيف | 17 |
| Scrum | سكرم: أشهر طرق العمل الرشيق | 83 |
| search as you type | بحث أثناء الكتابة | 47 |
| search box | مربع البحث | 72 |
| search engine | محرّك بحث | 18 |
| second normal form, 2NF | الشكل الثاني: كل عمود يعتمد على المفتاح كله | 51 |
| section | قسم | 18 |
| security | الأمان | 67 |
| security report | تقرير الأمان: ما وُجد وكيف أُصلح | 94 |
| select | اختيار، جلب | 52 |
| selection | الاختيار: تنفيذ طريق من طريقين | 10 |
| selector | المحدِّد: يختار العنصر | 19 |
| self join | ربط الجدول بنفسه | 58 |
| semantic | دلالي: وسم اسمه يشرح معناه | 18 |
| sensitive data | بيانات حسّاسة | 94 |
| separation of concerns | فصل المسؤوليات: كل جزء له عمل واحد | 82 |
| sequence | تسلسل | 5 |
| sequence diagram | مخطط التتابع: الرسائل بين الأجزاء بالترتيب | 85 |
| server | الخادم: حاسوب يخدم الآخرين | 3 |
| server side | جهة الخادم | 63 |
| server-side validation | تحقّق على الخادم | 68 |
| serverless | بلا خادم: تكتب الدالة والمزوّد يدير الباقي | 101 |
| service model | نموذج الخدمة: ما يديره المزوّد وما تديره أنت | 100 |
| session | جلسة: ذاكرة الخادم عن زائر واحد أثناء تصفّحه | 74 |
| session ID | رقم الجلسة | 75 |
| session timeout | انتهاء الجلسة بعد مدّة خمول | 75 |
| severity | شدّة المشكلة | 90 |
| severity and priority | شدّة الخطأ وأولوية إصلاحه | 92 |
| shadow | ظلّ | 20 |
| shared responsibility model | المسؤولية المشتركة: المزوّد يحمي السحابة وأنت تحمي ما تضعه فيها | 102 |
| shopping cart | سلّة المشتريات | 75 |
| short answer | إجابة قصيرة | 87 |
| sibling | الأخ: عنصر له الأب نفسه | 44 |
| site map | خريطة الموقع | 88 |
| sketch | رسم يدوي سريع | 89 |
| SLA | اتفاقية مستوى الخدمة: نسبة التشغيل الموعودة | 102 |
| slide | شريحة | 8 |
| slide effect | تأثير الانزلاق | 45 |
| slider | عارض صور متحرّك | 45 |
| smoke test | اختبار الدخان: فحص سريع أن الأساسيات تعمل | 91 |
| social engineering | الهندسة الاجتماعية: خداع الإنسان لا الجهاز | 7 |
| software | البرمجيات: البرامج | 2 |
| software container | حاوية برمجية: تطبيق مع كل ما يحتاجه في علبة واحدة | 101 |
| software engineering | هندسة البرمجيات: بناء البرامج بطريقة منظّمة | 83 |
| software quality | جودة البرمجيات | 86 |
| solution | حلّ | 9 |
| sort | ترتيب | 54 |
| sort order | اتجاه الترتيب | 72 |
| sorted | مرتَّب | 11 |
| source code | الشيفرة المصدرية | 14 |
| source, `src` | مصدر الصورة | 15 |
| span | امتداد العنصر على أكثر من خانة | 23 |
| specificity | الأولوية: أيّ قاعدة تفوز | 22 |
| spread | النشر: فرد عناصر المصفوفة | 40 |
| spreadsheet | جدول بيانات مثل Excel | 8 |
| sprint | دفعة عمل قصيرة من أسبوع إلى أربعة | 83 |
| spyware | برنامج تجسّس | 7 |
| SQL | لغة الاستعلام: لغة التخاطب مع قاعدة البيانات | 52 |
| SQL injection | حقن SQL: هجوم بكتابة أوامر في الحقل | 69 |
| SRS | وثيقة مواصفات المتطلبات | 84 |
| staging | التجهيز قبل الإيداع | 95 |
| stakeholder | صاحب مصلحة: كل مَن يهمّه المشروع | 83 |
| stash | تخبئة تغييرات غير مكتملة مؤقتًا | 98 |
| state | الحالة: ما يتذكّره البرنامج الآن | 39 |
| stateless | بلا حالة: كل طلب يحمل كل ما يلزمه | 78 |
| statement | عبارة، أمر كامل | 52 |
| static | تابع للصنف نفسه لا لكائن معيّن | 41 |
| static method | دالة تُستدعى من الصنف مباشرة | 82 |
| static page | صفحة ثابتة: ملف لا يتغيّر | 63 |
| status code | رمز الحالة: مثل 200 نجاح و404 غير موجود | 77 |
| step by step | خطوة بخطوة | 13 |
| steps to reproduce | خطوات إعادة إظهار الخطأ | 92 |
| sticky | لاصق: يثبت عند الوصول إليه بالتمرير | 22 |
| sticky form | نموذج يحتفظ بما كتبه المستخدم بعد الخطأ | 68 |
| stock | المخزون | 60 |
| storage | التخزين | 2 |
| stored function | دالة مخزَّنة تعيد قيمة | 59 |
| stored procedure | إجراء مخزَّن: أوامر SQL محفوظة باسم داخل القاعدة | 59 |
| string | نص | 26 |
| string function | دالة جاهزة للنصوص | 65 |
| style | تنسيق | 19 |
| style guide | دليل الأسلوب: الألوان والخطوط والأزرار | 89 |
| stylesheet | ملف التنسيقات | 19 |
| sub-problem | مشكلة فرعية | 9 |
| submit | إرسال | 16 |
| submit event | حدث إرسال النموذج | 38 |
| subquery | استعلام فرعي داخل استعلام آخر | 55 |
| substring | جزء من النص | 28 |
| success and error | نجاح الطلب وفشله | 47 |
| success rate | نسبة النجاح في المهمة | 90 |
| SUM and AVERAGE | دالتا المجموع والمتوسط | 8 |
| super | استدعاء الصنف الأب | 42 |
| survey | استطلاع رأي | 88 |
| swap | تبديل قيمتين | 11 |
| switch | اختيار من حالات ثابتة | 33 |
| synchronous | متزامن: سطر بعد سطر وكل سطر ينتظر ما قبله | 48 |
| syntax | قواعد كتابة اللغة | 64 |
| syntax error | خطأ في الكتابة | 30 |
| system software | برمجيات النظام: تشغّل الجهاز نفسه | 6 |
| system testing | اختبار النظام كاملًا | 86 |
| table | جدول | 16 |
| tabs | ألسنة تبويب | 44 |
| tag | وسم | 14 |
| tamper | العبث بالبيانات قبل إرسالها | 68 |
| target | الهدف: العنصر الذي وقع عليه الحدث | 38 |
| target audience | الجمهور المستهدف | 88 |
| task | مهمة | 103 |
| template | قالب | 64 |
| template string | نص فيه متغيّرات | 27 |
| temporary file | ملف مؤقت | 73 |
| terminal | الطرفية: نافذة الأوامر | 95 |
| terminator | رمز البداية والنهاية: الشكل البيضاوي | 10 |
| ternary | شرط مختصر في سطر واحد | 33 |
| test case | حالة اختبار: قيمة تجرّبها ونتيجة تتوقّعها | 30 |
| test data | بيانات الاختبار | 92 |
| test plan | خطة الاختبار | 104 |
| test runner | مشغِّل الاختبارات | 93 |
| test scenario | سيناريو اختبار: موقف يُختبَر | 92 |
| test suite | مجموعة اختبارات تعمل معًا | 93 |
| test-driven development, TDD | كتابة الاختبار قبل الكود | 93 |
| testing | الاختبار | 104 |
| testing framework | إطار اختبار مثل Jest و PHPUnit | 93 |
| then | ثمّ: ماذا تفعل عند وصول القيمة | 48 |
| think aloud | التفكير بصوت مسموع أثناء الاستخدام | 90 |
| third normal form, 3NF | الشكل الثالث: لا عمود يعتمد على عمود غير المفتاح | 51 |
| this | هذا الكائن نفسه | 41 |
| throw | ارمِ خطأً عن قصد | 36 |
| timeout | انتهاء المهلة | 47 |
| timer | مؤقّت | 38 |
| timestamp | طابع زمني: عدد الثواني منذ عام 1970 | 65 |
| toggle | تبديل بين حالتين | 43 |
| token | رمز سرّي عشوائي | 76 |
| trace table | جدول التتبّع: قيم المتغيّرات خطوة بخطوة | 11 |
| traceability | التتبّع: ربط كل اختبار بمتطلَّبه | 92 |
| track | مسار: صف أو عمود في الشبكة | 23 |
| transaction | معاملة: عمليات تنجح كلها أو تفشل كلها | 56 |
| transition | انتقال ناعم | 21 |
| traversal | التنقّل بين العناصر: الأب والأبناء والإخوة | 44 |
| trigger | زناد: كود يعمل تلقائيًا عند حدث في الجدول | 60 |
| troubleshooting | تشخيص الأعطال وحلّها | 6 |
| true | صحيح | 29 |
| true or false | صح أو خطأ | 12 |
| truth table | جدول الصواب | 4 |
| truthy and falsy | قيم تُعامَل كصح أو كخطأ | 28 |
| try | حاوِل | 36 |
| two-factor authentication, 2FA | التحقق بخطوتين | 7 |
| type conversion | تحويل نوع القيمة | 28 |
| UML | لغة النمذجة الموحّدة: رسوم قياسية لوصف النظام | 85 |
| unauthorized | غير مصرَّح: رمز 401 | 79 |
| undefined | غير معرَّف: متغيّر بلا قيمة | 28 |
| union | توحيد نتيجتَي استعلامين في قائمة واحدة | 58 |
| UNIQUE | لا يقبل التكرار | 53 |
| unique name | اسم فريد لا يتكرّر | 73 |
| unit | وحدة قياس مثل `px` و`%` و`rem` | 23 |
| unit testing | اختبار الوحدة: أصغر جزء وحده | 86 |
| update | تحديث | 6 |
| upload | رفع ملف إلى الخادم | 73 |
| uploads folder | مجلد المرفوعات | 73 |
| uppercase and lowercase | أحرف كبيرة وأحرف صغيرة | 28 |
| upstream | المستودع الأصلي الذي نُسخ منه | 99 |
| usability | سهولة الاستخدام | 24 |
| usability test | اختبار سهولة الاستخدام مع شخص حقيقي | 90 |
| use case | حالة استخدام: ما يفعله مستخدم معيّن بالنظام | 84 |
| use case diagram | مخطط حالات الاستخدام | 85 |
| user | المستخدم | 39 |
| user account | حساب مستخدم في القاعدة | 62 |
| user experience, UX | تجربة المستخدم: شعور الزائر وسهولة الاستخدام | 24 |
| user input | مدخلات المستخدم | 67 |
| user interface, UI | واجهة المستخدم: ما يراه ويضغطه | 24 |
| user journey | رحلة المستخدم: خطواته من البداية إلى الهدف | 88 |
| user research | بحث المستخدمين: معرفة مَن هم وماذا يحتاجون | 88 |
| user story | قصة مستخدم: «كزائر، أريد أن… لكي…» | 84 |
| validation | التحقّق من صحة المدخلات | 37 |
| validation pattern | قالب يجب أن يطابقه النص | 68 |
| validator | مدقِّق الأخطاء | 18 |
| value | قيمة | 19 |
| `var_dump` | طباعة محتوى المتغيّر كاملًا للفحص | 65 |
| variable | متغيّر: اسم يحفظ قيمة | 10 |
| verification and validation | التحقّق والمصادقة: بنيناه صحيحًا، وبنينا الشيء الصحيح | 86 |
| version control | إدارة الإصدارات: حفظ تاريخ كل تغيير في الكود | 95 |
| version tag | وسم إصدار مثل v1.0 | 96 |
| versioning | ترقيم إصدارات الـ API | 78 |
| video | فيديو | 17 |
| view | عرض: استعلام محفوظ باسم | 57 |
| viewport | نافذة العرض | 24 |
| virtual machine, VM | آلة افتراضية: حاسوب كامل داخل حاسوب | 101 |
| virtual network | شبكة خاصة داخل السحابة | 102 |
| virtual table | جدول وهمي: لا يحفظ بيانات بل استعلامًا | 58 |
| virtualization | المحاكاة الافتراضية: تقسيم جهاز حقيقي إلى أجهزة وهمية | 101 |
| virus | فيروس: برنامج خبيث ينسخ نفسه | 7 |
| visual hierarchy | التسلسل البصري: الأهم يُرى أولًا | 89 |
| vulnerability | ثغرة أمنية | 76 |
| WAN | شبكة واسعة: بين المدن والدول | 12 |
| waterfall | نموذج الشلّال: مرحلة بعد مرحلة بلا رجوع | 83 |
| web API | واجهة برمجية للويب: صفحة تعيد بيانات لا تصميمًا | 77 |
| what is the output | ما الناتج؟ | 13 |
| white box | الصندوق الأبيض: اختبار مع معرفة الكود | 91 |
| white space | المساحة الفارغة حول العناصر | 89 |
| whitelist | قائمة المسموح فقط، وما عداها مرفوض | 68 |
| width and height | العرض والارتفاع | 20 |
| wildcard | رمز بديل في البحث مثل % | 55 |
| wireframe | مخطط هيكلي: رسم بسيط للصفحة قبل بنائها | 25 |
| word processor | معالج النصوص مثل Word | 8 |
| workflow | سير العمل المتّفق عليه في الفريق | 99 |
| worst case | أسوأ حالة | 11 |
| XSS | هجوم حقن كود في الصفحة | 67 |
| z-index | ترتيب الطبقات: مَن فوق مَن | 22 |
