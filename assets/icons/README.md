# Icons — TrackPro GPS Solutions

All icons used in this project are **inline SVG** embedded directly in the HTML files.

No external icon font (Font Awesome, Material Icons, etc.) is used.

## Why Inline SVG?

- Zero extra HTTP requests
- Fully accessible with `aria-hidden="true"` and `aria-label` where needed
- Colour inherits from CSS `currentColor`
- Scales perfectly at all sizes
- No render-blocking icon font CSS

## Icon Usage Pattern

```html
<!-- Decorative icon (hidden from screen readers) -->
<svg width="20" height="20" viewBox="0 0 24 24" fill="none"
     stroke="currentColor" stroke-width="2" aria-hidden="true">
  <path d="..."/>
</svg>

<!-- Meaningful icon (described to screen readers) -->
<svg width="20" height="20" viewBox="0 0 24 24" fill="none"
     stroke="currentColor" stroke-width="2" role="img"
     aria-label="GPS location pin">
  <title>GPS location pin</title>
  <path d="..."/>
</svg>
```

## Icon Sources

SVG paths are based on **Heroicons** (MIT licence) and custom GPS-specific drawings.
See: https://heroicons.com
