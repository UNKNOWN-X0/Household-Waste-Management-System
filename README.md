# Household Waste Management System — Thailand

[![Live site](https://img.shields.io/badge/live%20site-GitHub%20Pages-2ea44f?logo=github)](https://unknown-x0.github.io/Household-Waste-Management-System/)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

A household waste-sorting guide for Thai homes, in two phases. **Phase 1** is four bins (hazardous, organic, recyclables, general) in the Pollution Control Department colours: the part shown to work at home within weeks. **Phase 2** takes those four bins to five Thai streams (food, sell, drop-off, general, hazardous), each with an outlet you can see. It was reworked from an earlier German-based plan ([#27](https://github.com/UNKNOWN-X0/Household-Waste-Management-System/issues/27)).

**[Open Household Waste Management System →](https://unknown-x0.github.io/Household-Waste-Management-System/)**

![Household Waste Management System — Thailand](assets/preview.png)

## Features

The page has two tabs, Phase 1 and Phase 2. Each phase is one scrolling page of numbered parts under a rail of numbered chips that marks the part you are reading (and, on phones, a "Top" button). Every view has its own link: `#bins` for Phase 1 (its five parts are `#sort`, `#setup`, `#routine`, `#faq`, `#why`, plus the `#sources` appendix), and `#plan` for Phase 2 (its seven parts are `#overview`, `#streams`, `#food`, `#outlets`, `#household`, `#roadmap` and `#labels`). A part link opens its phase and scrolls to the part; Back and Forward follow.

**Phase 1 · 4 Bins** (`#bins`, the landing page), a working guide built from the owner's four-bin system and the research in `research/reports/German and Thai waste sorting culture.md` (workspace):

- **Thai version:** a `ไทย / EN` switch in the header shows all of Phase 1 in Thai: the intro, the five parts, the finder, the bin cards, the checklist, the tables and the sources appendix. The choice is remembered and the page opens in English the first time. Source titles and links, and the owner's bilingual item lists, stay as they are. Phase 2 is still English; it gets its own Thai issue once its rework is checked.
- **Item finder:** type an item in Thai or English to find its bin; it searches both in either language and shows its answers in the language you chose.
- **The four bins:** what goes in (the owner's guide, item for item), what does not, where it goes and why, and the evidence with sources. The yellow bin holds two bags: one to sell, one to drop off.
- **Five numbered parts:** which bin; set up and start (with a saved starter checklist); keep it going (emptying rhythm and the Bangkok fee, 20 baht for sorting households, not 60); questions (eleven sourced answers to the usual reasons Thai households don't sort, from "the truck mixes it again" to "it isn't worth the money" and condos); and why four bins work, with a chart of recycling rates against how many bins households sort into (Germany, Taiwan, Seoul, Japan). A contents bar stays at the top, marks the part you are reading, and jumps to each; phones get a "Top" button.
- **Sources and figures:** an appendix listing every changing figure on both phases with where it appears, its source, and when it was checked. Phase 2 carries no unsourced estimates.
- **Print this guide:** prints the bin cards, set-up, and rhythm only, in colour, in the language you are reading.
- **Printable sign (PDF):** `assets/print/waste-sorting-guide.pdf`, the owner's tested guide (A4, four pages, Thai and English), one copy per bin or one on the fridge. A "Download the printable sign (PDF)" link sits in the Phase 1 intro, in part 2 under "Label every bin", and in the starter checklist.

**Phase 2 · 5 Streams** (`#plan`), seven numbered parts:

- **1 Overview** (`#overview`): what changes from Phase 1, and what the plan takes from Germany and what it leaves.
- **2 Streams** (`#streams`): the five streams with what goes in, what does not, bin size and place, and where each one goes.
- **3 Food** (`#food`): where food goes, ranked by evidence: Bangkok's food-waste route (six pilot districts, 2–3 times a week), a shared building food bin, home compost and a black soldier fly box (both with a yard, with the thin evidence said plainly), and Bokashi as an optional extra. The caddy and its emptying rhythm.
- **4 Outlets** (`#outlets`): where each stream goes: the dated Wongpanit price board, drop-off points for low-value plastic (Nong Khaem, Magic Hands, WON), hazardous points (Bangkok's 52 district E-WASTE bins and what they refuse), the truck's cages, and waste banks.
- **5 Household** (`#household`): a house agreement without fines, small roles, feedback (the blue bin shrinking, a sales jar), the condo and shared-building variant, and an onboarding checklist.
- **6 Roadmap** (`#roadmap`): about two months (on average about 66 days to form a habit, Lally et al. 2010), by weeks, with missed days allowed, and short upkeep.
- **7 Labels** (`#labels`): five printable bilingual labels (food, sell, drop-off, general, hazardous) in the Phase 1 colours, and bag tags. Its print button prints only that part.

The old links `#organic`, `#outbound` and `#rules` still open Food, Outlets and Household (the address becomes `#food`, `#outlets`, `#household`).

## Getting started

### Use it online

Open the [live site](https://unknown-x0.github.io/Household-Waste-Management-System/) and switch between the two phases and use the rail to jump between parts.

### Run it yourself

Open `index.html` in a browser; there is no build step.

```sh
git clone https://github.com/UNKNOWN-X0/Household-Waste-Management-System.git
open Household-Waste-Management-System/index.html
```

## Usage

### Thailand adaptations

| In Germany | In this plan |
| --- | --- |
| Households pay for the residual bin | Shrink the blue bin; Bangkok charges 20 baht a month for sorting households, 60 otherwise |
| Deposit on bottles and cans | The sell bin: salengs and junk shops pay for cans and PET |
| Producers pay for packaging collection | A drop-off bin for film and cartons, with honesty that some still ends in general waste |
| Separate paper and glass bins | One sell bin, split into sacks by material when you sell |
| Food bin emptied every week or two | Food out every 1–2 days, to the district route, a building bin, or compost |
| No fines for households | No fines at home either |

> **Rule of thumb:** only the blue general bag goes to the truck as mixed waste. Every other stream has somewhere to go that you can see.

## Privacy

The two checklists remember their ticks in the browser's local storage, under the keys `hwms.phase1.v1` and `hwms.checklist.v1`, and the language switch remembers `th` or `en` under `hwms.lang.v1`. Nothing else is stored, and the page sends nothing anywhere: the fonts are served from the site itself (`fonts/`, SIL Open Font License), and CI fails if the page loads anything from outside the site. Source links open other sites only when you click them, without a referrer.

## Development

### Design

[DESIGN.md](DESIGN.md) is the visual standard for both phases ("The Kitchen Sign"): one page intro, one rail for in-page navigation, numbered parts, and the bin card for every bin or stream.

| Element | Choice |
| --- | --- |
| Fonts | Sarabun (Thai + Latin) · IBM Plex Mono (measurements only), self-hosted in `fonts/` |
| Interface colour | `#3B6D11` working green, for actions and the current place |
| Bin colours | Pollution Control Department: orange hazardous, green food, yellow recyclables, blue general |

### Deploy

`.github/workflows/checks.yml` checks every pull request (workflow lint, script syntax, every local file the page links to exists). The `browser` job runs the suite below; on `main`, once both pass, it publishes the site to GitHub Pages straight from the workflow, with no Jekyll build. Only the page and its assets ship; docs, `tests/`, `graphify-out/`, `assets/og/`, and dot-folders stay out.

## Tests

The browser suite in `tests/browser` runs the page in Chromium and WebKit (the owner browses in Safari) at desktop width, plus a 390 px phone project in both engines for the tests tagged `@layout`. It serves the repository root with a small Node server (`serve.mjs`, 127.0.0.1 only), so it needs no dependency but Playwright.

```sh
cd tests/browser && npm ci && npx playwright install chromium webkit && npx playwright test
```

It covers Phase 1 (finder, contents bar and deep links, questions, starter checklist, print, PDF link, the language switch), Phase 2 (every hash and the old links, the numbered-parts rail with its jumps and scroll-spy, Back/Forward, the onboarding checklist and its `check_N` migration), the Phase tabs' ARIA roles, no sideways scroll at 390 px in both languages, and, in every test, no script or console errors and no request outside the site. Tests use ids, roles and attributes rather than wording, so content edits do not break them. The `browser` job in `checks.yml` runs the same suite in Playwright's container image, and `deploy` waits for it. The workspace BrowserTests smoke suite still checks that the page loads, Thai text is marked `lang="th"`, and the share-card tags and icons point at files that load.

## Project structure

```text
index.html          Content and structure (the page is mostly content)
style.css           Design system and responsive layout
app.js              Phase tabs, part routing, the rail with scroll-spy (one code path for both phases, with the old-hash redirects), animations, checklist persistence, the item finder, the language switch
i18n.js             Thai text for Phase 1 (one entry per `data-i18n` key in index.html) and the language boot step; loaded in <head>
assets/preview.png  Screenshot for this README
fonts/              Self-hosted Sarabun and IBM Plex Mono (woff2), fonts.css, and their OFL licences
assets/og-image.png Share preview card (1200 × 630) for og:image
assets/icon.svg     Site icon; favicon-32.png and apple-touch-icon.png are rendered from it
assets/og/          Card source (card.html) and render.mjs, which re-renders the PNGs
assets/print/       waste-sorting-guide.pdf, the printable sign people download (A4, Thai and English)
tests/browser/      Playwright suite (specs/, serve.mjs, playwright.config.js); its own package.json and lock file
```

After changing the card or icon, run `node assets/og/render.mjs` (it uses the workspace BrowserTests Playwright install). The `og:url` and `og:image` tags hold absolute GitHub Pages URLs; update them if the site moves.

Keep content, behaviour, and styles separate; add script modules only when the interactive code grows.

### Thai translations

English is the markup in `index.html`. Every Phase 1 element that has Thai carries `data-i18n="key"`, and `i18n.js` holds the Thai for that key (HTML allowed; an `<a>` with no `href` takes the attributes of the English page's link at the same position, so each URL is written once). `app.js` captures the English once at start-up, swaps in the Thai when the reader picks ไทย, and restores the original markup for EN. The finder's Thai notes and bin labels, the table cell labels and the progress label are in the same file. A key with no Thai entry simply stays English. To translate more of the page, add `data-i18n="key"` to the element and the key to `i18n.js`; Phase 2 has none yet.

## Project documents

| File | What it covers |
| --- | --- |
| [DESIGN.md](DESIGN.md) | The visual system: colours, type, layout and components for both phases |
| [ROADMAP.md](ROADMAP.md) | What is planned next, with an issue per item |
