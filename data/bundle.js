// Створено tools/build-data.ps1 з data/*.json. Не редагуйте вручну.
window.SITE_DATA = {
"lessons": [
{
"unit": 1,
"name": "У школі",
"rules": [
  {"title": "Завжди чи зараз?",
   "map": [{"table": "verb", "red": ["do.yes", "does.yes"], "note": "Звична дія: просто дієслово, а для he, she, it – із -s."}, {"table": "be", "red": ["am.yes", "is.yes", "are.yes"], "word": ["playing", "playing"], "unlearned": ["past"], "note": "Дія зараз: am, is, are і дієслово з -ing: He is playing."}],
   "text": "Звичну дію кажемо просто: play. Для he, she, it додаємо -s: plays. Якщо дія відбувається просто зараз, беремо am / is / are і дієслово з -ing: is playing.",
   "hint": "Підказки. Звична дія: always, every day, on Mondays. Зараз: now, Look!",
   "examples": [
     ["I play chess every day.", "Я граю в шахи щодня."],
     ["She plays chess on Mondays.", "Вона грає в шахи щопонеділка."],
     ["Look! She is playing chess now.", "Дивись! Вона зараз грає в шахи."],
     ["Tom reads comics every evening.", "Том читає комікси щовечора."],
     ["We are reading now.", "Ми зараз читаємо."]
   ]},
  {"title": "Як додати -s",
   "map": [{"table": "verb", "red": ["does.yes"], "note": "Буква -s з’являється лише тут."}],
   "text": "Зазвичай просто -s: read – reads. Після sh, ch, s, x та o додаємо -es: wash – washes, go – goes. Якщо слово закінчується на y, дивись на букву перед y: play – plays, але study – studies.",
   "compare": [["play", "plays"], ["study", "studies"]],
   "examples": [
     ["He goes to school at eight.", "Він іде до школи о восьмій."],
     ["Mum washes the car.", "Мама миє машину."],
     ["Anna studies English.", "Анна вивчає англійську."]
   ]},
  {"title": "Запитання і «ні»",
   "map": [{"table": "verb", "red": ["do.ask", "does.ask", "do.no", "does.no"], "note": "Питаємо з do, does. Кажемо «ні» з don’t, doesn’t."}],
   "text": "Про звичну дію питаємо з do, а для he, she, it – з does. Кажемо «ні»: don’t або doesn’t. Після does і doesn’t буква -s уже не потрібна.",
   "examples": [
     ["Do you like maths?", "Ти любиш математику?"],
     ["Does he like art?", "Він любить малювання?"],
     ["I don’t like soup.", "Я не люблю суп."],
     ["She doesn’t play football.", "Вона не грає у футбол."]
   ]},
  {"title": "Good at: у мене добре виходить",
   "map": [{"table": "be", "red": ["am.yes", "is.yes", "are.yes", "am.no", "is.no", "are.no"], "word": ["good at", "good at maths"], "note": "Good at стоїть після am, is, are: I am good at maths."}],
   "text": "Кажемо good at, а якщо не виходить – not good at.",
   "examples": [
     ["I’m good at maths.", "У мене добре з математикою."],
     ["He’s not good at art.", "У нього погано з малюванням."],
     ["Are you good at PE?", "У тебе добре з фізкультурою?"]
   ]},
  {"title": "Що спочатку, що потім",
   "text": "First – спочатку, then – потім, before – перед, after – після.",
   "examples": [
     ["First, I have English.", "Спочатку в мене англійська."],
     ["Then I have music.", "Потім у мене музика."],
     ["We wash our hands before lunch.", "Ми миємо руки перед обідом."],
     ["I do my homework after school.", "Я роблю домашнє завдання після школи."]
   ]}
],
"story": {"title": "Robo at school",
  "lines": [
    ["Robo is a school robot.", "Робо – шкільний робот."],
    ["He always comes to school at eight o’clock.", "Він завжди приходить до школи о восьмій годині."],
    ["First, he has maths. He is good at maths.", "Спочатку в нього математика. Математика в нього виходить добре."],
    ["Then he has art. He isn’t good at art.", "Потім у нього малювання. Малювання виходить погано."],
    ["His cats look like potatoes!", "Його коти схожі на картоплю!"],
    ["After art, it is break time.", "Після малювання перерва."],
    ["Look! The children are playing football now.", "Дивись! Діти зараз грають у футбол."],
    ["Robo is playing too, but he is kicking an apple!", "Робо теж грає, але б’є по яблуку!"],
    ["Everybody is laughing.", "Усі сміються."]
  ],
  "questions": [
    {"question": "What is Robo good at?", "options": ["Maths", "Art", "Music"], "answer": "He is good at maths."},
    {"question": "What do his cats look like?", "options": ["Potatoes", "Apples", "Robots"], "answer": "His cats look like potatoes!"},
    {"question": "When is break time?", "options": ["After art", "Before maths", "Before school"], "answer": "After art, it is break time."},
    {"question": "What is Robo kicking?", "options": ["An apple", "A ball", "A book"], "answer": "He is kicking an apple!"}
  ]},
"dialogue": {"title": "На уроці",
  "lines": [
    ["Teacher", "Good morning! What are you doing, Max?", "Доброго ранку! Що ти робиш, Максе?"],
    ["Max", "I’m looking for my pen.", "Шукаю свою ручку."],
    ["Teacher", "Is it under your book?", "Вона під твоєю книжкою?"],
    ["Max", "Yes, it is! Thank you. Could you repeat the question, please?", "Так! Дякую. Повторіть, будь ласка, запитання."],
    ["Teacher", "Of course. How do you say «перерва» in English?", "Звісно. Як англійською «перерва»?"],
    ["Max", "Break time! Is that correct?", "Break time! Правильно?"],
    ["Teacher", "Yes, well done!", "Так, молодець!"]
  ]},
"about": [
  "I’m good at …",
  "I’m not good at …",
  "First, I have … Then I have …",
  "On Mondays I …",
  "Now I’m …"
],
"sounds": {"text": "ee та ea читаємо як довге «і»",
  "words": [
    ["three", "три"],
    ["green", "зелений"],
    ["sleep", "спати"],
    ["clean", "чистий, чистити"],
    ["read", "читати"],
    ["teacher", "учитель"]
  ]}
},
{
"unit": 2,
"name": "Удома разом",
"rules": [
  {"title": "Як часто?",
   "map": [{"table": "verb", "red": ["do.yes", "does.yes"], "often": ["always", "usually", "sometimes", "hardly ever", "never"], "note": "Always – завжди, usually – зазвичай, sometimes – іноді, hardly ever – майже ніколи, never – ніколи. Ці слова стають між I, you, he та дієсловом: He always plays."}],
   "text": "Always – завжди, usually – зазвичай, sometimes – іноді, hardly ever – майже ніколи, never – ніколи. Ці слова стоять перед дієсловом.",
   "hint": "Для he та she не забуваємо -s: Dad always cooks. З am / is / are навпаки, слово стоїть після: I am always happy.",
   "examples": [
     ["I always make my bed.", "Я завжди застеляю ліжко."],
     ["Dad usually washes up.", "Тато зазвичай миє посуд."],
     ["We sometimes play chess.", "Ми іноді граємо в шахи."],
     ["He hardly ever dusts.", "Він майже ніколи не витирає пил."],
     ["The cat never tidies up.", "Кіт ніколи не прибирає."]
   ]},
  {"title": "How often…?",
   "map": [{"table": "verb", "red": ["do.ask", "does.ask"], "ask": [{"word": "How often"}], "note": "How often – як часто. Ставимо перед do, does: How often do you play?"}],
   "text": "Питаємо How often do you…? або How often does he…? Відповідаємо: once – один раз, twice – двічі, three times – тричі. Далі a day, a week або a month.",
   "examples": [
     ["How often do you clean your room?", "Як часто ти прибираєш кімнату?"],
     ["Twice a week.", "Двічі на тиждень."],
     ["How often does she watch a film?", "Як часто вона дивиться фільм?"],
     ["Once a month.", "Раз на місяць."],
     ["I brush my teeth twice a day.", "Я чищу зуби двічі на день."]
   ]},
  {"title": "Питальні слова",
   "map": [{"table": "verb", "red": ["do.ask", "does.ask"], "ask": [{"word": "What"}, {"word": "Where"}, {"word": "When"}, {"word": "Why"}, {"word": "How"}], "note": "Питальне слово стоїть найперше, за ним do або does: Where do you play?"}],
   "text": "What – що, who – хто, where – де, when – коли, why – чому, how – як, which – котрий із них, whose – чий, how often – як часто.",
   "hint": "Дивись на відповідь. Людина – who, місце – where, час – when, because (бо) – why, чиясь річ – whose. Коли питаємо, хто це робить, do не потрібне: Who plays?",
   "examples": [
     ["What do you do after school?", "Що ти робиш після школи?"],
     ["Who plays chess at home?", "Хто вдома грає в шахи?"],
     ["Where do you play football?", "Де ти граєш у футбол?"],
     ["When does he read?", "Коли він читає?"],
     ["Why do you like art? Because it is fun.", "Чому тобі подобається малювання? Бо це весело."],
     ["How do you go to school?", "Як ти дістаєшся до школи?"],
     ["Which do you like: art or music?", "Що тобі подобається: малювання чи музика?"],
     ["Whose book is this?", "Чия це книжка?"]
   ]}
],
"story": {"title": "Pixel never helps",
  "lines": [
    ["Hi! I’m Nina. We live on the top floor.", "Привіт! Я Ніна. Ми живемо на верхньому поверсі."],
    ["Mum always makes the beds in the morning.", "Мама завжди застеляє ліжка вранці."],
    ["Dad usually washes up.", "Тато зазвичай миє посуд."],
    ["My brother Leo sometimes sweeps the floor.", "Мій брат Лео іноді підмітає підлогу."],
    ["I tidy up my room twice a week.", "Я прибираю у своїй кімнаті двічі на тиждень."],
    ["And our cat Pixel? Pixel never helps!", "А наш кіт Піксель? Піксель ніколи не допомагає!"],
    ["She hardly ever gets up before lunch.", "Вона майже ніколи не встає до обіду."],
    ["On Saturdays we play chess.", "По суботах ми граємо в шахи."],
    ["Pixel always sleeps on the chess board.", "Піксель завжди спить на шахівниці."]
  ],
  "questions": [
    {"question": "Who usually washes up?", "options": ["Dad", "Mum", "Leo"], "answer": "Dad usually washes up."},
    {"question": "How often does Nina tidy up her room?", "options": ["Twice a week", "Once a week", "Every day"], "answer": "I tidy up my room twice a week."},
    {"question": "Who never helps?", "options": ["Pixel", "Leo", "Nina"], "answer": "Pixel never helps!"},
    {"question": "Where does Pixel sleep on Saturdays?", "options": ["On the chess board", "On the roof", "In the basement"], "answer": "Pixel always sleeps on the chess board."}
  ]},
"dialogue": {"title": "Інтерв’ю про хатні справи",
  "lines": [
    ["Mia", "How often do you wash up?", "Як часто ти миєш посуд?"],
    ["Sam", "Three times a week.", "Тричі на тиждень."],
    ["Mia", "Do you make your bed?", "Ти застеляєш ліжко?"],
    ["Sam", "Yes, I always make my bed. And you?", "Так, я завжди застеляю ліжко. А ти?"],
    ["Mia", "I sometimes make my bed. I never dust!", "Я іноді застеляю. Я ніколи не витираю пил!"],
    ["Sam", "What do you do in your free time?", "Що ти робиш у вільний час?"],
    ["Mia", "I usually read comics.", "Зазвичай читаю комікси."]
  ]},
"about": [
  "I always …",
  "I usually …",
  "I sometimes …",
  "I never …",
  "I … twice a week."
],
"sounds": {"text": "oa та ow часто читаємо як «оу»",
  "words": [
    ["coat", "пальто"],
    ["boat", "човен"],
    ["toast", "тост"],
    ["yellow", "жовтий"],
    ["window", "вікно"],
    ["snow", "сніг"]
  ]}
},
{
"unit": 3,
"name": "У місті",
"rules": [
  {"title": "Зараз чи вчора: was, were",
   "map": [{"table": "be", "red": ["am.yes", "is.yes", "are.yes", "was.yes", "were.yes"], "note": "Зараз – am, is, are. Учора – was, were."}],
   "text": "Про «зараз» кажемо am, is, are. Про «вчора» кажемо was або were. I, he, she, it – was. You, we, they – were.",
   "hint": "Підказки минулого: yesterday – вчора, last week – минулого тижня.",
   "examples": [
     ["Today she is happy.", "Сьогодні вона весела."],
     ["Yesterday she was sad.", "Учора вона була сумна."],
     ["We are at home now.", "Ми зараз удома."],
     ["We were at the cinema yesterday.", "Учора ми були в кінотеатрі."],
     ["It was cold last week.", "Минулого тижня було холодно."]
   ]},
  {"title": "«Не був»: wasn’t, weren’t",
   "map": [{"table": "be", "red": ["was.no", "were.no"], "note": "Учора й «ні»: wasn’t, weren’t."}],
   "text": "Щоб сказати «ні», додаємо not: was not = wasn’t, were not = weren’t.",
   "examples": [
     ["I wasn’t at school on Sunday.", "У неділю я не був у школі."],
     ["They weren’t at the bank.", "Вони не були в банку."],
     ["Was he at the library? Yes, he was.", "Він був у бібліотеці? Так."],
     ["Were you at the park? No, I wasn’t.", "Ти був у парку? Ні."]
   ]},
  {"title": "Where, Who, When, What",
   "map": [{"table": "be", "red": ["was.ask", "were.ask"], "ask": [{"word": "Where", "end": "", "answer": "at home"}, {"word": "Who", "end": "with", "answer": "with Mia"}, {"word": "When", "end": "there", "answer": "there at ten"}, {"word": "What", "end": "like", "answer": "kind"}], "note": "Where – де, Who – хто, When – коли, What – що або який. Слово-питання ставимо перед was, were: Where were you?"}],
   "text": "Where – де, Who – хто, When – коли, What – що або який. Після слова-питання одразу стоїть was або were.",
   "examples": [
     ["Where were you yesterday?", "Де ти був учора?"],
     ["Who were you with?", "З ким ти був?"],
     ["When was the film?", "Коли був фільм?"],
     ["What was the weather like?", "Яка була погода?"]
   ]},
  {"title": "Де це?",
   "text": "Next to – поруч із, opposite – навпроти, behind – позаду, between – між.",
   "examples": [
     ["The bank is next to the café.", "Банк поруч із кафе."],
     ["The library is opposite the park.", "Бібліотека навпроти парку."],
     ["The bus stop is behind the hospital.", "Зупинка позаду лікарні."],
     ["The cinema is between the bank and the café.", "Кінотеатр між банком і кафе."]
   ]},
  {"title": "Правила в місті",
   "text": "Щоб сказати «роби», починаємо з дієслова. «Не роби» – Don’t.",
   "examples": [
     ["Be quiet in the library.", "Будь тихим у бібліотеці."],
     ["Be careful!", "Обережно!"],
     ["Don’t run near the pool.", "Не бігай біля басейну."],
     ["Wait at the bus stop.", "Чекай на зупинці."]
   ]},
  {"title": "Що робили вчора: -ed",
   "map": [{"table": "verb", "red": ["did.yes"], "note": "Минуле: дієслово з -ed, однаково для всіх: I played, he played."}],
   "text": "Щоб сказати, що робили вчора, додаємо до дієслова -ed: play – played, watch – watched. Форма однакова для всіх: I played, she played. Якщо слово закінчується на y, дивись на букву перед y: play – played, але study – studied.",
   "compare": [["play", "played"], ["study", "studied"]],
   "hint": "Підказки минулого: yesterday, last week. Деякі дієслова, наприклад go, змінюються інакше. Їх вивчимо пізніше.",
   "examples": [
     ["Yesterday I played chess.", "Учора я грав у шахи."],
     ["She watched a film yesterday.", "Учора вона дивилася фільм."],
     ["We cleaned the room last week.", "Минулого тижня ми прибирали кімнату."],
     ["Dad washed the car yesterday.", "Учора тато мив машину."],
     ["Tom studied English yesterday.", "Учора Том вивчав англійську."]
   ]},
  {"title": "Did: питання і «ні»",
   "map": [{"table": "verb", "red": ["did.ask", "did.no"], "note": "Питаємо з Did, кажемо «ні» з didn’t. Дієслово тут без -ed."}],
   "text": "Про вчора питаємо з did. Кажемо «ні»: didn’t. Did однакове для всіх: I, you, he, she, they. Після did і didn’t закінчення -ed уже не потрібне.",
   "hint": "Did уже показує минуле, тому дієслово просте: Did you play?",
   "examples": [
     ["Did you play chess yesterday?", "Ти грав учора в шахи?"],
     ["Yes, I did.", "Так."],
     ["No, I didn’t.", "Ні."],
     ["Did she watch a film?", "Вона дивилася фільм?"],
     ["I didn’t clean my room.", "Я не прибирав у своїй кімнаті."],
     ["He didn’t help Mum yesterday.", "Учора він не допомагав мамі."]
   ]}
],
"story": {"title": "Where is my hat?",
  "lines": [
    ["Uncle Tom is sad today. His red hat isn’t at home.", "Дядько Том сьогодні сумний. Його червоного капелюха немає вдома."],
    ["“Where were you yesterday?” asks Mia.", "«Де ти був учора?» – питає Мія."],
    ["“In the morning I was at the bank.", "«Уранці я був у банку."],
    ["Then I was at the library. It was very quiet there.”", "Потім я був у бібліотеці. Там було дуже тихо»."],
    ["“Who were you with?”", "«З ким ти був?»"],
    ["“I was with Aunt Rosa. We were at the café in the afternoon.”", "«З тіткою Розою. Вдень ми були в кафе»."],
    ["“What was the weather like?” “It was windy!”", "«Яка була погода?» – «Було вітряно!»"],
    ["Mia looks at the big tree opposite the café.", "Мія дивиться на велике дерево навпроти кафе."],
    ["The red hat is in the tree! A bird is sleeping in it.", "Червоний капелюх на дереві! У ньому спить пташка."]
  ],
  "questions": [
    {"question": "Where was Uncle Tom in the morning?", "options": ["At the bank", "At the café", "At the cinema"], "answer": "In the morning I was at the bank."},
    {"question": "Who was he with?", "options": ["Aunt Rosa", "Mia", "A bird"], "answer": "I was with Aunt Rosa."},
    {"question": "What was the weather like?", "options": ["Windy", "Sunny", "Foggy"], "answer": "It was windy!"},
    {"question": "Where is the hat now?", "options": ["In the tree", "At the library", "At home"], "answer": "The red hat is in the tree!"}
  ]},
"dialogue": {"title": "Як пройти?",
  "lines": [
    ["Leo", "Excuse me! Where’s the library?", "Перепрошую! Де бібліотека?"],
    ["Ann", "It’s next to the supermarket.", "Поруч із супермаркетом."],
    ["Leo", "And where’s the supermarket?", "А де супермаркет?"],
    ["Ann", "It’s opposite the train station.", "Навпроти вокзалу."],
    ["Leo", "Thank you! You are very kind.", "Дякую! Ви дуже добрі."],
    ["Ann", "You’re welcome. Be careful, the road is busy!", "Будь ласка. Обережно, на дорозі багато машин!"]
  ]},
"about": [
  "Yesterday I was …",
  "I was with …",
  "The weather was …",
  "Today I am …",
  "My … is next to …"
],
"sounds": {"text": "oo та ue часто читаємо як довге «у»",
  "words": [
    ["moon", "місяць"],
    ["spoon", "ложка"],
    ["school", "школа"],
    ["blue", "синій"],
    ["glue", "клей"],
    ["true", "правдивий"]
  ]}
},
{
"unit": 4,
"name": "Сафарі та їжа",
"rules": [
  {"title": "Рахуємо чи не рахуємо?",
   "text": "Оливки можна порахувати: one olive, two olives. Воду, сир чи суп поштучно не рахуємо. Якщо рахуємо і їх багато – there are. Якщо не рахуємо – there is.",
   "examples": [
     ["There are two olives.", "Є дві оливки."],
     ["There is soup in the pot.", "У каструлі є суп."],
     ["There are five biscuits on the plate.", "На тарілці п’ять печив."],
     ["There is water in the bottle.", "У пляшці є вода."]
   ]},
  {"title": "Some чи any?",
   "text": "У звичайному реченні кажемо some – трохи, кілька. У запитанні та в «ні» кажемо any.",
   "hint": "Some – плюс. Any – мінус і питання.",
   "examples": [
     ["There is some cheese.", "Є трохи сиру."],
     ["There are some peppers.", "Є кілька перців."],
     ["There isn’t any tea.", "Чаю немає."],
     ["There aren’t any mushrooms.", "Грибів немає."],
     ["Is there any juice?", "Чи є сік?"],
     ["Are there any biscuits?", "Чи є печиво?"]
   ]},
  {"title": "Much чи many?",
   "text": "Обидва означають «скільки» або «багато». Many – для того, що рахуємо. Much – для того, що не рахуємо.",
   "hint": "Слово закінчується на -s? Тоді many і are. Немає -s? Тоді much і is.",
   "examples": [
     ["How many olives are there?", "Скільки там оливок?"],
     ["There are a lot.", "Багато."],
     ["How much spinach is there?", "Скільки там шпинату?"],
     ["There isn’t much.", "Небагато."],
     ["There aren’t many.", "Небагато (про те, що рахуємо)."]
   ]},
  {"title": "Чашка, тарілка, пляшка",
   "text": "Щоб порахувати чай чи воду, рахуємо посуд: a cup of, a plate of, a bottle of.",
   "examples": [
     ["a cup of tea", "чашка чаю"],
     ["two bottles of water", "дві пляшки води"],
     ["a plate of pasta", "тарілка пасти"]
   ]},
  {"title": "Запрошуємо разом",
   "text": "Let’s – «давай». Далі одразу дієслово.",
   "examples": [
     ["Let’s make a pizza!", "Давай приготуємо піцу!"],
     ["Let’s go on safari!", "Давай поїдемо на сафарі!"]
   ]}
],
"story": {"title": "Who is eating?",
  "lines": [
    ["Ben and Zoe are on safari. It is night.", "Бен і Зоя на сафарі. Ніч."],
    ["They are in their tent. Ben is hungry.", "Вони в наметі. Бен голодний."],
    ["“Is there any food in the backpack?” he asks.", "«У рюкзаку є якась їжа?» – питає він."],
    ["“There is some cheese and there are some biscuits.”", "«Є трохи сиру і печиво»."],
    ["“How many biscuits are there?” “There are a lot!”", "«Скільки там печива?» – «Багато!»"],
    ["Crunch, crunch! “Ben, are you eating?” “No, I’m not!”", "Хрум, хрум! «Бене, ти їси?» – «Ні!»"],
    ["Zoe takes the torch and looks at the plate.", "Зоя бере ліхтарик і дивиться на тарілку."],
    ["There aren’t any biscuits now!", "Печива вже немає!"],
    ["A small lizard is sitting on the plate. It is very happy.", "На тарілці сидить маленька ящірка. Вона дуже задоволена."]
  ],
  "questions": [
    {"question": "Where are Ben and Zoe?", "options": ["In a tent", "In a café", "At school"], "answer": "They are in their tent."},
    {"question": "What food is there in the backpack?", "options": ["Cheese and biscuits", "Soup and salad", "Pasta and tea"], "answer": "There is some cheese and there are some biscuits."},
    {"question": "What does Zoe take?", "options": ["The torch", "The cup", "The bottle"], "answer": "Zoe takes the torch."},
    {"question": "Who is on the plate?", "options": ["A lizard", "A leopard", "A cat"], "answer": "A small lizard is sitting on the plate."}
  ]},
"dialogue": {"title": "Готуємо салат",
  "lines": [
    ["Dad", "Let’s make a salad!", "Давай зробимо салат!"],
    ["Eva", "Good idea! Are there any peppers?", "Гарна ідея! Є перець?"],
    ["Dad", "Yes, there are. There are three peppers.", "Так. Є три перці."],
    ["Eva", "How much cheese is there?", "Скільки є сиру?"],
    ["Dad", "There isn’t much, but there are a lot of olives.", "Небагато, зате багато оливок."],
    ["Eva", "Is there any tuna?", "А тунець є?"],
    ["Dad", "No, there isn’t. The cat is very happy today!", "Немає. Кіт сьогодні дуже задоволений!"]
  ]},
"about": [
  "In my fridge there is some …",
  "There are some …",
  "There isn’t any …",
  "There aren’t any …",
  "Let’s make …"
],
"sounds": {"text": "air та ear можна читати однаково, приблизно як «еа»",
  "words": [
    ["chair", "стілець"],
    ["hair", "волосся"],
    ["stairs", "сходи"],
    ["bear", "ведмідь"],
    ["pear", "груша"],
    ["wear", "носити (одяг)"]
  ]}
}
],
"words": [
{"id": "subjects", "unit": 1, "topic": "Шкільні предмети", "words": [
  ["science", "ˈsaɪəns", "природничі науки", "🔬"],
  ["English", "ˈɪŋɡlɪʃ", "англійська", "🔤"],
  ["computer studies", "kəmˈpjuːtə ˈstʌdiz", "інформатика", "👩‍💻"],
  ["music", "ˈmjuːzɪk", "музика", "🎵"],
  ["maths", "mæθs", "математика", "🔢"],
  ["social studies", "ˈsəʊʃl ˈstʌdiz", "суспільствознавство", "👥🌍"],
  ["PE", "ˌpiː ˈiː", "фізкультура", "🤸"],
  ["art", "ɑːt", "малювання", "🎨"]
]},
{"id": "school", "unit": 1, "topic": "У школі", "words": [
  ["break time", "ˈbreɪk taɪm", "перерва", "🔔⚽"],
  ["homework", "ˈhəʊmwɜːk", "домашнє завдання", "🏠📝"],
  ["computer room", "kəmˈpjuːtə ruːm", "комп’ютерний клас", "🚪🖥️"],
  ["music room", "ˈmjuːzɪk ruːm", "кабінет музики", "🚪🎹"],
  ["difficult", "ˈdɪfɪkəlt", "важкий, складний", "🧩😖"],
  ["laugh", "lɑːf", "сміятися", "😂"],
  ["think", "θɪŋk", "думати", "🤔"]
]},
{"id": "order", "unit": 1, "topic": "Порядок", "words": [
  ["first", "fɜːst", "спочатку, перший", "1️⃣"],
  ["second", "ˈsekənd", "другий", "2️⃣"],
  ["then", "ðen", "потім", ""],
  ["before", "bɪˈfɔː", "до, перед", ""],
  ["after", "ˈɑːftə", "після", ""]
]},
{"id": "chores", "unit": 2, "topic": "Хатні справи", "words": [
  ["make the bed", "meɪk ðə bed", "застеляти ліжко", "🛏️"],
  ["wash up", "wɒʃ ˈʌp", "мити посуд", "🧽🍽️"],
  ["tidy up", "ˈtaɪdi ʌp", "прибирати, складати речі", "🧸📦"],
  ["dust", "dʌst", "витирати пил", "img/dust.svg"],
  ["clean", "kliːn", "чистити", "🧼✨"],
  ["sweep the floor", "swiːp ðə flɔː", "підмітати підлогу", "🧹"]
]},
{"id": "freetime", "unit": 2, "topic": "Дозвілля", "words": [
  ["read a comic", "riːd ə ˈkɒmɪk", "читати комікс", "🦸📖"],
  ["watch a film", "wɒtʃ ə fɪlm", "дивитися фільм", "🍿📺"],
  ["play chess", "pleɪ tʃes", "грати в шахи", "♟️"],
  ["play computer games", "pleɪ kəmˈpjuːtə ɡeɪmz", "грати в комп’ютерні ігри", "🎮"]
]},
{"id": "home", "unit": 2, "topic": "Дім і сніданок", "words": [
  ["basement", "ˈbeɪsmənt", "підвал", "img/basement.svg"],
  ["roof", "ruːf", "дах", "img/roof.svg"],
  ["lift", "lɪft", "ліфт", "🛗"],
  ["top floor", "tɒp flɔː", "верхній поверх", "img/top-floor.svg"],
  ["cereal", "ˈsɪəriəl", "пластівці", "🥣"],
  ["toast", "təʊst", "тост", "img/toast.svg"]
]},
{"id": "often", "unit": 2, "topic": "Як часто", "words": [
  ["always", "ˈɔːlweɪz", "завжди", ""],
  ["usually", "ˈjuːʒuəli", "зазвичай", ""],
  ["sometimes", "ˈsʌmtaɪmz", "іноді", ""],
  ["hardly ever", "ˈhɑːdli ˈevə", "майже ніколи", ""],
  ["never", "ˈnevə", "ніколи", ""],
  ["once a month", "wʌns ə mʌnθ", "раз на місяць", ""],
  ["twice a week", "twaɪs ə wiːk", "двічі на тиждень", ""],
  ["three times a day", "θriː taɪmz ə deɪ", "тричі на день", ""]
]},
{"id": "places", "unit": 3, "topic": "Місця в місті", "words": [
  ["café", "ˈkæfeɪ", "кафе", "☕🍰"],
  ["train station", "ˈtreɪn ˌsteɪʃn", "вокзал", "🚉"],
  ["cinema", "ˈsɪnəmə", "кінотеатр", "🎬"],
  ["bus stop", "ˈbʌs stɒp", "автобусна зупинка", "🚏"],
  ["shopping centre", "ˈʃɒpɪŋ ˌsentə", "торговий центр", "🛍️"],
  ["swimming pool", "ˈswɪmɪŋ puːl", "басейн", "🏊"],
  ["library", "ˈlaɪbrəri", "бібліотека", "📚"],
  ["hospital", "ˈhɒspɪtl", "лікарня", "🏥"],
  ["supermarket", "ˈsuːpəmɑːkɪt", "супермаркет", "🛒"],
  ["bank", "bæŋk", "банк", "🏦"]
]},
{"id": "people", "unit": 3, "topic": "Які бувають люди", "words": [
  ["careful", "ˈkeəfl", "обережний", "⚠️"],
  ["kind", "kaɪnd", "добрий", "🤗"],
  ["loud", "laʊd", "гучний", "📢"],
  ["naughty", "ˈnɔːti", "неслухняний", "😜"],
  ["patient", "ˈpeɪʃnt", "терплячий", "⏳🙂"],
  ["quiet", "ˈkwaɪət", "тихий", "🤫"]
]},
{"id": "family", "unit": 3, "topic": "Сім’я", "words": [
  ["aunt", "ɑːnt", "тітка", "👩"],
  ["uncle", "ˈʌŋkl", "дядько", "👨"],
  ["cousin", "ˈkʌzn", "двоюрідний брат або сестра", "🧒"],
  ["parents", "ˈpeərənts", "батьки", "👫"],
  ["grandparents", "ˈɡrænpeərənts", "бабуся й дідусь", "👵👴"]
]},
{"id": "weather", "unit": 3, "topic": "Погода", "words": [
  ["cold", "kəʊld", "холодно", "🥶"],
  ["warm", "wɔːm", "тепло", "🌡️🙂"],
  ["hot", "hɒt", "спекотно", "🥵"],
  ["sunny", "ˈsʌni", "сонячно", "☀️"],
  ["raining", "ˈreɪnɪŋ", "іде дощ", "🌧️"],
  ["foggy", "ˈfɒɡi", "туманно", "🌫️"],
  ["cloudy", "ˈklaʊdi", "хмарно", "☁️"],
  ["snowing", "ˈsnəʊɪŋ", "іде сніг", "🌨️"],
  ["windy", "ˈwɪndi", "вітряно", "💨"]
]},
{"id": "food", "unit": 4, "topic": "Їжа", "words": [
  ["soup", "suːp", "суп", "🍲"],
  ["sandwich", "ˈsænwɪtʃ", "сендвіч", "🥪"],
  ["tea", "tiː", "чай", "🫖"],
  ["cheese", "tʃiːz", "сир", "🧀"],
  ["biscuit", "ˈbɪskɪt", "печиво", "🍪"],
  ["pasta", "ˈpæstə", "паста, макарони", "🍝"],
  ["salad", "ˈsæləd", "салат", "🥗"],
  ["mushrooms", "ˈmʌʃruːmz", "гриби", "🍄"],
  ["olives", "ˈɒlɪvz", "оливки", "🫒"],
  ["peppers", "ˈpepəz", "солодкі перці", "🫑"],
  ["spinach", "ˈspɪnɪtʃ", "шпинат", "🥬"],
  ["tuna", "ˈtjuːnə", "тунець", "🐟"]
]},
{"id": "dishes", "unit": 4, "topic": "Посуд", "words": [
  ["plate", "pleɪt", "тарілка", "🍽️"],
  ["cup", "kʌp", "чашка", "☕"],
  ["bottle", "ˈbɒtl", "пляшка", "img/bottle.svg"]
]},
{"id": "safari", "unit": 4, "topic": "Сафарі", "words": [
  ["backpack", "ˈbækpæk", "рюкзак", "🎒"],
  ["leopard", "ˈlepəd", "леопард", "🐆"],
  ["lizard", "ˈlɪzəd", "ящірка", "🦎"],
  ["tent", "tent", "намет", "⛺"],
  ["torch", "tɔːtʃ", "ліхтарик", "🔦"]
]},
{"id": "basic", "unit": 2, "topic": "Важливі слова", "words": [
  ["now", "naʊ", "зараз", "👉🕒"],
  ["have", "hæv", "мати (у мене є)", "🤲🎁"],
  ["do", "duː", "робити", ""],
  ["week", "wiːk", "тиждень", "🗓️"]
]},
{"id": "questions", "unit": 2, "topic": "Питальні слова", "words": [
  ["what", "wɒt", "що", "📦❓"],
  ["who", "huː", "хто", "👤❓"],
  ["where", "weə", "де", "📍❓"],
  ["when", "wen", "коли", "⏰❓"],
  ["why", "waɪ", "чому", ""],
  ["how", "haʊ", "як", ""],
  ["which", "wɪtʃ", "котрий, який із них", ""],
  ["whose", "huːz", "чий", ""],
  ["how often", "haʊ ˈɒfn", "як часто", "🔁❓"]
]},
{"id": "days", "unit": 3, "topic": "Учора й сьогодні", "words": [
  ["yesterday", "ˈjestədeɪ", "учора", ""],
  ["today", "təˈdeɪ", "сьогодні", ""]
]},
{"id": "amount", "unit": 4, "topic": "Скільки?", "words": [
  ["how many", "haʊ ˈmeni", "скільки (можна порахувати)", "🍪🍪❓"],
  ["how much", "haʊ ˈmʌtʃ", "скільки (не рахуємо)", "💧❓"]
]}
],
"grammar": [
{"unit": 1, "rule": "1-1", "question": "He always ___ football on Mondays.", "options": ["plays", "is playing", "play"], "why": "Always – звична дія. Для he додаємо -s."},
{"unit": 1, "rule": "1-1", "question": "Look! She ___ a book now.", "options": ["is reading", "reads", "read"], "why": "Now – дія просто зараз: is + -ing."},
{"unit": 1, "rule": "1-1", "question": "We ___ to school every day.", "options": ["go", "are going", "goes"], "why": "Every day – звична дія. Для we без -s."},
{"unit": 1, "rule": "1-1", "question": "They ___ music now.", "options": ["are playing", "play", "is playing"], "why": "Now і they: are + -ing."},
{"unit": 1, "rule": "1-1", "question": "What ___ you doing now?", "options": ["are", "do", "is"], "why": "Запитання про зараз: are you + -ing."},
{"unit": 1, "rule": "1-1", "question": "Listen! He ___ now.", "options": ["is singing", "sings", "sing"], "why": "Listen! і now – дія просто зараз: is + -ing."},
{"unit": 1, "rule": "1-1", "question": "She ___ chess every evening.", "options": ["plays", "is playing", "play"], "why": "Every evening – звична дія. Для she додаємо -s."},
{"unit": 1, "rule": "1-1", "question": "Be quiet! The cat ___ now.", "options": ["is sleeping", "sleeps", "sleep"], "why": "Now – дія просто зараз: is + -ing."},
{"unit": 1, "rule": "1-2", "question": "My brother ___ TV every evening.", "options": ["watches", "watch", "is watching"], "why": "Every evening – звична дія. He watches."},
{"unit": 2, "rule": "1-2", "question": "She ___ up her toys every day.", "options": ["tidies", "tidy", "is tidying"], "why": "She і every day: tidy → tidies."},
{"unit": 1, "rule": "1-2", "question": "Mum ___ the car on Saturdays.", "options": ["washes", "wash", "washs"], "why": "Після sh додаємо -es: washes."},
{"unit": 1, "rule": "1-2", "question": "Anna ___ English at school.", "options": ["studies", "study", "studys"], "why": "Перед y стоїть d – приголосна, тому y змінюється на -ies: studies."},
{"unit": 1, "rule": "1-2", "question": "Robo ___ to school at eight.", "options": ["goes", "go", "gos"], "why": "Після o додаємо -es: goes."},
{"unit": 1, "rule": "1-2", "question": "The cat ___ on my bed.", "options": ["sleeps", "sleep", "sleepes"], "why": "Тут просто -s: sleeps."},
{"unit": 1, "rule": "1-2", "question": "Leo ___ football every day.", "options": ["plays", "play", "plaies"], "why": "Перед y стоїть a – голосна, тому y лишається: plays."},
{"unit": 1, "rule": "1-2", "question": "My cousin ___ his teeth every day.", "options": ["brushes", "brush", "brushs"], "why": "Після sh додаємо -es: brushes."},
{"unit": 1, "rule": "1-3", "question": "___ you like music?", "options": ["Do", "Does", "Are"], "why": "З you питаємо do."},
{"unit": 1, "rule": "1-3", "question": "___ she like art?", "options": ["Does", "Do", "Is"], "why": "З she питаємо does."},
{"unit": 1, "rule": "1-3", "question": "I ___ like soup.", "options": ["don’t", "doesn’t", "isn’t"], "why": "З I кажемо don’t."},
{"unit": 1, "rule": "1-3", "question": "He ___ play chess.", "options": ["doesn’t", "don’t", "isn’t"], "why": "З he кажемо doesn’t."},
{"unit": 1, "rule": "1-3", "question": "Does Tom ___ maths?", "options": ["like", "likes", "liking"], "why": "Після does дієслово просте, без -s."},
{"unit": 1, "rule": "1-3", "question": "She doesn’t ___ computer games.", "options": ["play", "plays", "playing"], "why": "Після doesn’t дієслово просте, без -s."},
{"unit": 1, "rule": "1-3", "question": "___ they go to school on Sundays?", "options": ["Do", "Does", "Are"], "why": "З they питаємо do."},
{"unit": 1, "rule": "1-3", "question": "Do you like PE? – No, I ___.", "options": ["don’t", "doesn’t", "am not"], "why": "Питання з do, тому відповідь I don’t."},
{"unit": 1, "rule": "1-4", "question": "I’m good ___ maths.", "options": ["at", "in", "on"], "why": "Кажемо good at."},
{"unit": 1, "rule": "1-4", "question": "She ___ good at art.", "options": ["is", "are", "does"], "why": "She is good at."},
{"unit": 1, "rule": "1-4", "question": "I ___ good at English.", "options": ["am", "is", "do"], "why": "I am good at."},
{"unit": 1, "rule": "1-4", "question": "They ___ good at music.", "options": ["are", "is", "do"], "why": "They are good at."},
{"unit": 1, "rule": "1-4", "question": "He isn’t good ___ science.", "options": ["at", "in", "on"], "why": "Кажемо good at, і в «ні» теж."},
{"unit": 1, "rule": "1-4", "question": "Are you ___ at PE?", "options": ["good", "like", "do"], "why": "Питаємо: Are you good at…?"},
{"unit": 1, "rule": "1-4", "question": "___ your cousin good at chess?", "options": ["Is", "Are", "Does"], "why": "Твій cousin один, тому питаємо з is."},
{"unit": 1, "rule": "1-4", "question": "My parents are good ___ computer games.", "options": ["at", "to", "in"], "why": "Кажемо good at."},
{"unit": 1, "rule": "1-5", "question": "Break time is 11:00. Art is 11:30. Art is ___ break time.", "options": ["after", "before", "first"], "why": "11:30 пізніше, отже after – після."},
{"unit": 1, "rule": "1-5", "question": "I wash my hands ___ lunch. Then I eat.", "options": ["before", "after", "then"], "why": "Спочатку мию руки, потім їм, отже before – перед."},
{"unit": 1, "rule": "1-5", "question": "___, I have maths. Then I have art.", "options": ["First", "After", "Before"], "why": "Починаємо з first – спочатку."},
{"unit": 1, "rule": "1-5", "question": "First, I do my homework. ___ I play chess.", "options": ["Then", "Before", "First"], "why": "Після first іде then – потім."},
{"unit": 1, "rule": "1-5", "question": "School ends at 2:00. I go home at 2:30. I go home ___ school.", "options": ["after", "before", "then"], "why": "2:30 пізніше, отже after – після."},
{"unit": 1, "rule": "1-5", "question": "Music is at 9:00. PE is at 10:00. Music is ___ PE.", "options": ["before", "after", "then"], "why": "9:00 раніше, отже before – перед."},
{"unit": 1, "rule": "1-5", "question": "I brush my teeth. Then I go to bed. I brush my teeth ___ bed.", "options": ["before", "after", "first"], "why": "Спочатку чищу зуби, отже before – перед."},
{"unit": 1, "rule": "1-5", "question": "First, I wash up. ___ I read a comic.", "options": ["Then", "Before", "First"], "why": "Після first іде then – потім."},
{"unit": 2, "rule": "2-1", "question": "I love toast! I eat it every day. I ___ eat toast.", "options": ["always", "never", "hardly ever"], "why": "Кожен день – always."},
{"unit": 2, "rule": "2-1", "question": "Dad doesn’t dust. He ___ dusts.", "options": ["never", "always", "usually"], "why": "Зовсім не робить – never."},
{"unit": 2, "rule": "2-1", "question": "Choose the correct sentence.", "options": ["She sometimes washes up.", "She washes sometimes up.", "Sometimes she wash up."], "why": "Sometimes стоїть перед дієсловом, а для she потрібне -es."},
{"unit": 2, "rule": "2-1", "question": "I make my bed every day. I ___ make my bed.", "options": ["always", "never", "sometimes"], "why": "Кожен день – always."},
{"unit": 2, "rule": "2-1", "question": "My brother never ___ the floor.", "options": ["sweeps", "sweep", "is sweeping"], "why": "Never – про звичку, а для brother потрібне -s."},
{"unit": 2, "rule": "2-1", "question": "We play chess two or three times a month. We ___ play chess.", "options": ["sometimes", "always", "never"], "why": "Не завжди, але буває – sometimes."},
{"unit": 2, "rule": "2-1", "question": "She dusts one time a year. She ___ dusts.", "options": ["hardly ever", "always", "usually"], "why": "Раз на рік – майже ніколи, hardly ever."},
{"unit": 2, "rule": "2-1", "question": "I smile every day. I am ___ happy.", "options": ["always", "never", "hardly ever"], "why": "Щодня – always. З am воно стоїть після: I am always happy."},
{"unit": 2, "rule": "2-2", "question": "How ___ do you make your bed?", "options": ["often", "many", "much"], "why": "How often – як часто."},
{"unit": 2, "rule": "2-2", "question": "Monday and Friday: I play chess ___ a week.", "options": ["twice", "once", "three times"], "why": "Два рази – twice."},
{"unit": 2, "rule": "2-2", "question": "I clean the car one time a month. I clean it ___ a month.", "options": ["once", "twice", "never"], "why": "Один раз – once."},
{"unit": 2, "rule": "2-2", "question": "How often ___ you watch a film?", "options": ["do", "are", "is"], "why": "How often do you…?"},
{"unit": 2, "rule": "2-2", "question": "How often ___ he wash up?", "options": ["does", "do", "is"], "why": "З he питаємо does."},
{"unit": 2, "rule": "2-2", "question": "I brush my teeth in the morning and in the evening: twice a ___.", "options": ["day", "week", "month"], "why": "Уранці й увечері – двічі на день."},
{"unit": 2, "rule": "2-2", "question": "Monday, Wednesday and Friday: I have PE three ___ a week.", "options": ["times", "time", "twice"], "why": "Три рази – three times."},
{"unit": 2, "rule": "2-2", "question": "I clean the car every Saturday: once a ___.", "options": ["week", "day", "month"], "why": "Щосуботи – раз на тиждень."},
{"unit": 2, "rule": "2-3", "question": "___ do you live? – On the top floor.", "options": ["Where", "Who", "When"], "why": "Відповідь – місце, тому Where – де."},
{"unit": 3, "rule": "3-1", "question": "Yesterday she ___ sad.", "options": ["was", "is", "were"], "why": "Yesterday – минуле. She was."},
{"unit": 3, "rule": "3-1", "question": "Today we ___ at the café.", "options": ["are", "were", "was"], "why": "Today – зараз. We are."},
{"unit": 3, "rule": "3-1", "question": "Yesterday they ___ at the library.", "options": ["were", "was", "are"], "why": "Yesterday і they: were."},
{"unit": 3, "rule": "3-1", "question": "What ___ the weather like yesterday?", "options": ["was", "were", "is"], "why": "The weather – одне, минуле: was."},
{"unit": 3, "rule": "3-1", "question": "Yesterday I ___ at the bank.", "options": ["was", "were", "am"], "why": "I was."},
{"unit": 3, "rule": "3-1", "question": "It ___ cold last week.", "options": ["was", "is", "were"], "why": "Last week – минуле. It was."},
{"unit": 3, "rule": "3-1", "question": "My parents ___ at the cinema yesterday.", "options": ["were", "was", "are"], "why": "Parents – це they, минуле: were."},
{"unit": 3, "rule": "3-1", "question": "We ___ at home now.", "options": ["are", "were", "was"], "why": "Now – зараз. We are."},
{"unit": 3, "rule": "3-2", "question": "I ___ at school on Sunday. I was at home.", "options": ["wasn’t", "weren’t", "don’t"], "why": "I was, тому «ні» – I wasn’t."},
{"unit": 3, "rule": "3-2", "question": "They ___ at the bank yesterday. They were at the café.", "options": ["weren’t", "wasn’t", "didn’t"], "why": "They were, тому «ні» – they weren’t."},
{"unit": 3, "rule": "3-2", "question": "Were you at the park? – No, I ___.", "options": ["wasn’t", "weren’t", "didn’t"], "why": "Відповідаємо про себе: I wasn’t."},
{"unit": 3, "rule": "3-2", "question": "Was he at the library? – Yes, he ___.", "options": ["was", "were", "is"], "why": "Питання з was, тому відповідь he was."},
{"unit": 3, "rule": "3-2", "question": "She ___ sad yesterday. She was happy.", "options": ["wasn’t", "weren’t", "isn’t"], "why": "Yesterday і she: wasn’t."},
{"unit": 3, "rule": "3-2", "question": "We ___ at the hospital last week. We were at school.", "options": ["weren’t", "wasn’t", "aren’t"], "why": "Last week і we: weren’t."},
{"unit": 3, "rule": "3-2", "question": "Were they quiet? – No, they ___.", "options": ["weren’t", "wasn’t", "didn’t"], "why": "Питання з were, тому «ні» – they weren’t."},
{"unit": 3, "rule": "3-2", "question": "It ___ warm yesterday. It was cold.", "options": ["wasn’t", "weren’t", "isn’t"], "why": "Yesterday і it: wasn’t."},
{"unit": 3, "rule": "3-3", "question": "___ were you on Saturday? – At the park.", "options": ["Where", "Who", "When"], "why": "Відповідь – місце, тому Where."},
{"unit": 3, "rule": "3-3", "question": "___ were you with? – My uncle.", "options": ["Who", "What", "Where"], "why": "Відповідь – людина, тому Who."},
{"unit": 3, "rule": "3-3", "question": "___ were you there? – In the afternoon.", "options": ["When", "Who", "What"], "why": "Відповідь – час, тому When."},
{"unit": 3, "rule": "3-3", "question": "___ was the film? – At six o’clock.", "options": ["When", "Who", "Where"], "why": "Відповідь – час, тому When."},
{"unit": 3, "rule": "3-3", "question": "___ was the weather like? – It was windy.", "options": ["What", "Who", "When"], "why": "Питаємо, яка була погода: What … like?"},
{"unit": 3, "rule": "3-3", "question": "___ was the cat? – On the roof.", "options": ["Where", "Who", "When"], "why": "Відповідь – місце, тому Where."},
{"unit": 3, "rule": "3-3", "question": "Who ___ you with yesterday?", "options": ["were", "was", "did"], "why": "You were, тому Who were you with?"},
{"unit": 3, "rule": "3-3", "question": "___ was in the kitchen? – My aunt.", "options": ["Who", "When", "Where"], "why": "Відповідь – людина, тому Who."},
{"unit": 3, "rule": "3-4", "question": "The bank is next ___ the café.", "options": ["to", "of", "at"], "why": "Кажемо next to – поруч із."},
{"unit": 3, "rule": "3-4", "question": "The café is between the bank ___ the library.", "options": ["and", "or", "to"], "why": "Between … and … – між … і …"},
{"unit": 3, "rule": "3-4", "question": "Bank, café, library. The café is ___ the bank and the library.", "options": ["between", "behind", "opposite"], "why": "Кафе посередині – between."},
{"unit": 3, "rule": "3-4", "question": "I can’t see the tree. It is ___ the hospital.", "options": ["behind", "on", "between"], "why": "Лікарня закриває дерево, отже воно позаду – behind."},
{"unit": 3, "rule": "3-4", "question": "The cinema is here. The café is across the road. It is ___ the cinema.", "options": ["opposite", "in", "between"], "why": "По інший бік дороги – навпроти, opposite."},
{"unit": 3, "rule": "3-4", "question": "The bank and the supermarket are side by side. The bank is ___ the supermarket.", "options": ["next to", "between", "in"], "why": "Стоять поруч – next to."},
{"unit": 3, "rule": "3-4", "question": "The bus stop ___ behind the hospital.", "options": ["is", "are", "does"], "why": "Зупинка одна, тому is."},
{"unit": 3, "rule": "3-4", "question": "___ is the library? – It’s opposite the park.", "options": ["Where", "Who", "When"], "why": "Відповідь – місце, тому Where."},
{"unit": 3, "rule": "3-5", "question": "___ quiet in the library!", "options": ["Be", "Is", "Do"], "why": "Правило починаємо з Be: Be quiet!"},
{"unit": 3, "rule": "3-5", "question": "___ run near the pool!", "options": ["Don’t", "Doesn’t", "Isn’t"], "why": "«Не роби» – Don’t."},
{"unit": 3, "rule": "3-5", "question": "___ at the bus stop, please.", "options": ["Wait", "Waits", "Waiting"], "why": "Щоб сказати «роби», беремо просте дієслово."},
{"unit": 3, "rule": "3-5", "question": "Be ___! The road is busy.", "options": ["careful", "loud", "naughty"], "why": "На дорозі багато машин, тому careful – обережно."},
{"unit": 3, "rule": "3-5", "question": "Don’t ___ loud in the cinema.", "options": ["be", "is", "are"], "why": "Після Don’t дієслово просте: be."},
{"unit": 3, "rule": "3-5", "question": "Please ___ your hands before lunch.", "options": ["wash", "washes", "washing"], "why": "Після please дієслово просте: wash."},
{"unit": 3, "rule": "3-5", "question": "Don’t ___ football in the road.", "options": ["play", "plays", "playing"], "why": "Після Don’t дієслово просте: play."},
{"unit": 3, "rule": "3-5", "question": "___ up your room, please.", "options": ["Tidy", "Tidies", "Tidying"], "why": "Щоб сказати «роби», беремо просте дієслово."},
{"unit": 3, "rule": "3-6", "question": "Yesterday I ___ chess.", "options": ["played", "play", "plays"], "why": "Yesterday – минуле, тому додаємо -ed: played."},
{"unit": 3, "rule": "3-6", "question": "She ___ a film last week.", "options": ["watched", "watches", "is watching"], "why": "Last week – минуле: watched."},
{"unit": 3, "rule": "3-6", "question": "We ___ the car yesterday.", "options": ["washed", "wash", "are washing"], "why": "Yesterday – минуле: washed."},
{"unit": 3, "rule": "3-6", "question": "Tom ___ English yesterday.", "options": ["studied", "studyed", "studies"], "why": "Перед y стоїть d – приголосна, тому y змінюється на -ied: studied."},
{"unit": 3, "rule": "3-6", "question": "They ___ Mum yesterday.", "options": ["helped", "help", "helps"], "why": "Yesterday – минуле: helped."},
{"unit": 3, "rule": "3-6", "question": "Mia ___ her room last week.", "options": ["cleaned", "cleans", "is cleaning"], "why": "Last week – минуле: cleaned."},
{"unit": 3, "rule": "3-6", "question": "Yesterday we ___ computer games.", "options": ["played", "play", "plaied"], "why": "Перед y стоїть a – голосна, тому y лишається: played."},
{"unit": 3, "rule": "3-6", "question": "Dad ___ a film yesterday evening.", "options": ["watched", "watch", "watches"], "why": "Yesterday – минуле. Форма однакова для всіх: watched."},
{"unit": 3, "rule": "3-7", "question": "___ you play chess yesterday?", "options": ["Did", "Do", "Are"], "why": "Yesterday – минуле, тому питаємо з did."},
{"unit": 3, "rule": "3-7", "question": "Did she ___ her room?", "options": ["clean", "cleaned", "cleans"], "why": "Після did дієслово просте, без -ed."},
{"unit": 3, "rule": "3-7", "question": "I ___ play computer games yesterday.", "options": ["didn’t", "don’t", "doesn’t"], "why": "Yesterday і «ні»: didn’t."},
{"unit": 3, "rule": "3-7", "question": "He didn’t ___ football yesterday.", "options": ["play", "played", "plays"], "why": "Після didn’t дієслово просте, без -ed."},
{"unit": 3, "rule": "3-7", "question": "Did you clean your room? – Yes, I ___.", "options": ["did", "do", "was"], "why": "Питання з did, тому відповідь I did."},
{"unit": 3, "rule": "3-7", "question": "Did they play chess? – No, they ___.", "options": ["didn’t", "don’t", "weren’t"], "why": "Питання з did, тому «ні» – they didn’t."},
{"unit": 3, "rule": "3-7", "question": "___ Dad wash the car last week?", "options": ["Did", "Does", "Was"], "why": "Last week – минуле, тому питаємо з did."},
{"unit": 3, "rule": "3-7", "question": "We didn’t ___ a film yesterday.", "options": ["watch", "watched", "watches"], "why": "Після didn’t дієслово просте, без -ed."},
{"unit": 4, "rule": "4-1", "question": "There ___ some water.", "options": ["is", "are", "aren’t"], "why": "Water не рахуємо, тому is."},
{"unit": 4, "rule": "4-1", "question": "There ___ two olives on the plate.", "options": ["are", "is", "am"], "why": "Оливок дві, тому are."},
{"unit": 4, "rule": "4-1", "question": "There ___ soup in the cup.", "options": ["is", "are", "am"], "why": "Soup не рахуємо, тому is."},
{"unit": 4, "rule": "4-1", "question": "There ___ five biscuits in the backpack.", "options": ["are", "is", "am"], "why": "Печив п’ять, тому are."},
{"unit": 4, "rule": "4-1", "question": "There ___ cheese on the pizza.", "options": ["is", "are", "am"], "why": "Cheese не рахуємо, тому is."},
{"unit": 4, "rule": "4-1", "question": "There are three ___ in the salad.", "options": ["peppers", "pepper", "cheese"], "why": "Перців три, тому додаємо -s: peppers."},
{"unit": 4, "rule": "4-1", "question": "There is ___ in the bottle.", "options": ["water", "olives", "biscuits"], "why": "There is кажемо про те, чого не рахуємо: water."},
{"unit": 4, "rule": "4-1", "question": "There ___ mushrooms in the soup.", "options": ["are", "is", "am"], "why": "Mushrooms рахуємо, їх багато, тому are."},
{"unit": 4, "rule": "4-2", "question": "There are ___ olives.", "options": ["some", "any", "much"], "why": "Стверджувальне речення – some."},
{"unit": 4, "rule": "4-2", "question": "There isn’t ___ cheese.", "options": ["any", "some", "many"], "why": "Заперечення – any."},
{"unit": 4, "rule": "4-2", "question": "Are there ___ biscuits?", "options": ["any", "much", "a"], "why": "Запитання – any."},
{"unit": 4, "rule": "4-2", "question": "There is ___ soup.", "options": ["some", "any", "many"], "why": "Речення з плюсом – some."},
{"unit": 4, "rule": "4-2", "question": "Is there ___ tea?", "options": ["any", "many", "a"], "why": "Запитання – any."},
{"unit": 4, "rule": "4-2", "question": "There aren’t ___ mushrooms.", "options": ["any", "some", "much"], "why": "«Ні» – any."},
{"unit": 4, "rule": "4-2", "question": "There are ___ peppers in the salad.", "options": ["some", "any", "much"], "why": "Речення з плюсом – some."},
{"unit": 4, "rule": "4-2", "question": "There isn’t ___ water in the bottle.", "options": ["any", "some", "many"], "why": "«Ні» – any."},
{"unit": 4, "rule": "4-3", "question": "How ___ spinach is there?", "options": ["much", "many", "often"], "why": "Spinach не рахуємо – much."},
{"unit": 4, "rule": "4-3", "question": "How ___ mushrooms are there?", "options": ["many", "much", "often"], "why": "Mushrooms рахуємо – many."},
{"unit": 4, "rule": "4-3", "question": "How much tuna ___ there?", "options": ["is", "are", "do"], "why": "How much… is there?"},
{"unit": 4, "rule": "4-3", "question": "How many peppers are there? – There are a ___.", "options": ["lot", "much", "any"], "why": "A lot – багато."},
{"unit": 4, "rule": "4-3", "question": "How ___ biscuits are there?", "options": ["many", "much", "often"], "why": "Biscuits рахуємо – many."},
{"unit": 4, "rule": "4-3", "question": "How ___ water is there?", "options": ["much", "many", "often"], "why": "Water не рахуємо – much."},
{"unit": 4, "rule": "4-3", "question": "There aren’t ___ olives.", "options": ["many", "much", "some"], "why": "Olives рахуємо, тому many."},
{"unit": 4, "rule": "4-3", "question": "How much cheese is there? – There isn’t ___.", "options": ["much", "many", "some"], "why": "Cheese не рахуємо, тому much."},
{"unit": 4, "rule": "4-4", "question": "There is a ___ of tea.", "options": ["cup", "cups", "plate"], "why": "Чай рахуємо чашками, одна чашка – a cup."},
{"unit": 4, "rule": "4-4", "question": "There are two ___ of water.", "options": ["bottles", "bottle", "plates"], "why": "Пляшок дві, тому додаємо -s: bottles."},
{"unit": 4, "rule": "4-4", "question": "There is a ___ of pasta.", "options": ["plate", "plates", "bottle"], "why": "Пасту рахуємо тарілками, одна тарілка – a plate."},
{"unit": 4, "rule": "4-4", "question": "There are three ___ of tea.", "options": ["cups", "cup", "plates"], "why": "Чашок три, тому додаємо -s: cups."},
{"unit": 4, "rule": "4-4", "question": "There is a cup ___ tea on the table.", "options": ["of", "at", "to"], "why": "Кажемо a cup of tea."},
{"unit": 4, "rule": "4-4", "question": "There is a ___ of water in my backpack.", "options": ["bottle", "bottles", "plate"], "why": "Воду носимо в пляшці, одна пляшка – a bottle."},
{"unit": 4, "rule": "4-4", "question": "There ___ two plates of salad.", "options": ["are", "is", "am"], "why": "Тарілок дві, тому are."},
{"unit": 4, "rule": "4-4", "question": "There ___ a bottle of water.", "options": ["is", "are", "am"], "why": "Пляшка одна, тому is."},
{"unit": 4, "rule": "4-5", "question": "___ make a pizza!", "options": ["Let’s", "Does", "Are"], "why": "«Давай» – Let’s."},
{"unit": 4, "rule": "4-5", "question": "Let’s ___ on safari!", "options": ["go", "goes", "going"], "why": "Після Let’s дієслово просте: go."},
{"unit": 4, "rule": "4-5", "question": "Let’s ___ chess!", "options": ["play", "plays", "playing"], "why": "Після Let’s дієслово просте: play."},
{"unit": 4, "rule": "4-5", "question": "Let’s ___ a salad. – Good idea!", "options": ["make", "makes", "making"], "why": "Після Let’s дієслово просте: make."},
{"unit": 4, "rule": "4-5", "question": "It’s sunny. ___ go to the park!", "options": ["Let’s", "Is", "Does"], "why": "Запрошуємо разом – Let’s."},
{"unit": 4, "rule": "4-5", "question": "Let’s ___ a film.", "options": ["watch", "watches", "watching"], "why": "Після Let’s дієслово просте: watch."},
{"unit": 4, "rule": "4-5", "question": "I’m hungry. Let’s ___ a sandwich!", "options": ["make", "play", "read"], "why": "Хочемо їсти, тому make a sandwich."},
{"unit": 4, "rule": "4-5", "question": "Let’s ___ up our room!", "options": ["tidy", "tidies", "tidying"], "why": "Після Let’s дієслово просте: tidy."}
],
"plan": [
{"date": "2026-12-26", "sticker": ["🤖", "Robo the robot", "робот Робо", "apple", "robot"], "title": "Unit 1: слова", "words": "subjects,school",
 "grammar": [
  {"text": "Good at: правило і вправи", "href": "games.html?mode=gram&set=u1&rule=1-4"},
  {"text": "Склади речення: Good at", "href": "games.html?mode=sent&set=u1&rule=1-4"}
 ],
 "tasks": [
  {"text": "Історія Robo at school і питання до неї", "href": "games.html?mode=read&set=u1"}
 ],
 "check": [
  {"text": "Перевірка: слова й граматика дня", "href": "games.html?mode=test&set=subjects,school&rule=1-4"}
 ],
 "film": {"unit": 1, "n": 1, "task": "Подивися першу історію й назви 3 слова, які впізнаєш."}},
{"date": "2026-12-27", "sticker": ["🦉", "a clever owl", "розумна сова", "read", "owl"], "title": "Зараз чи завжди", "words": "order",
 "grammar": [
  {"text": "Завжди чи зараз, як додати -s, do і does: правила і вправи", "href": "games.html?mode=gram&set=u1&rule=1-1,1-2,1-3"},
  {"text": "Що спочатку, що потім: правило і вправи", "href": "games.html?mode=gram&set=u1&rule=1-5"},
  {"text": "Склади речення: зараз, завжди, спочатку, потім", "href": "games.html?mode=sent&set=u1&rule=1-1,1-2,1-3,1-5"}
 ],
 "check": [
  {"text": "Перевірка: слова й граматика дня", "href": "games.html?mode=test&set=order&rule=1-1,1-2,1-3,1-5"}
 ],
 "film": {"unit": 1, "n": 2}},
{"date": "2026-12-28", "sticker": ["🐈", "Pixel the cat", "кіт Піксель", "chess", "cat"], "title": "Unit 2: слова", "words": "basic,chores,freetime,home",
 "grammar": [
  {"text": "Як часто: правило і вправи", "href": "games.html?mode=gram&set=u2&rule=2-1"},
  {"text": "Склади речення: як часто", "href": "games.html?mode=sent&set=u2&rule=2-1"}
 ],
 "tasks": [
  {"text": "Гра зі школи на Wordwall", "href": "https://wordwall.net/uk/resource/9384333/academy-stars-3-unit-2"},
  {"text": "Історія Pixel never helps і питання до неї", "href": "games.html?mode=read&set=u2"}
 ],
 "check": [
  {"text": "Перевірка: слова й граматика дня", "href": "games.html?mode=test&set=basic,chores,freetime,home&rule=2-1"}
 ],
 "film": {"unit": 2, "n": 1, "task": "Подивися першу історію й назви 3 слова, які впізнаєш."}},
{"date": "2026-12-29", "sticker": ["🦥", "a sleepy sloth", "сонний лінивець", "swing", "sloth"], "title": "Як часто", "words": "often,questions",
 "grammar": [
  {"text": "How often…? Правило і вправи", "href": "games.html?mode=gram&set=u2&rule=2-2"},
  {"text": "Питальні слова: правило і вправи", "href": "games.html?mode=gram&set=u2&rule=2-3"},
  {"text": "Склади речення: Unit 2", "href": "games.html?mode=sent&set=u2"}
 ],
 "tasks": [
  {"text": "«Скажи про себе»: 5 речень", "href": "unit.html?u=2#about"}
 ],
 "check": [
  {"text": "Перевірка: слова й граматика дня", "href": "games.html?mode=test&set=often,questions&rule=2-2,2-3"}
 ],
 "film": {"unit": 2, "n": 2}},
{"date": "2026-12-30", "sticker": ["🦁", "a brave lion", "хоробрий лев", "roar", "lion"], "title": "Перевірка Units 1–2", "words": "u1,u2",
 "grammar": [
  {"text": "Повторити правила, де були помилки", "href": "games.html?mode=results"},
  {"text": "Гра «Граматика», Units 1–2", "href": "games.html?mode=gram&set=u1,u2"},
  {"text": "Склади речення: Units 1–2", "href": "games.html?mode=sent&set=u1,u2"}
 ],
 "check": [
  {"text": "Перевірка: Units 1–2", "href": "games.html?mode=test&set=u1,u2"}
 ],
 "film": "choice"},
{"date": "2026-12-31", "sticker": ["⛄", "a happy snowman", "веселий сніговик", "laugh", "snowman"], "title": "Легкий день",
 "tasks": [
  {"text": "Одна гра на вибір", "href": "games.html"},
  {"text": "Сказати рідним 3 речення англійською", "href": "unit.html?u=2#about"}
 ],
 "film": "choice"},
{"date": "2027-01-01", "sticker": ["🐧", "a party penguin", "святковий пінгвін", "dance", "penguin"], "title": "Відпочинок",
 "tasks": [
  {"text": "Гра «Пригоди Пікселя»: знайди подарунок", "href": "quest.html"},
  {"text": "Більше нічого не вчимо"}
 ]},
{"date": "2027-01-02", "sticker": ["🦊", "a fast fox", "швидка лисиця", "run", "fox"], "title": "Unit 3: місто", "words": "places,people",
 "grammar": [
  {"text": "Де це? Як поводитися в місті? Правила і вправи", "href": "games.html?mode=gram&set=u3&rule=3-4,3-5"},
  {"text": "Склади речення: у місті", "href": "games.html?mode=sent&set=u3&rule=3-4,3-5"}
 ],
 "tasks": [
  {"text": "Діалог «Як пройти?» в ролях", "href": "unit.html?u=3#dialogue"}
 ],
 "check": [
  {"text": "Перевірка: слова й граматика дня", "href": "games.html?mode=test&set=places,people&rule=3-4,3-5"}
 ],
 "film": {"unit": 3, "n": 1}},
{"date": "2027-01-03", "sticker": ["🐭", "a quiet mouse", "тиха мишка", "hide", "mouse"], "title": "Was, were", "words": "places,people",
 "grammar": [
  {"text": "Was, were: правила і вправи", "href": "games.html?mode=gram&set=u3&rule=3-1,3-2"},
  {"text": "Did і -ed: правила і вправи", "href": "games.html?mode=gram&set=u3&rule=3-6,3-7"},
  {"text": "Склади речення: was, were, did", "href": "games.html?mode=sent&set=u3&rule=3-1,3-2,3-6,3-7"}
 ],
 "check": [
  {"text": "Перевірка: слова й граматика дня", "href": "games.html?mode=test&set=places,people&rule=3-1,3-2,3-6,3-7"}
 ],
 "film": {"unit": 3, "n": 2}},
{"date": "2027-01-04", "sticker": ["🐦", "a little bird", "маленька пташка", "hat", "bird"], "title": "Де ти був?", "words": "family,weather,days",
 "grammar": [
  {"text": "Where, Who, When, What: правило і вправи", "href": "games.html?mode=gram&set=u3&rule=3-3"},
  {"text": "Склади речення: Where, Who, When, What", "href": "games.html?mode=sent&set=u3&rule=3-3"}
 ],
 "tasks": [
  {"text": "Історія Where is my hat? і питання до неї", "href": "games.html?mode=read&set=u3"},
  {"text": "«Скажи про себе»: де я був учора", "href": "unit.html?u=3#about"}
 ],
 "check": [
  {"text": "Перевірка: слова й граматика дня", "href": "games.html?mode=test&set=family,weather,days&rule=3-3"}
 ],
 "film": {"unit": 3, "n": 3}},
{"date": "2027-01-05", "sticker": ["🦎", "a tiny lizard", "крихітна ящірка", "plate", "lizard"], "title": "Unit 4: їжа", "words": "food,dishes",
 "grammar": [
  {"text": "Чашка, тарілка, пляшка: правило і вправи", "href": "games.html?mode=gram&set=u4&rule=4-4"},
  {"text": "Склади речення: чашка, тарілка, пляшка", "href": "games.html?mode=sent&set=u4&rule=4-4"}
 ],
 "check": [
  {"text": "Перевірка: слова й граматика дня", "href": "games.html?mode=test&set=food,dishes&rule=4-4"}
 ],
 "film": {"unit": 4, "n": 1, "task": "Подивися першу історію й назви 3 слова, які впізнаєш."}},
{"date": "2027-01-06", "sticker": ["🐻", "a hungry bear", "голодний ведмідь", "eat", "bear"], "title": "Some, any", "words": "food,dishes,safari",
 "grammar": [
  {"text": "Рахуємо чи ні, some і any: правила і вправи", "href": "games.html?mode=gram&set=u4&rule=4-1,4-2"},
  {"text": "Склади речення: some і any", "href": "games.html?mode=sent&set=u4&rule=4-1,4-2"}
 ],
 "tasks": [
  {"text": "Зазирнути в холодильник: There is some…", "href": "unit.html?u=4#about"}
 ],
 "check": [
  {"text": "Перевірка: слова й граматика дня", "href": "games.html?mode=test&set=food,dishes,safari&rule=4-1,4-2"}
 ],
 "film": {"unit": 4, "n": 3}},
{"date": "2027-01-07", "sticker": ["🐆", "a fast leopard", "швидкий леопард", "jump", "leopard"], "title": "Much, many", "words": "food,dishes,safari,amount",
 "grammar": [
  {"text": "Much чи many, let’s: правила і вправи", "href": "games.html?mode=gram&set=u4&rule=4-3,4-5"},
  {"text": "Склади речення: much, many, let’s", "href": "games.html?mode=sent&set=u4&rule=4-3,4-5"}
 ],
 "tasks": [
  {"text": "Діалог «Готуємо салат» в ролях", "href": "unit.html?u=4#dialogue"},
  {"text": "Історія Who is eating? і питання до неї", "href": "games.html?mode=read&set=u4"}
 ],
 "check": [
  {"text": "Перевірка: слова й граматика дня", "href": "games.html?mode=test&set=food,dishes,safari,amount&rule=4-3,4-5"}
 ],
 "film": {"unit": 4, "n": 2}},
{"date": "2027-01-08", "sticker": ["🐉", "a golden dragon", "золотий дракон", "fire", "dragon"], "title": "Підсумок", "words": "all",
 "grammar": [
  {"text": "Повторити правила, де були помилки", "href": "games.html?mode=results"},
  {"text": "Гра «Граматика», усі правила", "href": "games.html?mode=gram&set=all"},
  {"text": "Склади речення: усі правила", "href": "games.html?mode=sent&set=all"}
 ],
 "tasks": [
  {"text": "Порівняти з 30 грудня", "href": "games.html?mode=results"}
 ],
 "check": [
  {"text": "Перевірка: Units 3–4", "href": "games.html?mode=test&set=u3,u4"},
  {"text": "Перевірка: усі юніти", "href": "games.html?mode=test&set=all"}
 ],
 "film": "choice"}
],
"links": [
{"unit": 1,
 "games": [
  {"title": "Предмети: з’єднай пари", "url": "https://wordwall.net/resource/23234765/academy-stars-3-unit-1-at-school"},
  {"title": "Предмети: вікторина", "url": "https://wordwall.net/resource/8688764/academy-stars-3-unit-1at-school", "teacher": true},
  {"title": "Предмети: пояснення англійською", "url": "https://wordwall.net/resource/28368817/english/academy-stars-3-unit-1-subjects"},
  {"title": "Граматика: встав слово", "url": "https://wordwall.net/resource/22192031/academy-stars-3-unit-1-grammar"},
  {"title": "Шкільні фрази: встав слово", "url": "https://wordwall.net/resource/9385451/academy-stars-3-unit1-chant", "teacher": true},
  {"title": "Перший день у школі: вікторина", "url": "https://wordwall.net/resource/9298594/as-3-unit-1-reading", "teacher": true}
 ],
 "films": [
  {"title": "Peppa Pig: School Play", "url": "https://www.youtube.com/watch?v=fYR1XlzGBDU", "compilation": true, "task": "Назви 3 дії: She’s singing. He’s running."},
  {"title": "Kipper: Cakes and Tails", "url": "https://www.youtube.com/watch?v=6oCYjefDpjs", "task": "Песик Кіппер і тістечка. 9 хвилин, без завдань: просто дивись і відпочивай."}
 ]},
{"unit": 2,
 "games": [
  {"title": "Справи й дозвілля: знайди пару", "url": "https://wordwall.net/uk/resource/9384333/academy-stars-3-unit-2", "teacher": true},
  {"title": "Слова: шибениця", "url": "https://wordwall.net/resource/36387708/as-3-unit-2-vocabulary"},
  {"title": "Справи й дозвілля: вікторина", "url": "https://wordwall.net/resource/9385016/academy-stars-3-unit-2-quiz", "teacher": true},
  {"title": "Справи й дозвілля: картки", "url": "https://wordwall.net/resource/5479922/english/as3-u2-chores", "teacher": true},
  {"title": "Частини будинку: підпиши малюнок", "url": "https://wordwall.net/resource/9385873/academy-stars-3-unit-2-parts-of-a-house", "teacher": true},
  {"title": "Дім: встав слово в текст", "url": "https://wordwall.net/resource/11070721/as3-u2-missing-words", "teacher": true},
  {"title": "Як часто: склади речення", "url": "https://wordwall.net/resource/10451608/academy-stars3-unit-2-frequency-adverbs", "teacher": true},
  {"title": "How often…? Крути колесо й відповідай", "url": "https://wordwall.net/resource/9386291/academy-stars-3-unit-2-how-often", "teacher": true}
 ],
 "films": [
  {"title": "Peppa Pig: Peppa and George Tidy Their Room", "url": "https://www.youtube.com/watch?v=s9VoK_TiSvU", "compilation": true, "task": "Скажи, як часто ти це робиш: I sometimes tidy up."},
  {"title": "Kipper: The Farm", "url": "https://www.youtube.com/watch?v=nYdtbD90W-c", "task": "Песик Кіппер на фермі. 9 хвилин, без завдань: просто дивись і відпочивай."},
  {"title": "Kipper Gets a Visitor", "url": "https://www.youtube.com/watch?v=OIktUIEbbHA", "task": "До Кіппера приходить гість. 9 хвилин, без завдань: просто дивись і відпочивай."}
 ]},
{"unit": 3,
 "games": [
  {"title": "Місця в місті: вікторина", "url": "https://wordwall.net/resource/10555682/academy-stars-3-unit-3-around-town", "teacher": true},
  {"title": "Місця: пошук слів", "url": "https://wordwall.net/resource/6097381/as3-unit-3-lesson-1"},
  {"title": "Where, Who, When: з’єднай", "url": "https://wordwall.net/resource/67728177/english/academy-stars-3-unit-3"},
  {"title": "was / were: гра Baamboozle", "url": "https://www.baamboozle.com/index.php/game/2465909"},
  {"title": "Місця в місті: знайди пару", "url": "https://wordwall.net/resource/9441663/academy-stars-3-unit-3-around-town", "teacher": true},
  {"title": "Які бувають люди: картки", "url": "https://wordwall.net/resource/7321217/english/as3-unit-3-personality", "teacher": true}
 ],
 "films": [
  {"title": "Peppa Pig: The Library", "url": "https://www.youtube.com/watch?v=FCVNGa5vdOY", "compilation": true, "task": "Після перегляду: Where was Peppa? Who was she with?"},
  {"title": "Пісня I Was, You Were", "url": "https://www.youtube.com/watch?v=KAsacxmPh1Q", "task": "Підспівуйте й піднімайте руку на was."},
  {"title": "Where were the kids yesterday?", "url": "https://www.youtube.com/watch?v=Y6-gJvaagow", "task": "Повторюй речення за диктором."},
  {"title": "Kipper: The Swimming Pool", "url": "https://www.youtube.com/watch?v=rD5RdBnGEuI", "task": "Песик Кіппер і басейн. 9 хвилин, без завдань: просто дивись і відпочивай."},
  {"title": "Kipper: Big Owl’s Bath", "url": "https://www.youtube.com/watch?v=xGQ5Z-Pa9eI", "task": "Велика Сова купається. 9 хвилин, без завдань: просто дивись і відпочивай."}
 ]},
{"unit": 4,
 "games": [
  {"title": "Усі слова: картки", "url": "https://wordwall.net/resource/74610090/academy-stars-3-unit-4-safari-adventure-all-words"},
  {"title": "Граматика на LearnEnglish Kids (Британська Рада)", "url": "https://learnenglishkids.britishcouncil.org/grammar-vocabulary/grammar-practice"},
  {"title": "Усі слова: знайди пару", "url": "https://wordwall.net/resource/11670097/as3-unit-4-vocabulary", "teacher": true},
  {"title": "Усі слова: вікторина", "url": "https://wordwall.net/resource/11670303/as3-unit-4-vocabulary-quiz", "teacher": true},
  {"title": "Їжа: пошук слів", "url": "https://wordwall.net/resource/11667655/as3-unit-4-find-the-words", "teacher": true},
  {"title": "Рахуємо чи не рахуємо: розклади слова", "url": "https://wordwall.net/resource/11072136/as3-unit-4-countable-or-uncountable", "teacher": true},
  {"title": "How much чи How many: влуч у слово", "url": "https://wordwall.net/resource/6231033/as3-u4-how-much-how-many", "teacher": true},
  {"title": "Що взяти на Північний полюс", "url": "https://wordwall.net/resource/11666908/as3-unit4-a-north-pole-adventure", "teacher": true}
 ],
 "films": [
  {"title": "Peppa Pig Makes a Pizza", "url": "https://www.youtube.com/watch?v=FXfOXsGs5LU", "compilation": true, "task": "Склади свою піцу: There are some olives. There isn’t any tuna."},
  {"title": "Peppa Pig: Shopping", "url": "https://www.youtube.com/watch?v=96YlibcnTxU", "compilation": true, "task": "Запитай: How much? How many?"},
  {"title": "Kipper: The Camping Trip", "url": "https://www.youtube.com/watch?v=rO_yUb0w_QY", "task": "Песик Кіппер у поході з наметом. 9 хвилин, без завдань: просто дивись і відпочивай."}
 ]}
],
"tables": {
"verbs": [
  ["play", "plays", "playing", "грати", "played"],
  ["read", "reads", "reading", "читати"],
  ["clean", "cleans", "cleaning", "чистити", "cleaned"],
  ["sleep", "sleeps", "sleeping", "спати"],
  ["go", "goes", "going", "іти"],
  ["wash", "washes", "washing", "мити", "washed"],
  ["study", "studies", "studying", "вивчати", "studied"],
  ["watch", "watches", "watching", "дивитися", "watched"],
  ["help", "helps", "helping", "допомагати", "helped"]
],
"why": {
  "go": "Дієслово go закінчується на o. Після o додаємо не -s, а -es: go – goes. Так само do – does. Це не виняток, а правило.",
  "wash": "Дієслово wash закінчується на sh. Після sh, ch, s, x саму -s важко вимовити, тому додаємо -es: wash – washes.",
  "watch": "Дієслово watch закінчується на ch. Після sh, ch, s, x саму -s важко вимовити, тому додаємо -es: watch – watches.",
  "study": "У дієслові study перед y стоїть приголосна. Тоді y змінюється на -ies: study – studies."
},
"maps": [
{"id": "verb", "title": "Звичайне дієслово", "text": "Замість play можна поставити інше дієслово.",
 "extra": [
  {"title": "Питальні слова", "red": ["do.ask", "does.ask", "did.ask"],
   "note": "What – що, Where – де, When – коли, Who – хто, Why – чому, How often – як часто. Питальне слово ставимо перед do, does, did. Who і with разом означають «з ким»: Who do you play with? For fun – заради розваги.",
   "ask": [
    {"word": "What", "after": "chess"},
    {"word": "Where", "after": "at school"},
    {"word": "When", "after": "on Mondays"},
    {"word": "Who", "end": "with", "after": "with Mia"},
    {"word": "Why", "after": "for fun"},
    {"word": "How often", "after": "twice a week"}
   ]}
 ],
 "times": [
  {"name": "Майбутнє", "color": "future", "learned": false, "lines": [
    {"id": "will", "who": ["I", "you", "we", "they", "he", "she", "it"], "ask": ["Will", "play?"], "yes": ["will play"], "no": ["will not play"]}]},
  {"name": "Теперішнє", "color": "now", "learned": true, "lines": [
    {"id": "do", "who": ["I", "you", "we", "they"], "ask": ["Do", "play?"], "yes": ["play"], "no": ["don’t play"]},
    {"id": "does", "who": ["he", "she", "it"], "ask": ["Does", "play?"], "yes": ["plays"], "no": ["doesn’t play"]}]},
  {"name": "Минуле", "color": "past", "learned": true, "lines": [
    {"id": "did", "who": ["I", "you", "we", "they", "he", "she", "it"], "ask": ["Did", "play?"], "yes": ["played"], "no": ["didn’t play"]}]}
 ]},
{"id": "be", "title": "To be – бути", "text": "Замість happy можна поставити інше слово: sad, at home, at school.",
 "times": [
  {"name": "Майбутнє", "color": "future", "learned": false, "lines": [
    {"id": "willbe", "who": ["I", "you", "we", "they", "he", "she", "it"], "ask": ["Will", "be happy?"], "yes": ["will be happy"], "no": ["will not be happy"]}]},
  {"name": "Теперішнє", "color": "now", "learned": true, "lines": [
    {"id": "am", "who": ["I"], "ask": ["Am", "happy?"], "yes": ["am happy"], "no": ["am not happy"]},
    {"id": "is", "who": ["he", "she", "it"], "ask": ["Is", "happy?"], "yes": ["is happy"], "no": ["isn’t happy"]},
    {"id": "are", "who": ["you", "we", "they"], "ask": ["Are", "happy?"], "yes": ["are happy"], "no": ["aren’t happy"]}]},
  {"name": "Минуле", "color": "past", "learned": true, "lines": [
    {"id": "was", "who": ["I", "he", "she", "it"], "ask": ["Was", "happy?"], "yes": ["was happy"], "no": ["wasn’t happy"]},
    {"id": "were", "who": ["you", "we", "they"], "ask": ["Were", "happy?"], "yes": ["were happy"], "no": ["weren’t happy"]}]}
 ]}
],
"tables": [
{"id": "simple", "unit": 1, "title": "Що робимо зазвичай", "text": "Так говоримо про те, що робимо завжди або часто.",
 "red": ["do.ask", "does.ask", "do.no", "does.no"], "note": "Do і does питають, don’t і doesn’t кажуть «ні». Дієслово після них просте, без -s.",
 "yellow": ["does.yes"], "note2": "Після he, she, it у реченні з плюсом додаємо -s.",
 "times": [{"name": "Теперішнє: зазвичай", "color": "now", "learned": true, "lines": [
  {"id": "do", "who": ["I", "you", "we", "they"], "ask": ["Do", "{v}?"], "yes": ["{v}"], "no": ["don’t {v}"]},
  {"id": "does", "who": ["he", "she", "it"], "ask": ["Does", "{v}?"], "yes": ["{s}"], "no": ["doesn’t {v}"]}]}]},
{"id": "continuous", "unit": 1, "title": "Що робимо просто зараз", "text": "Так говоримо про те, що відбувається зараз. Підказка: now.",
 "red": ["am.ask", "is.ask", "are.ask", "am.no", "is.no", "are.no"], "note": "Щоб запитати, ставимо am, is, are на початок. Щоб сказати «ні», додаємо not.",
 "yellow": ["am.yes", "is.yes", "are.yes"], "note2": "Беремо am, is або are і дієслово з -ing.",
 "times": [{"name": "Теперішнє: просто зараз", "color": "now", "learned": true, "lines": [
  {"id": "am", "who": ["I"], "ask": ["Am", "{ing}?"], "yes": ["am {ing}"], "no": ["am not {ing}"]},
  {"id": "is", "who": ["he", "she", "it"], "ask": ["Is", "{ing}?"], "yes": ["is {ing}"], "no": ["isn’t {ing}"]},
  {"id": "are", "who": ["you", "we", "they"], "ask": ["Are", "{ing}?"], "yes": ["are {ing}"], "no": ["aren’t {ing}"]}]}]},
{"id": "spelling", "unit": 1, "title": "Як додати -s", "text": "Буква перед закінченням підказує, що додати.",
 "redColumn": 2, "note": "Так змінюється дієслово після he, she, it.",
 "head": ["Коли", "I, you, we, they", "he, she, it"],
 "rows": [
  ["зазвичай + s", "read", "reads"],
  ["після sh, ch, s, x + es", "wash", "washes"],
  ["після o + es", "go", "goes"],
  ["приголосна + y: y → ies", "study", "studies"],
  ["голосна + y: + s", "play", "plays"]
 ]},
{"id": "often", "unit": 2, "title": "Як часто", "text": "Always, usually, sometimes, hardly ever, never відповідають на запитання «як часто?».",
 "redColumn": 1, "note": "Ці слова стоять перед дієсловом.",
 "head": ["Скільки", "Слово", "Приклад"],
 "rows": [
  ["завжди ●●●●", "always", "I always make my bed."],
  ["зазвичай ●●●○", "usually", "Dad usually washes up."],
  ["іноді ●●○○", "sometimes", "We sometimes play chess."],
  ["майже ніколи ●○○○", "hardly ever", "He hardly ever dusts."],
  ["ніколи ○○○○", "never", "The cat never tidies up."]
 ]},
{"id": "times", "unit": 2, "title": "Скільки разів", "text": "Так відповідаємо на запитання How often…?",
 "redRows": [0, 1], "note": "Один раз – once, двічі – twice. Далі просто: three times, four times.",
 "head": ["Разів", "На день", "На тиждень", "На місяць"],
 "rows": [
  ["1 раз", "once a day", "once a week", "once a month"],
  ["2 рази", "twice a day", "twice a week", "twice a month"],
  ["3 рази", "three times a day", "three times a week", "three times a month"]
 ]},
{"id": "be", "unit": 3, "title": "Зараз: am, is, are", "text": "Так говоримо про сьогодні: I am happy today. Підказки: today, now.",
 "red": ["am.ask", "is.ask", "are.ask"], "note": "Щоб запитати, ставимо am, is, are на початок.",
 "yellow": ["am.yes", "is.yes", "are.yes"], "note2": "I am, he is, you are: у кожного своє слово.",
 "times": [{"name": "Теперішнє", "color": "now", "learned": true, "lines": [
  {"id": "am", "who": ["I"], "ask": ["Am", "happy today?"], "yes": ["am happy today"], "no": ["am not happy today"]},
  {"id": "is", "who": ["he", "she", "it"], "ask": ["Is", "happy today?"], "yes": ["is happy today"], "no": ["isn’t happy today"]},
  {"id": "are", "who": ["you", "we", "they"], "ask": ["Are", "happy today?"], "yes": ["are happy today"], "no": ["aren’t happy today"]}]}]},
{"id": "was", "unit": 3, "title": "Учора: was, were", "text": "Так говоримо про вчора: I was happy yesterday. Підказки: yesterday, last week.",
 "red": ["was.ask", "were.ask"], "note": "Щоб запитати, ставимо was, were на початок.",
 "yellow": ["was.yes", "were.yes"], "note2": "З I, he, she, it беремо was. З you, we, they беремо were.",
 "times": [{"name": "Минуле", "color": "past", "learned": true, "lines": [
  {"id": "was", "who": ["I", "he", "she", "it"], "ask": ["Was", "happy yesterday?"], "yes": ["was happy yesterday"], "no": ["wasn’t happy yesterday"]},
  {"id": "were", "who": ["you", "we", "they"], "ask": ["Were", "happy yesterday?"], "yes": ["were happy yesterday"], "no": ["weren’t happy yesterday"]}]}]},
{"id": "past", "unit": 3, "title": "Що робили вчора: did, -ed", "text": "Так говоримо про вчора.",
 "red": ["did.ask", "did.no"], "note": "Did питає, didn’t каже «ні». Дієслово після них просте, без -ed.",
 "yellow": ["did.yes"], "note2": "У реченні з плюсом додаємо -ed. Форма однакова для всіх.",
 "times": [{"name": "Минуле", "color": "past", "learned": true, "lines": [
  {"id": "did", "who": ["I", "you", "we", "they", "he", "she", "it"], "ask": ["Did", "{v}?"], "yes": ["{ed}"], "no": ["didn’t {v}"]}]}]},
{"id": "ed", "unit": 3, "title": "Як додати -ed", "text": "Буква в кінці дієслова підказує, що додати.",
 "redColumn": 2, "color": "past", "note": "Так змінюється дієслово, коли говоримо про вчора.",
 "head": ["Коли", "Зазвичай", "Учора"],
 "rows": [
  ["зазвичай + ed", "watch", "watched"],
  ["після e + d", "live", "lived"],
  ["приголосна + y: y → ied", "study", "studied"],
  ["голосна + y: + ed", "play", "played"]
 ]},
{"id": "questions", "unit": 3, "title": "Слова-питання", "text": "Слово-питання підказує, про що питають.",
 "redColumn": 1, "note": "Слово-питання завжди стоїть на початку.",
 "head": ["Про що", "Слово", "Приклад"],
 "rows": [
  ["що, який", "What", "What was the weather like?"],
  ["хто", "Who", "Who were you with?"],
  ["де", "Where", "Where were you yesterday?"],
  ["коли", "When", "When was the film?"],
  ["як часто", "How often", "How often do you play chess?"]
 ]},
{"id": "place", "unit": 3, "title": "Де це", "text": "Кажемо, де стоїть будинок.",
 "redColumn": 1, "note": "Слово місця стоїть після is: The bank is next to the café.",
 "head": ["Де", "Слово", "Приклад"],
 "rows": [
  ["поруч із", "next to", "The bank is next to the café."],
  ["навпроти", "opposite", "The library is opposite the park."],
  ["позаду", "behind", "The bus stop is behind the hospital."],
  ["між", "between", "The cinema is between the bank and the café."]
 ]},
{"id": "my", "unit": 3, "title": "Хто і чий", "text": "Перше слово каже, хто. Друге каже, чий.",
 "redColumn": 1, "note": "Слово «чий» стоїть перед предметом: my room.",
 "head": ["Хто", "Чий", "Приклад"],
 "rows": [
  ["I", "my", "my room"],
  ["you", "your", "your book"],
  ["we", "our", "our cat"],
  ["they", "their", "their tent"],
  ["he", "his", "his hat"],
  ["she", "her", "her uncle"],
  ["it", "its", "its plate"]
 ]},
{"id": "some", "unit": 4, "title": "Є чи немає: some, any", "text": "Сир і суп не рахуємо, тому is. Оливки й печиво рахуємо, тому are.",
 "redColumn": 1, "note": "Some кажемо лише тут, у реченні з плюсом. У питанні й коли чогось немає, беремо any.",
 "head": ["?", "+", "–"],
 "rows": [
  ["Is there any cheese?", "There is some cheese.", "There isn’t any cheese."],
  ["Is there any soup?", "There is some soup.", "There isn’t any soup."],
  ["Are there any olives?", "There are some olives.", "There aren’t any olives."],
  ["Are there any biscuits?", "There are some biscuits.", "There aren’t any biscuits."]
 ]},
{"id": "many", "unit": 4, "title": "Скільки: much, many", "text": "Оливки можна порахувати, а сир – ні.",
 "redRows": [0, 2], "note": "Many беремо з тим, що рахуємо, much – з тим, що не рахуємо.",
 "head": ["Про що", "Рахуємо", "Не рахуємо"],
 "rows": [
  ["скільки?", "How many olives are there?", "How much cheese is there?"],
  ["багато", "There are a lot.", "There is a lot."],
  ["небагато", "There aren’t many.", "There isn’t much."]
 ]},
{"id": "dishes", "unit": 4, "title": "Чашка, тарілка, пляшка", "text": "Чай чи воду поштучно не рахуємо, тому рахуємо посуд.",
 "redColumn": 2, "note": "Коли посуду два або більше, додаємо -s до нього, а не до чаю: two cups of tea.",
 "head": ["Посуд", "Один", "Два"],
 "rows": [
  ["чашка", "a cup of tea", "two cups of tea"],
  ["тарілка", "a plate of pasta", "two plates of pasta"],
  ["пляшка", "a bottle of water", "two bottles of water"]
 ]}
]
},
"sentences": {
"1-1": [
  ["We study maths every day.", "Ми вивчаємо математику щодня."],
  ["Mia is studying science now.", "Мія зараз вивчає природничі науки."],
  ["The children are laughing now.", "Діти зараз сміються."],
  ["Leo plays football on Fridays.", "Лео грає у футбол щоп’ятниці."],
  ["I am doing my homework now.", "Я зараз роблю домашнє завдання."],
  ["The children have music on Mondays.", "У дітей музика щопонеділка."],
  ["Dad is reading a book now.", "Тато зараз читає книжку."],
  ["She does her homework every evening.", "Вона робить домашнє завдання щовечора."]
],
"1-2": [
  ["Tom studies science at school.", "Том вивчає природничі науки в школі."],
  ["Mum watches TV every evening.", "Мама дивиться телевізор щовечора."],
  ["Max does his homework after school.", "Макс робить домашнє завдання після школи."],
  ["She goes to the music room.", "Вона йде до кабінету музики."],
  ["Eva plays music every day.", "Єва грає музику щодня."],
  ["My brother washes the dog.", "Мій брат миє собаку."],
  ["He laughs at break time.", "Він сміється на перерві."],
  ["My sister studies social studies.", "Моя сестра вивчає суспільствознавство."]
],
"1-3": [
  ["Do they study art at school?", "Вони вивчають малювання в школі?"],
  ["Does Anna like music?", "Анна любить музику?"],
  ["Does he do his homework?", "Він робить домашнє завдання?"],
  ["We don’t have PE on Mondays.", "У нас немає фізкультури щопонеділка."],
  ["Tom doesn’t like science.", "Том не любить природничі науки."],
  ["Do you play football at school?", "Ти граєш у футбол у школі?"],
  ["Mia doesn’t study computer studies.", "Мія не вивчає інформатику."],
  ["I don’t play music every day.", "Я не граю музику щодня."]
],
"1-4": [
  ["Mia is good at science.", "У Мії добре з природничими науками."],
  ["We are good at music.", "У нас добре з музикою."],
  ["They are not good at PE.", "У них погано з фізкультурою."],
  ["Is Tom good at art?", "У Тома добре з малюванням?"],
  ["My sister is good at English.", "У моєї сестри добре з англійською."],
  ["Are they good at maths?", "У них добре з математикою?"],
  ["Leo isn’t good at computer studies.", "У Лео погано з інформатикою."],
  ["I’m not good at football.", "У мене погано з футболом."]
],
"1-5": [
  ["First, we have maths.", "Спочатку в нас математика."],
  ["Then she has break time.", "Потім у неї перерва."],
  ["We have science before lunch.", "У нас природничі науки перед обідом."],
  ["I have art after break time.", "У мене малювання після перерви."],
  ["First, I do my homework.", "Спочатку я роблю домашнє завдання."],
  ["Then I play football.", "Потім я граю у футбол."],
  ["He plays music before school.", "Він грає музику перед школою."],
  ["They have PE after English.", "У них фізкультура після англійської."]
],
"2-1": [
  ["My sister always tidies up.", "Моя сестра завжди прибирає."],
  ["I usually do my homework.", "Я зазвичай роблю домашнє завдання."],
  ["Leo sometimes sweeps the floor.", "Лео іноді підмітає підлогу."],
  ["We hardly ever watch a film.", "Ми майже ніколи не дивимося фільм."],
  ["Dad never plays computer games.", "Тато ніколи не грає в комп’ютерні ігри."],
  ["They always eat cereal.", "Вони завжди їдять пластівці."],
  ["Mum usually makes toast.", "Мама зазвичай робить тости."],
  ["Eva sometimes reads a comic.", "Єва іноді читає комікс."],
  ["I usually play chess, but now I am reading.", "Я зазвичай граю в шахи, але зараз читаю."],
  ["We always have art on Fridays.", "У п’ятницю в нас завжди малювання."],
  ["What do you usually do at home?", "Що ти зазвичай робиш удома?"],
  ["I usually have PE twice a week.", "Зазвичай у мене фізкультура двічі на тиждень."]
],
"2-2": [
  ["How often do you wash up?", "Як часто ти миєш посуд?"],
  ["How often does he make the bed?", "Як часто він застеляє ліжко?"],
  ["I dust my room once a month.", "Я витираю пил у кімнаті раз на місяць."],
  ["We play chess twice a week.", "Ми граємо в шахи двічі на тиждень."],
  ["Eva eats toast three times a day.", "Єва їсть тости тричі на день."],
  ["How often do they sweep the floor?", "Як часто вони підмітають підлогу?"],
  ["Tom cleans the basement once a month.", "Том прибирає підвал раз на місяць."],
  ["How often does Mia read a comic?", "Як часто Мія читає комікс?"]
],
"2-3": [
  ["What do you do on Saturdays?", "Що ти робиш по суботах?"],
  ["Who makes your bed?", "Хто застеляє твоє ліжко?"],
  ["Where does Mia play chess?", "Де Мія грає в шахи?"],
  ["When do you do your homework?", "Коли ти робиш домашнє завдання?"],
  ["Why do you like computer games?", "Чому тобі подобаються комп’ютерні ігри?"],
  ["How does Tom go to school?", "Як Том дістається до школи?"],
  ["Which comic do you like?", "Котрий комікс тобі подобається?"],
  ["Whose toast is this?", "Чий це тост?"],
  ["What does your cat eat?", "Що їсть твій кіт?"]
],
"3-1": [
  ["I was at the library yesterday.", "Учора я був у бібліотеці."],
  ["My parents are at the bank now.", "Мої батьки зараз у банку."],
  ["It was foggy last Monday.", "Минулого понеділка було туманно."],
  ["The children were very loud yesterday.", "Учора діти були дуже гучні."],
  ["It is sunny and warm today.", "Сьогодні сонячно й тепло."],
  ["My uncle was at the train station.", "Мій дядько був на вокзалі."],
  ["We were at the swimming pool.", "Ми були в басейні."],
  ["My cousin was naughty yesterday.", "Учора мій двоюрідний брат був неслухняний."]
],
"3-2": [
  ["My aunt wasn’t at the supermarket.", "Моя тітка не була в супермаркеті."],
  ["We weren’t at school yesterday.", "Учора ми не були в школі."],
  ["It wasn’t windy last week.", "Минулого тижня не було вітряно."],
  ["Was your uncle at the hospital?", "Твій дядько був у лікарні?"],
  ["Were they at the cinema yesterday?", "Вони були вчора в кінотеатрі?"],
  ["The lift wasn’t very quiet.", "Ліфт був не дуже тихий."],
  ["Was it cold on Sunday?", "У неділю було холодно?"],
  ["My cousins weren’t patient yesterday.", "Учора мої двоюрідні брати були нетерплячі."]
],
"3-3": [
  ["Where were your parents yesterday?", "Де вчора були твої батьки?"],
  ["Who was at the café?", "Хто був у кафе?"],
  ["When was the maths lesson?", "Коли був урок математики?"],
  ["Where was your aunt on Sunday?", "Де була твоя тітка в неділю?"],
  ["Who was she with yesterday?", "З ким вона була вчора?"],
  ["What was the weather like yesterday?", "Яка вчора була погода?"],
  ["When were you at the library?", "Коли ти був у бібліотеці?"],
  ["Who were they with?", "З ким вони були?"]
],
"3-4": [
  ["The supermarket is next to the bank.", "Супермаркет поруч із банком."],
  ["The café is opposite the cinema.", "Кафе навпроти кінотеатру."],
  ["The hospital is behind the park.", "Лікарня позаду парку."],
  ["The school is between the library and the park.", "Школа між бібліотекою і парком."],
  ["Is the bus stop near the station?", "Зупинка біля вокзалу?"],
  ["My uncle is behind the bus stop.", "Мій дядько позаду зупинки."],
  ["The swimming pool is opposite the school.", "Басейн навпроти школи."],
  ["The shopping centre is next to the hospital.", "Торговий центр поруч із лікарнею."]
],
"3-5": [
  ["Don’t be loud in the cinema.", "Не шуми в кінотеатрі."],
  ["Wait near the bank, please.", "Чекай біля банку, будь ласка."],
  ["Be kind to your grandparents.", "Будь добрим до бабусі й дідуся."],
  ["Don’t play football in the supermarket.", "Не грай у футбол у супермаркеті."],
  ["Be patient at the hospital.", "Будь терплячим у лікарні."],
  ["Don’t run at the train station.", "Не бігай на вокзалі."],
  ["Be careful at the swimming pool.", "Будь обережним у басейні."],
  ["Don’t be naughty at school.", "Будь слухняним у школі."]
],
"3-6": [
  ["My uncle washed the car yesterday.", "Учора мій дядько помив машину."],
  ["We played chess at the library.", "Ми грали в шахи в бібліотеці."],
  ["Mia tidied her room last week.", "Минулого тижня Мія прибрала у своїй кімнаті."],
  ["They waited at the bus stop.", "Вони чекали на зупинці."],
  ["I helped my grandparents last Sunday.", "Минулої неділі я допомагав бабусі й дідусеві."],
  ["Eva dusted the music room yesterday.", "Учора Єва витерла пил у кабінеті музики."],
  ["My cousins laughed at the cinema.", "Мої двоюрідні брати сміялися в кінотеатрі."],
  ["We studied maths last Friday.", "Минулої п’ятниці ми вивчали математику."]
],
"3-7": [
  ["Did you tidy up yesterday?", "Ти вчора прибирав?"],
  ["Did your aunt watch a film?", "Твоя тітка дивилася фільм?"],
  ["We didn’t wait at the bank.", "Ми не чекали в банку."],
  ["She didn’t wash up yesterday.", "Учора вона не мила посуд."],
  ["Did they play music last Friday?", "Вони грали музику минулої п’ятниці?"],
  ["Tom didn’t study science last week.", "Минулого тижня Том не вивчав природничі науки."],
  ["Did he help his parents?", "Він допомагав батькам?"],
  ["My cousin didn’t dust the room.", "Мій двоюрідний брат не витирав пил у кімнаті."]
],
"4-1": [
  ["There are three peppers in the backpack.", "У рюкзаку три перці."],
  ["There is cheese on the plate.", "На тарілці є сир."],
  ["There is one lizard in the tent.", "У наметі одна ящірка."],
  ["There are four sandwiches on the plate.", "На тарілці чотири бутерброди."],
  ["There is tea in the cup.", "У чашці є чай."],
  ["There are two torches in the tent.", "У наметі два ліхтарики."],
  ["There is tuna in the salad.", "У салаті є тунець."],
  ["There are six cups in the basement.", "У підвалі шість чашок."]
],
"4-2": [
  ["There is some soup at the café.", "У кафе є суп."],
  ["There are some torches in the backpack.", "У рюкзаку є кілька ліхтариків."],
  ["There isn’t any spinach in the salad.", "У салаті немає шпинату."],
  ["There aren’t any leopards in the park.", "У парку немає леопардів."],
  ["Is there any cheese in the sandwich?", "У бутерброді є сир?"],
  ["Are there any olives on the plate?", "На тарілці є оливки?"],
  ["There is some pasta on the plate.", "На тарілці є паста."],
  ["Are there any lizards in the tent?", "У наметі є ящірки?"]
],
"4-3": [
  ["How many sandwiches are there?", "Скільки там бутербродів?"],
  ["How much cheese is there?", "Скільки там сиру?"],
  ["How many torches are there in the tent?", "Скільки ліхтариків у наметі?"],
  ["How much soup is there?", "Скільки там супу?"],
  ["There isn’t much tea in the cup.", "У чашці небагато чаю."],
  ["There aren’t many olives on the plate.", "На тарілці небагато оливок."],
  ["How many peppers are there at the supermarket?", "Скільки перців у супермаркеті?"],
  ["There isn’t much water in the bottle.", "У пляшці небагато води."]
],
"4-4": [
  ["There is a cup of tea.", "Є чашка чаю."],
  ["There are two plates of pasta.", "Є дві тарілки пасти."],
  ["There is a bottle of water in the tent.", "У наметі є пляшка води."],
  ["There are three cups of tea.", "Є три чашки чаю."],
  ["I have a plate of salad.", "У мене є тарілка салату."],
  ["There are four bottles of water.", "Є чотири пляшки води."],
  ["There is a plate of cheese at the café.", "У кафе є тарілка сиру."],
  ["We have two plates of sandwiches.", "У нас є дві тарілки бутербродів."]
],
"4-5": [
  ["Let’s make a salad!", "Давай приготуємо салат!"],
  ["Let’s wash the plates!", "Давай помиємо тарілки!"],
  ["Let’s watch a film!", "Давай подивимося фільм!"],
  ["Let’s tidy up the tent!", "Давай приберемо в наметі!"],
  ["Let’s go to the cinema!", "Давай підемо в кінотеатр!"],
  ["Let’s eat some biscuits!", "Давай з’їмо печива!"],
  ["Let’s cook some mushrooms!", "Давай приготуємо гриби!"],
  ["Let’s play chess at the library!", "Давай пограємо в шахи в бібліотеці!"]
]
}
};
