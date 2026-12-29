# Household Waste Management System

[![Live site](https://img.shields.io/badge/live%20site-GitHub%20Pages-2ea44f?logo=github)](https://unknown-x0.github.io/Household-Waste-Management-System/)
[![Checks](https://github.com/UNKNOWN-X0/Household-Waste-Management-System/actions/workflows/checks.yml/badge.svg)](https://github.com/UNKNOWN-X0/Household-Waste-Management-System/actions/workflows/checks.yml)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

A household waste-sorting guide for Thai homes, in English and Thai. Phase 1 is a four-bin guide with a printable sign; Phase 2 is a five-stream plan where every stream has an outlet you can see.

**[Open Household Waste Management System →](https://unknown-x0.github.io/Household-Waste-Management-System/)** · [Issues](https://github.com/UNKNOWN-X0/Household-Waste-Management-System/issues)

![Household Waste Management System](assets/preview.png)

## Features

- **Two phases, one page each:** Phase 1 (`#bins`, the landing page) is four bins in the Pollution Control Department colours (hazardous, organic, recyclables, general). Phase 2 (`#plan`) takes them to five Thai streams (food, sell, drop-off, general, hazardous). Each phase is one scrolling page of numbered parts under a sticky rail that marks the part you are reading; on phones a Top button returns to the start.
- **Item finder:** type an item in Thai or English to find its bin. It searches both languages in either and answers in the language you chose.
- **Four bin cards:** what goes in, what does not, where it goes and why, with the evidence and its sources. The yellow bin holds two bags, one to sell and one to drop off.
- **Phase 1 parts:** which bin (`#sort`), set up and start with a saved starter checklist (`#setup`), keep it going with the emptying rhythm and Bangkok's 20-baht rate (`#routine`), questions with sourced answers (`#faq`), and why four bins work (`#why`).
- **Phase 2 parts:** seven numbered parts, namely overview, streams, food, outlets, household, roadmap and labels (`#overview`, `#streams`, `#food`, `#outlets`, `#household`, `#roadmap`, `#labels`). It covers where food goes ranked by evidence, the dated price board and drop-off points for each stream, a house agreement without fines, a plan by weeks that allows missed days, and printable bilingual bin labels and bag tags. The old links `#organic`, `#outbound` and `#rules` still open Food, Outlets and Household.
- **Sources and figures:** an appendix (`#sources`) that lists every changing figure on both phases with where it appears, its source and when it was checked. Phase 2 carries no unsourced estimates.
- **Thai version:** a `ไทย / EN` switch in the header shows both phases in Thai. The choice is remembered and the page opens in English the first time. Source titles and links, the owner's bilingual item lists and the printable labels stay as they are.
- **Printable sign (PDF):** `assets/print/waste-sorting-guide.pdf`, an A4 sign in Thai and English, one copy per bin or one on the fridge. Print buttons print only the bin cards, set-up and rhythm in Phase 1 and only the labels in Phase 2, in colour and in the language you are reading.
- **Browser tests:** a Playwright suite in Chromium and WebKit runs on every pull request and gates the deploy.

## Getting started

### Use it online

Open the [live site](https://unknown-x0.github.io/Household-Waste-Management-System/), switch between the two phases, and use the rail to jump between parts.

### Run it yourself

Open `index.html` in a browser; there is no build step.

```sh
git clone https://github.com/UNKNOWN-X0/Household-Waste-Management-System.git
open Household-Waste-Management-System/index.html
```

## Usage

### From Germany to Thailand

Phase 2 compares what Germany does with what works in Thai homes, and says what it takes and what it leaves.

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

`main` is protected: changes go in only through a pull request that passes the `checks` and `browser` jobs of `.github/workflows/checks.yml`, merged by squash. `checks` lints the workflow and runs the quick check, `tests/quick.sh`. `browser` runs the full check, the browser suite below. On `main`, once both pass, the workflow publishes the site to GitHub Pages with no Jekyll build. Only the page and its assets ship; docs, `LICENSE`, `tests/`, `graphify-out/`, `assets/og/`, and dot-folders stay out.

## Tests

There are two levels. The quick check is one script:

```sh
tests/quick.sh
```

It needs [Node.js](https://nodejs.org/) and runs three checks: the syntax of `app.js` and `i18n.js`, that the page loads nothing from outside the site, and that every local file `index.html` links to exists. Each check prints PASS or FAIL with its time. The `checks` job runs the same script on every pull request and push to `main`.

The full check is the browser suite in `tests/browser`. It runs the page in Chromium and WebKit (the owner browses in Safari) at desktop width, plus a 390 px phone project in both engines for the tests tagged `@layout`. It serves the repository root with a small Node server (`serve.mjs`, 127.0.0.1 only), so it needs no dependency but Playwright.

```sh
cd tests/browser && npm ci && npx playwright install chromium webkit && npx playwright test
```

It covers Phase 1 (finder, contents bar and deep links, questions, starter checklist, print, PDF link, the language switch), Phase 2 (every hash and the old links, the numbered-parts rail with its jumps and scroll-spy, Back/Forward, the onboarding checklist and its `check_N` migration), the Phase tabs' ARIA roles, no sideways scroll at 390 px in both languages, and, in every test, no script or console errors and no request outside the site. Tests use ids, roles and attributes rather than wording, so content edits do not break them. The `browser` job in `checks.yml` runs the same suite in Playwright's container image, and `deploy` waits for it. The workspace BrowserTests smoke suite still checks that the page loads, Thai text is marked `lang="th"`, and the share-card tags and icons point at files that load.

## Project structure

```text
index.html          Content and structure (the page is mostly content)
style.css           Design system and responsive layout
app.js              Phase tabs, part routing, the rail with scroll-spy (one code path for both phases, with the old-hash redirects), animations, checklist persistence, the item finder, the language switch
i18n.js             Thai text for both phases (one entry per `data-i18n` key in index.html) and the language boot step; loaded in <head>
assets/preview.png  Screenshot for this README (1440 × 900, light theme)
fonts/              Self-hosted Sarabun and IBM Plex Mono (woff2), fonts.css, and their OFL licences
assets/og-image.png Share preview card (1200 × 630) for og:image
assets/icon.svg     Site icon; favicon-32.png and apple-touch-icon.png are rendered from it
assets/og/          Card source (card.html) and render.mjs, which re-renders the PNGs
assets/print/       waste-sorting-guide.pdf, the printable sign people download (A4, Thai and English)
tests/quick.sh      Quick check: script syntax, no outside requests, linked files exist
tests/browser/      Playwright suite (specs/, serve.mjs, playwright.config.js); its own package.json and lock file
.github/            Checks workflow, issue forms (bug, wrong fact, translation), pull request template
LICENSE             MIT licence
```

After changing the card or icon, run `node assets/og/render.mjs` (it uses the workspace BrowserTests Playwright install). The `og:url` and `og:image` tags hold absolute GitHub Pages URLs; update them if the site moves.

Keep content, behaviour, and styles separate; add script modules only when the interactive code grows.

### Thai translations

English is the markup in `index.html`. Every element that has Thai, in both phases, carries `data-i18n="key"`, and `i18n.js` holds the Thai for that key (HTML allowed; an `<a>` with no `href` takes the attributes of the English page's link at the same position, so each URL is written once). `app.js` captures the English once at start-up, swaps in the Thai when the reader picks ไทย, and restores the original markup for EN. The finder's Thai notes and bin labels, the table cell labels and the progress label are in the same file. A key with no Thai entry simply stays English. To translate more of the page, add `data-i18n="key"` to the element and the key to `i18n.js`.

## Project documents

| File | What it covers |
| --- | --- |
| [DESIGN.md](DESIGN.md) | The visual system: colours, type, layout and components for both phases |
| [CHANGELOG.md](CHANGELOG.md) | What changed in each release |
| [ROADMAP.md](ROADMAP.md) | What is planned next, with an issue per item |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to report a wrong fact or a translation problem, run the site and the tests, and send a change |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | How we treat each other in issues and pull requests |
| [SECURITY.md](SECURITY.md) | What counts as a vulnerability here and how to report one privately |

## Contributing

A wrong or outdated fact (with a source) or a translation problem is the most useful report; [CONTRIBUTING.md](CONTRIBUTING.md) says how to open one and how to send a change. Pull requests need the `checks` and `browser` jobs to pass.

## License

MIT. See [LICENSE](LICENSE). The bundled fonts keep their own SIL Open Font License files in `fonts/`.
