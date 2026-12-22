/* ===== 10 · practice 6: tap each label. Does the cursor jump into its box? ===== */
SCENES.push({ id: 'labels', star: true, name: ['تسمية تعمل', 'Working labels'], mins: 7,
  notes: [
    ['في الجوال الحيّ يضغط الكلمات (التسميات)، لا المربعات. التسمية التي تعمل تضع المؤشر في مربعها، وتظهر بجانبها ✓.', 'In the live phone he taps the words (the labels), not the boxes. A working label puts the cursor in its box, and a ✓ appears beside it.'],
    [l16I('تسميتان مكسورتان عمداً: «البريد» فيها `for="mail"` والحقل `id="email"`. و«كلمة المرور» حقلها بلا `id` أصلاً.'), l16I('Two labels are broken on purpose: “Email” has `for="mail"` while the field has `id="email"`. And the “Password” field has no `id` at all.')],
    [l16I('الإصلاح: قيمة `for` = قيمة `id`، حرفاً حرفاً. يغيّر mail إلى email، ويضيف `id="pass"` إلى حقل كلمة المرور.'), l16I('The fix: the value of `for` = the value of `id`, letter for letter. He changes mail to email, and adds `id="pass"` to the password field.')],
    ['التسمية التي تعمل تساعد الجميع: إصبع كبير على جوال صغير، ومن لا يرى ويستعمل قارئ الشاشة (الدرس القادم).', 'A working label helps everyone: a big finger on a small phone, and a person who cannot see and uses a screen reader (next lesson).'],
  ],
  render(root, ctx) {
    head(root, this, L('هل تعمل كل تسمية؟', 'Does every label work?'),
      h('span', {}, rich(L('اضغط التسمية فيقفز المؤشر إلى مربعها، إذا كانت `for` في التسمية مثل `id` في الحقل تماماً.', 'Tap a label and the cursor jumps into its box, if `for` on the label is exactly the same as `id` on the field.'))));
    const STEPS = [
      ['1) في الجوال تحت: اضغط كل تسمية (الكلمات فوق المربعات). هل يقفز المؤشر إلى مربعها؟', '1) In the phone below: tap every label (the words above the boxes). Does the cursor jump into its box?'],
      ['2) بعض التسميات لا تعمل ✗. في الكود اجعل `for` في التسمية مثل `id` في الحقل تماماً، ثم «▶ شغّل».', '2) Some labels do not work ✗. In the code, make `for` on the label exactly the same as `id` on the field, then “▶ Run”.'],
      ['3) اضغط كل تسمية مرة أخرى.', '3) Tap every label again.'],
      ['✅ كل تسمية تعمل: تضغطها فيقفز المؤشر إلى مربعها.', '✅ Every label works: tap it and the cursor jumps into its box.'],
    ];
    const lab = (f, ar, en) => '<label for="' + f + '">' + L(ar, en) + '</label><br>';
    const start = l16Page(L('إنشاء حساب', 'Sign up'), ['<form>',
      lab('name', 'الاسم', 'Name'), '<input type="text" id="name" name="name"><br>',
      lab('mail', 'البريد', 'Email'), '<input type="email" id="email" name="email"><br>',
      lab('pass', 'كلمة المرور', 'Password'), '<input type="password" name="pass"><br>',
      lab('city', 'المدينة', 'City'), '<input type="text" id="city" name="city"><br>',
      '<button type="submit">' + L('سجّل', 'Sign up') + '</button>', '</form>']);
    let fixed = false, found = false, won = false;
    const tapped = new Map(), step = h('p', { class: 'mission l16-step' }), msg = h('p', { class: 'say' }), card = l16Card();
    const paintStep = () => step.replaceChildren(...rich(L(...STEPS[won ? 3 : fixed ? 2 : found ? 1 : 0])));
    const live = l16Live({ url: 'signup.html', onLabel: (el, ok) => {
      if (won) return;
      const all = live.labels(), name = el.textContent.trim();
      tapped.set(all.indexOf(el), ok);
      if (!ok) found = true;
      const left = all.length - tapped.size;
      ckSay(msg, ok ? L(`«${name}» تعمل ✓: المؤشر قفز إلى مربعها.`, `“${name}” works ✓: the cursor jumped into its box.`) + (left ? L(` بقي ${left}.`, ` ${left} to go.`) : '')
        : L(`«${name}» لا تعمل ✗: لم يحدث شيء. قيمة \`for\` فيها لا تطابق \`id\` أيّ حقل.`, `“${name}” does not work ✗: nothing happened. Its \`for\` value matches no field’s \`id\`.`), ok ? 'ok' : 'no');
      paintStep();
      if (left) return;
      const bad = [...tapped.values()].filter(v => !v).length;
      if (bad) { ckSay(msg, L(`جرّبت التسميات كلها: ${bad === 1 ? 'واحدة لا تعمل' : bad + ' لا تعمل'}. أصلحها في الكود، ثم «▶ شغّل».`, `You tried every label: ${bad} ${bad === 1 ? 'does' : 'do'} not work. Fix ${bad === 1 ? 'it' : 'them'} in the code, then “▶ Run”.`), 'no'); return; }
      if (!fixed) { ckSay(msg, L('التسميات تعمل ✓، لكن قائمة الكود لم تكتمل. اضغط «▶ شغّل» واقرأ التلميح.', 'The labels work ✓, but the code list is not complete yet. Press “▶ Run” and read the hint.'), 'no'); return; }
      won = true; paintStep(); Snd.play('win');
      card.hidden = false;
      runQuiz(ctx, card, msg, [{ q: h('span', {}, L('لماذا لم تعمل تسمية «البريد» في البداية؟', 'Why did the “Email” label not work at first?'), ckCode('<label for="mail">' + L('البريد', 'Email') + '</label>\n<input type="email" id="email">')),
        opts: [[h('span', {}, rich(L('لأن `for="mail"` لا تطابق `id="email"`: يجب أن تكونا متطابقتين تماماً', 'Because `for="mail"` does not match `id="email"`: they must be exactly the same'))), true],
          [L('لأن الحقل من نوع email', 'Because the field’s type is email'), false], [L('لأن التسمية فوق الحقل', 'Because the label is above the field'), false]],
        ok: L('صحيح. حرف واحد مختلف يكسر التسمية.', 'Correct. One different letter breaks the label.'), no: L('قارن الكلمة بعد for بالكلمة بعد id، حرفاً حرفاً.', 'Compare the word after for with the word after id, letter by letter.') }], (n, el) => {
        ckSay(msg, L('كل تسمية تعمل الآن. هذا نصف نجمة اليوم: نموذج كل تسمياته تعمل.', 'Every label works now. That is the other half of today’s star: a form where every label works.'), 'gold');
        ctx.done(el);
      });
      l16Later(ctx, () => l16Show(card), 400);
    } });
    const ed = codeEditor({ start, file: 'signup.html',
      goals: [
        l16Body(),
        { t: L('كل تسمية تشير إلى حقل', 'Every label points to a field'), ok: d => !l16Broken(l16Form(d)),
          hint: d => { const b = l16Broken(l16Form(d)), f = b.getAttribute('for'), n = b.textContent.trim();
            return f == null ? L(`أضف \`for\` إلى التسمية «${n}».`, `Add \`for\` to the label “${n}”.`)
              : L(`التسمية «${n}» فيها \`for="${f}"\`، لكن لا يوجد حقل فيه \`id="${f}"\`. اجعل الاثنين متطابقين تماماً.`, `The label “${n}” has \`for="${f}"\`, but no field has \`id="${f}"\`. Make the two exactly the same.`); } },
        { t: L('لكل حقل تسمية تعمل', 'Every field has a working label'), ok: d => { const f = l16Form(d); return l16Fields(f).every(x => l16Labelled(f, x)); },
          hint: d => { const f = l16Form(d), x = l16Fields(f).find(y => !l16Labelled(f, y));
            return L('الحقل ' + l16Who(x) + ' بلا تسمية تعمل: أعطه `id` بالكلمة نفسها التي في `for` تسميته.', 'The field ' + l16Who(x) + ' has no working label: give it an `id` with the same word as its label’s `for`.'); } },
        l16Unique(), l16Worded(), l16Quotes(), l16Closed(),
      ],
      pass: L('في الكود: كل `for` لها `id` ✓ جرّب في الجوال تحت.', 'In the code: every `for` has its `id` ✓ Try it in the phone below.'),
      onRun: res => { fixed = res.ok; tapped.clear(); if (!won) { live.show(res.doc); paintStep(); l16Later(ctx, () => l16Show(live.el), 300); } } });
    live.show(l16Parse(start));
    paintStep();
    root.append(step, live.el, msg, h('div', { class: 'l16-nopv' }, ed.el), card);
  } });

/* ===== 11 · practice 4: the coffee order form: radio buttons need one name, and the quantity is a number ===== */
SCENES.push({ id: 'order', star: true, name: ['طلب قهوة', 'A coffee order'], mins: 9,
  notes: [
    ['أولاً يضغط «صغير» ثم «كبير» في الجوال الحيّ: يبقى الاثنان مختارين! أزرار radio بلا name ليست مجموعة.', 'First he taps “Small”, then “Large” in the live phone: both stay chosen! Radio buttons with no name are not a group.'],
    [l16I('الإصلاح: `name="size"` في الأزرار الثلاثة. الاسم الواحد يجعلها مجموعة واحدة: اختيار واحد فقط. والكمية رقم: `type="number"`.'), l16I('The fix: `name="size"` on all three buttons. One shared name makes them one group: a single choice. And the quantity is a number: `type="number"`.')],
    ['لو أرسل قبل الإصلاح: البطاقة «📨» لا تحمل الحجم أبداً، لأن الحقل بلا name لا يُرسل.', 'If he sends before the fix, the “📨” card carries no size at all, because a field with no name is not sent.'],
    ['الإضافات checkbox: سكر وحليب معاً مسموح. هذا الفرق بين radio و checkbox.', 'The extras are checkboxes: sugar and milk together is fine. That is the difference between radio and checkbox.'],
  ],
  render(root, ctx) {
    head(root, this, L('نموذج طلب قهوة ☕', 'A coffee order form ☕'), L('حجم واحد، وإضافات، وكمية، وملاحظات. لكنّ في النموذج خطأين: اكتشفهما في الجوال الحيّ، ثم أصلحهما في الكود.', 'One size, extras, a quantity and notes. But the form has two mistakes: find them in the live phone, then fix them in the code.'));
    const STEPS = [
      ['1) في الجوال تحت: اضغط «صغير»، ثم اضغط «كبير». ماذا تلاحظ؟', '1) In the phone below: tap “Small”, then tap “Large”. What do you notice?'],
      ['2) الحجمان مختاران معاً! أزرار radio تصير مجموعة واحدة، فيها اختيار واحد فقط، حين يكون لها `name` واحد. أضف `name="size"` داخل الأزرار الثلاثة، وغيّر نوع الكمية إلى `type="number"`، ثم «▶ شغّل».', '2) Both sizes are chosen! Radio buttons become one group, with a single choice, when they share one `name`. Add `name="size"` inside the three buttons, change the quantity’s type to `type="number"`, then “▶ Run”.'],
      ['3) اطلب قهوتك: حجم واحد، وإضافة أو أكثر، والكمية رقماً، ثم «اطلب».', '3) Order your coffee: one size, one extra or more, the quantity as a number, then “Order”.'],
      ['✅ وصل طلبك: حجم واحد، وإضافات، وكمية.', '✅ Your order arrived: one size, extras and a quantity.'],
    ];
    const opt = (type, id, name, val, label) => '<input type="' + type + '" id="' + id + '"' + (name ? ' name="' + name + '"' : '') + ' value="' + val + '"><label for="' + id + '">' + label + '</label>';
    const start = l16Page(L('اطلب قهوتك', 'Order your coffee'), ['<form>', '<strong>' + L('الحجم', 'Size') + '</strong><br>',
      opt('radio', 's', '', L('صغير', 'small'), L('صغير', 'Small')), opt('radio', 'm', '', L('وسط', 'medium'), L('وسط', 'Medium')), opt('radio', 'l', '', L('كبير', 'large'), L('كبير', 'Large')) + '<br>',
      '<strong>' + L('الإضافات', 'Extras') + '</strong><br>',
      opt('checkbox', 'sugar', 'extra', L('سكر', 'sugar'), L('سكر', 'Sugar')), opt('checkbox', 'milk', 'extra', L('حليب', 'milk'), L('حليب', 'Milk')) + '<br>',
      '<label for="qty">' + L('الكمية', 'Quantity') + '</label><br>', '<input type="text" id="qty" name="qty"><br>',
      '<label for="notes">' + L('ملاحظات', 'Notes') + '</label><br>', '<textarea id="notes" name="notes"></textarea><br>',
      '<button type="submit">' + L('اطلب', 'Order') + '</button>', '</form>']);
    const radios = d => [...l16Form(d).querySelectorAll('input[type="radio" i]')];
    const qty = d => l16Form(d).querySelector('#qty');
    let fixed = false, bug = false, won = false;
    const step = h('p', { class: 'mission l16-step' }), msg = h('p', { class: 'say' });
    const paintStep = () => step.replaceChildren(...rich(L(...STEPS[won ? 3 : fixed ? 2 : bug ? 1 : 0])));
    const live = l16Live({ url: 'order.html',
      onChange: f => {
        if (fixed || bug || f.querySelectorAll('input[type="radio"]:checked').length < 2) return;
        bug = true; paintStep(); Snd.play('bad');
        ckSay(msg, L('حجمان معاً؟! لا يوجد كوب «صغير وكبير». الأزرار بلا `name` واحد، فكل زر وحده.', 'Two sizes at once?! There is no “small and large” cup. The buttons have no shared `name`, so each one is on its own.'), 'no');
      },
      /* what counts is read from the form itself: the chosen size and the quantity box (the goals make sure both have a name, so both are sent) */
      onSend: r => {
        if (won || !r.ok) return;
        const f = live.form, size = f.querySelector('input[type="radio" i]:checked'), q = f.querySelector('#l16f-qty'), amount = q ? q.value.trim() : '';
        if (!fixed) { ckSay(msg, size && !size.name ? L('انظر إلى البطاقة «📨»: الحجم لم يُرسل أصلاً! الحقل بلا `name` لا يُرسل. أصلح الكود أولاً.', 'Look at the “📨” card: the size was not sent at all! A field with no `name` is not sent. Fix the code first.') : L('أصلح الكود أولاً، ثم «▶ شغّل».', 'Fix the code first, then “▶ Run”.'), 'no'); return; }
        if (!size || !amount) { ckSay(msg, !size ? L('اختر حجماً واحداً، ثم «اطلب».', 'Choose one size, then “Order”.') : L('اكتب الكمية رقماً، ثم «اطلب».', 'Type the quantity as a number, then “Order”.'), 'no'); return; }
        won = true; paintStep(); Snd.play('win'); FX.confetti(70);
        ckSay(msg, L(`وصل طلبك: الحجم «${size.value}»، والكمية ${amount}. حجم واحد فقط، لأن الأزرار صارت مجموعة واحدة بـ \`name="size"\`.`, `Your order arrived: size “${size.value}”, quantity ${amount}. Only one size, because the buttons became one group with \`name="size"\`.`), 'gold');
        ctx.done(live.el);
      } });
    const ed = codeEditor({ start, file: 'order.html', keys: [l16Att('name'), 'size', 'number'],
      goals: [
        l16Body(),
        { t: L('أزرار الحجم مجموعة واحدة: `name="size"`', 'The size buttons are one group: `name="size"`'), ok: d => { const r = radios(d); return r.length === 3 && r.every(x => x.getAttribute('name') === 'size'); },
          hint: d => { const n = radios(d).map(x => x.getAttribute('name') || '');
            return radios(d).length !== 3 ? L('في النموذج ثلاثة أزرار حجم `<input type="radio" …>`: لا تحذف واحداً منها. اضغط «↺ من البداية» إن احتجت.', 'The form has three size buttons `<input type="radio" …>`: do not delete one. Press “↺ Start over” if you need to.')
              : !n.some(Boolean) ? L('داخل كل `<input type="radio" …>` من الثلاثة، بعد `type="radio"` اكتب مسافة، ثم `name="size"`.', 'Inside each of the three `<input type="radio" …>`, after `type="radio"` type a space, then `name="size"`.')
                : n.every(x => x === n[0]) ? L('الأزرار الثلاثة لها `name` واحد، لكن المطلوب `name="size"` تماماً، بحروف إنجليزية صغيرة.', 'The three buttons share one `name`, but it must be exactly `name="size"`, in small English letters.')
                  : L('يجب أن يكون `name="size"` في الأزرار الثلاثة كلها، الكلمة نفسها في كل واحد.', '`name="size"` must be on all three buttons, the same word on each one.'); } },
        { t: L('الكمية رقم: `type="number"`', 'The quantity is a number: `type="number"`'), ok: d => !!qty(d) && (qty(d).getAttribute('type') || '').toLowerCase() === 'number',
          hint: L('في حقل الكمية غيّر `type="text"` إلى `type="number"`.', 'In the quantity field change `type="text"` to `type="number"`.') },
        l16Named(), l16Submit(L('أبقِ زر الإرسال: `<button type="submit">اطلب</button>`', 'Keep the send button: `<button type="submit">Order</button>`')), l16Quotes(), l16Closed(),
      ],
      pass: L('الأزرار صارت مجموعة، والكمية رقم ✓ اطلب قهوتك في الجوال تحت.', 'The buttons are one group and the quantity is a number ✓ Order your coffee in the phone below.'),
      onRun: res => { fixed = res.ok; if (!won) { live.show(res.doc); paintStep(); l16Later(ctx, () => l16Show(live.el), 300); } } });
    live.show(l16Parse(start));
    paintStep();
    root.append(step, live.el, msg, h('div', { class: 'l16-nopv' }, ed.el));
  } });

/* ===== 12 · ⭐ practice 7: a dropdown with 5 choices and one chosen by default ===== */
SCENES.push({ id: 'dropdown', star: true, name: ['⭐ قائمة منسدلة', '⭐ Dropdown'], mins: 6,
  notes: [
    [l16I('القائمة المنسدلة (dropdown): `<select>` يحيط بالخيارات، وكل خيار `<option>`. توفّر المساحة: خمسة خيارات في سطر واحد.'), l16I('A dropdown: `<select>` wraps the choices, and each choice is an `<option>`. It saves space: five choices in one line.')],
    [l16I('`selected` كلمة وحدها داخل وسم الفتح: `<option selected>`. هذا الخيار يظهر مختاراً من البداية.'), l16I('`selected` is a word on its own inside the opening tag: `<option selected>`. That choice shows as already chosen.')],
    ['في الخطة هذه محطة ⭐ (تحدٍّ إضافي). إن ضاق الوقت فاتركها للبيت، لكن نجمتها في كوكبة اليوم.', 'The plan marks this a ⭐ stretch. If time is short leave it for home, but its star is part of today’s constellation.'],
  ],
  render(root, ctx) {
    head(root, this, L('قائمة منسدلة: 5 خيارات', 'A dropdown: 5 choices'),
      [L('القائمة المنسدلة ', 'A dropdown '), h('b', { class: 'ltr gold' }, L('dropdown', 'قائمة منسدلة')), h('span', {}, rich(L(' وسمها `<select>`، وكل خيار فيها `<option>`. أضف ثلاث مدن، واجعل «بريدة» مختارة من البداية بالكلمة `selected`.', ' is a `<select>`, and each choice in it is an `<option>`. Add three cities, and make Buraydah chosen from the start with the word `selected`.')))]);
    const start = l16Page(L('مدينتك', 'Your city'), ['<form>', '<label for="city">' + L('مدينتك', 'Your city') + '</label><br>', '<select id="city" name="city">',
      '<option>' + L('الرياض', 'Riyadh') + '</option>', '<option>' + L('جدة', 'Jeddah') + '</option>', '', '</select><br>',
      '<button type="submit">' + L('إرسال', 'Send') + '</button>', '</form>']);
    const opts = d => [...l16Form(d).querySelectorAll('select option')].filter(o => o.textContent.trim());
    const sel = d => [...l16Form(d).querySelectorAll('select option[selected]')];
    const BUR = L('بريدة', 'Buraydah'), isBur = o => l16Word(o.textContent) === l16Word(BUR);
    const card = l16Card(), msg = h('p', { class: 'say' });
    const ed = codeEditor({ start, file: 'city.html', keys: ['<option>', '</option>', l16Att('selected', true)], caret: l16Gap(start),
      goals: [
        l16Body(),
        { t: L('5 خيارات `<option>`', '5 choices `<option>`'), ok: d => opts(d).length >= 5,
          hint: d => L(`عندك ${opts(d).length} خيارات. في السطر الفارغ أضف ${Math.max(1, 5 - opts(d).length)}: \`<option>\` ثم اسم مدينة ثم \`</option>\`، مثل: بريدة، عنيزة، الدمام.`, `You have ${opts(d).length} choices. On the empty line add ${Math.max(1, 5 - opts(d).length)}: \`<option>\`, a city’s name, then \`</option>\`, like: Buraydah, Unaizah, Dammam.`) },
        { t: L('«بريدة» مختارة: `selected`', 'Buraydah chosen: `selected`'), ok: d => sel(d).length === 1 && isBur(sel(d)[0]),
          hint: d => (sel(d).length > 1 ? L('خيار واحد فقط يكون `selected`.', 'Only one choice can be `selected`.')
            : !opts(d).some(isBur) ? L('أضف خياراً لـ«بريدة»: `<option>بريدة</option>`، ثم اجعله مختاراً بالكلمة `selected`.', 'Add a choice for Buraydah: `<option>Buraydah</option>`, then make it chosen with the word `selected`.')
              : sel(d).length === 1 ? L(`المختار الآن «${sel(d)[0].textContent.trim()}». انقل \`selected\` إلى وسم فتح «بريدة»: \`<option selected>بريدة</option>\``, `The chosen one now is “${sel(d)[0].textContent.trim()}”. Move \`selected\` to Buraydah’s opening tag: \`<option selected>Buraydah</option>\``)
                : L('اجعل «بريدة» مختارة من البداية: داخل وسم فتحها اكتب مسافة ثم `selected`، هكذا: `<option selected>بريدة</option>`', 'Make Buraydah chosen from the start: inside its opening tag type a space, then `selected`, like this: `<option selected>Buraydah</option>`')) },
        l16InForm(), l16Closed(),
      ],
      onPass: () => {
        card.hidden = false;
        ckSay(msg, L('في المعاينة: اضغط القائمة. خمسة خيارات، وواحد مختار من البداية.', 'In the preview: tap the list. Five choices, and one already chosen.'), 'gold');
        runQuiz(ctx, card, msg, [{ q: h('span', {}, rich(L('ماذا تفعل الكلمة `selected` داخل `<option>`؟', 'What does the word `selected` do inside `<option>`?'))),
          opts: [[L('تجعل هذا الخيار مختاراً من البداية', 'It makes this choice chosen from the start'), true], [L('تحذف الخيار من القائمة', 'It removes the choice from the list'), false], [L('تجعل القائمة إلزامية', 'It makes the list required'), false]],
          ok: L('صحيح. والزائر يستطيع أن يغيّره متى شاء.', 'Right. And the visitor can still change it whenever they like.'), no: L('انظر إلى القائمة في المعاينة قبل أن تضغطها: أيّ مدينة ظاهرة؟', 'Look at the list in the preview before you tap it: which city is showing?') }], (n, el) => {
          ckSay(msg, L('قائمة منسدلة بخمسة خيارات وواحد مختار. صار عندك كل أدوات النموذج.', 'A dropdown with five choices and one chosen. You now have every tool of a form.'), 'gold');
          ctx.done(el);
        });
        l16Later(ctx, () => l16Show(card), 400);
      } });
    root.append(ed.el, card, msg);
  } });

/* ===== 13 · alone: a 5-field registration form where every label works ===== */
SCENES.push({ id: 'alone', star: true, name: ['وحدك', 'On your own'], mins: 12,
  notes: [
    ['هذه المحطة وحده: الأستاذ صامت. القائمة تحت الصندوق هي المطلوب، وتُعلَّم بعد كل «شغّل»، والتلميح الأحمر هو المساعدة الوحيدة.', 'This station is his alone: you stay silent. The list under the box is the task, it ticks after every “Run”, and the red hint is the only help.'],
    ['نجمة المنصة لهذا الدرس: جدول بصف عناوين (محطة «جدول الترتيب»)، ونموذج من 5 حقول كل تسمياته تعمل (هذه المحطة).', 'The platform star for this lesson: a table with a heading row (the “Rankings” station), and a 5-field form where every label works (this station).'],
    ['بعد أن ينجح: يضغط كل تسمية في المعاينة. المؤشر يقفز إلى مربعها.', 'Once he passes: he taps each label in the preview. The cursor jumps into its box.'],
  ],
  render(root, ctx) {
    head(root, this, L('وحدك: نموذج تسجيل في بطولة', 'On your own: a tournament sign-up form'),
      h('span', {}, rich(L('نموذج من 5 حقول على الأقل (الاسم، البريد، العمر، الفريق، تاريخ الميلاد…)، لكل حقل تسمية تعمل و `name`، وزر إرسال. اضغط «▶ شغّل» متى شئت: القائمة تضع علامة ✓ وحدها.', 'A form of at least 5 fields (name, email, age, team, date of birth…), every field with a working label and a `name`, and a send button. Press “▶ Run” whenever you like: the list ticks itself.'))));
    const timer = ckTimer(ctx);
    const start = l16Page(L('التسجيل في البطولة', 'Tournament sign-up'), ['<form>', '', '</form>']);
    /* a taller preview, so the 8-field form of the homework's last question fits in one screenshot */
    const ed = codeEditor({ start, file: 'register.html', height: 480, keys: ['label', l16Att('for'), 'input', l16Att('type'), l16Att('id'), l16Att('name'), 'text', 'email', '<br>', 'button'], caret: l16Gap(start),
      goals: [
        l16Body(), l16InForm(),
        { t: L('5 حقول على الأقل', 'At least 5 fields'), ok: d => l16Fields(l16Form(d)).length >= 5,
          hint: d => L(`عندك ${l16Fields(l16Form(d)).length} حقول، والنموذج يحتاج 5. كل حقل: \`<label for="…">\` ثم \`<input type="…" id="…">\`.`, `You have ${l16Fields(l16Form(d)).length} fields, and the form needs 5. Each field: \`<label for="…">\`, then \`<input type="…" id="…">\`.`) },
        { t: L('كل تسمية تشير إلى حقل', 'Every label points to a field'), ok: d => !l16Broken(l16Form(d)),
          hint: d => { const f = l16Broken(l16Form(d)).getAttribute('for'); return f == null ? L('تسمية بلا `for`: أضف `for` بقيمة `id` حقلها.', 'A label with no `for`: add `for` with its field’s `id`.') : L(`لا يوجد حقل فيه \`id="${f}"\`. اجعل \`for\` و \`id\` متطابقتين تماماً.`, `No field has \`id="${f}"\`. Make \`for\` and \`id\` exactly the same.`); } },
        { t: L('لكل حقل تسمية تعمل', 'Every field has a working label'), ok: d => { const f = l16Form(d); return l16Fields(f).every(x => l16Labelled(f, x)); },
          hint: d => { const r = l16Form(d), fs = l16Fields(r), i = fs.findIndex(x => !l16Labelled(r, x)), f = fs[i];
            return f.id ? L(`الحقل رقم ${i + 1} ${l16Who(f)} بلا تسمية تعمل: اكتب قبله \`<label for="${f.id}">\`.`, `Field number ${i + 1}, ${l16Who(f)}, has no working label: type \`<label for="${f.id}">\` before it.`)
              : L(`الحقل رقم ${i + 1} ${l16Who(f)} بلا \`id\`. أعطه \`id\`، واكتب الكلمة نفسها في \`for\` تسميته.`, `Field number ${i + 1}, ${l16Who(f)}, has no \`id\`. Give it an \`id\`, and put the same word in its label’s \`for\`.`); } },
        l16Unique(), l16Worded(), l16Named(),
        l16Submit(L('في آخر النموذج، قبل `</form>`: `<button type="submit">سجّل</button>`', 'At the end of the form, before `</form>`: `<button type="submit">Sign up</button>`')),
        l16Quotes(), l16Closed(),
      ],
      onPass: e => {
        const t = timer.stop();
        ckSay(e.msg, L(`نموذج تسجيل من 5 حقول، كل تسمياته تعمل، وحدك، في ${ckTime(t)}. اضغط كل تسمية في المعاينة: المؤشر يقفز إلى مربعها.`, `A 5-field sign-up form where every label works, on your own, in ${ckTime(t)}. Tap each label in the preview: the cursor jumps into its box.`), 'gold');
        Snd.play('win'); FX.confetti(90);
        ctx.done(e.el);
      } });
    root.append(h('div', { class: 'row' }, timer.el), ed.el);
    timer.start();
    extras(root, ['arHtml']);
  } });

/* ===== 14 · dictionary, 15 · teach-back, 16 · finale ===== */
dictStation({ title: ['اثنتا عشرة كلمة صارت لك', 'Twelve words are now yours'], terms: [
  ['table', 'جدول', l16I('وسمه `<table>`: يعرض البيانات في صفوف وأعمدة'), 'Its tag is <table>: shows data in rows and columns'],
  ['row', 'صف', l16I('وسمه `<tr>`: سطر أفقي من الخلايا'), 'Its tag is <tr>: a line of cells going across'],
  ['column', 'عمود', 'الخلايا التي في المكان نفسه من كل صف', 'The cells in the same place in every row'],
  ['cell', 'خلية', l16I('مربع واحد: `<th>` للعنوان، و `<td>` للبيانات'), 'One box: <th> for a heading, <td> for data'],
  ['form', 'نموذج', l16I('وسمه `<form>`: يجمع البيانات من الزائر'), 'Its tag is <form>: collects data from the visitor'],
  ['input', 'حقل إدخال', l16I('وسمه `<input>`: مربع يكتب فيه الزائر'), 'Its tag is <input>: a box the visitor types in'],
  ['label', 'تسمية الحقل', l16I('تعمل حين تكون قيمة `for` فيها = قيمة `id` الحقل'), 'Works when its for value = the field’s id value'],
  ['button', 'زر', l16I('وسمه `<button>`: يضغطه الزائر'), 'Its tag is <button>: the visitor presses it'],
  ['submit', 'إرسال', l16I('زر من نوع `submit` يرسل النموذج'), 'A button of type submit sends the form'],
  ['required', 'إلزامي', 'المتصفح لا يرسل النموذج والحقل فارغ', 'The browser will not send the form while the field is empty'],
  ['placeholder', 'نص إرشادي داخل الحقل', 'كلام رمادي يختفي حين تبدأ الكتابة', 'Grey words that vanish when you start typing'],
  ['dropdown', 'قائمة منسدلة', l16I('وسمها `<select>`، وخياراتها `<option>`'), 'Its tag is <select>, its choices are <option>'],
] });

teachStation({
  qs: [
    [['ما الفرق بين `<th>` و `<td>`؟ وكيف جعلت خلية الاستراحة تمتد على الأيام الخمسة؟', 'What is the difference between `<th>` and `<td>`? And how did you make the break cell span the five days?'],
      ['`<th>` خلية عنوان في أعلى العمود: المتصفح يجعل كلامها عريضاً وفي الوسط. `<td>` خلية بيانات عادية. والاستراحة امتدت بالخاصية `colspan="5"`: الخلية تمتد على 5 أعمدة.', '`<th>` is a heading cell at the top of a column: the browser makes its words bold and centred. `<td>` is a normal data cell. The break spanned with the attribute `colspan="5"`: the cell stretches across 5 columns.']],
    [['كيف تجعل التسمية تعمل؟ وماذا تفعل `required`؟', 'How do you make a label work? And what does `required` do?'],
      ['قيمة `for` في التسمية = قيمة `id` في الحقل، حرفاً حرفاً. عندها تضغط التسمية فيقفز المؤشر إلى مربعها. و `required` تعني إلزامي: المتصفح لا يرسل النموذج والحقل فارغ.', 'The `for` value on the label = the `id` value on the field, letter for letter. Then tapping the label puts the cursor in its box. `required` means the browser will not send the form while that field is empty.']],
  ],
  sents: ['Tables show data.', 'Forms collect data.', 'Every input needs a label.'],
});

finaleStation({
  title: ['جداولك ونماذجك تعمل يا مازن', 'Your tables and forms work, Mazen'],
  shape: ['هذه كوكبة اليوم: جدول 📋 بصف عناوين وأعمدة، مثل الجداول التي بنيتها.', 'This is today’s constellation: a table 📋 with a heading row and columns, like the tables you built.'],
  certK: ['✦ الدرس السادس عشر: الجداول والنماذج ✦', '✦ Lesson sixteen: tables and forms ✦'],
  cert: ['بنى جدولاً بصف عناوين وخلية ممتدة، ونماذج يفحصها المتصفح وحده، وجعل كل تسمية تعمل.', 'built a table with a heading row and a merged cell, forms the browser checks by itself, and made every label work.'],
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن: 13 منها تُصحَّح فوراً وترى درجتك الآلية من 23، وآخر سؤالين يصحّحهما الأستاذ.', '15 questions you solve on Mazen’s platform: 13 are marked at once and you see your automatic score out of 23; the teacher marks the last two.']],
    ['✉️', ['نموذج التواصل · من الذاكرة', 'The contact form · from memory'], ['من الذاكرة: اكتب في السؤال 14 كود نموذج تواصل (form): حقل الاسم، وحقل البريد، ومربع الرسالة، وزر إرسال. لكل حقل تسمية (label) تعمل: قيمة `for` فيها مثل قيمة `id` في الحقل.', 'From memory: in question 14, type the code of a contact form: a name field, an email field, a message box and a send button. Every field has a working label: its `for` value is the same as the field’s `id` value.']],
    ['🏆', ['نموذج تسجيل · صورة', 'A sign-up form · a picture'], ['ابنِ في محرّر التدريب (محطة «وحدك» في محاضرة الدرس 16) نموذج تسجيل لبطولة أو نادٍ أو مناسبة في موضوعك: 8 حقول على الأقل، ولكل حقل تسمية (label) تعمل. اضغط «▶ شغّل»، ثم صوّر الشاشة والمعاينة كلها ظاهرة فيها، وارفع الصورة في السؤال الأخير.', 'In the practice editor (the “On your own” station of lecture 16), build a sign-up form for a tournament, a club or an event in your topic: at least 8 fields, every one with a working label. Press “▶ Run”, then take one screenshot with the whole preview showing, and upload it in the last question.']],
  ],
  next: ['في المرة القادمة: الصوت والفيديو، وصفحات للجميع.', 'Next time: sound, video, and pages for everyone.'],
  notes: [
    ['نجمة الدرس 16 على المنصة: جدول بصف عناوين، ونموذج من 5 حقول كل تسمياته تعمل. المحطتان «جدول الترتيب» و«وحدك» تثبتانها.', 'Star 16 on the platform: a table with a heading row, and a 5-field form where every label works. The “Rankings” and “On your own” stations show it.'],
    ['جدوله الأسبوعي schedule.html: محرّر التدريب لا يحفظ شيئاً، فإن كتب فيه جدوله الحقيقي فليصوّر الشاشة.', 'His weekly timetable, schedule.html: the practice editor saves nothing, so if he types his real one there he takes a screenshot.'],
    ['ذكّره بالسؤال الأخير: يبني نموذج التسجيل (8 حقول) في محطة «وحدك»، ثم يضغط «▶ شغّل» ويصوّر الشاشة والمعاينة كلها ظاهرة فيها (المعاينة هناك أطول، تتسع لـ 8 حقول). المنصة تقبل صورة واحدة.', 'Remind him of the last question: he builds the sign-up form (8 fields) at the “On your own” station, presses Run and takes one screenshot with the whole preview showing (the preview there is taller and fits 8 fields). The platform takes one picture.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس 17.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 17.'],
  ],
});
