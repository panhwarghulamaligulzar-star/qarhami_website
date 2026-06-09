# Third-Party Libraries — TrackPro GPS Solutions

All third-party libraries are loaded from **public CDNs** — no local copies are committed to the repository.

For production deployment, consider self-hosting these files for improved performance, reliability, and Content Security Policy compliance.

---

## Library List

### GSAP (GreenSock Animation Platform) 3.12.5
- **Purpose**: Hero entrance animations, scroll-triggered reveals, counter animations
- **Pages**: All pages
- **CDN (core)**:  
  `https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js`
- **CDN (ScrollTrigger plugin)**:  
  `https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js`
- **Offline download**: https://gsap.com/docs/v3/Installation/

---

### AOS — Animate On Scroll 2.3.4
- **Purpose**: Fade-up / fade-in animations triggered on scroll
- **Pages**: All pages
- **CDN (JS)**:  
  `https://unpkg.com/aos@2.3.4/dist/aos.min.js`
- **CDN (CSS)**:  
  `https://unpkg.com/aos@2.3.4/dist/aos.css`
- **Offline download**: https://michalsnik.github.io/aos/

---

### Swiper 11
- **Purpose**: Testimonials carousel (index), portfolio slider, logos ticker, team slider
- **Pages**: `index.html`, `portfolio.html`
- **CDN (JS)**:  
  `https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js`
- **CDN (CSS)**:  
  `https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css`
- **Offline download**: https://swiperjs.com/get-started

---

### Leaflet.js 1.9.4
- **Purpose**: Interactive dark-theme map on the Contact page
- **Pages**: `contact.html` only
- **CDN (JS)** — ⚠️ load WITHOUT `defer`:  
  `https://unpkg.com/leaflet@1.9.4/dist/leaflet.js`
- **CDN (CSS)** — load in `<head>`:  
  `https://unpkg.com/leaflet@1.9.4/dist/leaflet.css`
- **Map tiles**: CartoDB Dark Matter via:  
  `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png`
- **Offline download**: https://leafletjs.com/download.html

---

## Self-Hosting Instructions

1. Download each library's minified JS and CSS from the URLs above.
2. Place files in this `libs/` folder:
   ```
   libs/
     gsap/          gsap.min.js, ScrollTrigger.min.js
     aos/           aos.min.js, aos.css
     swiper/        swiper-bundle.min.js, swiper-bundle.min.css
     leaflet/       leaflet.js, leaflet.css, images/ (marker icons)
   ```
3. Update all `<link>` and `<script>` `src` attributes in HTML files to point to `../libs/...` (relative path from each HTML page).

---

## Subresource Integrity (SRI)

For added security when using CDNs, add `integrity` and `crossorigin` attributes:

```html
<!-- Example SRI for AOS CSS -->
<link rel="stylesheet"
      href="https://unpkg.com/aos@2.3.4/dist/aos.css"
      integrity="sha384-..."
      crossorigin="anonymous">
```

Generate SRI hashes at: https://www.srihash.org/
