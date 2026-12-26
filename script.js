const search = document.querySelector('#busca');
const cards = [...document.querySelectorAll('.category-card')];
const emptyState = document.querySelector('#sem-resultados');

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
}

function updateCardLinks(query) {
  for (const card of cards) {
    const category = card.querySelector('.category-name').textContent.toLocaleLowerCase('pt-BR');
    const searched = query ? ` a peça ${query} na categoria ${category}` : ` peças de ${category}`;
    const message = `Olá, quero consultar${searched}.`;
    card.href = `https://wa.me/5575998890543?text=${encodeURIComponent(message)}`;
  }
}

search.addEventListener('input', () => {
  const rawQuery = search.value.trim();
  const query = normalize(rawQuery);
  let visible = 0;
  for (const card of cards) {
    const match = normalize(`${card.querySelector('.category-name').textContent} ${card.dataset.category}`).includes(query);
    card.hidden = !match;
    if (match) visible += 1;
  }
  emptyState.hidden = visible !== 0;
  updateCardLinks(rawQuery);
});

const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menu.classList.toggle('is-open', !expanded);
});
menu.addEventListener('click', event => {
  if (event.target.closest('a')) {
    menu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});
document.querySelector('#ano').textContent = new Date().getFullYear();
