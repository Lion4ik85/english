/* Гра «Пригоди Пікселя» для дня відпочинку: шість сцен зі словами й правилами Units 1–2.
   Балів, часу й зірок немає. Після відповіді видно ✓ або ✗ і пояснення українською, а помилка – ще й короткий мультик; далі можна спробувати ще.
   Щоразу інші місця, звірі, код і жарти. */
App.page((data, main) => {
  const { esc, shuffle, store, say } = App;
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const cap = s => s[0].toUpperCase() + s.slice(1);
  // Жарти йдуть по черзі впереміш: не повторюються, доки не покажемо всі
  const deck = list => { let left = []; return () => { if (!left.length) left = shuffle(list); return left.pop(); }; };

  // ---- Мультик: герої та предмети на маленькій сцені. Рухи – keyframes q-… у css/style.css.
  // it(картинка, x у %, y у px, рух, налаштування): t – тривалість, d – затримка, n – повтори, f – розмір, r – поворот, s – масштаб,
  // o – прозорість у спокої, fx, fy, fr – звідки прилітає. Без анімацій у системі видно кінцеву картинку.
  const it = (e, x, y, move, set = {}) => `<i style="--qx:${x};--qy:${y}px${move ? `;--qa:q-${move}` : ''}${Object.entries(set).map(([k, v]) => `;--q${k}:${v}`).join('')}">${e}</i>`;
  const toon = (items, cls = '') => `<div class="q-toon ${cls}" aria-hidden="true">${items.join('')}</div>`;
  const CAT = '🐈';

  // ---- 1. Будинок: [id, де це, переклад, картинка в кімнаті, репліки, мультик], якщо записки тут немає
  const PLACES = [
    ['roof', 'on the roof', 'на даху', '❄️', [['Brr! Help! I am a snowman now!', 'Брр! Рятуйте! Тепер я сніговик!']],
      () => toon([[12, 0], [30, .2], [66, .1], [84, .35], [48, .3]].map(([x, d]) => it('❄️', x, 8, 'from', { f: '30px', fy: '-150px', t: '1.1s', d: d + 's', n: 2 }))
        .concat(it(CAT, 50, 26, 'gone', { o: 0, t: '1.2s' }), it('⛄', 50, 22, 'pop', { f: '76px', d: '1.1s' })))],
    ['top', 'on the top floor', 'на верхньому поверсі', '😴', [['Shh! Dad is sleeping.', 'Тсс! Тато спить.'], ['And his nose is playing music!', 'А його ніс грає музику!']],
      () => toon([it('😴', 18, 24, 'pulse', { f: '64px', t: '1.2s', n: 4 }), it('🎺', 40, 34, 'shake', { t: '.3s', n: 16, r: '180deg' }),
        it('🎵', 52, 80, 'rise', { f: '26px', t: '1.2s', n: 4 }), it('🎶', 62, 70, 'rise', { f: '26px', t: '1.2s', d: '.5s', n: 4 }), it(CAT, 80, 22, 'push', { t: '1.2s', n: 4 })])],
    ['lift', 'in the lift', 'в ліфті', '🌀', [['Up! Down! Up! Down!', 'Вгору! Вниз! Вгору! Вниз!'], ['Stop! My tummy is dancing!', 'Стоп! Мій живіт танцює!']],
      () => toon([it('🔼', 22, 84, 'pulse', { f: '30px', t: '.7s', n: 5 }), it('🔽', 22, 34, 'pulse', { f: '30px', t: '.7s', d: '.35s', n: 5 }),
        it(CAT, 52, 14, 'lift', { t: '1.4s', n: 3 }), it('💫', 52, 66, 'spin', { f: '30px', t: '1s', d: '4.2s', n: 4 })], 'q-shaft')],
    ['basement', 'in the basement', 'в підвалі', '🐭', [['Help! A mouse is running after me!', 'Рятуйте! За мною біжить миша!'], ['Go home, mouse! I am the cat here!', 'Іди додому, мишо! Це я тут кіт!']],
      () => toon([it(CAT, 34, 22, 'run', { t: '1.3s', n: 4 }), it('💨', 50, 26, 'run', { f: '28px', t: '1.3s', n: 4 }), it('🐁', 66, 20, 'run', { f: '40px', t: '1.3s', n: 4 })], 'q-dark')]
  ];

  // ---- 2. Звірі та їхні справи: [картинка, зараз, зазвичай, переклад, репліки «це не я», мультик]
  const ANIMALS = [['🦉', 'owl', 'сова'], ['🐧', 'penguin', 'пінгвін'], ['🦊', 'fox', 'лисиця'], ['🐻', 'bear', 'ведмідь'], ['🐭', 'mouse', 'миша'], ['🦁', 'lion', 'лев']];
  const ACTIONS = [
    ['🍞', 'eating toast', 'eats toast', 'їсть тости', [['Not me! I am eating toast.', 'Це не я! Я їм тости.'], ['Mmm! And your note!', 'Ням! І твою записку!']],
      a => toon([it(a, 22, 22, 'pulse', { f: '60px', t: '.4s', d: '.9s', n: 5 }), it('📝', 40, 44, 'gone', { o: 0, f: '34px', t: '1.1s' }), it('📝', 38, 44, 'arc', { f: '34px', fx: '38cqw', fy: '0px', s: .55 }), it('💥', 36, 60, 'pop', { f: '24px', d: '1s' }), it(CAT, 80, 22, 'hop', { t: '.5s', d: '1s', n: 4 })])],
    ['📖', 'reading a comic', 'reads a comic', 'читає комікс', [['Not me! I am reading a comic about a silly cat.', 'Це не я! Я читаю комікс про кумедного кота.'], ['Oh! Hello, silly cat!', 'О! Привіт, кумедний коте!']],
      a => toon([it(a, 18, 22, 'shake', { f: '58px', t: '.5s', n: 5 }), it('📖', 46, 18, '', { f: '48px' }), it('🐈', 46, 68, 'pop', { f: '34px', d: '.7s', t: '.8s' }), it('⭐', 60, 90, 'pop', { f: '22px', d: '1.3s' }), it(CAT, 82, 22, 'hop', { t: '.6s', d: '1.4s', n: 3 })])],
    ['♟️', 'playing chess', 'plays chess', 'грає в шахи', [['Not me! I am playing chess with a potato.', 'Це не я! Я граю в шахи з картоплею.'], ['Oh no! The potato is good at chess!', 'О ні! Картопля добре грає в шахи!']],
      a => toon([it(a, 18, 22, 'shake', { f: '58px', t: '.4s', d: '1.4s', n: 6 }), it('♟️', 42, 20, 'hop', { f: '34px', t: '.7s', n: 2 }), it('♟️', 56, 20, 'from', { f: '34px', r: '90deg', fr: '-90deg', d: '1.2s', t: '.4s' }), it('🥔', 80, 20, 'hop', { f: '52px', t: '.5s', d: '1.4s', n: 6 }), it('👑', 80, 68, 'from', { f: '34px', fy: '-120px', d: '1.3s', t: '.6s' })])],
    ['🧹', 'sweeping the floor', 'sweeps the floor', 'підмітає підлогу', [['Not me! I am sweeping the floor.', 'Це не я! Я підмітаю підлогу.'], ['Bye-bye, cat!', 'Бувай, коте!']],
      a => toon([it(a, 36, 22, 'from', { f: '58px', fx: '-24cqw', t: '1s' }), it('🧹', 54, 18, 'sweep', { f: '50px', t: '.5s', n: 5 }), it(CAT, 88, 30, 'from', { r: '200deg', fx: '-26cqw', fy: '8px', fr: '-560deg', d: '.7s', t: '1.3s' }), it('💨', 72, 18, 'pop', { f: '30px', d: '1s' })])],
    ['🎬', 'watching a film', 'watches a film', 'дивиться фільм', [['Shh! Not me! I am watching a film about you.', 'Тсс! Це не я! Я дивлюся фільм про тебе.'], ['You are sleeping in it. It is a long film!', 'Ти там спиш. Це довгий фільм!']],
      a => toon([it(a, 18, 22, 'shake', { f: '56px', t: '.8s', n: 4 }), it('🍿', 36, 18, 'hop', { f: '34px', t: '.5s', n: 6 }), '<b class="q-screen">🐈<small>💤</small></b>'])],
    ['🎮', 'playing computer games', 'plays computer games', 'грає в комп’ютерні ігри', [['Not me! I am playing computer games.', 'Це не я! Я граю в комп’ютерні ігри.'], ['You are in my game! Jump, cat, jump!', 'Ти в моїй грі! Стрибай, коте, стрибай!']],
      a => toon([it(a, 14, 88, 'shake', { f: '40px', t: '.4s', n: 10 }), it('🎮', 30, 90, 'shake', { f: '32px', t: '.2s', n: 20 }), it(CAT, 40, 18, 'jump', { t: '1.2s', n: 4 }), it('📦', 72, 16, 'pass', { f: '34px', t: '1.2s', n: 4 }), it('⭐', 84, 92, 'pulse', { f: '26px', t: '.6s', n: 8 })], 'q-game')],
    ['✏️', 'doing homework', 'does homework', 'робить домашнє завдання', [['Not me! I am doing my maths homework.', 'Це не я! Я роблю домашнє з математики.'], ['One cat and one cat is... too many cats!', 'Один кіт і один кіт – це... забагато котів!']],
      a => toon([it(a, 13, 22, 'shake', { f: '54px', t: '.6s', d: '1.4s', n: 5 }), it(CAT, 36, 20, '', { f: '38px' }), it('➕', 50, 28, 'pop', { f: '22px', d: '.4s' }), it(CAT, 64, 20, 'pop', { f: '38px', d: '.7s' }),
        ...[[78, 20, 1.2], [90, 24, 1.4], [70, 66, 1.6], [84, 70, 1.8], [50, 72, 2]].map(([x, y, d]) => it(CAT, x, y, 'pop', { f: '32px', d: d + 's' }))])],
    ['🍽️', 'washing up', 'washes up', 'миє посуд', [['Not me! I am washing up.', 'Це не я! Я мию посуд.'], ['Oops! You are not a plate!', 'Ой! Ти ж не тарілка!']],
      a => toon([it(a, 18, 22, 'pulse', { f: '58px', t: '.5s', n: 6 }), it('🍽️', 42, 20, '', { f: '36px' }), it(CAT, 74, 22, 'shake', { t: '.3s', n: 12 }), it('🧽', 74, 48, 'scrub', { f: '30px', t: '.5s', n: 7 }),
        ...[[62, 0], [70, .4], [80, .2], [88, .6]].map(([x, d]) => it('', x, 60, 'rise', { t: '1.4s', d: d + 's', n: 3 }).replace('<i ', '<i class="q-bub" '))])]
  ];
  const LAZY = [ACTIONS[3], ACTIONS[6], ACTIONS[7]]; // цього Піксель не любить
  const FUN = [['😴', '', 'sleeps on the chess board', 'спить на шахівниці'], ACTIONS[0], ACTIONS[4], ACTIONS[5]];

  // ---- 3. Питання з помилкою: замість ключа у Пікселя летить щось інше. [предмет і слова звіра, відповідь Пікселя, мультик]
  const thrown = (a, e, more, cat = it(CAT, 78, 22, 'shake', { t: '.2s', d: '1s', n: 4 }), set = {}) =>
    toon([it(a, 18, 22, 'swing', { f: '58px', t: '.6s' }), cat, it(e, 76, 58, 'arc', { f: '38px', fx: '-56cqw', fy: '10px', t: '1s', ...set }), ...more]);
  const wrongGift = deck([
    [['The key? Here is my old sock!', 'Ключ? Ось моя стара шкарпетка!'], ['Yuck! Wash it, please!', 'Фу! Помий її, будь ласка!'],
      a => thrown(a, '🧦', [it('🤢', 90, 84, 'pop', { f: '26px', d: '1.2s' }), it('〰️', 70, 96, 'rise', { f: '20px', d: '1.2s', t: '1s', n: 3 })])],
    [['The key? Here is a fish!', 'Ключ? Ось риба!'], ['Mmm! Thank you! What key?', 'Ням! Дякую! Який ключ?'],
      a => thrown(a, '🐟', [it('❤️', 88, 70, 'rise', { f: '26px', d: '1.1s', t: '1.1s', n: 3 }), it('❤️', 70, 80, 'rise', { f: '20px', d: '1.5s', t: '1.1s', n: 3 })], it(CAT, 80, 22, 'hop', { t: '.5s', d: '1s', n: 5 }), { r: '20deg' })],
    [['The key? Here is a cake!', 'Ключ? Ось торт!'], ['Splat! There is cake in my ears!', 'Шльоп! У мене торт у вухах!'],
      a => thrown(a, '🎂', [it('💥', 77, 50, 'flash', { o: 0, f: '80px', d: '.95s', t: '.5s' }), it('🍓', 62, 14, 'from', { f: '20px', fx: '16cqw', fy: '-50px', d: '1s', t: '.5s' }), it('🍰', 91, 14, 'from', { f: '24px', fx: '-12cqw', fy: '-50px', d: '1s', t: '.5s' })], undefined, { r: '180deg' })],
    [['The key? Here is a balloon!', 'Ключ? Ось повітряна кулька!'], ['Help! I am flying! Bye-bye!', 'Рятуйте! Я лечу! Бувайте!'],
      a => toon([it(a, 18, 22, 'hop', { f: '58px', t: '.6s', n: 3 }), it('🎈', 72, 92, 'float', { f: '44px', t: '2.4s' }), it(CAT, 74, 52, 'float', { f: '42px', t: '2.4s' }), it('☁️', 46, 100, 'from', { f: '34px', fx: '20cqw', t: '3s' })])],
    [['The key? Here is a drum!', 'Ключ? Ось барабан!'], ['Boom! Boom! My ears!', 'Бум! Бум! Мої вуха!'],
      a => toon([it(a, 18, 22, 'hop', { f: '58px', t: '.4s', n: 8 }), it('🥁', 44, 18, 'pulse', { f: '48px', t: '.4s', n: 8 }), it('🎵', 56, 74, 'rise', { f: '24px', t: '.8s', n: 4 }), it('💢', 90, 78, 'pulse', { f: '24px', t: '.4s', n: 8 }), it(CAT, 80, 22, 'jump', { t: '.8s', n: 4 })], 'q-quake')]
  ]);

  // ---- 4. Двері сердяться на неправду: [двері, Піксель, мультик]
  const wrongTruth = deck([
    [['No! That is not Pixel!', 'Ні! Це не про Пікселя!'], ['Ouch! I am a cat pizza!', 'Ой! Я котяча піца!'],
      () => toon([it('🚪', 44, 16, 'slam', { f: '88px', t: '1s' }), it('💥', 74, 30, 'flash', { o: 0, f: '70px', d: '.75s', t: '.5s' }), it(CAT, 78, 4, 'flat', { f: '52px', d: '.75s', t: '.4s' }).replace('<i ', '<i class="q-flat" '), it('⭐', 70, 56, 'pop', { f: '20px', d: '1.2s' }), it('⭐', 86, 62, 'pop', { f: '20px', d: '1.4s' })])],
    [['Ha-ha-ha! No! Oh! Where is my nose?', 'Ха-ха-ха! Ні! Ой! А де мій ніс?'], ['Here it is! I am a clown now!', 'Ось він! Тепер я клоун!'],
      () => toon([it('🚪', 26, 16, 'shake', { f: '88px', t: '.25s', n: 8 }), it(CAT, 78, 22, 'hop', { f: '56px', t: '.5s', d: '2.2s', n: 4 }), '<i class="q-nose" style="--qx:69;--qy:42px;--qa:q-roll;--qt:1.4s;--qd:.8s;--qfx:-38cqw"></i>', it('🎉', 90, 84, 'pop', { f: '28px', d: '2.2s' })])],
    [['No! I am going for a walk. Bye-bye!', 'Ні! Я йду гуляти. Бувай!'], ['Stop! Doors don’t have legs!', 'Стій! У дверей немає ніг!'],
      () => toon([it('🚪', 34, 26, 'run', { f: '78px', t: '2s', n: 2 }), it('👟', 28, 10, 'run', { f: '26px', t: '2s', n: 2 }), it('👟', 40, 10, 'run', { f: '26px', t: '2s', n: 2 }), it(CAT, 78, 22, 'hop', { t: '.5s', n: 8 })])],
    [['No! Open me again!', 'Ні! Відчини мене ще раз!'], ['A door, and a door, and a door... Help!', 'Двері, і двері, і двері... Рятуйте!'],
      () => toon([88, 70, 54, 40, 28].map((f, i) => it('🚪', [15, 34, 49, 61, 70][i], 16, 'pop', { f: f + 'px', d: i * .35 + 's' })).concat(it(CAT, 86, 22, 'shake', { t: '.3s', d: '1.6s', n: 6 })))]
  ]);

  // ---- 5. Скриня з характером: [скриня, Піксель, мультик]
  const wrongCode = deck([
    [['Aaa... aaa... ACHOO!', 'Ааа... ааа... АПЧХИ!'], ['Look! It is Dad’s sock!', 'Дивись! Це татова шкарпетка!'],
      () => toon([it('🧰', 24, 18, 'sneeze', { f: '62px', t: '1.2s' }), it('💨', 44, 34, 'pop', { f: '36px', d: '1s' }), it(CAT, 82, 22, 'push', { t: '.8s', d: '1.1s' }),
        ...[['🧦', 80, 58, 0], ['🍞', 52, 90, .1], ['🐟', 62, 14, .2], ['🎾', 94, 96, .15], ['✏️', 40, 96, .05]].map(([e, x, y, d]) => it(e, x, y, 'from', { f: '28px', fx: `${24 - x}cqw`, fy: `${y - 40}px`, fr: '-360deg', t: '.7s', d: 1 + d + 's' }))])],
    [['Snap! Mmm, a sandwich!', 'Клац! Ням, бутерброд!'], ['Ouch! It is not a sandwich! It is my tail!', 'Ой! Це не бутерброд! Це мій хвіст!'],
      () => toon([it(CAT, 48, 22, 'yelp', { f: '56px', t: '1s', d: '.8s', n: 2 }), it('🧰', 80, 18, 'bite', { f: '58px', t: '.8s' }), it('💥', 64, 40, 'flash', { o: 0, f: '50px', d: '.7s', t: '.5s' })])],
    [['Buuurp! Sorry! I always eat socks for breakfast.', 'Бе-е-е! Вибач! Я завжди їм шкарпетки на сніданок.'], ['Phew! Open the window!', 'Фу! Відчини вікно!'],
      () => toon([it('🧰', 24, 18, 'sneeze', { f: '62px', t: '1s' }), it('💨', 50, 34, 'from', { f: '54px', fx: '-20cqw', t: '1s', d: '.8s' }), it('🧦', 38, 78, 'arc', { f: '26px', fx: '-14cqw', fy: '40px', d: '.8s', t: '.8s' }), it(CAT, 84, 26, 'from', { r: '25deg', fx: '-12cqw', fr: '-25deg', d: '1.3s', t: '.5s' }), it('🤢', 92, 84, 'pop', { f: '26px', d: '1.7s' })])],
    [['Boo! No! I am sleeping here!', 'Бу! Ні! Я тут сплю!'], ['Aaah! Sorry, ghost! Good night!', 'Ааа! Вибач, привиде! На добраніч!'],
      () => toon([it('🧰', 30, 14, 'shake', { f: '58px', t: '.3s', n: 4 }), it('👻', 30, 66, 'from', { f: '58px', fy: '60px', d: '.9s', t: '.4s' }), it(CAT, 78, 22, 'yelp', { f: '52px', t: '.8s', d: '1s', n: 3 }), it('💤', 48, 104, 'pop', { f: '24px', d: '2.6s' })], 'q-dark')]
  ]);

  // ---- Радість, коли все правильно
  const spark = (d = .4) => [[14, 92], [88, 88], [30, 104], [72, 108]].map(([x, y], i) => it('✨', x, y, 'pulse', { f: '24px', t: '.7s', d: d + i * .15 + 's', n: 4 }));
  const WIN = {
    note: () => toon([it(CAT, 50, 22, 'hop', { f: '58px', t: '.5s', n: 5 }), it('📝', 50, 84, 'pop', { f: '40px', d: '.2s' }), ...spark()]),
    hug: a => toon([it(a, 38, 22, 'from', { f: '56px', fx: '-34cqw', t: '.7s' }), it(CAT, 62, 22, 'from', { f: '56px', fx: '34cqw', t: '.7s' }), ...[44, 52, 60].map((x, i) => it('❤️', x, 78, 'rise', { f: '26px', t: '1.2s', d: .6 + i * .25 + 's', n: 3 }))]),
    chat: a => toon([it(a, 26, 22, 'shake', { f: '58px', t: '.5s', n: 4 }), it('💬', 46, 74, 'pop', { f: '34px', d: '.3s' }), it(CAT, 76, 22, 'hop', { t: '.6s', d: '.5s', n: 3 })]),
    key: a => toon([it(a, 20, 22, 'swing', { f: '58px', t: '.6s' }), it(CAT, 78, 22, 'hop', { f: '54px', t: '.5s', d: '1s', n: 4 }), it('🔑', 77, 74, 'arc', { f: '42px', fx: '-54cqw', fy: '30px', t: '1s' }), ...spark(1)]),
    nod: () => toon([it('🚪', 32, 16, 'pulse', { f: '88px', t: '.5s', n: 3 }), it('👍', 50, 70, 'pop', { f: '36px', d: '.4s' }), it(CAT, 76, 22, 'hop', { t: '.5s', n: 4 })]),
    open: () => toon([it('🚪', 46, 16, 'open', { f: '92px', t: '1.2s' }), it(CAT, 62, 18, 'from', { f: '48px', fx: '40cqw', t: '1.6s', d: '.4s' }), ...spark(.8)], 'q-glow'),
    chest: () => toon([it('🧰', 50, 12, 'pulse', { f: '66px', t: '.4s', n: 3 }), it('🎁', 50, 80, 'from', { f: '50px', fy: '70px', d: '.7s', t: '.6s' }), it(CAT, 82, 18, 'hop', { t: '.5s', d: '.9s', n: 5 }), ...spark(.9)], 'q-glow')
  };

  // слово частоти: переклад у реченні, скільки днів, переклад окремо, скільки разів на тиждень
  const OFTEN = { always: ['завжди', 7, 'завжди', 'всі 7 днів'], usually: ['зазвичай', 5, 'зазвичай', '5 днів із 7'], sometimes: ['іноді', 2, 'іноді', '2 дні з 7'], never: ['ніколи не', 0, 'ніколи', 'жодного дня'] };
  const LESSONS = ['science', 'music', 'maths', 'PE', 'art', 'English'];
  // Кінцівки: id, картинка, вибір, переклад, мультик (звір 1, звір 2), що сталося
  const dancers = (a, b, t) => [it(a, 14, 24, 'dance', { f: '50px', t, n: 30 }), it(b, 86, 24, 'dance', { f: '50px', t, d: '.3s', n: 30 })];
  const ENDS = [
    ['music', '🎸', 'a guitar', 'гітара',
      (a, b) => toon([...dancers(a, b, '.6s'), it(CAT, 44, 24, 'dance', { f: '60px', t: '.4s', n: 40 }), it('🎸', 60, 28, 'shake', { f: '46px', t: '.3s', n: 50 }), ...['🎵', '🎶', '🎵', '🎶'].map((e, i) => it(e, 24 + i * 18, 84, 'rise', { f: '26px', t: '1.6s', d: i * .4 + 's', n: 9 }))], 'q-disco'),
      ['Pixel is playing music now.', 'Піксель зараз грає музику.'], ['Everybody is dancing, and Dad is singing!', 'Усі танцюють, а тато співає!']],
    ['chess', '♟️', 'a chess board', 'шахівниця',
      (a, b) => toon([it(a, 14, 24, 'shake', { f: '48px', t: '.9s', n: 12 }), it(b, 86, 24, 'shake', { f: '48px', t: '.9s', d: '.4s', n: 12 }), '<b class="q-board"></b>', it(CAT, 50, 36, 'pulse', { f: '58px', t: '2s', n: 8 }), ...[0, 1, 2].map(i => it('💤', 60 + i * 5, 78 + i * 10, 'rise', { f: 22 + i * 5 + 'px', t: '2s', d: i * .6 + 's', n: 7 })), it('♟️', 30, 12, 'from', { f: '26px', r: '90deg', fx: '14cqw', fy: '-40px', fr: '-360deg', d: '.5s' }), it('♟️', 70, 12, 'from', { f: '26px', r: '-90deg', fx: '-14cqw', fy: '-40px', fr: '360deg', d: '.8s' })]),
      ['Look! Pixel is sleeping on the chess board.', 'Дивись! Піксель спить на шахівниці.'], ['She never plays. She always sleeps!', 'Вона ніколи не грає. Вона завжди спить!']],
    ['broom', '🧹', 'a broom', 'мітла',
      (a, b) => toon([it(a, 12, 24, 'hop', { f: '46px', t: '.7s', n: 14 }), it(b, 88, 24, 'hop', { f: '46px', t: '.7s', d: '.35s', n: 14 }), it(CAT, 46, 22, 'patrol', { f: '56px', t: '3s', n: 4 }), it('🧹', 58, 18, 'patrol', { f: '46px', t: '3s', n: 4 }), it('💨', 34, 14, 'pulse', { f: '26px', t: '.6s', n: 16 }), it('😱', 50, 96, 'pop', { f: '32px', d: '.8s' })]),
      ['Oh no! Pixel is sweeping the floor!', 'О ні! Піксель підмітає підлогу!'], ['Mum is laughing. Happy New Year!', 'Мама сміється. З Новим роком!']]
  ];

  main.innerHTML = `<section class="sun"><div class="wrap narrow"><h1>Пригоди Пікселя</h1>
    <div id="stage" class="quest" tabindex="-1" role="region" aria-label="Гра"></div></div></section>`;
  const S = document.getElementById('stage');
  let step = 0, shown = 1, friend, witness; // хто має підказку і хто має ключ

  // ---- Спільне для сцен. Репліка: [англійською, українською]; переклад відкриває сама дитина
  const bubble = (who, lines) => `<div class="q-say"><span class="q-who" aria-hidden="true">${who}</span><div>${lines.map(l => App.line(...l)).join('')}</div></div>`;
  const read = lines => say(lines.map(l => l[0]));
  // Відповідь гри на вибір: правильно чи ні й чому (українською), мультик, репліки [хто, рядки] одразу з перекладом
  const tell = (ok, why, picture, ...parts) => {
    const box = S.querySelector('.q-out');
    box.innerHTML = `<div class="q-verdict ${ok ? 'yes' : 'no'}"><b>${ok ? '✓ Правильно!' : '✗ Неправильно'}</b><div>${App.mixed(why)}</div></div>` + picture + parts.map(p => bubble(...p)).join('') + (ok ? '' : '<button type="button" class="go" id="retry">Спробувати ще</button>');
    if (!ok) document.getElementById('retry').onclick = () => { App.stop(); box.innerHTML = ''; S.focus({ preventScroll: true }); S.scrollIntoView(); }; // назад до підказки
    read(parts.flatMap(p => p[1]));
    box.scrollIntoView({ block: box.offsetHeight > innerHeight * .8 ? 'start' : 'nearest' }); // ✓ чи ✗ має бути на екрані
  };
  const oops = b => { // кнопка здригається й лишається з хрестиком
    S.querySelectorAll('.q-last').forEach(x => x.classList.remove('q-last'));
    b.classList.remove('q-no');
    void b.offsetWidth;
    b.classList.add('q-no', 'q-last');
  };
  // Підсвічує речення сцени, у якому є відповідь: номер рядка або нічого
  const look = i => S.querySelector('.q-say').querySelectorAll('.ln').forEach((l, n) => l.classList.toggle('q-look', n === i));

  function scene({ title, who, lines, body, mood = '' }) {
    App.stop();
    S.innerHTML = `<div class="q-steps" role="img" aria-label="Сцена ${step} з 6">${[1, 2, 3, 4, 5, 6].map(i => `<i${i <= step ? ' class="on"' : ''}>🐾</i>`).join('')}<b style="--to:${step};--was:${shown}">🐈</b></div>
      <div class="q-title">${title}</div>${bubble(who, lines).replace('q-who', 'q-who ' + mood)}
      <div class="row"><button type="button" data-tr aria-pressed="false">Показати переклад</button></div>
      ${body}<div class="q-out" role="status"></div>`;
    shown = step;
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
    S.innerHTML = `${toon([it(CAT, 40, 24, 'patrol', { f: '64px', t: '4s', n: 6 }), it('🎁', 82, 20, 'gone', { o: 0, f: '50px', t: '1.4s' }), it('💨', 82, 24, 'pop', { f: '40px', d: '1.3s' }), it('❓', 40, 92, 'pop', { f: '36px', d: '1.7s' })])}<div class="big">Подарунок Пікселя зник!</div>
      <div>Допоможи його знайти. Читай або слухай підказки: натисни на речення, і воно прозвучить.</div>
      <div>Балів немає. Помилишся – гра пояснить чому, і можна спробувати ще раз.</div>
      ${found ? `<div><b>Знайдено кінцівок: ${found} з ${ENDS.length}.</b></div>` : ''}
      <div class="row"><button type="button" class="go" id="go">Почати</button></div>`;
    document.getElementById('go').onclick = () => { step = 1; house(); };
  }

  // ---- 1. Будинок: де підказка
  function house() {
    const right = pick(PLACES), others = shuffle(PLACES.filter(p => p !== right));
    scene({
      title: 'Знайди місце в будинку', who: '📝', mood: 'q-wave',
      lines: [['Hello, Pixel! Look for my note.', 'Привіт, Пікселю! Шукай мою записку.'], ...others.map(p => [`It is not ${p[1]}.`, `Вона не ${p[2]}.`])],
      body: `<div class="q-house">${PLACES.map(p => `<button type="button" class="q-${p[0]}" data-p="${p[0]}" aria-label="${esc(p[1].replace(/^(in|on) /, ''))}"><span aria-hidden="true"></span></button>`).join('')}<div class="q-ground" aria-hidden="true">🪟 🚪 🪟</div><div class="q-snow" aria-hidden="true">${[8, 24, 41, 58, 76, 92].map((x, i) => `<i style="left:${x}%;animation-delay:${-i * 1.1}s">❄</i>`).join('')}</div></div>`
    });
    const box = S.querySelector('.q-house');
    box.onclick = e => {
      const b = e.target.closest('[data-p]');
      if (!b) return;
      box.querySelectorAll('[data-p]').forEach(x => { x.firstElementChild.textContent = x.classList.contains('q-no') ? '❌' : ''; });
      const p = PLACES.find(x => x[0] === b.dataset.p), ok = p === right;
      b.firstElementChild.textContent = ok ? '🐈📝' : '🐈❌';
      if (!ok) {
        b.disabled = true;
        oops(b);
        look(1 + others.indexOf(p));
        tell(false, `Записки тут немає. Перечитай: It is not ${p[1]}. Це означає «не ${p[2]}».`, p[5](), ['🐈', p[4]]);
        return;
      }
      look();
      lock(box);
      tell(true, `Три місця не підходять, тож записка ${p[2]}.`, WIN.note(), ['🐈', [[`Yes! The note is ${p[1]}.`, `Так! Записка ${p[2]}.`]]]);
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
      title: 'Прочитай записку. Хто мій друг?', who: '📝', mood: 'q-wave',
      lines: [[`My friend usually ${acts[1][2]}.`, `Мій друг зазвичай ${acts[1][3]}.`], [`But now my friend is ${acts[0][1]}.`, `Але зараз мій друг ${acts[0][3]}.`], ['Who is my friend?', 'Хто мій друг?']],
      body: buttons(cards.map((c, i) => `<button type="button" data-i="${i}" aria-label="the ${c.a[1]}, ${c.act[1]}"><span class="q-pic" aria-hidden="true"><i>${c.a[0]}</i><i>${c.act[0]}</i></span></button>`), 'q-cards q-busy')
    });
    const box = S.querySelector('.q-cards');
    box.onclick = e => {
      const b = e.target.closest('[data-i]');
      if (!b) return;
      const c = cards[b.dataset.i];
      if (c.a !== friend) {
        b.disabled = true;
        oops(b);
        look(1);
        tell(false, c.act === acts[1] ? 'Це друг робить usually – зазвичай. А треба знайти, що він робить now – зараз.' : 'Про це в записці немає. Перечитай, що друг робить now – зараз.', c.act[5](c.a[0]), [c.a[0], c.act[4]]);
        return;
      }
      lock(box);
      b.classList.add('good');
      look();
      tell(true, `Now – зараз. Друг зараз ${c.act[3]}.`, WIN.hug(c.a[0]), [c.a[0], [['Yes, it is me! Hello, Pixel!', 'Так, це я! Привіт, Пікселю!'], ['Ask me a question.', 'Постав мені питання.']]]);
      next(ask);
    };
  }

  // ---- 3. Питання: друг розуміє лише правильне
  function ask() {
    const other = `the ${witness[1]}`;
    const rounds = [
      { q: 'you have the key?', uk: 'У тебе є ключ?', right: 'Do', hint: 'З you питаємо Do.', yes: [['No, I don’t.', 'Ні.'], [`Ask about ${other}.`, `Запитай про іншого звіра: ${witness[2]}.`]] },
      { q: `${other} have the key?`, uk: `Ключ має ${witness[2]}?`, right: 'Does', hint: `${cap(other)} – це he або she, тому питаємо Does.`, yes: [[`Yes! ${cap(other)} has the key.`, `Так! Ключ має ${witness[2]}.`], ['Here it is!', 'Ось він!']] }
    ];
    let i = 0;
    const round = () => {
      const r = rounds[i];
      scene({
        title: 'Постав питання. Звір зрозуміє лише правильне', who: friend[0], mood: 'q-nod',
        lines: i ? [[`Ask about ${other}.`, `Запитай про іншого звіра: ${witness[2]}.`]] : [['What is your question?', 'Яке в тебе питання?']],
        body: `<div class="big" lang="en"><span id="gap">___</span> ${esc(r.q)}</div><div class="q-uk">${esc(r.uk)}</div>${buttons(shuffle(['Do', 'Does', 'Is']).map(w => `<button type="button" lang="en">${w}</button>`))}`
      });
      const box = S.querySelector('.q-opts');
      box.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.textContent !== r.right) {
          const [says, cat, picture] = wrongGift();
          b.disabled = true;
          oops(b);
          tell(false, b.textContent === 'Is' ? 'Звір не зрозумів. У питанні є дія have, тому Is не підходить. Вибери Do або Does.' : `Звір не зрозумів. ${r.hint}`, picture(friend[0]), [friend[0], [says]], ['🐈', [cat]]);
          return;
        }
        lock(box);
        b.classList.add('good');
        document.getElementById('gap').textContent = r.right;
        tell(true, r.hint, i ? WIN.key(witness[0]) : WIN.chat(friend[0]), [friend[0], r.yes]);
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
        title: 'Подивися на тиждень Пікселя й скажи дверям правду', who: '🚪', mood: 'q-nod',
        lines: [i ? ['Good! Tell me more.', 'Добре! Розкажи ще.'] : ['I am a magic door. Tell me about Pixel!', 'Я чарівні двері. Розкажи мені про Пікселя!']],
        body: `<div class="q-week" role="img" aria-label="${count} з 7 днів">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, n) => `<div style="animation-delay:${n * .1}s"><b>${d}</b><span>${days.includes(n) ? act[0] : '–'}</span></div>`).join('')}</div>
          ${count ? '' : `<div class="q-none" aria-hidden="true">${act[0]} – 0 з 7</div>`}
          ${buttons(shuffle([often, ...others]).map(f => `<button type="button" lang="en" data-f="${f}">Pixel ${f} ${esc(act[2])}.</button>`), 'q-opts q-long')}`
      });
      const box = S.querySelector('.q-opts');
      box.onclick = e => {
        const b = e.target.closest('[data-f]');
        if (!b) return;
        if (b.dataset.f !== often) {
          const [says, cat, picture] = wrongTruth();
          b.disabled = true;
          oops(b);
          S.querySelector('.q-week').classList.add('q-look');
          tell(false, `${cap(b.dataset.f)} – ${OFTEN[b.dataset.f][2]}. А Піксель ${count ? 'робить це' : 'не робить цього'} ${OFTEN[often][3]}. Порахуй малюнки.`, picture(), ['🚪', [says]], ['🐈', [cat]]);
          return;
        }
        lock(box);
        b.classList.add('good');
        tell(true, `${cap(often)} – ${OFTEN[often][2]}: ${OFTEN[often][3]}.`, i ? WIN.open() : WIN.nod(), ['🚪', [[`Yes! Pixel ${often} ${act[2]}.`, `Так! Піксель ${OFTEN[often][0]} ${act[3]}.`], i ? ['Come in!', 'Заходь!'] : ['Ha-ha-ha! I know this cat!', 'Ха-ха-ха! Знаю я цього кота!']]]);
        if (i) next(chest); else next(() => { step--; i = 1; round(); });
      };
    };
    round();
  }

  // ---- 5. Скриня: порядок уроків – це код
  function chest() {
    const word = name => data.words.flatMap(t => t.words).find(w => w[0] === name);
    const code = shuffle(LESSONS).slice(0, 4), [a, b, c, d] = code, uk = code.map(x => word(x)[2]);
    const [lines, clue] = pick([ // речення й номер речення-підказки до кожного уроку
      [[[`First, I have ${a}.`, `Спочатку в мене ${uk[0]}.`], [`Then I have ${b}.`, `Потім у мене ${uk[1]}.`], [`After ${b}, I have ${c}.`, `Після уроку «${uk[1]}» у мене ${uk[2]}.`], [`After ${c}, I have ${d}.`, `Після уроку «${uk[2]}» у мене ${uk[3]}.`]], [1, 2, 3, 4]],
      [[[`First, I have ${a}.`, `Спочатку в мене ${uk[0]}.`], [`I have ${b} before ${c}.`, `Урок «${uk[1]}» перед уроком «${uk[2]}».`], [`I have ${d} after ${c}.`, `Урок «${uk[3]}» після уроку «${uk[2]}».`]], [1, 2, 2, 3]]
    ]);
    scene({
      title: 'Натисни малюнки по черзі, і скриня відчиниться', who: '🧰', mood: 'q-rattle',
      lines: [['This is my school day.', 'Це мій шкільний день.'], ...lines],
      body: `<div class="q-code" aria-hidden="true">${code.map(() => '<span>?</span>').join('')}</div>${buttons(shuffle(code).map(x => `<button type="button" data-w="${esc(x)}" aria-label="${esc(x)}"><span class="q-pic" aria-hidden="true">${App.icon(word(x)[3])}</span></button>`), 'q-cards q-four')}`
    });
    const box = S.querySelector('.q-cards'), slots = [...S.querySelectorAll('.q-code span')];
    let k = 0;
    box.onclick = e => {
      const btn = e.target.closest('[data-w]');
      if (!btn) return;
      if (btn.dataset.w !== code[k]) {
        const [says, cat, picture] = wrongCode(), why = k ? `Після уроку «${uk[k - 1]}» іде інший. Перечитай підсвічене речення й почни спочатку.` : 'Перший урок інший. First – спочатку. Перечитай підсвічене речення.';
        look(clue[k]);
        k = 0;
        slots.forEach(s => { s.textContent = '?'; s.classList.remove('in'); });
        box.querySelectorAll('button').forEach(x => { x.disabled = false; });
        oops(btn);
        tell(false, why, picture(), ['🧰', [says]], ['🐈', [cat, ['Start again.', 'Почни спочатку.']]]);
        return;
      }
      S.querySelectorAll('.q-no').forEach(x => x.classList.remove('q-no', 'q-last'));
      look();
      btn.disabled = true;
      slots[k].textContent = word(code[k])[3];
      slots[k].classList.add('in');
      if (++k < code.length) { S.querySelector('.q-out').innerHTML = ''; say(btn.dataset.w); return; }
      tell(true, 'Усі уроки по порядку, скриня відчинилася.', WIN.chest(), ['🧰', [['Click! I am open!', 'Клац! Я відчинилася!']]]);
      next(present);
    };
  }

  // ---- 6. Подарунок: вибір і кінцівка
  function present() {
    const found = store.get('en-quest', {});
    scene({
      title: 'Що в коробці? Вибери подарунок для Пікселя', who: '🎁', mood: 'q-rattle',
      lines: [['The present is here!', 'Подарунок тут!'], ['What is it?', 'Що це?']],
      body: buttons(ENDS.map(x => `<button type="button" data-e="${x[0]}"><span class="q-pic" aria-hidden="true"><i>${x[1]}</i></span><span lang="en">${x[2]}</span>${found[x[0]] ? '<span class="vh">вже було</span><span aria-hidden="true">✓</span>' : ''}</button>`), 'q-cards q-busy')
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
    const confetti = Array.from({ length: 18 }, (_, i) => `<u style="left:${(i * 37) % 100}%;background:${['#ffd23f', '#ff5d8f', '#4cc9f0', '#7bd389', '#b388ff'][i % 5]};animation-delay:${(i % 9) * .22}s"></u>`).join('');
    scene({
      title: n === ENDS.length ? 'Усі кінцівки знайдено!' : `Кінцівок знайдено: ${n} з ${ENDS.length}`, who: friend[0], mood: 'q-nod', lines: end.slice(5),
      body: `<div class="q-final">${end[4](friend[0], witness[0])}<div class="q-confetti" aria-hidden="true">${confetti}</div></div>
        <div>${n === ENDS.length ? 'Молодець! Можна грати ще: місця, звірі, код і жарти щоразу інші.' : 'Спробуй ще раз: у коробці може бути інше.'}</div>
        <div class="q-home"><b>Гра вдома.</b> Сховай щось і підкажи рідним англійською: ${App.mixed('It is not in the lift.')} ${App.mixed('It is under the bed!')}</div>
        <div class="row"><button type="button" class="go" id="again">Грати ще раз</button><a class="btn" href="index.html">На головну</a></div>`
    });
    document.getElementById('again').onclick = () => { step = 1; house(); };
  }
  intro();
});
