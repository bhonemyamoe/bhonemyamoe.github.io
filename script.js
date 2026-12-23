
// Mobile navigation menu
const menuButton = document.getElementById('menu');
const navLinks = document.getElementById('links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

// Highlight the current page in the navigation.
const currentFile = window.location.pathname.split('/').pop() || 'index.html';

const pageNames = {
  'index.html': 'home',
  'about.html': 'about',
  'skills.html': 'skills',
  'projects.html': 'projects',
  'certificates.html': 'certificates',
  'contact.html': 'contact'
};

const currentPage = pageNames[currentFile] || 'home';

navLinks?.querySelectorAll('a[data-page]').forEach(link => {
  if (link.dataset.page === currentPage) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});

// Scroll-reveal animation for content cards.
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  document.querySelectorAll('.reveal').forEach(element => {
    revealObserver.observe(element);
  });
} else {
  document.querySelectorAll('.reveal').forEach(element => {
    element.classList.add('show');
  });
}

// Keep the original fallback text when an image is missing.
document.querySelectorAll('.frame img').forEach(img => {
  img.addEventListener('error', () => img.remove());

  if (img.complete && !img.naturalWidth) {
    img.remove();
  }
});

// Friendly message for project/certificate links that still need URLs.
let toastTimer;

document.querySelectorAll('[data-todo], a[href^="mailto:YOUR"]').forEach(link => {
  link.addEventListener('click', event => {
    if (link.getAttribute('href') !== '#' && !link.href.includes('YOUR_')) {
      return;
    }

    event.preventDefault();

    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = (link.dataset.todo || 'Email address') + ': link coming soon.';

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.textContent = '';
    }, 2500);
  });
});

