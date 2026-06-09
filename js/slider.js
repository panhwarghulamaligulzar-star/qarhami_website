/**
 * ============================================================
 * SWIPER SLIDER INITIALIZATION - TrackPro GPS Solutions
 *
 * File: js/slider.js
 * Purpose: Initializes Swiper.js carousels for:
 *   1. Testimonials slider (homepage & about page)
 *   2. Portfolio/case studies slider
 *   3. Client logos marquee
 *   4. Blog post slider (homepage featured)
 *
 * Requires: Swiper.js (loaded via CDN or libs/swiper/)
 * ============================================================
 */

'use strict';

(function () {

  /* ===== GUARD ===== */
  if (typeof Swiper === 'undefined') {
    console.warn('[slider.js] Swiper.js is not loaded.');
    return;
  }

  /* ===== 1. TESTIMONIALS SLIDER ===== */
  const testimonialsEl = document.querySelector('.testimonials-swiper');
  if (testimonialsEl) {
    new Swiper('.testimonials-swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      grabCursor: true,
      speed: 700,
      effect: 'slide',
      pagination: {
        el: '.testimonials-pagination',
        clickable: true,
        dynamicBullets: true,
      },
      navigation: {
        nextEl: '.testimonials-next',
        prevEl: '.testimonials-prev',
      },
      breakpoints: {
        640: {
          slidesPerView: 1,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 18,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 24,
        },
      },
      a11y: {
        prevSlideMessage: 'Previous testimonial',
        nextSlideMessage: 'Next testimonial',
      },
    });
  }

  /* ===== 2. PORTFOLIO SLIDER ===== */
  const portfolioEl = document.querySelector('.portfolio-swiper');
  if (portfolioEl) {
    new Swiper('.portfolio-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: {
        delay: 6000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      grabCursor: true,
      speed: 800,
      centeredSlides: true,
      pagination: {
        el: '.portfolio-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.portfolio-next',
        prevEl: '.portfolio-prev',
      },
      breakpoints: {
        768: {
          slidesPerView: 1.4,
          spaceBetween: 28,
        },
        1024: {
          slidesPerView: 2,
          spaceBetween: 32,
        },
        1280: {
          slidesPerView: 2.5,
          spaceBetween: 36,
        },
      },
    });
  }

  /* ===== 3. CLIENT LOGOS TICKER ===== */
  const logosEl = document.querySelector('.logos-swiper');
  if (logosEl) {
    new Swiper('.logos-swiper', {
      slidesPerView: 'auto',
      spaceBetween: 60,
      loop: true,
      speed: 4000,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
      },
      freeMode: true,
      allowTouchMove: false,
      centeredSlides: false,
    });
  }

  /* ===== 4. FEATURED BLOG SLIDER ===== */
  const blogEl = document.querySelector('.blog-featured-swiper');
  if (blogEl) {
    new Swiper('.blog-featured-swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: false,
      grabCursor: true,
      speed: 600,
      pagination: {
        el: '.blog-featured-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.blog-featured-next',
        prevEl: '.blog-featured-prev',
      },
      breakpoints: {
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });
  }

  /* ===== 5. TEAM SLIDER (About page) ===== */
  const teamEl = document.querySelector('.team-swiper');
  if (teamEl) {
    new Swiper('.team-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      grabCursor: true,
      speed: 700,
      pagination: {
        el: '.team-pagination',
        clickable: true,
      },
      breakpoints: {
        480: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
      },
    });
  }

})();
