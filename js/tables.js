App.page((data, main) => {
  const { esc, mixed, store } = App, { verbs, tables, why } = data.tables;
  const units = data.lessons.filter(l => tables.some(t => t.unit === l.unit));
  const usesVerb = t => /\{(v|s|ing|ed)\}/.test(JSON.stringify(t));
  // У таблицю з {ed} ідуть лише правильні дієслова: у них є п’ята форма
  const verbsFor = t => JSON.stringify(t).includes('{ed}') ? verbs.filter(v => v[4]) : verbs;
  const verb = list => list.find(v => v[0] === store.get('en-verb', '')) || list[0];

  // Клітинка з кирилицею – пояснення, решта – англійська, що озвучується
  const fill = (text, v) => text.replace(/\{v\}/g, v[0]).replace(/\{s\}/g, v[1]).replace(/\{ing\}/g, v[2]).replace(/\{ed\}/g, v[4]);
  const cell = (text, v, red) => {
    const en = fill(text, v);
    return /[а-яіїєґ]/i.test(en) ? `<th scope="row">${esc(en)}</th>` : `<td${red ? ' class="red"' : ''}><button type="button" lang="en" data-s="${esc(en)}">${esc(en)}</button></td>`;
  };
  // times – вигляд «? + –», як у головних таблицях; rows – звичайні рядки, де червоні колонка redColumn або рядки redRows
  const grid = (t, v) => {
    if (t.times) return App.timeTable(JSON.parse(fill(JSON.stringify(t), v)), { red: t.red, yellow: t.yellow });
    const isRed = (row, col) => col === t.redColumn || (t.redRows || []).includes(row);
    return `<table class="map plain${t.head[0] === '?' ? ' signs' : ''}"><thead><tr>${t.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
      <tbody class="${t.color || 'now'}">${t.rows.map((r, i) => `<tr>${r.map((c, n) => cell(c, v, isRed(i, n))).join('')}</tr>`).join('')}</tbody></table>`;
  };
  const draw = t => {
    const list = verbsFor(t), v = verb(list), pick = usesVerb(t);
    return `<h3>${esc(t.title)}</h3><p>${mixed(t.text)}</p>
      ${pick ? `<div class="verbs" role="group" aria-label="Дієслово"><b class="tip"><span aria-hidden="true">👆</span> Натисни інше дієслово, і речення зміняться</b>${list.map(x => `<button type="button" lang="en" data-verb="${x[0]}" aria-pressed="${x === v}">${x[0]}</button>`).join('')}</div><p>${esc(v[0])} – ${esc(v[3])}</p>` : ''}
      <p><b class="red-key">Правило${t.note2 ? ' 1' : ''}.</b> ${mixed(t.note)}</p>${t.note2 ? `<p><b class="yellow-key">Правило 2.</b> ${mixed(t.note2)}</p>` : ''}${why[v[0]] && JSON.stringify(t).includes('{s}') ? `<p><b class="yellow-key">Чому ${esc(v[1])}?</b> ${mixed(why[v[0]])}</p>` : ''}${grid(t, v)}`;
  };

  // Дві головні таблиці: кнопка правила показує його місце червоним
  const rules = id => data.lessons.flatMap(l => l.rules.flatMap(r => (r.map || []).filter(m => m.table === id).map(m => ({ unit: l.unit, title: r.title, ...m }))));
  const drawMap = (map, n) => {
    const list = [...rules(map.id), ...(map.extra || [])], m = list[n];
    return `<h3>${esc(map.title)}</h3>${m.word || m.ask ? '' : `<p>${mixed(map.text)}</p>`}
      <div class="verbs" role="group" aria-label="Правило"><b class="tip"><span aria-hidden="true">👆</span> Натисни інше правило, і червоне переїде</b>${list.map((r, i) => `<button type="button" data-rule="${i}" aria-pressed="${i === n}">${esc(r.title)}</button>`).join('')}</div>
      <p><b class="red-key">${m.unit ? `Unit ${m.unit}.` : 'Запитуємо.'}</b> ${mixed(m.note)}</p>${App.timeTable(map, m)}
      <p><button type="button" class="go" data-rule="${(n + 1) % list.length}" data-next>Наступне правило: ${esc(list[(n + 1) % list.length].title)}</button></p>`;
  };

  main.innerHTML = `<section class="sun"><div class="wrap"><h1>Таблиці</h1><p>Головна граматика Units ${units[0].unit}–${units[units.length - 1].unit} коротко. Натисни на клітинку, щоб почути її. Читай рядок уголос: питання, «так», «ні».</p>
    <nav class="tabs" aria-label="Розділи"><a class="btn" href="#times">Усі часи</a>${units.map(l => `<a class="btn" href="#unit-${l.unit}">Unit ${l.unit}</a>`).join('')}</nav></div></section>
    <section id="times"><div class="wrap"><h2>Усі часи</h2><p>Вибери правило, і його місце в таблиці стане червоним.</p>
      <div class="cols">${data.tables.maps.map(m => `<article id="m-${m.id}">${drawMap(m, 0)}</article>`).join('')}</div></div></section>
    ${units.map((l, i) => `<section id="unit-${l.unit}"${i % 2 ? '' : ' class="soft"'}><div class="wrap"><h2>Unit ${l.unit}. ${esc(l.name)}</h2>
      <div class="cols">${tables.filter(t => t.unit === l.unit).map(t => `<article id="t-${t.id}">${draw(t)}</article>`).join('')}</div>
      <p class="after"><a class="btn go" href="games.html?mode=gram&amp;set=u${l.unit}">Завдання з граматики</a></p></div></section>`).join('')}`;

  main.addEventListener('click', e => {
    const b = e.target.closest('[data-rule]');
    if (!b) return;
    const box = b.closest('article'), n = Number(b.dataset.rule);
    box.innerHTML = drawMap(data.tables.maps.find(m => 'm-' + m.id === box.id), n);
    box.querySelector(`[data-rule="${n}"]`).focus({ preventScroll: true });
    if ('next' in b.dataset) box.querySelector('.verbs').scrollIntoView();
  });

  // Нове дієслово змінює всі таблиці, де воно є
  main.addEventListener('click', e => {
    const b = e.target.closest('[data-verb]');
    if (!b) return;
    const id = b.closest('article').id;
    store.set('en-verb', b.dataset.verb);
    tables.filter(usesVerb).forEach(t => { document.getElementById('t-' + t.id).innerHTML = draw(t); });
    document.querySelector(`#${id} [data-verb="${b.dataset.verb}"]`).focus({ preventScroll: true });
  });
});
