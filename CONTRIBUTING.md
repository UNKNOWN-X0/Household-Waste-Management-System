# Contributing

Thanks for helping. The Household Waste Management System is a static, bilingual guide to sorting household waste in Thailand: four bins first (Phase 1), then five streams with outlets you can see (Phase 2). Three things about it matter most, and every change has to keep them true:

- **Sourced.** A figure, fee, rule or place that can change has a source link and a date in the Sources and figures appendix. A claim with no source is not added.
- **Private.** The page stores only a few ticks and the language choice in the browser, and it loads nothing from other sites: fonts included.
- **Static and bilingual.** Plain HTML, CSS and JavaScript with no build step. Thai and English both work, and Thai is not an afterthought.

The most useful contributions are a wrong or outdated fact with a source, a Thai wording that reads badly or wrongly, or a bin or item that is in the wrong place.

## Report a problem

- **A wrong or outdated fact:** open a [wrong or outdated fact](https://github.com/UNKNOWN-X0/Household-Waste-Management-System/issues/new?template=wrong-fact.yml) issue. Say where it appears, what the page says, what you think is right, and give a source link (a regulation, an official page, a study, or a dated notice). Fees, collection routes and drop-off points change, so a date helps.
- **A translation problem:** open a [translation](https://github.com/UNKNOWN-X0/Household-Waste-Management-System/issues/new?template=translation.yml) issue. Quote the Thai (or the English), say what is wrong, and suggest a wording.
- **Something else is broken:** open a [bug report](https://github.com/UNKNOWN-X0/Household-Waste-Management-System/issues/new?template=bug-report.yml) with the page or part, the browser, the language and what you saw.
- **Not sure which:** open a blank issue. [ROADMAP.md](ROADMAP.md) shows what is planned and what is not (no accounts, no tracking).

## Run the site

There is no build step. Open `index.html` in a browser, or serve the folder from loopback:

```sh
git clone https://github.com/UNKNOWN-X0/Household-Waste-Management-System.git
cd Household-Waste-Management-System
python3 -m http.server 8000 --bind 127.0.0.1
```

## Send a change

1. Read [DESIGN.md](DESIGN.md) before changing anything visible. Content lives in `index.html`; Thai for each `data-i18n` key lives in `i18n.js` (the README explains how).
2. Make the change on a branch.
3. Run the quick check (script syntax, nothing loaded from outside the site, linked files exist). It needs Node:

   ```sh
   tests/quick.sh
   ```

   Then run the full check, the browser tests. They need Playwright, which `npm ci` installs:

   ```sh
   cd tests/browser
   npm ci
   npx playwright install chromium webkit
   npx playwright test
   ```

   The suite runs in Chromium and WebKit, because the site is read in Safari too. For anything visible, also look at both phases in English and Thai at a phone width and a desktop width.
4. Follow the matching rules:
   - **A fact:** add or update its row in the Sources and figures appendix with the source and the date you checked it.
   - **New text:** put the Thai in `i18n.js` under the element's `data-i18n` key, so both languages change together.
   - **Anything the page loads:** it must come from the site itself, not another host.
   - **Docs:** update the README if what it describes changes.
5. Open a pull request against `main`. `main` is protected: changes go in only through a pull request, merged by squash, whose `checks` and `browser` jobs pass.

By contributing you agree that your contribution is licensed under the [MIT License](LICENSE). The bundled fonts keep their own licences (`fonts/`). Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).
