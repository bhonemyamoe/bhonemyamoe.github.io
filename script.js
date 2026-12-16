// Mobile navigation menu

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});

/* ======================================
   SCROLL REVEAL & BACK TO TOP
====================================== */

// Reveal sections as visitors scroll
const revealElements = document.querySelectorAll(
  '.hero, .section, .project-showcase'
);

revealElements.forEach(element => {
  element.classList.add('scroll-reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});

// Create floating back-to-top button
const backToTop = document.createElement('button');

backToTop.id = 'backToTop';
backToTop.innerHTML = '↑';
backToTop.setAttribute('aria-label', 'Back to top');

document.body.appendChild(backToTop);

// Show button after scrolling
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

// Return to the top when clicked
backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
