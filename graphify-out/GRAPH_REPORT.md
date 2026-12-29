# Graph Report - Household-Waste-Management-System  (2026-12-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 270 nodes · 306 edges · 22 communities (17 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a75c4a97`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Design System: Household Waste Management System
- Home waste management presentation page
- GitHub Actions Triggers
- Jekyll Build Steps
- Project Instructions
- Archify Diagram Guidance
- Graphify Index Guidance
- Share card rendering
- Code of conduct
- steps
- app.js
- Browser test helpers
- Test attributes and selectors
- Bug report form
- Wrong fact form
- Browser test package
- Changelog 2.0.0
- Private report links
- Security policy
- Pull request template
- Quick checks

## God Nodes (most connected - your core abstractions)
1. `Components` - 11 edges
2. `Design System: Household Waste Management System` - 9 edges
3. `deploy` - 8 edges
4. `Contributor Covenant Code of Conduct` - 8 edges
5. `with` - 7 edges
6. `Home waste management presentation page` - 7 edges
7. `attributes` - 6 edges
8. `steps` - 6 edges
9. `steps` - 6 edges
10. `open()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Home waste management presentation page` --loads--> `Local stylesheet (style.css)`  [EXTRACTED]
  index.html → style.css
- `Bokashi composting guide and comparison with alternatives` --implements--> `Bokashi processing for household organic waste`  [EXTRACTED]
  index.html → README.md
- `Five color-coded waste streams and accepted items` --implements--> `Five-stream household sorting plan`  [EXTRACTED]
  index.html → README.md
- `German-to-Thai waste stream mapping` --implements--> `Adapt German waste streams to Thai infrastructure and climate`  [EXTRACTED]
  index.html → README.md
- `Printable Thai bin labels and collection-day bag tags` --implements--> `Printable bilingual Thai waste labels and bag tags`  [EXTRACTED]
  index.html → README.md

## Import Cycles
- None detected.

## Communities (22 total, 5 thin omitted)

### Community 0 - "Design System: Household Waste Management System"
Cohesion: 0.07
Nodes (28): Bar chart, Bin card (signature), Buttons, Cards / Containers, Colors, Components, Design System: Household Waste Management System, Do: (+20 more)

### Community 1 - "Home waste management presentation page"
Cohesion: 0.18
Nodes (13): GitHub Pages live site, Bokashi composting guide and comparison with alternatives, Five color-coded waste streams and accepted items, German-to-Thai waste stream mapping, Home waste management presentation page, Printable Thai bin labels and collection-day bag tags, Printable bilingual Thai waste labels and bag tags, Bokashi processing for household organic waste (+5 more)

### Community 2 - "GitHub Actions Triggers"
Cohesion: 0.10
Nodes (20): container, defaults, runs-on, runs-on, image, options, run, jobs (+12 more)

### Community 3 - "Jekyll Build Steps"
Cohesion: 0.15
Nodes (13): cancel-in-progress, group, concurrency, environment, if, needs, permissions, runs-on (+5 more)

### Community 4 - "Project Instructions"
Cohesion: 0.40
Nodes (4): Project AGENTS Standard, Project data, Project instructions, Workspace Add-on Inventory

### Community 7 - "Share card rendering"
Cohesion: 0.15
Nodes (7): assets, { chromium }, here, require, port, root, types

### Community 8 - "Code of conduct"
Cohesion: 0.09
Nodes (20): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+12 more)

### Community 9 - "steps"
Cohesion: 0.18
Nodes (15): steps, steps, steps, ACTIONLINT, env, id, if, name (+7 more)

### Community 10 - "app.js"
Cohesion: 0.23
Nodes (10): keepInView(), markIn(), readStore(), select(), setLang(), setUpChecklist(), show(), showThai() (+2 more)

### Community 11 - "Browser test helpers"
Cohesion: 0.16
Nodes (18): box(), expectInView(), LANG_KEY, LATIN, noSideScroll(), ONBOARDING_STORE, open(), PART_IDS (+10 more)

### Community 12 - "Test attributes and selectors"
Cohesion: 0.12
Nodes (15): description, label, options, placeholder, value, body, attributes, id (+7 more)

### Community 13 - "Bug report form"
Cohesion: 0.13
Nodes (14): description, label, options, value, body, attributes, id, type (+6 more)

### Community 14 - "Wrong fact form"
Cohesion: 0.13
Nodes (14): description, label, placeholder, value, body, attributes, id, type (+6 more)

### Community 15 - "Browser test package"
Cohesion: 0.17
Nodes (11): @playwright/test, description, devDependencies, @playwright/test@1.65.0, name, private, scripts, install-browsers (+3 more)

### Community 16 - "Changelog 2.0.0"
Cohesion: 0.17
Nodes (11): [1.0.0] - 2026-10-23, [1.0.1] - 2026-11-18, [2.0.0] - 2026-12-21, Added, Added, Changed, Changed, Changelog (+3 more)

### Community 17 - "Private report links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 18 - "Security policy"
Cohesion: 0.40
Nodes (4): How the code is checked, Reporting a vulnerability, Security policy, Supported versions

## Knowledge Gaps
- **10 isolated node(s):** `Local stylesheet (style.css)`, `GitHub Pages live site`, `Self-hosted fonts (fonts/fonts.css)`, `Browser localStorage checklist state`, `Project AGENTS Standard` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 158 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Design System: Household Waste Management System` connect `Design System: Household Waste Management System` to `Code of conduct`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **What connects `Local stylesheet (style.css)`, `GitHub Pages live site`, `Self-hosted fonts (fonts/fonts.css)` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Design System: Household Waste Management System` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `Browser test package` to `Browser test helpers`, `Share card rendering`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `GitHub Actions Triggers` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `jobs` connect `GitHub Actions Triggers` to `Jekyll Build Steps`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `Code of conduct` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._