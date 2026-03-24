'use strict';

// ── BURGER / MENU MOBILE ────────────────────────────

let burger = document.getElementById("burger");
let mobileMenu = document.getElementById("mobile-menu");
let body = document.body;

function toggleMobileMenu() {
  burger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
  body.classList.toggle("menu-open");
}

if (burger) {
  burger.addEventListener("click", toggleMobileMenu);
}

// Ferme le menu en cliquant sur un lien
document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");

    if (href.startsWith("#") && href !== "#") {
      e.preventDefault();

      toggleMobileMenu();

      setTimeout(() => {
        const targetSection = document.querySelector(href);
        if (targetSection) {
          const headerHeight = 80;
          const targetPosition = targetSection.offsetTop - headerHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
          history.replaceState(null, null, href);
        }
      }, 400);
    } else if (href === "#") {
      e.preventDefault();
      toggleMobileMenu();
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 400);
    } else {
      toggleMobileMenu();
    }
  });
});

// Ferme le menu sur Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
    toggleMobileMenu();
  }
});

// ── NAV : bordure au scroll ──────────────────────────

const navbar = document.getElementById("navbar");
window.addEventListener(
  "scroll",
  () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  },
  { passive: true }
);

// ── BARRES DE COMPÉTENCES ────────────────────────────

const bars = document.querySelectorAll(".skill-bar-fill");

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        setTimeout(() => {
          el.style.width = el.dataset.width + "%";
        }, 150);
        barObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.3 }
);

bars.forEach((bar) => barObserver.observe(bar));

// ── SCROLL ANIMATIONS ────────────────────────────────

function initScrollAnimations() {
  const animatedElements = new Set();

  // Sections (fade in)
  const animatedSections = document.querySelectorAll("section");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animatedElements.has(entry.target)) {
          entry.target.classList.add("animate-fade-in");
          animatedElements.add(entry.target);
          sectionObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  animatedSections.forEach((section) => {
    if (section.id !== "accueil") {
      section.classList.add("scroll-animate");
      sectionObserver.observe(section);
    }
  });

  // Timeline items (slide in)
  const timelineItems = document.querySelectorAll(".timeline-item");
  const timelineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animatedElements.has(entry.target)) {
          entry.target.classList.add("animate-slide-in");
          animatedElements.add(entry.target);
          timelineObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  timelineItems.forEach((item) => {
    item.classList.add("timeline-animate");
    timelineObserver.observe(item);
  });

  // Project cards (stagger)
  const projectCards = document.querySelectorAll(".project-card");
  const projectObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting && !animatedElements.has(entry.target)) {
          setTimeout(() => {
            entry.target.classList.add("animate-project-in");
          }, index * 120);
          animatedElements.add(entry.target);
          projectObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  projectCards.forEach((card) => {
    card.classList.add("project-animate");
    projectObserver.observe(card);
  });
}

document.addEventListener("DOMContentLoaded", initScrollAnimations);

// ── LIEN ACTIF DANS LA NAV ───────────────────────────

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.remove("active"));
        const active = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`
        );
        if (active) active.classList.add("active");
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => activeObserver.observe(s));
