/* Спільне для всіх сторінок: сховище, тема, озвучення, завантаження даних, меню. */
(function () {
  'use strict';
  const App = window.App = {};

  // ---- Пробний день: index.html?trial=2026-12-26. Діє в цій вкладці до натискання «Завершити».
  // Прогрес пишеться під іншими ключами, тому справжній не змінюється.
  let trial = null;
  const clearTrial = () => {
    try {
      sessionStorage.removeItem('en-trial');
      Object.keys(localStorage).filter(k => k.startsWith('trial-')).forEach(k => localStorage.removeItem(k));
    } catch (e) { /* сховище недоступне */ }
  };
  const asked = new URLSearchParams(location.search).get('trial');
  if (/^\d{4}-\d\d-\d\d$/.test(asked || '')) trial = asked;
  try {
    if (trial && sessionStorage.getItem('en-trial') !== trial) { clearTrial(); sessionStorage.setItem('en-trial', trial); }
    trial = trial || sessionStorage.getItem('en-trial');
  } catch (e) { /* сховище недоступне: режим діє лише на цій сторінці */ }
  const keyName = key => trial ? 'trial-' + key : key;

  // ---- Сховище. Якщо localStorage недоступний, значення живуть до закриття сторінки.
  const memory = {};
  const store = App.store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(keyName(key));
        if (raw !== null) return JSON.parse(raw) ?? fallback;
      } catch (e) { /* недоступне або пошкоджене */ }
      return key in memory ? memory[key] : fallback;
    },
    set(key, value) {
      memory[key] = value;
      try { localStorage.setItem(keyName(key), JSON.stringify(value)); } catch (e) { /* без збереження */ }
    }
  };

  // ---- Тема. Скрипт стоїть у <head>, тому сторінка не блимає.
  const root = document.documentElement;
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  const applyTheme = () => { root.dataset.theme = store.get('en-theme', null) || (systemDark.matches ? 'dark' : 'light'); };
  applyTheme();
  if (systemDark.addEventListener) systemDark.addEventListener('change', applyTheme);

  // ---- Дрібні помічники
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  const esc = App.esc = s => String(s).replace(/[&<>"]/g, c => ESC[c]);
  // Текст, у якому «-s» чи «-ed» не розривається між рядками
  App.nb = s => esc(s).replace(/(^|\s)(-[a-z]+)/g, '$1<span class="nb">$2</span>');
  // Відповідь оцінено: спершу чітко «правильно» чи «неправильно», потім пояснення (html). ok = 'look' – жовта картка: відповідь показав сайт
  App.verdict = (ok, html, title = ok ? '✓ Правильно!' : '✗ Неправильно') => `<div class="q-verdict ${ok === 'look' ? ok : ok ? 'yes' : 'no'}"><b>${title}</b><div>${html}</div></div>`;
  App.shuffle = list => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  App.param = name => new URLSearchParams(location.search).get(name);
  App.plural = (n, one, few, many) => {
    const d = n % 10, h = n % 100;
    return d === 1 && h !== 11 ? one : d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
  };

  // ---- Дати
  const MONTHS = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  const WEEKDAYS = ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'п’ятниця', 'субота'];
  const parts = iso => iso.split('-').map(Number);
  App.shortDate = iso => { const [, m, d] = parts(iso); return `${d} ${MONTHS[m - 1]}`; };
  App.longDate = iso => {
    const [y, m, d] = parts(iso);
    const w = WEEKDAYS[new Date(y, m - 1, d).getDay()];
    return `${w[0].toUpperCase()}${w.slice(1)}, ${App.shortDate(iso)}`;
  };
  App.dayOfMonth = iso => parts(iso)[2];
  App.today = () => {
    const forced = App.param('date'); // ?date=2026-12-30 – подивитися інший день
    if (/^\d{4}-\d\d-\d\d$/.test(forced || '')) return forced;
    if (trial) return trial;
    const n = new Date(), two = x => String(x).padStart(2, '0');
    return `${n.getFullYear()}-${two(n.getMonth() + 1)}-${two(n.getDate())}`;
  };

  // ---- Повідомлення внизу екрана
  let toastTimer;
  const toast = App.toast = text => {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.setAttribute('role', 'status');
      document.body.append(el);
    }
    el.textContent = text;
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('on'), 4500);
  };

  // ---- Озвучення
  const synth = window.speechSynthesis;
  let playing = 0, warned = false;
  App.spoken = s => s
    .replace(/\bPE\b/g, 'P. E.')
    .replace(/[«»“”]/g, '')
    .replace(/[А-Яа-яІіЇїЄєҐґ’]*[А-Яа-яІіЇїЄєҐґ]+/g, ', ')
    .replace(/_{2,}|…/g, ', ')
    .trim();
  const noVoice = () => {
    if (!warned) toast('На цьому пристрої немає англійського голосу. Його можна додати в налаштуваннях мовлення.');
    warned = true;
  };
  App.stop = () => { playing++; try { synth.cancel(); } catch (e) { /* немає озвучення */ } };
  // text: рядок або список рядків; onLine(i) – почався рядок i, onLine(-1) – кінець.
  App.say = (text, onLine) => {
    App.stop();
    const run = playing, list = [].concat(text), tell = i => { if (onLine && run === playing) onLine(i); };
    if (!synth || !window.SpeechSynthesisUtterance) { noVoice(); tell(-1); return; }
    const voices = synth.getVoices();
    const english = voices.filter(v => /^en/i.test(v.lang));
    if (voices.length && !english.length) noVoice();
    const voice = english.find(v => /^en[-_]GB/i.test(v.lang)) || english[0]; // британський, інакше будь-який англійський
    App.queue = list.map((line, i) => { // посилання тримаємо, щоб Chrome не втратив подію end
      const u = new SpeechSynthesisUtterance(App.spoken(line));
      u.lang = 'en-GB';
      u.rate = 0.85;
      if (voice) u.voice = voice;
      u.onstart = () => tell(i);
      u.onend = u.onerror = () => { if (i === list.length - 1) tell(-1); };
      synth.speak(u);
      return u;
    });
  };
  if (synth) synth.getVoices(); // голоси завантажуються не одразу
  window.addEventListener('pagehide', App.stop);

  // Рядок «англійською + переклад», який озвучується натисканням
  App.line = (en, uk, who) =>
    `<button type="button" class="ln" data-s="${esc(en)}"><span class="ln-en">${who ? `<b class="who">${esc(who)}</b> ` : ''}<span lang="en">${esc(en)}</span></span>${uk ? `<span class="tr">${esc(uk)}</span>` : ''}</button>`;

  // Українське пояснення, у якому англійські слова теж озвучуються
  const NOT_WORDS = new Set(['sh', 'ch', 's', 'x', 'o', 'y', 'es', 'ies']);
  App.mixed = text => esc(text).replace(/&\w+;|(-?)([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ’]*(?: [A-Za-zÀ-ÿ’]+)*(?:…\?|[?!])?)/g, (all, dash, word) =>
    dash ? `<span class="nb">${all}</span>` : !word || NOT_WORDS.has(word) ? all : `<button type="button" class="en" lang="en" data-s="${word}">${word}</button>`);

  // Картинка слова: емодзі або файл img/….svg
  App.icon = p => /\.svg$/.test(p) ? `<img src="${esc(p)}" alt="">` : esc(p);
  // Таблиця часів «? + –». Параметри беруться з поля map правила:
  // red – частини на зразок does.yes, які треба виділити червоним; yellow – жовтим (друге правило);
  // word – [що написати, що вимовити] замість happy;
  // unlearned – часи, яких із цим словом ще не вчили;
  // ask – питальні слова: word – слово, end – кінець питання, answer – відповідь замість happy,
  //   after – продовження відповіді: I play at school;
  // often – слова частоти, що стають перед дієсловом у колонці «+».
  const oneTable = (map, { red, yellow = [], word = ['happy', 'happy'], unlearned = [] }, { ask: asking, often } = {}) => {
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const joined = s => !asking && s.length < 9 ? s.replace(/ /g, '&nbsp;') : s;
    const put = (s, w) => s.replace('happy', w).replace(/ \?/, '?');
    const inAsk = asking && 'end' in asking ? [asking.end, asking.end] : word, inAnswer = asking && asking.answer ? [asking.answer, asking.answer] : word;
    // У таблиці без happy кінець питання просто дописуємо: play? → play with?
    const closed = s => asking && asking.end && !s.includes('happy') ? s.replace('?', ` ${asking.end}?`) : s;
    const tail = asking && asking.after ? ' ' + asking.after : '', tailCell = tail && '<br>' + asking.after;
    const cell = (html, text, on, edge) => `<td class="${on}${edge ? ' edge' : ''}"><button type="button" lang="en" data-s="${esc(text)}">${html}</button></td>`;
    const line = l => {
      const on = part => red.includes(`${l.id}.${part}`) ? 'red' : yellow.includes(`${l.id}.${part}`) ? 'yellow' : '';
      const all = make => l.who.map(make).join(' ');
      const verb = asking ? l.ask[0].toLowerCase() : l.ask[0];
      const ask = all(w => put(`${asking ? asking.word + ' ' : ''}${verb} ${w} ${closed(l.ask[1])}`, inAsk[1]));
      const said = often ? l.yes[0].replace(/(\S+)$/, often + ' $1') : l.yes[0]; // will play → will always play
      const yes = all(w => put(`${cap(w)} ${said}${tail}.`, inAnswer[1])), no = all(w => put(`${cap(w)} ${l.no[0]}${tail}.`, inAnswer[1]));
      const who = l.who.join('<br>'), Who = l.who.map(cap).join('<br>');
      const show = (s, w) => put(s.replace(/ (?!not)/g, '<br>'), joined(w)).replace('<br>?', '?');
      return `<tr>${asking ? cell(asking.word.replace(' ', '<br>'), ask, on('ask'), true) : ''}${cell(verb, ask, on('ask'), !asking)}${cell(who, ask, on('ask'))}${cell(show(closed(l.ask[1]), inAsk[0]), ask, on('ask'))}${cell(Who, yes, on('yes'), true)}${often ? cell(said.replace(/ \S+$/, '').replace(/ /g, '<br>'), yes, on('yes')) + cell(l.yes[0].split(' ').pop(), yes, on('yes')) : cell(show(l.yes[0], inAnswer[0]) + tailCell, yes, on('yes'))}${cell(Who, no, on('no'), true)}${cell(show(l.no[0], inAnswer[0]) + tailCell, no, on('no'))}</tr>`;
    };
    const wide = asking ? 4 : 3, plus = often ? 3 : 2;
    return `<table class="map${asking || often ? " asking" : ""}"><thead><tr><th colspan="${wide}" scope="colgroup" aria-label="Питання">?</th><th colspan="${plus}" scope="colgroup" aria-label="Так">+</th><th colspan="2" scope="colgroup" aria-label="Ні">–</th></tr></thead>
      ${map.times.map(t => `<tbody class="${t.color}"><tr><th colspan="${wide + plus + 2}" scope="rowgroup">${esc(t.name)}${t.learned && !unlearned.includes(t.color) ? '' : ' <span>ще не вчили</span>'}</th></tr>${t.lines.map(line).join('')}</tbody>`).join('')}</table>`;
  };
  // Якщо питальних слів чи слів частоти кілька, їх перемикають кнопки
  App.timeTable = (map, m) => {
    const asks = m.often ? m.often.map(w => ({ often: w })) : (m.ask || []).map(a => ({ ask: a }));
    if (asks.length < 2) return oneTable(map, m, asks[0]);
    return `<div class="asks"><div class="verbs" role="group" aria-label="Слово"><b class="tip"><span aria-hidden="true">👆</span> Натисни інше слово</b>${asks.map((a, i) => `<button type="button" lang="en" data-ask="${i}" aria-pressed="${!i}">${esc(a.often || a.ask.word)}</button>`).join('')}</div>${asks.map((a, i) => `<div class="ask"${i ? ' hidden' : ''}>${oneTable(map, m, a)}</div>`).join('')}</div>`;
  };
  // Слова на y (поле compare правила: [["play", "plays"], ["study", "studies"]]): усе вирішує буква перед y
  App.yRule = rule => !rule.compare ? '' : `<div class="y-rule"><p><b>Слово закінчується на y? Дивись на букву перед y.</b></p>${rule.compare.map(([word, form]) => {
    const c = word.slice(-2, -1), vowel = /[aeiou]/.test(c), stem = vowel ? word : word.slice(0, -1), end = form.slice(stem.length);
    return `<button type="button" data-s="${esc(word)}, ${esc(form)}"><span class="y-word" lang="en">${esc(word.slice(0, -2))}<mark>${c}</mark>y → ${esc(stem)}<b>${end}</b></span><span><b>${c}</b> – ${vowel ? 'голосна' : 'приголосна'}: ${vowel ? 'y лишається, додаємо' : 'замість y пишемо'} <span class="nb">-${end}</span></span></button>`;
  }).join('')}<p>Голосні: <span class="nb">a, e, i, o, u</span>. Решта приголосні.</p></div>`;
  App.ruleMaps = (data, rule) => (rule.map || []).map(m =>
    `<div class="where"><p><b class="red-key">Де це в таблиці.</b> ${App.mixed(m.note)}</p>${App.timeTable(data.tables.maps.find(x => x.id === m.table), m)}</div>`).join('');

  App.wordRow = w =>
    `<button type="button" class="word" data-s="${esc(w[0])}"><span class="emo" aria-hidden="true">${App.icon(w[3])}</span><span><b lang="en">${esc(w[0])}</b><span class="ipa">/${esc(w[1])}/</span></span><span class="tr">${esc(w[2])}</span></button>`;

  // Посилання: зовнішні відкриваються в новій вкладці
  App.link = (href, text, cls) => {
    const out = /^https?:/.test(href);
    return `<a${cls ? ` class="${cls}"` : ''} href="${esc(href)}"${out ? ' target="_blank" rel="noopener"' : ''}>${App.nb(text)}${out ? '<span aria-hidden="true"> ↗</span><span class="vh"> (нова вкладка)</span>' : ''}</a>`;
  };
  // Відео з YouTube програється під своєю назвою. Програвач завантажується лише після натискання.
  // З диска (file://) YouTube вбудовані відео не показує, тому там лишається посилання.
  App.video = (url, title) => {
    const id = (/^https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})/.exec(url) || [])[1];
    return id && location.protocol !== 'file:' ? `<button type="button" class="watch" data-video="${id}" aria-expanded="false">${esc(title)}</button>` : App.link(url, '▶ ' + title);
  };
  const toggleVideo = b => {
    const open = b.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.player').forEach(p => p.remove()); // грає лише одне відео
    document.querySelectorAll('[data-video]').forEach(x => x.setAttribute('aria-expanded', x === b && !open));
    if (open) return;
    App.stop();
    const id = b.dataset.video;
    b.insertAdjacentHTML('afterend', `<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&amp;rel=0&amp;playsinline=1" title="${esc(b.textContent)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>${App.link('https://www.youtube.com/watch?v=' + id, 'Не грає? Відкрити на YouTube')}</div>`);
    b.scrollIntoView({ block: 'nearest' });
  };
  App.films = (films, ids) => `<ul class="ext">${films.map((f, i) =>
    `<li${ids ? ` id="film-${i + 1}"` : ''}>${App.video(f.url, f.title)}<p>${f.compilation ? 'Це збірка, досить першої історії. ' : ''}${App.mixed(f.task)}</p></li>`).join('')}</ul>`;
  App.gameLinks = games => [[true, 'Від учительки'], [false, 'Інші']].map(([teacher, title]) => {
    const list = games.filter(g => !!g.teacher === teacher);
    return list.length ? `<h4>${title}</h4><ul class="ext">${list.map(g => `<li>${App.link(g.url, g.title)}</li>`).join('')}</ul>` : '';
  }).join('');

  App.MODES = [['cards', 'Картки'], ['quiz', 'Вікторина'], ['pairs', 'Пари'], ['build', 'Склади слово'], ['gram', 'Граматика'], ['sent', 'Склади речення'], ['read', 'Питання до історії'], ['test', 'Перевірка'], ['fast', 'Швидка хвилинка']];
  App.gameButtons = set => `<div class="tabs">${App.MODES.map(m =>
    `<a class="btn" href="games.html?mode=${m[0]}&amp;set=${set}">${m[1]}</a>`).join('')}</div>`;

  // ---- Прогрес: дні, вивчені слова, помилки
  App.days = () => store.get('en-days', {});
  App.setDay = (date, on) => {
    const days = App.days();
    if (on) days[date] = true; else delete days[date];
    store.set('en-days', days);
  };
  // Найкращий результат кожної вправи, en-best: { 'quiz:u1': { ok, total } }. З нього рахуються зірки, тому відняти їх не можна.
  App.best = () => store.get('en-best', {});
  App.stars = b => !b ? 0 : b.ok >= b.total ? 3 : b.ok >= b.total * 0.7 ? 2 : 1;
  App.allStars = () => Object.values(App.best()).reduce((sum, b) => sum + App.stars(b), 0);
  App.starRow = n => `<span class="stars" role="img" aria-label="Зірок: ${n} з 3">${[1, 2, 3].map(i => `<i${i <= n ? ' class="on"' : ''}>★</i>`).join('')}</span>`;
  // Ключ вправи в en-best за її адресою; для інших посилань – порожньо
  App.gameKey = href => {
    const p = new URLSearchParams(/^games\.html\?/.test(href) ? href.split('?')[1] : ''), mode = p.get('mode');
    return !mode || mode === 'results' || mode === 'fast' ? '' : `${mode}:${p.get('rule') || p.get('set')}`;
  };
  // Найкращий результат вправи дня. Граматика, речення, історія та перевірка охоплюють увесь юніт, тому та сама гра,
  // відкрита з будь-яким набором цього юніта ('sent:u1', 'sent:subjects,school'), теж рахується: у ній є всі його правила.
  const UNIT_MODES = ['gram', 'sent', 'read', 'test'], isRule = what => /^\d+-\d/.test(what);
  const unitsOf = what => [...new Set(what.split(',').flatMap(p =>
    p === 'all' ? App.data.lessons.map(l => l.unit)
      : /^u?\d/.test(p) ? parseInt(p.replace('u', ''), 10)
        : (App.data.words.find(t => t.id === p) || {}).unit))].sort().join();
  App.bestOf = key => {
    const all = App.best(), [mode, what] = key.split(':'), part = r => r.ok / r.total;
    const same = k => {
      const [m, w = ''] = k.split(':');
      return m === mode && UNIT_MODES.includes(m) && !isRule(w) && unitsOf(w) === unitsOf(what);
    };
    return Object.keys(all).filter(k => k === key || same(k)).map(k => all[k]).sort((a, b) => part(b) - part(a))[0];
  };
  App.linkStars = href => { const key = App.gameKey(href); return key && App.starRow(App.stars(App.bestOf(key))); };

  // Слово вивчене, коли кожну з цих вправ зроблено з ним без помилки. en-skill: { слово: { cards: true, … } }
  App.WORD_MODES = ['cards', 'quiz', 'pairs', 'build'];
  App.hasSkill = (word, how) => !!(store.get('en-skill', {})[word] || {})[how];
  App.isKnown = word => App.WORD_MODES.every(m => App.hasSkill(word, m));
  App.mark = (kind, key, right, how) => { // kind: 'w' – слово, 'g' – граматика; how – вправа для слова
    const wrong = store.get('en-mistakes', {}), id = kind + ':' + key;
    if (right) delete wrong[id]; else wrong[id] = true;
    store.set('en-mistakes', wrong);
    if (kind === 'w') {
      const skill = store.get('en-skill', {}), own = skill[key] || {};
      if (right) own[how] = true; else delete own[how];
      skill[key] = own;
      store.set('en-skill', skill);
    }
  };
  // Слова набору: all, u1, food або кілька через кому
  App.wordsOf = (data, set) => {
    const parts = set.split(',');
    return data.words.filter(t => parts.includes('all') || parts.includes('u' + t.unit) || parts.includes(t.id)).flatMap(t => t.words);
  };
  // Зірки за вправу зі словами – найменше з тем набору. Гра з кількома темами чи з усім юнітом рахується кожній її темі,
  // тому нова тема в дні плану не скасовує зірок, здобутих за решту
  App.wordStars = (data, set, m) => {
    if (App.wordsOf(data, set).every(w => App.hasSkill(w[0], m))) return 3;
    const played = Object.entries(App.best()).filter(([k]) => k.startsWith(m + ':')).map(([k, b]) => [k.slice(m.length + 1).split(','), App.stars(b)]);
    const of = (...ids) => Math.max(0, ...played.filter(([list]) => ids.some(id => list.includes(id))).map(([, n]) => n));
    return Math.min(...set.split(',').map(id => of(id, 'u' + (data.words.find(t => t.id === id) || {}).unit)));
  };
  // Запис «вивчено X з Y» з лічильником і зірками кожної вправи
  App.learned = (data, set, title) => {
    const words = App.wordsOf(data, set), all = words.length, known = words.filter(w => App.isKnown(w[0])).length;
    return `<div class="learn"><p><b>${title}: вивчено ${known} з ${all}${known === all ? ' ✓' : ''}.</b> ${known === all ? 'Чудово!' : title === 'Повторення' ? 'Вивчені слова вже зараховано. У вправах спершу будуть ті, що лишилися.' : 'Слово вивчене, коли всі чотири вправи зроблено з ним без помилок.'}</p>
      <div class="tabs">${App.WORD_MODES.map(m => {
        const n = words.filter(w => App.hasSkill(w[0], m)).length, name = App.MODES.find(x => x[0] === m)[1];
        return `<a class="btn${n === all ? ' full' : ''}" href="games.html?mode=${m}&amp;set=${set}"><span>${name}</span><span class="num">${n === all ? '✓ ' : ''}${n} з ${all}</span>${App.starRow(App.wordStars(data, set, m))}</a>`;
      }).join('')}</div></div>`;
  };
  // День плану: слова, граматика, решта; відео за бажанням. cls – клас для пунктів списку
  App.dayParts = (data, day, cls) => {
    const list = tasks => `<ul class="tasks">${tasks.map(t => `<li>${t.href ? App.link(t.href, t.text, cls).replace(/<\/a>$/, App.linkStars(t.href) + '</a>') : `<span class="${cls}">${esc(t.text)}</span>`}</li>`).join('')}</ul>`;
    const parts = [
      day.words && ['Слова', App.learned(data, day.words, /^(all|u\d)/.test(day.words) ? 'Повторення' : 'Слова дня')],
      day.grammar && ['Граматика', list(day.grammar)],
      day.tasks && ['Інші вправи', list(day.tasks)],
      day.check && ['Перевірка', '<p>Для наліпки не потрібна.</p>' + list(day.check)]
    ].filter(Boolean);
    return parts.map(([name, html], i) => (parts.length > 1 ? `<h3 class="part">${i + 1}. ${name}</h3>` : '') + html).join('') + dayFilm(data, day);
  };
  function dayFilm(data, day) {
    if (!day.film) return '';
    if (day.film === 'choice') return `<details class="film"><summary>Відео за бажанням: вибрати мультфільм або пісню</summary>${App.films(data.links.flatMap(l => l.films))}</details>`;
    const f = data.links.find(l => l.unit === day.film.unit).films[day.film.n - 1];
    return `<div class="film"><b>Відео за бажанням</b> ${App.video(f.url, f.title)}<p>${App.mixed(day.film.task || f.task)}</p></div>`;
  }
  App.ruleLink = (data, id) => {
    const [u, n] = id.split('-').map(Number);
    const rule = data.lessons.find(l => l.unit === u).rules[n - 1];
    return `<a href="unit.html?u=${u}#rule-${n}">Unit ${u}: ${App.nb(rule.title)}</a>`;
  };

  // ---- Дані: JSON-файли, а при відкритті з диска – їх копія data/bundle.js
  const FILES = ['lessons', 'words', 'grammar', 'plan', 'links', 'tables', 'sentences'];
  const fromBundle = () => new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = 'data/bundle.js';
    s.onload = () => ok(window.SITE_DATA);
    s.onerror = fail;
    document.head.append(s);
  });
  const fromJson = () => Promise.all(FILES.map(f => fetch(`data/${f}.json`, { cache: 'no-cache' }).then(r => {
    if (!r.ok) throw new Error(f);
    return r.json();
  }))).then(all => Object.fromEntries(FILES.map((f, i) => [f, all[i]])));

  function header(data) {
    const page = document.body.dataset.page, unit = App.unit;
    const item = (href, text, on) => `<a href="${href}"${on ? ' aria-current="page"' : ''}>${text}</a>`;
    document.getElementById('top').innerHTML = `<nav class="wrap" aria-label="Головне меню">
      <div class="nav-main">${[['index', 'Головна'], ['games', 'Ігри'], ['tables', 'Таблиці'], ['plan', 'План'], ['links', 'Посилання']].map(p => item(p[0] + '.html', p[1], page === p[0])).join('')}</div>
      <div class="nav-units">${data.lessons.map(l => item('unit.html?u=' + l.unit, 'Unit ' + l.unit, unit === l.unit)).join('')}</div>
      </nav>`;
    if (trial) {
      document.getElementById('top').insertAdjacentHTML('afterbegin', `<div class="wrap trial"><span><b>Пробний день, ${App.shortDate(trial)}.</b> Справжній прогрес не зміниться.</span><button type="button" id="trial-end">Завершити</button></div>`);
      document.getElementById('trial-end').onclick = () => { clearTrial(); location.href = 'index.html'; };
    }
    const foot = document.createElement('footer');
    foot.innerHTML = '<div class="wrap"><button type="button" id="theme"></button></div>';
    document.body.append(foot);
    const b = document.getElementById('theme');
    const label = () => { b.textContent = root.dataset.theme === 'dark' ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'; };
    label();
    b.onclick = () => { store.set('en-theme', root.dataset.theme === 'dark' ? 'light' : 'dark'); applyTheme(); label(); };
  }

  // Браузер може показати стару сторінку з пам’яті. Питаємо сервер, яка версія зараз (?v=… у HTML, див. tools/version.sh),
  // і один раз перезавантажуємось, якщо вона інша. Прогрес лежить у localStorage і не змінюється.
  const version = text => (/js\/core\.js\?v=(\w+)/.exec(text) || [])[1], mine = version(document.currentScript.src);
  if (mine && location.protocol !== 'file:') {
    fetch(location.pathname, { cache: 'no-cache' }).then(r => r.ok ? r.text() : '').then(html => {
      const now = version(html);
      if (!now || now === mine || sessionStorage.getItem('en-version') === now) return;
      sessionStorage.setItem('en-version', now); // не більше одного разу на версію
      location.reload();
    }).catch(() => { /* без інтернету чи сховища лишається те, що є */ });
  }

  // Сторінка викликає App.page(render), коли готова малювати
  App.page = render => {
    // Повернення кнопкою «Назад» має показати свіжий прогрес
    window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
    const main = document.getElementById('main');
    (location.protocol === 'file:' ? fromBundle() : fromJson().catch(fromBundle)).then(data => {
      App.data = data;
      render(data, main);
      header(data);
      const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }).catch(e => {
      console.error(e);
      main.innerHTML = '<div class="wrap"><h1>Не вдалося завантажити урок</h1><p>Перевірте інтернет і оновіть сторінку.</p></div>';
    });
  };

  // Перемикачі в таблицях блимають, доки ними жодного разу не скористалися
  if (!store.get('en-switched', false)) root.classList.add('try-switch');
  document.addEventListener('click', e => {
    if (e.target.closest('[data-rule], [data-verb], [data-ask]')) {
      store.set('en-switched', true);
      root.classList.remove('try-switch');
    }
    const b = e.target.closest('[data-s]');
    if (b) App.say(b.dataset.s);
    const v = e.target.closest('[data-video]');
    if (v) toggleVideo(v);
    const a = e.target.closest('[data-ask]');
    if (!a) return;
    const box = a.closest('.asks');
    box.querySelectorAll('[data-ask]').forEach(x => x.setAttribute('aria-pressed', x === a));
    box.querySelectorAll('.ask').forEach((t, i) => { t.hidden = i !== Number(a.dataset.ask); });
  });
})();
