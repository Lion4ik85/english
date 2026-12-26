/* Наліпки за дні: умова, колекція та анімації персонажів. */
(function () {
  'use strict';
  const App = window.App, { esc, store } = App;

  // ---- Умова. Вправи дня, які сайт може перевірити: чотири вправи зі словами та ігри на 3 зірки.
  App.dayNeeds = (data, day) => {
    const skill = store.get('en-skill', {}), best = App.best(), needs = []; // ok – без помилок, tried – зроблено хоча б раз
    if (day.words) {
      const words = App.wordsOf(data, day.words);
      // Гру могли відкрити з плану (усі теми дня), окремо до кожної теми або за весь юніт
      const played = m => !!best[`${m}:${day.words}`] || day.words.split(',').every(id => best[`${m}:${id}`] || best[`${m}:u${(data.words.find(t => t.id === id) || {}).unit}`]);
      App.WORD_MODES.forEach(m => { const ok = words.every(w => (skill[w[0]] || {})[m]); needs.push({
        name: App.MODES.find(x => x[0] === m)[1], href: `games.html?mode=${m}&set=${day.words}`, ok, tried: ok || played(m)
      }); });
    }
    return [...needs, ...games([...day.grammar || [], ...day.tasks || []]), ...quests(day)];
  };
  // Гра «Пригоди Пікселя» (1 січня): наліпку дає проходження цього дня чи пізніше, з будь-якими помилками.
  // Для зарахування дня вона не потрібна, тому tried завжди true. en-quest-won – дата останнього проходження.
  const quests = day => (day.tasks || []).filter(t => t.href === 'quest.html')
    .map(t => ({ name: t.text, href: t.href, ok: store.get('en-quest-won', '') >= day.date, tried: true, quest: true }));
  const games = tasks => tasks.filter(t => App.gameKey(t.href || '')).map(t => {
    const best = App.bestOf(App.gameKey(t.href));
    return { name: t.text, href: t.href, ok: App.stars(best) === 3, tried: !!best };
  });

  // Перевірка (day.check) потрібна для зарахування, але не для наліпки.
  // День зараховується, коли кожну вправу, яку сайт може перевірити, зроблено хоча б раз. Повертає, чого бракує, або порожньо
  App.dayMissing = (data, day) => {
    const needs = [...App.dayNeeds(data, day), ...games(day.check || [])], left = needs.filter(n => !n.tried);
    return left.length ? `<p><b>Ще не все: зроблено ${needs.length - left.length} з ${needs.length}.</b> Пройди кожну вправу хоча б раз, помилки не завадять. Лишилося:</p><ul>${left.map(n => `<li><a href="${esc(n.href)}">${esc(n.name)}</a></li>`).join('')}</ul>` : '';
  };
  // Здобута наліпка лишається назавжди: en-stickers { дата: true }. У день без таких вправ вона належить позначці «виконано».
  App.hasSticker = (data, day) => App.dayNeeds(data, day).length ? !!store.get('en-stickers', {})[day.date] : !!App.days()[day.date];
  // Записує щойно здобуті наліпки й повертає ці дні
  App.earnStickers = data => {
    const own = store.get('en-stickers', {});
    const fresh = data.plan.filter(d => {
      if (own[d.date]) return false;
      const needs = App.dayNeeds(data, d);
      return needs.length && needs.every(n => n.ok);
    });
    if (fresh.length) {
      fresh.forEach(d => { own[d.date] = true; });
      store.set('en-stickers', own);
    }
    return fresh;
  };

  App.stickerPic = day => `<span class="sticker" aria-hidden="true">${App.icon(day.sticker[0])}</span>`;
  App.stickerShut = day => `<span class="sticker shut" aria-hidden="true">${App.icon(day.sticker[0])}</span>`;
  // Відкрита наліпка – кнопка, що запускає анімацію
  App.stickerButton = (day, text = '') => `<button type="button" class="sticker-btn" data-sticker="${day.date}" aria-label="${esc(day.sticker[1])}: показати анімацію">${App.stickerPic(day)}${text}</button>`;

  // ---- Анімації: [англійською, українською, предмети довкола]. Рухи – у css/style.css, класи act-…
  const ACTS = {
    jump: ['jumping', 'стрибає', []],
    dance: ['dancing', 'танцює', ['🎵', '🎶', '🎵', '🎶']],
    fly: ['flying', 'літає', ['☁️', '☁️', '☁️']],
    spin: ['spinning', 'крутиться', ['✨', '⭐', '✨', '⭐', '✨', '⭐']],
    run: ['running', 'біжить', ['🌳', '🌲', '🌳']],
    sleep: ['sleeping', 'спить', ['💤', '💤', '💤']],
    swim: ['swimming', 'плаває', ['🐟', '🐠', '🐟']],
    laugh: ['laughing', 'сміється', ['Ha!', 'Ha!', 'Ha!', 'Ha!']],
    hide: ['hiding', 'ховається', ['🌳']],
    grow: ['growing', 'росте', []],
    ball: ['playing football', 'грає у футбол', ['⚽']],
    eat: ['eating a biscuit', 'їсть печиво', ['🍪']]
  };
  // Черга впереміш: анімація не повториться, доки не покажемо всі
  function nextAct() {
    let { queue = [], last } = store.get('en-anim', {});
    queue = queue.filter(a => ACTS[a]);
    if (!queue.length) {
      queue = App.shuffle(Object.keys(ACTS));
      if (queue[0] === last) queue.push(queue.shift());
    }
    const act = queue.shift();
    store.set('en-anim', { queue, last: act });
    return act;
  }

  const cap = s => s[0].toUpperCase() + s.slice(1);
  let box = null;
  App.showSticker = (day, isNew) => {
    if (!box) {
      box = document.createElement('dialog');
      box.className = 'show';
      box.setAttribute('aria-label', 'Наліпка');
      document.body.append(box);
      box.addEventListener('close', () => { App.stop(); box.innerHTML = ''; });
      box.addEventListener('click', e => { if (e.target === box) box.close(); }); // натиснули повз вікно
    }
    const play = first => {
      const act = nextAct(), [en, uk, props] = ACTS[act];
      const said = `${cap(day.sticker[1].replace(/^an? /, 'the '))} is ${en}!`;
      box.innerHTML = `${first && isNew ? '<p class="new-title">Нова наліпка!</p>' : ''}
        <div class="scene act-${act}" aria-hidden="true"><div class="hero">${App.stickerPic(day)}</div>${props.map((p, i) => `<span class="prop" style="--i:${i}">${p}</span>`).join('')}</div>
        ${App.line(said, `${cap(day.sticker[2])} ${uk}!`)}
        <div class="row"><button type="button" id="act-next">Ще одна</button><button type="button" class="go" id="act-close">Закрити</button></div>`;
      box.querySelector('#act-next').onclick = () => play(false);
      box.querySelector('#act-close').onclick = () => box.close();
      box.querySelector('#act-next').focus({ preventScroll: true });
      const active = navigator.userActivation;
      if (!active || active.hasBeenActive) App.say(said);
    };
    if (!box.open) box.showModal();
    play(true);
  };
  // Після гри чи відкриття сторінки: чи не здобуто нову наліпку
  App.celebrate = data => {
    const fresh = App.earnStickers(data);
    if (fresh.length) App.showSticker(fresh[0], true);
    return fresh;
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-sticker]');
    if (b) App.showSticker(App.data.plan.find(d => d.date === b.dataset.sticker));
  });
})();
