/**
 * Portfolio Hero - script.js
 * Handles: load animations, typing effect, section nav observer, smooth scroll,
 * section parallax, and profile-card scroll motion.
 */

document.addEventListener("DOMContentLoaded", () => {
  initLoadAnimations();
  initTypingEffect();
  initSectionNavObserver();
  initSmoothScroll();
  initSectionParallax();
  // initScrollProfileCard();
});

/* ============================================================
   LOAD ANIMATIONS - sequential CSS class toggles
   ============================================================ */
function initLoadAnimations() {
  const orbs = document.querySelector(".bg-orbs");
  const label = document.querySelector('[data-anim="label"]');
  const name = document.querySelector('[data-anim="name"]');
  const typing = document.querySelector('[data-anim="typing"]');
  const description = document.querySelector('[data-anim="description"]');
  const cta = document.querySelector('[data-anim="cta"]');
  const card = document.querySelector('[data-anim="card"]');

  const schedule = [
    { el: orbs, className: "visible", delay: 200 },
    { el: label, className: "visible", delay: 400 },
    { el: name, className: "visible", delay: 600 },
    { el: typing, className: "visible", delay: 800, callback: () => startTyping() },
    { el: description, className: "visible", delay: 1000 },
    { el: cta, className: "visible", delay: 1200 },
    { el: card, className: "visible", delay: 1400 },
  ];

  schedule.forEach(({ el, className, delay, callback }) => {
    if (!el) return;
    setTimeout(() => {
      el.classList.add(className);
      if (callback) callback();
    }, delay);
  });
}

/* ============================================================
   TYPING EFFECT - cycles through role titles
   ============================================================ */
const TYPING_PHRASES = [
  "FastAPI Engineer",
  "REST API Architect",
  "Backend Systems Builder",
];

let typingStarted = false;
let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimeout = null;

function initTypingEffect() {
  // Typing starts via load animation callback at 0.8s.
}

function startTyping() {
  if (typingStarted) return;
  typingStarted = true;
  typeNext();
}

function typeNext() {
  const textEl = document.getElementById("typingText");
  if (!textEl) return;

  const currentPhrase = TYPING_PHRASES[typingIndex];

  if (!isDeleting) {
    textEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentPhrase.length) {
      isDeleting = true;
      typingTimeout = setTimeout(typeNext, 2000);
      return;
    }
    typingTimeout = setTimeout(typeNext, 80);
  } else {
    textEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      typingIndex = (typingIndex + 1) % TYPING_PHRASES.length;
      typingTimeout = setTimeout(typeNext, 400);
      return;
    }
    typingTimeout = setTimeout(typeNext, 45);
  }
}

/* ============================================================
   SECTION NAV - Intersection Observer for active state
   ============================================================ */
function initSectionNavObserver() {
  const sectionIds = ["home", "about", "projects", "contact"];
  const navButtons = document.querySelectorAll(".section-nav-btn");

  const observerOptions = {
    root: null,
    rootMargin: "-45% 0px -45% 0px",
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navButtons.forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.section === id);
        });
      }
    });
  }, observerOptions);

  sectionIds.forEach((id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target;
      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

/* ============================================================
   SMOOTH SCROLL - anchor links
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (href === "#" || !href) return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

/* ============================================================
   SECTION PARALLAX - page content only, nav stays fixed
   ============================================================ */
function initSectionParallax() {
  const layers = [
    document.querySelector("#home .hero-inner"),
    ...document.querySelectorAll("#about .section-inner, #projects .section-inner, #contact .section-inner"),
  ].filter(Boolean);

  if (!layers.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let frame = null;

  const updateLayers = () => {
    frame = null;
    const viewportHeight = window.innerHeight || 1;

    layers.forEach((layer) => {
      const section = layer.closest(".section");
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const viewportCenter = viewportHeight / 2;
      const distance = (sectionCenter - viewportCenter) / viewportHeight;
      const offset = Math.max(-36, Math.min(36, distance * -28));

      layer.style.setProperty("--parallax-y", `${offset}px`);
    });
  };

  const scheduleUpdate = () => {
    if (frame) return;
    frame = requestAnimationFrame(updateLayers);
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  scheduleUpdate();
}

/* ============================================================
   SCROLL PROFILE CARD - shrink into the top-right corner
   ============================================================ */
function initScrollProfileCard() {
  const card = document.querySelector(".hero-card-wrap");
  const about = document.getElementById("about");
  const photoInner = document.querySelector(".profile-photo-inner");

  if (!card || !about || !photoInner) return;

  let frame = null;
  let origin = null;
  let placeholder = null;
  const minScale = 0.22;
  const cornerOffset = 16;

  const ease = (value) => value * value * (3 - 2 * value);

  const resetCard = () => {
    card.style.position = "";
    card.style.top = "";
    card.style.right = "";
    card.style.width = "";
    card.style.height = "";
    card.style.zIndex = "";
    card.style.transform = "";
    card.style.transformOrigin = "";
    card.style.willChange = "";
    photoInner.style.borderRadius = "";
    if (placeholder) {
      placeholder.style.display = "none";
    }
  };

  const captureOrigin = () => {
    const wasFixed = card.style.position === "fixed";

    if (wasFixed) {
      resetCard();
    }

    const rect = card.getBoundingClientRect();
    origin = {
      top: rect.top + window.scrollY,
      right: window.innerWidth - rect.right,
      width: rect.width,
      height: rect.height,
    };

    if (!placeholder) {
      placeholder = document.createElement("div");
      placeholder.className = "hero-card-placeholder";
      card.after(placeholder);
    }

    placeholder.style.width = `${rect.width}px`;
    placeholder.style.height = `${rect.height}px`;
    placeholder.style.display = wasFixed ? "block" : "none";
  };

  const updateCard = () => {
    frame = null;

    if (!origin) captureOrigin();

    const aboutTop = Math.max(about.offsetTop, 1);
    const progress = Math.min(window.scrollY / aboutTop, 1);

    if (progress <= 0.001) {
      resetCard();
      return;
    }

    const easedProgress = ease(progress);
    const naturalTop = origin.top - window.scrollY;
    const scale = 1 - (1 - minScale) * easedProgress;
    const top = naturalTop + (cornerOffset - naturalTop) * easedProgress;
    const right = origin.right + (cornerOffset - origin.right) * easedProgress;

    card.style.position = "fixed";
    card.style.top = `${top}px`;
    card.style.right = `${right}px`;
    card.style.width = `${origin.width}px`;
    card.style.height = `${origin.height}px`;
    card.style.zIndex = "100";
    card.style.transformOrigin = "top right";
    card.style.transform = `scale(${scale})`;
    card.style.willChange = "top, right, transform";
    photoInner.style.borderRadius = "50%";
    if (placeholder) {
      placeholder.style.display = "block";
    }
  };

  const scheduleUpdate = () => {
    if (frame) return;
    frame = requestAnimationFrame(updateCard);
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", () => {
    origin = null;
    scheduleUpdate();
  });
  scheduleUpdate();
}
