# Qarhami Website — Developer Knowledge Base

> **Purpose:** Complete reference for every section of the website — how each section is built, what CSS classes to use, how to add new sections, and the full development workflow.
> **Updated:** 2026-05-13

---

## Table of Contents

1. [Project Structure](#1-project-structure)
2. [CSS Architecture](#2-css-architecture)
3. [Custom CSS Library Reference](#3-custom-css-library-reference)
4. [Section Development Workflow](#4-section-development-workflow)
5. [Section Catalogue](#5-section-catalogue)
   - [5.1 Navbar / Header](#51-navbar--header)
   - [5.2 Hero Section](#52-hero-section)
   - [5.3 One-Device Banner](#53-one-device-banner)
   - [5.4 Feature Sections](#54-feature-sections)
   - [5.5 Secure Section](#55-secure-section)
   - [5.6 Maintenance Section](#56-maintenance-section)
   - [5.7 Meet the Founder](#57-meet-the-founder)
   - [5.8 Testimonials](#58-testimonials)
   - [5.9 How It Works (Video Grid)](#59-how-it-works-video-grid)
   - [5.10 FAQ Accordion](#510-faq-accordion)
   - [5.11 Installation CTA Banner](#511-installation-cta-banner)
   - [5.12 Contact Section](#512-contact-section)
   - [5.13 24/7 Support Banner](#513-247-support-banner)
   - [5.14 Map Section](#514-map-section)
   - [5.15 Footer](#515-footer)
6. [Adding a New Section — Step-by-Step](#6-adding-a-new-section--step-by-step)
7. [Font System](#7-font-system)
8. [Color System](#8-color-system)
9. [Button Classes Cheat Sheet](#9-button-classes-cheat-sheet)
10. [SEO Checklist](#10-seo-checklist)

---

## 1. Project Structure

```
qarhami-website/
├── index.html           ← Main landing page
├── about.html
├── blog.html
├── contact.html
├── portfolio.html
├── pricing.html
├── services.html
│
├── css/
│   ├── variables.css    ← ALL design tokens (colors, spacing, z-index, breakpoints)
│   ├── style.css        ← Global resets and base styles
│   ├── library.css      ← ★ Custom CSS library — all reusable utility classes
│   ├── navbar.css       ← Sticky navbar base styles
│   ├── hero.css         ← (legacy hero, overridden by landing.css)
│   ├── services.css
│   ├── pricing.css
│   ├── footer.css
│   ├── animations.css
│   ├── responsive.css
│   └── landing.css      ← Landing-page-specific overrides (loads LAST)
│
├── js/
│   ├── main.js
│   ├── navbar.js        ← Handles .scrolled class and hamburger toggle
│   ├── map.js           ← Leaflet map initialization
│   └── ...
│
├── assets/
│   ├── fonts/
│   │   ├── nexa/        ← Nexa-Heavy.woff2, Nexa-ExtraLight.woff2
│   │   └── Poppins/     ← Poppins-Regular/Medium/SemiBold/Light/Bold .woff2
│   └── images/
│       └── logo/
│           ├── logo.svg         ← ★ Main brand logo (SVG — best for SEO)
│           ├── Group.svg        ← Alternate logo
│           └── QarhamiPdfLogo.png
│
├── docs/
│   └── website-knowledge-base.md  ← This file
│
└── seo/
    ├── robots.txt
    ├── schema.json
    └── sitemap.xml
```

**CSS Load Order** (critical — never change):

```html
<link rel="stylesheet" href="css/variables.css">   <!-- 1. Tokens first -->
<link rel="stylesheet" href="css/style.css">        <!-- 2. Resets -->
<link rel="stylesheet" href="css/navbar.css">       <!-- 3. Base navbar -->
<link rel="stylesheet" href="css/hero.css">
<link rel="stylesheet" href="css/services.css">
<link rel="stylesheet" href="css/pricing.css">
<link rel="stylesheet" href="css/footer.css">
<link rel="stylesheet" href="css/library.css">      <!-- 4. Library utilities -->
<link rel="stylesheet" href="css/animations.css">
<link rel="stylesheet" href="css/responsive.css">
<link rel="stylesheet" href="css/landing.css">      <!-- 5. Page overrides LAST -->
```

---

## 2. CSS Architecture

### Design Tokens (`css/variables.css`)

All values that should never be hardcoded — colors, spacing, font sizes, z-index — live here as CSS custom properties.

```css
/* Example usage in any CSS file */
color: var(--indigo-500);          /* #5933E5 */
background: var(--mint-50);        /* light mint tint */
font-size: var(--fs-base);         /* 16px */
padding: var(--sp-6);              /* spacing unit */
```

### Custom CSS Library (`css/library.css`)

Self-contained utility classes. **Rule:** Any styling pattern used more than once must become a library class. Never duplicate CSS — define once, use everywhere.

### Landing Page Overrides (`css/landing.css`)

Section-specific styles. Loads last so it wins all specificity battles via cascade. Use `!important` sparingly and only here (never in library.css).

---

## 3. Custom CSS Library Reference

### Font Classes

| Class | Font | Weight | Use For |
|-------|------|--------|---------|
| `.font-nexa` | NexaHeavy | 900 | Display headings |
| `.font-nexa-light` | NexaExtraLight | 200 | Decorative large text |
| `.font-poppins` | Poppins | 500 | UI text (default) |
| `.font-poppins-regular` | Poppins | 400 | Body copy |
| `.font-poppins-semibold` | Poppins | 600 | Labels, captions |
| `.font-poppins-bold` | Poppins | 700 | Subheadings, CTAs |

### Heading Classes

```html
<h1 class="h1">64px NexaHeavy — Page title</h1>
<h2 class="h2">48px NexaHeavy — Section title</h2>
<h3 class="h3">36px NexaHeavy — Subsection title</h3>
<h4 class="h4">28px NexaHeavy — Card title</h4>
<h5 class="h5">20px NexaHeavy — Small heading</h5>
<h6 class="h6">18px NexaHeavy — Micro heading</h6>
```

### Paragraph Classes

```html
<p class="Paragraph-M">16px / 400 — Standard body copy</p>
<p class="paragraph-MD-M">16px / 500 — Medium-weight body</p>
<p class="paragraph-smb-M">16px / 600 — Semi-bold label</p>
<p class="paragraph-XL">20px / 400 — Large intro copy</p>
<p class="paragraph-L">14px / 400 — Caption / helper text</p>
<p class="Paragraph-SM">14px / 400 — Small helper text</p>
```

### Button Classes (complete list)

| Class | Shape | Style | Size | Use Case |
|-------|-------|-------|------|----------|
| `.btn-login` | Pill | Outlined indigo | 40px h | Navbar Login |
| `.btn-order-now` | Pill | Filled indigo | 40px h | Navbar Order Now |
| `.btn-large` | Pill | Filled indigo | 52px h, full-width | Primary CTA |
| `.btn-xs` | Pill | Filled indigo | 31px h × 125px | Small CTA |
| `.btn-sm-rectangle` | Rect 4px | Filled indigo | 41px h × 186px | Action button |
| `.btn-cancel` | Pill | Indigo tint bg | 52px h | Cancel / secondary |
| `.confirm-btn` | Pill | Bittersweet (red) | 52px h | Destructive confirm |
| `.close-btn1` | Pill | Outlined indigo | 31px h | Close/dismiss |
| `.collapse-button` | Pill | Outlined indigo | auto | Toggle/expand |
| `.btn-back` | Circle | Outlined indigo | 44px | Back navigation |
| `.btn-md` | Rect 8px | Outlined gray | 38px | Filter / segmented |
| `.btn-Chip` | Pill | Outlined gray | 34px | Tag filter |
| `.btn-circle` | Circle | Gray tint | 40px | Icon action |
| `.btn-sm` | Pill | Light gray bg | 52px | Icon standalone |

### Input Classes

```html
<input class="input-field"          placeholder="Active input" />
<input class="input-field-disabled" placeholder="Disabled"    disabled />
```

### Status Tags

```html
<span class="ignition-off-tag">Off</span>   <!-- Red border, light red bg -->
<span class="ignition-on-tag">On</span>     <!-- Green border, light green bg -->
<span class="active-status-tage">Active</span>
```

---

## 4. Section Development Workflow

### When you receive a screenshot / design mockup:

**Step 1 — Analyze the design**
- Identify every distinct horizontal section
- Note colors (match to CSS variable names)
- Note fonts (NexaHeavy for headings, Poppins for body)
- Note repeating patterns (cards, list items, badges)

**Step 2 — Check library.css first**
Before writing any new CSS, check whether a button, font, or layout class already exists.

```
Does it exist in library.css? → USE THE EXISTING CLASS
Does it NOT exist but will be reused? → ADD IT TO library.css
Is it one-off, section-specific? → ADD IT TO landing.css
```

**Step 3 — Write the HTML**
```html
<!-- Good: uses library classes -->
<a href="pricing.html" class="btn-order-now">Order Now</a>
<p class="paragraph-MD-M">Description text...</p>
<h2 class="h2">Section Title</h2>

<!-- Bad: inline styles or one-off classes -->
<a href="pricing.html" style="background:#5933e5;border-radius:40px;...">Order Now</a>
```

**Step 4 — Add section CSS to `landing.css`**
```css
/* ================================================================
   [SECTION NAME]
   ================================================================ */
.lp-section-name {
  /* Layout */
  padding: 80px 0;
  background: #f8f8ff;
  /* Get colors from variables: */
  border-left: 4px solid var(--indigo-500);
}
.lp-section-name-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}
```

**Step 5 — Responsive**
Add breakpoints at bottom of `landing.css`:
```css
@media (max-width: 1024px) {
  .lp-section-name-container { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  .lp-section-name { padding: 48px 0; }
}
```

**Step 6 — SEO**
- `<section>` must have `aria-labelledby` pointing to its heading
- Images need `alt`, `width`, `height`
- Headings must be in logical order (h1 → h2 → h3)

---

## 5. Section Catalogue

### 5.1 Navbar / Header

**File:** `index.html` — `<nav id="navbar">`  
**Styles:** `css/navbar.css` (base) + `css/landing.css` (white-theme overrides)  
**JS:** `js/navbar.js` (adds `.scrolled` class on scroll + hamburger toggle)

**Structure:**
```
nav#navbar
  └── .nav-container
       ├── a.nav-brand → img.nav-logo-img  (logo.svg)
       ├── ul.nav-menu
       │    ├── li.nav-item → a.nav-link (active)
       │    ├── li.nav-item → a.nav-link
       │    └── li.nav-item-more → .nav-more-btn + ul.nav-more-dropdown
       ├── .nav-cta
       │    ├── a.btn-login     (library.css)
       │    └── a.btn-order-now (library.css)
       └── button.hamburger
  └── nav.nav-mobile (mobile slide-out)
```

**Logo best practices:**
- Use `logo.svg` — SVG scales perfectly, never pixelates, improves Core Web Vitals
- Always provide `alt="Qarhami"` (brand name)
- Always set `width` and `height` attributes (prevents CLS)
- Use `loading="eager"` on above-fold images

**To change nav links:**
Edit the `<ul class="nav-menu">` in `index.html`. Also update `<nav class="nav-mobile">` to match.

**To add a dropdown:**
Use the pattern `.nav-item-more` > `.nav-more-btn` > `.nav-more-dropdown` already in use.

---

### 5.2 Hero Section

**HTML ID:** `#home`  
**CSS class:** `.lp-hero`  
**Background:** `#f8f8ff` (light indigo tint)  
**Layout:** 2-column CSS Grid (content left, device mockups right)

**Key classes used:**
- `.lp-hero-badge` — pill badge above H1
- `h1` — Poppins font, 48–56px
- `.lp-btn-primary` + `.lp-btn-outline` — CTA buttons (defined in landing.css)
- `.lp-hero-trust` — trust indicators row
- `.lp-device-card` — product device cards on right

**To update hero text:**
Edit the `<div class="lp-hero-content">` block in `index.html`.

---

### 5.3 One-Device Banner

**HTML ID:** `#features`  
**CSS class:** `.lp-one-device`  
**Background:** `#0d0d1a` (near-black dark)  
**Layout:** Centered header + 3-column `.lp-device-grid`

Each card uses `.lp-product-card` with:
- `.lp-product-visual` (SVG icon wrapper)
- `h3` heading
- `p` description
- `.lp-product-badge` (colored tag)

---

### 5.4 Feature Sections

**Pattern:** Reusable `.lp-feature-section` with `.lp-feature-container` grid.  
**Used for:** Turo Integration (#integration), Control (#control), Track (#track)

**Modifier:** Add `.reverse` to `.lp-feature-container` to flip layout (phone left, text right).

```html
<section class="lp-feature-section lp-bg-light" id="control">
  <div class="lp-feature-container reverse">
    <!-- phone mockup first in DOM (displays right because of .reverse) -->
    <!-- text content second -->
  </div>
</section>
```

**Feature list items:**
```html
<li class="lp-feature-item">
  <span class="lp-fi-dot indigo"></span>  <!-- color: indigo | mint | orange | red -->
  <div class="lp-feature-item-text">
    <h4>Feature Name</h4>
    <p>Description</p>
  </div>
</li>
```

---

### 5.5 Secure Section

**HTML ID:** `#secure`  
**CSS class:** `.lp-secure`  
**Background:** `#f8f8ff` (`lp-bg-light`)  
**Layout:** 2-column (text left, feature cards right)

Feature cards use `.lp-secure-feat` with `.lp-secure-feat-icon` (SVG in indigo circle).

---

### 5.6 Maintenance Section

**HTML ID:** `#maintenance`  
**CSS class:** `.lp-maintenance`  
**Background:** `linear-gradient(135deg, #0f3d30, #1a5c44)` (dark green)  
**Layout:** 2-column (content left, dual phone mockups right)  
**CTA button:** `.lp-btn-mint` (defined in landing.css — mint-colored variant)

---

### 5.7 Meet the Founder

**HTML ID:** `#about`  
**CSS class:** `.lp-founder`  
**Layout:** 2-column (SVG portrait left, bio + stats right)

**Stats:**
```html
<div class="lp-founder-stat">
  <span class="num">12K+</span>
  <span class="lbl">Vehicles Tracked</span>
</div>
```

**To add a real photo:**  
Replace the `<svg>` inside `.lp-founder-photo` with:
```html
<img src="assets/images/founder-photo.jpg" alt="Ahmad Al-Qarhami, CEO of Qarhami"
     width="400" height="500" loading="lazy">
```

---

### 5.8 Testimonials

**HTML ID:** `#testimonials`  
**CSS class:** `.lp-testimonials`  
**Background:** `#f8f8ff`  
**Layout:** 3-column `.lp-testimonials-grid`

Each testimonial uses `<article class="lp-testi-card">` with:
- `.lp-quote-mark` — decorative `"`
- `.lp-stars` — star rating display
- `.lp-testi-text` — quote body
- `.lp-testi-author` + `.lp-author-avatar` (initials fallback)

---

### 5.9 How It Works (Video Grid)

**HTML ID:** `#how-it-works`  
**CSS class:** `.lp-how-it-works`  
**Layout:** 3-column `.lp-videos-grid` (6 cards total)

Each card: `<article class="lp-video-card">` with:
- `.lp-video-thumb` — dark thumbnail with step number badge
- `.lp-play-btn` — play button overlay
- `.lp-video-info` — title and duration

**To wire up actual videos:**
```html
<button class="lp-play-btn" 
        onclick="window.open('https://youtu.be/VIDEO_ID', '_blank')"
        aria-label="Play: [video title]">
```

---

### 5.10 FAQ Accordion

**HTML ID:** `#faq`  
**CSS class:** `.lp-faq`  
**Layout:** 2-column (`.lp-faq-left` text + `.lp-faq-list` accordion)

**Accordion JavaScript** (in `index.html` inline script):
- Click `.lp-faq-question` → toggles `.open` on parent `.lp-faq-item`
- Open state: answer slides in, icon rotates 45° to form ×

**To add a new FAQ:**
```html
<div class="lp-faq-item" role="listitem">
  <button class="lp-faq-question" aria-expanded="false">
    Your question here
    <span class="lp-faq-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <path d="M12 5v14M5 12h14"/>
      </svg>
    </span>
  </button>
  <div class="lp-faq-answer"><p>Your answer here</p></div>
</div>
```

---

### 5.11 Installation CTA Banner

**CSS class:** `.lp-install-cta`  
**Background:** `linear-gradient(135deg, var(--indigo-600), var(--indigo-800))` (purple gradient)  
**CTA button:** `.lp-btn-gold` (defined in landing.css — gold/amber variant)

---

### 5.12 Contact Section

**HTML ID:** `#contact-us`  
**CSS class:** `.lp-contact`  
**Layout:** 2-column (cards left, visual right)

Contact cards use `<a class="lp-contact-card">` with `.lp-contact-card-icon` (SVG in indigo circle).

---

### 5.13 24/7 Support Banner

**CSS class:** `.lp-support`  
**Background:** `#0a0e1a` (dark navy)  
**Trust badge items:** `.lp-support-badge-item` with SVG check icons

---

### 5.14 Map Section

**HTML ID:** `#map-section`  
**CSS class:** `.lp-map-section`  
**Map element:** `<div id="map">` initialized by Leaflet.js

**JS:** `js/map.js` initializes the Leaflet map targeting `#map`.

To customize the map center:
```javascript
// js/map.js — change lat/lng to your location
const map = L.map('map').setView([34.0522, -118.2437], 10);
```

---

### 5.15 Footer

**CSS class:** `.lp-simple-footer`  
**Layout:** `.lp-footer-inner` — 4-column CSS Grid (brand + 3 link columns)

**Columns:** Brand/tagline/socials | Product links | Company links | Support links

**Auto-updating year:**
```javascript
document.getElementById('footer-year').textContent = new Date().getFullYear();
```

---

## 6. Adding a New Section — Step-by-Step

1. **Design Review** — Get the screenshot/mockup. Identify section name, colors, layout.

2. **Check library.css** — Can you reuse existing button, font, or layout classes?

3. **Add HTML to `index.html`** — Insert after the section it should follow:
```html
<!-- ================================================================
     [YOUR SECTION NAME]
     ================================================================ -->
<section class="lp-your-section" id="your-section" aria-labelledby="your-title">
  <div class="lp-your-container">
    <h2 id="your-title" class="h2">Section Title</h2>
    <p class="Paragraph-M">Body text using library paragraph class.</p>
    <a href="#" class="btn-order-now">CTA Button</a>
  </div>
</section>
```

4. **Add styles to `css/landing.css`**:
```css
/* ================================================================
   [YOUR SECTION NAME]
   ================================================================ */
.lp-your-section {
  padding: 80px 0;
  background: #fff;
}
.lp-your-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}
/* Add responsive at bottom: */
@media (max-width: 768px) {
  .lp-your-section { padding: 48px 0; }
}
```

5. **Never hardcode** colors — use `var(--indigo-500)` etc.

6. **Never hardcode** fonts — use `.font-poppins-regular` etc.

7. **Add to nav** if section should be linkable:
```html
<li class="nav-item">
  <a href="#your-section" class="nav-link font-poppins-regular">Your Section</a>
</li>
```

8. **Test responsiveness** at 1024px and 768px widths.

---

## 7. Font System

### Typefaces

| Family | Weights Available | Role |
|--------|-------------------|------|
| NexaHeavy | 900 | Display headings, brand text |
| NexaExtraLight | 200 | Decorative large text |
| Poppins | 300, 400, 500, 600, 700 | All UI text, body copy |

### Font Files (self-hosted WOFF2 — best for Core Web Vitals)

```
assets/fonts/nexa/
  Nexa-Heavy.woff2       ← primary
  Nexa-Heavy.ttf         ← fallback
  Nexa-ExtraLight.woff2
  Nexa-ExtraLight.ttf

assets/fonts/Poppins/
  Poppins-Light.woff2
  Poppins-Regular.woff2
  Poppins-Medium.woff2
  Poppins-SemiBold.woff2
  Poppins-Bold.woff2
```

### Font Preloads (for above-fold fonts — in `<head>`)

```html
<link rel="preload" href="assets/fonts/nexa/Nexa-Heavy.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/Poppins/Poppins-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/Poppins/Poppins-Medium.woff2" as="font" type="font/woff2" crossorigin>
```

---

## 8. Color System

All colors defined in `css/variables.css`.

### Brand Palettes

| Name | CSS Var Prefix | Hex (500) | Use |
|------|---------------|-----------|-----|
| Electric Indigo | `--indigo-*` | `#5933E5` | Primary brand, buttons, links |
| Mint | `--mint-*` | `#0DBC93` | Success, secondary CTA |
| Bittersweet | `--bittersweet-*` | `#FF575A` | Error, destructive, warning |
| Princeton Orange | `--princeton-*` | `#FF9600` | Accent, highlights |

### Shade Scale (50–900)

```css
var(--indigo-50)   /* #eeebfd — lightest tint (backgrounds) */
var(--indigo-100)  /* subtle tint */
var(--indigo-300)  /* borders, dividers */
var(--indigo-500)  /* #5933E5 — primary */
var(--indigo-600)  /* hover state */
var(--indigo-700)  /* active/pressed state */
var(--indigo-900)  /* darkest — text on light bg */
/* Same pattern for --mint-*, --bittersweet-*, --princeton-* */
```

---

## 9. Button Classes Cheat Sheet

```html
<!-- Navbar buttons (from library.css) -->
<a href="#" class="btn-login">Login</a>
<a href="#" class="btn-order-now">Order Now</a>

<!-- Primary full-width CTA -->
<a href="#" class="btn-large">Get Started</a>

<!-- Small inline action -->
<a href="#" class="btn-xs">View Plan</a>

<!-- Rectangle button -->
<a href="#" class="btn-sm-rectangle">Learn More</a>

<!-- Outlined (secondary) -->
<button class="close-btn1">Cancel</button>
<button class="collapse-button">Show More</button>

<!-- Destructive -->
<button class="confirm-btn">Delete Vehicle</button>

<!-- Back navigation -->
<button class="btn-back">←</button>

<!-- Filter chip -->
<button class="btn-Chip">Active</button>

<!-- Icon button (circle) -->
<button class="btn-circle">⚙</button>
```

---

## 10. SEO Checklist

Every page must have:

- [ ] `<title>` — unique, 50–60 chars, includes primary keyword
- [ ] `<meta name="description">` — unique, 150–160 chars
- [ ] `<meta property="og:title">` + `og:description` + `og:image`
- [ ] `<link rel="canonical" href="…">`
- [ ] One `<h1>` per page only
- [ ] Logical heading hierarchy (h1 → h2 → h3, no skipping)
- [ ] All `<img>` have `alt`, `width`, `height`
- [ ] Logo uses `<img src="…logo.svg" alt="Qarhami">` — SVG preferred
- [ ] Above-fold fonts preloaded with `<link rel="preload">`
- [ ] `<section>` has `aria-labelledby` pointing to its heading
- [ ] `<nav>` has `aria-label`
- [ ] Buttons have `aria-label` if no visible text
- [ ] `sitemap.xml` updated when new pages are added

---

*This document should be updated every time a new section or component is added to the website.*
