(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const filter = document.querySelector('#project-filter');
  const cards = [...document.querySelectorAll('.project-card')];
  if (filter) {
    filter.addEventListener('change', () => {
      const value = filter.value;
      cards.forEach(card => {
        card.hidden = value !== 'all' && card.dataset.status !== value;
      });
    });
  }
})();