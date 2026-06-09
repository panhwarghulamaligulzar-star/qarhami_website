# TrackPro GPS Solutions — Website

> **"Track Smarter. Move Faster. Stay Ahead."**  
> A professional, fully static GPS tracking software marketing website built with pure HTML, CSS, and JavaScript (no build tools required).

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [File & Folder Structure](#file--folder-structure)
3. [Tech Stack](#tech-stack)
4. [CSS Load Order](#css-load-order)
5. [JavaScript Load Order](#javascript-load-order)
6. [Color Palette](#color-palette)
7. [Typography](#typography)
8. [CDN Dependencies](#cdn-dependencies)
9. [Setup & Running Locally](#setup--running-locally)
10. [Browser Support](#browser-support)
11. [SEO Notes](#seo-notes)
12. [Performance Notes](#performance-notes)
13. [Assets Required](#assets-required)

---

## Project Overview

TrackPro GPS is a fictional GPS fleet tracking software company website with 7 pages:

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero with canvas particles + typewriter, features, stats, testimonials |
| About | `about.html` | Mission, values, company timeline, team |
| Services | `services.html` | 6 detailed service sections with metric bars |
| Pricing | `pricing.html` | 3-tier pricing, toggle, comparison table, FAQ |
| Case Studies | `portfolio.html` | Industry filter, Swiper slider, ROI stats |
| Blog | `blog.html` | Featured post, article grid, sidebar, pagination |
| Contact | `contact.html` | Leaflet map, contact form, office info |

---

## File & Folder Structure

```
gps-tracking-website/
│
├── index.html            # Home page
├── about.html            # About Us
├── services.html         # Services / Solutions
├── pricing.html          # Pricing Plans
├── portfolio.html        # Case Studies
├── blog.html             # Blog Listing
├── contact.html          # Contact + Map
│
├── css/
│   ├── variables.css     # Design tokens (load order #1)
│   ├── style.css         # Reset + global utilities (#2)
│   ├── navbar.css        # Navigation (#3)
│   ├── hero.css          # Home hero section (#4)
│   ├── services.css      # Service cards + layouts (#5)
│   ├── pricing.css       # Pricing cards + table (#6)
│   ├── footer.css        # Site footer (#7)
│   ├── animations.css    # Keyframes + AOS overrides (#8)
│   └── responsive.css    # Media queries — LAST (#9)
│
├── js/
│   ├── main.js           # Master init (preloader, AOS, utils)
│   ├── navbar.js         # Scroll behaviour + mobile menu
│   ├── animations.js     # GSAP ScrollTrigger animations
│   ├── particles.js      # Canvas particle network (index.html)
│   ├── typed.js          # Typewriter effect (index.html)
│   ├── counter.js        # Animated number counters
│   ├── slider.js         # Swiper carousel instances
│   ├── map.js            # Leaflet.js map (contact.html)
│   └── form.js           # Contact + newsletter form validation
│
├── assets/
│   ├── images/
│   │   ├── logo.png          # Brand logo (180×60 px recommended)
│   │   ├── favicon.ico       # Browser tab icon (32×32)
│   │   └── og-image.jpg      # Open Graph share image (1200×630)
│   ├── icons/
│   │   └── README.md         # Icons are inline SVG inside HTML
│   └── fonts/
│       └── README.md         # Fonts loaded via Google Fonts CDN
│
├── components/
│   ├── navbar.html           # Navbar HTML snippet
│   ├── footer.html           # Footer HTML snippet
│   ├── hero.html             # Hero section snippet (index only)
│   ├── services-card.html    # Single service card example
│   ├── pricing-card.html     # All 3 pricing cards
│   └── testimonial-card.html # Swiper testimonials wrapper
│
├── seo/
│   ├── sitemap.xml           # XML sitemap (7 pages)
│   ├── robots.txt            # Crawler directives
│   └── schema.json           # Combined JSON-LD schemas
│
└── libs/
    └── README.md             # CDN URLs + offline download notes
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic, ARIA) |
| Styling | CSS3 (custom properties, grid, flexbox, keyframes) |
| Scripting | Vanilla JavaScript ES6+ (no frameworks) |
| Animation | GSAP 3.12.5 + ScrollTrigger, AOS 2.3.4, CSS keyframes |
| Carousels | Swiper 11 |
| Maps | Leaflet.js 1.9.4 |
| Fonts | Google Fonts (Inter + Poppins) |
| Icons | Inline SVG (no icon font dependency) |

---

## CSS Load Order

Every HTML page loads CSS in this exact order (add to `<head>`):

```html
<link rel="stylesheet" href="css/variables.css">   <!-- 1: tokens -->
<link rel="stylesheet" href="css/style.css">        <!-- 2: reset + globals -->
<link rel="stylesheet" href="css/navbar.css">       <!-- 3: navigation -->
<!-- Page-specific (pick one): -->
<link rel="stylesheet" href="css/hero.css">         <!-- 4a: index.html only -->
<link rel="stylesheet" href="css/services.css">     <!-- 4b: services.html only -->
<link rel="stylesheet" href="css/pricing.css">      <!-- 4c: pricing.html only -->
<!-- Always: -->
<link rel="stylesheet" href="css/footer.css">       <!-- 7 -->
<link rel="stylesheet" href="css/animations.css">   <!-- 8 -->
<link rel="stylesheet" href="css/responsive.css">   <!-- 9: MUST BE LAST -->
```

> ⚠️ `responsive.css` **must always be last** — it overrides everything at each breakpoint.

---

## JavaScript Load Order

All JS is loaded at the bottom of `<body>` with the `defer` attribute:

```html
<!-- CDN libraries (always) -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js" defer></script>
<script src="https://unpkg.com/aos@2.3.4/dist/aos.min.js" defer></script>

<!-- Page-specific CDN libraries -->
<!-- Swiper (portfolio, index testimonials, blog) -->
<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" defer></script>

<!-- Leaflet (contact.html only — NO defer, must load synchronously) -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

<!-- Site JS files (always) -->
<script src="js/navbar.js" defer></script>
<script src="js/animations.js" defer></script>
<!-- Page-specific JS -->
<script src="js/particles.js" defer></script>  <!-- index.html only -->
<script src="js/typed.js" defer></script>      <!-- index.html only -->
<script src="js/counter.js" defer></script>    <!-- pages with stats -->
<script src="js/slider.js" defer></script>     <!-- pages with Swiper -->
<script src="js/form.js" defer></script>       <!-- contact + pricing -->
<script src="js/map.js" defer></script>        <!-- contact.html only -->
<!-- Always last: -->
<script src="js/main.js" defer></script>
```

---

## Color Palette

| Name | CSS Variable | Hex | Use |
|------|-------------|-----|-----|
| Primary | `--color-primary` | `#0066FF` | Buttons, links, accents |
| Secondary | `--color-secondary` | `#00C896` | Success, highlights |
| Accent | `--color-accent` | `#FF6B35` | CTAs, badges |
| Dark BG | `--color-bg-dark` | `#0A0E1A` | Hero, footer |
| Dark BG 2 | `--color-bg-dark-2` | `#0F1629` | Cards (dark) |
| Dark BG 3 | `--color-bg-dark-3` | `#161D35` | Contact info |
| Text Primary | `--color-text-primary` | `#1A1F36` | Body text |
| Text Secondary | `--color-text-secondary` | `#4A5568` | Descriptions |
| Text Muted | `--color-text-muted` | `#718096` | Meta text |

---

## Typography

| Role | Font | CSS Variable |
|------|------|-------------|
| Headings | Poppins | `--font-heading` |
| Body | Inter | `--font-body` |
| Monospace | JetBrains Mono | `--font-mono` |

Loaded via Google Fonts CDN — no self-hosting required.

---

## CDN Dependencies

| Library | Version | CDN URL |
|---------|---------|---------|
| GSAP | 3.12.5 | `https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js` |
| GSAP ScrollTrigger | 3.12.5 | `https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js` |
| AOS | 2.3.4 | `https://unpkg.com/aos@2.3.4/dist/aos.min.js` |
| AOS CSS | 2.3.4 | `https://unpkg.com/aos@2.3.4/dist/aos.css` |
| Swiper | 11 | `https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js` |
| Swiper CSS | 11 | `https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css` |
| Leaflet | 1.9.4 | `https://unpkg.com/leaflet@1.9.4/dist/leaflet.js` |
| Leaflet CSS | 1.9.4 | `https://unpkg.com/leaflet@1.9.4/dist/leaflet.css` |
| Google Fonts | — | `https://fonts.googleapis.com/css2?family=Inter:wght@300..700&family=Poppins:wght@400..800&display=swap` |

For offline/production use, download each library from the URLs above and place in `libs/`.

---

## Setup & Running Locally

No build tool, no npm, no Node.js required.

```bash
# Option 1: Open directly in browser
# Double-click index.html — or right-click → Open with Chrome/Firefox

# Option 2: Use a simple local server (avoids CORS issues with map tiles)
# With Python 3:
python -m http.server 8080
# Then open: http://localhost:8080

# Option 3: VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

---

## Browser Support

| Browser | Min Version | Notes |
|---------|------------|-------|
| Chrome | 90+ | ✅ Full support |
| Firefox | 88+ | ✅ Full support |
| Safari | 14+ | ✅ Full support |
| Edge | 90+ | ✅ Full support |
| iOS Safari | 14+ | ✅ Full support |
| Android Chrome | 90+ | ✅ Full support |
| IE 11 | — | ❌ Not supported |

---

## SEO Notes

- Every page has unique `<title>`, `<meta name="description">`, and `<link rel="canonical">`.
- Open Graph (`og:*`) and Twitter Card meta tags on all pages.
- JSON-LD structured data: `SoftwareApplication` (index + pricing), `LocalBusiness` (contact), `Product` (pricing).
- Combined schema available in `seo/schema.json`.
- Sitemap: `seo/sitemap.xml` — submit at `https://www.trackprogps.com/sitemap.xml`.
- Robots: `seo/robots.txt` — deploy at `https://www.trackprogps.com/robots.txt`.

---

## Performance Notes

- All JS uses `defer` — no render blocking.
- `prefers-reduced-motion` respected: canvas hides and GSAP/AOS animations are disabled.
- Images should use `loading="lazy"` on all below-fold `<img>` elements.
- AOS is initialized with `once: true` to prevent re-animation.
- Swiper `autoplay.disableOnInteraction: false` keeps carousels smooth.
- Leaflet map has `scrollWheelZoom: false` until user clicks (prevents page scroll capture).
- Particle canvas pauses when tab is hidden via Page Visibility API.

---

## Assets Required

The following image files are referenced but not included (placeholder SVG exists in `assets/images/`):

| File | Dimensions | Purpose |
|------|-----------|---------|
| `assets/images/logo.png` | 180×60 px | Brand logo in navbar/footer |
| `assets/images/favicon.ico` | 32×32 px | Browser tab icon |
| `assets/images/og-image.jpg` | 1200×630 px | Social share preview |
| `assets/images/hero-bg.jpg` | 1920×1080 px | Optional hero background fallback |

Until real assets are ready, the logo uses a CSS-styled text fallback and the OG image link will return 404 (non-breaking).
