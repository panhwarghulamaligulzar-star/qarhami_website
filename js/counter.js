/**
 * ============================================================
 * ANIMATED NUMBER COUNTER - TrackPro GPS Solutions
 *
 * File: js/counter.js
 * Purpose: Animates numeric statistics (e.g. "10,000+", "99.9%")
 *          when the stats section enters the viewport.
 *          Uses IntersectionObserver for performance.
 *          Supports integers, decimals, and custom suffixes.
 *
 * HTML Usage:
 *   <span class="stat-number"
 *         data-target="10000"
 *         data-suffix="+"
 *         data-decimals="0"
 *         data-duration="2500">0</span>
 * ============================================================
 */

'use strict';

(function () {

  /**
   * Easing function: ease-out cubic
   * @param {number} t - progress 0..1
   * @returns {number} eased value
   */
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  /**
   * Format a number with thousands separator
   * @param {number} n
   * @param {number} decimals
   * @returns {string}
   */
  function formatNumber(n, decimals) {
    if (decimals > 0) return n.toFixed(decimals);
    const rounded = Math.round(n);
    return rounded.toLocaleString('en-US');
  }

  /**
   * Animate a single counter element from 0 → target
   * @param {HTMLElement} el
   */
  function animateCounter(el) {
    // Prevent double-animation
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const target   = parseFloat(el.getAttribute('data-target') || el.textContent.replace(/[^0-9.]/g, ''));
    const suffix   = el.getAttribute('data-suffix')   || '';
    const prefix   = el.getAttribute('data-prefix')   || '';
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const duration = parseInt(el.getAttribute('data-duration') || '2500', 10);
    const startVal = parseFloat(el.getAttribute('data-start') || '0');

    let startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed  = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOutCubic(progress);
      const current  = startVal + (target - startVal) * eased;

      el.textContent = prefix + formatNumber(current, decimals) + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // Ensure exact final value
        el.textContent = prefix + formatNumber(target, decimals) + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  /**
   * Observe all .stat-number[data-target] elements
   */
  function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (!counters.length) return;

    // Use IntersectionObserver to start animation on entry
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          // Don't unobserve immediately — allow re-trigger on scroll back
          // observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.4,
      rootMargin: '0px 0px -50px 0px',
    });

    counters.forEach(el => {
      // Store original text as initial display while waiting
      el.setAttribute('data-original', el.textContent);
      el.textContent = el.getAttribute('data-prefix', '') + '0' + el.getAttribute('data-suffix', '');
      observer.observe(el);
    });
  }

  /* ===== INIT ===== */
  document.addEventListener('DOMContentLoaded', initCounters);

})();
