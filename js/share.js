/* Поділитися: картинка з досягненнями та виклик другові за посиланням.
   Сайт нічого не надсилає сам: дитина чи батьки вибирають, кому відправити. Імен на картинці й у посиланні немає. */
(function () {
  'use strict';
  const App = window.App, { store } = App;
  // Копія сайту на комп’ютері теж має давати посилання, яке відкриється в друга
  const SITE = 'https://lion4ik85.github.io/english/';
  const base = () => location.protocol === 'https:' ? new URL('.', location.href).href : SITE;

  // ---- Виклик: mode – гра, set – набір, vs – скільки вгадав друг, w – номери слів у data/words.json.
  // У «Швидкій хвилинці» слів багато, тому замість w – b: слово номер i є в наборі, якщо біт i дорівнює 1 (шістнадцятковий запис).
  const DUEL_MAX = { __proto__: null, quiz: 10, build: 10, pairs: 6, fast: Infinity };
  App.canDuel = mode => mode in DUEL_MAX;
  const toBits = ids => {
    const hex = [];
    ids.forEach(i => { hex[i >> 2] = (hex[i >> 2] || 0) | 1 << (i & 3); });
    return Array.from(hex, x => (x || 0).toString(16)).join('');
  };
  const fromBits = text => /^[0-9a-f]{1,250}$/.test(text) ? [...text].flatMap((c, k) => [0, 1, 2, 3].filter(b => parseInt(c, 16) >> b & 1).map(b => k * 4 + b)) : [];
  App.duelQuery = (all, d) => {
    const ids = d.words.map(w => all.indexOf(w));
    return `mode=${d.mode}&set=${d.set}&vs=${d.vs}&${d.mode === 'fast' ? 'b=' + toBits(ids) : 'w=' + ids.map(i => i.toString(36)).join('.')}`;
  };
  App.readDuel = all => {
    const mode = App.param('mode'), vs = Number(App.param('vs')), fast = mode === 'fast';
    const ids = fast ? fromBits(App.param('b') || '') : (App.param('w') || '').split('.').map(x => /^[0-9a-z]{1,3}$/.test(x) ? parseInt(x, 36) : -1);
    const words = ids.map(i => all[i]);
    const fine = App.canDuel(mode) && App.param('vs') !== null && Number.isInteger(vs) && vs >= 0 && vs <= (fast ? 200 : words.length)
      && words.length >= (fast ? 8 : 2) && words.length <= DUEL_MAX[mode] && words.every(Boolean) && new Set(ids).size === ids.length;
    return fine ? { mode, vs, words } : null;
  };
  App.sendDuel = async (all, d) => {
    const name = App.MODES.find(m => m[0] === d.mode)[1], url = `${base()}games.html?${App.duelQuery(all, d)}`;
    const text = `Виклик! Мій результат у грі «${name}»: ${d.mode === 'fast' ? `${d.vs} ${App.plural(d.vs, 'слово', 'слова', 'слів')} за хвилину` : `${d.vs} з ${d.words.length}`}. А скільки вийде в тебе?`;
    if (navigator.share) {
      try { await navigator.share({ text, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      App.toast('Виклик скопійовано. Встав його в чат із другом.');
    } catch (e) {
      window.prompt('Скопіюй виклик і надішли другові:', `${text} ${url}`);
    }
  };

  // ---- Картинка з досягненнями
  const count = data => {
    const words = App.wordsOf(data, 'all');
    return {
      stickers: data.plan.filter(d => App.hasSticker(data, d)).length, stars: App.allStars(), fast: store.get('en-fast', 0),
      known: words.filter(w => App.isKnown(w[0])).length, words: words.length
    };
  };
  App.canShareCard = data => { const c = count(data); return c.stickers + c.stars + c.fast > 0; };

  const INK = '#2a1a5e', SUN = '#ffd23f', W = 1080, H = 1350;
  async function drawCard(data) {
    const c = count(data), canvas = document.createElement('canvas'), g = canvas.getContext('2d');
    canvas.width = W;
    canvas.height = H;
    const font = (size, weight = 900) => `${weight} ${size}px Nunito, "Trebuchet MS", sans-serif`;
    const fonts = Promise.all([document.fonts.load(font(80), 'Мої abc 123'), document.fonts.load(font(40, 700), 'Мої abc 123')]).catch(() => {});
    await Promise.race([fonts, new Promise(ok => setTimeout(ok, 1000))]); // без мережі чи з повільною – системний шрифт
    const put = (text, x, y, size, color = INK, weight) => { g.font = font(size, weight); g.fillStyle = color; g.fillText(text, x, y); };
    const box = (x, y, w, h, r, color) => { g.fillStyle = color; g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); };
    // Малюнки наліпок. З диска (file://) браузер не дозволяє зберегти картинку з файлами, тому там і без мережі – емодзі
    const load = d => new Promise(ok => {
      const img = new Image();
      img.onload = () => ok(img);
      img.onerror = () => ok(null);
      setTimeout(() => ok(null), 4000);
      img.src = App.stickerSrc(d);
    });
    const pics = location.protocol === 'file:' ? [] : await Promise.all(data.plan.map(load));
    const sticker = (k, i, x, y, size) => {
      if (pics[i]) { k.drawImage(pics[i], x - size * 0.6, y - size * 0.6, size * 1.2, size * 1.2); return; }
      k.font = `${size}px sans-serif`;
      k.textAlign = 'center';
      k.textBaseline = 'middle';
      k.fillStyle = '#000';
      k.fillText(data.plan[i].sticker[0], x, y);
    };
    // Силует закритої наліпки
    const shadow = (i, x, y, size) => {
      const s = document.createElement('canvas'), k = s.getContext('2d');
      s.width = s.height = size * 2;
      sticker(k, i, size, size, size);
      k.globalCompositeOperation = 'source-in';
      k.fillStyle = INK;
      k.fillRect(0, 0, size * 2, size * 2);
      g.globalAlpha = 0.16;
      g.drawImage(s, x - size, y - size);
      g.globalAlpha = 1;
    };
    g.fillStyle = SUN;
    g.fillRect(0, 0, W, H);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    put('Мої досягнення', W / 2, 110, 92);
    put('Англійська на канікулах', W / 2, 190, 44, INK, 700);

    box(50, 250, W - 100, 640, 48, '#ffffff');
    put(`Наліпки: ${c.stickers} з ${data.plan.length}`, W / 2, 312, 50);
    data.plan.forEach((d, i) => {
      const row = Math.floor(i / 5), inRow = Math.min(5, data.plan.length - row * 5);
      const x = W / 2 + (i % 5 - (inRow - 1) / 2) * 184, y = 440 + row * 170;
      if (App.hasSticker(data, d)) sticker(g, i, x, y, 124); else shadow(i, x, y, 112);
    });

    const facts = [[c.stars, App.plural(c.stars, 'зірка', 'зірки', 'зірок')], [c.known, `${App.plural(c.known, 'слово', 'слова', 'слів')} вивчено`]];
    if (c.fast) facts.push([c.fast, `${App.plural(c.fast, 'слово', 'слова', 'слів')} за хвилину`]);
    const gap = 24, w = (W - 100 - gap * (facts.length - 1)) / facts.length;
    facts.forEach(([n, label], i) => {
      const x = 50 + i * (w + gap);
      box(x, 930, w, 250, 40, INK);
      put(i ? String(n) : `★ ${n}`, x + w / 2, 1025, 104, SUN);
      put(label, x + w / 2, 1125, 36, '#ffffff', 700);
    });
    put(base().replace(/^https:\/\/|\/$/g, ''), W / 2, 1268, 40, INK, 700);
    return { canvas, text: `Мої досягнення з англійської: ${c.stars} ${App.plural(c.stars, 'зірка', 'зірки', 'зірок')}, ${c.stickers} ${App.plural(c.stickers, 'наліпка', 'наліпки', 'наліпок')}.` };
  }

  App.shareCard = async data => {
    const { canvas, text } = await drawCard(data), blob = await new Promise(ok => canvas.toBlob(ok, 'image/png'));
    if (!blob) return;
    const file = new File([blob], 'english-dosiahnennia.png', { type: 'image/png' }), src = URL.createObjectURL(blob);
    const box = document.createElement('dialog');
    box.className = 'show card';
    box.setAttribute('aria-label', 'Картинка з досягненнями');
    const can = !!(navigator.canShare && navigator.canShare({ files: [file] }));
    box.innerHTML = `<img src="${src}" alt="${App.esc(text)}">
      <div class="row">${can ? '<button type="button" class="go" id="card-send">Надіслати</button>' : ''}<a class="btn${can ? '' : ' go'}" href="${src}" download="${file.name}">Зберегти картинку</a><button type="button" id="card-close">Закрити</button></div>`;
    document.querySelectorAll('dialog.card').forEach(old => old.remove()); // попереднє вікно або подвійне натискання
    document.body.append(box);
    box.addEventListener('close', () => { box.remove(); setTimeout(() => URL.revokeObjectURL(src), 60000); });
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.querySelector('#card-close').onclick = () => box.close();
    if (can) box.querySelector('#card-send').onclick = async () => {
      try { await navigator.share({ files: [file], text }); } catch (e) { if (e.name !== 'AbortError') App.toast('Не вдалося надіслати. Збережи картинку й додай її в чат.'); }
    };
    box.showModal();
  };
  App.shareButton = () => '<button type="button" class="go" data-share>Поділитися досягненнями</button>';
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-share]')) return;
    if (App.canShareCard(App.data)) { App.toast('Готую картинку…'); App.shareCard(App.data); } else App.toast('Поки що ділитися нічим. Пройди будь-яку гру, здобудь першу зірку й повертайся!');
  });
})();
