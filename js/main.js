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
    const isVisible = window.scrollY > 400;
    btn.classList.toggle('show', isVisible);
    btn.classList.toggle('visible', isVisible);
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
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  document.querySelectorAll('.current-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}

/* ===== FAQ ACCORDION ===== */
function initFaqAccordion() {
  document.querySelectorAll('.lp-faq-question').forEach(btn => {
    btn.addEventListener('click', function () {
      const item = this.closest('.lp-faq-item');
      if (!item) return;

      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.lp-faq-item').forEach(faqItem => {
        faqItem.classList.remove('open');
        faqItem.querySelector('.lp-faq-question')?.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ===== NAV MORE DROPDOWN ===== */
function initMoreDropdown() {
  const moreItem = document.querySelector('.nav-item-more');
  const moreBtn = moreItem?.querySelector('.nav-more-btn');
  if (!moreItem || !moreBtn) return;

  moreBtn.addEventListener('click', () => {
    const isOpen = moreItem.classList.toggle('open');
    moreBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (event) => {
    if (!moreItem.contains(event.target)) {
      moreItem.classList.remove('open');
      moreBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ===== MERGE PANELS ANIMATION ===== */
function initMergePanels() {
  const mergeTrack = document.getElementById('mergePanelsTrack');
  const mergeInstall = document.getElementById('mergePanelInstall');
  const mergeSupport = document.getElementById('mergePanelSupport');

  if (!mergeTrack || !mergeInstall || !mergeSupport) return;

  const clampValue = (value, min, max) => Math.min(Math.max(value, min), max);
  const mergePanels = [mergeInstall, mergeSupport];
  let activeMergeIndex = -2;

  const setMergeState = (activeIndex) => {
    if (activeMergeIndex === activeIndex) return;
    activeMergeIndex = activeIndex;

    mergePanels.forEach((panel, index) => {
      panel.classList.toggle('is-active', index === activeIndex);
      panel.classList.toggle('is-past', activeIndex !== -1 && index < activeIndex);
    });
  };

  const setPanelOffset = (panel, progress, hiddenOffset = 112) => {
    const clampedProgress = clampValue(progress, 0, 1);
    const travel = hiddenOffset - (clampedProgress * hiddenOffset);
    panel.style.setProperty('--merge-panel-y', `${travel}%`);
  };

  const renderMergePanels = () => {
    const sectionTop = mergeTrack.getBoundingClientRect().top + window.scrollY;
    const sectionHeight = mergeTrack.offsetHeight;
    const scrollDistance = Math.max(sectionHeight - window.innerHeight, 1);
    const current = clampValue(window.scrollY - sectionTop, 0, scrollDistance);
    const progress = clampValue(current / scrollDistance, 0, 1);
    const supportProgress = clampValue((progress - 0.5) / 0.5, 0, 1);

    mergeInstall.style.setProperty('--merge-panel-y', '0%');
    setPanelOffset(mergeSupport, supportProgress);

    if (supportProgress > 0) {
      setMergeState(1);
    } else {
      setMergeState(0);
    }
  };

  const scheduleMergePanels = () => window.requestAnimationFrame(renderMergePanels);

  renderMergePanels();
  window.addEventListener('scroll', scheduleMergePanels, { passive: true });
  window.addEventListener('resize', scheduleMergePanels);
}

/* ===== MAINTENANCE ROAD ANIMATION ===== */
function initMaintenanceUpgrade() {
  const wrapper = document.querySelector('.scroll-wrapper');
  const vehicleGroup = document.querySelector('.vehicle-group');
  const backgroundMark = document.querySelector('.lp-maintenance-bg-image');
  const modal = document.getElementById('maintenanceIssueModal');
  const modalPanel = modal ? modal.querySelector('.lp-maintenance-modal__panel') : null;
  const closeButton = modal ? modal.querySelector('.lp-maintenance-modal__close') : null;
  const modalTitle = modal ? modal.querySelector('.lp-maintenance-modal__title') : null;
  const openDetailButton = modal ? modal.querySelector('[data-maintenance-open-detail]') : null;
  const reportButton = modal ? modal.querySelector('[data-maintenance-report]') : null;
  const reportButtonLabel = reportButton ? reportButton.childNodes[reportButton.childNodes.length - 1] : null;
  const issueView = modal ? modal.querySelector('[data-maintenance-view="issues"]') : null;
  const detailView = modal ? modal.querySelector('[data-maintenance-view="detail"]') : null;
  const detailImage = modal ? modal.querySelector('.lp-maintenance-modal__detail-image') : null;
  const issueCardLabels = modal ? Array.from(modal.querySelectorAll('.lp-maintenance-issue-card p')) : [];
  const alertActionButtons = Array.from(document.querySelectorAll('[data-vehicle-alert-action]'));
  const toast = document.getElementById('maintenanceToast');
  const alerts = Array.from(document.querySelectorAll('.vehicle-alert'));
  if (!wrapper || !vehicleGroup || !alerts.length) return;

  const popupTriggerProgress = 0.16;
  const servicePopupTriggerProgress = 0.56;
  const popupResetProgress = 0.04;
  const firstAlertStartProgress = 0.06;
  const secondAlertStartProgress = 0.46;
  let modalOpen = false;
  let frozenProgress = 0;
  let modalView = 'issues';
  let toastTimeoutId = 0;
  let currentModalMode = 'report';
  let reportPopupDismissed = false;
  let servicePopupDismissed = false;
  let reportCompleted = false;
  let serviceCompleted = false;
  let reportNeedsAction = false;
  let serviceNeedsAction = false;

  const modalModes = {
    report: {
      title: 'Report an Issue',
      detailTitle: 'Report Tire Issue',
      tireCardLabel: 'Tire Issue',
      detailImage: 'assets/images/VehicleMaintenance/Tire Issue.png',
      detailImageAlt: 'Tire issue report interface',
      actionLabel: 'Report',
      toastMessage: 'Tire issue created successfully.',
      buttonClass: 'is-report-mode',
      cardLabels: [
        'Oil Change Due',
        'Tire Issue',
        'Wiper Blades Worn',
        'Battery Problem',
        'Brake Issue/Concern',
        'Washer Fluid Low',
        'Wheel Alignment Needed',
        'Coolant Low / Overheating',
        'Transmission Problem',
        'Engine Air Filter Due',
        'Cabin Air Filter Due',
        'Check Engine Light On',
        'Other Problem/Concern',
      ],
    },
    service: {
      title: 'Log Completed Service',
      detailTitle: 'Log Tire Serviced / Replaced',
      tireCardLabel: 'Tire Serviced / Replaced',
      detailImage: 'assets/images/VehicleMaintenance/Tire-Replaced.png',
      detailImageAlt: 'Tire service completion interface',
      actionLabel: 'Resolve',
      toastMessage: 'Issue resolved successfully.',
      buttonClass: 'is-service-mode',
      cardLabels: [
        'Oil & Filter Changed',
        'Tire Serviced / Replaced',
        'Wiper Blades Replaced',
        'Battery Serviced / Replaced',
        'Brake Service Performed',
        'Washer Fluid Topped Up',
        'Wheel Alignment Performed',
        'Coolant System Serviced',
        'Transmission Serviced',
        'Engine Air Filter Replaced',
        'Cabin Air Filter Replaced',
        'Check Engine Light Resolved',
        'Other General Maintenance Performed',
      ],
    },
  };

  const applyModalMode = (mode) => {
    const config = modalModes[mode] || modalModes.report;
    currentModalMode = mode;

    if (modal) {
      modal.classList.toggle('is-service-mode', mode === 'service');
    }

    if (modalTitle) {
      modalTitle.dataset.defaultTitle = config.title;
      modalTitle.dataset.detailTitle = config.detailTitle;
      modalTitle.textContent = modalView === 'detail' ? config.detailTitle : config.title;
    }

    issueCardLabels.forEach((label, index) => {
      if (config.cardLabels[index]) {
        label.textContent = config.cardLabels[index];
      }
    });

    if (detailImage) {
      detailImage.src = config.detailImage;
      detailImage.alt = config.detailImageAlt;
    }

    if (reportButtonLabel) {
      reportButtonLabel.textContent = ` ${config.actionLabel}`;
    }
  };

  const setScrollLock = (locked) => {
    if (locked) {
      document.body.classList.add('lp-maintenance-scroll-locked');
      return;
    }

    document.body.classList.remove('lp-maintenance-scroll-locked');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const setModalView = (view) => {
    modalView = view;
    if (modal) {
      modal.classList.toggle('is-detail-view', view === 'detail');
    }

    if (issueView) {
      const isActive = view === 'issues';
      issueView.classList.toggle('is-active', isActive);
      issueView.setAttribute('aria-hidden', String(!isActive));
    }

    if (detailView) {
      const isActive = view === 'detail';
      detailView.classList.toggle('is-active', isActive);
      detailView.setAttribute('aria-hidden', String(!isActive));
    }

    if (modalTitle) {
      modalTitle.textContent = view === 'detail'
        ? (modalTitle.dataset.detailTitle || 'Report Tire Issue')
        : (modalTitle.dataset.defaultTitle || 'Report an Issue');
    }
  };

  const focusModal = () => {
    if (modalView === 'issues' && openDetailButton) {
      openDetailButton.focus({ preventScroll: true });
      return;
    }

    if (closeButton) {
      closeButton.focus({ preventScroll: true });
      return;
    }

    if (modalPanel) {
      modalPanel.focus({ preventScroll: true });
    }
  };

  const showModal = () => {
    if (!modal || modalOpen) return;
    modalOpen = true;
    setModalView('issues');
    applyModalMode(currentModalMode);
    modal.classList.add('is-visible');
    modal.setAttribute('aria-hidden', 'false');
    setScrollLock(true);
    focusModal();
  };

  const closeModal = (options = {}) => {
    if (!modal || !modalOpen) return;
    const markDismissed = options.markDismissed !== false;
    const completed = options.completed === true;

    if (markDismissed) {
      if (currentModalMode === 'service') {
        servicePopupDismissed = true;
        serviceNeedsAction = !completed;
      } else {
        reportPopupDismissed = true;
        reportNeedsAction = !completed;
      }
    }

    modalOpen = false;
    modal.classList.remove('is-visible');
    modal.setAttribute('aria-hidden', 'true');
    setModalView('issues');
    setScrollLock(false);
    window.requestAnimationFrame(updateVehicle);
  };

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimeoutId);
    toastTimeoutId = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2200);
  };

  const keepFocusOnPopup = (event) => {
    if (!modalOpen) return;

    const target = event.target instanceof Element ? event.target : null;
    const insidePanel = !!(modalPanel && target && modalPanel.contains(target));

    if (event.type === 'keydown') {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      const scrollKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '];
      if (insidePanel && scrollKeys.includes(event.key)) return;

      const blockingKeys = scrollKeys;
      if (!blockingKeys.includes(event.key)) return;
    }

    if ((event.type === 'wheel' || event.type === 'touchmove') && insidePanel) {
      return;
    }

    if (event.cancelable) event.preventDefault();
    focusModal();
  };

  if (closeButton) {
    closeButton.addEventListener('click', () => closeModal());
  }

  if (openDetailButton) {
    openDetailButton.addEventListener('click', () => {
      setModalView('detail');
      focusModal();
    });
  }

  if (reportButton) {
    reportButton.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (currentModalMode === 'service') {
        serviceCompleted = true;
        servicePopupDismissed = true;
        serviceNeedsAction = false;
      } else {
        reportCompleted = true;
        reportPopupDismissed = true;
        reportNeedsAction = false;
      }

      showToast(modalModes[currentModalMode].toastMessage);
      window.setTimeout(() => {
        closeModal({ markDismissed: false, completed: true });
      }, 380);
    });
  }

  alertActionButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const mode = button.getAttribute('data-vehicle-alert-action') === 'service' ? 'service' : 'report';
      currentModalMode = mode;
      if (mode === 'service') {
        servicePopupDismissed = false;
        serviceNeedsAction = false;
      } else {
        reportPopupDismissed = false;
        reportNeedsAction = false;
      }
      showModal();
    });
  });

  window.addEventListener('wheel', keepFocusOnPopup, { passive: false });
  window.addEventListener('touchmove', keepFocusOnPopup, { passive: false });
  window.addEventListener('keydown', keepFocusOnPopup);

  const updateVehicle = () => {
    const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
    const scrollRange = Math.max(wrapper.offsetHeight - window.innerHeight, 1);
    const scrolled = window.scrollY - wrapperTop;
    const rawProgress = Math.min(Math.max(scrolled / scrollRange, 0), 1);

    if (!modalOpen && rawProgress <= popupResetProgress) {
      reportPopupDismissed = false;
      servicePopupDismissed = false;
      reportCompleted = false;
      serviceCompleted = false;
      reportNeedsAction = false;
      serviceNeedsAction = false;
      currentModalMode = 'report';
    }

    if (!modalOpen && !reportPopupDismissed && rawProgress >= popupTriggerProgress) {
      frozenProgress = rawProgress;
      currentModalMode = 'report';
      showModal();
    } else if (
      !modalOpen &&
      reportCompleted &&
      !serviceCompleted &&
      !servicePopupDismissed &&
      rawProgress >= servicePopupTriggerProgress
    ) {
      frozenProgress = rawProgress;
      currentModalMode = 'service';
      showModal();
    }

    const progress = modalOpen ? frozenProgress : rawProgress;

    const startX = -200;
    const endX = window.innerWidth + 100;
    const currentX = startX + (endX - startX) * progress;
    const rotation = progress * 360;
    let activeAlertIndex = -1;

    if (!modalOpen) {
      if (!reportCompleted && progress >= firstAlertStartProgress && progress < servicePopupTriggerProgress) {
        activeAlertIndex = 0;
      } else if (reportCompleted && !serviceCompleted && progress >= secondAlertStartProgress) {
        activeAlertIndex = 1;
      }
    }

    vehicleGroup.style.transform = `translateX(${currentX}px)`;
    if (backgroundMark) {
      backgroundMark.style.transform = `rotate(${rotation}deg)`;
    }
    alerts.forEach((alert, index) => {
      alert.classList.toggle('is-active', index === activeAlertIndex);
      const isReportAction = index === 0 && reportNeedsAction && !reportCompleted;
      const isServiceAction = index === 1 && serviceNeedsAction && !serviceCompleted;
      alert.classList.toggle('needs-action', isReportAction || isServiceAction);
      alert.classList.toggle('is-service-action', isServiceAction);
    });
  };

  updateVehicle();
  window.addEventListener('scroll', updateVehicle, { passive: true });
  window.addEventListener('resize', updateVehicle);
}

/* ===== HERO MARKER ANIMATIONS ===== */
function initHeroMarkerAnimations() {
  const dashboardMarkers = [
    document.querySelector('.lp-tablet-map-marker-1'),
    document.querySelector('.lp-tablet-map-marker-2'),
    document.querySelector('.lp-tablet-map-marker-3'),
    document.querySelector('.lp-tablet-map-marker-4')
  ].filter(Boolean);

  const clampValue = (value, min, max) => Math.max(min, Math.min(max, value));

  function updateMarkerEdgeClasses(el, x, bounds) {
    if (!el) return;

    el.classList.toggle('is-edge-left', x <= bounds.leftEdge);
    el.classList.toggle('is-edge-right', x >= bounds.rightEdge);
    el.classList.toggle('is-edge-center', x > bounds.leftEdge && x < bounds.rightEdge);
  }

  function startSteppedAnimation(states, options) {
    if (!states.length) return;

    const {
      moveMs,
      pauseMs,
      stepSize,
      setPosition,
      setMovingState
    } = options;

    const resolveTrackPoint = (track, progress) => {
      const segmentCount = track.length;
      const normalizedProgress = ((progress % segmentCount) + segmentCount) % segmentCount;
      const pointIndex = Math.floor(normalizedProgress);
      const nextIndex = (pointIndex + 1) % segmentCount;
      const localProgress = normalizedProgress - pointIndex;
      const current = track[pointIndex];
      const next = track[nextIndex];

      return {
        x: current[0] + (next[0] - current[0]) * localProgress,
        y: current[1] + (next[1] - current[1]) * localProgress
      };
    };

    const runStep = (state) => {
      state.moving = true;
      setMovingState(state);

      state.routeProgress = (state.routeProgress + stepSize) % state.track.length;
      const nextPoint = resolveTrackPoint(state.track, state.routeProgress);
      setPosition(state, nextPoint.x, nextPoint.y);

      window.setTimeout(() => {
        state.moving = false;
        setMovingState(state);
        window.setTimeout(() => runStep(state), pauseMs);
      }, moveMs);
    };

    states.forEach((state) => {
      window.setTimeout(() => runStep(state), state.phaseElapsed || 0);
    });
  }

  function startSequentialMarkerLoop(states, options) {
    if (!states.length) return;

    const {
      moveMs,
      pauseMs,
      stepSize,
      lapPauseMs,
      setPosition,
      setMovingState,
      onStepStart
    } = options;

    const resolveTrackPoint = (track, progress) => {
      const segmentCount = track.length;
      const normalizedProgress = ((progress % segmentCount) + segmentCount) % segmentCount;
      const pointIndex = Math.floor(normalizedProgress);
      const nextIndex = (pointIndex + 1) % segmentCount;
      const localProgress = normalizedProgress - pointIndex;
      const current = track[pointIndex];
      const next = track[nextIndex];

      return {
        x: current[0] + (next[0] - current[0]) * localProgress,
        y: current[1] + (next[1] - current[1]) * localProgress
      };
    };

    let activeIndex = 0;

    const runLapStep = (state, lapProgress, done) => {
      const remainingDistance = state.track.length - lapProgress;
      const progressDelta = Math.min(stepSize, remainingDistance);

      if (typeof onStepStart === 'function') {
        onStepStart(state, lapProgress);
      }

      state.routeProgress = (state.routeProgress + progressDelta) % state.track.length;

      const nextPoint = resolveTrackPoint(state.track, state.routeProgress);
      setPosition(state, nextPoint.x, nextPoint.y);

      window.setTimeout(() => {
        const nextLapProgress = lapProgress + progressDelta;

        if (nextLapProgress >= state.track.length - 0.0001) {
          state.moving = false;
          setMovingState(state);
          window.setTimeout(done, lapPauseMs);
          return;
        }

        window.setTimeout(() => {
          runLapStep(state, nextLapProgress, done);
        }, pauseMs);
      }, moveMs);
    };

    const runMarkerLap = () => {
      states.forEach((state, index) => {
        state.moving = index === activeIndex ? state.moving : false;
        setMovingState(state);
      });

      const currentState = states[activeIndex];
      currentState.moving = true;
      setMovingState(currentState);

      runLapStep(currentState, 0, () => {
        activeIndex = (activeIndex + 1) % states.length;
        runMarkerLap();
      });
    };

    runMarkerLap();
  }

  if (dashboardMarkers.length === 4) {
    const blueMarker = 'assets/icons/sub-marker-2.png';
    const greenMarker = 'assets/icons/sub-marker-3.png';
    const ignitionOnIcon = 'assets/icons/iginaction.png';
    const ignitionOffIcon = 'assets/icons/ignationOff.png';
    const ignitionCardIcon = document.getElementById('tabletCardIgnition');
    const ignitionToastHost = document.getElementById('tabletIgnitionToast');
    const cardSpeedBadge = document.getElementById('tabletCardSpeed');
    const cardSpeedText = document.querySelector('#tabletCardSpeed .lp-tablet-card-speed-text');
    const hondaSpeedSequence = ['120 mph', '155 mph', '160 mph'];
    const toastCycleMs = 1600;
    const toastVisibleMs = 3600;
    const toastExitMs = 260;
    const moveMs = 520;
    const pauseMs = 380;
    const stepSize = 0.25;
    const lapPauseMs = 900;

    const markerTracks = [
      [[26, 58], [38, 50], [50, 38], [42, 46]],
      [[79, 72], [72, 64], [63, 57], [70, 66]],
      [[77, 24], [68, 30], [60, 38], [69, 31]],
      [[46, 48], [55, 42], [64, 50], [54, 56]]
    ];

    const markersState = dashboardMarkers
      .map((el, idx) => ({
        el,
        pinEl: el.querySelector('.lp-tablet-marker-pin'),
        speedEl: el.querySelector('.lp-tablet-marker-speed'),
        nameEl: el.querySelector('.lp-marker-car'),
        track: markerTracks[idx],
        routeProgress: 0,
        speedStepIndex: 0,
        moving: false
      }))
      .filter(state => state.pinEl);

    let dashboardToastIntervalId = 0;
    let dashboardToastResumeTimeoutId = 0;
    let dashboardToastIndex = 0;
    let dashboardToastInstanceId = 0;

    const getPrimaryVehicleName = () => {
      const primaryMarker = markersState[0];
      return primaryMarker && primaryMarker.nameEl
        ? primaryMarker.nameEl.textContent.trim()
        : 'Vehicle';
    };

    const dashboardToastMessages = () => {
      const vehicleName = getPrimaryVehicleName();
      return [
        { text: `${vehicleName} door locked`, isPositive: false },
        { text: `${vehicleName} door unlocked`, isPositive: true },
        { text: `${vehicleName} engine killed`, isPositive: false },
        { text: `${vehicleName} engine enabled`, isPositive: true }
      ];
    };

    const showDashboardToast = (message, isPositive) => {
      if (!ignitionToastHost) return;

      const toast = document.createElement('div');
      toast.className = `lp-tablet-ignition-toast${isPositive ? ' is-on' : ''}`;
      toast.dataset.toastId = `dashboard-toast-${dashboardToastInstanceId += 1}`;
      toast.innerHTML = `
        <span class="lp-tablet-ignition-toast__dot" aria-hidden="true"></span>
        <span class="lp-tablet-ignition-toast__text"></span>
      `;

      const toastText = toast.querySelector('.lp-tablet-ignition-toast__text');
      if (toastText) {
        toastText.textContent = message;
      }

      ignitionToastHost.appendChild(toast);

      window.requestAnimationFrame(() => {
        toast.classList.add('is-visible');
      });

      window.setTimeout(() => {
        toast.classList.remove('is-visible');

        window.setTimeout(() => {
          if (toast.parentNode === ignitionToastHost) {
            ignitionToastHost.removeChild(toast);
          }
        }, toastExitMs);
      }, toastVisibleMs);
    };

    const runDashboardToastCycle = () => {
      const messages = dashboardToastMessages();
      const currentMessage = messages[dashboardToastIndex % messages.length];
      dashboardToastIndex = (dashboardToastIndex + 1) % messages.length;
      showDashboardToast(currentMessage.text, currentMessage.isPositive);
    };

    const restartDashboardToastCycle = (delayMs) => {
      window.clearTimeout(dashboardToastResumeTimeoutId);
      window.clearInterval(dashboardToastIntervalId);

      dashboardToastResumeTimeoutId = window.setTimeout(() => {
        runDashboardToastCycle();
        dashboardToastIntervalId = window.setInterval(runDashboardToastCycle, toastCycleMs);
      }, delayMs);
    };

    const showIgnitionToast = (isOn, vehicleName) => {
      const label = vehicleName || 'Vehicle';
      showDashboardToast(
        isOn ? `${label} ignition on` : `${label} ignition off`,
        isOn
      );
      restartDashboardToastCycle(toastCycleMs);
    };

    if (ignitionToastHost) {
      restartDashboardToastCycle(800);
    };

    const setMarkerPosition = (state, x, y) => {
      const isMobileViewport = window.innerWidth <= 768;
      const clampedX = clampValue(x, isMobileViewport ? 18 : 16, isMobileViewport ? 82 : 84);
      const clampedY = clampValue(y, isMobileViewport ? 22 : 24, isMobileViewport ? 60 : 54);

      state.el.style.left = `${clampedX}%`;
      state.el.style.top = `${clampedY}%`;
      updateMarkerEdgeClasses(state.el, clampedX, {
        leftEdge: isMobileViewport ? 32 : 26,
        rightEdge: isMobileViewport ? 68 : 72
      });
    };

    const updateMarkerStateStyle = (state) => {
      state.pinEl.src = state.moving ? greenMarker : blueMarker;
      state.el.classList.toggle('is-moving', state.moving);

      if (ignitionCardIcon && state === markersState[0]) {
        ignitionCardIcon.src = state.moving ? ignitionOnIcon : ignitionOffIcon;
      }

      if (state === markersState[0]) {
        if (typeof state.lastIgnitionState === 'undefined') {
          state.lastIgnitionState = state.moving;
        } else if (state.lastIgnitionState !== state.moving) {
          state.lastIgnitionState = state.moving;
          showIgnitionToast(state.moving, state.nameEl ? state.nameEl.textContent.trim() : '');
        }
      }

      if (cardSpeedBadge && state === markersState[0]) {
        cardSpeedBadge.classList.toggle('is-visible', state.moving);
      }

      if (cardSpeedText && state === markersState[0] && state.speedEl) {
        cardSpeedText.textContent = state.speedEl.textContent.trim();
      }
    };

    const updateMarkerSpeed = (state, speedText) => {
      if (!state || !state.speedEl) return;

      state.speedEl.textContent = speedText;

      if (cardSpeedText && state === markersState[0]) {
        cardSpeedText.textContent = speedText;
      }
    };

    markersState.forEach((state) => {
      setMarkerPosition(state, state.track[0][0], state.track[0][1]);
      updateMarkerStateStyle(state);
    });

    startSequentialMarkerLoop(markersState, {
      moveMs,
      pauseMs,
      stepSize,
      lapPauseMs,
      setPosition: setMarkerPosition,
      setMovingState: updateMarkerStateStyle,
      onStepStart: (state, lapProgress) => {
        if (state !== markersState[0]) return;

        const sequenceIndex = Math.min(
          hondaSpeedSequence.length - 1,
          Math.floor((lapProgress / state.track.length) * hondaSpeedSequence.length)
        );

        if (state.speedStepIndex !== sequenceIndex || lapProgress === 0) {
          state.speedStepIndex = sequenceIndex;
          updateMarkerSpeed(state, hondaSpeedSequence[sequenceIndex]);
        }
      }
    });
  }

  const mobileMarker = document.querySelector('.lp-mobile-map-marker-1');
  if (!mobileMarker) return;

  const mobileBlueMarker = 'assets/icons/sub-marker-2.png';
  const mobileGreenMarker = 'assets/icons/sub-marker-3.png';
  const mobileTrack = [[38, 34], [52, 28], [66, 40], [58, 56], [42, 48]];
  const mobileState = {
    el: mobileMarker,
    pinEl: mobileMarker.querySelector('.lp-mobile-marker-pin'),
    track: mobileTrack,
    routeProgress: 0,
    moving: true,
    phaseElapsed: 0
  };
  const mobileMoveMs = 520;
  const mobilePauseMs = 2000;
  const mobileStepSize = 0.28;

  const setMobileMarkerPosition = (state, x, y) => {
    const isMobileViewport = window.innerWidth <= 768;
    const clampedX = clampValue(x, isMobileViewport ? 18 : 24, isMobileViewport ? 82 : 76);
    const clampedY = clampValue(y, isMobileViewport ? 18 : 24, isMobileViewport ? 56 : 50);

    state.el.style.left = `${clampedX}%`;
    state.el.style.top = `${clampedY}%`;
    updateMarkerEdgeClasses(state.el, clampedX, {
      leftEdge: isMobileViewport ? 34 : 36,
      rightEdge: isMobileViewport ? 66 : 64
    });
  };

  const updateMobileMarkerState = (state) => {
    state.el.classList.toggle('is-moving', state.moving);
    if (state.pinEl) {
      state.pinEl.src = state.moving ? mobileGreenMarker : mobileBlueMarker;
    }
  };

  setMobileMarkerPosition(mobileState, mobileTrack[0][0], mobileTrack[0][1]);
  updateMobileMarkerState(mobileState);

  startSteppedAnimation([mobileState], {
    moveMs: mobileMoveMs,
    pauseMs: mobilePauseMs,
    stepSize: mobileStepSize,
    setPosition: setMobileMarkerPosition,
    setMovingState: updateMobileMarkerState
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
  initFaqAccordion();
  initMoreDropdown();
  initMergePanels();
  initStaggerReveal();
  initProgressBars();
  initTiltCards();
  initMagneticButtons();
  initLazyImages();
  initCookieBanner();
  initCurrentYear();
  initMaintenanceUpgrade();
  initHeroMarkerAnimations();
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
