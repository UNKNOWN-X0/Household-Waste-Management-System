# Household Waste Management System — Thailand

[![Live site](https://img.shields.io/badge/live%20site-GitHub%20Pages-2ea44f?logo=github)](https://unknown-x0.github.io/Household-Waste-Management-System/)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

A household waste-sorting guide for Thai homes, in two phases. **Phase 1** is four bins (hazardous, organic, recyclables, general) in the Pollution Control Department colours: the part shown to work at home within weeks. **Phase 2** adapts Germany's waste streams (Bioabfall · Papier · Wertstoff · Restmüll, plus hazardous waste) to Thai infrastructure, the saleng economy, and the tropical climate, with Bokashi composting, recycling routes, a four-week rollout, and printable Thai labels.

**[Open Household Waste Management System →](https://unknown-x0.github.io/Household-Waste-Management-System/)**

![Household Waste Management System — Thailand](assets/preview.png)

## Features

The page has two tabs. Every view has its own link: `#bins` for Phase 1, `#overview` … `#labels` for the Phase 2 sections.

**Phase 1 · 4 Bins** (`#bins`, the landing page), a working guide built from the owner's four-bin system and the research in `research/reports/German and Thai waste sorting culture.md` (workspace):

- **Where does it go?** Type an item in Thai or English to find its bin.
- **The four bins:** what goes in (the owner's guide, item for item), what does not, where it goes and why, and the evidence with sources. The yellow bin holds two bags: one to sell, one to drop off.
- **Living with it:** set-up, emptying rhythm, the Bangkok fee (20 baht for sorting households, not 60), whether the truck mixes it again, condos, a saved starter checklist, and why four bins work, compared with Germany, Taiwan, Korea, and Japan.
- **Print this guide:** prints the bin cards, set-up, and rhythm only, in colour.

**Phase 2 · 5 Streams**, as sub-tabs:

- **Overview:** a summary and the Germany → Thailand stream mapping table.
- **Streams:** bin specs, yes/no sorting lists, bag colours, and bin sizes.
- **Organic / Bokashi:** a four-step Bokashi guide, compared with a compost pile and a worm farm.
- **Outbound Flow:** the anti-mixing strategy and the saleng, GEPP, and WONGPANit routes.
- **Rules & Penalties:** violation fines, a reward system, and an onboarding checklist.
- **4-Week Roadmap:** the setup plan, weekly and monthly maintenance, and pest control.
- **Thai Labels:** printable bilingual bin labels and bag tags.

## Getting started

### Use it online

Open the [live site](https://unknown-x0.github.io/Household-Waste-Management-System/) and move between the tabs.

### Run it yourself

Open `index.html` in a browser; there is no build step.

```sh
git clone https://github.com/UNKNOWN-X0/Household-Waste-Management-System.git
open Household-Waste-Management-System/index.html
```

## Usage

### Thailand adaptations

| German original | Thai adaptation |
| --- | --- |
| Brown bin collected by municipality | Bokashi fermentation at home |
| Yellow bag (Gelber Sack) weekly pickup | Saleng relationship or GEPP / WONGPANit app |
| Paper (Blauer Sack) municipal stream | Bundle for saleng — sells at 3–8 ฿/kg |
| Legal mandatory sorting with fines | Household penalty jar — 20 ฿/violation |
| Sondermüll drop-off centres | Big C / HomePro / อบต. hazardous waste days |

> **Golden rule:** Only the blue residual bag ever goes into the municipal truck. All other streams have dedicated separate routes.

## Privacy

The two checklists remember their ticks in the browser's local storage, under the keys `hwms.phase1.v1` and `hwms.checklist.v1`. Nothing else is stored, and the page sends nothing anywhere: the fonts are served from the site itself (`fonts/`, SIL Open Font License), and CI fails if the page loads anything from outside the site. Source links open other sites only when you click them, without a referrer.

## Development

### Design

| Element | Choice |
| --- | --- |
| Fonts | Sarabun (Thai + Latin) · IBM Plex Mono (labels), self-hosted in `fonts/` |
| Primary | `#3B6D11` green · `#BA7517` amber |
| Stream colours | Thailand national bin colour standard |

### Deploy

`.github/workflows/checks.yml` checks every pull request (workflow lint, script syntax, every local file the page links to exists). On `main` it then publishes the site to GitHub Pages straight from the workflow, with no Jekyll build. Only the page and its assets ship; docs, `graphify-out/`, `assets/og/`, and dot-folders stay out.

## Tests

No automated tests yet. The workspace BrowserTests smoke suite checks that the page loads, Thai text is marked `lang="th"`, and the share-card tags and icons point at files that load.

## Project structure

```text
index.html          Content and structure (the page is mostly content)
style.css           Design system and responsive layout
app.js              Tab navigation, animations, checklist persistence (a small script)
assets/preview.png  Screenshot for this README
fonts/              Self-hosted Sarabun and IBM Plex Mono (woff2), fonts.css, and their OFL licences
assets/og-image.png Share preview card (1200 × 630) for og:image
assets/icon.svg     Site icon; favicon-32.png and apple-touch-icon.png are rendered from it
assets/og/          Card source (card.html) and render.mjs, which re-renders the PNGs
```

After changing the card or icon, run `node assets/og/render.mjs` (it uses the workspace BrowserTests Playwright install). The `og:url` and `og:image` tags hold absolute GitHub Pages URLs; update them if the site moves.

Keep content, behaviour, and styles separate; add script modules only when the interactive code grows.

## Project documents

| File | What it covers |
| --- | --- |
| [ROADMAP.md](ROADMAP.md) | What is planned next, with an issue per item |
