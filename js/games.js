App.page((data, main) => {
  const { esc, store, say, mark, mixed, shuffle } = App;
  const allUnits = data.lessons.map(l => l.unit), allWords = data.words.flatMap(t => t.words);
  const lesson = u => data.lessons.find(l => l.unit === u), topics = [...data.words].sort((a, b) => a.unit - b.unit), topic = id => data.words.find(t => t.id === id);

  // ---- Що повторюємо. Набір – рядок: all, u1, food або кілька через кому (u1,u2).
  const sets = [['all', 'Усі юніти']];
  for (let i = 0; i + 1 < allUnits.length; i += 2) sets.push([`u${allUnits[i]},u${allUnits[i + 1]}`, `Units ${allUnits[i]}–${allUnits[i + 1]}`]);
  allUnits.forEach(u => sets.push(['u' + u, `Unit ${u}, усі слова`]));
  topics.forEach(t => sets.push([t.id, `Unit ${t.unit}: ${t.topic}`]));
  const partOk = p => p === 'all' || (/^u\d+$/.test(p) ? allUnits.includes(+p.slice(1)) : !!topic(p));
  const setOk = s => typeof s === 'string' && s !== '' && s.split(',').every(partOk);
  const setName = s => {
    const known = sets.find(x => x[0] === s);
    return known ? known[1] : s.split(',').map(p => topic(p) ? topic(p).topic : 'Unit ' + p.slice(1)).join(', ');
  };

  main.innerHTML = `<section class="sun"><div class="wrap"><h1>Ігри</h1>
    <label for="set">Що повторюємо</label><select id="set"></select>
    <div class="tabs" id="tabs">${App.MODES.map(m => `<button type="button" data-m="${m[0]}">${m[1]}</button>`).join('')}<button type="button" data-m="results">Мої результати</button></div>
    <p class="after"><a class="btn" href="quest.html">🐈 Пригоди Пікселя</a></p>
    <div id="stage" tabindex="-1" role="region" aria-label="Гра"></div></div></section>`;
  const $ = id => document.getElementById(id), S = $('stage'), select = $('set');
  select.innerHTML = sets.map(s => `<option value="${s[0]}">${esc(s[1])}</option>`).join('');

  let only = null; // вправи до окремих правил: games.html?mode=gram&set=u1&rule=1-1,1-2 (так само mode=sent і mode=test)
  let straight = App.param('start') === '1'; // з уроку: правило щойно прочитали, тому одразу до завдань
  let duel = null, played = []; // виклик друга з посилання; слова цієї гри, щоб кинути виклик
  let timer = 0; // відлік «Швидкої хвилинки»
  let mode = 'cards', q = [], n = 0, ok = 0, total = 0, wrong = [];
  const chosen = () => select.value.split(',');
  const units = () => chosen().includes('all') ? allUnits : [...new Set(chosen().map(p => topic(p) ? topic(p).unit : +p.slice(1)))];
  const pool = () => App.wordsOf(data, select.value);
  // Спершу слова, з якими цю вправу ще не зроблено
  const freshFirst = words => [...words.filter(w => !App.hasSkill(w[0], mode)), ...words.filter(w => App.hasSkill(w[0], mode))];

  // Картинка озвучує слово. quiet – мовчить до відповіді, щоб не підказувати
  const pic = (w, quiet) => w[3] ? `<button type="button" class="pic" ${quiet ? 'disabled' : `data-s="${esc(w[0])}"`} aria-label="Послухати слово">${App.icon(w[3])}</button>` : '';
  const ipa = w => `<button type="button" class="ipa ipa-say" data-s="${esc(w[0])}" aria-label="Послухати слово ${esc(w[0])}">/${esc(w[1])}/</button>`;
  // Слово звучить, щойно з’явилося. Браузер мовчить до першого натискання на сторінці,
  // тому після переходу за посиланням перше слово прозвучить від першого дотику.
  const announce = w => {
    const active = navigator.userActivation;
    if (!active || active.hasBeenActive) { say(w[0]); return; }
    const shown = S.firstElementChild;
    document.addEventListener('click', e => { if (shown.isConnected && !e.target.closest('[data-s]')) say(w[0]); }, { once: true });
  };
  const sayBig = en => `<button type="button" class="big say" lang="en" data-s="${esc(en)}">${esc(en)}</button>`;
  // Після помилки в граматиці додається ще одне речення на те саме правило (extra), у рахунок воно не йде
  const step = () => `<div class="step">${q[n].extra ? 'Ще одне речення на це правило' : `${q.slice(0, n + 1).filter(x => !x.extra).length} з ${total}`}</div>`;
  const unique = a => [...new Set(a)];
  const review = (words, rules) =>
    (words.length ? `<h3>Слова</h3>${words.map(App.wordRow).join('')}` : '') +
    (rules.length ? `<h3>Правила</h3><ul class="ext">${rules.map(r => `<li>${App.ruleLink(data, r)}</li>`).join('')}</ul>` : '');

  // Зірки за вправу й порівняння з власним рекордом
  const bestKey = () => `${mode}:${only || select.value}`;
  function reward(now) {
    const all = App.best(), was = all[bestKey()], part = r => r.ok / r.total, better = !was || part(now) > part(was);
    if (better) { all[bestKey()] = { ok: now.ok, total: now.total }; store.set('en-best', all); }
    const text = r => `${r.ok} з ${r.total}`;
    return `<div class="won">${App.starRow(App.stars(now))}</div>${was && mode !== 'cards' ? `<p>${better ? `<b>Новий рекорд!</b> Було ${text(was)}, стало ${text(now)}.` : part(now) === 1 ? 'Рекорд повторено!' : `Твій рекорд: ${text(was)}.`}</p>` : ''}${App.stars(all[bestKey()]) === 1 ? `<p>Щоб здобути 2 зірки, зроби без помилок хоча б <b>${Math.ceil(now.total * 0.7)}</b> з ${now.total}.</p>` : ''}<p>Усього зірок: <b>${App.allStars()}</b></p>`;
  }
  // ---- Виклик друга
  function versus({ ok: mine }) {
    const { vs } = duel, title = mine > vs ? 'Твоя перемога! 🏆' : mine === vs ? 'Нічия! 🤝' : 'Цього разу друг попереду.';
    return `<div class="duel"><p><b>${title}</b></p><p>Ти: <b>${mine}</b> Друг: <b>${vs}</b></p>${mine < vs ? '<p>Спробуй ще раз.</p>' : ''}</div>`;
  }
  function invite() {
    S.innerHTML = `<div class="big">Тобі виклик!</div><p>Гра «${App.MODES.find(m => m[0] === mode)[1]}». Результат друга: <b>${mode === 'fast' ? `${wordsText(duel.vs)} за хвилину` : `${duel.vs} з ${total}`}</b>. Слова в тебе будуть ті самі.</p>
      <div class="row"><button type="button" class="go" id="accept">Прийняти виклик</button></div>`;
    $('accept').onclick = () => { duel.on = true; GAMES[mode](); S.focus({ preventScroll: true }); S.scrollIntoView(); };
  }
  function end(message, result, extra = '') {
    const dare = result && result.ok && App.canDuel(mode);
    if (duel && result) extra = versus(result) + extra; // набір слів чужий, тому зірок за виклик немає
    else if (result && result.total) extra = reward(result);
    const list = review(unique(wrong.filter(x => x.w).map(x => x.w)), unique(wrong.filter(x => x.rule).map(x => x.rule)));
    S.innerHTML = `<div class="big">${message}</div>${extra}${list ? `<div class="review"><p>Варто повторити:</p>${list}</div>` : ''}${App.WORD_MODES.includes(mode) && !duel ? App.learned(data, select.value, 'Слова') : ''}<div class="row"><button type="button" class="go" id="again">Ще раз</button>${dare ? `<button type="button" id="dare">${duel ? 'Відповісти викликом' : 'Кинути виклик другові'}</button>` : ''}</div>`;
    if (dare) $('dare').onclick = () => App.sendDuel(allWords, { mode, set: select.value, vs: result.ok, words: played });
    $('again').onclick = () => start(true);
    S.focus({ preventScroll: true });
    S.scrollIntoView();
    App.celebrate(data);
  }
  const score = () => end(`${ok} з ${total}. ${ok === total ? 'Чудово!' : ok >= total * 0.7 ? 'Добре! Спробуй ще раз на максимум.' : mode === 'gram' || mode === 'sent' ? 'Повтори правило й спробуй ще.' : 'Повтори картки й спробуй ще.'}`, { ok, total });

  // Нові речення, порівну з кожного правила
  const allRules = unique(data.grammar.map(g => g.rule));
  const grammarTasks = count => {
    const ids = shuffle(only || allRules.filter(id => units().includes(+id.split('-')[0])));
    const each = Math.min(8, Math.ceil(count / ids.length));
    const lists = ids.map(id => App.makeTasks(data, id, each, undefined, Math.max(...units()))), mixed = [];
    for (let i = 0; i < each; i++) lists.forEach(l => { if (l[i]) mixed.push(l[i]); });
    const list = shuffle(mixed.slice(0, count));
    // Питання про слово-підказку – у половині завдань, де така підказка є
    const withClue = shuffle(list.filter(t => t.clue));
    withClue.slice(Math.ceil(withClue.length / 2)).forEach(t => { delete t.clue; });
    return list;
  };
  const sentences = () => units().flatMap(u => lesson(u).rules.flatMap((r, i) => {
    const id = `${u}-${i + 1}`;
    return only && !only.includes(id) ? [] : [...r.examples, ...data.sentences[id] || []].map(e => ({ en: e[0], uk: e[1], rule: r, id }));
  }))
    .filter(e => /^[A-Z][^.?!]*[.?!]$/.test(e.en) && e.en.split(' ').length > 3);

  const sentenceTasks = count => {
    const lists = shuffle(Object.values(shuffle(sentences()).reduce((all, e) => { (all[e.id] = all[e.id] || []).push(e); return all; }, {}))), mixed = [];
    for (let i = 0; mixed.length < count && lists.some(l => l[i]); i++) lists.forEach(l => { if (l[i]) mixed.push(l[i]); });
    return shuffle(mixed.slice(0, count));
  };

  const CARDS_MAX = 20;
  function start(focus) {
    App.stop();
    clearInterval(timer);
    n = 0; ok = 0; wrong = [];
    document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mode));
    if (!duel) store.set('en-ui', { set: select.value, mode });
    try { history.replaceState(null, '', duel ? `?${App.duelQuery(allWords, { ...duel, set: select.value })}` : `?mode=${mode}&set=${select.value}${only ? `&rule=${only}` : ''}`); } catch (e) { /* file:// */ }
    if (duel) q = shuffle(duel.words);
    else if (mode === 'gram') q = grammarTasks(12);
    else if (mode === 'read') q = units().flatMap(u => lesson(u).story.questions.map((x, i) => ({ ...x, story: lesson(u).story, first: i === 0 })));
    else if (mode === 'sent') q = sentenceTasks(8);
    else if (mode === 'test') q = shuffle([...grammarTasks(10), ...shuffle(pool()).slice(0, 10).map(w => ({ w }))]);
    else if (mode === 'cards') { // великий набір (повторення): лише ще не вивчені картки й не більше CARDS_MAX за раз
      const all = shuffle(pool()), fresh = all.filter(w => !App.hasSkill(w[0], 'cards'));
      q = all.length > CARDS_MAX ? (fresh.length ? fresh : all).slice(0, CARDS_MAX) : all;
    }
    else q = freshFirst(shuffle(pool())).slice(0, mode === 'pairs' ? 6 : 10);
    total = q.length;
    played = [...q];
    if (duel && !duel.on) invite(); else GAMES[mode]();
    if (focus) { S.focus({ preventScroll: true }); S.scrollIntoView(); }
  }
  const turn = game => { n++; game(); S.focus({ preventScroll: true }); };
  const nextButton = game => { const b = $('nx'); b.onclick = () => turn(game); b.focus(); };

  // ---- Картки
  function cards() {
    if (!q.length) return end(pool().every(w => App.hasSkill(w[0], 'cards')) ? 'Усі картки пройдено!' : 'Ці картки пройдено!', { ok: total, total });
    const w = q[0];
    S.innerHTML = `<div class="step">Залишилось: ${q.length}</div>${pic(w)}<div class="big" lang="en">${esc(w[0])}</div><div>${ipa(w)}</div>
      <div class="row"><button type="button" data-s="${esc(w[0])}">Послухати</button><button type="button" class="go" id="show">Показати переклад</button></div>`;
    announce(w);
    $('show').onclick = () => {
      $('show').parentNode.outerHTML = `<div class="big">${esc(w[2])}</div><div class="row"><button type="button" data-s="${esc(w[0])}">Послухати</button><button type="button" id="no">Ще повторю</button><button type="button" class="go" id="yes">Знаю</button></div>`;
      const move = known => {
        mark('w', w[0], known, 'cards');
        q.shift();
        if (!known) q.push(w);
        cards();
        if (q.length) $('show').focus({ preventScroll: true });
      };
      $('no').onclick = () => move(false);
      $('yes').onclick = () => move(true);
      $('yes').focus({ preventScroll: true });
    };
  }

  // ---- Питання з варіантами: спільне для вікторини, граматики, історії та перевірки. note(yes, вибране) – пояснення, html
  function ask(head, options, right, note, game, onAnswer, clue) {
    S.innerHTML = `${step()}${head}<div class="opts">${shuffle(options).map(o => `<button type="button" lang="en">${esc(o)}</button>`).join('')}</div><div class="note" role="status"></div>`;
    const buttons = [...S.querySelectorAll('.opts button')];
    buttons.forEach(b => {
      b.onclick = () => {
        const yes = b.textContent === right;
        if (yes && !q[n].extra) ok++;
        if (!yes) b.classList.add('bad');
        onAnswer(yes);
        buttons.forEach(c => { c.disabled = true; if (c.textContent === right) c.classList.add('good'); });
        const explain = (title, kind = yes, before = '') => {
          S.querySelector('.note').innerHTML = `${App.verdict(kind, before + note(yes, b.textContent), title)}<button type="button" class="go" id="nx">Далі</button>`;
          nextButton(game);
        };
        if (yes && clue) askClue(clue, right, explain); else explain();
      };
    });
  }
  // Яке слово підказало відповідь? На рахунок не впливає, але без нього далі не підеш. Після двох різних неправильних слів
  // показуємо самі – у жовтій картці, щоб це не виглядало як прийнята відповідь
  const plain = t => t.toLowerCase().replace(/[^a-z’]/g, '');
  function askClue(clue, right, explain) {
    const good = clue.words.map(plain), box = S.querySelector('.note'), missed = [];
    box.innerHTML = `<p><b>✓ Правильно! ${esc(clue.ask)}</b> Натисни на нього.</p><div class="clue" lang="en">${q[n].question.split(' ').map(t =>
      t.includes('___') ? `<b>${esc(t.replace('___', right))}</b>` : /[a-z]/i.test(t) ? `<button type="button">${esc(t)}</button>` : `<span>${esc(t)}</span>`).join('')}</div><p class="clue-no"></p>`;
    const buttons = [...box.querySelectorAll('.clue button')], name = t => `«<span lang="en">${esc(t.replace(/[.,?!]+$/, ''))}</span>»`;
    buttons.forEach(b => {
      b.onclick = () => {
        const word = plain(b.textContent);
        if (good.includes(word)) return explain('✓ Так, саме воно!');
        const same = buttons.filter(x => plain(x.textContent) === word); // те саме слово в іншому місці теж не підказка
        same.forEach(x => { x.disabled = true; x.classList.add('bad'); });
        missed.push(name(b.textContent));
        if (missed.length === 2) return explain(`Ось підказка: ${name(clue.words.join(' '))}`, 'look', `<p>✗ ${missed.join(' і ')} – не підказки.</p>`);
        box.querySelector('.clue-no').innerHTML = `<b>✗ ${missed[0]} – не підказка.</b> ${same.length > 1 ? 'Це слово тут є не раз, тому нічого не підказує. ' : ''}Спробуй інше слово.`;
      };
    });
    box.scrollIntoView({ block: 'nearest' });
    S.focus({ preventScroll: true });
  }
  // Номери слів-підказок у реченні: зазвичай вони стоять поруч (every day), інакше беремо всі такі слова
  function clueAt(g) {
    const words = g.question.split(' ').map(plain), good = g.clue.words.map(plain);
    const i = words.findIndex((_, k) => good.every((w, j) => words[k + j] === w));
    return i < 0 ? words.flatMap((w, k) => good.includes(w) ? [k] : []) : good.map((_, j) => i + j);
  }
  function askWord(w, game) {
    let others = shuffle(pool().filter(x => x[0] !== w[0])).slice(0, 3);
    if (others.length < 3) others = others.concat(shuffle(allWords.filter(x => x[0] !== w[0] && !others.includes(x))).slice(0, 3 - others.length));
    ask(`${pic(w, true)}<div class="big">${esc(w[2])}</div>`, [w, ...others].map(x => x[0]), w[0],
      yes => `<p>${yes ? '' : 'Правильно: '}${mixed(w[0])} ${ipa(w)} – ${esc(w[2])}</p>`, game,
      yes => {
        const p = S.querySelector('.pic');
        if (p) { p.disabled = false; p.dataset.s = w[0]; }
        say(w[0]);
        // Помилка в «Перевірці» не скидає вивчене слово: воно лише йде в «Повторити»
        mark('w', w[0], yes, yes || mode !== 'test' ? 'quiz' : 'test'); if (!yes) wrong.push({ w }); });
  }
  const Y_SLIP = /aie[sd]$|[^aeiou]y(s|ed)$/; // plaies, plaied, studys, studyed: сплутано букву перед y
  function askGrammar(g, game) {
    const right = g.options[0], gap = g.question.includes('___'), full = gap ? g.question.replace('___', right) : right, clue = mode === 'gram' && g.clue;
    const green = `<span class="right">${esc(right)}</span>`, lit = clue ? clueAt(g) : [];
    const shown = gap ? g.question.split(' ').map((t, k) => lit.includes(k) ? `<mark>${esc(t)}</mark>` : esc(t).replace('___', green)).join(' ') : green;
    ask(sayBig(g.question), g.options, right, (yes, chosen) => `<p>${yes ? '' : 'Правильно: '}<button type="button" class="en" lang="en" data-s="${esc(full)}">${shown}</button></p><p>${mixed(g.why)}</p>${!yes && Y_SLIP.test(chosen) ? App.yRule(ruleOf(g.rule)) : ''}`, game,
      yes => {
        if (yes) {
          // Правило зникає зі списку «Повторити», лише коли в цій грі з ним немає помилок
          if (!wrong.some(x => x.rule === g.rule)) [g.rule, ...data.grammar.filter(x => x.rule === g.rule).map(x => x.question)].forEach(key => mark('g', key, true));
        } else {
          mark('g', g.rule, false);
          wrong.push({ rule: g.rule });
          if (mode === 'gram' && (g.extra || 0) < 2) q.splice(n + 1, 0, { ...App.makeTasks(data, g.rule, 1, g.kind, Math.max(...units()))[0], extra: (g.extra || 0) + 1 });
        }
      }, clue);
  }
  function quiz() { if (n >= total) return score(); askWord(q[n], quiz); }
  // Граматика: спершу правила вибраних юнітів, потім завдання; правило можна відкрити й під час відповіді
  const ruleOf = id => { const [u, i] = id.split('-').map(Number); return lesson(u).rules[i - 1]; };
  const ruleText = r => `<p>${mixed(r.text)}</p>${App.yRule(r)}${r.hint ? `<p class="hint">${mixed(r.hint)}</p>` : ''}${r.examples.map(e => App.line(...e)).join('')}${App.ruleMaps(data, r)}`;
  function showRules() {
    const own = units().flatMap(u => lesson(u).rules.map((r, i) => `${u}-${i + 1}`));
    const ids = only || unique([...own, ...q.map(g => g.rule)]).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
    const several = unique(ids.map(id => id.split('-')[0])).length > 1, open = !!only || units().length === 1;
    const go = '<div class="row"><button type="button" class="go" data-go>До завдань</button></div>';
    S.innerHTML = `<div>${ids.length === 1 ? 'Прочитай правило' : open ? 'Пригадай правила' : 'Натисни на правило, щоб пригадати його'}, а потім виконай завдання</div>${go}
      <div class="story rules">${ids.map(id => `<details${open ? ' open' : ''}><summary><span>${several ? `Unit ${id.split('-')[0]}. ` : ''}${App.nb(ruleOf(id).title)}</span></summary>${ruleText(ruleOf(id))}</details>`).join('')}</div>${go}`;
    S.querySelectorAll('[data-go]').forEach(b => {
      b.onclick = () => { App.stop(); straight = true; gram(); S.focus({ preventScroll: true }); S.scrollIntoView(); };
    });
  }
  function gram() {
    if (n >= q.length) return score();
    askGrammar(q[n], gram);
    if (only) S.insertAdjacentHTML('afterbegin', `<div><b>${only.length > 1 ? 'Правила' : 'Правило'}:</b> ${only.map(id => App.nb(ruleOf(id).title)).join(' · ')}</div>`);
    S.insertAdjacentHTML('beforeend', `<details class="story"><summary>Підглянути в правило</summary>${ruleText(ruleOf(q[n].rule))}</details>`);
  }
  // Питання до історії: спершу текст, потім питання; текст можна відкрити й під час відповіді
  const storyLines = story => story.lines.map(l => App.line(...l)).join('');
  function read() {
    if (n >= total) return score();
    if (q[n].first) tellStory(q[n].story); else askStory();
  }
  function tellStory(story) {
    S.innerHTML = `<div>Прочитай або послухай історію, а потім дай відповіді</div><div class="big" lang="en">${esc(story.title)}</div>
      <div class="row"><button type="button" id="play">Послухати всю</button><button type="button" id="hide"></button></div>
      <div class="story">${storyLines(story)}</div><div class="row"><button type="button" class="go" id="toq">До питань</button></div>`;
    const box = S.querySelector('.story'), rows = [...box.children], play = $('play');
    const translation = () => {
      const hidden = store.get('en-hide', false);
      box.classList.toggle('hide-tr', hidden);
      $('hide').textContent = hidden ? 'Показати переклад' : 'Сховати переклад';
    };
    $('hide').onclick = () => { store.set('en-hide', !store.get('en-hide', false)); translation(); };
    translation();
    if (n) S.scrollIntoView();
    let on = false;
    const light = i => {
      on = i >= 0;
      play.textContent = on ? 'Зупинити' : 'Послухати всю';
      rows.forEach((r, k) => r.classList.toggle('now', k === i));
    };
    play.onclick = () => {
      if (on) { App.stop(); light(-1); return; }
      light(0);
      say(rows.map(r => r.dataset.s), light);
    };
    rows.forEach(r => r.addEventListener('click', () => light(-1)));
    $('toq').onclick = () => { App.stop(); askStory(); S.focus({ preventScroll: true }); S.scrollIntoView(); };
  }
  function askStory() {
    const x = q[n];
    ask(`<div>Історія <span lang="en">${esc(x.story.title)}</span></div>${sayBig(x.question)}`, x.options, x.options[0], yes => `${yes ? '' : `<p>Правильно: <b lang="en">${esc(x.options[0])}</b></p>`}<p>В історії: ${mixed(x.answer)}</p>`, read, () => {});
    S.insertAdjacentHTML('beforeend', `<details class="story"><summary>Підглянути в історію</summary>${storyLines(x.story)}</details>`);
  }
  function test() {
    if (n >= total) {
      store.set('en-tests', [...store.get('en-tests', []), { date: App.today(), set: select.value, ok, total }].slice(-30));
      return score();
    }
    if (q[n].w) askWord(q[n].w, test); else askGrammar(q[n], test);
  }

  // ---- Склади речення
  function sent() {
    if (n >= total) return score();
    const { en, uk, rule, id } = q[n], words = en.split(' ');
    let k = 0, miss = false;
    S.innerHTML = `${step()}<div class="big">${esc(uk)}</div><div class="big built" id="sl" lang="en">&nbsp;</div>
      <div class="row" id="tl" lang="en">${shuffle(words).map(t => `<button type="button">${esc(t)}</button>`).join('')}</div>
      <div class="note" id="tip" role="status"></div><div class="row" id="ft"><button type="button" id="skip">Показати речення</button></div>`;
    const finish = (text, explain) => {
      $('sl').innerHTML = `<button type="button" class="big say" data-s="${esc(en)}">${esc(en)}</button>`;
      $('tl').remove();
      say(en);
      if (explain) wrong.push({ rule: id });
      $('tip').innerHTML = `<p><b>${text}</b>${explain ? ' ' + mixed(rule.hint || rule.text) : ''}</p>`;
      $('ft').innerHTML = '<button type="button" class="go" id="nx">Далі</button>';
      nextButton(sent);
    };
    $('skip').onclick = () => finish('Прочитай уголос.', true);
    $('tl').querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        if (b.textContent !== words[k]) {
          miss = true;
          flash([b]);
          $('tip').innerHTML = `<p>Тут іде слово «${esc(words[k])}».</p>`;
          return;
        }
        k++;
        b.classList.add('gone');
        $('tip').innerHTML = '';
        $('sl').textContent = words.slice(0, k).join(' ');
        if (k === words.length) { if (!miss) ok++; finish(miss ? 'Готово!' : 'Без помилок!', miss); }
      };
    });
  }

  // ---- Пари
  const flash = list => list.forEach(b => { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 600); });
  function pairs() {
    let sel = null, left = q.length;
    const missed = new Set();
    const tiles = shuffle(q.flatMap((w, i) => [{ i, text: w[0], en: true }, { i, text: w[2], icon: w[3], en: false }]));
    S.innerHTML = `<div>З’єднай слово з перекладом</div><div class="opts">${tiles.map((t, i) => `<button type="button" data-i="${i}"${t.en ? ' lang="en"' : ''}>${t.icon ? `<span class="tile-pic" aria-hidden="true">${App.icon(t.icon)}</span>` : ''}<span>${esc(t.text)}</span></button>`).join('')}</div><div class="note" role="status"></div>`;
    const note = S.querySelector('.note');
    S.querySelectorAll('.opts button').forEach(b => {
      b.onclick = () => {
        const t = tiles[b.dataset.i];
        if (t.en) say(t.text);
        if (!sel || sel.t.en === t.en) {
          if (sel) sel.b.classList.remove('sel');
          sel = sel && sel.b === b ? null : { b, t };
          if (sel) b.classList.add('sel');
          return;
        }
        const a = sel;
        sel = null;
        a.b.classList.remove('sel');
        if (a.t.i === t.i) {
          a.b.classList.add('gone');
          b.classList.add('gone');
          note.innerHTML = '';
          if (!missed.has(t.i)) mark('w', q[t.i][0], true, 'pairs');
          if (!--left) end('Усі пари знайдено!', { ok: total - missed.size, total });
        } else {
          const w = q[(a.t.en ? a.t : t).i];
          flash([a.b, b]);
          missed.add((a.t.en ? a.t : t).i);
          mark('w', w[0], false, 'pairs');
          wrong.push({ w });
          note.innerHTML = App.verdict(false, `<p>Правильно: ${mixed(w[0])} – ${esc(w[2])}</p>`);
        }
      };
    });
  }

  // ---- Склади слово
  function build() {
    if (n >= total) return score();
    const w = q[n], letters = [...w[0]].filter(c => c !== ' ');
    let got = 0, miss = false;
    S.innerHTML = `${step()}${pic(w)}<div class="big">${esc(w[2])}</div><div id="sl" lang="en"></div>
      <div class="row" id="tl" lang="en">${shuffle(letters).map(c => `<button type="button" class="letter">${esc(c)}</button>`).join('')}</div>
      <div class="note" id="tip" role="status"></div>
      <div class="row" id="ft"><button type="button" data-s="${esc(w[0])}">Послухати</button><button type="button" id="skip">Показати слово</button></div>`;
    const draw = () => {
      let k = 0;
      $('sl').innerHTML = w[0].split(' ').map(part => `<span class="part">${[...part].map(c => `<span class="slot">${k++ < got ? esc(c) : '&nbsp;'}</span>`).join('')}</span>`).join(' ');
    };
    draw();
    const finish = (text, right) => {
      got = letters.length;
      draw();
      $('tl').remove();
      say(w[0]);
      mark('w', w[0], right, 'build');
      if (!right) wrong.push({ w });
      $('tip').innerHTML = `<p><b>${text}</b> ${mixed(w[0])} ${ipa(w)}</p>`;
      $('ft').innerHTML = '<button type="button" class="go" id="nx">Далі</button>';
      nextButton(build);
    };
    $('skip').onclick = () => finish('Запам’ятай це слово.', false);
    $('tl').querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        if (b.textContent !== letters[got]) {
          miss = true;
          flash([b]);
          $('tip').innerHTML = `<p>Тут буква «${esc(letters[got])}». Слово вже не зарахується, але доскладай його до кінця.</p>`;
          return;
        }
        got++;
        b.classList.add('gone');
        $('tip').innerHTML = '';
        draw();
        if (got === letters.length) { if (!miss) ok++; finish(miss ? 'Складено, але з помилкою, тому слово не зараховано.' : 'Без помилок!', !miss); }
      };
    });
  }

  // ---- Швидка хвилинка: скільки знайомих слів вгадаєш за 60 секунд.
  // Беремо лише слова з позначкою «Знаю» в картках. Помилка на швидкість не скидає вивчене слово.
  const FAST_MIN = 8, wordsText = k => `${k} ${App.plural(k, 'слово', 'слова', 'слів')}`;
  function fast() {
    if (duel) return ready(duel.words, duel.words); // слова з виклику, навіть якщо їх ще не було в картках
    const met = w => App.hasSkill(w[0], 'cards');
    // Вибрана тема й усі теми перед нею
    const current = pool(), lastTopic = topics.reduce((k, t, i) => t.words.some(w => current.includes(w)) ? i : k, 0);
    let words = topics.slice(0, lastTopic + 1).flatMap(t => t.words).filter(met);
    if (words.length < FAST_MIN) words = allWords.filter(met);
    if (words.length < FAST_MIN) {
      S.innerHTML = `<div class="big">Швидка хвилинка</div><p>Гра відкриється, коли в «Картках» буде ${FAST_MIN} слів із позначкою «Знаю». Зараз їх ${words.length}.</p><div class="row"><button type="button" class="go" id="tocards">До карток</button></div>`;
      $('tocards').onclick = () => { mode = 'cards'; start(true); };
      return;
    }
    ready(words, current);
  }
  function ready(words, current) {
    const best = store.get('en-fast', 0);
    S.innerHTML = `<div class="big">Швидка хвилинка</div><p>Скільки слів вгадаєш за 60 секунд? ${duel ? `Результат друга: ${wordsText(duel.vs)}.` : 'У грі знайомі слова цієї теми й попередніх.'}</p>
      <p>${best ? `Твій рекорд: <b>${wordsText(best)}</b>` : 'Рекорду ще немає. Постав перший!'}</p>
      <div class="row"><button type="button" class="go" id="run">Почати</button></div>`;
    $('run').onclick = () => { race(words, current, best); S.focus({ preventScroll: true }); S.scrollIntoView(); };
  }
  function race(words, current, best) {
    const LONG = 60000, until = Date.now() + LONG;
    let deck = [], hits = 0;
    played = words;
    S.innerHTML = '<div class="clock"><b id="sec">60</b><span class="bar" aria-hidden="true"><i id="left" style="width:100%"></i></span><span>Вгадано: <b id="hits">0</b></span></div><div id="race"></div>';
    const box = $('race'), over = () => !box.isConnected || Date.now() >= until;
    const next = () => {
      if (over()) return;
      if (!deck.length) { // слова вибраної теми чергуються з попередніми, тому не губляться серед них
        const now = shuffle(words.filter(w => current.includes(w))), before = shuffle(words.filter(w => !current.includes(w)));
        while (now.length || before.length) deck.unshift(...[now.pop(), before.pop()].filter(Boolean));
      }
      const w = deck.pop(), others = shuffle(words.filter(x => x[0] !== w[0] && x[2] !== w[2])).slice(0, 3);
      box.innerHTML = `${pic(w, true)}<div class="big">${esc(w[2])}</div><div class="opts">${shuffle([w, ...others]).map(x => `<button type="button" lang="en">${esc(x[0])}</button>`).join('')}</div>`;
      const buttons = [...box.querySelectorAll('.opts button')];
      buttons.forEach(b => {
        b.onclick = () => {
          if (over()) return;
          const yes = b.textContent === w[0];
          buttons.forEach(c => { c.disabled = true; if (c.textContent === w[0]) c.classList.add('good'); });
          if (yes) $('hits').textContent = ++hits; else { b.classList.add('bad'); wrong.push({ w }); }
          setTimeout(() => { next(); if (!over()) S.focus({ preventScroll: true }); }, yes ? 250 : 1200); // після помилки є час побачити правильне
        };
      });
    };
    next();
    clearInterval(timer);
    timer = setInterval(() => {
      const left = Math.max(0, until - Date.now());
      $('sec').textContent = Math.ceil(left / 1000);
      $('left').style.width = left / LONG * 100 + '%';
      if (left) return;
      clearInterval(timer);
      if (hits > best) store.set('en-fast', hits);
      end(`${wordsText(hits)} за хвилину!`, { ok: hits, total: 0 }, `<p>${hits > best ? `<b>Новий рекорд!</b>${best ? ` Було ${best}, стало ${hits}.` : ''}` : hits && hits === best ? 'Рекорд повторено!' : best ? `Твій рекорд: ${wordsText(best)}.` : 'Спробуй ще раз.'}</p>`);
    }, 200);
  }

  // ---- Мої результати
  function results() {
    const tests = store.get('en-tests', []).slice().reverse(), bad = store.get('en-mistakes', {});
    const words = allWords.filter(w => bad['w:' + w[0]]);
    const rules = unique(data.grammar.filter(g => bad['g:' + g.rule] || bad['g:' + g.question]).map(g => g.rule));
    const best = App.best(), fastBest = store.get('en-fast', 0);
    const nameOf = key => {
      const [m, what] = key.split(':'), game = (App.MODES.find(x => x[0] === m) || ['', m])[1];
      return `${game}. ${/^\d+-\d/.test(what) ? what.split(',').map(id => ruleOf(id).title).join('; ') : setName(what)}`;
    };
    const done = Object.keys(best).filter(key => { try { return nameOf(key); } catch (e) { return false; } });
    S.innerHTML = `<div class="review"><h2>Зірки й рекорди</h2>
      <p>Усього зірок: <b>${App.allStars()}</b>. «Швидка хвилинка»: ${fastBest ? `<b>${wordsText(fastBest)}</b>` : 'рекорду ще немає'}.</p>
      <p>${App.shareButton()}</p>
      ${done.length ? `<ul class="scores">${done.map(key => `<li><span>${esc(nameOf(key))}</span>${App.starRow(App.stars(best[key]))}</li>`).join('')}</ul>` : ''}
      <h2>Перевірки</h2>${tests.length ? `<ul class="scores">${tests.map(t =>
      `<li><span>${App.shortDate(t.date)}. ${esc(setOk(t.set) ? setName(t.set) : '')}</span><b>${t.ok} з ${t.total}</b><span class="bar" aria-hidden="true"><i style="width:${t.ok / t.total * 100}%"></i></span></li>`).join('')}</ul>` : '<p>Тут з’являться результати гри «Перевірка».</p>'}
      <h2>Повторити</h2>${words.length || rules.length ? `<p>Слово чи правило зникне звідси після гри без помилок із ним.</p>${review(words, rules)}` : '<p>Помилок немає.</p>'}</div>`;
  }

  // Без прототипу: адреса на зразок ?mode=constructor не має сприйматися як гра
  const GAMES = { __proto__: null, cards, quiz, pairs, build, gram: () => only && straight ? gram() : showRules(), sent, read, test, fast, results };

  $('tabs').onclick = e => { const m = e.target.dataset.m; if (m) { mode = m; only = duel = null; start(true); } };
  select.onchange = () => { only = duel = null; if (mode === 'results') mode = 'cards'; start(false); };

  // ---- Початок: з адреси, інакше – остання гра
  const last = store.get('en-ui', {}), wantMode = App.param('mode'), wantSet = App.param('set');
  const set = setOk(wantSet) ? wantSet : setOk(last.set) ? last.set : sets.find(s => /^u\d+$/.test(s[0]))[0];
  if (!sets.some(s => s[0] === set)) select.insertAdjacentHTML('afterbegin', `<option value="${esc(set)}">${esc(setName(set))}</option>`);
  select.value = set;
  mode = GAMES[wantMode] ? wantMode : GAMES[last.mode] ? last.mode : 'cards';
  const rules = (App.param('rule') || '').split(',').filter(id => data.grammar.some(g => g.rule === id));
  if (['gram', 'sent', 'test'].includes(mode) && rules.length) only = rules;
  duel = App.readDuel(allWords);
  start(false);
  if (GAMES[wantMode]) requestAnimationFrame(() => S.scrollIntoView());
});
