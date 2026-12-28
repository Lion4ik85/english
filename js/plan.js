App.page((data, main) => {
  const { esc } = App, today = App.today(), total = data.plan.length;
  main.innerHTML = `<section class="sun"><div class="wrap"><h1>План на два тижні</h1>
    <p>Щодня 25–30 хвилин. <b id="count" role="status"></b></p><p>День зарахується сам, коли кожна вправа матиме хоча б 2 зірки.</p></div></section>
    <section><div class="wrap days">${data.plan.map(d => `<div class="day" id="day-${d.date}">
      <label><input type="checkbox" value="${d.date}"><span><span class="when">${d.date === today ? '<b>Сьогодні.</b> ' : ''}${App.longDate(d.date)}</span><b class="title">${esc(d.title)}</b></span><span class="spot"></span></label><div class="missing" role="status"></div>
      ${App.dayParts(data, d, 'task')}</div>`).join('')}</div></section>`;
  const boxes = [...main.querySelectorAll('input')];
  const draw = () => {
    data.plan.forEach(d => { document.querySelector(`#day-${CSS.escape(d.date)} .spot`).innerHTML = App.hasSticker(data, d) ? App.stickerButton(d) : App.stickerShut(d); });
    const days = App.days();
    boxes.forEach(b => {
      b.checked = !!days[b.value];
      b.disabled = b.checked && App.dayReady(data, data.plan.find(d => d.date === b.value)); // зараховано самим сайтом
      b.closest('.day').classList.toggle('done', b.checked);
    });
    document.getElementById('count').textContent = `Виконано ${boxes.filter(b => b.checked).length} з ${total} днів.`;
  };
  boxes.forEach(b => { 
    b.onchange = () => {
      const missing = b.checked && App.dayMissing(data, data.plan.find(d => d.date === b.value));
      b.closest('.day').querySelector('.missing').innerHTML = missing || '';
      if (!missing) App.setDay(b.value, b.checked);
      draw();
    };
  });
  App.celebrate(data);
  draw();
});
