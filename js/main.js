/**
 * ============================================================
 * MAIN JAVASCRIPT ENTRY POINT - TrackPro GPS Solutions
 *
 * File: js/main.js
 * Purpose: Initializes all page modules on DOMContentLoaded.
 *          Handles preloader, scroll-to-top button, and
 *          coordinates the startup sequence for all JS modules.
 *
 * Dependencies: All other JS files must be loaded before this
 *               (or this must be loaded last with defer).
 * ============================================================
 */

'use strict';

/* ===== PRELOADER ===== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  // Hide preloader after page fully loads
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      // Remove from DOM after transition completes
      preloader.addEventListener('transitionend', () => preloader.remove(), { once: true });
    }, 500);
  });

  // Fallback: force-hide after 4 seconds regardless
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('hidden')) {
      preloader.classList.add('hidden');
    }
  }, 4000);
}

/* ===== SCROLL TO TOP BUTTON ===== */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===== SMOOTH ANCHOR SCROLLING ===== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navbarHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--navbar-height') || '80'
      );
      const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ===== ACTIVE NAV LINK HIGHLIGHT ON SCROLL ===== */
function initActiveSection() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ===== AOS INIT ===== */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      delay: 0,
    });
  }
}

/* ===== STAGGER REVEAL (Intersection Observer fallback) ===== */
function initStaggerReveal() {
  const targets = document.querySelectorAll('.stagger-children');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => observer.observe(el));
}

/* ===== PROGRESS BARS REVEAL ===== */
function initProgressBars() {
  const bars = document.querySelectorAll('.metric-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const target = fill.getAttribute('data-width') || '0';
        // Delay slightly so animation is visible
        setTimeout(() => { fill.style.width = target + '%'; }, 100);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

/* ===== TILT CARD EFFECT ===== */
function initTiltCards() {
  const cards = document.querySelectorAll('.tilt-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ===== MAGNETIC BUTTON EFFECT ===== */
function initMagneticButtons() {
  const btns = document.querySelectorAll('.magnetic-btn');
  btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width  / 2) * 0.35;
      const y = (e.clientY - rect.top  - rect.height / 2) * 0.35;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ===== LAZY IMAGE LOADING ===== */
function initLazyImages() {
  const imgs = document.querySelectorAll('img[data-src]');
  if (!imgs.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });

  imgs.forEach(img => observer.observe(img));
}

/* ===== COOKIE CONSENT BANNER ===== */
function initCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  const acceptBtn = document.getElementById('cookieAccept');
  const declineBtn = document.getElementById('cookieDecline');
  if (!banner) return;

  if (!localStorage.getItem('cookieConsent')) {
    setTimeout(() => banner.classList.add('show'), 2000);
  }

  acceptBtn?.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    banner.classList.remove('show');
  });

  declineBtn?.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'declined');
    banner.classList.remove('show');
  });
}

/* ===== CURRENT YEAR IN FOOTER ===== */
function initCurrentYear() {
  document.querySelectorAll('.current-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}

/* ===== MARK ACTIVE PAGE IN NAV ===== */
function markActivePage() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .nav-mobile-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ===== EXTERNAL LINK SECURITY ===== */
function secureExternalLinks() {
  document.querySelectorAll('a[href^="http"]').forEach(link => {
    if (!link.href.includes(window.location.hostname)) {
      link.setAttribute('rel', 'noopener noreferrer');
      link.setAttribute('target', '_blank');
    }
  });
}

/* ===== INTEGRATION SECTION — sticky phone + sequential card reveal ===== */
function initIntegrationSection() {
  const section = document.getElementById('integration');
  if (!section) return;

  const track  = section.querySelector('[data-int-track]');
  const phone  = section.querySelector('[data-int-phone]');
  const screen = section.querySelector('[data-int-screen]');
  const cards  = Array.from(section.querySelectorAll('[data-int-card]'));
  const dots   = Array.from(section.querySelectorAll('[data-int-dot]'));
  if (!track || !phone || !cards.length) return;

  const CARD_COUNT   = cards.length;
  const REDUCED      = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- reduced-motion fallback ---- */
  if (REDUCED) {
    cards.forEach(c => c.classList.add('is-active'));
    phone.style.transform = 'translate3d(0, 0, 0)';
    return;
  }

  /* ---- mutable state ---- */
  let vh            = window.innerHeight;
  let phoneY        = vh;          // start below viewport
  let screenY       = 0;
  let targetPhoneY  = vh;
  let targetScreenY = 0;
  let activeIdx     = 0;
  let rafId         = 0;

  /* ---- helpers ---- */
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  /*
   * progress()
   * ---------
   * Returns 0 when the sticky panel just starts pinning (track.top = 0)
   * Returns 1 when the sticky panel finishes pinning (track.bottom = vh).
   *
   * Formula: -track.top / (track.height - vh)
   *
   * This is the ONLY correct formula for a sticky element — it measures
   * how far through the *extra* scroll distance (track.height - vh) the
   * user has scrolled.  Using section.getBoundingClientRect() would start
   * counting from when the section enters the viewport bottom, making
   * progress run too early and the card sequence arrive at wrong moments.
   */
  function progress() {
    const scrollable = track.offsetHeight - vh;
    if (scrollable <= 0) return 0;
    return clamp(-track.getBoundingClientRect().top / scrollable, 0, 1);
  }

  /* ---- card switching with past/active/incoming states ---- */
  function setCard(idx) {
    if (idx === activeIdx) return;
    cards.forEach((c, i) => {
      c.classList.toggle('is-active', i === idx);
      c.classList.toggle('is-past',   i < idx);
    });
    dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    activeIdx = idx;
  }

  /* ---- initialise first card ---- */
  cards[0].classList.add('is-active');
  if (dots[0]) dots[0].classList.add('is-active');

  /* ---- animation tick ---- */
  function tick() {
    vh = window.innerHeight;              // re-read on each tick (handles resize)
    const p = progress();

    /* phone: starts at +vh (below), ends at -vh (above), passes through 0 at p=0.5 */
    targetPhoneY  = vh * (1.0 - 2.0 * p);

    /* screen content: slow upward drift */
    targetScreenY = p * -100;

    /* card index: map progress 0→1 across 8 equal slices */
    const cardP    = clamp((p - 0.02) / 0.96, 0, 0.9999);
    const nextCard = Math.min(CARD_COUNT - 1, Math.floor(cardP * CARD_COUNT));
    setCard(nextCard);

    /* lerp for buttery smooth movement */
    phoneY  += (targetPhoneY  - phoneY)  * 0.10;
    screenY += (targetScreenY - screenY) * 0.10;

    phone.style.transform = `translate3d(0, ${phoneY.toFixed(2)}px, 0)`;
    if (screen) screen.style.transform = `translate3d(0, ${screenY.toFixed(2)}px, 0)`;

    const moving = Math.abs(targetPhoneY - phoneY) > 0.2 ||
                   Math.abs(targetScreenY - screenY) > 0.2;
    rafId = moving ? window.requestAnimationFrame(tick) : 0;
  }

  function kick() { if (!rafId) rafId = window.requestAnimationFrame(tick); }

  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick);
  kick();  // run once on load to set initial positions
}

/* ===== BOOTSTRAP ALL MODULES ===== */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initScrollTop();
  initSmoothScroll();
  initActiveSection();
  initAOS();
  initStaggerReveal();
  initProgressBars();
  initTiltCards();
  initMagneticButtons();
  initLazyImages();
  initCookieBanner();
  initCurrentYear();
  markActivePage();
  secureExternalLinks();
  initIntegrationSection();
  
  // ===== REVEAL-UP ANIMATION FOR ONE DEVICE SECTION (Intersection Observer) =====
  const revealUpEls = document.querySelectorAll('.reveal-up');
  if (revealUpEls.length) {
    const observer = new IntersectionObserver((entries, obs) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.target.getBoundingClientRect().top - b.target.getBoundingClientRect().top);

      visibleEntries.forEach((entry, idx) => {
        const delay = Math.min(idx * 90, 270);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        obs.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -8% 0px'
    });
    revealUpEls.forEach(el => observer.observe(el));
  }

  console.log('%cTrackPro GPS — Website Loaded ✔', 'color:#0066FF;font-weight:bold;font-size:14px;');
});
