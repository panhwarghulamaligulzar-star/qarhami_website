# Fonts — TrackPro GPS Solutions

All fonts are loaded via **Google Fonts CDN**. No font files are self-hosted.

## Fonts in Use

| Font | Weights | Role |
|------|---------|------|
| **Inter** | 300, 400, 500, 600, 700 | Body text, UI labels |
| **Poppins** | 400, 500, 600, 700, 800 | Headings, display text |

## Google Fonts CDN Link

Add this to the `<head>` of every HTML page **before** your CSS files:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

## Self-Hosting (Optional)

To serve fonts locally for privacy or offline use:

1. Download from https://fonts.google.com/specimen/Inter and https://fonts.google.com/specimen/Poppins
2. Place `.woff2` files in this folder: `assets/fonts/inter/` and `assets/fonts/poppins/`
3. Add `@font-face` declarations to `css/variables.css`
4. Remove the Google Fonts `<link>` tags from HTML files

## CSS Variables

Fonts are referenced via CSS custom properties in `css/variables.css`:

```css
--font-body:    'Inter', system-ui, -apple-system, sans-serif;
--font-heading: 'Poppins', 'Inter', system-ui, sans-serif;
--font-mono:    'JetBrains Mono', 'Fira Code', monospace;
```
