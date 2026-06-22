/**
 * Qore feature stage interactions and shared mobile mockup transfer.
 */
(function () {
  'use strict';

  const ACTIONS = ['lock', 'unlock', 'kill', 'enable', 'honk'];
  const ACTION_LABELS = {
    lock: 'Lock Vehicle • Full Security',
    unlock: 'Unlock Vehicle • Guest Access',
    kill: 'Kill Engine • Theft Prevention',
    enable: 'Enable Engine • Trip Ready',
    honk: 'Horn Alert • Quick Locate',
  };
  const CONNECTOR_REVEAL_DELAYS = {
    lock: 0,
    unlock: 120,
    kill: 120,
    enable: 240,
    honk: 360,
  };
  const MOBILE_QORE_BREAKPOINT = 768;

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function lerp(start, end, progress) {
    return start + ((end - start) * progress);
  }

  function smoothstep(progress) {
    return progress * progress * (3 - (2 * progress));
  }

  function debounce(fn, delay) {
    let timer = null;
    return function () {
      const args = arguments;
      const context = this;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        fn.apply(context, args);
      }, delay);
    };
  }

  function getPageTop(element) {
    return element.getBoundingClientRect().top + window.scrollY;
  }

  function isCompactQoreViewport() {
    return window.innerWidth <= MOBILE_QORE_BREAKPOINT;
  }

  function splitWords(element, modifierClass) {
    if (!element) return;

    const rawText = element.dataset.rawText || element.textContent.trim().replace(/\s+/g, ' ');
    element.dataset.rawText = rawText;
    element.classList.remove('is-visible');
    element.textContent = '';

    rawText.split(' ').forEach(function (word, index, words) {
      const span = document.createElement('span');
      span.className = 'lp-anim-word ' + modifierClass;
      span.style.setProperty('--word-index', index);
      span.textContent = word;
      element.appendChild(span);

      if (index < words.length - 1) {
        element.appendChild(document.createTextNode(' '));
      }
    });
  }

  function revealWords(element) {
    if (!element) return;
    window.requestAnimationFrame(function () {
      element.classList.add('is-visible');
    });
  }

  function initHeroIntro(prefersReducedMotion) {
    const heroTitle = document.querySelector('.lp-hero h1');
    const heroDesc = document.querySelector('.lp-hero-desc');
    const heroActions = document.querySelector('.lp-hero-actions');
    const heroSub = document.querySelector('.lp-hero-sub');
    const heroButton = document.querySelector('.lp-btn-primary');

    if (!heroTitle) return;

    splitWords(heroTitle, 'lp-anim-word--hero');

    if (prefersReducedMotion) {
      heroTitle.classList.add('is-visible');
      if (heroDesc) heroDesc.classList.add('is-visible');
      if (heroActions) heroActions.classList.add('is-visible');
      if (heroSub) heroSub.classList.add('is-visible');
      return;
    }

    const wordCount = heroTitle.querySelectorAll('.lp-anim-word').length;
    const heroDelay = (wordCount * 80) + 400;

    revealWords(heroTitle);

    window.setTimeout(function () {
      if (heroDesc) heroDesc.classList.add('is-visible');
      if (heroActions) heroActions.classList.add('is-visible');
      if (heroSub) heroSub.classList.add('is-visible');
      if (heroButton) heroButton.classList.add('is-pulsing');
    }, heroDelay);
  }

  function initQoreStage() {
    const heroSection = document.querySelector('.lp-hero');
    const sectionShell = document.querySelector('.lp-one-device');
    const stage = document.querySelector('[data-qore-stage]');
    const dock = stage ? stage.querySelector('[data-qore-dock]') : null;
    const connectorWrap = stage ? stage.querySelector('.lp-qore-connectors') : null;
    const connectorSvg = stage ? stage.querySelector('.lp-qore-connectors-svg') : null;
    const sharedMobile = document.querySelector('[data-qore-shared-mobile]');
    const kickerEl = document.querySelector('[data-qore-kicker]');
    const titleEl = document.querySelector('[data-qore-title]');
    const copyEl = document.querySelector('[data-qore-copy]');
    const popups = Array.from(stage ? stage.querySelectorAll('.lp-qore-popup[data-feature]') : []);
    const connectors = Array.from(stage ? stage.querySelectorAll('.lp-qore-connector[data-connector]') : []);
    const buttons = Array.from(sharedMobile ? sharedMobile.querySelectorAll('.lp-qore-action-btn[data-action]') : []);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    initHeroIntro(prefersReducedMotion);

    if (!heroSection || !sectionShell || !stage || !dock || !connectorWrap || !connectorSvg || !sharedMobile || !kickerEl || !titleEl || !copyEl) return;
    if (!popups.length || !connectors.length || !buttons.length) return;

    const heroHost = sharedMobile.parentElement;
    const placeholder = document.createElement('div');
    placeholder.className = 'lp-qore-travel-placeholder';
    heroHost.appendChild(placeholder);

    const popupByAction = new Map(popups.map(function (popup) {
      return [popup.dataset.feature, popup];
    }));
    const connectorByAction = new Map(connectors.map(function (connector) {
      return [connector.dataset.connector, connector];
    }));
    const transferState = {
      startRect: null,
      endRect: null,
      startWidth: 0,
      startHeight: 0,
      startPageLeft: 0,
      startPageTop: 0,
      endPageLeft: 0,
      endPageTop: 0,
      endScale: 1,
      heroTop: 0,
      sectionTop: 1,
      travelStart: 0,
      travelEnd: 1,
      rafPending: false,
      mode: 'hero',
    };

    let currentAction = 'unlock';
    let revealTimers = [];
    let connectorWrapHideTimer = null;
    let hasPlayedReveal = false;
    let isSectionVisible = false;

    const connectorLengthByAction = new Map();
    const connectorAnimationByAction = new Map();

    function cloneRectInHost(host, inQore) {
      const clone = sharedMobile.cloneNode(true);
      clone.removeAttribute('data-qore-shared-mobile');
      clone.style.visibility = 'hidden';
      clone.style.pointerEvents = 'none';
      clone.classList.toggle('is-in-qore', inQore);
      clone.classList.toggle('is-in-hero', !inQore);
      clone.style.width = transferState.startWidth ? transferState.startWidth + 'px' : '';
      host.appendChild(clone);
      const rect = clone.getBoundingClientRect();
      clone.remove();
      return rect;
    }

    function setPlaceholderActive(active) {
      placeholder.style.display = active ? 'block' : 'none';
    }

    function syncPlaceholderMetrics() {
      const computed = window.getComputedStyle(sharedMobile);
      placeholder.style.left = computed.left;
      placeholder.style.bottom = computed.bottom;
      placeholder.style.width = transferState.startWidth + 'px';
      placeholder.style.height = transferState.startHeight + 'px';
      placeholder.style.borderRadius = computed.borderRadius;
    }

    function clearTravelStyles() {
      sharedMobile.classList.remove('is-scroll-traveling');
      sharedMobile.style.removeProperty('position');
      sharedMobile.style.removeProperty('left');
      sharedMobile.style.removeProperty('top');
      sharedMobile.style.removeProperty('transform');
      sharedMobile.style.removeProperty('width');
      sharedMobile.style.removeProperty('margin');
      sharedMobile.style.removeProperty('z-index');
      sharedMobile.style.removeProperty('pointer-events');
      sharedMobile.style.removeProperty('transform-origin');
      sharedMobile.style.removeProperty('will-change');
    }

    function setDockLayout() {
      if (isCompactQoreViewport()) {
        dock.style.removeProperty('position');
        dock.style.removeProperty('left');
        dock.style.removeProperty('top');
        dock.style.removeProperty('transform');
        dock.style.removeProperty('width');
        dock.style.removeProperty('height');
        dock.style.removeProperty('max-width');
        dock.style.removeProperty('margin');
        dock.style.pointerEvents = 'auto';
        dock.style.setProperty('--qore-mockup-width', transferState.startWidth + 'px');
        return;
      }

      dock.style.position = 'absolute';
      dock.style.left = '50%';
      dock.style.top = '50%';
      dock.style.transform = 'translate(-50%, -50%)';
      dock.style.width = transferState.startWidth + 'px';
      dock.style.height = transferState.startHeight + 'px';
      dock.style.maxWidth = 'none';
      dock.style.margin = '0';
      dock.style.pointerEvents = 'auto';
      dock.style.setProperty('--qore-mockup-width', transferState.startWidth + 'px');
    }

    function clearRevealTimers() {
      revealTimers.forEach(function (timer) {
        window.clearTimeout(timer);
      });
      revealTimers = [];

      if (connectorWrapHideTimer) {
        window.clearTimeout(connectorWrapHideTimer);
        connectorWrapHideTimer = null;
      }
    }

    function cancelConnectorAnimation(action) {
      const animation = connectorAnimationByAction.get(action);
      if (animation) {
        animation.cancel();
        connectorAnimationByAction.delete(action);
      }
    }

    function setConnectorHidden(action) {
      const connector = connectorByAction.get(action);
      const length = connectorLengthByAction.get(action);

      if (!connector || !length) return;

      connector.classList.remove('is-revealed');
      connector.style.setProperty('--connector-offset', length.toFixed(2));
      connector.style.strokeDasharray = length.toFixed(2) + ' ' + length.toFixed(2);
      connector.style.strokeDashoffset = length.toFixed(2);
      connector.style.opacity = '0';
    }

    function setConnectorVisible(action) {
      const connector = connectorByAction.get(action);

      if (!connector) return;

      connector.classList.add('is-revealed');
      connector.style.strokeDasharray = '6 4';
      connector.style.strokeDashoffset = '0';
      connector.style.opacity = '1';
    }

    function animateConnectorIn(action, delay) {
      const connector = connectorByAction.get(action);
      const length = connectorLengthByAction.get(action);

      if (!connector || !length) return;

      cancelConnectorAnimation(action);
      setConnectorHidden(action);

      const animation = connector.animate([
        { strokeDashoffset: length, opacity: 0 },
        { strokeDashoffset: 0, opacity: 1 }
      ], {
        duration: 600,
        delay: delay,
        easing: 'ease-out',
        fill: 'forwards'
      });

      connectorAnimationByAction.set(action, animation);
      animation.onfinish = function () {
        connectorAnimationByAction.delete(action);
        setConnectorVisible(action);
      };
      animation.oncancel = function () {
        connectorAnimationByAction.delete(action);
      };
    }

    function animateConnectorOut(action, duration) {
      const connector = connectorByAction.get(action);
      const length = connectorLengthByAction.get(action);

      if (!connector || !length) return;

      cancelConnectorAnimation(action);
      connector.classList.remove('is-revealed');
      connector.style.strokeDasharray = length.toFixed(2) + ' ' + length.toFixed(2);
      connector.style.strokeDashoffset = '0';
      connector.style.opacity = '1';

      const animation = connector.animate([
        { strokeDashoffset: 0, opacity: 1 },
        { strokeDashoffset: length, opacity: 0 }
      ], {
        duration: duration,
        easing: 'ease-out',
        fill: 'forwards'
      });

      connectorAnimationByAction.set(action, animation);
      animation.onfinish = function () {
        connectorAnimationByAction.delete(action);
        setConnectorHidden(action);
      };
      animation.oncancel = function () {
        connectorAnimationByAction.delete(action);
      };
    }

    function resetSectionRevealState(options) {
      const settings = options || {};
      const animateHide = Boolean(settings.animateHide);

      clearRevealTimers();
      kickerEl.classList.remove('is-visible');
      kickerEl.classList.remove('is-revealed');
      titleEl.classList.remove('is-visible');
      titleEl.classList.remove('is-revealed');
      copyEl.classList.remove('is-revealed');
      hasPlayedReveal = false;

      popups.forEach(function (popup) {
        popup.classList.remove('is-revealed');
      });

      if (animateHide) {
        connectorWrap.classList.add('is-revealed');
      } else {
        connectorWrap.classList.remove('is-revealed');
      }

      ACTIONS.forEach(function (action) {
        if (animateHide) {
          animateConnectorOut(action, 200);
        } else {
          cancelConnectorAnimation(action);
          setConnectorHidden(action);
        }
      });

      if (animateHide) {
        connectorWrapHideTimer = window.setTimeout(function () {
          connectorWrap.classList.remove('is-revealed');
          connectorWrapHideTimer = null;
        }, 200);
      }
    }

    function setTitleText(text) {
      titleEl.dataset.rawText = text;
      splitWords(titleEl, 'lp-anim-word--section');
    }

    function setActive(action) {
      currentAction = action;

      buttons.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.dataset.action === action);
      });

      popups.forEach(function (popup) {
        popup.classList.toggle('is-active', popup.dataset.feature === action);
      });

      connectors.forEach(function (connector) {
        connector.classList.toggle('is-active', connector.dataset.connector === action);
      });

      setTitleText(ACTION_LABELS[action] || ACTION_LABELS.unlock);
      updateConnectors();
    }

    function prepareConnectorDraw(connector) {
      const length = connector.getTotalLength();
      const action = connector.dataset.connector;

      if (action) {
        connectorLengthByAction.set(action, length);
        if (hasPlayedReveal && isSectionVisible) {
          setConnectorVisible(action);
        } else {
          setConnectorHidden(action);
        }
      }
    }

    function updateConnectors() {
      const svgEl = document.getElementById('connectors-svg');
      if (!svgEl) return;

      const svgRect = svgEl.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      const pairs = [
        { from: 'lock', to: 'lock', side: 'left' },
        { from: 'unlock', to: 'unlock', side: 'left' },
        { from: 'kill-engine', to: 'kill-engine', side: 'right' },
        { from: 'enable-engine', to: 'enable-engine', side: 'right' },
        { from: 'horn', to: 'horn', side: 'right' },
      ];

      svgEl.setAttribute('viewBox', '0 0 ' + stageRect.width + ' ' + stageRect.height);

      pairs.forEach(function (pair) {
        const card = document.querySelector('[data-arrow-from="' + pair.from + '"]');
        const btn = document.querySelector('[data-arrow-target="' + pair.to + '"]');
        const path = document.querySelector('[data-arrow-path="' + pair.from + '"]');

        if (!card || !btn || !path) {
          console.warn('Missing element for connector:', pair.from);
          return;
        }

        const cardRect = card.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();

        let startX;
        let startY;

        if (pair.side === 'left') {
          startX = cardRect.right - svgRect.left;
          startY = cardRect.top + (cardRect.height / 2) - svgRect.top;
        } else {
          startX = cardRect.left - svgRect.left;
          startY = cardRect.top + (cardRect.height / 2) - svgRect.top;
        }

        const endX = btnRect.left + (btnRect.width / 2) - svgRect.left;
        const endY = btnRect.top + (btnRect.height / 2) - svgRect.top;
        const pullback = 15;
        let pathEndX = endX;
        const pathEndY = endY;
        let cx1;
        let cy1;
        let cx2;
        let cy2;

        if (pair.side === 'left') {
          pathEndX = endX - pullback;
        } else {
          pathEndX = endX + pullback;
        }

        if (pair.side === 'left') {
          cx1 = startX + ((pathEndX - startX) * 0.5);
          cy1 = startY;
          cx2 = pathEndX - 80;
          cy2 = pathEndY;
        } else {
          cx1 = startX - ((startX - pathEndX) * 0.5);
          cy1 = startY;
          cx2 = pathEndX + 80;
          cy2 = pathEndY;
        }

        path.setAttribute(
          'd',
          'M ' + startX + ',' + startY + ' C ' + cx1 + ',' + cy1 + ' ' + cx2 + ',' + cy2 + ' ' + pathEndX + ',' + pathEndY
        );

        prepareConnectorDraw(path);
      });
    }

    function measureTransfer() {
      const heroRect = cloneRectInHost(heroHost, false);

      transferState.startRect = heroRect;
      transferState.startWidth = heroRect.width;
      transferState.startHeight = heroRect.height;
      transferState.startPageLeft = heroRect.left + window.scrollX;
      transferState.startPageTop = heroRect.top + window.scrollY;
      transferState.heroTop = getPageTop(heroSection);
      transferState.sectionTop = getPageTop(sectionShell);
      if (isCompactQoreViewport()) {
        transferState.travelStart = transferState.heroTop + (heroSection.offsetHeight * 0.22);
        transferState.travelEnd = transferState.sectionTop + Math.min(window.innerHeight * 0.18, 120);
      } else {
        transferState.travelStart = transferState.heroTop;
        transferState.travelEnd = Math.max(transferState.sectionTop, transferState.heroTop + 1);
      }

      sectionShell.style.setProperty('--qore-mockup-width', heroRect.width + 'px');
      syncPlaceholderMetrics();
      setDockLayout();

      const dockRect = cloneRectInHost(dock, true);
      transferState.endRect = dockRect;
      transferState.endPageLeft = dockRect.left + window.scrollX;
      transferState.endPageTop = dockRect.top + window.scrollY;
      transferState.endScale = dockRect.width > 0 ? (dockRect.width / heroRect.width) : 1;
    }

    function getTransferProgress() {
      const travelDistance = Math.max(transferState.travelEnd - transferState.travelStart, 1);
      return clamp((window.scrollY - transferState.travelStart) / travelDistance, 0, 1);
    }

    function mountHeroState() {
      if (transferState.mode === 'hero') return;
      resetSectionRevealState();
      clearTravelStyles();
      if (sharedMobile.parentElement !== heroHost) {
        heroHost.appendChild(sharedMobile);
      }
      sharedMobile.classList.add('is-in-hero');
      sharedMobile.classList.remove('is-in-qore');
      setPlaceholderActive(false);
      transferState.mode = 'hero';
    }

    function mountTravelState(progress) {
      if (!transferState.endRect) return;

      if (sharedMobile.parentElement !== document.body) {
        document.body.appendChild(sharedMobile);
      }

      const easedProgress = isCompactQoreViewport() ? smoothstep(progress) : progress;
      const pageX = lerp(transferState.startPageLeft, transferState.endPageLeft, easedProgress);
      const pageY = lerp(transferState.startPageTop, transferState.endPageTop, easedProgress);
      const x = pageX - window.scrollX;
      const y = pageY - window.scrollY;
      const endScale = isCompactQoreViewport()
        ? Math.max(transferState.endScale, 0.92)
        : transferState.endScale;
      const scale = lerp(1, endScale, easedProgress);

      sharedMobile.classList.add('is-scroll-traveling');
      sharedMobile.classList.add('is-in-qore');
      sharedMobile.classList.remove('is-in-hero');
      sharedMobile.style.position = 'fixed';
      sharedMobile.style.left = '0';
      sharedMobile.style.top = '0';
      sharedMobile.style.width = transferState.startWidth + 'px';
      sharedMobile.style.margin = '0';
      sharedMobile.style.zIndex = '1200';
      sharedMobile.style.pointerEvents = 'none';
      sharedMobile.style.transformOrigin = 'top left';
      sharedMobile.style.willChange = 'transform';
      sharedMobile.style.transform = 'translate3d(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px, 0) scale(' + scale.toFixed(4) + ')';

      setPlaceholderActive(true);
      resetSectionRevealState();
      transferState.mode = 'travel';
    }

    function runRevealSequence() {
      if (hasPlayedReveal) return;

      hasPlayedReveal = true;
      clearRevealTimers();

      revealTimers.push(window.setTimeout(function () {
        kickerEl.classList.add('is-revealed');
      }, 0));

      revealTimers.push(window.setTimeout(function () {
        titleEl.classList.add('is-revealed');
        revealWords(titleEl);
      }, 150));

      revealTimers.push(window.setTimeout(function () {
        copyEl.classList.add('is-revealed');
      }, 300));

      revealTimers.push(window.setTimeout(function () {
        ACTIONS.forEach(function (action) {
          const popup = popupByAction.get(action);
          const delay = CONNECTOR_REVEAL_DELAYS[action] || 0;

          if (!popup) return;

          revealTimers.push(window.setTimeout(function () {
            popup.classList.add('is-revealed');
          }, delay));
        });
      }, 450));

      revealTimers.push(window.setTimeout(function () {
        connectorWrap.classList.add('is-revealed');
        ACTIONS.forEach(function (action) {
          animateConnectorIn(action, CONNECTOR_REVEAL_DELAYS[action] || 0);
        });
      }, 450));

      revealTimers.push(window.setTimeout(function () {
        updateConnectors();
      }, 1450));
    }

    function mountDockState() {
      if (transferState.mode === 'dock') {
        if (isSectionVisible && !hasPlayedReveal) {
          updateConnectors();
          runRevealSequence();
        }
        return;
      }
      if (sharedMobile.parentElement !== dock) {
        dock.appendChild(sharedMobile);
      }

      clearTravelStyles();
      sharedMobile.classList.add('is-in-qore');
      sharedMobile.classList.remove('is-in-hero');
      if (isCompactQoreViewport()) {
        sharedMobile.style.removeProperty('width');
      } else {
        sharedMobile.style.width = transferState.startWidth + 'px';
      }
      setPlaceholderActive(false);
      transferState.mode = 'dock';
      updateConnectors();
      if (isSectionVisible || prefersReducedMotion) {
        runRevealSequence();
      }
    }

    function updateTransfer() {
      transferState.rafPending = false;

      if (prefersReducedMotion) {
        mountDockState();
        return;
      }

      const progress = getTransferProgress();

      if (progress <= 0) {
        mountHeroState();
        return;
      }

      if (progress >= 1) {
        mountDockState();
        return;
      }

      mountTravelState(progress);
      updateConnectors();
    }

    function scheduleTransfer() {
      if (transferState.rafPending) return;
      transferState.rafPending = true;
      window.requestAnimationFrame(updateTransfer);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setActive(btn.dataset.action);
      });
    });

    setTitleText(ACTION_LABELS[currentAction]);
    resetSectionRevealState();
    setActive(currentAction);

    const onResize = debounce(function () {
      measureTransfer();

      if (transferState.mode === 'dock' || prefersReducedMotion) {
        mountDockState();
      } else {
        updateTransfer();
      }

      updateConnectors();
    }, 150);

    window.addEventListener('scroll', scheduleTransfer, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('load', function () {
      window.setTimeout(function () {
        measureTransfer();
        updateConnectors();
      }, 100);
    });

    const resizeObserver = new ResizeObserver(function () {
      onResize();
    });
    resizeObserver.observe(heroSection);
    resizeObserver.observe(sectionShell);
    resizeObserver.observe(stage);
    popups.forEach(function (popup) {
      resizeObserver.observe(popup);
    });

    measureTransfer();

    if (prefersReducedMotion) {
      mountDockState();
    } else {
      updateTransfer();
    }

    updateConnectors();

    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target !== sectionShell) return;

        isSectionVisible = entry.isIntersecting;

        if (!entry.isIntersecting) {
          resetSectionRevealState({ animateHide: true });
          return;
        }

        if (transferState.mode === 'dock') {
          updateConnectors();
          runRevealSequence();
        }
      });
    }, {
      threshold: 0
    });

    sectionObserver.observe(sectionShell);
  }

  document.addEventListener('DOMContentLoaded', initQoreStage);
})();
