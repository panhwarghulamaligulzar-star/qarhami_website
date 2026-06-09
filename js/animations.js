/**
 * ============================================================
 * ANIMATIONS JAVASCRIPT - TrackPro GPS Solutions
 *
 * File: js/animations.js
 * Purpose: GSAP-powered scroll animations, timeline sequences,
 *          scroll-triggered reveals, section entrances, and
 *          parallax effects. Falls back gracefully when GSAP
 *          is not loaded.
 * ============================================================
 */

'use strict';

(function () {

  /* ===== GSAP AVAILABILITY CHECK ===== */
  const hasGSAP       = typeof gsap !== 'undefined';
  const hasScrollTrig = typeof ScrollTrigger !== 'undefined';

  /* ===== REGISTER SCROLLTRIGGER PLUGIN ===== */
  if (hasGSAP && hasScrollTrig) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ===== HERO ENTRANCE SEQUENCE ===== */
  function animateHero() {
    const hero = document.querySelector('.hero');
    if (!hero || !hasGSAP) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero-badge',   { y: -20, opacity: 0, duration: 0.5 })
      .from('.hero-title',   { y: 40,  opacity: 0, duration: 0.7 }, '-=0.2')
      .from('.hero-desc',    { y: 30,  opacity: 0, duration: 0.6 }, '-=0.4')
      .from('.hero-actions', { y: 20,  opacity: 0, duration: 0.5 }, '-=0.3')
      .from('.hero-trust',   { y: 20,  opacity: 0, duration: 0.5 }, '-=0.3')
      .from('.hero-visual',  { x: 60,  opacity: 0, duration: 0.8, ease: 'back.out(1.2)' }, '-=0.7')
      .from('.hero-float-badge', { scale: 0, opacity: 0, duration: 0.4, stagger: 0.15, ease: 'back.out(1.7)' }, '-=0.4');
  }

  /* ===== SECTION SCROLL REVEAL ===== */
  function initScrollReveal() {
    if (!hasGSAP || !hasScrollTrig) {
      // CSS fallback: mark elements visible without JS animation
      document.querySelectorAll('.gsap-from-up, .gsap-from-left, .gsap-from-right, .gsap-from-scale').forEach(el => {
        el.style.opacity    = '1';
        el.style.transform  = 'none';
        el.style.visibility = 'visible';
      });
      return;
    }

    // Generic fade-up reveals
    gsap.utils.toArray('[data-gsap="fade-up"]').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        y: 40, opacity: 0, duration: 0.7, ease: 'power2.out',
        delay: parseFloat(el.dataset.delay || 0),
      });
    });

    // Stagger children
    gsap.utils.toArray('[data-gsap="stagger"]').forEach(container => {
      const children = container.children;
      gsap.from(children, {
        scrollTrigger: { trigger: container, start: 'top 80%', toggleActions: 'play none none none' },
        y: 35, opacity: 0, duration: 0.6, ease: 'power2.out',
        stagger: parseFloat(container.dataset.stagger || 0.12),
      });
    });

    // Scale-in reveals
    gsap.utils.toArray('[data-gsap="scale"]').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        scale: 0.88, opacity: 0, duration: 0.6, ease: 'back.out(1.4)',
      });
    });

    // Slide-in from left
    gsap.utils.toArray('[data-gsap="slide-left"]').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' },
        x: -60, opacity: 0, duration: 0.8, ease: 'power3.out',
      });
    });

    // Slide-in from right
    gsap.utils.toArray('[data-gsap="slide-right"]').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' },
        x: 60, opacity: 0, duration: 0.8, ease: 'power3.out',
      });
    });
  }

  /* ===== SECTION HEADER ANIMATION ===== */
  function initSectionHeaders() {
    if (!hasGSAP || !hasScrollTrig) return;

    gsap.utils.toArray('.section-header').forEach(header => {
      const badge = header.querySelector('.section-badge');
      const title = header.querySelector('.section-title');
      const desc  = header.querySelector('.section-desc');
      const divider = header.querySelector('.divider');

      const tl = gsap.timeline({
        scrollTrigger: { trigger: header, start: 'top 80%', toggleActions: 'play none none none' }
      });

      if (badge)   tl.from(badge,   { y: -15, opacity: 0, duration: 0.5 });
      if (title)   tl.from(title,   { y: 25,  opacity: 0, duration: 0.6 }, '-=0.2');
      if (divider) tl.from(divider, { scaleX: 0, opacity: 0, duration: 0.5, transformOrigin: 'center' }, '-=0.3');
      if (desc)    tl.from(desc,    { y: 20,  opacity: 0, duration: 0.5 }, '-=0.3');
    });
  }

  /* ===== PARALLAX BACKGROUNDS ===== */
  function initParallax() {
    if (!hasGSAP || !hasScrollTrig) return;

    gsap.utils.toArray('.parallax-bg').forEach(el => {
      gsap.to(el, {
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
        y: -80,
        ease: 'none',
      });
    });
  }

  /* ===== NAVBAR REVEAL ON PAGE ENTRY ===== */
  function animateNavbar() {
    if (!hasGSAP) return;
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    gsap.from(navbar, { y: -navbar.offsetHeight, opacity: 0, duration: 0.6, ease: 'power2.out', delay: 0.2 });
  }

  /* ===== SERVICE CARDS STAGGER ===== */
  function animateServiceCards() {
    if (!hasGSAP || !hasScrollTrig) return;

    const grids = document.querySelectorAll('.services-grid');
    grids.forEach(grid => {
      const cards = grid.querySelectorAll('.service-card');
      gsap.from(cards, {
        scrollTrigger: { trigger: grid, start: 'top 75%', toggleActions: 'play none none none' },
        y: 50, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.10,
      });
    });
  }

  /* ===== STAT COUNTER ANIMATION ===== */
  function animateStatNumbers() {
    if (!hasGSAP || !hasScrollTrig) return;

    const statsBar = document.querySelector('.stats-bar');
    if (!statsBar) return;

    ScrollTrigger.create({
      trigger: statsBar,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        document.querySelectorAll('.stat-number[data-target]').forEach(el => {
          const target   = parseFloat(el.getAttribute('data-target'));
          const suffix   = el.getAttribute('data-suffix') || '';
          const decimals = el.getAttribute('data-decimals') || 0;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 2.5,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = parseFloat(obj.val).toFixed(decimals) + suffix;
            }
          });
        });
      }
    });
  }

  /* ===== HERO GLOW BLOBS MOUSE FOLLOW ===== */
  function initGlowFollow() {
    const glow = document.querySelector('.hero-glow-3');
    if (!glow) return;

    document.querySelector('.hero')?.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth)  * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      glow.style.left = x + '%';
      glow.style.top  = y + '%';
      glow.style.transform = 'translate(-50%, -50%)';
    });
  }

  /* ===== PAGE TRANSITION (fade in on load) ===== */
  function initPageTransition() {
    document.body.style.opacity = '0';
    window.addEventListener('load', () => {
      if (hasGSAP) {
        gsap.to(document.body, { opacity: 1, duration: 0.5, ease: 'power1.out' });
      } else {
        document.body.style.opacity = '1';
      }
    });
  }

  /* ===== PRICING TOGGLE ANIMATION ===== */
  function initPricingAnimation() {
    const prices = document.querySelectorAll('.pricing-price');
    if (!prices.length || !hasGSAP) return;

    // Called from pricing.js when toggle changes
    window.animatePricingChange = function () {
      gsap.from(prices, { y: -10, opacity: 0, duration: 0.35, ease: 'power2.out', stagger: 0.05 });
    };
  }

  /* ===== INIT ALL ===== */
  document.addEventListener('DOMContentLoaded', () => {
    animateNavbar();
    animateHero();
    initScrollReveal();
    initSectionHeaders();
    initParallax();
    animateServiceCards();
    animateStatNumbers();
    initGlowFollow();
    initPricingAnimation();
  });

})();
