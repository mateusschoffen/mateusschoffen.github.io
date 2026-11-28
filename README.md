# mateusschoffen.github.io

Portfolio of **Mateus Schoffen**, Applied AI Specialist in Montreal: https://mateusschoffen.github.io/

Plain HTML and CSS with no build step, served by GitHub Pages (`.nojekyll`). Light and dark themes; the résumé page
(`resume.html`) prints to a clean PDF from the browser.

| File | Purpose |
|---|---|
| `index.html` | Portfolio |
| `resume.html` | Printable résumé |
| `styles.css`, `main.js` | Styles, theme toggle |
| `portrait.jpg`, `favicon.svg` | Images |

## Brand

"From signal to decision": a noisy signal passes through a model and comes out as a clean, checked decision. It
links the MSc research on EEG signals to the guarded LLM agents.

- Colors: teal `#14b8a6` → violet `#8b6cff` gradient; ink `#0a0d12`; paper `#f6f5f1`
- Type: Space Grotesk (display), Inter (text), JetBrains Mono (labels)
- Assets: `favicon.svg` (monogram), `og.png` (link preview 1200×630), `brand/linkedin-banner.png` (1584×396), `brand/github-banner.png`

`brand/banner.html` renders the banners in the light-blue personal palette. Open it at the target size and take a
screenshot: as is for GitHub (1280x360), `?maxw=700px&h1=56px` for the link preview (1200x630), and
`?left=430px&maxw=1170px&h1=56px&tag=29px&lead=15.5px&chip=12.5px` for LinkedIn (1584x396).
Render with Edge `--force-device-scale-factor=2` so the PNGs are 2x (retina) resolution.
