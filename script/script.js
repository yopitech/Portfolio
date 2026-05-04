'use strict';

// ── BURGER / MENU MOBILE ──────────────────────────────────────────
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
  }
});

// ── NAV : BORDURE AU SCROLL ───────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ── BARRES DE COMPÉTENCES ─────────────────────────────────────────
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      el.style.width = el.dataset.width + '%';
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-bar-fill').forEach(bar => {
  barObserver.observe(bar);
});

// ── LIEN ACTIF DANS LA NAV ───────────────────────────────────────
const navLinks = document.querySelectorAll('.nav-links a');
const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

document.querySelectorAll('section[id]').forEach(s => {
  activeObserver.observe(s);
});

// ── DARK / LIGHT MODE ────────────────────────────────────────────
(function () {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  // Applique la préférence sauvegardée avant le premier rendu
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light');
  }

  btn.addEventListener('click', () => {
    document.body.classList.toggle('light');
    localStorage.setItem(
      'theme',
      document.body.classList.contains('light') ? 'light' : 'dark'
    );
  });
})();

// ── LIGHTBOX ─────────────────────────────────────────────────────
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightbox-img');
const lightboxCap   = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

if (lightbox) {
  document.querySelectorAll('.lightbox-trigger').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      lightboxImg.src        = link.dataset.src;
      lightboxImg.alt        = link.dataset.caption || '';
      lightboxCap.textContent = link.dataset.caption || '';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
}
