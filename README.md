# MeetIntelli AI: package for management

Open **`index.html`** in a browser. It is the landing page and shows the sitemap of everything below.
All pages are static files with relative links. No server and no internet connection are needed.

## What is in the package

| Open this | What it is |
|---|---|
| `index.html` | Landing page with the sitemap: every document, every screen, every feature |
| `presentation.html` | The business case in 13 slides for top management: the market, the demand, the possible profit, the risks and the decision. Point at a chart to read it, and move the sliders on the three profit slides. `←` `→` move, `N` shows speaker notes, `F` is full screen. `presentation.html#4` opens slide 4 |
| `srd.html` and `docs/MeetIntelli-AI-SRD.pdf` | Software Requirements Document: 15 features with their requirements, the system architecture and the delivery stages (14 pages as PDF) |
| `architecture.html` | 3-Tier Architecture, the initial decision: the three tiers and why, one meeting in six steps, the live checks, the safeguards, the choices still open |
| `wireframes.html` | Wireframe board: all 27 screens on one page, with a suggested demo path |
| `prototype/` | 27 clickable screens with sample data. `W` switches between wireframe and prototype, `N` shows the numbered notes, `←` `→` move between screens |
| `docs/MeetIntelli-AI-presentation.pdf` | The slides as a PDF, for email |

## Changing something

All content comes from one file, **`src/data.mjs`**: the 15 features and their requirements, the three tiers
of the architecture, the three delivery stages, the 27 screens and their notes, and the author name on the SRD (`meta.author`, `meta.authorRole`).
The screens themselves are in `src/screens/`, the documents in `src/pages/`.

The numbers of the presentation are in **`src/business.mjs`**: every market figure with its source, the prices, hours and running costs
from the pitch, and our own estimates. Change a number there and rebuild; the charts, the calculators and the list of sources follow.
The charts are drawn by `assets/js/deck-viz.js`, once when the page is built and again in the browser when a slider moves.

```sh
node src/build.mjs            # rebuild every page (fails if features, screens and notes do not match)
node src/capture.mjs thumbs   # screen images used by the wireframe board
node src/capture.mjs pdf      # docs/MeetIntelli-AI-SRD.pdf
node src/capture.mjs deck     # docs/MeetIntelli-AI-presentation.pdf
node src/check.mjs            # check every link and anchor (add --links to list the links to other websites)
```

Needs Node 22 or newer. The three `capture` steps also need Chrome or Chromium, and the two PDF steps need
`pdfinfo` and `pdftotext` (poppler-utils). Nothing is installed from npm.

## The public demo

<https://abdoon-elx.github.io/meet-intelli-ai-srd-demo/> shows the `gh-pages` branch of this repository.
To publish a change, rebuild, commit, and push both branches. The page follows a few minutes later.

```sh
git push origin main main:gh-pages
```

## Good to know

- Names, clients, dates and figures inside the screens are **sample data**.
- Features are numbered F-01 to F-15 in the order of the brief. The brief's numbering ended "13, 15, 13";
  here F-13 is the proposal from a discovery call, F-14 is new-work opportunities and F-15 is evidence-backed client approval.
- "Tier" always means the architecture (presentation, application, data). Delivery is in three **stages**, which follow Steps 1, 2 and 3 of the pitch.
- Dates and pilot gates (SRD section 10, slides 11 and 12) come from the MeetIntelli AI pitch of 23/12/2026. So do the prices, hours and running costs on the profit slides.
- The presentation keeps three kinds of number apart. A figure someone else published has a small number that leads to its source on the last slide.
  A figure from the pitch is named as such. Our own assumptions carry a dashed "Our estimate" tag, can be moved with the sliders, and are listed on the last slide.
- The source links open other websites. Nothing else needs the internet: no script, style, image or font is loaded from it.
- Fonts: Hedvig Letters Serif for headlines, the product name and quotes, Hanken Grotesk for all other text, Tiro Bangla for Bengali letters.
  All three are free to use (SIL Open Font License, texts in `assets/fonts/`) and stored in the package, so the pages look the same without internet.
  The headline font is set in one place: `--display` in `assets/css/base.css`.
