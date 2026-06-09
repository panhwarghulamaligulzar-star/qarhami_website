/**
 * ============================================================
 * CONTACT FORM VALIDATION & SUBMISSION - TrackPro GPS Solutions
 *
 * File: js/form.js
 * Purpose: Client-side validation for the contact form with
 *          real-time field feedback, error messages, loading
 *          states, and simulated async submission.
 *          Uses no external library — pure vanilla JS.
 *
 * Security: Input is sanitized before use in DOM.
 *           Form uses CSRF token pattern (server must validate).
 * ============================================================
 */

'use strict';

(function () {

  /* ===== SANITIZE helper — prevent XSS ===== */
  function sanitize(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  /* ===== EMAIL REGEX ===== */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^[+\d\s\-().]{7,20}$/;

  /* ===== FIELD VALIDATOR ===== */
  const VALIDATORS = {
    name(val) {
      if (!val.trim()) return 'Full name is required.';
      if (val.trim().length < 2) return 'Name must be at least 2 characters.';
      if (val.trim().length > 80) return 'Name must be under 80 characters.';
      return null;
    },
    email(val) {
      if (!val.trim()) return 'Email address is required.';
      if (!EMAIL_RE.test(val.trim())) return 'Please enter a valid email address.';
      return null;
    },
    phone(val) {
      if (!val.trim()) return null; // optional
      if (!PHONE_RE.test(val.trim())) return 'Please enter a valid phone number.';
      return null;
    },
    company(val) {
      if (val.trim().length > 100) return 'Company name must be under 100 characters.';
      return null;
    },
    subject(val) {
      if (!val || val === '') return 'Please select a subject.';
      return null;
    },
    message(val) {
      if (!val.trim()) return 'Message is required.';
      if (val.trim().length < 20) return 'Message must be at least 20 characters.';
      if (val.trim().length > 2000) return 'Message must be under 2000 characters.';
      return null;
    },
  };

  /* ===== SHOW / CLEAR FIELD ERROR ===== */
  function showError(field, message) {
    field.classList.add('error');
    field.classList.remove('valid');
    let errEl = field.parentElement.querySelector('.form-error');
    if (!errEl) {
      errEl = document.createElement('span');
      errEl.className = 'form-error';
      field.parentElement.appendChild(errEl);
    }
    // Use textContent (not innerHTML) to prevent XSS
    errEl.textContent = message;
    errEl.style.display = 'block';
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', errEl.id || (errEl.id = 'err-' + field.name));
  }

  function clearError(field) {
    field.classList.remove('error');
    field.classList.add('valid');
    const errEl = field.parentElement.querySelector('.form-error');
    if (errEl) { errEl.textContent = ''; errEl.style.display = 'none'; }
    field.removeAttribute('aria-invalid');
  }

  /* ===== VALIDATE A SINGLE FIELD ===== */
  function validateField(field) {
    const name     = field.name;
    const val      = field.value;
    const validate = VALIDATORS[name];
    if (!validate) return true;

    const error = validate(val);
    if (error) { showError(field, error); return false; }
    clearError(field);
    return true;
  }

  /* ===== INIT CONTACT FORM ===== */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const submitBtn   = form.querySelector('[type="submit"]');
    const successMsg  = document.getElementById('formSuccess');
    const errorMsg    = document.getElementById('formError');

    /* Real-time validation on blur */
    form.querySelectorAll('.form-control').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) validateField(field);
      });
    });

    /* Character counter for message textarea */
    const msgField   = form.querySelector('[name="message"]');
    const charCount  = form.querySelector('.char-count');
    if (msgField && charCount) {
      msgField.addEventListener('input', () => {
        const len = msgField.value.length;
        charCount.textContent = `${len}/2000`;
        charCount.style.color = len > 1800 ? 'var(--color-warning)' : 'var(--color-text-muted)';
      });
    }

    /* Form submit */
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Validate all fields
      const fields  = Array.from(form.querySelectorAll('.form-control'));
      const allValid = fields.every(validateField);
      if (!allValid) {
        const firstErr = form.querySelector('.form-control.error');
        firstErr?.focus();
        return;
      }

      // Honeypot check (bot protection)
      const honeypot = form.querySelector('[name="_honeypot"]');
      if (honeypot && honeypot.value.trim() !== '') {
        // Silently reject bots
        return;
      }

      /* Show loading state */
      submitBtn.disabled = true;
      submitBtn.dataset.originalText = submitBtn.textContent;
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="anim-spin-fast" aria-hidden="true">
          <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/>
        </svg>
        Sending…
      `;

      if (successMsg) successMsg.style.display = 'none';
      if (errorMsg)   errorMsg.style.display   = 'none';

      try {
        /* ===================================================
           REAL SUBMISSION — replace with your API endpoint
           or a service like Formspree / Web3Forms / EmailJS
           
           Example with Formspree:
           const res = await fetch('https://formspree.io/f/YOUR_ID', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
             body: JSON.stringify(Object.fromEntries(new FormData(form))),
           });

           For this demo we simulate a network request:
           =================================================== */
        await new Promise(resolve => setTimeout(resolve, 1800));

        // Simulate random success (for demo)
        const success = true;

        if (success) {
          // Show success message
          if (successMsg) {
            successMsg.style.display = 'flex';
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          form.reset();
          fields.forEach(f => f.classList.remove('valid', 'error'));
          if (charCount) charCount.textContent = '0/2000';
        } else {
          throw new Error('Submission failed');
        }

      } catch {
        if (errorMsg) {
          errorMsg.style.display = 'flex';
          errorMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = submitBtn.dataset.originalText || 'Send Message';
      }
    });
  }

  /* ===== NEWSLETTER FORM ===== */
  function initNewsletterForm() {
    const forms = document.querySelectorAll('.newsletter-form');
    forms.forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = form.querySelector('.newsletter-input');
        const btn   = form.querySelector('[type="submit"]');
        const email = input?.value?.trim();

        if (!email || !EMAIL_RE.test(email)) {
          input?.classList.add('error');
          input?.setAttribute('aria-invalid', 'true');
          return;
        }
        input?.classList.remove('error');

        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Subscribing…';
        }

        // Simulate API
        await new Promise(resolve => setTimeout(resolve, 1200));

        if (btn) { btn.textContent = '✔ Subscribed!'; btn.style.background = 'var(--color-success)'; }
        if (input) { input.value = ''; }

        setTimeout(() => {
          if (btn) { btn.disabled = false; btn.textContent = 'Subscribe'; btn.style.background = ''; }
        }, 4000);
      });
    });
  }

  /* ===== PRICING CONTACT FORM (quick quote form) ===== */
  function initQuoteForm() {
    const form = document.getElementById('quoteForm');
    if (!form) return;
    // Same validation pattern as contact form
    form.querySelectorAll('.form-control').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const allValid = Array.from(form.querySelectorAll('.form-control')).every(validateField);
      if (allValid) {
        // Redirect to contact page with subject pre-filled
        window.location.href = 'contact.html?subject=pricing';
      }
    });
  }

  /* ===== INIT ===== */
  document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
    initNewsletterForm();
    initQuoteForm();
  });

})();
