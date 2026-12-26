App.page((data, main) => {
  const name = u => { const l = data.lessons.find(x => x.unit === u); return `Unit ${u}${l ? '. ' + App.esc(l.name) : ''}`; };
  const block = (key, draw) => `<div class="cols">${data.links.filter(l => l[key].length).map(l => `<div><h3>${name(l.unit)}</h3>${draw(l[key])}</div>`).join('')}</div>`;
  main.innerHTML = `<section class="sun"><div class="wrap"><h1>Посилання</h1><p>Це додаток для охочих. Усе потрібне вже є на цьому сайті. Мультфільми грають прямо тут, ігри відкриваються в новій вкладці.</p></div></section>
    <section id="films"><div class="wrap"><h2>Мультфільми і пісні</h2><p>Мультфільми про Кіппера – просто для відпочинку. Решту дивіться двічі: спершу просто так, потім із завданням.</p>${block('films', f => App.films(f))}</div></section>
    <section class="soft"><div class="wrap"><h2>Готові ігри в інтернеті</h2>${block('games', App.gameLinks)}</div></section>`;
});
