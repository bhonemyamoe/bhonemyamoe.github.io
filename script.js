
// Mobile menu
const menu = document.getElementById('menu');
const links = document.getElementById('links');

const setMenu = open => {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};

menu.onclick = () => {
  setMenu(!links.classList.contains('open'));
};

links.onclick = () => setMenu(false);

// Placeholder links
let timer;

document.querySelectorAll('[data-todo], a[href^="mailto:YOUR"]').forEach(a => {
  a.addEventListener('click', e => {
    if (a.getAttribute('href') !== '#' && !a.href.includes('YOUR_')) return;

    e.preventDefault();

    const t = document.getElementById('toast');
    t.textContent = (a.dataset.todo || 'Email address') + ': link coming soon.';

    clearTimeout(timer);
    timer = setTimeout(() => t.textContent = '', 2500);
  });
});

// Image fallback
document.querySelectorAll('.frame img').forEach(img => {
  img.onerror = () => img.remove();

  if (img.complete && !img.naturalWidth) {
    img.remove();
  }
});

// Scroll reveal and active navigation
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('show');
        reveal.unobserve(e.target);
      }
    });
  }, { threshold: 0.05 });

  document.querySelectorAll('.reveal').forEach(el => {
    reveal.observe(el);
  });

  const spy = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        links.querySelectorAll('a').forEach(a => {
          a.classList.toggle('on', a.hash === '#' + e.target.id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  document.querySelectorAll('section').forEach(s => {
    spy.observe(s);
  });

} else {
  document.querySelectorAll('.reveal').forEach(el => {
    el.classList.add('show');
  });
}
