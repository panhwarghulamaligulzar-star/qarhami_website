/**
 * ============================================================
 * TYPED TEXT ANIMATION - TrackPro GPS Solutions
 *
 * File: js/typed.js
 * Purpose: Pure vanilla JS typewriter effect for the hero
 *          heading. Cycles through GPS-related phrases with
 *          a blinking cursor. No external dependency needed.
 *
 * HTML Usage:
 *   <span class="typed-line" id="typed-text"></span>
 * ============================================================
 */

'use strict';

(function () {

  /* ===== TYPED PHRASES ===== */
  const PHRASES = [
    'Fleet Tracking Solutions',
    'Real-Time GPS Monitoring',
    'Route Optimization Tools',
    'Driver Safety Analytics',
    'Asset Protection System',
    'Geofencing & Smart Alerts',
  ];

  /* ===== CONFIG ===== */
  const CONFIG = {
    typeSpeed:   65,    // ms per character (typing)
    deleteSpeed: 35,    // ms per character (deleting)
    pauseAfter:  2200,  // ms to wait after fully typed
    pauseBefore: 400,   // ms to wait before typing next
    loop:        true,
  };

  /* ===== STATE ===== */
  const el = document.getElementById('typed-text');
  if (!el) return;

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let timeout     = null;

  /* ===== TICK FUNCTION ===== */
  function tick() {
    const phrase = PHRASES[phraseIndex % PHRASES.length];

    if (isDeleting) {
      // Remove one character
      charIndex--;
      el.textContent = phrase.substring(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex++;
        timeout = setTimeout(tick, CONFIG.pauseBefore);
        return;
      }
      timeout = setTimeout(tick, CONFIG.deleteSpeed);

    } else {
      // Add one character
      charIndex++;
      el.textContent = phrase.substring(0, charIndex);

      if (charIndex === phrase.length) {
        // Fully typed — pause then start deleting
        isDeleting = true;
        timeout = setTimeout(tick, CONFIG.pauseAfter);
        return;
      }
      timeout = setTimeout(tick, CONFIG.typeSpeed);
    }
  }

  /* ===== PAUSE ON TAB HIDDEN ===== */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearTimeout(timeout);
    } else {
      tick();
    }
  });

  /* ===== START ===== */
  // Small initial delay so hero animation plays first
  setTimeout(tick, 800);

  /* ===== EXTERNAL API ===== */
  // Allow other scripts to stop/start the typer
  window.typedPause = function () { clearTimeout(timeout); };
  window.typedResume = function () { tick(); };

})();
