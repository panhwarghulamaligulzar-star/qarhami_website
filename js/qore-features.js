/**
 * Qore feature stage interactions and shared mobile mockup transition.
 * Reuses the hero mobile mockup by docking it into the Qore section on scroll.
 */
(function () {
  'use strict';

  const ACTIONS = ['lock', 'unlock', 'kill', 'enable', 'honk'];
  const ACTION_ICON_ANCHORS = {
    lock: { x: 0.173, y: 0.728 },
    unlock: { x: 0.348, y: 0.728 },
    kill: { x: 0.523, y: 0.728 },
    enable: { x: 0.697, y: 0.728 },
    honk: { x: 0.872, y: 0.728 },
  };

  function initQoreStage() {
    const section = document.querySelector('[data-qore-stage]');
    const dock = section ? section.querySelector('[data-qore-dock]') : null;
    const connectorSvg = section ? section.querySelector('.lp-qore-connectors-svg') : null;
    const sharedMobile = document.querySelector('[data-qore-shared-mobile]');
    const kickerEl = document.querySelector('[data-qore-kicker]');
    const titleEl = document.querySelector('[data-qore-title]');
    const copyEl = document.querySelector('[data-qore-copy]');

    if (!section || !dock || !connectorSvg || !sharedMobile) return;

    const heroHost = sharedMobile.parentElement;
    if (!section) return;

    const buttons = Array.from(sharedMobile.querySelectorAll('.lp-qore-action-btn[data-action]'));
    const popups = Array.from(section.querySelectorAll('.lp-qore-popup[data-feature]'));
    const connectors = Array.from(section.querySelectorAll('.lp-qore-connector[data-connector]'));
    if (!buttons.length || !popups.length || !connectors.length) return;

    const popupByAction = new Map(popups.map((popup) => [popup.dataset.feature, popup]));
    const connectorByAction = new Map(connectors.map((line) => [line.dataset.connector, line]));
    const isMobileStage = () => window.innerWidth <= 768;

    const connectorLanes = {
      lock: 26,
      unlock: 54,
      kill: 26,
      enable: 54,
      honk: 82,
    };

    function getCenter(rect) {
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }

    let currentAction = 'lock';

    function layoutConnectors() {
      if (sharedMobile.parentElement !== dock) return;

      const stageRect = section.getBoundingClientRect();
      const phoneRect = sharedMobile.getBoundingClientRect();
      const imageEl = sharedMobile.querySelector('.lp-mobile-dashboard-img');
      const isDesktop = window.innerWidth > 1024;

      if (!imageEl) return;

      connectorSvg.setAttribute('viewBox', '0 0 ' + stageRect.width + ' ' + stageRect.height);

      ACTIONS.forEach((action) => {
        const popup = popupByAction.get(action);
        const connector = connectorByAction.get(action);
        const anchor = ACTION_ICON_ANCHORS[action];

        if (!popup || !connector || !anchor) return;

        const imageRect = imageEl.getBoundingClientRect();
        const popupRect = popup.getBoundingClientRect();
        const popupCenter = getCenter(popupRect);
        const goesLeft = popup.classList.contains('left');
        const dir = goesLeft ? -1 : 1;
        const start = {
          x: goesLeft ? popupRect.right - stageRect.left : popupRect.left - stageRect.left,
          y: popupCenter.y - stageRect.top,
        };
        const end = {
          x: imageRect.left + imageRect.width * anchor.x - stageRect.left,
          y: imageRect.top + imageRect.height * anchor.y - stageRect.top,
        };
        const verticalDelta = end.y - start.y;
        const exitSpread = connectorLanes[action] || 36;
        const cp1 = {
          x: start.x - dir * 40,
          y: start.y,
        };
        const cp2 = {
          x: goesLeft
            ? phoneRect.left - stageRect.left - exitSpread
            : phoneRect.right - stageRect.left + exitSpread,
          y: end.y - 18,
        };
        const phoneEntryX = cp2.x;
        const midCurveY = start.y + verticalDelta * 0.5;
        const pathData = [
          'M', start.x.toFixed(2), start.y.toFixed(2),
          'C',
          cp1.x.toFixed(2), cp1.y.toFixed(2),
          phoneEntryX.toFixed(2), midCurveY.toFixed(2),
          phoneEntryX.toFixed(2), midCurveY.toFixed(2),
          'C',
          phoneEntryX.toFixed(2), (end.y - 28).toFixed(2),
          cp2.x.toFixed(2), cp2.y.toFixed(2),
          end.x.toFixed(2), end.y.toFixed(2)
        ].join(' ');

        connector.setAttribute('d', pathData);
        if (connector.dataset.revealed === 'true') {
          connector.style.opacity = isDesktop ? (action === currentAction ? '1' : '0.72') : '0.6';
          connector.style.visibility = 'visible';
        } else {
          connector.style.opacity = '0';
          connector.style.visibility = 'hidden';
        }
      });
    }

    function setMockupHost(nextHost, inQore) {
      if (!nextHost || sharedMobile.parentElement === nextHost) return;
      nextHost.appendChild(sharedMobile);
      sharedMobile.classList.toggle('is-in-qore', inQore);
      sharedMobile.classList.toggle('is-in-hero', !inQore);
      window.requestAnimationFrame(layoutConnectors);
    }

    function transferMockup(nextHost, inQore, gsap) {
      if (isMobileStage()) {
        setMockupHost(nextHost, inQore);
        return;
      }

      if (!nextHost || sharedMobile.parentElement === nextHost) return;

      const fromRect = sharedMobile.getBoundingClientRect();
      const hasSize = fromRect.width > 0 && fromRect.height > 0;

      if (!gsap || !hasSize) {
        setMockupHost(nextHost, inQore);
        return;
      }

      const ghost = sharedMobile.cloneNode(true);
      ghost.removeAttribute('data-qore-shared-mobile');
      ghost.querySelectorAll('button').forEach((btn) => {
        btn.disabled = true;
      });

      setMockupHost(nextHost, inQore);
      const toRect = sharedMobile.getBoundingClientRect();

      ghost.style.position = 'fixed';
      ghost.style.left = fromRect.left + 'px';
      ghost.style.top = fromRect.top + 'px';
      ghost.style.width = fromRect.width + 'px';
      ghost.style.height = fromRect.height + 'px';
      ghost.style.margin = '0';
      ghost.style.zIndex = '1200';
      ghost.style.pointerEvents = 'none';
      sharedMobile.style.visibility = 'hidden';
      document.body.appendChild(ghost);

      gsap.to(ghost, {
        left: toRect.left,
        top: toRect.top,
        width: toRect.width,
        height: toRect.height,
        duration: 0.9,
        ease: 'power3.inOut',
        onUpdate: layoutConnectors,
        onComplete: function () {
          ghost.remove();
          sharedMobile.style.visibility = '';
          layoutConnectors();
        },
      });
    }

    function animateTitleChange(nextText, immediate) {
      if (!titleEl || titleEl.textContent === nextText) return;

      if (immediate) {
        titleEl.textContent = nextText;
        return;
      }

      if (typeof window.gsap === 'undefined') {
        titleEl.textContent = nextText;
        return;
      }

      const gsap = window.gsap;
      gsap.killTweensOf(titleEl);
      gsap.to(titleEl, {
        autoAlpha: 0,
        y: 14,
        duration: 0.18,
        ease: 'power2.in',
        onComplete: function () {
          titleEl.textContent = nextText;
          gsap.fromTo(
            titleEl,
            { autoAlpha: 0, y: -14 },
            { autoAlpha: 1, y: 0, duration: 0.32, ease: 'power2.out' }
          );
        },
      });
    }

    function setActive(action, options) {
      const immediate = Boolean(options && options.immediate);
      currentAction = action;

      buttons.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.action === action);
      });

      popups.forEach((popup) => {
        popup.classList.toggle('is-active', popup.dataset.feature === action);
      });

      connectors.forEach((line) => {
        line.classList.toggle('is-active', line.dataset.connector === action);
      });

      const actionLabels = {
        lock: 'Lock Vehicle • Full Security',
        unlock: 'Unlock Vehicle • Guest Access',
        kill: 'Kill Engine • Theft Prevention',
        enable: 'Enable Engine • Trip Ready',
        honk: 'Horn Alert • Quick Locate',
      };

      animateTitleChange(actionLabels[action] || 'One Device. Full Vehicle Control.', immediate);

      layoutConnectors();
    }

    let mobilePopupObserver = null;
    function setupMobilePopupObserver() {
      if (mobilePopupObserver) {
        mobilePopupObserver.disconnect();
        mobilePopupObserver = null;
      }

      if (!isMobileStage() || !('IntersectionObserver' in window)) return;

      mobilePopupObserver = new IntersectionObserver(
        (entries) => {
          const visibleEntries = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (!visibleEntries.length) return;
          const feature = visibleEntries[0].target.dataset.feature;
          if (feature) {
            stopAutoCycle();
            setActive(feature, { immediate: true });
          }
        },
        {
          threshold: [0.45, 0.7],
          rootMargin: '-18% 0px -28% 0px',
        }
      );

      popups.forEach((popup) => mobilePopupObserver.observe(popup));
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', function () {
        stopAutoCycle();
        setActive(btn.dataset.action);
      });
    });

    let autoCycleTimer = null;
    let activeIndex = 0;
    let scrollAnimationComplete = false;
    const REVEAL_PROGRESS_THRESHOLD = 0.58;
    let cardsAndLinesVisible = false;

    function setCardsAndLinesVisible(visible) {
      if (typeof window.gsap === 'undefined') {
        popups.forEach((popup) => {
          popup.style.opacity = visible ? '1' : '0';
          popup.style.visibility = visible ? 'visible' : 'hidden';
        });
        connectors.forEach((connector) => {
          connector.dataset.revealed = visible ? 'true' : 'false';
          connector.style.opacity = visible ? '1' : '0';
          connector.style.visibility = visible ? 'visible' : 'hidden';
        });
        layoutConnectors();
        return;
      }

      const gsap = window.gsap;
      if (visible) {
        gsap.to(popups, { autoAlpha: 1, y: 0, scale: 1, duration: 0.28, stagger: 0 });
        connectors.forEach((connector) => {
          connector.dataset.revealed = 'true';
        });
        gsap.to(connectors, {
          autoAlpha: 1,
          duration: 0.22,
          onUpdate: layoutConnectors,
          onComplete: layoutConnectors,
        });
      } else {
        gsap.set(popups, { autoAlpha: 0, y: 20, scale: 0.92 });
        connectors.forEach((connector) => {
          connector.dataset.revealed = 'false';
        });
        gsap.set(connectors, { autoAlpha: 0 });
        layoutConnectors();
      }
    }

    function syncCardsAndLinesVisibility(visible) {
      if (cardsAndLinesVisible === visible) return;
      cardsAndLinesVisible = visible;
      setCardsAndLinesVisible(visible);

      if (visible) {
        setActive(ACTIONS[activeIndex], { immediate: true });
      } else {
        stopAutoCycle();
      }
    }

    function startAutoCycle() {
      if (isMobileStage()) return;
      if (autoCycleTimer || !scrollAnimationComplete) return;
      autoCycleTimer = window.setInterval(function () {
        activeIndex = (activeIndex + 1) % ACTIONS.length;
        setActive(ACTIONS[activeIndex]);
      }, 2200);
    }

    function stopAutoCycle() {
      if (!autoCycleTimer) return;
      window.clearInterval(autoCycleTimer);
      autoCycleTimer = null;
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (scrollAnimationComplete) startAutoCycle();
            } else {
              stopAutoCycle();
            }
          });
        },
        { threshold: 0.35 }
      );

      observer.observe(section);
    }

    setActive('lock', { immediate: true });

    const hasGSAP = typeof window.gsap !== 'undefined';
    const hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';

    if (!hasGSAP || !hasScrollTrigger) {
      syncCardsAndLinesVisibility(false);

      if ('IntersectionObserver' in window) {
        const fallbackObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setMockupHost(dock, true);
                syncCardsAndLinesVisibility(true);
              } else {
                setMockupHost(heroHost, false);
                syncCardsAndLinesVisibility(false);
              }
            });
          },
          { threshold: 0.55 }
        );

        fallbackObserver.observe(section);
      }

      window.addEventListener('resize', layoutConnectors);
      setMockupHost(heroHost, false);
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    initLocomotiveBridge(section, ScrollTrigger);

    setMockupHost(heroHost, false);

    if (kickerEl) gsap.set(kickerEl, { autoAlpha: 0, y: -18 });
    if (titleEl) gsap.set(titleEl, { autoAlpha: 0, y: -24 });
    if (copyEl) gsap.set(copyEl, { autoAlpha: 0, y: -18 });
    gsap.set(dock, { autoAlpha: 0, y: 120, scale: 0.88 });
    syncCardsAndLinesVisibility(false);

    let hasMockupTransferred = false;

    const revealTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
        end: 'bottom 20%',
        scrub: true,
        onEnter: function () {
          if (!hasMockupTransferred) {
            transferMockup(dock, true, gsap);
            hasMockupTransferred = true;
          }
        },
        onLeaveBack: function () {
          if (hasMockupTransferred) {
            transferMockup(heroHost, false, gsap);
            hasMockupTransferred = false;
            scrollAnimationComplete = false;
            syncCardsAndLinesVisibility(false);
            stopAutoCycle();
          }
        },
        onUpdate: function (self) {
          const shouldReveal = hasMockupTransferred && self.progress >= REVEAL_PROGRESS_THRESHOLD;

          if (shouldReveal) {
            if (!scrollAnimationComplete) {
              scrollAnimationComplete = true;
            }
            syncCardsAndLinesVisibility(true);

            if (section.getBoundingClientRect().top < window.innerHeight * 0.5) {
              startAutoCycle();
            }
          } else {
            if (scrollAnimationComplete) {
              scrollAnimationComplete = false;
            }
            syncCardsAndLinesVisibility(false);
          }
        },
      },
      defaults: { ease: 'power2.out' },
      onComplete: function () {
        scrollAnimationComplete = true;
        syncCardsAndLinesVisibility(true);
        if (section.getBoundingClientRect().top < window.innerHeight * 0.5) {
          startAutoCycle();
        }
      },
    });

    // Mockup entrance and downward movement
    revealTimeline.to(dock, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5 }, 0);
    if (!isMobileStage()) {
      revealTimeline.to(dock, { y: 60, duration: 0.8 }, 0.5);
    }

    // Header text reveals as the mockup settles into the Qore stage
    if (kickerEl) {
      revealTimeline.to(kickerEl, { autoAlpha: 1, y: 0, duration: 0.35 }, 0.5);
    }
    if (titleEl) {
      revealTimeline.to(titleEl, { autoAlpha: 1, y: 0, duration: 0.45 }, 0.6);
    }
    if (copyEl) {
      revealTimeline.to(copyEl, { autoAlpha: 1, y: 0, duration: 0.45 }, 0.72);
    }

    gsap.to('.lp-qore-glow', {
      scale: 1.12,
      opacity: 0.88,
      duration: 2.2,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    });

    const resizeObserver = new ResizeObserver(() => {
      window.requestAnimationFrame(layoutConnectors);
    });
    resizeObserver.observe(section);
    popups.forEach((popup) => resizeObserver.observe(popup));
    buttons.forEach((btn) => resizeObserver.observe(btn));

    window.addEventListener('resize', layoutConnectors);
    window.addEventListener('resize', setupMobilePopupObserver);
    ScrollTrigger.addEventListener('refresh', layoutConnectors);
    setupMobilePopupObserver();

    window.requestAnimationFrame(() => {
      setTimeout(layoutConnectors, 100);
    });
  }

  function initLocomotiveBridge(section, ScrollTrigger) {
    if (typeof window.LocomotiveScroll === 'undefined') return;

    const scrollContainer = document.querySelector('[data-scroll-container]');
    if (!scrollContainer) return;

    try {
      const loco = new window.LocomotiveScroll({
        el: scrollContainer,
        smooth: true,
        multiplier: 0.9,
        smartphone: { smooth: false },
        tablet: { smooth: false },
      });

      loco.on('scroll', ScrollTrigger.update);

      ScrollTrigger.scrollerProxy(scrollContainer, {
        scrollTop(value) {
          if (arguments.length) {
            loco.scrollTo(value, { duration: 0, disableLerp: true });
          }
          return loco.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
          return {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: window.innerHeight,
          };
        },
        pinType: scrollContainer.style.transform ? 'transform' : 'fixed',
      });

      ScrollTrigger.addEventListener('refresh', function () {
        loco.update();
      });

      ScrollTrigger.defaults({ scroller: scrollContainer });
      ScrollTrigger.refresh();

      section.dataset.qoreLoco = 'enabled';
    } catch (err) {
      section.dataset.qoreLoco = 'fallback';
    }
  }

  document.addEventListener('DOMContentLoaded', initQoreStage);
})();
