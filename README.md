# mateusschoffen.github.io

Portfolio of **Mateus Schoffen**, software implementation, application support and technical training in Canada: https://mateusschoffen.github.io/

Plain HTML and CSS with no build step, served by GitHub Pages (`.nojekyll`). Light and dark themes; the résumé page
(`resume.html`) prints to a clean PDF from the browser.

| File | Purpose |
|---|---|
| `index.html`, `fr/index.html` | Portfolio in English and Québec French (same structure, translated text) |
| `resume.html` | Printable résumé with project and employment dates |
| `Mateus-Schoffen-*.pdf` | Three public résumé downloads for support, implementation and training |
| `404.html` | Not-found page (bilingual) |
| `styles.css`, `main.js` | Styles; theme toggle, reveal on scroll, research chart (labels follow the page language) |
| `theme.js`, `resume.js`, `resume.css`, `certificates.css`, `notfound.css` | Former inline scripts and styles, external because the CSP allows only `'self'` |
| `fonts/` | Self-hosted woff2 (latin) for Inter, JetBrains Mono and Space Grotesk, with their OFL licenses |
| `portrait.jpg` and `portrait.webp`, `favicon.svg`, `og.jpg`, `og-fr.jpg` | Images; `og.jpg` / `og-fr.jpg` are the link previews (EN / FR) |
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

"Technology that works for people", with the motto "keep it simple.". The signature motif runs from signal to decision:
noisy EEG-like channels merge into one clean line. Images and the site share one light-blue palette.

**Everything about making images is in [brand/README.md](brand/README.md):** palette, type, the pulse mark, the
converging-signal motif, safe zones, formats, a brief to paste into AI tools and a checklist. `sh brand/render.sh`
re-renders the LinkedIn cover, the GitHub banner and both link previews.
