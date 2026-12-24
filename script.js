
const searchInput = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.info-card')];
const filters = [...document.querySelectorAll('.side-link')];
const count = document.getElementById('resultCount');
const empty = document.getElementById('emptyState');

let active = 'all';

function update() {
  const query = searchInput.value.trim().toLocaleLowerCase('ru');
  let shown = 0;

  cards.forEach(card => {
    const matchesCategory =
      active === 'all' || card.dataset.category === active;

    const searchableText =
      (card.dataset.search + ' ' + card.innerText).toLocaleLowerCase('ru');

    const matchesText = !query || searchableText.includes(query);
    const visible = matchesCategory && matchesText;

    card.hidden = !visible;
    if (visible) shown++;
  });

  count.textContent = shown;
  empty.hidden = shown !== 0;
}

filters.forEach(button => {
  button.addEventListener('click', () => {
    active = button.dataset.filter;
    filters.forEach(filter => {
      filter.classList.toggle('active', filter === button);
    });
    update();
  });
});

searchInput.addEventListener('input', update);

document.querySelectorAll('[data-jump]').forEach(link => {
  link.addEventListener('click', () => {
    active = link.dataset.jump;
    filters.forEach(filter => {
      filter.classList.toggle('active', filter.dataset.filter === active);
    });
    update();
  });
});

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');

function closeModal() {
  modal.hidden = true;
}

document.querySelectorAll('.details-btn').forEach(button => {
  button.addEventListener('click', () => {
    modalTitle.textContent = button.dataset.title;
    modalDesc.textContent = button.dataset.desc;
    modal.hidden = false;
  });
});

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOk').addEventListener('click', closeModal);

modal.addEventListener('click', event => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();

  if (event.key === '/' && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.getElementById('menuBtn').addEventListener('click', () => {
  document.querySelector('.topnav').classList.toggle('open');
});

update();
