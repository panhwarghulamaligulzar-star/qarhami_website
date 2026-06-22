(function () {
  'use strict';

  const STEPS = [
    {
      index: '01',
      title: 'Automatic Turo Trip Integration',
      body: 'Trip start times, end times, and reservation changes sync automatically so your vehicles stay aligned with every active booking.',
      image: 'assets/images/turoIntegraction/t1.png'
    },
    {
      index: '02',
      title: 'Let Renters Locate, Lock, Unlock, and Honk',
      body: 'Give guests the exact controls they need from their phone, making pick-up easier and reducing support calls during handover.',
      image: 'assets/images/turoIntegraction/t2.png'
    },
    {
      index: '03',
      title: 'Total Mileage Tracking',
      body: 'Track miles driven across each trip with clean reporting, so overage checks, maintenance planning, and billing stay accurate.',
      image: 'assets/images/turoIntegraction/t3.png'
    },
    {
      index: '04',
      title: 'Automatic Shared Access Link Generation',
      body: 'Generate secure access links instantly for each booking, helping guests get in faster without manual message handling.',
      image: 'assets/images/turoIntegraction/t4.png'
    },
    {
      index: '05',
      title: 'Extensions and Cancellations Sync Automatically',
      body: 'When a trip changes, your fleet workflow updates with it so you can avoid timing mistakes, missed returns, and manual corrections.',
      image: 'assets/images/turoIntegraction/t5.png'
    },
    {
      index: '06',
      title: 'Late Return Alerts',
      body: 'Receive timely alerts when a guest is running late, giving you more time to coordinate the next booking or take action.',
      image: 'assets/images/turoIntegraction/t6.png'
    },
    {
      index: '07',
      title: 'Trip-Specific Tracking History',
      body: 'Review route history for each individual Turo trip so disputes, incident checks, and trip audits are easier to resolve.',
      image: 'assets/images/turoIntegraction/t7.png'
    },
    {
      index: '08',
      title: 'Toll Reports',
      body: 'See toll activity in a clear format that helps you recover charges quickly and keep post-trip reconciliation simple.',
      image: 'assets/images/turoIntegraction/t8.png'
    }
  ];

  function buildCard(step, active) {
    return [
      '<article class="lp-int-card' + (active ? ' is-active' : '') + '" data-step="' + step.index + '">',
      '<span class="lp-int-num">Point ' + step.index + '</span>',
      '<h3>' + step.title + '</h3>',
      '<p>' + step.body + '</p>',
      '</article>'
    ].join('');
  }

  function buildPhoneShots() {
    return STEPS.map(function (step, index) {
      return [
        '<img class="lp-int-shot' + (index === 0 ? ' is-active' : '') + '"',
        ' src="' + step.image + '"',
        ' alt="' + step.title + ' mobile screen preview"',
        ' loading="lazy"',
        ' data-step-shot="' + step.index + '">'
      ].join('');
    }).join('');
  }

  function renderSection(section) {
    section.innerHTML = [
      '<div class="lp-int-track" data-integration-story>',
      '<div class="lp-int-panel">',
      '<div class="lp-hero-bg-mark lp-integration-bg-mark" aria-hidden="true">',
      '<img src="assets/images/Group.png" alt="" loading="lazy" />',
      '</div>',
      '<div class="lp-int-grid">',
      '<div class="lp-int-copy-col">',
      '<div class="lp-int-heading">',
      '<span class="lp-feature-label">Turo Integration &amp; Automation</span>',
      '<h2 id="ti-title">One workflow that keeps every trip moving.</h2>',
      '<p class="lp-feature-desc">As you scroll, each feature appears one by one while the mobile mockup stays pinned and switches to the matching app screen in sequence.</p>',
      '</div>',
      '<div class="lp-int-cards" data-int-cards>',
      STEPS.map(function (step, index) { return buildCard(step, index === 0); }).join(''),
      '</div>',
      '</div>',
      '<div class="lp-int-phone-col">',
      '<div class="lp-int-phone-wrap" data-int-phone-wrap>',
      '<div class="lp-int-phone-aura" aria-hidden="true"></div>',
      '<div class="lp-int-device-frame" aria-hidden="true">',
      '<div class="lp-int-device-glow"></div>',
      '<div class="lp-int-device-shell">',
      '<div class="lp-int-device-speaker"></div>',
      '<div class="lp-int-device-screen">',
      '<div class="lp-int-device-shots">',
      buildPhoneShots(),
      '</div>',
      '</div>',
      '</div>',
      '<div class="lp-int-device-shadow"></div>',
      '</div>',
      '</div>',
      '</div>',
      '</div>',
      '</div>'
    ].join('');
  }

  function setStepState(cards, dots, shots, activeIndex) {
    cards.forEach(function (card, index) {
      card.classList.toggle('is-active', index === activeIndex);
      card.classList.toggle('is-past', index < activeIndex);
    });

    dots.forEach(function (dot, index) {
      dot.classList.toggle('is-active', index === activeIndex);
    });

    shots.forEach(function (shot, index) {
      shot.classList.toggle('is-active', index === activeIndex);
      shot.classList.toggle('is-past', index < activeIndex);
    });
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function initDesktopAnimation(section) {
    const panel = section.querySelector('.lp-int-panel');
    const phoneWrap = section.querySelector('[data-int-phone-wrap]');
    const bgMark = section.querySelector('.lp-integration-bg-mark');
    const bgMarkGraphic = bgMark ? bgMark.querySelector('img, svg') : null;
    const cards = Array.from(section.querySelectorAll('.lp-int-card'));
    const dots = Array.from(section.querySelectorAll('.lp-int-dot'));
    const shots = Array.from(section.querySelectorAll('.lp-int-shot'));

    if (!panel || !phoneWrap || !cards.length || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      return false;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    gsap.set(phoneWrap, { yPercent: 0, y: 0, force3D: true });
    if (bgMarkGraphic) {
      gsap.set(bgMarkGraphic, { rotation: 0, transformOrigin: '50% 50%' });
    }
    gsap.set(cards, { autoAlpha: 0, y: 52 });
    gsap.set(cards[0], { autoAlpha: 1, y: 0 });
    setStepState(cards, dots, shots, 0);

    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: function () {
          return '+=' + Math.max(window.innerHeight * (STEPS.length * 0.92), 3600);
        },
        pin: section,
        scrub: 1,
        anticipatePin: 0,
        invalidateOnRefresh: true,
        onUpdate: function (self) {
          const activeIndex = Math.min(
            STEPS.length - 1,
            Math.max(0, Math.floor(self.progress * STEPS.length))
          );
          setStepState(cards, dots, shots, activeIndex);
        }
      }
    });

    if (bgMarkGraphic) {
      timeline.to(bgMarkGraphic, { rotation: 360, duration: STEPS.length, ease: 'none' }, 0);
    }

    STEPS.forEach(function (_, index) {
      const position = index;
      const card = cards[index];

      if (index === 0) {
        timeline.to(card, { y: -46, autoAlpha: 0, duration: 0.42 }, position + 0.58);
        return;
      }

      timeline.call(function () {
        setStepState(cards, dots, shots, index);
      }, null, position - 0.02);

      timeline.fromTo(
        card,
        { autoAlpha: 0, y: 52 },
        { autoAlpha: 1, y: 0, duration: 0.34 },
        position
      );

      if (index < STEPS.length - 1) {
        timeline.to(card, { autoAlpha: 0, y: -46, duration: 0.42 }, position + 0.58);
      }
    });

    timeline.call(function () {
      setStepState(cards, dots, shots, STEPS.length - 1);
    }, null, STEPS.length - 0.02);

    ScrollTrigger.refresh();
    return true;
  }

  function initFallback(section) {
    const cards = Array.from(section.querySelectorAll('.lp-int-card'));
    const dots = Array.from(section.querySelectorAll('.lp-int-dot'));
    const shots = Array.from(section.querySelectorAll('.lp-int-shot'));
    section.classList.add('is-static');
    setStepState(cards, dots, shots, 0);

    if (typeof window.IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      let nextIndex = -1;
      let bestRatio = 0;

      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const index = cards.indexOf(entry.target);
        if (index === -1) return;
        if (entry.intersectionRatio >= bestRatio) {
          bestRatio = entry.intersectionRatio;
          nextIndex = index;
        }
      });

      if (nextIndex >= 0) {
        setStepState(cards, dots, shots, nextIndex);
      }
    }, {
      threshold: [0.35, 0.55, 0.75],
      rootMargin: '-12% 0px -12% 0px'
    });

    cards.forEach(function (card) {
      observer.observe(card);
    });
  }

  function initMobileAnimation(section) {
    const track = section.querySelector('.lp-int-track');
    const cards = Array.from(section.querySelectorAll('.lp-int-card'));
    const dots = Array.from(section.querySelectorAll('.lp-int-dot'));
    const shots = Array.from(section.querySelectorAll('.lp-int-shot'));

    if (!track || !cards.length) {
      return;
    }

    section.classList.add('is-mobile-story');
    setStepState(cards, dots, shots, 0);

    function updateTrackHeight() {
      const minHeight = Math.max(window.innerHeight * (STEPS.length * 0.72), 3200);
      track.style.minHeight = Math.round(minHeight) + 'px';
    }

    function updateActiveStep() {
      const rect = track.getBoundingClientRect();
      const scrollSpan = Math.max(track.offsetHeight - window.innerHeight, 1);
      const traveled = clamp(-rect.top, 0, scrollSpan);
      const progress = clamp(traveled / scrollSpan, 0, 0.9999);
      const activeIndex = Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length));
      setStepState(cards, dots, shots, activeIndex);
    }

    updateTrackHeight();
    updateActiveStep();

    window.addEventListener('scroll', updateActiveStep, { passive: true });
    window.addEventListener('resize', function () {
      updateTrackHeight();
      updateActiveStep();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    const section = document.getElementById('integration');
    if (!section) return;

    renderSection(section);

    if (window.innerWidth <= 768) {
      initMobileAnimation(section);
      return;
    }

    if (window.innerWidth <= 1024 || !initDesktopAnimation(section)) {
      initFallback(section);
    }
  });
})();
