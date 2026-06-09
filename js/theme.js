/**
 * theme.js — Light / Dark mode toggle
 * Reads saved preference from localStorage; falls back to OS preference.
 * Applies data-theme="dark" on <html> element.
 * All dark-mode CSS is driven by [data-theme="dark"] selectors.
 */

(function () {
  'use strict';

  var STORAGE_KEY = 'qarhami-theme';

  /**
   * Get the initial theme:
   *  1. localStorage override (user manually toggled before)
   *  2. OS / browser preference via prefers-color-scheme
   *  3. Default: light
   */
  function getInitialTheme() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  /** Apply theme to <html> and update toggle button state */
  function applyTheme(theme) {
    var html = document.documentElement;
    var btn  = document.getElementById('themeToggle');

    if (theme === 'dark') {
      html.setAttribute('data-theme', 'dark');
      if (btn) {
        btn.setAttribute('aria-label', 'Switch to light mode');
        btn.setAttribute('title', 'Switch to light mode');
        btn.classList.add('dark-active');
      }
    } else {
      html.removeAttribute('data-theme');
      if (btn) {
        btn.setAttribute('aria-label', 'Switch to dark mode');
        btn.setAttribute('title', 'Switch to dark mode');
        btn.classList.remove('dark-active');
      }
    }
  }

  /** Toggle between light and dark and persist choice */
  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') === 'dark'
      ? 'dark'
      : 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  }

  // Apply theme IMMEDIATELY (before page paint) to avoid flash
  applyTheme(getInitialTheme());

  // Wire up button after DOM is ready
  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(getInitialTheme()); // re-apply so button aria labels are set

    var btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', toggleTheme);
    }

    // Also listen for OS-level preference changes (e.g. user changes system theme)
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
        // Only react to OS change if user hasn't manually set a preference
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    }
  });
})();
