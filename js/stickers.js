/* Наліпки за дні: умова, колекція та анімації персонажів. */
(function () {
  'use strict';
  const App = window.App, { esc, store } = App;

  // ---- Умова. Вправи дня, які сайт може перевірити: чотири вправи зі словами та ігри на 3 зірки.
  App.dayNeeds = (data, day) => {
    const skill = store.get('en-skill', {}), needs = []; // ok – без помилок (для наліпки), stars – найкращий результат (для зарахування дня)
    if (day.words) {
      const words = App.wordsOf(data, day.words);
      App.WORD_MODES.forEach(m => needs.push({
        name: App.MODES.find(x => x[0] === m)[1], href: `games.html?mode=${m}&set=${day.words}`,
        ok: words.every(w => (skill[w[0]] || {})[m]), stars: App.wordStars(data, day.words, m)
      }));
    }
    return [...needs, ...games([...day.grammar || [], ...day.tasks || []]), ...quests(day)];
  };
  // Гра «Пригоди Пікселя» (1 січня): наліпку дає проходження цього дня чи пізніше, з будь-якими помилками.
  // Для зарахування дня вона не потрібна. en-quest-won – дата останнього проходження.
  const quests = day => (day.tasks || []).filter(t => t.href === 'quest.html')
    .map(t => ({ name: t.text, href: t.href, ok: store.get('en-quest-won', '') >= day.date, quest: true }));
  const games = tasks => tasks.filter(t => App.gameKey(t.href || '')).map(t => {
    const stars = App.stars(App.bestOf(App.gameKey(t.href)));
    return { name: t.text, href: t.href, ok: stars === 3, stars };
  });

  // Перевірка (day.check) потрібна для зарахування, але не для наліпки.
  // День зараховується, коли кожна вправа, яку сайт може перевірити, має щонайменше DAY_STARS зірок
  const DAY_STARS = 2, dayGames = (data, day) => [...App.dayNeeds(data, day).filter(n => !n.quest), ...games(day.check || [])];
  // Підказка біля кнопки; у дні без таких вправ порожня
  App.dayRule = (data, day) => dayGames(data, day).length ? `<p>День зарахується сам, коли кожна вправа матиме хоча б ${DAY_STARS} зірки.</p>` : '';
  // Чи виконано всі вправи дня; у дні без таких вправ – ні, його позначають кнопкою
  App.dayReady = (data, day) => { const needs = dayGames(data, day); return needs.length > 0 && needs.every(n => n.stars >= DAY_STARS); };
  // Зараховує готові дні без натискання кнопки
  const creditDays = data => {
    const days = App.days(), fresh = data.plan.filter(d => !days[d.date] && App.dayReady(data, d));
    fresh.forEach(d => App.setDay(d.date, true));
    if (fresh.length) App.toast(`${fresh.length > 1 ? 'Дні зараховано' : 'День зараховано'}: ${fresh.map(d => App.shortDate(d.date)).join(', ')}. Лампочка засвітилася!`);
  };
  // Повертає, чого бракує, або порожньо
  App.dayMissing = (data, day) => {
    const needs = dayGames(data, day), left = needs.filter(n => n.stars < DAY_STARS);
    return left.length ? `<p><b>Ще не все: готово ${needs.length - left.length} з ${needs.length}.</b> Здобудь у кожній вправі хоча б ${DAY_STARS} зірки. Лишилося:</p><ul>${left.map(n => `<li><a href="${esc(n.href)}"><span>${esc(n.name)}</span>${App.starRow(n.stars)}</a></li>`).join('')}</ul>` : '';
  };
  // Здобута наліпка лишається назавжди: en-stickers { дата: true }. У день без таких вправ вона належить позначці «виконано».
  App.hasSticker = (data, day) => App.dayNeeds(data, day).length ? !!store.get('en-stickers', {})[day.date] : !!App.days()[day.date];
  // Записує щойно зараховані дні та здобуті наліпки, повертає дні з новими наліпками
  App.earnStickers = data => {
    creditDays(data);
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

  // Малюнок – файл, бо емодзі кожен телефон малює по-своєму. Емодзі лишається на випадок, коли файл не завантажився
  App.stickerSrc = day => `img/stickers/${day.sticker[4]}.webp`;
  const drawing = day => `<img src="${App.stickerSrc(day)}" alt="${day.sticker[0]}" draggable="false">`;
  document.addEventListener('error', e => { if (e.target.matches && e.target.matches('.sticker img')) e.target.replaceWith(e.target.alt); }, true);
  App.stickerPic = day => `<span class="sticker" aria-hidden="true">${drawing(day)}</span>`;
  App.stickerShut = day => `<span class="sticker shut" aria-hidden="true">${drawing(day)}</span>`;
  // Відкрита наліпка – кнопка, що запускає анімацію
  App.stickerButton = (day, text = '') => `<button type="button" class="sticker-btn" data-sticker="${day.date}" aria-label="${esc(day.sticker[1])}: показати анімацію">${App.stickerPic(day)}${text}</button>`;

  // ---- Анімації: [англійською, українською, предмети довкола]. Рухи – у css/style.css, класи act-…
  // У кожної наліпки своя дія, завжди та сама: четверте поле sticker у data/plan.json
  const ACTS = {
    // Герої історій роблять те саме, що в історії свого юніта
    apple: ['playing football with an apple', 'грає у футбол яблуком', ['🍎', '🥅']],
    chess: ['sleeping on the chess board', 'спить на шахівниці', ['<i class="board"></i>', '💤', '💤', '💤']],
    hat: ['sleeping in the red hat', 'спить у червоному капелюсі', ['🌳', '<i class="hat"></i>', '💤', '💤']],
    plate: ['sitting on the plate', 'сидить на тарілці', ['<i class="dish"></i>', '⛺', '🍪', '🍪', '🍪']],
    // Решта героїв
    swing: ['swinging in the tree', 'гойдається на дереві', ['🍃', '🍃', '🍃']],
    jump: ['jumping', 'стрибає', []],
    dance: ['dancing', 'танцює', ['🎵', '🎶', '🎵', '🎶']],
    run: ['running', 'біжить', ['🌳', '🌲', '🌳']],
    laugh: ['laughing', 'сміється', ['Ha!', 'Ha!', 'Ha!', 'Ha!']],
    hide: ['hiding', 'ховається', ['🌳']],
    eat: ['eating a biscuit', 'їсть печиво', ['🍪']],
    read: ['reading a book', 'читає книжку', ['📖', 'A', 'B', 'C']],
    roar: ['roaring', 'гарчить', ['Roar!', 'Roar!', 'Roar!']],
    fire: ['breathing fire', 'дихає вогнем', ['🔥', '🔥', '🔥', '🔥', '🔥']]
  };
  const cap = s => s[0].toUpperCase() + s.slice(1);
  let box = null;
  App.showSticker = (day, isNew) => {
    if (!box) {
      box = document.createElement('dialog');
      box.className = 'show';
      box.setAttribute('aria-label', 'Наліпка');
      document.body.append(box);
      box.addEventListener('close', () => { if (!box.open) { App.stop(); box.innerHTML = ''; } }); // вікно могли вже відкрити знову
      box.addEventListener('click', e => { if (e.target === box) box.close(); }); // натиснули повз вікно
    }
    const play = first => {
      const act = ACTS[day.sticker[3]] ? day.sticker[3] : 'jump', [en, uk, props] = ACTS[act];
      const said = `${cap(day.sticker[1].replace(/^an? /, 'the '))} is ${en}!`;
      box.innerHTML = `${first && isNew ? '<p class="new-title">Нова наліпка!</p>' : ''}
        <div class="scene act-${act}" aria-hidden="true"><div class="hero">${App.stickerPic(day)}</div>${props.map((p, i) => `<span class="prop" style="--i:${i}">${p}</span>`).join('')}</div>
        ${App.line(said, `${cap(day.sticker[2])} ${uk}!`)}
        <div class="row"><button type="button" id="act-next">Ще раз</button><button type="button" class="go" id="act-close">Закрити</button></div>`;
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
