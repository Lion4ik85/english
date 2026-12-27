App.page((data, main) => {
  const { esc, line, mixed, shuffle, store } = App;
  const L = data.lessons.find(l => l.unit === Number(App.param('u'))) || data.lessons[0], u = App.unit = L.unit;
  const topics = data.words.filter(t => t.unit === u), links = data.links.find(l => l.unit === u) || { games: [], films: [] };
  document.title = `Unit ${u}. ${L.name}. Англійська на канікулах`;

  const jump = [['rules', 'Правила'], ['words', 'Слова'], ['story', 'Історія'], ['dialogue', 'Діалог'], ['about', 'Скажи про себе'], ['sounds', 'Читаємо'], ['games', 'Ігри'], ['films', 'Мультфільм']];
  const i = data.lessons.indexOf(L), next = data.lessons[i + 1];

  main.innerHTML = `
  <section class="sun"><div class="wrap"><h1>Unit ${u}. ${esc(L.name)}</h1><p>Натисни на англійське слово чи речення, щоб почути його.</p>
    <nav class="tabs" aria-label="Розділи уроку">${jump.map(j => `<a class="btn" href="#${j[0]}">${j[1]}</a>`).join('')}</nav></div></section>

  <section id="rules"><div class="wrap"><h2>Правила</h2><div class="cols">${L.rules.map((r, n) => `<article id="rule-${n + 1}"><h3>${n + 1}. ${App.nb(r.title)}</h3>
    <p>${mixed(r.text)}</p>${App.yRule(r)}${r.hint ? `<p class="hint">${mixed(r.hint)}</p>` : ''}${r.examples.map(e => line(...e)).join('')}${App.ruleMaps(data, r)}
    <p class="after"><a class="btn go" href="games.html?mode=gram&amp;set=u${u}&amp;rule=${u}-${n + 1}&amp;start=1">Потренуватися</a> ${App.linkStars(`games.html?mode=gram&rule=${u}-${n + 1}`)}</p></article>`).join('')}</div>${data.tables.tables.some(t => t.unit === u) ? `<p class="after"><a class="btn" href="tables.html#unit-${u}">Те саме в таблицях</a></p>` : ''}</div></section>

  <section id="words" class="soft"><div class="wrap"><h2>Слова</h2><div class="cols">${topics.map(t => `<div><h3>${esc(t.topic)}</h3>${t.words.map(App.wordRow).join('')}
    <p class="after"><a class="btn" href="games.html?mode=cards&amp;set=${t.id}">Вчити з картками</a></p></div>`).join('')}</div></div></section>

  <section id="story"><div class="wrap narrow"><h2>Історія: <span lang="en">${esc(L.story.title)}</span></h2>
    <p><button type="button" class="go" data-play="story">Послухати всю</button></p>
    <div data-lines="story">${L.story.lines.map(e => line(...e)).join('')}</div>
    <h3>Питання до історії</h3><div id="quiz">${L.story.questions.map((q, n) => `<div class="q" data-q="${n}">${line(q.question)}
      <div class="opts">${shuffle(q.options).map(o => `<button type="button" lang="en">${esc(o)}</button>`).join('')}</div><div class="note" role="status"></div></div>`).join('')}</div></div></section>

  <section id="dialogue" class="soft"><div class="wrap narrow"><h2>Діалог: ${esc(L.dialogue.title)}</h2><p>Прочитайте в ролях, а потім поміняйтеся.</p>
    <p><button type="button" class="go" data-play="dialogue">Послухати весь</button></p>
    <div data-lines="dialogue">${L.dialogue.lines.map(e => line(e[1], e[2], e[0])).join('')}</div></div></section>

  <section id="about"><div class="wrap narrow"><h2>Скажи про себе</h2><p>Продовж кожне речення вголос.</p>${L.about.map(a => line(a)).join('')}</div></section>

  <section id="sounds" class="soft"><div class="wrap narrow"><h2>Читаємо</h2><p>${esc(L.sounds.text)}.</p>${L.sounds.words.map(e => line(...e)).join('')}</div></section>

  <section id="games"><div class="wrap"><h2>Ігри</h2>${App.gameButtons('u' + u)}${links.games.length ? `<h3>Ще ігри в інтернеті</h3>${App.gameLinks(links.games)}` : ''}</div></section>

  <section id="films" class="soft"><div class="wrap"><h2>Мультфільм</h2><p>Дивіться двічі: спершу просто так, потім із завданням.</p>${App.films(links.films, true)}</div></section>

  <section><div class="wrap">${next ? `<a class="btn go" href="unit.html?u=${next.unit}">Далі: Unit ${next.unit}. ${esc(next.name)}</a>` : '<a class="btn go" href="games.html?mode=test&amp;set=all">Перевірка за всі юніти</a>'}</div></section>
  <button type="button" id="tr"></button>`;

  // Переклад можна сховати на всій сторінці
  const tr = document.getElementById('tr');
  const translate = () => {
    const hidden = store.get('en-hide', false);
    document.body.classList.toggle('hide-tr', hidden);
    tr.textContent = hidden ? 'Показати переклад' : 'Сховати переклад';
  };
  tr.onclick = () => { store.set('en-hide', !store.get('en-hide', false)); translate(); };
  translate();

  // Послухати історію чи діалог повністю, з підсвіченням рядка
  let active = null;
  const reset = () => {
    if (!active) return;
    active.b.textContent = active.label;
    active.rows.forEach(r => r.classList.remove('now'));
    active = null;
  };
  main.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.s) return reset();
    if (!b.dataset.play) return;
    const same = active && active.b === b;
    reset();
    if (same) return App.stop();
    const rows = [...main.querySelectorAll(`[data-lines="${b.dataset.play}"] .ln`)];
    active = { b, rows, label: b.textContent };
    b.textContent = 'Зупинити';
    App.say(rows.map(r => r.dataset.s), n => {
      if (n < 0) return reset();
      rows.forEach((r, k) => r.classList.toggle('now', k === n));
    });
  });

  // Питання до історії
  document.getElementById('quiz').addEventListener('click', e => {
    const b = e.target.closest('.opts button');
    if (!b) return;
    const box = b.closest('.q'), q = L.story.questions[box.dataset.q], ok = b.textContent === q.options[0];
    box.querySelectorAll('.opts button').forEach(o => {
      o.disabled = true;
      if (o.textContent === q.options[0]) o.classList.add('good');
    });
    if (!ok) b.classList.add('bad');
    box.querySelector('.note').innerHTML = App.verdict(ok, `${ok ? '' : `<p>Правильно: <b lang="en">${esc(q.options[0])}</b></p>`}<p>В історії: ${mixed(q.answer)}</p>`);
  });
});
