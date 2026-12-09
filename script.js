(() => {
  // Mobile menu
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Use real images when they exist; otherwise the styled placeholder stays.
  const tryImage = (el, src, apply) => {
    const img = new Image();
    img.onload = () => { apply(src); el.classList.add('has-img'); };
    img.src = src; // a missing file simply keeps the placeholder
  };
  document.querySelectorAll('.screen[data-src]').forEach(el =>
    tryImage(el, el.dataset.src, s => {
      el.style.backgroundImage = `url("${s}")`;
    }));

  // Store links: set real URLs here once the app is published.
  const STORE_LINKS = { android: '#download', ios: '#download' };
  document.querySelectorAll('[data-store]').forEach(a => {
    a.href = STORE_LINKS[a.dataset.store] || '#download';
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
