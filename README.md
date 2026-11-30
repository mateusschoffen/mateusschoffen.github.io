# mateusschoffen.github.io

Portfolio of **Mateus Schoffen**, Applied AI Specialist in Montreal: https://mateusschoffen.github.io/

Plain HTML and CSS with no build step, served by GitHub Pages (`.nojekyll`). Light and dark themes; the résumé page
(`resume.html`) prints to a clean PDF from the browser.

| File | Purpose |
|---|---|
| `index.html`, `fr/index.html` | Portfolio in English and Québec French (same structure, translated text) |
| `resume.html` | Printable résumé |
| `404.html` | Not-found page (bilingual) |
| `styles.css`, `main.js` | Styles; theme toggle, reveal on scroll, research chart (labels follow the page language) |
| `portrait.jpg`, `favicon.svg`, `og.jpg` | Images; `og.jpg` is the link preview |
| `robots.txt`, `sitemap.xml` | Search engines |
| `scripts/check_site.py` | Pre-publish checks, run in CI |

## Checks

```bash
python scripts/check_site.py
```

Runs on every push (`.github/workflows/check.yml`) with the standard library only. It fails when a local link, asset
or `#anchor` is broken, an id is duplicated, the English and French pages drift apart (ids, sections, outside links),
an hreflang alternate is missing, the `og:image` size doesn't match its tags or is too heavy for WhatsApp previews
(over ~300 KB), or a sitemap URL has no file.

When you change one language, make the same change in the other: the check catches structural drift, not wording.

## Brand

"From signal to decision": a noisy signal passes through a model and comes out as a clean, checked decision. It
links the MSc research on EEG signals to the guarded LLM agents.

- Colors: teal `#14b8a6` → violet `#8b6cff` gradient; ink `#0a0d12`; paper `#f6f5f1`
- Type: Space Grotesk (display), Inter (text), JetBrains Mono (labels)
- Assets: `favicon.svg` (monogram), `og.jpg` (link preview 1200×630, ~90 KB), `og.png` (its 2x source), `brand/linkedin-banner.png` (1584×396), `brand/github-banner.png`

`brand/banner.html` renders the banners in the light-blue personal palette. Open it at the target size and take a
screenshot: as is for GitHub (1280x360) and `?maxw=700px&h1=56px` for the link preview (1200x630).
`brand/linkedin.html` is the LinkedIn banner (1584x396). LinkedIn shows it at ~75%, so no text is under 20px and the
name is left out (the profile shows it below); the left 410px stay clear of the profile photo; EEG-like channels merge
into one line, "keep it simple.".
Render with Edge `--force-device-scale-factor=2` so the PNGs are 2x (retina) resolution.
