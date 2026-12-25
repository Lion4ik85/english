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
      <button type="button" class="${done ? '' : 'go'}" id="done" data-date="${day.date}" aria-pressed="${done}">${done ? 'Виконано ✓ Скасувати' : 'Заняття виконано'}</button>`;
  }

  function progress() {
    const days = App.days();
    const words = data.words.flatMap(t => t.words), k = words.filter(w => App.isKnown(w[0])).length;
    const n = plan.filter(d => days[d.date]).length, test = store.get('en-tests', []).slice(-1)[0];
    return `<h2>Гірлянда канікул</h2>
      <p>Кожне виконане заняття засвічує лампочку. Горить ${n} з ${plan.length}.</p>
      <div class="lights">${plan.map(d => `<a href="plan.html#day-${d.date}" class="light${days[d.date] ? ' on' : ''}${d.date === today ? ' now' : ''}"${d.date === today ? ' aria-current="date"' : ''} aria-label="${App.shortDate(d.date)}${days[d.date] ? ', виконано' : ''}">${App.dayOfMonth(d.date)}</a>`).join('')}</div>
      <p class="count">Вивчено <b>${k}</b> з ${words.length} слів</p>
      <div class="bar" aria-hidden="true"><i style="width:${k / words.length * 100}%"></i></div>
      <p>Слово вивчене, коли «Картки», «Вікторину», «Пари» і «Склади слово» зроблено з ним без помилок.</p>
      ${test ? `<p>Остання перевірка: ${test.ok} з ${test.total}. <a href="games.html?mode=results">Усі результати</a></p>` : ''}`;
  }

  main.innerHTML = `<section class="sun"><div class="wrap" id="hero"></div></section>
    <section><div class="wrap" id="progress"></div></section>
    <section class="soft"><div class="wrap"><h2>Ігри</h2><p>Слова й правила з усіх юнітів.</p>${App.gameButtons('all')}</div></section>
    <section><div class="wrap"><h2>Уроки</h2><p>Правила, історії та діалоги. Підручник не потрібен.</p>
      <div class="units">${data.lessons.map(l => `<a class="unit" href="unit.html?u=${l.unit}"><span>Unit ${l.unit}</span><b>${esc(l.name)}</b></a>`).join('')}</div></div></section>`;

  const draw = () => {
    document.getElementById('hero').innerHTML = hero();
    document.getElementById('progress').innerHTML = progress();
  };
  draw();
  document.getElementById('hero').addEventListener('click', e => {
    const b = e.target.closest('#done');
    if (!b) return;
    App.setDay(b.dataset.date, b.getAttribute('aria-pressed') !== 'true');
    draw();
    const again = document.getElementById('done');
    if (again) again.focus();
  });
});
