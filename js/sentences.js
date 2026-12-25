/* Нові речення для граматики. Кожне правило має кілька видів завдань; речення щоразу складається з випадкових частин.
   Завдання: { rule, kind, question, options: [правильна, …], why, clue?: { ask, words } }.
   Для правила, якого тут немає, беруться готові завдання з data/grammar.json. */
(function () {
  'use strict';
  const App = window.App, { shuffle, store } = App;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const two = a => shuffle(a).slice(0, 2), some = (a, n) => shuffle(a).slice(0, n);
  const cap = s => s[0].toUpperCase() + s.slice(1);

  // ---- Люди
  const person = (t, pr) => ({ t, pr, three: pr === 'he' || pr === 'she', one: pr === 'he' || pr === 'she' || pr === 'I' });
  const ONE = [['Tom', 'he'], ['Leo', 'he'], ['Ben', 'he'], ['Max', 'he'], ['Dad', 'he'], ['My brother', 'he'], ['My uncle', 'he'], ['He', 'he'],
    ['Anna', 'she'], ['Mia', 'she'], ['Zoe', 'she'], ['Eva', 'she'], ['Mum', 'she'], ['My sister', 'she'], ['My aunt', 'she'], ['She', 'she']].map(p => person(...p));
  const MANY = [['We', 'we'], ['They', 'they'], ['My parents', 'they'], ['My cousins', 'they'], ['The children', 'they'], ['Tom and Anna', 'they'], ['Leo and Mia', 'they'], ['Ben and Zoe', 'they']].map(p => person(...p));
  const ME = person('I', 'I'), YOU = person('You', 'you');
  const anyone = () => pick([pick(ONE), pick(ONE), pick(MANY), pick(MANY), ME]);
  const other = () => pick([pick(ONE), pick(MANY)]); // без I: для питань
  const asked = () => pick([pick(ONE), pick(MANY), YOU]);
  const low = p => /^(My|The|We|They|He|She|You)\b/.test(p.t) ? p.t[0].toLowerCase() + p.t.slice(1) : p.t;
  const Pr = p => cap(p.pr);
  const be = p => p.pr === 'I' ? 'am' : p.three ? 'is' : 'are', badBe = p => be(p) === 'is' ? 'are' : 'is';
  const was = p => p.one ? 'was' : 'were', badWas = p => p.one ? 'were' : 'was';
  const does = p => p.three ? 'does' : 'do', badDoes = p => p.three ? 'do' : 'does';
  const not = w => w === 'am' ? 'am not' : w + 'n’t';
  const who = p => p.t.toLowerCase() === p.pr.toLowerCase() ? `Для ${p.pr}` : `${p.t} – це ${p.pr}, тому`;
  const subject = p => p.t.split(' ');

  // ---- Дії: проста форма, -s, помилкове -s, -ing, -ed, помилкове -ed, із чим поєднується
  const verb = (b, s, badS, ing, ed, badEd, objects) => ({ b, s, badS, ing, ed, badEd, objects });
  const REGULAR = [
    verb('play', 'plays', 'plaies', 'playing', 'played', 'plaied', ['chess', 'football', 'computer games', 'with the cat']),
    verb('watch', 'watches', 'watchs', 'watching', 'watched', 'watchd', ['TV', 'a film', 'cartoons']),
    verb('wash', 'washes', 'washs', 'washing', 'washed', 'washd', ['the car', 'the dog', 'the plates']),
    verb('clean', 'cleans', 'cleanes', 'cleaning', 'cleaned', 'cleand', ['the kitchen', 'the room', 'the car']),
    verb('study', 'studies', 'studys', 'studying', 'studied', 'studyed', ['English', 'maths', 'science']),
    verb('tidy', 'tidies', 'tidys', 'tidying', 'tidied', 'tidyed', ['the room', 'the kitchen']),
    verb('help', 'helps', 'helpes', 'helping', 'helped', 'helpd', ['a friend', 'the teacher']),
    verb('cook', 'cooks', 'cookes', 'cooking', 'cooked', 'cookd', ['soup', 'pasta', 'mushrooms'])
  ];
  const OTHER = [
    verb('read', 'reads', 'reades', 'reading', '', '', ['a comic', 'a book']),
    verb('make', 'makes', 'makees', 'making', '', '', ['a salad', 'a pizza', 'sandwiches']),
    verb('eat', 'eats', 'eates', 'eating', '', '', ['soup', 'cheese', 'pasta', 'biscuits']),
    verb('sweep', 'sweeps', 'sweepes', 'sweeping', '', '', ['the floor'])
  ];
  const GO = verb('go', 'goes', 'gos', 'going', '', '', ['to school', 'to the park', 'to the library', 'to the swimming pool']);
  const VERBS = [...REGULAR, ...OTHER];
  const action = (list = VERBS) => { const v = pick(list); return { ...v, o: pick(v.objects) }; };
  const now = (p, v) => p.three ? v.s : v.b, bad = (p, v) => p.three ? v.b : v.s; // правильна й неправильна проста форма
  const sForm = (p, v) => `${who(p)} ${p.three ? 'потрібна форма з -s' : 'дієслово без -s'}: ${now(p, v)}.`;

  const TIME = 'Яке слово підказало час?', WHY = 'Яке слово підказало?';
  const EVERY = ['every day', 'every evening', 'every week', 'on Mondays', 'on Fridays', 'on Saturdays'];
  const PAST = ['yesterday', 'last week', 'last Sunday', 'last Friday'];
  const TOWN = ['bank', 'café', 'library', 'hospital', 'supermarket', 'cinema', 'train station', 'swimming pool', 'park', 'school'];
  const task = (question, options, why, ask, words) => ({ question, options, why, clue: ask && { ask, words: words.flatMap(w => w.split(' ')) } });

  // ---- Їжа
  const COUNT = [['olive', 'olives'], ['biscuit', 'biscuits'], ['pepper', 'peppers'], ['mushroom', 'mushrooms'], ['sandwich', 'sandwiches']];
  const MASS = ['water', 'soup', 'tea', 'cheese', 'pasta', 'spinach', 'tuna', 'salad'];
  const NUMBERS = ['two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
  const HERE = ['on the table', 'in the kitchen', 'in the tent', 'at the café'];
  const DISH = [['cup', 'tea', 'plate'], ['cup', 'water', 'plate'], ['cup', 'milk', 'plate'], ['bottle', 'water', 'plate'], ['bottle', 'juice', 'plate'], ['bottle', 'milk', 'plate'],
    ['plate', 'pasta', 'bottle'], ['plate', 'salad', 'bottle'], ['plate', 'cheese', 'bottle'], ['plate', 'mushrooms', 'bottle']];

  // Пара майже однакових речень: друге бере людину й дію з першого, а час – інший
  let last = null;
  const fresh = (again, make) => { if (again && last) { const l = last; last = null; return l; } return (last = make()); };

  const RULES = {
    // Завжди чи зараз?
    '1-1': [
      () => {
        const { p, v } = fresh(false, () => ({ p: anyone(), v: action() })), t = pick(EVERY);
        return pick([
          () => task(`${p.t} ___ ${v.o} ${t}.`, [now(p, v), `${be(p)} ${v.ing}`, bad(p, v)], `${cap(t)} – звична дія. ${sForm(p, v)}`, TIME, [t]),
          () => task(`${p.t} always ___ ${v.o}.`, [now(p, v), `${be(p)} ${v.ing}`, bad(p, v)], `Always – звична дія. ${sForm(p, v)}`, TIME, ['always'])
        ])();
      },
      again => {
        const { p, v } = fresh(again, () => ({ p: anyone(), v: action() })), look = Math.random() < 0.4;
        return task(look ? `Look! ${p.t} ___ ${v.o}.` : `${p.t} ___ ${v.o} now.`, [`${be(p)} ${v.ing}`, now(p, v), `${badBe(p)} ${v.ing}`],
          `${look ? 'Look!' : 'Now'} – дія просто зараз, тому -ing. ${who(p)} кажемо ${be(p)}.`, TIME, [look ? 'Look' : 'now']);
      }
    ],
    // Як додати -s
    '1-2': [['watch', 'wash', 'go'], ['study', 'tidy'], ['play', 'clean', 'help', 'cook', 'read', 'eat']].map((names, i) => () => {
      const p = pick(ONE), v = action([...VERBS, GO].filter(x => names.includes(x.b)));
      const how = [v.b === 'go' ? 'Після o додаємо -es' : 'Після sh та ch додаємо -es', 'Перед y стоїть приголосна, тому y змінюється на -ies', v.b === 'play' ? 'Перед y стоїть голосна, тому просто -s' : 'Тут додаємо просто -s'][i];
      return task(`${p.t} ___ ${v.o} ${pick(EVERY)}.`, [v.s, v.b, v.badS], `${sForm(p, v)} ${how}.`, 'Яке слово підказало, що потрібна -s?', subject(p));
    }).concat(() => {
      const p = pick(MANY), v = action([...VERBS, GO]);
      return task(`${p.t} ___ ${v.o} ${pick(EVERY)}.`, [v.b, v.s, v.badS], sForm(p, v), 'Яке слово підказало, що -s не потрібна?', subject(p));
    }),
    // Запитання і «ні»
    '1-3': [
      () => {
        const p = asked(), v = action();
        return task(`___ ${low(p)} ${v.b} ${v.o} ${pick(EVERY)}?`, [cap(does(p)), cap(badDoes(p)), cap(be(p))], `${who(p)} питаємо з ${does(p)}.`, 'Яке слово підказало: do чи does?', subject(p));
      },
      () => {
        const p = anyone(), v = action();
        return task(`${p.t} ___ ${v.b} ${v.o} ${pick(EVERY)}.`, [not(does(p)), not(badDoes(p)), not(be(p))], `${who(p)} кажемо ${not(does(p))}.`, 'Яке слово підказало: don’t чи doesn’t?', subject(p));
      },
      () => {
        const p = pick(ONE), v = action();
        return task(`Does ${low(p)} ___ ${v.o} ${pick(EVERY)}?`, [v.b, v.s, v.ing], `Після does дієслово просте, без -s: ${v.b}.`, 'Після якого слова -s уже не потрібна?', ['Does']);
      },
      () => {
        const p = pick(ONE), v = action();
        return task(`${p.t} doesn’t ___ ${v.o}.`, [v.b, v.s, v.ing], `Після doesn’t дієслово просте, без -s: ${v.b}.`, 'Після якого слова -s уже не потрібна?', ['doesn’t']);
      }
    ],
    // Good at
    '1-4': (() => {
      const skill = () => pick(['maths', 'art', 'PE', 'music', 'English', 'science', 'chess', 'football', 'computer games']);
      const form = 'Яке слово підказало: am, is чи are?';
      return [
        () => { const p = anyone(); return task(`${p.t} ___ good at ${skill()}.`, [be(p), badBe(p), does(p)], `${who(p)} кажемо ${be(p)}.`, form, subject(p)); },
        () => { const p = anyone(), no = Math.random() < 0.5; return task(`${p.t} ${no ? not(be(p)) : be(p)} good ___ ${skill()}.`, ['at', 'in', 'on'], 'Кажемо good at.'); },
        () => { const p = asked(); return task(`___ ${low(p)} good at ${skill()}?`, [cap(be(p)), cap(badBe(p)), cap(does(p))], `${who(p)} питаємо з ${be(p)}.`, form, subject(p)); },
        () => { const p = anyone(); return task(`${p.t} ${be(p)} ___ at ${skill()}.`, ['good', 'like', 'do'], 'Добре виходить – good at.'); }
      ];
    })(),
    // Що спочатку, що потім
    '1-5': (() => {
      const lessons = ['maths', 'English', 'art', 'music', 'PE', 'science'], order = 'Яке слово показує порядок?';
      const DO = ['wash my hands', 'tidy my room', 'read a comic', 'make my bed', 'play chess', 'do my homework', 'clean the kitchen', 'watch a film'];
      return [
        () => {
          const [a, b] = two(lessons), h = pick([8, 9, 10, 11]), before = Math.random() < 0.5, [x, y] = before ? [a, b] : [b, a];
          return task(`${cap(a)} is at ${h}:00. ${cap(b)} is at ${h + 1}:00. ${cap(x)} is ___ ${y}.`, before ? ['before', 'after', 'then'] : ['after', 'before', 'then'],
            before ? `${h}:00 раніше, отже before – перед.` : `${h + 1}:00 пізніше, отже after – після.`);
        },
        () => { const [a, b] = two(DO); return task(`First, I ${a}. ___ I ${b}.`, ['Then', 'Before', 'First'], 'Після first іде then – потім.', order, ['First']); },
        () => { const [a, b] = two(lessons); return task(`___, I have ${a}. Then I have ${b}.`, ['First', 'After', 'Before'], 'Перед then іде first – спочатку.', order, ['Then']); },
        () => {
          const a = pick(DO), m = pick(['breakfast', 'lunch', 'dinner']);
          return Math.random() < 0.5
            ? task(`I ${a}. Then I have ${m}. I ${a} ___ ${m}.`, ['before', 'after', 'then'], `Потім іде ${m}, отже це було before – перед.`, order, ['Then'])
            : task(`I have ${m}. Then I ${a}. I ${a} ___ ${m}.`, ['after', 'before', 'then'], `Спочатку ${m}, отже це було after – після.`, order, ['Then']);
        }
      ];
    })(),
    // Як часто?
    '2-1': (() => {
      const often = (time, options, why) => () => {
        const p = anyone(), v = action();
        return task(`${p.t} ${now(p, v)} ${v.o} ${time}. ${Pr(p)} ___ ${now(p, v)} ${v.o}.`, options, why, WHY, [time]);
      };
      return [
        often('every day', ['always', 'never', 'hardly ever'], 'Кожен день – always, завжди.'),
        often('once a year', ['hardly ever', 'always', 'usually'], 'Раз на рік – hardly ever, майже ніколи.'),
        () => {
          const p = anyone(), v = action();
          return task(`${p.t} ${not(does(p))} ${v.b} ${v.o}. ${Pr(p)} ___ ${now(p, v)} ${v.o}.`, ['never', 'always', 'usually'], 'Зовсім не робить – never, ніколи.', WHY, [not(does(p))]);
        },
        often('two or three times a month', ['sometimes', 'always', 'never'], 'Не завжди, але буває – sometimes, іноді.'),
        often('five or six days a week', ['usually', 'never', 'hardly ever'], 'Майже щодня – usually, зазвичай.'),
        () => {
          const p = anyone(), v = action(), w = pick(['always', 'never', 'usually']);
          return task('Choose the correct sentence.', [`${p.t} ${w} ${now(p, v)} ${v.o}.`, `${p.t} ${now(p, v)} ${w} ${v.o}.`, `${p.t} ${w} ${bad(p, v)} ${v.o}.`], `${cap(w)} стоїть перед дієсловом. ${sForm(p, v)}`);
        }
      ];
    })(),
    // How often…?
    '2-2': (() => {
      const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], TIMES = ['once', 'twice', 'three times'], NAMES = ['Один раз', 'Два рази', 'Три рази'];
      return [
        () => { const p = asked(), v = action(); return task(`How often ___ ${low(p)} ${v.b} ${v.o}?`, [does(p), badDoes(p), be(p)], `${who(p)} питаємо з ${does(p)}.`, 'Яке слово підказало: do чи does?', subject(p)); },
        () => {
          const k = pick([1, 2, 3]), days = some(DAYS, k).sort((a, b) => DAYS.indexOf(a) - DAYS.indexOf(b)), p = anyone(), v = action();
          return task(`${days.join(', ').replace(/, (\w+)$/, ' and $1')}: ${p.t} ${now(p, v)} ${v.o} ___ a week.`, [TIMES[k - 1], ...TIMES.filter((t, i) => i !== k - 1)], `${NAMES[k - 1]} – ${TIMES[k - 1]}.`, WHY, days);
        },
        () => { const p = asked(), v = action(); return task(`How ___ ${does(p)} ${low(p)} ${v.b} ${v.o}?`, ['often', 'many', 'much'], 'Як часто – how often.'); },
        () => {
          const p = anyone(), v = action();
          return pick([
            () => { const d = pick(DAYS); return task(`${p.t} ${now(p, v)} ${v.o} every ${d}: once a ___.`, ['week', 'day', 'month'], `Every ${d} – раз на тиждень, once a week.`, WHY, [d, 'every']); },
            () => task(`${p.t} ${now(p, v)} ${v.o} in the morning and in the evening: twice a ___.`, ['day', 'week', 'month'], 'Уранці й увечері – двічі на день, twice a day.', WHY, ['morning', 'evening'])
          ])();
        }
      ];
    })(),
    // Зараз чи вчора: was, were
    '3-1': (() => {
      const state = () => pick([`at the ${pick(TOWN)}`, 'at home', 'happy', 'sad', 'hungry', 'quiet', 'at the café']);
      return [
        () => {
          const { p, s } = fresh(false, () => ({ p: anyone(), s: state() })), t = pick(PAST), first = Math.random() < 0.5;
          return task(first ? `${cap(t)} ${low(p)} ___ ${s}.` : `${p.t} ___ ${s} ${t}.`, [was(p), badWas(p), be(p)], `${cap(t)} – минуле. ${who(p)} кажемо ${was(p)}.`, TIME, [t]);
        },
        again => {
          const { p, s } = fresh(again, () => ({ p: anyone(), s: state() }));
          return task(`${p.t} ___ ${s} now.`, [be(p), was(p), badBe(p)], `Now – зараз. ${who(p)} кажемо ${be(p)}.`, TIME, ['now']);
        }
      ];
    })(),
    // «Не був»
    '3-2': [
      () => {
        const p = anyone(), [a, b] = two(TOWN);
        return task(`${p.t} ___ at the ${a} ${pick(PAST)}. ${Pr(p)} ${was(p)} at the ${b}.`, [not(was(p)), not(badWas(p)), not(be(p))], `Це минуле. ${who(p)} кажемо ${was(p)}, а «ні» – ${not(was(p))}.`, 'Яке слово підказало: wasn’t чи weren’t?', [p.t, p.pr, was(p)]);
      },
      () => {
        const p = asked(), r = p === YOU ? ME : p, yes = Math.random() < 0.4;
        return task(`${cap(was(p))} ${low(p)} at the ${pick(TOWN)} ${pick(PAST)}? – ${yes ? 'Yes' : 'No'}, ${r.pr} ___.`,
          yes ? [was(r), badWas(r), be(r)] : [not(was(r)), not(badWas(r)), 'didn’t'], `${p === YOU ? 'Відповідаємо про себе' : `Питання з ${was(p)}`}: ${r.pr} ${yes ? was(r) : not(was(r))}.`,
          'Яке слово підказало: так чи ні?', [yes ? 'Yes' : 'No']);
      },
      () => {
        const p = anyone(), [a, b] = shuffle(['happy', 'sad', 'quiet', 'hungry']);
        return task(`${p.t} ___ ${a} ${pick(PAST)}. ${Pr(p)} ${was(p)} ${b}.`, [not(was(p)), not(badWas(p)), not(be(p))], `Це минуле. ${who(p)} кажемо ${not(was(p))}.`, 'Яке слово підказало: wasn’t чи weren’t?', [p.t, p.pr, was(p)]);
      }
    ],
    // Where, Who, When, What
    '3-3': (() => {
      const answer = 'Яке слово у відповіді підказало питання?';
      return [
        () => { const p = other(), t = pick(TOWN); return task(`___ ${was(p)} ${low(p)} ${pick(PAST)}? – At the ${t}.`, ['Where', 'Who', 'When'], 'Відповідь – місце, тому Where – де.', answer, ['At the', t]); },
        () => {
          const h = pick([...NUMBERS, 'nine', 'ten']), x = pick(['film', 'lesson', 'football game', 'concert']);
          return task(`___ was the ${x}? – At ${h} o’clock.`, ['When', 'Who', 'Where'], 'Відповідь – час, тому When – коли.', answer, ['At', h, 'o’clock']);
        },
        () => {
          const a = pick(['My aunt', 'My uncle', 'My cousin', 'Tom', 'Anna', 'My teacher']);
          return task(`___ was at the ${pick(TOWN)} ${pick(PAST)}? – ${a}.`, ['Who', 'When', 'Where'], 'Відповідь – людина, тому Who – хто.', answer, [a]);
        },
        () => {
          const w = pick(['cold', 'warm', 'hot', 'sunny', 'foggy', 'cloudy', 'windy']);
          return task(`___ was the weather like ${pick(PAST)}? – It was ${w}.`, ['What', 'Who', 'When'], 'Питаємо, яка була погода: What was the weather like?', 'Яке слово показує, що йдеться про погоду?', ['weather', w]);
        },
        () => {
          const p = asked(), [q, a] = pick([['Where', ''], ['Who', ' with']]);
          return task(`${q} ___ ${low(p)}${a} ${pick(PAST)}?`, [was(p), badWas(p), 'did'], `${who(p)} кажемо ${was(p)}.`, 'Яке слово підказало: was чи were?', subject(p));
        }
      ];
    })(),
    // Де це?
    '3-4': [
      () => { const [a, b, c] = shuffle(TOWN); return task(`The ${a} is between the ${b} ___ the ${c}.`, ['and', 'or', 'to'], 'Between … and … – між … і …', WHY, ['between']); },
      () => { const [a, b, c] = shuffle(TOWN); return task(`${cap(a)}, ${b}, ${c}. The ${b} is ___ the ${a} and the ${c}.`, ['between', 'behind', 'opposite'], 'Посередині – between, між.', WHY, ['and']); },
      () => { const [a, b] = two(TOWN); return task(`The ${a} is here. The ${b} is across the road. It is ___ the ${a}.`, ['opposite', 'in', 'between'], 'Across the road – по інший бік дороги, отже opposite – навпроти.', WHY, ['across the road']); },
      () => { const [a, b] = two(TOWN); return task(`The ${a} and the ${b} are side by side. The ${a} is ___ the ${b}.`, ['next to', 'between', 'in'], 'Side by side – пліч-о-пліч, отже next to – поруч.', WHY, ['side by side']); },
      () => { const [a, b] = two(TOWN.filter(x => !/pool|park/.test(x))); return task(`I can’t see the ${a}. It is ___ the big ${b}.`, ['behind', 'on', 'between'], 'Велика будівля закриває те, що позаду, – behind.', WHY, ['can’t see']); },
      () => { const [a, b] = two(TOWN); return task(`The ${a} is next ___ the ${b}.`, ['to', 'of', 'at'], 'Кажемо next to – поруч із.', WHY, ['next']); }
    ],
    // Правила в місті
    '3-5': (() => {
      const NO = [['run', 'runs', 'running', 'near the swimming pool'], ['run', 'runs', 'running', 'in the library'], ['play', 'plays', 'playing', 'football in the road'], ['play', 'plays', 'playing', 'football in the café'],
        ['eat', 'eats', 'eating', 'in the library'], ['eat', 'eats', 'eating', 'in the bank'], ['sleep', 'sleeps', 'sleeping', 'at school'], ['be', 'is', 'are', 'loud in the cinema'], ['be', 'is', 'are', 'loud in the hospital'], ['be', 'is', 'are', 'naughty at school'], ['play', 'plays', 'playing', 'computer games at school'], ['wash', 'washes', 'washing', 'the cat']];
      const YES = [['Wait', 'Waits', 'Waiting', 'at the bus stop'], ['Wait', 'Waits', 'Waiting', 'near the school'], ['Wash', 'Washes', 'Washing', 'your hands'], ['Wash', 'Washes', 'Washing', 'the plates'], ['Tidy', 'Tidies', 'Tidying', 'your room'], ['Clean', 'Cleans', 'Cleaning', 'the kitchen'],
        ['Help', 'Helps', 'Helping', 'your parents'], ['Read', 'Reads', 'Reading', 'this book'], ['Listen', 'Listens', 'Listening', 'to your teacher'], ['Make', 'Makes', 'Making', 'your bed'], ['Sweep', 'Sweeps', 'Sweeping', 'the floor'], ['Study', 'Studies', 'Studying', 'English']];
      return [
        () => { const [b, s, g, o] = pick(NO); return task(`Don’t ___ ${o}!`, [b, s, g], `Після don’t дієслово просте: ${b}.`, 'Після якого слова дієслово просте?', ['Don’t']); },
        () => { const [b, s, g, o] = pick(YES); return task(`___ ${o}, please.`, [b, s, g], `Щоб сказати «роби», беремо просте дієслово: ${b}.`, 'Яке слово підказало, що це прохання?', ['please']); },
        () => { const [b, , , o] = pick(NO); return task(`___ ${b} ${o}!`, ['Don’t', 'Doesn’t', 'Isn’t'], '«Не роби» – don’t.'); },
        () => { const a = pick(['quiet', 'careful', 'kind', 'patient']), t = pick(TOWN); return task(`___ ${a} at the ${t}, please!`, ['Be', 'Is', 'Do'], `«Будь» – be: Be ${a}!`, 'Яке слово підказало, що це прохання?', ['please']); }
      ];
    })(),
    // Що робили вчора: -ed
    '3-6': [
      () => {
        const { p, v } = fresh(false, () => ({ p: anyone(), v: action(REGULAR) })), t = pick(PAST);
        return task(`${p.t} ___ ${v.o} ${t}.`, [v.ed, now(p, v), `${be(p)} ${v.ing}`], `${cap(t)} – минуле, тому додаємо -ed: ${v.ed}.`, TIME, [t]);
      },
      again => {
        const { p, v } = fresh(again, () => ({ p: anyone(), v: action(REGULAR) }));
        return task(`${p.t} ___ ${v.o} now.`, [`${be(p)} ${v.ing}`, v.ed, v.b], `Now – зараз, а не вчора, тому ${be(p)} ${v.ing}.`, TIME, ['now']);
      },
      () => {
        const p = anyone(), v = action(REGULAR.filter(x => /y$/.test(x.b))), t = pick(PAST);
        return task(`${p.t} ___ ${v.o} ${t}.`, [v.ed, v.badEd, now(p, v)], v.b === 'play' ? 'Перед y стоїть голосна, тому просто -ed: played.' : `Перед y стоїть приголосна, тому y змінюється на -ied: ${v.ed}.`, TIME, [t]);
      }
    ],
    // Did: питання і «ні»
    '3-7': (() => {
      const base = 'Після якого слова -ed уже не потрібне?';
      return [
        () => { const p = asked(), v = action(REGULAR), t = pick(PAST); return task(`___ ${low(p)} ${v.b} ${v.o} ${t}?`, ['Did', cap(does(p)), cap(was(p))], `${cap(t)} – минуле, і є дієслово ${v.b}, тому питаємо з did.`, TIME, [t]); },
        () => { const p = asked(), v = action(REGULAR); return task(`Did ${low(p)} ___ ${v.o} ${pick(PAST)}?`, [v.b, v.ed, v.s], `Після did дієслово просте, без -ed: ${v.b}.`, base, ['Did']); },
        () => { const p = asked(), t = pick(PAST); return task(`___ ${low(p)} at the ${pick(TOWN)} ${t}?`, [cap(was(p)), 'Did', cap(badWas(p))], `Тут немає дієслова на зразок play, тому питаємо з ${was(p)}.`, 'Яке слово підказало: was чи were?', subject(p)); },
        () => { const p = anyone(), v = action(REGULAR); return task(`${p.t} didn’t ___ ${v.o} ${pick(PAST)}.`, [v.b, v.ed, v.s], `Після didn’t дієслово просте, без -ed: ${v.b}.`, base, ['didn’t']); },
        () => { const p = anyone(), v = action(REGULAR), t = pick(PAST); return task(`${p.t} ___ ${v.b} ${v.o} ${t}.`, ['didn’t', not(does(p)), not(was(p))], `${cap(t)} – минуле, тому «ні» – didn’t.`, TIME, [t]); },
        () => {
          const p = asked(), r = p === YOU ? ME : p, v = action(REGULAR), yes = Math.random() < 0.5;
          return task(`Did ${low(p)} ${v.b} ${v.o} ${pick(PAST)}? – ${yes ? 'Yes' : 'No'}, ${r.pr} ___.`, yes ? ['did', does(r), was(r)] : ['didn’t', not(does(r)), not(was(r))],
            `Питання з did, тому й відповідь: ${r.pr} ${yes ? 'did' : 'didn’t'}.`, 'Яке слово в питанні підказало відповідь?', ['Did']);
        }
      ];
    })(),
    // Рахуємо чи не рахуємо?
    '4-1': (() => {
      const form = 'Яке слово підказало: is чи are?';
      return [
        () => { const [, x] = pick(COUNT), k = pick(NUMBERS); return task(`There ___ ${k} ${x} ${pick(HERE)}.`, ['are', 'is', 'am'], `${cap(x)} рахуємо, їх багато, тому are.`, form, [k, x]); },
        () => { const x = pick(MASS); return task(`There ___ ${x} ${pick(HERE)}.`, ['is', 'are', 'am'], `${cap(x)} не рахуємо поштучно, тому is.`, form, [x]); },
        () => { const x = pick(MASS), [a, b] = two(COUNT); return task(`There is ___ ${pick(HERE)}.`, [x, a[1], b[1]], `There is кажемо про те, чого не рахуємо: ${x}.`, WHY, ['is']); },
        () => { const c = pick(COUNT), k = pick(NUMBERS); return task(`There are ${k} ___ ${pick(HERE)}.`, [c[1], c[0], pick(MASS)], `Їх кілька, тому додаємо -s: ${c[1]}.`, WHY, ['are', k]); },
        () => { const c = pick(COUNT); return task(`There ___ one ${c[0]} ${pick(HERE)}.`, ['is', 'are', 'am'], 'One – один, тому is.', form, ['one', c[0]]); }
      ];
    })(),
    // Some чи any?
    '4-2': (() => {
      const form = 'Яке слово підказало: some чи any?', thing = () => Math.random() < 0.5 ? { x: pick(COUNT)[1], be: 'are', no: 'much' } : { x: pick(MASS), be: 'is', no: 'many' };
      return [
        () => { const t = thing(); return task(`There ${t.be} ___ ${t.x} ${pick(HERE)}.`, ['some', 'any', t.no], 'Звичайне речення з плюсом – some.'); },
        () => { const t = thing(); return task(`There ${not(t.be)} ___ ${t.x} ${pick(HERE)}.`, ['any', 'some', t.no], `${cap(not(t.be))} – це «ні», тому any.`, form, [not(t.be)]); },
        () => { const t = thing(); return task(`${cap(t.be)} there ___ ${t.x} ${pick(HERE)}?`, ['any', t.no, 'lot'], 'Це запитання, тому any.', 'Яке слово показує, що це запитання?', [t.be]); }
      ];
    })(),
    // Much чи many?
    '4-3': (() => {
      const form = 'Яке слово підказало: much чи many?', thing = () => Math.random() < 0.5 ? { x: pick(COUNT)[1], be: 'are', bad: 'is', how: 'many', no: 'much', why: 'рахуємо' } : { x: pick(MASS), be: 'is', bad: 'are', how: 'much', no: 'many', why: 'не рахуємо' };
      return [
        () => { const t = thing(); return task(`How ___ ${t.x} ${t.be} there ${pick(HERE)}?`, [t.how, t.no, 'often'], `${cap(t.x)} ${t.why}, тому ${t.how}.`, form, [t.x, t.be]); },
        () => { const t = thing(); return task(`There ${not(t.be)} ___ ${t.x} ${pick(HERE)}.`, [t.how, t.no, 'lot'], `${cap(t.x)} ${t.why}, тому ${t.how}.`, form, [t.x, not(t.be)]); },
        () => { const t = thing(); return task(`How ${t.how} ${t.x} ___ there ${pick(HERE)}?`, [t.be, t.bad, 'do'], `${cap(t.x)} ${t.why}, тому ${t.be}.`, 'Яке слово підказало: is чи are?', [t.how, t.x]); },
        () => { const t = thing(); return task(`How ${t.how} ${t.x} ${t.be} there? – There ${not(t.be)} ___.`, [t.how, t.no, 'often'], `${cap(t.x)} ${t.why}, тому ${t.how}.`, form, [t.x, t.how, t.be, not(t.be)]); }
      ];
    })(),
    // Чашка, тарілка, пляшка
    '4-4': (() => {
      const form = 'Яке слово підказало: одна чи кілька?';
      return [
        () => { const [d, x, no] = pick(DISH); return task(`There is a ___ of ${x} ${pick(HERE)}.`, [d, d + 's', no], `Одна, тому a ${d}, без -s.`, form, ['is', 'a']); },
        () => { const [d, x, no] = pick(DISH), k = pick(NUMBERS); return task(`There are ${k} ___ of ${x} ${pick(HERE)}.`, [d + 's', d, no], `Їх кілька, тому додаємо -s: ${d}s.`, form, ['are', k]); },
        () => { const [d, x] = pick(DISH), k = pick(NUMBERS); return task(`There ___ ${k} ${d}s of ${x} ${pick(HERE)}.`, ['are', 'is', 'am'], `Рахуємо посуд: ${k} ${d}s, тому are.`, form, [k, d + 's']); },
        () => { const [d, x] = pick(DISH); return task(`There ___ a ${d} of ${x} ${pick(HERE)}.`, ['is', 'are', 'am'], `Рахуємо посуд: a ${d} – одна, тому is.`, form, ['a', d]); },
        () => { const [d, x] = pick(DISH); return task(`There is a ${d} ___ ${x} ${pick(HERE)}.`, ['of', 'at', 'to'], `Кажемо a ${d} of ${x}.`); }
      ];
    })(),
    // Запрошуємо разом
    '4-5': [
      () => { const v = action([...VERBS, GO]); return task(`Let’s ___ ${v.o}!`, [v.b, v.s, v.ing], `Після let’s дієслово просте: ${v.b}.`, 'Після якого слова дієслово просте?', ['Let’s']); },
      () => { const v = action([...VERBS, GO]); return task(`___ ${v.b} ${v.o}! – Good idea!`, ['Let’s', 'Does', 'Are'], '«Давай» – let’s.', 'Які слова показують, що це була пропозиція?', ['Good idea']); },
      () => {
        const [a, right, wrong, why] = pick([
          ['I’m hungry.', ['make a pizza', 'make a sandwich', 'eat soup'], ['wash the car', 'play chess', 'study maths'], 'Hungry – голодний, отже треба щось приготувати чи з’їсти.'],
          ['The film is at six o’clock.', ['go to the cinema'], ['go to the bank', 'go to the hospital', 'sweep the floor'], 'Film – фільм, отже йдемо в кінотеатр.'],
          ['The room isn’t clean.', ['tidy the room', 'sweep the floor', 'clean the room'], ['make a salad', 'watch TV', 'go to the park'], 'Isn’t clean – не прибрано, отже прибираємо.']
        ]);
        return task(`${a} Let’s ___!`, [pick(right), ...two(wrong)], why, WHY, [a.replace(/^(I’m|The) |\.$/g, '')]);
      }
    ]
  };

  // ---- Скласти count завдань на правило. Нещодавні речення не повторюються: en-seen { правило: […] }
  App.makeTasks = (data, rule, count, kind) => {
    const kinds = RULES[rule], ready = data.grammar.filter(g => g.rule === rule);
    if (!kinds) return shuffle(ready).slice(0, count);
    const memory = store.get('en-seen', {}), seen = memory[rule] || [], list = [], start = Math.floor(Math.random() * kinds.length);
    last = null;
    for (let i = 0; i < count; i++) {
      let k = kind === undefined ? (kinds.length === 2 ? i : start + i) % kinds.length : kind, t, key;
      for (let tries = 0; tries < 80; tries++) {
        if (tries > 30) k = Math.floor(Math.random() * kinds.length); // цей вид уже вичерпано
        t = kinds[k](tries === 0);
        key = t.question.includes('___') ? t.question : t.options[0];
        if (!seen.includes(key)) break;
      }
      seen.push(key);
      list.push({ ...t, rule, kind: k });
    }
    memory[rule] = seen.slice(-40);
    store.set('en-seen', memory);
    return list;
  };
})();
