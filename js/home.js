App.page((data, main) => {
  const { esc, store } = App, plan = data.plan, today = App.today();
  const last = plan[plan.length - 1].date;

  // Який день показати і як його підписати
  function pick() {
    const days = App.days();
    if (today < plan[0].date) {
      const [y, m, d] = today.split('-').map(Number), t = new Date(y, m - 1, d + 1);
      const tomorrow = t.getDate() === App.dayOfMonth(plan[0].date) && t.getMonth() + 1 === +plan[0].date.slice(5, 7) && t.getFullYear() === +plan[0].date.slice(0, 4);
      return { day: plan[0], label: tomorrow ? 'Починаємо завтра' : 'Починаємо ' + App.shortDate(plan[0].date) };
    }
    if (today > last) {
      const missed = plan.find(d => !days[d.date]);
      return missed ? { day: missed, label: 'Можна надолужити' } : { day: null };
    }
    const now = plan.find(d => d.date === today);
    return now ? { day: now, label: 'Сьогодні' } : { day: plan.find(d => d.date > today), label: 'Далі за планом' };
  }

  function hero() {
    const { day, label } = pick(), days = App.days();
    if (!day) return '<h1>Усі 14 днів виконано!</h1><p>Тепер можна грати в що завгодно.</p><p><a class="btn go" href="games.html?mode=test&amp;set=all">Перевірка за всі юніти</a></p>';
    const done = !!days[day.date];
    return `<p class="when"><b>${label}.</b> ${App.longDate(day.date)}</p>
      <h1>${esc(day.title)}</h1>
      ${App.dayParts(data, day, 'task')}
      ${done && App.dayReady(data, day) ? '<p><b>День зараховано ✓</b></p>' : `${done ? '' : App.dayRule(data, day)}<button type="button" class="${done ? '' : 'go'}" id="done" data-date="${day.date}" aria-pressed="${done}">${done ? 'Виконано ✓ Скасувати' : 'Заняття виконано'}</button>`}<div class="missing" id="missing" role="status"></div>`;
  }

  // Наліпка дня на екрані: відкрита або силует і список того, що лишилося
  function prize() {
    const { day } = pick();
    if (!day) return '';
    if (App.hasSticker(data, day)) return `<div class="prize">${App.stickerButton(day)}<div><b>Твоя наліпка! Натисни на неї.</b>${App.line(day.sticker[1], day.sticker[2])}</div></div>`;
    const needs = App.dayNeeds(data, day), left = needs.filter(n => !n.ok);
    const text = needs.length && needs.every(n => n.quest)
      ? `<b>Наліпка за пройдену гру</b><p>Дійди до кінця, помилки не заважають.</p><ul>${left.map(n => `<li><a href="${esc(n.href)}">${esc(n.name)}</a></li>`).join('')}</ul>`
      : needs.length
      ? `<b>Наліпка за всі вправи без помилок</b><p>Готово ${needs.length - left.length} з ${needs.length}. Лишилося:</p><ul>${left.map(n => `<li><a href="${esc(n.href)}">${esc(n.name)}</a></li>`).join('')}</ul>`
      : '<b>Наліпка за відпочинок</b><p>Натисни «Заняття виконано».</p>';
    return `<div class="prize">${App.stickerShut(day)}<div>${text}</div></div>`;
  }
  function album() {
    const n = plan.filter(d => App.hasSticker(data, d)).length;
    return `<h2>Колекція наліпок</h2>
      <p>Зроби всі вправи дня без помилок, і наліпка відкриється. Помилився – спробуй ще раз. ${n === plan.length ? 'Усю колекцію зібрано!' : `Зібрано ${n} з ${plan.length}.`}</p>
      ${n ? '<p><b>Натисни на наліпку, і вона оживе.</b></p>' : ''}
      <p>${App.shareButton()}</p>
      <div class="album">${plan.map(d => App.hasSticker(data, d)
    ? App.stickerButton(d, `<span lang="en">${esc(d.sticker[1])}</span>`)
    : `<a href="plan.html#day-${d.date}" aria-label="Наліпка за ${App.shortDate(d.date)}, ще закрита">${App.stickerShut(d)}<span>${App.shortDate(d.date)}</span></a>`).join('')}</div>`;
  }

  function progress() {
    const days = App.days();
    const words = data.words.flatMap(t => t.words), k = words.filter(w => App.isKnown(w[0])).length;
    const n = plan.filter(d => days[d.date]).length, test = store.get('en-tests', []).slice(-1)[0];
    const stars = App.allStars(), fast = store.get('en-fast', 0);
    return `<h2>Гірлянда канікул</h2>
      <p>Кожен зарахований день засвічує лампочку. Горить ${n} з ${plan.length}.</p>
      <div class="lights">${plan.map(d => `<a href="plan.html#day-${d.date}" class="light${days[d.date] ? ' on' : ''}${d.date === today ? ' now' : ''}"${d.date === today ? ' aria-current="date"' : ''} aria-label="${App.shortDate(d.date)}${days[d.date] ? ', виконано' : ''}">${App.dayOfMonth(d.date)}</a>`).join('')}</div>
      <p class="count">${App.plural(stars, 'Зібрана', 'Зібрано', 'Зібрано')} <b>${stars}</b> ${App.plural(stars, 'зірка', 'зірки', 'зірок')}<span class="stars" aria-hidden="true"> <i class="on">★</i></span></p>
      <p>За вправу дають від 1 до 3 зірок: без помилок – три, хоча б 7 правильних із 10 – дві. Повтори вправу, щоб здобути більше.</p>
      ${fast ? `<p>Рекорд «Швидкої хвилинки»: <b>${fast}</b> ${App.plural(fast, 'слово', 'слова', 'слів')}.</p>` : ''}
      <p class="count">Вивчено <b>${k}</b> з ${words.length} слів</p>
      <div class="bar" aria-hidden="true"><i style="width:${k / words.length * 100}%"></i></div>
      <p>Слово вивчене, коли «Картки», «Вікторину», «Пари» і «Склади слово» зроблено з ним без помилок.</p>
      ${test ? `<p>Остання перевірка: ${test.ok} з ${test.total}. <a href="games.html?mode=results">Усі результати</a></p>` : ''}`;
  }

  function schedule() {
    const days = App.days();
    return `<h2>План</h2>
      <ol class="plan">${plan.map(d => `<li><a href="plan.html#day-${d.date}"${d.date === today ? ' aria-current="date"' : ''}><span>${App.shortDate(d.date)}</span><b>${esc(d.title)}</b><span class="state">${days[d.date] ? '<span aria-hidden="true">✓</span><span class="vh">виконано</span>' : d.date === today ? 'сьогодні' : ''}</span></a></li>`).join('')}</ol>`;
  }

  main.innerHTML = `<section class="sun"><div class="wrap" id="hero"></div><div class="wrap" id="prize" role="status"></div></section>
    <section class="soft"><div class="wrap" id="album"></div></section>
    <section><div class="wrap" id="progress"></div></section>
    <section class="soft"><div class="wrap" id="plan"></div></section>`;

  const draw = () => {
    document.getElementById('hero').innerHTML = hero();
    document.getElementById('prize').innerHTML = prize();
    document.getElementById('album').innerHTML = album();
    document.getElementById('progress').innerHTML = progress();
    document.getElementById('plan').innerHTML = schedule();
  };
  const fresh = App.earnStickers(data);
  draw();
  if (fresh.length) App.showSticker(fresh[0], true);
  document.getElementById('hero').addEventListener('click', e => {
    const b = e.target.closest('#done');
    if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    const day = plan.find(d => d.date === b.dataset.date), had = App.hasSticker(data, day);
    const missing = on && App.dayMissing(data, day);
    if (missing) { document.getElementById('missing').innerHTML = missing; return; }
    App.setDay(day.date, on);
    draw();
    const again = document.getElementById('done');
    if (again) again.focus();
    if (!had && App.hasSticker(data, day)) App.showSticker(day, true); // день без вправ на перевірку
  });
});
