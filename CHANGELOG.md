# Changelog

All notable changes to this project are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Each release has an annotated tag `vX.Y.Z` and a GitHub release built from its entry.

## [Unreleased]

## [2.0.0] - 2026-12-21

### Added

- Phase 1, a four-bin sorting guide in the Pollution Control Department colours, is now the landing page: how to sort, why four bins work, sourced questions and answers, an item finder in Thai and English, and a starter checklist.
- A printable A4 sign in Thai and English (`assets/print/waste-sorting-guide.pdf`), with a download link and print buttons that print only the bin cards or the labels.
- A Thai version of both phases behind a `ไทย / EN` switch that remembers the reader's choice.
- A Sources and figures appendix (`#sources`) listing every changing figure, its source and when it was checked.
- A sticky rail with scroll-spy on both phases, and numbered parts.
- A browser test suite in Chromium and WebKit, on desktop and phone sizes; the deploy waits for it.
- Share card, Twitter card tags and site icons.
- Security policy with private vulnerability reporting, code of conduct, contributing guide, issue forms and the MIT licence.

### Changed

- Phase 2 is rebuilt around five Thai streams (food, sell, drop-off, general, hazardous), each with an outlet: where food goes ranked by evidence, a dated price board, drop-off points, a house agreement without fines, a plan by weeks that allows missed days, and bilingual labels and bag tags.
- Phase 2 is one page of seven numbered parts instead of sub-tabs. The old links `#organic`, `#outbound` and `#rules` still open Food, Outlets and Household.
- One design standard for both phases ("The Kitchen Sign", DESIGN.md).
- The site deploys from a GitHub Actions workflow with checks instead of the Jekyll build.

### Fixed

- Phase 2 printing, contradictions between parts, tables on phones, readability, fonts, the checklist and assistive-technology support.

### Removed

- The four-week rollout plan, replaced by the plan by weeks in Phase 2.

## [1.0.1] - 2026-11-18

### Changed

- README in the shared workspace format, with current facts.
- Architecture map and project knowledge graph added for contributors.
- Paths and links updated for the hyphenated repository name.

## [1.0.0] - 2026-10-23

### Added

- First release: a static proposal site adapting Germany's separated waste streams to Thai homes, with sorting guidance for five household streams, Bokashi instructions, recycling routes, a four-week rollout plan, household rules, maintenance guidance and printable Thai labels.

[Unreleased]: https://github.com/UNKNOWN-X0/Household-Waste-Management-System/compare/v2.0.0...HEAD
[2.0.0]: https://github.com/UNKNOWN-X0/Household-Waste-Management-System/compare/v1.0.1...v2.0.0
[1.0.1]: https://github.com/UNKNOWN-X0/Household-Waste-Management-System/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/UNKNOWN-X0/Household-Waste-Management-System/releases/tag/v1.0.0
