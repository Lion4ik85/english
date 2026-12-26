/* Гра «Пригоди Пікселя» для дня відпочинку: шість сцен зі словами й правилами Units 1–2.
   Балів, часу й зірок немає. Помилка – це жарт, після якого можна спробувати ще. Щоразу інші місця, звірі й код. */
App.page((data, main) => {
  const { esc, shuffle, store, say } = App;
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const cap = s => s[0].toUpperCase() + s.slice(1);

  // ---- Слова гри
  const PLACES = [ // id, де це, переклад, що стається, коли подарунка тут немає
    ['roof', 'on the roof', 'на даху', '❄️', 'Oops! Snow on my head!', 'Ой! Сніг мені на голову!'],
    ['top', 'on the top floor', 'на верхньому поверсі', '😴', 'Shh! Dad is sleeping here!', 'Тсс! Тут спить тато!'],
    ['lift', 'in the lift', 'у ліфті', '🌀', 'Oops! Up and down, up and down!', 'Ой! Вгору-вниз, вгору-вниз!'],
    ['basement', 'in the basement', 'у підвалі', '🐭', 'Oops! A mouse is laughing at me!', 'Ой! З мене сміється миша!']
  ];
  const ANIMALS = [['🦉', 'owl', 'сова'], ['🐧', 'penguin', 'пінгвін'], ['🦊', 'fox', 'лисиця'], ['🐻', 'bear', 'ведмідь'], ['🐭', 'mouse', 'миша'], ['🦁', 'lion', 'лев']];
  const ACTIONS = [ // картинка, зараз, зазвичай, переклад
    ['🍞', 'eating toast', 'eats toast', 'їсть тости'], ['📖', 'reading a comic', 'reads a comic', 'читає комікс'], ['♟️', 'playing chess', 'plays chess', 'грає в шахи'],
    ['🧹', 'sweeping the floor', 'sweeps the floor', 'підмітає підлогу'], ['🎬', 'watching a film', 'watches a film', 'дивиться фільм'], ['🎮', 'playing computer games', 'plays computer games', 'грає в комп’ютерні ігри'],
    ['✏️', 'doing homework', 'does homework', 'робить домашнє завдання'], ['🍽️', 'washing up', 'washes up', 'миє посуд']
  ];
  const LAZY = [ACTIONS[3], ACTIONS[6], ACTIONS[7]]; // цього Піксель не любить
  const FUN = [['😴', '', 'sleeps on the chess board', 'спить на шахівниці'], ACTIONS[0], ACTIONS[4], ACTIONS[5]];
  const OFTEN = { always: ['завжди', 7], usually: ['зазвичай', 5], sometimes: ['іноді', 2], never: ['ніколи не', 0] };
  const LESSONS = ['science', 'music', 'maths', 'PE', 'art', 'English'];
  const ENDS = [ // id, картинка, вибір, переклад, сцена, що сталося
    ['music', '🎸', 'a guitar', 'гітара', '🐈🎸🎶', ['Pixel is playing music now.', 'Піксель зараз грає музику.'], ['Everybody is dancing, and Dad is singing!', 'Усі танцюють, а тато співає!']],
    ['chess', '♟️', 'a chess board', 'шахівниця', '🐈♟️😴', ['Look! Pixel is sleeping on the chess board.', 'Дивись! Піксель спить на шахівниці.'], ['She never plays. She always sleeps!', 'Вона ніколи не грає. Вона завжди спить!']],
    ['broom', '🧹', 'a broom', 'мітла', '🐈🧹✨', ['Oh no! Pixel is sweeping the floor!', 'О ні! Піксель підмітає підлогу!'], ['Mum is laughing. Happy New Year!', 'Мама сміється. З Новим роком!']]
  ];

  main.innerHTML = `<section class="sun"><div class="wrap narrow"><h1>Пригоди Пікселя</h1>
    <div id="stage" class="quest" tabindex="-1" role="region" aria-label="Гра"></div></div></section>`;
  const S = document.getElementById('stage');
  let step = 0, friend, witness; // хто має підказку і хто має ключ

  // ---- Спільне для сцен. Репліка: [англійською, українською]; переклад відкриває сама дитина
  const bubble = (who, lines) => `<div class="q-say"><span class="q-who" aria-hidden="true">${who}</span><div>${lines.map(l => App.line(...l)).join('')}</div></div>`;
  const read = lines => say(lines.map(l => l[0]));
  const tell = (who, lines) => { // відповідь гри на вибір
    const box = S.querySelector('.q-out');
    box.innerHTML = bubble(who, lines);
    read(lines);
    box.scrollIntoView({ block: 'nearest' });
  };
  function scene({ title, who, lines, body }) {
    App.stop();
    S.innerHTML = `<div class="q-steps" role="img" aria-label="Сцена ${step} з 6">${[1, 2, 3, 4, 5, 6].map(i => `<i${i <= step ? ' class="on"' : ''}>🐾</i>`).join('')}</div>
      <div class="q-title">${title}</div>${bubble(who, lines)}
      <div class="row"><button type="button" data-tr aria-pressed="false">Показати переклад</button></div>
      ${body}<div class="q-out" role="status"></div>`;
    S.classList.remove('q-open');
    S.querySelector('[data-tr]').onclick = e => {
      const on = S.classList.toggle('q-open');
      e.currentTarget.setAttribute('aria-pressed', on);
      e.currentTarget.textContent = on ? 'Сховати переклад' : 'Показати переклад';
    };
    read(lines);
    S.focus({ preventScroll: true });
    S.scrollIntoView();
  }
  const next = go => {
    S.querySelector('.q-out').insertAdjacentHTML('beforeend', '<button type="button" class="go" id="nx">Далі</button>');
    const b = document.getElementById('nx');
    b.onclick = () => { step++; go(); };
    b.focus({ preventScroll: true });
    b.scrollIntoView({ block: 'nearest' });
  };
  const buttons = (list, cls = 'q-opts') => `<div class="${cls}">${list.join('')}</div>`;
  const lock = box => box.querySelectorAll('button').forEach(b => { b.disabled = true; });

  // ---- Початок
  function intro() {
    step = 0;
    const found = Object.keys(store.get('en-quest', {})).length;
    S.innerHTML = `<div class="q-big" aria-hidden="true">🐈🎁❓</div><div class="big">Подарунок Пікселя зник!</div>
      <div>Допоможи його знайти. Читай або слухай підказки: натисни на речення, і воно прозвучить.</div>
      <div>Балів немає. Помилишся – буде смішно, спробуй ще раз.</div>
      ${found ? `<div><b>Знайдено кінцівок: ${found} з ${ENDS.length}.</b></div>` : ''}
      <div class="row"><button type="button" class="go" id="go">Почати</button></div>`;
    document.getElementById('go').onclick = () => { step = 1; house(); };
  }

  // ---- 1. Будинок: де підказка
  function house() {
    const right = pick(PLACES), others = shuffle(PLACES.filter(p => p !== right));
    scene({
      title: 'Знайди місце в будинку', who: '📝',
      lines: [['Hello, Pixel! Look for my note.', 'Привіт, Пікселю! Шукай мою записку.'], ...others.map(p => [`It is not ${p[1]}.`, `Вона не ${p[2]}.`])],
      body: `<div class="q-house">${PLACES.map(p => `<button type="button" class="q-${p[0]}" data-p="${p[0]}" aria-label="${esc(p[1].replace(/^(in|on) /, ''))}"><span aria-hidden="true"></span></button>`).join('')}<div class="q-ground" aria-hidden="true">🪟 🚪 🪟</div></div>`
    });
    const box = S.querySelector('.q-house');
    box.onclick = e => {
      const b = e.target.closest('[data-p]');
      if (!b) return;
      box.querySelectorAll('[data-p] span').forEach(s => { s.textContent = ''; });
      const p = PLACES.find(x => x[0] === b.dataset.p), ok = p === right;
      b.firstElementChild.textContent = ok ? '🐈📝' : '🐈' + p[3];
      if (!ok) { tell('🐈', [[p[4], p[5]], ['The note is not here.', 'Записки тут немає.']]); return; }
      lock(box);
      tell('🐈', [[`Yes! The note is ${p[1]}.`, `Так! Записка ${p[2]}.`]]);
      next(who);
    };
  }

  // ---- 2. Хто це: зазвичай чи зараз
  function who() {
    const zoo = shuffle(ANIMALS).slice(0, 3), acts = shuffle(ACTIONS).slice(0, 3);
    friend = zoo[0];
    witness = zoo[1];
    const cards = shuffle(zoo.map((a, i) => ({ a, act: acts[i] })));
    scene({
      title: 'Прочитай записку. Хто мій друг?', who: '📝',
      lines: [[`My friend usually ${acts[1][2]}.`, `Мій друг зазвичай ${acts[1][3]}.`], [`But now my friend is ${acts[0][1]}.`, `Але зараз мій друг ${acts[0][3]}.`], ['Who is my friend?', 'Хто мій друг?']],
      body: buttons(cards.map((c, i) => `<button type="button" data-i="${i}" aria-label="the ${c.a[1]}, ${c.act[1]}"><span class="q-pic" aria-hidden="true">${c.a[0]}${c.act[0]}</span></button>`), 'q-cards')
    });
    const box = S.querySelector('.q-cards');
    box.onclick = e => {
      const b = e.target.closest('[data-i]');
      if (!b) return;
      const c = cards[b.dataset.i];
      if (c.a !== friend) {
        b.disabled = true;
        tell(c.a[0], [['Not me!', 'Це не я!'], [`I am ${c.act[1]} now.`, `Я зараз ${me(c.act[3])}.`]]);
        return;
      }
      lock(box);
      b.classList.add('good');
      tell(c.a[0], [['Yes, it is me! Hello, Pixel!', 'Так, це я! Привіт, Пікселю!'], ['Ask me a question.', 'Постав мені питання.']]);
      next(ask);
    };
  }
  // «він їсть» → «я їм»
  const ME = { їсть: 'їм', читає: 'читаю', грає: 'граю', підмітає: 'підмітаю', дивиться: 'дивлюся', робить: 'роблю', миє: 'мию' };
  const me = text => text.replace(/^\S+/, w => ME[w]);

  // ---- 3. Питання: друг розуміє лише правильне
  function ask() {
    const other = `the ${witness[1]}`;
    const rounds = [
      { q: 'you have the key?', uk: 'У тебе є ключ?', right: 'Do', hint: 'You любить слово Do.', yes: [['No, I don’t.', 'Ні.'], [`Ask about ${other}.`, `Запитай про іншого звіра: ${witness[2]}.`]] },
      { q: `${other} have the key?`, uk: `Ключ має ${witness[2]}?`, right: 'Does', hint: `${cap(other)} – це he або she, тому Does.`, yes: [[`Yes! ${cap(other)} has the key.`, `Так! Ключ має ${witness[2]}.`], ['Here it is!', 'Ось він!']] }
    ];
    let i = 0;
    const round = () => {
      const r = rounds[i];
      scene({
        title: 'Постав питання. Звір зрозуміє лише правильне', who: friend[0],
        lines: i ? [[`Ask about ${other}.`, `Запитай про іншого звіра: ${witness[2]}.`]] : [['What is your question?', 'Яке в тебе питання?']],
        body: `<div class="big" lang="en"><span id="gap">___</span> ${esc(r.q)}</div><div class="q-uk">${esc(r.uk)}</div>${buttons(shuffle(['Do', 'Does', 'Is']).map(w => `<button type="button" lang="en">${w}</button>`))}`
      });
      const box = S.querySelector('.q-opts');
      box.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.textContent !== r.right) {
          b.disabled = true;
          tell('🤪', [['Huh? What? I am a banana?', 'Га? Що? Я банан?']]);
          S.querySelector('.q-out').insertAdjacentHTML('beforeend', `<div class="q-hint">Підказка: ${App.mixed(r.hint)}</div>`);
          return;
        }
        lock(box);
        b.classList.add('good');
        document.getElementById('gap').textContent = r.right;
        tell(i ? friend[0] + '🔑' : friend[0], r.yes);
        if (i) next(door); else { next(() => { step--; i = 1; round(); }); }
      };
    };
    round();
  }

  // ---- 4. Двері: правда про Пікселя за тижнем
  function door() {
    const rounds = [[pick(LAZY), pick(['never', 'sometimes'])], [pick(FUN), pick(['always', 'usually'])]];
    let i = 0;
    const round = () => {
      const [act, often] = rounds[i], count = OFTEN[often][1];
      const days = shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, count);
      const others = { never: ['always', 'sometimes'], sometimes: ['always', 'never'], always: ['sometimes', 'never'], usually: ['always', 'never'] }[often];
      scene({
        title: 'Подивися на тиждень Пікселя й скажи дверям правду', who: '🚪',
        lines: [i ? ['Good! Tell me more.', 'Добре! Розкажи ще.'] : ['I am a magic door. Tell me about Pixel!', 'Я чарівні двері. Розкажи мені про Пікселя!']],
        body: `<div class="q-week" role="img" aria-label="${count} з 7 днів">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, n) => `<div><b>${d}</b><span>${days.includes(n) ? act[0] : '–'}</span></div>`).join('')}</div>
          ${count ? '' : `<div class="q-none" aria-hidden="true">${act[0]} – 0 з 7</div>`}
          ${buttons(shuffle([often, ...others]).map(f => `<button type="button" lang="en" data-f="${f}">Pixel ${f} ${esc(act[2])}.</button>`), 'q-opts q-long')}`
      });
      const box = S.querySelector('.q-opts');
      box.onclick = e => {
        const b = e.target.closest('[data-f]');
        if (!b) return;
        if (b.dataset.f !== often) {
          b.disabled = true;
          tell('🚪', [['Ha-ha! No!', 'Ха-ха! Ні!'], ['Look at the week again.', 'Подивися на тиждень ще раз.']]);
          return;
        }
        lock(box);
        b.classList.add('good');
        tell('🚪', [[`Yes! Pixel ${often} ${act[2]}.`, `Так! Піксель ${OFTEN[often][0]} ${act[3]}.`], i ? ['Come in!', 'Заходь!'] : ['Ha-ha-ha!', 'Ха-ха-ха!']]);
        if (i) next(chest); else next(() => { step--; i = 1; round(); });
      };
    };
    round();
  }

  // ---- 5. Скриня: порядок уроків – це код
  function chest() {
    const word = name => data.words.flatMap(t => t.words).find(w => w[0] === name);
    const code = shuffle(LESSONS).slice(0, 4), [a, b, c, d] = code, uk = code.map(x => word(x)[2]);
    const lines = pick([
      [[`First, I have ${a}.`, `Спочатку в мене ${uk[0]}.`], [`Then I have ${b}.`, `Потім у мене ${uk[1]}.`], [`After ${b}, I have ${c}.`, `Після уроку «${uk[1]}» у мене ${uk[2]}.`], [`After ${c}, I have ${d}.`, `Після уроку «${uk[2]}» у мене ${uk[3]}.`]],
      [[`First, I have ${a}.`, `Спочатку в мене ${uk[0]}.`], [`I have ${b} before ${c}.`, `Урок «${uk[1]}» перед уроком «${uk[2]}».`], [`I have ${d} after ${c}.`, `Урок «${uk[3]}» після уроку «${uk[2]}».`]]
    ]);
    scene({
      title: 'Натисни малюнки по черзі, і скриня відчиниться', who: '🧰',
      lines: [['This is my school day.', 'Це мій шкільний день.'], ...lines],
      body: `<div class="q-code" aria-hidden="true">${code.map(() => '<span>?</span>').join('')}</div>${buttons(shuffle(code).map(x => `<button type="button" data-w="${esc(x)}" aria-label="${esc(x)}"><span class="q-pic" aria-hidden="true">${App.icon(word(x)[3])}</span></button>`), 'q-cards q-four')}`
    });
    const box = S.querySelector('.q-cards'), slots = [...S.querySelectorAll('.q-code span')];
    let k = 0;
    box.onclick = e => {
      const btn = e.target.closest('[data-w]');
      if (!btn) return;
      if (btn.dataset.w !== code[k]) {
        k = 0;
        slots.forEach(s => { s.textContent = '?'; });
        box.querySelectorAll('button').forEach(x => { x.disabled = false; });
        tell('🧰', [['Achoo! No, no, no!', 'Апчхи! Ні, ні, ні!'], ['Start again.', 'Почни спочатку.']]);
        return;
      }
      btn.disabled = true;
      slots[k].textContent = word(code[k])[3];
      if (++k < code.length) { S.querySelector('.q-out').innerHTML = ''; say(btn.dataset.w); return; }
      tell('🧰', [['Click! I am open!', 'Клац! Я відчинилася!']]);
      next(present);
    };
  }

  // ---- 6. Подарунок: вибір і кінцівка
  function present() {
    const found = store.get('en-quest', {});
    scene({
      title: 'Що в коробці? Вибери подарунок для Пікселя', who: '🎁',
      lines: [['The present is here!', 'Подарунок тут!'], ['What is it?', 'Що це?']],
      body: buttons(ENDS.map(x => `<button type="button" data-e="${x[0]}"><span class="q-pic" aria-hidden="true">${x[1]}</span><span lang="en">${x[2]}</span>${found[x[0]] ? '<span class="vh">вже було</span><span aria-hidden="true">✓</span>' : ''}</button>`), 'q-cards')
    });
    S.querySelector('.q-cards').onclick = e => {
      const b = e.target.closest('[data-e]');
      if (b) finish(ENDS.find(x => x[0] === b.dataset.e));
    };
  }
  function finish(end) {
    const all = store.get('en-quest', {});
    all[end[0]] = true;
    store.set('en-quest', all);
    const n = Object.keys(all).length;
    scene({
      title: n === ENDS.length ? 'Усі кінцівки знайдено!' : `Кінцівок знайдено: ${n} з ${ENDS.length}`, who: friend[0], lines: end.slice(5),
      body: `<div class="q-end" aria-hidden="true"><span>${friend[0]}</span><b>${end[4]}</b><span>${witness[0]}</span></div>
        <div>${n === ENDS.length ? 'Молодець! Можна грати ще: місця, звірі й код щоразу інші.' : 'Спробуй ще раз: у коробці може бути інше.'}</div>
        <div class="q-home"><b>Гра вдома.</b> Сховай щось і підкажи рідним англійською: ${App.mixed('It is not in the lift.')} ${App.mixed('It is under the bed!')}</div>
        <div class="row"><button type="button" class="go" id="again">Грати ще раз</button><a class="btn" href="index.html">На головну</a></div>`
    });
    document.getElementById('again').onclick = () => { step = 1; house(); };
  }
  intro();
});
