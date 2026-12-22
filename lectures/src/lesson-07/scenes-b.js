/* ===== 6 · the four doors malware comes in through ===== */
SCENES.push({ id: 'doors', star: true, name: ['من أين تدخل؟', 'How does it get in?'], mins: 5,
  notes: [
    ['أربعة أبواب: رابط، مرفق، برنامج مكسور الحماية، وذاكرة USB. اطلب منه أن يعدّها على أصابعه.', 'Four doors: a link, an attachment, a cracked program, and a USB stick. Have him count them on his fingers.'],
    ['البرنامج المكسور الحماية: برنامج مدفوع يُعرض «مجاناً» في موقع غير رسمي. مجّانيته هي الطُعم.', 'A cracked program: a paid program offered “for free” on an unofficial site. The free price is the bait.'],
    ['«آمن» هنا معناها أأمن بكثير، لا آمن مئة بالمئة. حتى المتجر الرسمي يحتاج عيناً منتبهة.', '“Safe” here means far safer, not one hundred percent safe. Even the official store needs a careful eye.'],
  ],
  render(root, ctx) {
    head(root, this, L('البرمجيات الخبيثة لا تدخل وحدها', 'Malware does not walk in by itself'), L('لها أربعة أبواب، وأنت من يفتحها أو يغلقها. اقرأ التصرّف: آمن أم خطر؟', 'It has four doors, and you are the one who opens or shuts them. Read the action: safe or risky?'));
    root.append(h('div', { class: 'w-promise' }, [
      L('🔗 رابط (link)', '🔗 A link (رابط)'), L('📎 مرفق (attachment)', '📎 An attachment (مرفق)'),
      L('🏴‍☠️ برنامج مكسور الحماية (cracked)', '🏴‍☠️ A cracked program (مكسور الحماية)'), L('💾 ذاكرة USB', '💾 A USB stick (ذاكرة USB)'),
    ].map(x => h('span', { class: 'chip' }, x))));
    sortGame(root, ctx, {
      cls: 'two',
      bins: { l7ok: ['آمن', 'Safe', 'باب مغلق', 'A shut door'], l7no: ['خطر', 'Risky', 'باب مفتوح', 'An open door'] },
      /* [icon, ar, en, bin, why ar, why en] */
      items: [
        ['🎁', 'تضغط رابطاً في رسالة تقول «ربحت جائزة»', 'You tap a link in a message that says “You won a prize”', 'l7no', 'الباب الأول: الرابط (link). قد يفتح موقعاً مزيّفاً أو ينزّل برنامجاً خبيثاً.', 'Door one: the link. It may open a fake site or download malware.'],
        ['📎', 'تفتح مرفقاً (attachment) من مرسل لا تعرفه', 'You open an attachment from a sender you do not know', 'l7no', 'الباب الثاني: المرفق (attachment). الملف نفسه قد يحمل فيروساً.', 'Door two: the attachment. The file itself may carry a virus.'],
        ['🏴‍☠️', 'تنزّل برنامجاً مدفوعاً «مجاناً» من موقع غير رسمي', 'You download a paid program “for free” from an unofficial site', 'l7no', 'الباب الثالث: البرنامج المكسور الحماية. كثيراً ما يكون حصان طروادة (trojan).', 'Door three: the cracked program. It is very often a trojan.'],
        ['💾', 'تجد ذاكرة USB في موقف السيارات وتوصلها بجهازك', 'You find a USB stick in the car park and plug it into your device', 'l7no', 'الباب الرابع: ذاكرة USB مجهولة. لا تعرف ما بداخلها.', 'Door four: an unknown USB stick. You do not know what is inside.'],
        ['🛍️', 'تنزّل تطبيقاً من المتجر الرسمي في جوالك', 'You install an app from the official store on your phone', 'l7ok', 'المتجر الرسمي يفحص التطبيقات، فهو أأمن بكثير من أيّ موقع مجهول.', 'The official store checks its apps, so it is far safer than any unknown site.'],
        ['⚙️', 'تثبّت تحديث النظام (update) من الإعدادات', 'You install the system update from Settings', 'l7ok', 'التحديث من الإعدادات يأتي من صانع النظام نفسه، ويسدّ الثغرات.', 'An update from Settings comes from the maker of the system itself, and closes holes.'],
        ['⌨️', 'تكتب عنوان موقع البنك بنفسك في المتصفح', 'You type the bank’s address in the browser yourself', 'l7ok', 'كتبت العنوان بيدك، فلم تعتمد على رابط أرسله غيرك.', 'You typed the address yourself, so you did not rely on a link someone sent.'],
        ['📄', 'تفتح ملف الواجب الذي أرسله أستاذك وكنت تنتظره', 'You open the homework file your tutor sent, which you were expecting', 'l7ok', 'مرسل تعرفه، وملف كنت تنتظره. هذا مرفق عادي.', 'A sender you know, and a file you were expecting. This is an ordinary attachment.'],
      ],
      yes: it => L(it[4], it[5]),
      hint: it => (it[3] === 'l7no' ? L('انتبه: هذا واحد من الأبواب الأربعة. من أين جاء؟ وهل تعرف صاحبه؟', 'Careful: this is one of the four doors. Where did it come from? Do you know who is behind it?')
        : L('هنا المصدر رسمي أو معروف، وأنت من بدأ الفعل. لا باب مفتوحاً.', 'Here the source is official or known, and you started the action yourself. No open door.')),
      end: (card, msg) => {
        say(msg, L('القاعدة: شيء لم تطلبه، من مصدر لا تعرفه؟ لا تفتحه.', 'The rule: something you did not ask for, from a source you do not know? Do not open it.'), 'gold');
        ctx.done(card);
      },
    });
    extras(root, ['net5']);
  } });

/* ===== 7 · social engineering: the attack on the person ===== */
SCENES.push({ id: 'social', star: true, name: ['خداع الإنسان', 'Tricking the person'], mins: 6,
  notes: [
    ['مثّل أنت دور المتصل بصوتك قبل أن يختار: نبرة واثقة ومستعجلة. دعه يشعر بالضغط ثم يرفض.', 'Play the caller with your own voice before he chooses: confident and in a hurry. Let him feel the pressure, then refuse.'],
    ['الهندسة الاجتماعية تهاجم الإنسان نفسه، لا الجهاز. أقوى كلمة مرور لا تنفع إذا أعطيتها بيدك.', 'Social engineering attacks the person himself, not the device. The strongest password is useless if you hand it over.'],
    ['القاعدة: تأكّد من طريق آخر تعرفه أنت. لا تسأل المتصل نفسه «هل أنت صادق؟».', 'The rule: check through another channel that you already know. Never ask the caller himself “are you honest?”.'],
    ['رمز التحقق لا يُعطى لأحد، حتى لمن يقول إنه موظف البنك.', 'A verification code is never given to anyone, not even someone who says he is from the bank.'],
  ],
  render(root, ctx) {
    head(root, this, L('الهجوم على الإنسان، لا على الجهاز', 'The attack on the person, not the device'),
      [L('الهندسة الاجتماعية ', 'Social engineering '), h('b', { class: 'ltr gold' }, L('Social engineering', 'الهندسة الاجتماعية')), L(': خداع الإنسان لا الجهاز. ثلاثة محتالين يحاولون معك الآن. ماذا تردّ؟', ': tricking the person, not the device. Three scammers try you now. What do you answer?')]);
    /* in opts the first one is the right answer; trick = the lever the scammer pulled */
    const CASES = [
      { who: ['📞 مكالمة · «موظف البنك»', '📞 A call · “the bank clerk”'], says: ['مرحباً، أنا موظف البنك. وصلك الآن رمز تحقق في رسالة. أعطني الرمز بسرعة لنحمي حسابك.', 'Hello, I am from the bank. A verification code just reached you by message. Give me the code quickly so we can protect your account.'],
        opts: [
          [['أغلق الخط، وأتصل أنا بالبنك على رقمه الرسمي', 'I hang up and call the bank myself on its official number'], ['', '']],
          [['أعطيه الرمز: هو موظف البنك', 'I give him the code: he is the bank clerk'], ['قال إنه موظف، وأنت لا تراه. البنك لا يطلب رمز التحقق أبداً.', 'He said he is a clerk, and you cannot see him. A bank never asks for the verification code.']],
          [['أعطيه نصف الرمز فقط', 'I give him just half of the code'], ['نصف الرمز هدية أيضاً. الرمز لا يُعطى لأحد، كله أو بعضه.', 'Half a code is a gift too. The code goes to nobody, in whole or in part.']],
        ], trick: ['لبس ثوب جهة تثق بها، واستعجلك.', 'He dressed up as someone you trust, and he rushed you.'] },
      { who: ['💬 واتساب · رقم جديد', '💬 WhatsApp · a new number'], says: ['أنا خالد صديقك، هذا رقمي الجديد. وصلك رمز من 6 أرقام بالخطأ، أرسله لي الآن.', 'It is your friend Khalid, this is my new number. A 6-digit code reached you by mistake, send it to me now.'],
        opts: [
          [['أتصل بخالد على رقمه القديم الذي أعرفه لأتأكد', 'I call Khalid on the old number I know, to check'], ['', '']],
          [['أرسل الرمز: خالد صديقي', 'I send the code: Khalid is my friend'], ['الرمز الذي وصلك هو مفتاح حسابك أنت. وهل أنت متأكد أنه خالد؟', 'The code that reached you is the key to your own account. And are you sure it is Khalid?']],
          [['أسأله في المحادثة نفسها: هل أنت خالد حقاً؟', 'I ask in the same chat: are you really Khalid?'], ['المحتال سيقول «نعم» طبعاً. تأكّد من طريق آخر تعرفه أنت.', 'A scammer will of course say “yes”. Check through another channel you already know.']],
        ], trick: ['استغلّ ثقتك بصديقك.', 'He used your trust in your friend.'] },
      { who: ['📞 مكالمة · «شركة الجوائز»', '📞 A call · “the prize company”'], says: ['مبروك! ربحت جوالاً جديداً. ادفع 10 ريالات رسوم التوصيل، وأعطني رقم بطاقتك الآن.', 'Congratulations! You won a new phone. Pay 10 riyals for delivery, and give me your card number now.'],
        opts: [
          [['أغلق الخط: لم أشترك في مسابقة، ولا أعطي رقم بطاقتي لمتصل', 'I hang up: I entered no contest, and I give my card number to no caller'], ['', '']],
          [['أعطيه رقم البطاقة: 10 ريالات مبلغ صغير', 'I give him the card number: 10 riyals is a small sum'], ['من معه رقم بطاقتك لا يكتفي بعشرة ريالات.', 'Whoever holds your card number will not stop at ten riyals.']],
          [['أطلب منه أن يتصل بي غداً', 'I ask him to call me again tomorrow'], ['سيتصل غداً بالخدعة نفسها. جائزة لمسابقة لم تدخلها؟ أغلق الخط.', 'He will call tomorrow with the same trick. A prize for a contest you never entered? Hang up.']],
        ], trick: ['أغراك بهدية.', 'He tempted you with a gift.'] },
    ];
    let k = 0;
    const chat = h('div', { class: 'l7-chat' }), replies = h('div', { class: 'l7-replies' }), msg = h('p', { class: 'say' });
    const fin = () => {
      replies.replaceChildren(h('p', { class: 'q-text' }, [l7Term('الهندسة الاجتماعية', 'social engineering'), L(' تهاجم:', ' attacks:')]),
        options(shuffle([[L('الإنسان نفسه', 'The person himself'), true], [L('الجهاز', 'The device'), false], [L('كابل الإنترنت', 'The internet cable'), false]]), (ok, el) => {
          if (!ok) { say(msg, L('في الحالات الثلاث لم يلمس أحد جهازك. من الذي حاولوا خداعه؟', 'In all three cases nobody touched your device. Whom did they try to trick?'), 'no'); return; }
          say(msg, L('الإنسان نفسه. الثقة، الاستعجال، الإغراء: ثلاث حيل، وردّ واحد: توقّف وتأكّد من طريق تعرفه.', 'The person himself. Trust, hurry, temptation: three tricks, and one answer: stop, and check through a channel you know.'), 'gold');
          ctx.done(el);
        }));
      l7Show(replies);
    };
    const show = () => {
      const c = CASES[k];
      chat.replaceChildren(h('div', { class: 'l7-chatbar' }, h('span', {}, L(...c.who)), h('small', {}, (k + 1) + ' / ' + CASES.length)), h('div', { class: 'l7-msg' }, L(...c.says)));
      replay(chat, 'flip');
      replies.replaceChildren(h('p', { class: 'hint center' }, L('اختر ردّك:', 'Choose your answer:')), ...shuffle(c.opts).map(o => h('button', { class: 'step', type: 'button', onclick: e => {
        const b = e.currentTarget;
        if (chat.dataset.done) return;
        if (o !== c.opts[0]) { b.classList.add('bad'); b.disabled = true; Snd.play('bad'); say(msg, L(...o[1]), 'no'); return; }
        chat.dataset.done = 1; b.classList.add('okd'); Snd.play('good'); FX.burst(...center(b), 12);
        chat.append(h('div', { class: 'l7-msg l7-me' }, L(...o[0])), h('div', { class: 'l7-trick' }, '🎭 ' + L('حيلته: ', 'His trick: ') + L(...c.trick)));
        say(msg, L('ردّ صحيح. لم تعطه شيئاً.', 'The right answer. You gave him nothing.'), 'ok');
        replies.replaceChildren(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => {
          delete chat.dataset.done; msg.textContent = ''; k++;
          if (k < CASES.length) show(); else fin();
        } }, k < CASES.length - 1 ? L('المحتال التالي ▶', 'Next scammer ▶') : L('ما اسم هذا كله؟ ▶', 'What is all this called? ▶'))));
      } }, h('span', {}, L(...o[0])))));
    };
    root.append(chat, replies, msg);
    show();
  } });

/* ===== 8 · real or fake: eight messages ===== */
SCENES.push({ id: 'realfake', star: true, name: ['مزيّفة أم سليمة؟', 'Fake or fine?'], mins: 10,
  notes: [
    ['ثماني رسائل: خمس مزيّفة وثلاث سليمة. يقرأ كل رسالة بصوت مسموع قبل أن يحكم.', 'Eight messages: five fake and three fine. He reads each one aloud before he judges.'],
    ['في الرسالة المزيّفة لا يكفي أن يقول «مزيّفة»: يضغط كل علامة يراها. هذا شرط نجمة الدرس.', 'For a fake message, saying “fake” is not enough: he taps every sign he sees. That is this lesson’s star condition.'],
    ['انتبه للرسالة التي اسم مرسلها «بنك النخلة»: اسم المرسل يمكن تقليده. الرابط والاستعجال فضحاها.', 'Watch the message whose sender name is “Palm Bank”: a sender name can be imitated. The link and the hurry gave it away.'],
    ['الرسالة السليمة لا تطلب منك شيئاً ولا تستعجلك ولا تحمل رابطاً غريباً.', 'A fine message asks you for nothing, does not rush you, and carries no strange link.'],
  ],
  render(root, ctx) {
    head(root, this, L('ثماني رسائل. أيّها مزيّف؟', 'Eight messages. Which are fake?'), L('احكم على الرسالة. وإذا كانت مزيّفة فاضغط كل علامة خطر تراها فيها.', 'Judge the message. If it is fake, tap every warning sign you see in it.'));
    /* signs = the warning signs in a fake message; a message with no signs is fine. why = said when it is solved */
    const M = [
      { from: ['05•• ••• 902', '05•• ••• 902'], t: ['مبرووك!! ربحت 5000 ريال. استلم الجائزه من هنا:', 'Congratulatons!! You won 5000 riyals. Get your prise here:'], url: 'http://prize-ksa.win-gift.example', signs: ['link', 'spell', 'sender'],
        why: ['جائزة لمسابقة لم تدخلها، من رقم مجهول، بأخطاء إملائية ورابط غريب.', 'A prize for a contest you never entered, from an unknown number, with spelling mistakes and a strange link.'] },
      { from: ['NakhlaBank', 'NakhlaBank'], t: ['رمز التحقق: 4821. لا تشاركه مع أحد، حتى موظف البنك.', 'Verification code: 4821. Do not share it with anyone, not even a bank clerk.'], signs: [],
        why: ['لا رابط ولا طلب ولا استعجال. بل تحذّرك من مشاركة الرمز. هكذا تبدو الرسالة السليمة.', 'No link, no request, no hurry. It even warns you not to share the code. This is what a fine message looks like.'] },
      { from: ['شركة الشحن', 'Delivery Co.'], t: ['شحنتك متوقفة. ادفع 3 ريالات خلال 30 دقيقة وإلا أُعيدت إلى المرسل:', 'Your parcel is on hold. Pay 3 riyals within 30 minutes or it goes back to the sender:'], url: 'http://shahn-pay.fee-now.example', signs: ['hurry', 'link'],
        why: ['مهلة 30 دقيقة ورابط دفع غريب. شركة الشحن لا تهدّدك بالدقائق.', 'A 30-minute deadline and a strange payment link. A delivery company does not threaten you by the minute.'],
        hint: { sender: ['اسم المرسل هنا يبدو عادياً، والأسماء يمكن تقليدها. ابحث عن علامة أوضح.', 'The sender name looks ordinary here, and names can be imitated. Look for a clearer sign.'] } },
      { from: ['خالد', 'Khalid'], t: ['مباراة اليوم الساعة 8 في ملعب الحي. نراك هناك.', 'Tonight’s match is at 8 on the neighbourhood pitch. See you there.'], signs: [],
        why: ['صديق تعرفه، وموعد مباراة. لا يطلب مالاً ولا بيانات ولا يحمل رابطاً.', 'A friend you know, and a match time. No request for money or details, and no link.'] },
      { from: ['05•• ••• 118', '05•• ••• 118'], t: ['نحن الدعم الفني. أرسل لنا كلمة المرور ورمز التحقق لنحدّث حسابك.', 'We are technical support. Send us your password and verification code so we can update your account.'], signs: ['sender', 'pass'],
        why: ['لا دعم فنّي حقيقي يطلب كلمة المرور. ومن رقم جوال عادي!', 'No real support team asks for your password. And from an ordinary mobile number!'] },
      { from: ['بنك النخلة', 'Palm Bank'], t: ['بطاقتك ستُلغى اليوم! اضغط هنا فوراً:', 'Your card will be cancelled today! Tap here at once:'], url: 'http://nakhla-bank.card-update.example', signs: ['hurry', 'link'],
        why: ['اسم المرسل يبدو صحيحاً، لكن الأسماء تُقلَّد. الاستعجال والرابط الغريب فضحاها.', 'The sender name looks right, but names can be imitated. The hurry and the strange link gave it away.'],
        hint: { sender: ['الاسم يبدو صحيحاً هذه المرة، وهذا ما يجعلها خطيرة. ابحث عن علامتين أخريين.', 'The name looks right this time, which is what makes it dangerous. Look for two other signs.'] } },
      { from: ['الكلية', 'The college'], t: ['تذكير: اختبار IT يوم الأحد الساعة 9 صباحاً في القاعة 3.', 'Reminder: the IT exam is on Sunday at 9 am in room 3.'], signs: [],
        why: ['تذكير بموعد فقط. لا رابط ولا طلب.', 'Just a reminder of a time. No link and no request.'] },
      { from: ['رقم جديد', 'A new number'], t: ['أنا أخوك، جوالي ضاع وهذا رقمي الجديد. حوّل لي 500 ريال حالاً، ولا تتصل فأنا مشغول.', 'It is your brother, I lost my phone and this is my new number. Send me 500 riyals right now, and do not call, I am busy.'], signs: ['sender', 'hurry'],
        why: ['رقم مجهول، واستعجال، ويمنعك من الاتصال للتأكد. هذه هندسة اجتماعية (social engineering).', 'An unknown number, a hurry, and it stops you from calling to check. This is social engineering.'] },
    ];
    let k = 0;
    const card = h('div', { class: 'l7-sms' }), ctl = h('div', { class: 'q-wrap' }), msg = h('p', { class: 'say' });
    const next = () => h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => { k++; msg.textContent = ''; show(); } }, L('الرسالة التالية ▶', 'Next message ▶')));
    const solved = m => {
      say(msg, L(...m.why), 'ok');
      if (k < M.length - 1) { ctl.append(next()); l7Show(ctl); return; }
      say(msg, L('ثماني رسائل، ولم تخدعك واحدة. قبل أيّ ضغطة اسأل: من أرسلها؟ ماذا تطلب؟ ولماذا تستعجلني؟', 'Eight messages, and not one fooled you. Before any tap, ask: who sent it? What does it want? And why the hurry?'), 'gold');
      ctx.done(card);
    };
    const hunt = m => {
      const left = new Set(m.signs);
      card.classList.add('l7-bad');
      ctl.replaceChildren(h('p', { class: 'q-text' }, L(`مزيّفة! فيها ${m.signs.length === 2 ? 'علامتان' : 'ثلاث علامات'}. اضغط كل علامة تراها:`, `Fake! It has ${m.signs.length} signs. Tap every sign you see:`)),
        h('div', { class: 'l7-signs' }, Object.keys(L7_SIGNS).map(s => h('button', { class: 'l7-sign', type: 'button', onclick: e => {
          const b = e.currentTarget;
          if (!left.size || b.classList.contains('on')) return;
          if (!left.has(s)) { replay(b, 'shake'); Snd.play('bad'); say(msg, m.hint && m.hint[s] ? L(...m.hint[s]) : L('هذه العلامة ليست في هذه الرسالة. اقرأها مرة أخرى.', 'That sign is not in this message. Read it again.'), 'no'); return; }
          left.delete(s); b.classList.add('on'); Snd.play('good'); FX.burst(...center(b), 10);
          if (left.size) { say(msg, L(`نعم! بقي ${left.size}.`, `Yes! ${left.size} to go.`), 'ok'); return; }
          solved(m);
        } }, L7_SIGNS[s][0] + ' ' + L(L7_SIGNS[s][1], L7_SIGNS[s][2])))));
    };
    const show = () => {
      const m = M[k], fake = m.signs.length > 0;
      card.className = 'l7-sms';
      card.replaceChildren(h('div', { class: 'l7-from' }, h('span', {}, L('من: ', 'From: '), h('bdi', {}, L(...m.from))), h('small', {}, (k + 1) + ' / ' + M.length)),
        h('p', { class: 'l7-body' }, L(...m.t), m.url ? h('span', { class: 'l7-url', dir: 'ltr' }, m.url) : null));
      replay(card, 'flip');
      const judge = isFake => e => {
        if (isFake !== fake) {
          replay(e.currentTarget, 'shake'); Snd.play('bad');
          say(msg, fake ? L('انظر جيداً: فيها علامة خطر واحدة على الأقل. ماذا تطلب منك؟', 'Look closely: it has at least one warning sign. What does it want from you?') : L('ابحث عن رابط، أو طلب، أو استعجال. هل تجد شيئاً منها؟', 'Look for a link, a request, or a hurry. Do you find any of them?'), 'no');
          return;
        }
        Snd.play('good');
        if (fake) { say(msg, '', ''); hunt(m); return; }
        card.classList.add('l7-good'); ctl.replaceChildren(); solved(m);
      };
      ctl.replaceChildren(h('div', { class: 'row' },
        h('button', { class: 'btn ghost l7-fake', type: 'button', onclick: judge(true) }, L('🚩 مزيّفة', '🚩 Fake')),
        h('button', { class: 'btn ghost l7-fine', type: 'button', onclick: judge(false) }, L('✓ تبدو سليمة', '✓ Looks fine'))));
    };
    root.append(card, ctl, msg);
    show();
  } });

/* ===== 9 · passwords: weakest to strongest, then a practice pass-phrase ===== */
SCENES.push({ id: 'pass', star: true, name: ['كلمة المرور', 'The password'], mins: 8,
  notes: [
    ['بعد كل اختيار اسأله: لماذا هي أضعف؟ الجواب دائماً واحد من ثلاثة: قصيرة، مشهورة، أو فيها معلومات شخصية.', 'After each pick ask him: why is it weaker? The answer is always one of three: short, famous, or built on personal details.'],
    ['عبارة المرور التي يبنيها هنا للتمرين فقط. لا يستخدمها أبداً لحساب حقيقي: ظهرت على الشاشة أمامنا.', 'The pass-phrase he builds here is for practice only. He never uses it for a real account: it was shown on the screen in front of us.'],
    ['لا تسأله أبداً عن كلمة مرور حقيقية له، ولا تدعه يكتب واحدة هنا.', 'Never ask him for a real password of his, and never let him type one here.'],
    ['القاعدة الثانية: كلمة مختلفة لكل موقع. إذا سُرقت واحدة بقيت البقية سليمة.', 'The second rule: a different one for each site. If one is stolen, the others stay safe.'],
  ],
  render(root, ctx) {
    head(root, this, L('من الأضعف إلى الأقوى', 'From weakest to strongest'),
      [L('كلمة المرور ', 'A password '), h('b', { class: 'ltr gold' }, L('Password', 'كلمة المرور')), L(' مفتاح حسابك. خمس كلمات مرور أمامك: اضغط الأضعف أولاً، ثم الأضعف مما بقي.', ' is the key to your account. Five passwords are in front of you: tap the weakest first, then the weakest of what is left.')]);
    /* [password, rank (equal ranks may go in either order), why ar, why en] */
    const PW = [
      ['123456', 0, 'ستة أرقام متتالية. من أشهر كلمات المرور في العالم.', 'Six digits in a row. One of the most common passwords in the world.'],
      ['qwerty', 0, 'أول ستة حروف في لوحة المفاتيح. مشهورة جداً.', 'The first six letters on the keyboard. Very common.'],
      ['ahmed2005', 1, 'اسم وسنة ميلاد: يعرفهما كل من يعرف أحمد.', 'A name and a birth year: anyone who knows Ahmed knows both.'],
      ['Ahmed@2005', 2, 'حرف كبير ورمز، لكنها ما زالت اسماً وسنة ميلاد.', 'A capital and a symbol, but still a name and a birth year.'],
      ['tiger-lamp-river-cloud', 3, 'أربع كلمات لا علاقة بينها: طويلة (22 خانة)، صعبة التخمين، سهلة الحفظ.', 'Four unrelated words: long (22 characters), hard to guess, easy to remember.'],
    ];
    const WORDS = [['tiger', 'نمر'], ['lamp', 'مصباح'], ['river', 'نهر'], ['cloud', 'سحابة'], ['coffee', 'قهوة'], ['moon', 'قمر'], ['carpet', 'سجادة'], ['bicycle', 'دراجة'], ['lemon', 'ليمون'], ['window', 'نافذة'], ['falcon', 'صقر'], ['bridge', 'جسر']];
    const msg = h('p', { class: 'say' }), stage = h('div', { class: 'q-wrap' });
    const quiz = () => {
      const card = h('div', { class: 'panel q-card' });
      stage.append(card);
      runQuiz(ctx, card, msg, [
        { q: L('هل تستخدم هذه العبارة لحساب حقيقي؟', 'Do you use this phrase for a real account?'),
          opts: [[L('لا: هي للتمرين فقط، وقد ظهرت على الشاشة', 'No: it is for practice only, and it was shown on the screen'), true], [L('نعم: هي قوية', 'Yes: it is strong'), false], [L('نعم، وأرسلها لصديقي ليحفظها لي', 'Yes, and I send it to a friend to keep for me'), false]],
          ok: L('صحيح. عبارتك الحقيقية تخترعها وحدك، ولا يراها أحد.', 'Correct. Your real phrase is one you invent alone, and nobody sees it.'),
          no: L('كلمة المرور التي رآها غيرك لم تعد سرّاً. هذه رآها أستاذك.', 'A password someone else has seen is no longer a secret. Your tutor saw this one.') },
        { q: L('عندك عبارة مرور قوية. هل تستخدمها هي نفسها لكل المواقع؟', 'You have one strong pass-phrase. Do you use that same one for every site?'),
          opts: [[L('لا: لكل موقع كلمة مرور مختلفة', 'No: a different password for each site'), true], [L('نعم: واحدة قوية تكفي للجميع', 'Yes: one strong one is enough for all'), false], [L('نعم، وأكتبها على ورقة ملصقة بالشاشة', 'Yes, and I write it on a note stuck to the screen'), false]],
          ok: L('نعم. إذا سُرقت كلمة موقع واحد بقيت حساباتك الأخرى سليمة.', 'Yes. If one site’s password is stolen, your other accounts stay safe.'),
          no: L('لو سُرقت من موقع واحد، فكم حساباً يُفتح بها؟', 'If it is stolen from one site, how many accounts does it open?') },
      ], (n, el) => {
        say(msg, L('طويلة، ومختلفة لكل موقع، ولا يعرفها غيرك. هذه كلمة المرور القوية.', 'Long, different for each site, and known to nobody but you. That is a strong password.'), 'gold');
        ctx.done(el);
      });
      l7Show(card);
    };
    const build = () => {
      const picked = [], out = h('div', { class: 'l7-phrase', dir: 'ltr' }, '…'), bar = h('i'), len = h('small', {});
      bar.style.cssText = 'width:0;background:var(--rose)';
      const grid = h('div', { class: 'l7-words' }, WORDS.map(w => h('button', { class: 'l7-word', type: 'button', onclick: e => {
        const b = e.currentTarget;
        if (picked.length >= 4 || b.classList.contains('on')) return;
        b.classList.add('on'); picked.push(w[0]); Snd.play('pick');
        const p = picked.join('-');
        out.textContent = p; len.textContent = L(`${p.length} خانة`, `${p.length} characters`);
        bar.style.cssText = `width:${picked.length * 25}%;background:var(${picked.length < 3 ? '--rose' : picked.length < 4 ? '--gold' : '--teal'})`;
        if (picked.length < 4) { say(msg, L(`بقي ${4 - picked.length}. اختر كلمة لا علاقة لها بما قبلها.`, `${4 - picked.length} to go. Pick a word that has nothing to do with the ones before.`), 'ok'); return; }
        grid.hidden = true; Snd.play('good'); FX.burst(...center(out), 14);
        say(msg, L('هذه عبارة مرور (pass-phrase): طويلة وسهلة الحفظ. لكنها للتمرين فقط!', 'This is a pass-phrase: long and easy to remember. But it is for practice only!'), 'ok');
        quiz();
      } }, h('b', {}, w[0]), h('small', {}, w[1]))));
      stage.replaceChildren(h('p', { class: 'q-text' }, L('الآن اخترع عبارة مرور للتمرين: اضغط أربع كلمات لا علاقة بينها.', 'Now invent a practice pass-phrase: tap four words that have nothing to do with each other.')),
        h('p', { class: 'hint center' }, L('⚠️ للتمرين فقط. لا تستخدمها أبداً لحساب حقيقي.', '⚠️ Practice only. Never use it for a real account.')),
        out, h('div', { class: 'l7-meter' }, h('div', { class: 'rtrack' }, bar), len), grid);
      l7Show(stage);
    };
    const order = () => {
      let left = PW.slice();
      const pool = h('div', { class: 'l7-pws' }), done = h('div', { class: 'steps prog-list l7-ranked' });
      const draw = () => pool.replaceChildren(...shuffle(left).map(p => h('button', { class: 'l7-pw', type: 'button', dir: 'ltr', onclick: e => {
        const b = e.currentTarget, min = Math.min(...left.map(x => x[1]));
        if (p[1] !== min) { replay(b, 'shake'); Snd.play('bad'); say(msg, L('هناك أضعف منها. ابحث عن الأقصر والأشهر، ثم عن التي فيها معلومات شخصية.', 'There is a weaker one. Look for the shortest and most famous, then for the one built on personal details.'), 'no'); return; }
        left = left.filter(x => x !== p); Snd.play('good');
        done.append(h('div', { class: 'step okd' }, h('span', { class: 'l7-why' }, h('b', { dir: 'ltr' }, p[0]), h('small', {}, L(p[2], p[3])))));
        say(msg, L(p[2], p[3]), 'ok');
        if (left.length) { draw(); return; }
        pool.hidden = true;
        stage.append(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: build }, L('اخترع عبارتك للتمرين ▶', 'Invent your practice phrase ▶'))));
        l7Show(stage.lastChild);
      } }, p[0])));
      stage.replaceChildren(pool, h('p', { class: 'hint center' }, L('ترتيبك، من الأضعف إلى الأقوى:', 'Your order, from weakest to strongest:')), done);
      draw();
    };
    root.append(stage, msg);
    order();
  } });

/* ===== 10 · two-factor authentication ===== */
SCENES.push({ id: 'twofa', star: true, name: ['التحقق بخطوتين', 'Two-step check'], mins: 6,
  notes: [
    ['كل ما على الشاشة تجريبي: الحساب مخترع، وكلمة المرور مكتوبة مسبقاً، والرمز يُولَّد هنا. لا يكتب شيئاً حقيقياً.', 'Everything on the screen is practice: the account is invented, the password is already filled in, and the code is generated here. He types nothing real.'],
    ['الخطوتان: شيء تعرفه (كلمة المرور) وشيء تملكه (جوالك). اللص عرف الأولى ولم يملك الثانية.', 'The two steps: something you know (the password) and something you have (your phone). The thief knew the first and did not have the second.'],
    ['الواجب العملي من الخطة: يفعّل التحقق بخطوتين بنفسه على حساب واحد له في البيت. أنت لا ترى كلمة مروره.', 'The practical homework from the plan: he turns on two-step verification himself on one account of his own, at home. You do not see his password.'],
    ['الاختصار 2FA يُكتب في واجب المنصة: رقم 2 ثم الحرفان F و A.', 'The short form 2FA is typed in the platform homework: the digit 2, then the letters F and A.'],
  ],
  render(root, ctx) {
    head(root, this, L('قفل ثانٍ على الباب', 'A second lock on the door'),
      [L('التحقق بخطوتين: كلمة المرور وحدها لا تكفي للدخول. اسمه بالإنجليزية ', 'Two-factor authentication (2FA): the password alone is not enough to get in. In Arabic: '), h('b', { class: 'ltr gold' }, L('Two-factor authentication · 2FA', 'التحقق بخطوتين'))]);
    const code = String(1000 + Math.floor(Math.random() * 9000));
    const scr = h('div', { class: 'l7-login' }), note = h('div', { class: 'l7-note', hidden: true }), msg = h('p', { class: 'say' }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const line = (label, value) => h('div', { class: 'l7-line' }, h('small', {}, label), h('b', { dir: 'ltr' }, value));
    const quiz = () => {
      card.hidden = false;
      runQuiz(ctx, card, msg, [
        { q: [L('ما اختصار ', 'What is the short form of '), l7Term('التحقق بخطوتين', 'two-factor authentication'), L('؟', '?')],
          opts: [[h('span', { class: 'ltr' }, '2FA'), true], [h('span', { class: 'ltr' }, 'CIA'), false], [h('span', { class: 'ltr' }, 'USB'), false]],
          ok: L('2FA: الرقم 2 ثم الحرفان F و A. two-factor authentication.', '2FA: the digit 2, then the letters F and A. Two-factor authentication.'), no: L('ابحث عن الرقم 2: خطوتان.', 'Look for the digit 2: two steps.') },
        { q: L('ما الخطوتان؟', 'What are the two steps?'),
          opts: [[L('شيء تعرفه (كلمة المرور) + شيء تملكه (جوالك)', 'Something you know (the password) + something you have (your phone)'), true], [L('كلمة المرور مكتوبة مرتين', 'The password typed twice'), false], [L('الاسم + العمر', 'Your name + your age'), false]],
          no: L('اللص عرف كلمة المرور. ما الذي لم يكن معه؟', 'The thief knew the password. What did he not have?') },
        { q: L('وصلك رمز تحقق لم تطلبه، ثم اتصل شخص يطلبه منك. ماذا تفعل؟', 'A verification code reaches you that you did not ask for, then someone calls asking for it. What do you do?'),
          opts: [[L('لا أعطيه لأحد', 'I give it to nobody'), true], [L('أعطيه إذا كان مهذّباً', 'I give it if he is polite'), false], [L('أنشره في مجموعة العائلة', 'I post it in the family group'), false]],
          ok: L('صحيح. الرمز هو القفل الثاني، ومن يطلبه يريد أن يفتح بابك. ورمز لم تطلبه معناه أن أحداً يعرف كلمة مرورك: غيّرها.', 'Correct. The code is the second lock, and whoever asks for it wants to open your door. A code you did not ask for means someone knows your password: change it.'), no: L('تذكّر «موظف البنك» في محطة خداع الإنسان.', 'Remember “the bank clerk” from the tricking-the-person station.') },
      ], (n, el) => {
        say(msg, L('حتى لو عُرفت كلمة مرورك، يبقى القفل الثاني في يدك. فعّله على حساباتك المهمة.', 'Even if your password gets known, the second lock stays in your hand. Turn it on for your important accounts.'), 'gold');
        ctx.done(el);
      });
      l7Show(card);
    };
    const thief = async btn => {
      btn.disabled = true; note.hidden = true;
      const wait = ms => sleep(REDUCE ? 60 : ms);
      const log = h('div', { class: 'l7-log' });
      scr.replaceChildren(h('h3', {}, L('🦹 محاولة اللص', '🦹 The thief’s attempt')), log);
      const STEPS = [
        ['🦹', 'اللص عرف كلمة المرور، وكتبها.', 'The thief knows the password, and types it.', ''],
        ['✓', 'كلمة المرور صحيحة.', 'The password is correct.', 'ok'],
        ['📱', 'النظام: اكتب الرمز الذي وصل إلى جوال صاحب الحساب.', 'The system: type the code sent to the owner’s phone.', ''],
        ['🦹', 'الجوال ليس معه. لا يعرف الرمز.', 'He does not have the phone. He does not know the code.', ''],
        ['🚫', 'الدخول مرفوض.', 'Access denied.', 'no'],
      ];
      for (const s of STEPS) {
        await wait(900); if (!ctx.alive) return;
        log.append(h('div', { class: 'l7-logline ' + s[3] }, h('i', {}, s[0]), h('span', {}, L(s[1], s[2])))); Snd.play(s[3] === 'no' ? 'bad' : 'step');
      }
      say(msg, L('كلمة المرور سُرقت، والحساب بقي مغلقاً في وجه اللص.', 'The password was stolen, and the account stayed shut in the thief’s face.'), 'ok');
      quiz();
    };
    const inside = () => {
      note.hidden = true;
      scr.replaceChildren(h('h3', {}, '✅ ' + L('أهلاً مازن! دخلت بخطوتين.', 'Welcome, Mazen! You are in, with two steps.')),
        h('p', { class: 'l7-small' }, L('الخطوة 1: كلمة المرور. الخطوة 2: الرمز الذي وصل إلى جوالك.', 'Step 1: the password. Step 2: the code that reached your phone.')),
        h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: e => thief(e.currentTarget) }, L('▶ والآن: لصّ عرف كلمة المرور', '▶ And now: a thief who knows the password'))));
    };
    const step2 = () => {
      note.hidden = false;
      note.replaceChildren(h('i', {}, '📱'), h('span', {}, L('رسالة جديدة: رمز التحقق ', 'New message: verification code '), h('b', { dir: 'ltr' }, code), L('. لا تشاركه مع أحد.', '. Do not share it with anyone.')));
      scr.replaceChildren(h('h3', {}, L('الخطوة 2 من 2', 'Step 2 of 2')), h('p', { class: 'l7-small' }, L('أرسلنا رمزاً إلى جوالك. اكتبه هنا:', 'We sent a code to your phone. Type it here:')),
        l7Field({ max: 4, numeric: true, label: L('اكتب الرمز', 'Type the code') }, (v, inp) => {
          if (v !== code) { Snd.play('bad'); replay(inp, 'shake'); say(msg, L('الرمز غير صحيح. انظر إلى الرسالة التي وصلت إلى الجوال فوق.', 'That code is not right. Look at the message that reached the phone, above.'), 'no'); return; }
          Snd.play('good'); FX.burst(...center(scr), 14); say(msg, L('الرمز صحيح.', 'The code is correct.'), 'ok');
          inside();
        }));
      say(msg, L('الخطوة الأولى نجحت. بقيت الثانية.', 'Step one passed. Step two is left.'), 'ok');
    };
    scr.append(h('h3', {}, L('🔐 حساب تجريبي', '🔐 A practice account')),
      line(L('اسم المستخدم', 'Username'), 'mazen_demo'), line(L('كلمة المرور', 'Password'), '••••••••••'),
      h('p', { class: 'l7-small' }, L('كلمة مرور تجريبية مكتوبة لك. لا تكتب كلمة مرورك الحقيقية هنا أبداً.', 'A practice password, already filled in for you. Never type your real password here.')),
      h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => { Snd.play('pick'); step2(); } }, L('دخول', 'Sign in'))));
    root.append(note, scr, msg, card);
  } });
