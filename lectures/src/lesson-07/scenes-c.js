/* ===== 11 · four guards: antivirus, firewall, encryption, update ===== */
const L7_GUARDS = [
  ['🩺', 'مضاد الفيروسات', 'antivirus', 'يفحص الملفات والبرامج، ويوقف البرمجيات الخبيثة التي يعرفها.', 'It scans files and programs, and stops the malware it knows.'],
  ['🧱', 'جدار الحماية', 'firewall', 'يقف بين جهازك والشبكة، ويمنع الاتصالات غير المسموحة.', 'It stands between your device and the network, and blocks connections that are not allowed.'],
  ['🔐', 'التشفير', 'encryption', 'تحويل البيانات إلى رموز لا يقرؤها غير صاحبها.', 'Turning data into symbols that only its owner can read.'],
  ['🔄', 'التحديث', 'update', 'يسدّ الثغرات التي اكتُشفت في النظام والبرامج.', 'It closes the holes that were found in the system and its programs.'],
];
SCENES.push({ id: 'guards', star: true, name: ['أربعة حرّاس', 'Four guards'], mins: 7,
  notes: [
    ['يقرأ الأسماء الإنجليزية بصوت مسموع: antivirus, firewall, encryption, update.', 'He reads the English names aloud: antivirus, firewall, encryption, update.'],
    ['جدار الحماية حارس على البوابة: يمنع الاتصالات غير المسموحة. مضاد الفيروسات طبيب في الداخل: يفحص الملفات.', 'A firewall is a guard at the gate: it blocks connections that are not allowed. An antivirus is a doctor inside: it scans the files.'],
    ['في تجربة التشفير: الرسالة لم تُحذف، بل صارت رموزاً. ومن معه المفتاح فقط يعيدها.', 'In the encryption demo: the message was not deleted, it became symbols. Only whoever holds the key turns it back.'],
    ['التحديث عرفه في الدرس الماضي. اليوم يعرف لماذا لا يؤجّله.', 'He met updates last lesson. Today he learns why he should not put them off.'],
  ],
  render(root, ctx) {
    head(root, this, L('أربعة حرّاس يعملون لك', 'Four guards working for you'), L('اقلب البطاقات الأربع، واقرأ اسم كل حارس بالإنجليزية.', 'Flip the four cards, and read each guard’s name in English.'));
    const msg = h('p', { class: 'say' }), demo = h('div', { class: 'q-wrap', hidden: true }), card = h('div', { class: 'panel q-card', hidden: true });
    card.style.alignSelf = 'center';
    const QS = [
      { q: L('أيّ حارس يمنع الاتصالات غير المسموحة؟', 'Which guard blocks connections that are not allowed?'), opts: l7Pick(L7_GUARDS, 1), no: L('حارس يقف على البوابة بين جهازك والشبكة.', 'A guard that stands at the gate between your device and the network.') },
      { q: L('أيّ واحد معناه: تحويل البيانات إلى رموز؟', 'Which one means: turning data into symbols?'), opts: l7Pick(L7_GUARDS, 2), no: L('جرّبته قبل قليل بزر «شفّر».', 'You tried it a moment ago with the “Encrypt” button.') },
      { q: L('أيّ حارس يفحص الملفات ويوقف البرمجيات الخبيثة (malware)؟', 'Which guard scans files and stops malware?'), opts: [[l7Term('مضاد الفيروسات', 'antivirus'), true], [l7Term('التشفير', 'encryption'), false], [l7Term('جدار الحماية', 'firewall'), false]], no: L('اسمه يقول عمله: مضادّ للفيروسات.', 'Its name says its job: against viruses.') },
      { q: L('أيّ تصرّف يحميك؟', 'Which habit protects you?'),
        opts: [[L('تثبّت التحديثات وتفعّل التحقق بخطوتين', 'You install updates and turn on two-step verification'), true], [L('تستخدم كلمة مرور واحدة لكل المواقع', 'You use one password for every site'), false], [L('تفتح أي مرفق يصلك في رسالة', 'You open any attachment that reaches you in a message'), false]],
        ok: L('صحيح: التحديث يسدّ الثغرات، والتحقق بخطوتين قفل ثانٍ.', 'Correct: an update closes holes, and two-step verification is a second lock.'), no: L('هذا يفتح باباً للخطر. ابحث عن التصرّف الذي يغلق الأبواب.', 'That opens a door to danger. Look for the habit that shuts doors.') },
    ];
    const quiz = () => {
      card.hidden = false;
      runQuiz(ctx, card, msg, QS, (n, el) => {
        say(msg, L('أربعة حرّاس، وكلهم يحتاجونك: أنت من يثبّت التحديث، وأنت من لا يفتح الباب.', 'Four guards, and they all need you: you are the one who installs the update, and the one who does not open the door.'), 'gold');
        ctx.done(el);
      });
      l7Show(card);
    };
    /* the encryption demo: lock the message once, then open it with the key */
    const PLAIN = L('موعدنا الساعة 8 في الملعب', 'We meet at 8 on the pitch'), CODED = 'k7#Qz!2m@x9&Lp4$';
    const text = h('div', { class: 'l7-cipher', dir: 'auto' }, PLAIN), btn = h('button', { class: 'btn', type: 'button' }, L('🔐 شفّر الرسالة', '🔐 Encrypt the message'));
    let coded = false, started = false;
    btn.onclick = () => {
      coded = !coded; Snd.play('pick'); replay(text, 'flip');
      text.textContent = coded ? CODED : PLAIN; text.classList.toggle('on', coded);
      btn.textContent = coded ? L('🔑 افتحها بالمفتاح', '🔑 Open it with the key') : L('🔐 شفّر الرسالة', '🔐 Encrypt the message');
      if (coded) { say(msg, L('صارت رموزاً. من يلتقطها في الطريق لا يفهم منها شيئاً.', 'It became symbols. Whoever catches it on the way understands nothing.'), 'ok'); return; }
      say(msg, L('من معه المفتاح فقط يقرؤها. هذا هو التشفير (encryption).', 'Only whoever holds the key reads it. That is encryption.'), 'ok');
      if (!started) { started = true; quiz(); }
    };
    demo.append(h('p', { class: 'q-text' }, [L('جرّب ', 'Try '), l7Term('التشفير', 'encryption'), L(' بنفسك: شفّر الرسالة، ثم افتحها.', ' yourself: encrypt the message, then open it.')]), text, h('div', { class: 'row' }, btn));
    root.append(l7Tiles(L7_GUARDS, 'l7-mal', () => { demo.hidden = false; say(msg, L('والآن جرّب واحداً منهم بيدك.', 'Now try one of them with your own hands.'), 'gold'); l7Show(demo); }), demo, msg, card);
  } });

/* ===== 12 · six attacks, six defences ===== */
SCENES.push({ id: 'defend', star: true, name: ['لكل هجوم دفاع', 'A defence for every attack'], mins: 6,
  notes: [
    ['ست حالات وستة دفاعات. كل دفاع يُستخدم مرة واحدة.', 'Six cases and six defences. Each defence is used once.'],
    ['اسأله بعد كل إجابة: ولماذا ليس الدفاع الآخر؟ النسخة الاحتياطية لا تمنع الهجوم، لكنها تعيد الملفات.', 'After each answer ask: and why not the other defence? A backup does not prevent the attack, but it brings the files back.'],
    ['لا دفاع واحداً يكفي. الدرع طبقات: إذا سقطت واحدة بقيت الأخرى.', 'No single defence is enough. A shield has layers: if one falls, another remains.'],
  ],
  render(root, ctx) {
    head(root, this, L('ستّ هجمات، ستة دفاعات', 'Six attacks, six defences'), L('اقرأ الحالة، ثم اضغط الدفاع المناسب لها.', 'Read the case, then tap the defence that fits it.'));
    const DEF = {
      backup: ['💾', 'النسخ الاحتياطي', 'backup'], av: ['🩺', 'مضاد الفيروسات', 'antivirus'], fa: ['📲', 'التحقق بخطوتين', '2FA'],
      fw: ['🧱', 'جدار الحماية', 'firewall'], lock: ['🔏', 'قفل الشاشة', 'screen lock'], upd: ['🔄', 'التحديث', 'update'],
    };
    /* [icon, case ar, case en, defence, hint ar, hint en] */
    const ATT = [
      ['🔒', 'برنامج الفدية (ransomware) قفل ملفاتك. ما الذي يعيدها لك بلا دفع؟', 'Ransomware locked your files. What gives them back without paying?', 'backup', 'الملفات مقفلة فعلاً. تحتاج نسخة أخرى منها في مكان آخر.', 'The files are already locked. You need another copy of them somewhere else.'],
      ['🦠', 'نزّلت ملفاً وفيه فيروس (virus). ما الذي يفحصه ويوقفه؟', 'You downloaded a file with a virus in it. What scans it and stops it?', 'av', 'تحتاج حارساً يفحص الملفات.', 'You need the guard that scans files.'],
      ['🔑', 'عرف شخص كلمة مرورك. ما الذي يمنعه من دخول حسابك؟', 'Someone learned your password. What stops him from getting into your account?', 'fa', 'كلمة المرور معه. ما القفل الثاني الذي ليس معه؟', 'He has the password. What is the second lock he does not have?'],
      ['🌐', 'اتصال غريب من الشبكة يحاول الوصول إلى جهازك. ما الذي يمنعه؟', 'A strange connection from the network tries to reach your device. What blocks it?', 'fw', 'حارس البوابة: يمنع الاتصالات غير المسموحة.', 'The guard at the gate: it blocks connections that are not allowed.'],
      ['📱', 'سُرق جوالك. ما الذي يمنع السارق من فتحه وقراءة ما فيه؟', 'Your phone was stolen. What stops the thief from opening it and reading it?', 'lock', 'الجوال في يده. ما أول شيء يطلبه الجوال حين يُفتح؟', 'The phone is in his hand. What is the first thing a phone asks for when it is opened?'],
      ['🕳️', 'اكتُشفت ثغرة في نظام جوالك. ما الذي يسدّها؟', 'A hole was found in your phone’s system. What closes it?', 'upd', 'صانع النظام أصلح الثغرة وأرسل الإصلاح. كيف يصلك؟', 'The maker of the system fixed the hole and sent the fix. How does it reach you?'],
    ];
    const order = shuffle(ATT), msg = h('p', { class: 'say' }), card = h('div', { class: 'sort-card l7-case' });
    let k = 0;
    const show = () => {
      if (k === order.length) { card.replaceChildren(h('i', {}, '🛡️'), h('span', {}, L('ستّ هجمات، وصددتها كلها.', 'Six attacks, and you blocked them all.'))); return; }
      card.replaceChildren(h('i', {}, order[k][0]), h('span', {}, L(order[k][1], order[k][2]), h('small', {}, ` ${k + 1} / ${order.length}`)));
      replay(card, 'in');
    };
    const grid = h('div', { class: 'l7-defs' }, Object.keys(DEF).map(id => h('button', { class: 'l7-def', type: 'button', onclick: e => {
      const b = e.currentTarget;
      if (k >= order.length || b.classList.contains('used')) return;
      if (order[k][3] !== id) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(order[k][4], order[k][5]), 'no'); return; }
      b.classList.add('used'); Snd.play('good'); FX.burst(...center(b), 12);
      say(msg, L('صحيح: ', 'Correct: ') + L(DEF[id][1] + ' (' + DEF[id][2] + ').', DEF[id][2] + '.'), 'ok');
      k++; show();
      if (k < order.length) return;
      Snd.play('win');
      say(msg, L('درعك طبقات: تحديث، مضاد فيروسات، جدار حماية، قفل شاشة، تحقق بخطوتين، ونسخة احتياطية.', 'Your shield has layers: updates, antivirus, a firewall, a screen lock, two-step verification, and a backup.'), 'gold');
      ctx.done(card);
    } }, h('i', {}, DEF[id][0]), h('b', {}, L(DEF[id][1], l7Cap(DEF[id][2]))), h('em', { class: 'ltr' }, L(DEF[id][2], DEF[id][1])))));
    root.append(card, grid, msg);
    show();
  } });

/* ===== 13 · app permissions and privacy ===== */
SCENES.push({ id: 'perms', star: true, name: ['أذونات التطبيقات', 'App permissions'], mins: 7,
  notes: [
    ['السؤال الذي يتعلّمه: لماذا يحتاج هذا التطبيق هذا الإذن؟ إن لم يجد سبباً فالإذن زائد.', 'The question he learns: why does this app need this permission? If he finds no reason, the permission is extra.'],
    ['بعد التطبيقات الثلاثة ينظر إلى جوال حقيقي: الإعدادات، ثم التطبيقات، ثم تطبيق، ثم الأذونات. أسماء القوائم تختلف قليلاً بين الجوالات.', 'After the three apps he looks at a real phone: Settings, then Apps, then one app, then Permissions. Menu names differ a little between phones.'],
    ['تقدّمه في هذه المحطة محفوظ: إذا خرج من الصفحة لينظر في جواله ثم عاد، يجد السؤال الأخير في انتظاره.', 'His progress in this station is saved: if he leaves the page to look at his phone and comes back, the last question is waiting for him.'],
    ['لا تطلب منه أن يريك تطبيقاته إن لم يرغب. هذه خصوصيته (privacy).', 'Do not ask him to show you his apps if he would rather not. That is his privacy.'],
  ],
  render(root, ctx) {
    head(root, this, L('ماذا يطلب منك التطبيق؟', 'What does the app ask of you?'),
      [L('الإذن ', 'A permission '), h('b', { class: 'ltr gold' }, L('Permission', 'الإذن')), L(': سماح تعطيه للتطبيق ليصل إلى شيء في جوالك. اضغط كل إذن لا يحتاجه التطبيق ليعمل.', ': the OK you give an app to reach something on your phone. Tap every permission the app does not need to do its job.')]);
    /* a permission with a why is needed; one without is extra */
    const APPS = [
      { i: '🔦', n: ['تطبيق الكشّاف', 'A torch app'], p: [
        ['📸', 'الكاميرا (ضوء الفلاش)', 'Camera (the flash light)', ['ضوء الكشّاف هو فلاش الكاميرا. هذا إذن يحتاجه.', 'The torch light is the camera flash. It needs this one.']],
        ['👥', 'جهات الاتصال', 'Contacts'], ['📍', 'موقعك', 'Your location']] },
      { i: '🗺️', n: ['تطبيق الخرائط', 'A maps app'], p: [
        ['📍', 'موقعك', 'Your location', ['الخرائط تحتاج موقعك لتدلّك على الطريق.', 'A map needs your location to show you the way.']],
        ['💬', 'قراءة رسائلك النصية', 'Reading your text messages'], ['📞', 'سجل مكالماتك', 'Your call history']] },
      { i: '🖼️', n: ['تطبيق تعديل الصور', 'A photo editing app'], p: [
        ['🖼️', 'الصور', 'Photos', ['يعدّل صورك، فيحتاج الوصول إليها.', 'It edits your photos, so it needs to reach them.']],
        ['📸', 'الكاميرا', 'Camera', ['لتلتقط صورة جديدة وتعدّلها.', 'So you can take a new photo and edit it.']],
        ['👥', 'جهات الاتصال', 'Contacts']] },
    ];
    const msg = h('p', { class: 'say' }), stage = h('div', { class: 'q-wrap' });
    let k = 0;
    const real = () => {
      stage.replaceChildren(h('div', { class: 'panel l7-task' }, h('b', {}, L('📱 مهمة على جوال حقيقي', '📱 A task on a real phone')),
        h('p', {}, L('افتح الإعدادات، ثم التطبيقات. اختر ثلاثة تطبيقات وانظر إلى أذونات كل واحد (Permissions = الأذونات). ثم ارجع إلى هنا وأجب.', 'Open Settings, then Apps. Choose three apps and look at each one’s permissions (الأذونات = Permissions). Then come back here and answer.'))),
        h('p', { class: 'q-text' }, L('هل وجدت تطبيقاً يطلب أكثر مما يحتاج؟', 'Did you find an app that asks for more than it needs?')),
        h('div', { class: 'l7-replies' }, [
          [['نعم، وجدت واحداً', 'Yes, I found one'], ['أوقف الإذن الزائد من الإعدادات. وإذا توقف التطبيق عن العمل فأعده.', 'Switch the extra permission off in Settings. If the app stops working, switch it back on.']],
          [['لا، كلها معقولة', 'No, they all look reasonable'], ['ممتاز. اسأل السؤال نفسه مع كل تطبيق جديد تثبّته.', 'Excellent. Ask the same question with every new app you install.']],
          [['سأنظر في البيت', 'I will look at home'], ['لا بأس. خمس دقائق في البيت: ثلاثة تطبيقات، وسؤال واحد لكل إذن: لماذا؟', 'That is fine. Five minutes at home: three apps, and one question per permission: why?']],
        ].map(o => h('button', { class: 'step', type: 'button', onclick: e => {
          if (stage.dataset.done) return;
          stage.dataset.done = 1; e.currentTarget.classList.add('okd'); Snd.play('good');
          say(msg, L(...o[1]) + ' ' + L('الخصوصية (privacy): أنت من يقرّر من يرى معلوماتك.', 'Privacy: you are the one who decides who sees your information.'), 'gold');
          ctx.done(e.currentTarget);
        } }, h('span', {}, L(...o[0]))))));
      l7Show(stage);
    };
    const priv = () => {
      stage.replaceChildren(h('p', { class: 'q-text' }, [L('حقّك في أن تتحكّم في معلوماتك ومن يراها. ما اسمه؟', 'Your right to control your information and who sees it. What is it called?')]),
        options(shuffle([[l7Term('الخصوصية', 'privacy'), true], [l7Term('التوفّر', 'availability'), false], [l7Term('التصيّد', 'phishing'), false]]), ok => {
          if (!ok) { say(msg, L('ليس هذا. كلمة تعني أن معلوماتك خاصة بك.', 'Not that one. A word that means your information is your own.'), 'no'); return; }
          say(msg, L('نعم: الخصوصية (privacy). كل إذن زائد يأخذ قطعة منها.', 'Yes: privacy. Every extra permission takes a piece of it.'), 'ok');
          S.perm = 1; save();
          l7Later(ctx, real, 1600);
        }));
      l7Show(stage);
    };
    const show = () => {
      const a = APPS[k];
      let left = a.p.filter(p => !p[3]).length;
      stage.replaceChildren(h('div', { class: 'panel l7-app' },
        h('div', { class: 'l7-apphead' }, h('i', {}, a.i), h('b', {}, L(...a.n)), h('small', {}, (k + 1) + ' / ' + APPS.length)),
        h('p', { class: 'hint' }, L('هذا التطبيق يطلب:', 'This app asks for:')),
        h('div', { class: 'l7-perms' }, a.p.map(p => h('button', { class: 'l7-perm', type: 'button', onclick: e => {
          const b = e.currentTarget;
          if (b.classList.contains('cut') || !left) return;
          if (p[3]) { replay(b, 'shake'); Snd.play('bad'); say(msg, L(...p[3]), 'no'); return; }
          b.classList.add('cut'); left--; Snd.play('good');
          if (left) { say(msg, L('إذن زائد! لا علاقة له بعمل التطبيق. بقي واحد.', 'An extra permission! It has nothing to do with the app’s job. One to go.'), 'ok'); return; }
          say(msg, L('نظّفته. بقي للتطبيق ما يحتاجه فقط.', 'Cleaned up. The app keeps only what it needs.'), 'ok');
          k++;
          l7Later(ctx, () => { msg.textContent = ''; if (k < APPS.length) show(); else priv(); }, 1500);
        } }, h('i', {}, p[0]), h('span', {}, L(p[1], p[2])))))));
    };
    root.append(stage, msg);
    if (S.perm) real(); else show();
  } });

/* ===== 14 · alone: a 3-2-1 backup plan for his photos ===== */
SCENES.push({ id: 'backup', star: true, name: ['⭐ خطة 3-2-1', '⭐ The 3-2-1 plan'], mins: 8,
  notes: [
    ['هذه المحطة يحلّها وحده. لا تلمّح: ردّ الفحص على الشاشة هو التلميح الوحيد.', 'He solves this station alone. Give no hints: the check’s reply on the screen is the only hint.'],
    ['القاعدة 3-2-1: ثلاث نسخ، على نوعين من التخزين، وواحدة منها في مكان آخر.', 'The 3-2-1 rule: three copies, on two kinds of storage, one of them in another place.'],
    ['الفخّ المقصود: مجلد ثانٍ في الجوال نفسه ليس نسخة. إذا ضاع الجوال ضاع الاثنان.', 'The deliberate trap: a second folder on the same phone is not a copy. If the phone is lost, both are lost.'],
    ['بعد المحطة اسأله: أين صورك الآن فعلاً؟ وكم نسخة منها عندك؟', 'After the station ask him: where are your photos right now, really? And how many copies do you have?'],
  ],
  render(root, ctx) {
    head(root, this, L('خطة لصورك أنت', 'A plan for your own photos'),
      [L('قاعدة النسخ الاحتياطي ', 'The backup rule '), h('b', { class: 'ltr gold' }, L('Backup 3-2-1', 'النسخ الاحتياطي 3-2-1')), L(': ثلاث نسخ، على نوعين من التخزين، وواحدة منها في مكان آخر. صورك الآن في الجوال فقط. أين تضع النسخ الأخرى؟', ': three copies, on two kinds of storage, one of them in another place. Your photos are on the phone only. Where do the other copies go?')]);
    /* kind = the kind of storage; away = it is in another place; same = it sits on the phone itself, so it is not a copy */
    const P = [
      { id: 'folder', i: '📁', t: ['مجلد ثانٍ في الجوال نفسه', 'A second folder on the same phone'], same: true },
      { id: 'usb', i: '💾', t: ['ذاكرة USB في درج غرفتك', 'A USB stick in your bedroom drawer'], kind: 'usb' },
      { id: 'pc', i: '💻', t: ['حاسوب البيت', 'The home computer'], kind: 'pc' },
      { id: 'cloud', i: '☁️', t: ['التخزين السحابي (cloud storage) على الإنترنت', 'Cloud storage (التخزين السحابي) on the internet'], kind: 'cloud', away: true },
      { id: 'grand', i: '🏠', t: ['ذاكرة USB ثانية في بيت جدّك', 'A second USB stick at your grandfather’s house'], kind: 'usb', away: true },
    ];
    const sel = new Set(), msg = h('p', { class: 'say' }), after = h('div', { class: 'q-wrap' });
    let locked = false;
    const RULES = [['3', 'نسخ', 'copies'], ['2', 'نوعان من التخزين', 'kinds of storage'], ['1', 'في مكان آخر', 'in another place']];
    const rule = h('div', { class: 'l7-rule' }, RULES.map(r => h('div', { class: 'l7-r' }, h('b', {}, r[0]), h('small', {}, L(r[1], r[2])))));
    const light = flags => [...rule.children].forEach((c, i) => c.classList.toggle('on', !!flags[i]));
    const last = () => {
      after.replaceChildren(h('p', { class: 'q-text' }, L('ماذا يعني الرقم 1 في القاعدة 3-2-1؟', 'What does the 1 in the 3-2-1 rule mean?')),
        options(shuffle([[L('نسخة واحدة في مكان آخر', 'One copy in another place'), true], [L('نسخة واحدة تكفي', 'One copy is enough'), false], [L('كلمة مرور واحدة لكل شيء', 'One password for everything'), false]]), (ok, el) => {
          if (!ok) { say(msg, L('انظر إلى اللوحة فوق: ماذا كُتب تحت الرقم 1؟', 'Look at the board above: what is written under the 1?'), 'no'); return; }
          say(msg, L('نعم. لو احترق البيت أو سُرق كل ما فيه، تبقى نسخة بعيدة. خطتك تحمي التوفّر (availability).', 'Yes. If the house burns or everything in it is stolen, a far copy remains. Your plan protects availability.'), 'gold');
          ctx.done(el);
        }));
      l7Show(after);
    };
    const count = () => {
      after.replaceChildren(h('p', { class: 'q-text' }, L('حسب القاعدة 3-2-1: كم نسخة من ملفاتك تحتفظ بها؟ اكتب الرقم فقط.', 'By the 3-2-1 rule: how many copies of your files do you keep? Type the number only.')),
        l7Field({ max: 5, numeric: true, label: L('اكتب الرقم', 'Type the number') }, (v, inp) => {
          if (!['3', 'three', 'ثلاث', 'ثلاثة'].includes(v)) { Snd.play('bad'); replay(inp, 'shake'); say(msg, L('اقرأ القاعدة من اليسار: الرقم الأول هو عدد النسخ.', 'Read the rule from the left: the first number is the number of copies.'), 'no'); return; }
          Snd.play('good'); inp.disabled = true; say(msg, L('ثلاث نسخ: الأصل ونسختان.', 'Three copies: the original and two more.'), 'ok');
          last();
        }));
      l7Show(after);
    };
    const check = () => {
      if (locked) return;
      const picked = P.filter(p => sel.has(p.id)), real = picked.filter(p => !p.same);
      const copies = 1 + real.length, kinds = new Set(['phone'].concat(real.map(p => p.kind))).size, away = real.some(p => p.away);
      light([copies >= 3, kinds >= 2, away]);
      if (copies < 3) {
        Snd.play('bad'); replay(rule, 'shake');
        say(msg, picked.some(p => p.same) ? L(`المجلد الثاني في الجوال نفسه ليس نسخة: إذا ضاع الجوال ضاع الاثنان. عندك ${copies === 1 ? 'نسخة واحدة' : 'نسختان'} فقط.`, `A second folder on the same phone is not a copy: lose the phone and you lose both. You have only ${copies} ${copies === 1 ? 'copy' : 'copies'}.`)
          : L(`عندك ${copies === 1 ? 'نسخة واحدة فقط: الجوال' : 'نسختان فقط'}. القاعدة تقول 3.`, `You have only ${copies} ${copies === 1 ? 'copy: the phone' : 'copies'}. The rule says 3.`), 'no');
        return;
      }
      if (!away) {
        Snd.play('bad'); replay(rule, 'shake');
        say(msg, L('كل نسخك في البيت نفسه. لو احترق البيت أو سُرق، ماذا يبقى؟ القاعدة تريد نسخة في مكان آخر.', 'All your copies are in the same house. If it burns or is robbed, what is left? The rule wants one copy in another place.'), 'no');
        return;
      }
      locked = true; Snd.play('win'); FX.confetti(80);
      [...grid.children].forEach(b => { b.disabled = true; });
      go1.hidden = true;
      say(msg, L(`خطة ناجحة: ${copies} نسخ، على ${kinds === 2 ? 'نوعين' : kinds + ' أنواع'} من التخزين، ومنها نسخة في مكان آخر.`, `A working plan: ${copies} copies, on ${kinds} kinds of storage, with one in another place.`), 'ok');
      count();
    };
    const grid = h('div', { class: 'l7-places' }, P.map(p => h('button', { class: 'l7-place', type: 'button', onclick: e => {
      if (locked) return;
      const on = e.currentTarget.classList.toggle('on'); Snd.play(on ? 'pick' : 'click');
      if (on) sel.add(p.id); else sel.delete(p.id);
    } }, h('i', {}, p.i), h('span', {}, L(...p.t)), h('span', { class: 'tick' }))));
    const go1 = h('div', { class: 'row' }, h('button', { class: 'btn big', type: 'button', onclick: check }, L('افحص خطتي 🛡️', 'Check my plan 🛡️')));
    root.append(rule,
      h('div', { class: 'l7-place l7-fixed' }, h('i', {}, '📱'), h('span', {}, L('الجوال: فيه صورك الأصلية (النسخة 1)', 'The phone: it holds your original photos (copy 1)')), h('span', { class: 'tick' })),
      h('p', { class: 'hint center' }, L('اضغط الأماكن التي تضع فيها نسخاً أخرى، ثم افحص خطتك.', 'Tap the places where you put more copies, then check your plan.')),
      grid, go1, msg, after);
  } });

/* ===== 15 · dictionary, 16 · teach-back, 17 · finale ===== */
dictStation({ title: ['أربع عشرة كلمة صارت لك', 'Fourteen words are now yours'], terms: [
  ['malware', 'برمجيات خبيثة', 'أيّ برنامج صُنع ليؤذي', 'Any program made to do harm'],
  ['virus', 'فيروس', 'برنامج خبيث ينسخ نفسه', 'A harmful program that copies itself'],
  ['ransomware', 'برنامج الفدية', 'يقفل ملفاتك ويطلب مالاً', 'It locks your files and asks for money'],
  ['spyware', 'برنامج تجسّس', 'يراقبك ويسرق بياناتك', 'It watches you and steals your data'],
  ['phishing', 'التصيّد', 'رسالة مزيّفة تسرق بياناتك', 'A fake message that steals your details'],
  ['social engineering', 'الهندسة الاجتماعية', 'خداع الإنسان لا الجهاز', 'Tricking the person, not the device'],
  ['antivirus', 'مضاد الفيروسات', 'يفحص الملفات ويوقف البرمجيات الخبيثة', 'It scans files and stops malware'],
  ['firewall', 'جدار الحماية', 'يمنع الاتصالات غير المسموحة', 'It blocks connections that are not allowed'],
  ['encryption', 'التشفير', 'تحويل البيانات إلى رموز لا يقرؤها غير صاحبها', 'Turning data into symbols only its owner can read'],
  ['two-factor authentication (2FA)', 'التحقق بخطوتين', 'كلمة المرور ثم رمز يصل إلى جوالك', 'The password, then a code sent to your phone'],
  ['confidentiality', 'السرّية', 'لا يطّلع إلا المصرَّح له', 'Only the people allowed can see it'],
  ['integrity', 'سلامة البيانات', 'لا تتغيّر بلا إذن', 'It is not changed without permission'],
  ['availability', 'التوفّر', 'الخدمة تعمل حين تحتاجها', 'The service works when you need it'],
  ['privacy', 'الخصوصية', 'أنت من يقرّر من يرى معلوماتك', 'You decide who sees your information'],
] });

teachStation({
  qs: [
    [['ما الثلاثة التي يحميها الأمن `CIA`؟ اشرح كل واحدة بمثال من حياتك.', 'What are the three things security protects, `CIA`? Explain each one with an example from your life.'], ['السرّية `confidentiality`: لا يطّلع إلا المصرَّح له. سلامة البيانات `integrity`: لا تتغيّر بلا إذن. التوفّر `availability`: الخدمة تعمل حين تحتاجها.', 'Confidentiality `السرّية`: only the people allowed can see it. Integrity `سلامة البيانات`: it is not changed without permission. Availability `التوفّر`: the service works when you need it.']],
    [['ما العلامات الخمس للرسالة المزيّفة؟ وماذا تفعل إذا وصلتك؟', 'What are the five signs of a fake message? And what do you do when one reaches you?'], ['الاستعجال، الرابط الغريب، أخطاء الإملاء، المرسل الغريب، وطلب كلمة المرور. لا أضغط شيئاً، وأتصل أنا بالجهة على رقمها الرسمي. اسم الهجوم: التصيّد `phishing`.', 'The hurry, the strange link, spelling mistakes, the strange sender, and asking for the password. I tap nothing, and I call the organisation myself on its official number. The attack is called `phishing`.']],
  ],
  sents: ['I never share my password.', 'Phishing is a fake message.', 'I keep three copies of my files.'],
});

finaleStation({
  title: ['درعك مرفوع يا مازن', 'Your shield is up, Mazen'],
  shape: ['هذه كوكبة اليوم: درع 🛡️ وفي وسطه علامة ✓. أنت الآن تعرف الخطر قبل أن تضغط.', 'This is today’s constellation: a shield 🛡️ with a ✓ in the middle. You now spot the danger before you tap.'],
  certK: ['✦ الدرس السابع: درع مازن ✦', '✦ Lesson seven: Mazen’s shield ✦'],
  cert: ['كشف العلامات الخمس للرسالة المزيّفة، وعرف الثلاثة CIA، وبنى خطة 3-2-1 لصوره.', 'found the five signs of a fake message, learned the CIA three, and built a 3-2-1 plan for his photos.'],
  hw: [
    ['📝', ['الأسئلة · على المنصة', 'The questions · on the platform'], ['15 سؤالاً تحلّها على منصة مازن. تُصحَّح فوراً وترى درجتك من 23.', '15 questions you solve on Mazen’s platform. They are marked at once and you see your score out of 23.']],
    ['✍️', ['السؤال الكتابي · CIA', 'The written question · CIA'], ['اشرح بكلماتك أنت الثلاثة: السرّية `confidentiality`، سلامة البيانات `integrity`، التوفّر `availability`. اكتب سطراً لكل واحدة مع مثال من حياتك.', 'Explain the three in your own words: `confidentiality`, `integrity`, `availability`. Write one line for each, with an example from your life.']],
    ['📷', ['الورقة · صوّرها وارفعها', 'The sheet · photograph and upload it'], ['اكتب بخط يدك من الذاكرة: خمسة أنواع من البرمجيات الخبيثة `malware` مع سطر عربي يشرح كل نوع، ثم العلامات الخمس للرسالة المزيّفة. صوّر الصفحة وارفعها في السؤال الأخير.', 'Write by hand, from memory: five kinds of `malware` with one Arabic line explaining each, then the five signs of a fake message. Photograph the page and upload it in the last question.']],
  ],
  next: ['في المرة القادمة: أدوات المكتب: المستندات والجداول والعروض.', 'Next time: office tools: documents, sheets and slides.'],
  notes: [
    ['نجمة الدرس السابع على المنصة: يشرح السرّية وسلامة البيانات والتوفّر بأمثلة من عنده، ويجد علامات الخطر في رسالة لم يرها من قبل.', 'Star 7 on the platform: he explains confidentiality, integrity and availability with his own examples, and finds the warning signs in a message he has not seen before.'],
    ['اكتب له الآن رسالة مزيّفة جديدة على ورقة، ودعه يجد علاماتها بصوته. هذا اختبار النجمة.', 'Write him a new fake message on paper now, and let him find its signs aloud. That is the star test.'],
    ['من الخطة، في البيت: يفعّل التحقق بخطوتين بنفسه على حساب واحد له، ويعلّم أحد أفراد أسرته العلامات الخمس.', 'From the plan, at home: he turns on two-step verification himself on one account of his own, and teaches one family member the five signs.'],
    ['بعد الدرس: ادخل المنصة كمشرف، علّم النجمة، اكتب سطراً عمّا أحسن فيه، وافتح الدرس الثامن.', 'After the lesson: enter the platform as admin, tick the star, write one line on what he did well, and open lesson 8.'],
  ],
});
