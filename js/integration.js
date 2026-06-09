/**
 * Turo Integration sticky-scroll story
 * - Phone slides up from bottom when section enters viewport
 * - Header fades in
 * - Each of the 8 cards reveals one-by-one as user scrolls
 * - Background + phone stay fixed; only the active card changes
 */

(function () {
  'use strict';

  function initIntegration() {
    const section  = document.querySelector('[data-integration-story]');
    if (!section) return;

    const phone    = document.querySelector('[data-integration-phone] .lp-real-phone--integration');
    const header   = document.querySelector('[data-integration-header]');
    const cards    = Array.from(document.querySelectorAll('[data-int-card]'));
    const sticky   = document.querySelector('[data-integration-sticky]');
    const TOTAL    = cards.length;              // 8

    if (!phone || !header || !cards.length) return;

    // ── Ensure GSAP + ScrollTrigger are ready ──────────────────────
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      console.warn('integration.js: GSAP / ScrollTrigger not loaded yet');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    // ── Helper to show a specific card ────────────────────────────
    function showCard(index) {
      cards.forEach((c, i) => {
        c.classList.toggle('is-active', i === index);
      });
    }

    // Start with no card active
    cards.forEach(c => c.classList.remove('is-active'));

    // ── Master timeline pinned to the story wrapper ────────────────
    // The story wrapper is sized to 100vh (intro) + TOTAL*110vh (cards)
    // so we have enough scroll distance to step through each card.

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section.parentElement,   // the <section>
        start:   'top top',
        end:     () => '+=' + (section.offsetHeight),
        scrub:   false,                   // we use onUpdate instead
        pin:     sticky,                  // pin the sticky viewport
        pinSpacing: false,
        onEnter() {
          // Phone animates up from bottom
          gsap.to(phone, {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'power3.out',
          });
          // Header fades in
          gsap.to(header, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.3,
            ease: 'power2.out',
          });
        },
        onLeaveBack() {
          gsap.to(phone, { opacity: 0, y: 120, duration: 0.5, ease: 'power2.in' });
          gsap.to(header, { opacity: 0, y: 20, duration: 0.4 });
          cards.forEach(c => c.classList.remove('is-active'));
        },
        onUpdate(self) {
          // Map scroll progress → which card to show
          // We reserve the first ~8% of progress for the intro animation
          // then divide the rest equally among 8 cards.
          const INTRO = 0.08;
          const p = self.progress;

          if (p < INTRO) {
            cards.forEach(c => c.classList.remove('is-active'));
            return;
          }

          const cardProgress = (p - INTRO) / (1 - INTRO);   // 0 → 1
          const idx = Math.min(TOTAL - 1, Math.floor(cardProgress * TOTAL));
          showCard(idx);
        },
      },
    });
  }

  // ── Boot ──────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIntegration);
  } else {
    // Scripts are deferred, so GSAP may not be defined yet.
    // Wait one tick to let deferred scripts execute.
    setTimeout(initIntegration, 0);
  }
})();
