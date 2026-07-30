# Azhar Ali — Software Developer Portfolio

A single-page portfolio built with semantic HTML5, a token-driven CSS design system, and vanilla
JavaScript — no framework, no build step, no external UI dependencies.

## Live site

- **Production**: [https://azharalidayo.me](https://azharalidayo.me)
- **GitHub Pages fallback**: [https://azhardayo.github.io/AzharAli-Portfolio/](https://azhardayo.github.io/AzharAli-Portfolio/)
- **Repository**: [https://github.com/AzharDayo/AzharAli-Portfolio](https://github.com/AzharDayo/AzharAli-Portfolio)

## Project structure

```
.
├── index.html            # The site (single canonical page)
├── CNAME                 # GitHub Pages custom domain: azharalidayo.me
├── robots.txt
├── sitemap.xml
├── .well-known/
│   └── security.txt
├── css/
│   └── style.css         # Design tokens + all component styles
├── js/
│   └── main.js            # Nav, scroll-reveal, contact form, scroll-to-top
└── images/
    ├── icons.svg          # Self-hosted icon sprite (Font Awesome Free, CC BY 4.0)
    ├── *.jpg / *.webp     # Content images (WebP + JPEG fallback pairs)
    ├── favicon-16.png / favicon-32.png / apple-touch-icon.png
```

## Design system

All colors, spacing, typography, radii, shadows, motion durations, and z-index values are defined
as CSS custom properties in `:root` at the top of `css/style.css`. Components (`.btn`, `.tag`,
`.card`, timeline, form, etc.) are built from those tokens rather than hardcoded values, so the
whole site's look can be adjusted from one place.

## Technical decisions worth knowing

- **No icon CDN.** Icons are a self-hosted SVG sprite (`images/icons.svg`) referenced via
  `<use href="images/icons.svg#icon-name">`, sourced from Font Awesome Free (CC BY 4.0). This
  removes a third-party render-blocking stylesheet entirely.
- **No hero photo.** The hero background is a CSS mesh gradient + grid pattern, not a stock image —
  faster to load and avoids a generic "template" look.
- **Images ship as WebP with JPEG fallback** via `<picture>`, resized to their actual display size.
- **Content Security Policy** is scoped to `'self'` for scripts/styles/fonts, with `formsubmit.co`
  explicitly allow-listed for the contact form and `frame-ancestors 'none'` in place of the
  meta-tag-incompatible `X-Frame-Options` header.
- **Contact form** posts to [formsubmit.co](https://formsubmit.co) — a plain HTML `POST` (works
  with JavaScript disabled) progressively enhanced with a `fetch` call for inline success/error
  feedback without a page reload.
- **Scroll-reveal animations** are progressive enhancement only: all content is visible by default
  in CSS, and JS opts into the hidden/animate-in state only after confirming
  `IntersectionObserver` support — so a blocked or failed script never hides content.
- **`prefers-reduced-motion`** disables all transitions/animations and smooth scrolling site-wide.

## Local development

No build step or dependencies. Serve the folder with any static file server, e.g.:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Outstanding follow-ups

A few sections use safe placeholders rather than fabricated details and should be updated with
real information:

- **Project links** currently point to the general GitHub profile (`github.com/AzharDayo`) rather
  than per-project repositories — swap each `project-links` anchor in `index.html` for the exact
  repo (and live demo, if any) once available.
- **Resume/CV download** was intentionally left out rather than linking a file that doesn't exist —
  add a `resume.pdf` and a download button once ready.
- **Formsubmit.co activation**: the first real submission to a new address triggers a one-time
  confirmation email that must be clicked before messages start forwarding.

## License

© 2026 Azhar Ali. All rights reserved.
