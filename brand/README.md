# Brand guide

**Application Support · Software Implementation**  
**Soutien applicatif · Implantation de logiciels**  
**Suporte a aplicações · Implantação de software**

## The idea

**Technology that works for people.** I help teams adopt software, investigate problems and write instructions that another person can follow. My IT experience dates back to 2011.

**keep it simple.** The working motto. It is shown quietly, never shouted.

The visual story is **from signal to decision**: several noisy signals, like the EEG channels from the MSc research,
calm down and merge into one clean line. Complex in, simple out. This is the signature motif. It also links the
research (PCA on EEG, reducing many channels to what matters) to the guarded LLM agents (messy requests in, checked
decisions out).

## Message by audience

| Audience | Lead with | Evidence |
| --- | --- | --- |
| Support teams | Application support | Lab accessibility, ERP troubleshooting and technician handoffs |
| Implementation teams | Software implementation | A shared exam calendar, three staff views and spreadsheet checks |
| Training teams | Technical training · Software adoption | A setup guide and practical programming classes |

Use English for the [portfolio](https://mateusschoffen.github.io/), Canadian French for [its translation](https://mateusschoffen.github.io/fr/) and Portuguese or English for the [Campus](https://mateusschoffen.com/). The Campus is the place for teaching and personal writing. BooPixel is a separate business. Describe its portal as an engineering example when relevant. Use the [résumé](https://mateusschoffen.github.io/resume.html) for work history.

Lead with the user’s problem, explain the decision and show how to check the result. Label fictional data and distinguish an example from a measured outcome. For research, teaching, AI and hackathons, give the specific contribution. Use only public or fictional examples.

## Voice

- Short and plain. One idea per image.
- Concrete, true claims only. Use real numbers, and never inflate them.
- No hype words ("revolutionary", "guru", "ninja"). Lowercase is fine for the motto: `keep it simple.`

## Palette: light blue

Light blue is the personal brand color, used for images and for the website alike.

| Role | Hex | Where |
| --- | --- | --- |
| Background | `#f7fbff` → `#eef6fe` → `#e1efff` | 115° linear gradient |
| Ink (headlines) | `#0f1b2d` | main text |
| Deep blue | `#1d64c8` | "Technology" and "for people." |
| Sky blue | `#2a9df4` | decorative details |
| Royal blue | `#2563eb` | the end of the signal, the end dot, gradient ends |
| Cyan | `#38bdf8` | gradient starts, small accents |
| Body text | `#2b4766` | role lines, sub-text |
| Quiet text | `#2f5680` / `#3f6189` | motto, URL |
| Separators | `#3f6189` | the `·` between roles |
| Dot grid | `rgb(37 99 235 / .10)`, 1.3px dots every 24px | fades out from the left |

The deep blue has contrast ratios of 5.45, 5.19 and 4.85 against the three background stops. Reserve sky and cyan for decoration. The website has its own light and dark palettes in styles.css. Test both separately.

## Type

| Font | Weight | Use |
| --- | --- | --- |
| Space Grotesk | 700, letter-spacing `-0.025em` to `-0.035em`, line-height: see Spacing | headlines and taglines |
| Inter | 500 / 600 | roles, sentences |
| JetBrains Mono | 500 | URL, motto, small labels |

The templates load all three locally from ../fonts/fonts.css.

**The tagline treatment:** "**Technology**" in deep blue, "that works" in ink, "**for people.**" in deep blue.
Break it into two lines when space allows: "Technology that works / for people."

## Spacing

Lines that sit too close are the first thing people notice. Set the line-height by how many lines the text has:

| Text | Line-height |
| --- | --- |
| One-line headline or big number | 1.0 to 1.05 |
| Headline with two or more lines | 1.14 at 100px, 1.18 at 74px; never under 1.14 |
| Sentences and lists | 1.4 to 1.5 |

The banner tagline is the one exception. It keeps 1.02, because its two lines are fixed and don't touch. Portuguese
and French need the extra room: accents (Ã, É) reach up into the line above.

For post cards and carousels, 1080px wide:

- **Margins:** 96px on every side. Everything aligns left on the same edge.
- **Gaps:** multiples of 8. About 40px from a headline to its text, and 56px or more between groups. The space inside a
  group is always smaller than the space around it.
- **Line breaks:** no single word alone on the last line. Keep a number with its word ("R$ 400", "14 vendas").
- **Page number:** leave it out on Instagram, which already shows "1/5" in the top-right corner.

## Elements

- **The pulse mark:** a rounded square (`rx 9` on a 32 grid) with a white heartbeat line. Path:
  `M5 18h4l2.2-6 3.3 11 2.8-8.5 1.7 3.5H27`, stroke 2.2, round caps.
  It always uses the cyan `#38bdf8` → royal `#2563eb` gradient, in the favicon too.
- **The converging signal:** 5 to 6 thin lines (2px at 1x) that start noisy and transparent and get calmer and
  bluer. They merge into one line that ends in a royal-blue dot with a soft halo. `keep it simple.` sits next to
  that dot. It is drawn by `signal.js` (`drawSignal({...})`). Reuse it; don't redraw it by hand.
- **The dot grid:** subtle texture that fades out across the first ~30–40% of the width.
- **Pills:** white, 1px `#c9e2fa` border, fully rounded. Use them only where there is room (post cards). The
  banners are too small for them.

## Rules that keep it readable and minimal

1. **Design for the size people see.** LinkedIn shows the cover at about 75%. At the size it is shown, no text
   should be under ~15px, so on the LinkedIn banner nothing is under 20px.
2. **Three text elements at most** next to the motif. On the LinkedIn banner these are the tagline, the roles and
   the URL. The motto is part of the motif.
3. **Don't repeat what the platform already shows.** LinkedIn prints the name and photo right below the cover, so
   neither goes on the cover.
4. **Keep the safe zones clear.**
   - LinkedIn cover: the profile photo covers about x 45–365 in the lower half, and the edit pencil sits in the
     top-right corner (about x 1470–1560, y 40–110). Start text at x 410 or later.
5. **Plenty of empty space.** If it feels busy, remove something rather than shrinking it.
6. **Light theme only** for images. They are read on white feeds.
7. **Check it at real size before publishing.** Shrink the PNG to its display width (LinkedIn cover: 1180px) and
   look at it.

## Formats

[Review the covers, social cards and mobile layouts](https://mateusschoffen.github.io/brand/preview.html).

| Asset | Source | Size (1x) | Shipped file |
| --- | --- | --- | --- |
| LinkedIn cover | `linkedin.html` | 1584×396 | `linkedin-banner.png` (rendered at 2x) |
| GitHub profile README banner | `github.html` | 1280×360 | `github-banner.png` (2x), copied to `assets/banner.png` in the `mateusschoffen/mateusschoffen` repo |
| Link preview (og:image) | `og.html` (English), `og.html?lang=fr` (French, for `/fr/`) | 1200×630, shown ~500px wide | `../og.png` / `../og-fr.png` (2x sources, rendered locally and git-ignored, not committed), `../og.jpg` / `../og-fr.jpg` (1x, at most 300 KB for WhatsApp) |
| LinkedIn post card | a page like `github.html` | 1200×1200 | PNG at 2x |

## Making the images

```sh
sh brand/render.sh          # renders both banners and both link previews at 2x, then the og JPEGs
```

It uses Edge or Chrome in headless mode (set `BROWSER=/path/to/chrome` if neither is found) and Python with Pillow for
the JPEGs (set `PYTHON=` to pick an interpreter). `python scripts/check_site.py` fails if a preview's size or weight
is wrong.

**For a new format:** copy `github.html`, set its sizes on `:root` (`--left`, `--tag`, `--roles`, `--site`, `--motto`) and
the motif position in `drawSignal`, size the type for how wide the image is shown, and add a line to `render.sh`.

## Production brief

Use the two specialties above in the language of the page. Keep the pulse mark, the original signal and the quiet motto. Put the site address on a separate line. Reuse the HTML templates and local typefaces so text stays exact.

Use a short description that conveys the visible promise and specialty. For example, “Technology that works for people. Application Support · Software Implementation. mateusschoffen.github.io”. Keep the French equivalent on the French page. Update Open Graph and Twitter alt text, including the résumé and certificates, when artwork changes.

## Checklist before publishing

- [ ] Light-blue palette, no other brand colors
- [ ] At most 3 text elements, and the motif is there
- [ ] Readable at the size people see it (shrunk preview checked)
- [ ] Safe zones clear (profile photo, edit buttons)
- [ ] No lines touching or too close, and no word alone on the last line
- [ ] Rendered at 2x; og image at most 300 KB
- [ ] Claims are true and match the site
