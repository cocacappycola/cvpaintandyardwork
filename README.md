# CV Paint and Yardwork LLC — Website

A simple, clean, mobile-friendly website for CV Paint and Yardwork LLC
(Bend, Oregon). Built with plain HTML, CSS, and JavaScript — no build tools,
no frameworks, nothing to install.

## Files

| File          | What it is                                                     |
| ------------- | -------------------------------------------------------------- |
| `index.html`  | All the page content (text, sections, structure)               |
| `styles.css`  | Colors, fonts, layout, and responsive design                   |
| `script.js`   | Mobile menu, scroll animations, before/after sliders, contact form |
| `images/`     | Hero photos and the optimized project photos                   |

## See it on your computer

Double-click `index.html` to open it in your browser. For the contact form and
sliders to behave exactly as they will live, you can also serve the folder with
any static server (e.g. `python -m http.server`).

## Sections

- **Services** — Interior Painting, Fence Painting, Exterior Trim Restoration,
  General Yard Cleanup, Odd Jobs & Touch-Ups.
- **Recent projects** — four **before/after comparison sliders**. Each project is
  a `<div class="ba" data-ba>` holding an `after` image, a `before` image, the
  Before/After tags, a divider, and a range input. To swap a photo, change the
  `src` on the `.ba-after` / `.ba-before` images. Optimized copies live in
  `images/` (originals were downscaled to ~1400px for fast loading).
- **About** — a two-panel parallax of Philip ("Cappy") and Vince that drifts on
  scroll (`cappy.jpg` / `vince.jpg` in `images/`). Respects reduced-motion.
- **Contact** — quote form + phone/service-area/owners details.

## Contact form (Formspree)

The form posts to Formspree (`https://formspree.io/f/mykqnglw`). `script.js`
submits it via AJAX so visitors stay on the page and see an inline success or
error message. The first real submission triggers a one-time confirmation email
from Formspree — click that link to start receiving submissions.

## Putting it online

This repo is a static site, so it works on any static host:

- **GitHub Pages** — enable Pages in the repo's Settings → Pages (deploy from the
  default branch, root folder).
- **Netlify / Cloudflare Pages** — connect the repo (or drag-and-drop the folder
  on Netlify Drop) for an instant live link.

Once live, you can point a custom domain (like `cvpaintandyardwork.com`) at it
from your host's dashboard.

---

Owners: Philip Cappy & Vince Palombo · Bend, Oregon
