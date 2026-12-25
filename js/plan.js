App.page((data, main) => {
  const { esc } = App, today = App.today(), total = data.plan.length;
  main.innerHTML = `<section class="sun"><div class="wrap"><h1>План на два тижні</h1>
    <p>Щодня 25–30 хвилин. <b id="count" role="status"></b></p></div></section>
    <section><div class="wrap days">${data.plan.map(d => `<div class="day" id="day-${d.date}">
      <label><input type="checkbox" value="${d.date}"><span><span class="when">${d.date === today ? '<b>Сьогодні.</b> ' : ''}${App.longDate(d.date)}</span><b class="title">${esc(d.title)}</b></span>${App.sticker(d, false)}</label>
      ${App.dayParts(data, d, 'task')}</div>`).join('')}</div></section>`;
  const boxes = [...main.querySelectorAll('input')];
  const draw = () => {
    const days = App.days();
    boxes.forEach(b => {
      b.checked = !!days[b.value];
      b.closest('.day').classList.toggle('done', b.checked);
      b.closest('.day').querySelector('.sticker').classList.toggle('shut', !b.checked);
    });
    document.getElementById('count').textContent = `Виконано ${boxes.filter(b => b.checked).length} з ${total} днів.`;
  };
  boxes.forEach(b => { b.onchange = () => { App.setDay(b.value, b.checked); draw(); }; });
  draw();
});
