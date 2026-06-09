/**
 * ============================================================
 * index page logic extracted from inline <script> in index.html
 * File: js/index.js
 * Purpose:
 *  - FAQ accordion
 *  - Merge panels timeline (installation/support)
 *  - scroll-to-top button
 *  - footer year
 *  - AOS init
 *  - Hero marker animations (desktop/tablet + mobile)
 *  - "More" dropdown toggle accessibility
 * ============================================================
 */

(function () {
  'use strict';

  const onReady = (fn) => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  };

  onReady(function initIndexPage() {
    /**
     * ------------------------------------------------------------
     * Merge panels (installation + support)
     * ------------------------------------------------------------
     */
    const mergeTrack = document.getElementById('mergePanelsTrack');
    const mergeInstall = document.getElementById('mergePanelInstall');
    const mergeSupport = document.getElementById('mergePanelSupport');

    if (mergeTrack && mergeInstall && mergeSupport) {
      const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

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

      const setPanelOffset = (panel, progress) => {
        const travel = 112 - (clamp(progress, 0, 1) * 112);
        panel.style.setProperty('--merge-panel-y', `${travel}%`);
      };

      const renderMergePanels = () => {
        const sectionTop = mergeTrack.getBoundingClientRect().top + window.scrollY;
        const sectionHeight = mergeTrack.offsetHeight;
        const scrollDistance = Math.max(sectionHeight - window.innerHeight, 1);

        const current = clamp(window.scrollY - sectionTop, 0, scrollDistance);
        const progress = clamp(current / scrollDistance, 0, 1);

        const installProgress = clamp(progress / 0.5, 0, 1);
        const supportProgress = clamp((progress - 0.5) / 0.5, 0, 1);

        setPanelOffset(mergeInstall, installProgress);
        setPanelOffset(mergeSupport, supportProgress);

        if (supportProgress > 0) {
          setMergeState(1);
        } else if (installProgress > 0) {
          setMergeState(0);
        } else {
          setMergeState(-1);
        }
      };

      const scheduleMergePanels = () => window.requestAnimationFrame(renderMergePanels);

      renderMergePanels();
      window.addEventListener('scroll', scheduleMergePanels, { passive: true });
      window.addEventListener('resize', scheduleMergePanels);
    }

    /**
     * ------------------------------------------------------------
     * FAQ Accordion
     * ------------------------------------------------------------
     */
    document.querySelectorAll('.lp-faq-question').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const item = this.closest('.lp-faq-item');
        if (!item) return;

        const isOpen = item.classList.contains('open');

        // Close all
        document.querySelectorAll('.lp-faq-item').forEach(function (i) {
          i.classList.remove('open');
          const q = i.querySelector('.lp-faq-question');
          if (q) q.setAttribute('aria-expanded', 'false');
        });

        // Open clicked (unless it was already open)
        if (!isOpen) {
          item.classList.add('open');
          this.setAttribute('aria-expanded', 'true');
        }
      });
    });

    /**
     * ------------------------------------------------------------
     * Scroll-to-top button
     * ------------------------------------------------------------
     */
    const scrollBtn = document.getElementById('scrollTop');
    if (scrollBtn) {
      window.addEventListener('scroll', function () {
        scrollBtn.classList.toggle('visible', window.scrollY > 400);
      });

      scrollBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /**
     * ------------------------------------------------------------
     * Footer year
     * ------------------------------------------------------------
     */
    const yr = document.getElementById('footer-year');
    if (yr) yr.textContent = new Date().getFullYear();

    /**
     * ------------------------------------------------------------
     * AOS init
     * ------------------------------------------------------------
     */
    if (typeof AOS !== 'undefined') {
      AOS.init({ once: true, duration: 700, offset: 80 });
    }

    /**
     * ------------------------------------------------------------
     * Hero dashboard marker animation (desktop/tablet)
     * ------------------------------------------------------------
     */
    const dashboardMarkers = [
      document.querySelector('.lp-tablet-map-marker-1'),
      document.querySelector('.lp-tablet-map-marker-2'),
      document.querySelector('.lp-tablet-map-marker-3'),
      document.querySelector('.lp-tablet-map-marker-4')
    ].filter(Boolean);

    if (dashboardMarkers.length === 4) {
      const blueMarker = 'assets/icons/sub-marker-2.png';
      const greenMarker = 'assets/icons/sub-marker-3.png';

      const pairSwitchMs = 6500;
      const segmentMs = 3200;
      const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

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
          track: markerTracks[idx],
          pointIndex: 0,
          progress: 0,
          moving: idx < 2
        }))
        .filter((state) => state.pinEl);

      const setMarkerPosition = (state, x, y) => {
        const isMobileViewport = window.innerWidth <= 768;
        const clampedX = clamp(x, isMobileViewport ? 18 : 16, isMobileViewport ? 82 : 84);
        const clampedY = clamp(y, isMobileViewport ? 22 : 24, isMobileViewport ? 60 : 54);

        state.el.style.left = clampedX + '%';
        state.el.style.top = clampedY + '%';
      };

      const updateMarkerStateStyle = (state) => {
        state.pinEl.src = state.moving ? greenMarker : blueMarker;
        state.el.classList.toggle('is-moving', state.moving);
      };

      markersState.forEach((state) => {
        setMarkerPosition(state, state.track[0][0], state.track[0][1]);
        updateMarkerStateStyle(state);
      });

      let activePair = 0;
      setInterval(function () {
        activePair = activePair === 0 ? 1 : 0;
        markersState.forEach((state, idx) => {
          state.moving = activePair === 0 ? idx < 2 : idx >= 2;
          updateMarkerStateStyle(state);
        });
      }, pairSwitchMs);

      let lastTs = performance.now();
      const animateMarkers = (ts) => {
        const dt = ts - lastTs;
        lastTs = ts;

        markersState.forEach((state) => {
          if (!state.moving) return;

          state.progress += dt / segmentMs;

          if (state.progress >= 1) {
            state.progress -= 1;
            state.pointIndex = (state.pointIndex + 1) % state.track.length;
          }

          const current = state.track[state.pointIndex];
          const next = state.track[(state.pointIndex + 1) % state.track.length];

          const x = current[0] + (next[0] - current[0]) * state.progress;
          const y = current[1] + (next[1] - current[1]) * state.progress;

          setMarkerPosition(state, x, y);
        });

        requestAnimationFrame(animateMarkers);
      };

      requestAnimationFrame(animateMarkers);
    }

    /**
     * ------------------------------------------------------------
     * Mobile mockup marker animation (one moving vehicle)
     * ------------------------------------------------------------
     */
    const mobileMarker = document.querySelector('.lp-mobile-map-marker-1');
    if (mobileMarker) {
      const mobileBlueMarker = 'assets/icons/sub-marker-2.png';
      const mobileGreenMarker = 'assets/icons/sub-marker-3.png';

      const mobileClamp = (value, min, max) => Math.max(min, Math.min(max, value));
      const mobileTrack = [[38, 34], [52, 28], [66, 40], [58, 56], [42, 48]];

      const mobileState = {
        el: mobileMarker,
        pinEl: mobileMarker.querySelector('.lp-mobile-marker-pin'),
        pointIndex: 0,
        progress: 0,
        moving: true,
        phaseElapsed: 0
      };

      const mobileSegmentMs = 3600;
      const mobileMoveMs = 5200;
      const mobilePauseMs = 2200;

      const setMobileMarkerPosition = (x, y) => {
        const isMobileViewport = window.innerWidth <= 768;
        mobileState.el.style.left =
          mobileClamp(x, isMobileViewport ? 18 : 24, isMobileViewport ? 82 : 76) + '%';
        mobileState.el.style.top =
          mobileClamp(y, isMobileViewport ? 18 : 26, isMobileViewport ? 68 : 54) + '%';
      };

      const updateMobileMarkerState = () => {
        mobileState.el.classList.toggle('is-moving', mobileState.moving);
        if (mobileState.pinEl) {
          mobileState.pinEl.src = mobileState.moving ? mobileGreenMarker : mobileBlueMarker;
        }
      };

      setMobileMarkerPosition(mobileTrack[0][0], mobileTrack[0][1]);
      updateMobileMarkerState();

      let mobileLastTs = performance.now();
      const animateMobileMarker = (ts) => {
        const dt = ts - mobileLastTs;
        mobileLastTs = ts;

        mobileState.phaseElapsed += dt;

        if (mobileState.moving) {
          mobileState.progress += dt / mobileSegmentMs;

          if (mobileState.progress >= 1) {
            mobileState.progress -= 1;
            mobileState.pointIndex = (mobileState.pointIndex + 1) % mobileTrack.length;
          }

          const current = mobileTrack[mobileState.pointIndex];
          const next = mobileTrack[(mobileState.pointIndex + 1) % mobileTrack.length];

          const x = current[0] + (next[0] - current[0]) * mobileState.progress;
          const y = current[1] + (next[1] - current[1]) * mobileState.progress;

          setMobileMarkerPosition(x, y);

          if (mobileState.phaseElapsed >= mobileMoveMs) {
            mobileState.moving = false;
            mobileState.phaseElapsed = 0;
            updateMobileMarkerState();
          }
        } else if (mobileState.phaseElapsed >= mobilePauseMs) {
          mobileState.moving = true;
          mobileState.phaseElapsed = 0;
          updateMobileMarkerState();
        }

        requestAnimationFrame(animateMobileMarker);
      };

      requestAnimationFrame(animateMobileMarker);
    }

    /**
     * ------------------------------------------------------------
     * "More" dropdown toggle logic (from existing markup)
     * ------------------------------------------------------------
     */
    const moreItem = document.querySelector('.nav-item-more');
    const moreBtn = moreItem && moreItem.querySelector('.nav-more-btn');

    if (moreBtn && moreItem) {
      moreBtn.addEventListener('click', function () {
        const open = moreItem.classList.toggle('open');
        moreBtn.setAttribute('aria-expanded', open);
      });

      document.addEventListener('click', function (e) {
        if (!moreItem.contains(e.target)) {
          moreItem.classList.remove('open');
          moreBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });
})();
