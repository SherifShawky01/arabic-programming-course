/* ===== 5 · practice 2: the weekly timetable, one merged cell for the break ===== */
SCENES.push({ id: 'timetable', star: true, name: ['جدولك الأسبوعي', 'Timetable'], mins: 7,
  notes: [
    ['دعه يضغط «شغّل» قبل أن يغيّر شيئاً: الاستراحة محشورة في خلية واحدة تحت عمود الأحد، وبقية الصف فارغ.', 'Let him press “Run” before changing anything: the break is squeezed into one cell under Sunday, and the rest of the row is empty.'],
    [l16I('`colspan="5"` معناها: هذه الخلية تمتد على 5 أعمدة. الأسبوع هنا من الأحد إلى الخميس: 5 أيام.'), l16I('`colspan="5"` means: this cell spans 5 columns. The week here runs Sunday to Thursday: 5 days.')],
    [l16I('ليكتبها: المؤشر ينتظره في سطر 5:00، داخل وسم `<td>` الثاني بعد الحرفين td. يضغط مفتاح `colspan="` (يكتب المسافة قبله)، ثم 5، ثم `"`. الرقم 5 بالأرقام الإنجليزية: المتصفح لا يفهم ٥.'), 'To write it: the caret waits on the 5:00 line, inside the second <td> tag, right after the letters td. He taps the colspan=" key (it types the space before it), then 5, then ". The 5 is a Western digit: the browser does not understand ٥.'],
    ['الملف اسمه schedule.html. محرّر التدريب لا يحفظ شيئاً: إن كتب فيه جدوله الحقيقي فليصوّر الشاشة.', 'The file is called schedule.html. The practice editor saves nothing: if he types his real timetable in it, he takes a screenshot.'],
  ],
  render(root, ctx) {
    head(root, this, L('جدولك الأسبوعي: خلية ممتدة', 'Your weekly timetable: a merged cell'),
      h('span', {}, rich(L('الخاصية `colspan` تجعل خلية واحدة تمتد على عدّة أعمدة. شغّل الجدول أولاً لترى مشكلة الاستراحة، ثم أصلحها.', 'The attribute `colspan` makes one cell span several columns. Run the timetable first to see the break’s problem, then fix it.'))));
    const brk = L('استراحة', 'Break');
    const days = [L('أحد', 'Sun'), L('اثنين', 'Mon'), L('ثلاثاء', 'Tue'), L('أربعاء', 'Wed'), L('خميس', 'Thu')];   /* short names: the six columns fit a phone */
    const row = cells => '<tr>' + cells.map(c => '<td>' + c + '</td>').join('') + '</tr>';
    const start = l16Page(L('جدولي الأسبوعي', 'My weekly timetable'), ['<table>', '<caption>' + L('جدولي الأسبوعي', 'My weekly timetable') + '</caption>',
      '<tr>' + [L('الوقت', 'Time')].concat(days).map(c => '<th>' + c + '</th>').join('') + '</tr>',
      row(['4:00', 'HTML', L('إنجليزي', 'English'), 'HTML', L('مراجعة', 'Review'), 'HTML']),
      row(['5:00', brk]),
      row(['5:30', L('كرة ⚽', 'Football ⚽'), 'HTML', L('إنجليزي', 'English'), 'HTML', L('مراجعة', 'Review')]),
      '</table>'], true);
    const cell = d => [...d.querySelectorAll('td')].find(td => td.textContent.trim() === brk);
    const span = d => (cell(d) ? (cell(d).getAttribute('colspan') || '').trim() : '');
    const cells = d => (cell(d) ? [...cell(d).parentElement.cells] : []);
    const HOW = L('في سطر 5:00، داخل وسم `<td>` الثاني، بعد الحرفين td: مسافة، ثم `colspan="5"`. مفتاح `colspan="` يكتب المسافة وأول علامة تنصيص.', 'On the 5:00 line, inside the second `<td>` tag, after the letters td: a space, then `colspan="5"`. The `colspan="` key types the space and the first quote mark.');
    const card = l16Card(), msg = h('p', { class: 'say' });
    const ed = codeEditor({ start, file: 'schedule.html', keys: [l16Att('colspan')], caret: '>' + brk + '</td>',
      goals: [
        l16Body(),
        { t: L('خلية الاستراحة تمتد: `colspan`', 'The break cell spans: `colspan`'), ok: d => !!cell(d) && cell(d).hasAttribute('colspan'),
          hint: (d, c) => (/<td[a-z]/i.test(c) ? L('بين td و colspan مسافة. اكتبها هكذا: `<td colspan="5">`', 'There is a space between td and colspan. Write it like this: `<td colspan="5">`')
            : c.includes('<td>5:00</td><td>' + brk) ? L('انظر إلى الجوال: الاستراحة محشورة في خلية واحدة تحت عمود الأحد. ', 'Look at the phone: the break is squeezed into one cell under Sunday. ') + HOW : HOW) },
        { t: L('على الأيام الخمسة: `colspan="5"`', 'Across the five days: `colspan="5"`'), ok: d => span(d) === '5',
          hint: d => (/[٠-٩۰-۹]/.test(span(d)) ? L('اكتب الرقم 5 بالأرقام الإنجليزية: 5 لا ٥. المتصفح لا يفهم ٥ هنا.', 'Type the digit 5 as a Western digit: 5, not ٥. The browser does not understand ٥ here.')
            : L(`الاستراحة تغطي كل الأيام، من الأحد إلى الخميس: عُدّها، واكتب العدد قيمةً لـ \`colspan\`.${span(d) ? ' القيمة عندك الآن ' + span(d) + '.' : ''}`, `The break covers every day, Sunday to Thursday: count them, and make that number the value of \`colspan\`.${span(d) ? ' Your value now is ' + span(d) + '.' : ''}`)) },
        { t: L('القيمة بين علامتي تنصيص', 'The value between quote marks'), ok: (d, c) => /colspan\s*=\s*(["'])\s*5\s*\1/i.test(c), hint: L('ضع القيمة بين علامتي تنصيص: `colspan="5"`', 'Put the value between quote marks: `colspan="5"`') },
        { t: L('سطر 5:00 كامل: الوقت، ثم الاستراحة', 'The 5:00 line is whole: the time, then the break'), ok: d => cells(d).length === 2 && cells(d)[0].textContent.trim() === '5:00',
          hint: d => (cells(d)[0] !== undefined && cells(d)[0].textContent.trim() !== '5:00' ? L('لا تحذف خلية الوقت `<td>5:00</td>`: السطر يبدأ بها، ثم خلية الاستراحة. اضغط «↺ من البداية» إن احتجت.', 'Do not delete the time cell `<td>5:00</td>`: the line starts with it, then the break cell. Press “↺ Start over” if you need to.')
            : L('في سطر 5:00 خليتان فقط: الوقت، ثم الاستراحة.', 'The 5:00 line has two cells only: the time, then the break.')) },
        l16Closed(),
      ],
      pass: L('الاستراحة صارت خلية واحدة تمتد على الأيام الخمسة ✓', 'The break is now one cell across the five days ✓'),
      onPass: () => {
        card.hidden = false;
        runQuiz(ctx, card, msg, [{ q: h('span', {}, rich(L('ماذا تفعل `colspan="5"`؟', 'What does `colspan="5"` do?'))),
          opts: [[L('تجعل الخلية تمتد على 5 أعمدة', 'It makes the cell span 5 columns'), true], [L('تصنع 5 صفوف جديدة', 'It makes 5 new rows'), false], [L('تكتب الكلمة 5 مرات', 'It writes the word 5 times'), false]],
          ok: L('صحيح: col من column (عمود)، و span تعني «يمتد».', 'Right: col comes from column, and span means “stretch across”.'),
          no: L('انظر إلى الجوال: هل زادت الصفوف؟ أم صارت خلية الاستراحة أوسع؟', 'Look at the phone: did the rows grow? Or did the break cell get wider?') }], (n, el) => {
          ckSay(msg, L('هذا `schedule.html`. اكتب فيه جدولك الحقيقي إن شئت، ثم صوّر الشاشة: محرّر التدريب لا يحفظ ما تكتبه.', 'This is `schedule.html`. Type your real timetable in it if you like, then take a screenshot: the practice editor does not save what you type.'), 'gold');
          ctx.done(el);
        });
        l16Later(ctx, () => l16Show(card), 400);
      } });
    root.append(l16CssNote(), ed.el, card, msg);
  } });

/* the contact form, at the stage each station needs: o = { mail, btn, ph, req } */
function l16Contact(o) {
  const req = o.req ? ' required' : '';
  return l16Page(L('تواصل معنا', 'Contact us'), ['<form>',
    '<label for="name">' + L('الاسم', 'Name') + '</label><br>', '<input type="text" id="name" name="name"' + req + '><br>',
    o.mail ? ['<label for="email">' + L('البريد', 'Email') + '</label><br>', '<input type="email" id="email" name="email"' + (o.ph ? ' placeholder="name@example.com"' : '') + req + '><br>'] : [''],
    '<label for="msg">' + L('رسالتك', 'Your message') + '</label><br>', '<textarea id="msg" name="msg"' + req + '></textarea><br>',
    o.btn ? '<button type="submit">' + L('إرسال', 'Send') + '</button>' : '',
    '</form>'].flat());
}

/* ===== 6 · practice 3: the contact form, he adds the email field and the send button ===== */
SCENES.push({ id: 'contact', star: true, name: ['نموذج التواصل', 'Contact form'], mins: 8,
  notes: [
    ['النموذج (form) يجمع الحقول. كل حقل زوج: تسمية (label) تقول ماذا تكتب، ثم حقل الإدخال (input) نفسه.', 'A form holds the fields. Each field is a pair: a label that says what to type, then the input itself.'],
    [l16I('`for="email"` في التسمية و `id="email"` في الحقل كلمة واحدة: هكذا يعرف المتصفح أنهما معاً. و `name` اسم القيمة حين يُرسل النموذج: الحقل بلا `name` لا تُرسل قيمته، والقائمة تطلبه.'), l16I('`for="email"` on the label and `id="email"` on the field are the same word: that is how the browser knows they belong together. `name` is the value’s name when the form is sent: a field with no `name` is not sent, and the list asks for it.')],
    [l16I('الزر داخل النموذج يرسله. `type="submit"` يقولها صراحة: submit معناها «إرسال». أما `type="button"` فزر لا يرسل شيئاً، والقائمة ترفضه.'), l16I('A button inside a form sends it. `type="submit"` says so plainly: submit means “send”. A `type="button"` button sends nothing, and the list refuses it.')],
    ['يكتب في السطر الفارغ الأول حقل البريد (سطران)، وفي السطر الفارغ الأخير الزر. التلميح الأحمر يدلّه.', 'He types the email field (two lines) on the first empty line, and the button on the last empty line. The red hint guides him.'],
  ],
  render(root, ctx) {
    head(root, this, L('نموذج التواصل', 'The contact form'),
      [L('النموذج ', 'A form '), h('b', { class: 'ltr gold' }, L('form', 'نموذج')), L(' يجمع الحقول. كل حقل: تسمية ', ' holds the fields. Each field: a label '), h('b', { class: 'ltr gold' }, L('label', 'تسمية الحقل')), L(' ثم حقل إدخال ', ' then an input '), h('b', { class: 'ltr gold' }, L('input', 'حقل إدخال')), L('. أضف حقل البريد، وزر الإرسال.', '. Add the email field and the send button.')]);
    const legend = h('div', { class: 'panel l16-legend' },
      h('p', {}, rich(L('`for="name"` في التسمية = `id="name"` في الحقل: هكذا يعرف المتصفح أنهما معاً.', '`for="name"` on the label = `id="name"` on the field: that is how the browser knows they belong together.'))),
      h('p', {}, rich(L('`name="name"`: اسم القيمة حين يُرسل النموذج.', '`name="name"`: the value’s name when the form is sent.'))),
      h('p', {}, rich(L('`<textarea>`: مربع كبير لرسالة طويلة. و `<button type="submit">`: زر إرسال (submit) يرسل النموذج.', '`<textarea>`: a big box for a long message. `<button type="submit">`: a submit button that sends the form.'))));
    /* everything is looked for INSIDE the form: a field typed after </form> does not count */
    const mail = d => l16Form(d).querySelector('input#email');
    const anyMail = d => l16Form(d).querySelector('input[type="email" i]');
    const start = l16Contact({});
    const ed = codeEditor({ start, file: 'contact.html', keys: ['label', l16Att('for'), 'input', l16Att('type'), l16Att('id'), l16Att('name'), 'email', '<br>', 'button', 'submit'], caret: l16Gap(start),
      goals: [
        l16Body(),
        l16InForm(),
        { t: L('تسمية البريد: `<label for="email">`', 'The email label: `<label for="email">`'), ok: d => !!l16Form(d).querySelector('label[for="email"]'),
          hint: L('في السطر الفارغ الأول (تحت حقل الاسم) اكتب التسمية: `<label for="email">البريد</label><br>`', 'On the first empty line (under the name field) type the label: `<label for="email">Email</label><br>`') },
        l16Worded(),
        { t: L('حقل البريد: `<input type="email" id="email">`', 'The email field: `<input type="email" id="email">`'), ok: d => !!mail(d) && (mail(d).getAttribute('type') || '').toLowerCase() === 'email',
          hint: d => (mail(d) ? L('نوع حقل البريد: `type="email"`', 'The email field’s type: `type="email"`')
            : anyMail(d) ? L('حقل البريد يحتاج `id="email"`: الكلمة نفسها التي في `for` تسميته.', 'The email field needs `id="email"`: the same word as in its label’s `for`.')
              : L('تحت التسمية اكتب الحقل: `<input type="email" id="email" name="email"><br>`', 'Under the label type the field: `<input type="email" id="email" name="email"><br>`')) },
        l16Named(), l16Unique(), l16Quotes(),
        l16Submit(L('في السطر الفارغ الأخير، قبل `</form>`: `<button type="submit">إرسال</button>`', 'On the last empty line, before `</form>`: `<button type="submit">Send</button>`')),
        l16Closed(),
      ],
      onPass: e => {
        ckSay(e.msg, L('نموذج تواصل كامل! في المعاينة اضغط كلمة «البريد»: يقفز المؤشر إلى مربعها، وعلى أغلب الجوالات تظهر علامة @ في لوحة المفاتيح.', 'A whole contact form! In the preview tap the word “Email”: the cursor jumps into its box, and on most phones the keyboard shows @.'), 'gold');
        ctx.done(e.el);
      } });
    root.append(legend, ed.el);
  } });

/* ===== 7 · the input types: text, email, password, number, date, checkbox, radio ===== */
SCENES.push({ id: 'types', star: true, name: ['أنواع الحقول', 'Input types'], mins: 6,
  notes: [
    [l16I('الوسم نفسه `<input>`، والخاصية `type` تغيّر ما يفعله. يضغط كل نوع ويجرّبه في الجوال الصغير.'), l16I('The same `<input>` tag; the `type` attribute changes what it does. He taps each type and tries it in the small phone.')],
    ['radio: اختيار واحد فقط من المجموعة. checkbox: واحد أو أكثر، أو لا شيء.', 'radio: only one choice from the group. checkbox: one or more, or none.'],
    ['password يُظهر نقاطاً بدل الحروف. date يفتح تقويماً. number للأرقام.', 'password shows dots instead of letters. date opens a calendar. number is for numbers.'],
  ],
  render(root, ctx) {
    head(root, this, L('سبعة أنواع لحقل واحد', 'Seven types for one field'),
      h('span', {}, rich(L('الوسم نفسه `<input>`، والخاصية `type` تغيّر عمله. اضغط كل نوع وجرّبه في الجوال.', 'The same `<input>` tag; the `type` attribute changes what it does. Tap each type and try it in the phone.'))));
    let uid = 0;
    const one = (type, lab, extra) => { const id = 'l16t-' + (++uid); return [h('label', { for: id }, lab), h('br'), h('input', Object.assign({ type, id }, extra || {})), h('br')]; };
    const pick = (type, name, labs) => labs.map(l => { const id = 'l16t-' + (++uid); return h('span', { class: 'l16-pickrow' }, h('input', { type, id, name }), h('label', { for: id }, l)); });
    const T = [
      ['text', ['نص عادي: اسم، مدينة، فريق.', 'Plain text: a name, a city, a team.'], () => one('text', L('المدينة', 'City'))],
      ['email', ['بريد إلكتروني: على أغلب الجوالات تظهر علامة @ في لوحة المفاتيح، والمتصفح يفحص البريد عند الإرسال.', 'Email: on most phones the keyboard shows @, and the browser checks the email when the form is sent.'], () => one('email', L('البريد', 'Email'))],
      ['password', ['كلمة مرور: ما تكتبه يظهر نقاطاً، فلا يراه من بجانبك.', 'Password: what you type shows as dots, so the person beside you cannot read it.'], () => one('password', L('كلمة المرور', 'Password'), { value: 'mazen2026' })],
      ['number', ['رقم: للكمية والعمر. على الجوال تظهر عادةً لوحة الأرقام.', 'A number: for a quantity or an age. On a phone the number keyboard usually shows.'], () => one('number', L('الكمية', 'Quantity'), { value: '2' })],
      ['date', ['تاريخ: يفتح تقويماً تختار منه اليوم.', 'A date: it opens a calendar to pick the day from.'], () => one('date', L('تاريخ الميلاد', 'Date of birth'))],
      ['checkbox', ['مربع اختيار (checkbox): تختار واحداً أو أكثر، أو لا شيء.', 'A checkbox: you pick one or more, or none.'], () => pick('checkbox', 'extra', [L('سكر', 'Sugar'), L('حليب', 'Milk'), L('هيل', 'Cardamom')])],
      ['radio', ['زر اختيار (radio): واحد فقط من المجموعة. الأزرار التي لها name واحد مجموعة واحدة.', 'A radio button: only one from the group. Radio buttons with the same name are one group.'], () => pick('radio', 'size', [L('صغير', 'Small'), L('وسط', 'Medium'), L('كبير', 'Large')])],
    ];
    const seen = new Set(), msg = h('p', { class: 'say' }), card = l16Card();
    const code = h('div', { class: 'l16-tcode' }), mean = h('p', { class: 'l16-mean' }, L('اضغط نوعاً ↑', 'Tap a type ↑'));
    const demo = h('form', { class: 'l16-form', onsubmit: e => e.preventDefault() });
    const phone = h('div', { class: 'l16-ph' }, h('div', { class: 'l16-url' }, 'types.html'), h('div', { class: 'l16-scr', dir: L('rtl', 'ltr') }, demo));
    const opt = (t, right) => [h('span', {}, rich('`type="' + t + '"`')), right];
    const QS = [
      { q: L('تاريخ ميلاد اللاعب: أيّ نوع؟', 'A player’s date of birth: which type?'), opts: [opt('date', true), opt('text', false), opt('number', false)], ok: L('نعم: date يفتح تقويماً.', 'Yes: date opens a calendar.'), no: L('أيّ نوع فتح تقويماً؟', 'Which type opened a calendar?') },
      { q: L('كلمة سرّ لا يراها من بجانبك: أيّ نوع؟', 'A secret the person beside you must not see: which type?'), opts: [opt('password', true), opt('text', false), opt('email', false)], ok: L('صحيح: password يُظهر نقاطاً.', 'Right: password shows dots.'), no: L('أيّ نوع أظهر نقاطاً بدل الحروف؟', 'Which type showed dots instead of letters?') },
      { q: L('حجم القهوة: حجم واحد فقط من ثلاثة. أيّ نوع؟', 'The coffee size: only one size of three. Which type?'), opts: [opt('radio', true), opt('checkbox', false), opt('number', false)], ok: L('نعم: radio اختيار واحد فقط.', 'Yes: radio is one choice only.'), no: L('أيّ نوع لا يسمح إلا باختيار واحد؟', 'Which type allows only one choice?') },
      { q: L('إضافات القهوة: سكر وحليب معاً. أيّ نوع؟', 'Coffee extras: sugar and milk together. Which type?'), opts: [opt('checkbox', true), opt('radio', false), opt('date', false)], ok: L('صحيح: checkbox تختار منه أكثر من واحد.', 'Correct: with checkboxes you can pick more than one.'), no: L('هنا تريد أكثر من اختيار واحد. أيّ نوع يسمح بذلك؟', 'Here you want more than one choice. Which type allows that?') },
    ];
    const chips = h('div', { class: 'l16-chips' }, T.map(([t, m, make]) => h('button', { class: 'l16-chip', type: 'button', onclick: e => {
      [...chips.children].forEach(c => c.classList.remove('l16-cur'));
      e.currentTarget.classList.add('l16-on', 'l16-cur');
      code.replaceChildren(ckCode('<input type="' + t + '">'));
      mean.textContent = L(...m); replay(mean, 'reveal');
      demo.replaceChildren(...make()); Snd.play('pick'); seen.add(t);
      if (seen.size < T.length || !card.hidden) return;
      card.hidden = false;
      say(msg, L('سبعة أنواع جرّبتها كلها. والآن: أيّ نوع لكل حاجة؟', 'You tried all seven types. Now: which type for each need?'), 'gold');
      runQuiz(ctx, card, msg, QS, (n, el) => {
        say(msg, L('اختر النوع حسب البيانات، والمتصفح يعطي الزائر الأداة المناسبة، من لوحة الأرقام إلى التقويم.', 'Pick the type that fits the data, and the browser gives the visitor the right tool, from the number keyboard to the calendar.'), 'gold');
        ctx.done(el);
      });
      l16Later(ctx, () => l16Show(card), 300);
    } }, t)));
    root.append(chips, code, mean, phone, card, msg);
  } });

/* ===== 8 · placeholder: a hint inside the box, gone as soon as he types ===== */
SCENES.push({ id: 'placeholder', star: true, name: ['النص الإرشادي', 'The placeholder'], mins: 5,
  notes: [
    ['النص الإرشادي (placeholder) كلام رمادي داخل المربع: مثال لما يُكتب. يختفي مع أول حرف.', 'A placeholder is grey words inside the box: an example of what to type. It disappears with the first letter.'],
    ['بعد «شغّل»: يضغط مربع البريد في المعاينة ويكتب حرفاً واحداً. يرى النص الرمادي يختفي.', 'After “Run”: he taps the email box in the preview and types one letter. He sees the grey words vanish.'],
    ['عادة جيدة: النص الإرشادي لا يغني عن التسمية (label)، لأنه يختفي فينسى الزائر ماذا يكتب.', 'A good habit: a placeholder does not replace the label, because it vanishes and the visitor forgets what to type.'],
  ],
  render(root, ctx) {
    head(root, this, L('نص إرشادي داخل الحقل', 'A hint inside the box'),
      [L('النص الإرشادي ', 'A placeholder '), h('b', { class: 'ltr gold' }, L('placeholder', 'نص إرشادي')), h('span', {}, rich(L(' كلام رمادي داخل المربع، مثال لما يُكتب فيه. أضفه إلى حقل البريد: `placeholder="name@example.com"`', ' is grey words inside the box, an example of what goes in it. Add one to the email field: `placeholder="name@example.com"`')))]);
    const mail = d => l16Form(d).querySelector('input#email');
    const ph = d => (mail(d) ? (mail(d).getAttribute('placeholder') || '').trim() : '');
    const card = l16Card(), msg = h('p', { class: 'say' });
    /* the caret waits inside the email field's tag, just before its > */
    const ed = codeEditor({ start: l16Contact({ mail: true, btn: true }), file: 'contact.html', keys: [l16Att('placeholder'), '@'], caret: '><br>\n<label for="msg">',
      goals: [
        l16Body(),
        { t: L('نص إرشادي في حقل البريد', 'A placeholder in the email field'), ok: d => !!ph(d),
          hint: L('داخل `<input type="email" …>`، قبل `>` مباشرة: مسافة ثم `placeholder="name@example.com"`', 'Inside `<input type="email" …>`, right before `>`: a space, then `placeholder="name@example.com"`') },
        { t: L('حقل البريد ما زالت له تسمية', 'The email field still has its label'), ok: d => !!mail(d) && l16Labelled(l16Form(d), mail(d)),
          hint: L('النص الإرشادي لا يغني عن التسمية: أبقِ `<label for="email">البريد</label>` قبل حقل البريد.', 'A placeholder does not replace the label: keep `<label for="email">Email</label>` before the email field.') },
        l16Worded(), l16Quotes(), l16Closed(),
      ],
      pass: L('انظر إلى مربع البريد في الجوال: فيه كلام رمادي ✓', 'Look at the email box in the phone: grey words inside ✓'),
      onPass: () => {
        card.hidden = false;
        ckSay(msg, L('في المعاينة: اضغط مربع البريد واكتب حرفاً واحداً. راقب الكلام الرمادي.', 'In the preview: tap the email box and type one letter. Watch the grey words.'), 'gold');
        runQuiz(ctx, card, msg, [
          { q: L('ماذا يحدث للنص الإرشادي (placeholder) حين تبدأ الكتابة؟', 'What happens to the placeholder when you start typing?'),
            opts: [[L('يختفي', 'It disappears'), true], [L('يبقى ويُرسل مع النموذج', 'It stays and is sent with the form'), false], [L('يصير عريضاً', 'It turns bold'), false]],
            ok: L('صحيح: يختفي مع أول حرف.', 'Right: it vanishes with the first letter.'), no: L('اكتب حرفاً في مربع البريد في المعاينة، وانظر.', 'Type a letter in the email box in the preview, and look.') },
          { q: L('هل يكفي النص الإرشادي بدل التسمية (label)؟', 'Can a placeholder replace the label?'),
            opts: [[L('لا: يختفي حين تكتب، فينسى الزائر ماذا يكتب. التسمية تبقى دائماً', 'No: it vanishes when you type, so the visitor forgets what to type. The label always stays'), true], [L('نعم: لا حاجة إلى التسمية أبداً', 'Yes: the label is never needed'), false], [L('نعم: لأنه أجمل', 'Yes: because it looks nicer'), false]],
            ok: L('بالضبط. التسمية للحقل دائماً، والنص الإرشادي مثال إضافي فقط.', 'Exactly. Every field keeps its label; the placeholder is only an extra example.'), no: L('ماذا يبقى أمام الزائر بعد أن يكتب الحرف الأول؟', 'What is left for the visitor to read after the first letter?') },
        ], (n, el) => {
          ckSay(msg, L('النص الإرشادي مثال يختفي، والتسمية تبقى. الاثنان معاً أفضل.', 'The placeholder is an example that vanishes; the label stays. Both together are best.'), 'gold');
          ctx.done(el);
        });
        l16Later(ctx, () => l16Show(card), 400);
      } });
    root.append(ed.el, card, msg);
  } });

/* ===== 9 · practice 5: required, and a wrong email. The browser checks for him (in the live form) ===== */
SCENES.push({ id: 'required', star: true, name: ['المتصفح يفحص', 'Required'], mins: 9,
  notes: [
    ['المعاينة العادية لا تستطيع الإرسال، فهنا جوال حيّ تحت المحرّر: يكتب فيه ويضغط «إرسال» كأنه زائر.', 'The normal preview cannot send, so here a live phone sits under the editor: he types in it and presses “Send” like a visitor.'],
    ['أولاً يرسله فارغاً فيصل فارغاً. ثم يضيف required (إلزامي) فيرفض المتصفح. ثم بريد بلا @ فيرفض أيضاً. المتصفح يفحص له بلا أي برمجة.', 'First he sends it empty, and it arrives empty. Then he adds required, and the browser refuses. Then an email without @: refused again. The browser checks for him with no programming at all.'],
    [l16I('`required` كلمة وحدها بلا قيمة: `<input … required>`.'), l16I('`required` is a word on its own, with no value: `<input … required>`.')],
    ['البطاقة «📨» تُظهر ما يحمله النموذج: كل قيمة باسم حقلها name. على موقع حقيقي يستقبلها الخادم (الواجهة الخلفية). هنا تمرين فقط: لا شيء يخرج من الجوال.', 'The “📨” card shows what the form carries: every value under its field’s name. On a real site the server (the back end) receives it. Here it is practice only: nothing leaves the phone.'],
  ],
  render(root, ctx) {
    head(root, this, L('إلزامي: المتصفح يفحص لك', 'Required: the browser checks for you'),
      [L('الحقل الإلزامي ', 'A required '), h('b', { class: 'ltr gold' }, L('required', 'إلزامي')), L(': المتصفح لا يرسل النموذج وهذا الحقل فارغ. اتبع الخطوات، والجوال تحت المحرّر نموذج حيّ.', ' field: the browser will not send the form while it is empty. Follow the steps; the phone under the editor is a live form.')]);
    const STEPS = [
      ['1) في الجوال تحت: اضغط «إرسال» والنموذج فارغ. ماذا يحدث؟', '1) In the phone below: press “Send” with the form empty. What happens?'],
      ['2) أُرسل فارغاً! أضف `required` داخل الحقول الثلاثة، ثم «▶ شغّل».', '2) It was sent empty! Add `required` inside the three fields, then “▶ Run”.'],
      ['3) اضغط «إرسال» والنموذج فارغ مرة أخرى.', '3) Press “Send” with the form empty again.'],
      ['4) اكتب اسمك، واكتب في البريد كلمة بلا @ (مثل mazen)، واكتب رسالة، ثم «إرسال».', '4) Type your name, type a word with no @ in the email box (like mazen), write a message, then “Send”.'],
      ['5) أصلح البريد (مثل name@example.com)، ثم «إرسال».', '5) Fix the email (like name@example.com), then “Send”.'],
      ['✅ المتصفح فحص النموذج لك، ثم أرسله.', '✅ The browser checked the form for you, then sent it.'],
    ];
    const REQ = [['name', 'الاسم', 'Name'], ['email', 'البريد', 'Email'], ['msg', 'الرسالة', 'Message']];
    const has = (d, id) => { const x = l16Form(d).querySelector('#' + id); return !!x && x.hasAttribute('required'); };
    let hasReq = false, emptySent = false, missSeen = false, mailSeen = false, won = false;
    const step = h('p', { class: 'mission l16-step' }), msg = h('p', { class: 'say' });
    const paintStep = () => step.replaceChildren(...rich(L(...STEPS[won ? 5 : !hasReq ? (emptySent ? 1 : 0) : !missSeen ? 2 : !mailSeen ? 3 : 4])));
    const start = l16Contact({ mail: true, btn: true, ph: true });
    const live = l16Live({ url: 'contact.html', onSend: r => {
      if (won) return;
      if (!r.ok) {
        if (r.kind === 'missing') missSeen = true;
        if (r.kind === 'mail') mailSeen = true;
        ckSay(msg, r.kind === 'mail' ? L('المتصفح رفض: كلمة بلا @ ليست بريداً. فحصها لك وحده!', 'The browser refused: a word with no @ is not an email. It checked it for you by itself!')
          : L('المتصفح رفض أن يرسل: الحقل إلزامي (required) وهو فارغ. فحصه لك وحده!', 'The browser refused to send: the field is required and it is empty. It checked it for you by itself!'), 'gold');
        paintStep(); return;
      }
      const empty = r.data.every(x => !x[1].trim());
      if (!hasReq) {
        if (empty) emptySent = true;
        ckSay(msg, empty ? L('أُرسل فارغاً! صاحب الموقع وصلته رسالة بلا اسم ولا بريد ولا كلام. أضف `required`.', 'It was sent empty! The site owner got a message with no name, no email, no words. Add `required`.')
          : L('أُرسل. لكن ماذا لو تركه الزائر فارغاً؟ أضف `required` إلى الحقول الثلاثة.', 'It was sent. But what if a visitor leaves it empty? Add `required` to the three fields.'), 'no');
        paintStep(); return;
      }
      if (!missSeen || !mailSeen) {
        ckSay(msg, !missSeen ? L('أُرسل ✓. لكن جرّب المتصفح أولاً: امسح الحقول، واضغط «إرسال» والنموذج فارغ.', 'Sent ✓. But test the browser first: clear the fields and press “Send” with the form empty.')
          : L('أُرسل ✓. لكن جرّب المتصفح أولاً: اكتب في البريد كلمة بلا @، واضغط «إرسال».', 'Sent ✓. But test the browser first: type a word with no @ in the email box and press “Send”.'), 'no');
        return;
      }
      won = true; paintStep(); Snd.play('win');
      ckSay(msg, L('المتصفح فحص النموذج لك: لا حقل فارغ، والبريد بريد حقاً. بعدها فقط أرسله. كل هذا بكلمة واحدة: `required`.', 'The browser checked the form for you: no empty field, and the email really is an email. Only then did it send it. All of that with one word: `required`.'), 'gold');
      ctx.done(live.el);
    } });
    const ed = codeEditor({ start, file: 'contact.html', keys: [l16Att('required', true)],
      goals: [l16Body()].concat(REQ.map(([id, ar, en]) => ({ t: L('«' + ar + '» إلزامي', en + ' is required'), ok: d => has(d, id),
        hint: L('أضف `required` إلى حقل «' + ar + '»: داخل وسمه، قبل `>` مباشرة: مسافة ثم `required`. المفتاح يكتب المسافة معه.', 'Add `required` to the ' + en + ' field: inside its tag, right before `>`: a space, then `required`. The key types the space for you.') })), [l16Closed()]),
      pass: L('الحقول الثلاثة إلزامية ✓ جرّبها في الجوال تحت.', 'The three fields are required ✓ Try them in the phone below.'),
      onRun: res => { hasReq = res.ok; live.show(res.doc); paintStep(); l16Later(ctx, () => l16Show(live.el), 300); } });
    live.show(l16Parse(start));
    paintStep();
    root.append(step, h('div', { class: 'l16-nopv' }, ed.el), live.el, msg);
    extras(root, ['arFB']);
  } });
