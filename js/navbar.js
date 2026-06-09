/**
 * ============================================================
 * NAVBAR JAVASCRIPT - TrackPro GPS Solutions
 *
 * File: js/navbar.js
 * Purpose: Handles sticky navbar behavior on scroll (adds
 *          .scrolled class), mobile hamburger menu toggle,
 *          mobile nav overlay, dropdown accessibility,
 *          and navbar hiding on scroll down / show on scroll up.
 * ============================================================
 */

'use strict';

(function () {

  const navbar   = document.getElementById('navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.nav-mobile');
  const body      = document.body;

  if (!navbar) return;

  /* ===== SCROLL STATE ===== */
  let lastScrollY = window.scrollY;
  let ticking     = false;

  function updateNavbar() {
    const scrollY = window.scrollY;

    // Add/remove scrolled class (changes background opacity)
    navbar.classList.toggle('scrolled', scrollY > 20);

    // Always keep navbar visible — never hide on scroll
    navbar.style.transform = 'translateY(0)';

    lastScrollY = scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  // Run once on load
  updateNavbar();

  /* ===== MOBILE MENU TOGGLE ===== */
  function openMobileMenu() {
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    body.style.overflow = 'hidden'; // prevent background scroll
    hamburger.setAttribute('aria-expanded', 'true');
    mobileNav.setAttribute('aria-hidden', 'false');
  }

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.contains('open');
      isOpen ? closeMobileMenu() : openMobileMenu();
    });

    // Close when a mobile link is clicked
    mobileNav.querySelectorAll('.nav-mobile-link').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // Close on outside click (backdrop)
    document.addEventListener('click', (e) => {
      if (
        mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeMobileMenu();
        hamburger.focus();
      }
    });
  }

  /* ===== CLOSE MOBILE MENU ON RESIZE ===== */
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && mobileNav?.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  /* ===== DROPDOWN KEYBOARD NAVIGATION ===== */
  document.querySelectorAll('.nav-item').forEach(item => {
    const link    = item.querySelector('.nav-link');
    const dropdown = item.querySelector('.dropdown-menu');
    if (!dropdown) return;

    link.setAttribute('aria-haspopup', 'true');
    link.setAttribute('aria-expanded', 'false');

    // Show/hide on focus within
    item.addEventListener('focusin', () => {
      dropdown.style.opacity    = '1';
      dropdown.style.visibility = 'visible';
      link.setAttribute('aria-expanded', 'true');
    });
    item.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget)) {
        dropdown.style.opacity    = '';
        dropdown.style.visibility = '';
        link.setAttribute('aria-expanded', 'false');
      }
    });

    // Arrow keys inside dropdown
    const items = dropdown.querySelectorAll('.dropdown-item');
    items.forEach((dItem, index) => {
      dItem.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          items[(index + 1) % items.length].focus();
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          items[(index - 1 + items.length) % items.length].focus();
        }
        if (e.key === 'Escape') {
          link.focus();
        }
      });
    });
  });

  /* ===== MOBILE ACCORDION (sub-menus in mobile) ===== */
  document.querySelectorAll('.nav-mobile-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const sub = toggle.nextElementSibling;
      if (!sub) return;
      const isOpen = sub.style.maxHeight && sub.style.maxHeight !== '0px';
      sub.style.maxHeight = isOpen ? '0px' : sub.scrollHeight + 'px';
      toggle.classList.toggle('open', !isOpen);
    });
  });

})();
