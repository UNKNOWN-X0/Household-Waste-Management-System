# Graph Report - Household-Waste-Management-System  (2026-12-02)

## Corpus Check
- 7 files · ~8,073 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .woff2 19, (none) 2, .css 2)
- WARNING: 23 of 39 files seen (59%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 90 nodes · 99 edges · 11 communities (9 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `96895a00`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Household Waste Management System README
- Home waste management presentation page
- GitHub Actions Triggers
- Jekyll Build Steps
- Project Instructions
- Archify Diagram Guidance
- Graphify Index Guidance
- render.mjs
- Roadmap
- steps
- app.js

## God Nodes (most connected - your core abstractions)
1. `Home waste management presentation page` - 10 edges
2. `deploy` - 8 edges
3. `Household Waste Management System README` - 7 edges
4. `steps` - 6 edges
5. `steps` - 6 edges
6. `Roadmap` - 5 edges
7. `Five-stream household sorting plan` - 5 edges
8. `on` - 4 edges
9. `Project instructions` - 4 edges
10. `with` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Household compliance checklist, fines, and rewards` --implements--> `updateProgress()`  [EXTRACTED]
  index.html → app.js
- `Household Waste Management System README` --references--> `updateProgress()`  [EXTRACTED]
  README.md → app.js
- `Home waste management presentation page` --loads--> `Local stylesheet (style.css)`  [EXTRACTED]
  index.html → style.css
- `Household compliance checklist, fines, and rewards` --implements--> `Household sorting penalties and rewards`  [INFERRED]
  index.html → README.md
- `Four-week implementation roadmap and maintenance schedule` --implements--> `Four-week household rollout and maintenance plan`  [INFERRED]
  index.html → README.md

## Import Cycles
- None detected.

## Communities (11 total, 2 thin omitted)

### Community 0 - "Household Waste Management System README"
Cohesion: 0.25
Nodes (9): updateProgress(), GitHub Pages live site, Household compliance checklist, fines, and rewards, Four-week implementation roadmap and maintenance schedule, Printable Thai bin labels and collection-day bag tags, Printable bilingual Thai waste labels and bag tags, Four-week household rollout and maintenance plan, Household sorting penalties and rewards (+1 more)

### Community 1 - "Home waste management presentation page"
Cohesion: 0.23
Nodes (10): Bokashi composting guide and comparison with alternatives, Five color-coded waste streams and accepted items, German-to-Thai waste stream mapping, Home waste management presentation page, Bokashi processing for household organic waste, Five-stream household sorting plan, Saleng and recycling-service outbound routes, Adapt German waste streams to Thai infrastructure and climate (+2 more)

### Community 2 - "GitHub Actions Triggers"
Cohesion: 0.15
Nodes (12): runs-on, jobs, checks, name, on, pull_request, push, workflow_dispatch (+4 more)

### Community 3 - "Jekyll Build Steps"
Cohesion: 0.15
Nodes (13): cancel-in-progress, group, concurrency, environment, if, needs, permissions, runs-on (+5 more)

### Community 4 - "Project Instructions"
Cohesion: 0.40
Nodes (4): Project AGENTS Standard, Project data, Project instructions, Workspace Add-on Inventory

### Community 7 - "render.mjs"
Cohesion: 0.22
Nodes (4): assets, { chromium }, here, require

### Community 8 - "Roadmap"
Cohesion: 0.33
Nodes (5): Direction, Later, Not planned, Now, Roadmap

### Community 9 - "steps"
Cohesion: 0.24
Nodes (11): steps, steps, ACTIONLINT, env, id, name, run, uses (+3 more)

### Community 10 - "app.js"
Cohesion: 0.32
Nodes (4): arrowKeys(), select(), show(), Browser localStorage checklist state

## Knowledge Gaps
- **10 isolated node(s):** `Browser localStorage checklist state`, `GitHub Pages live site`, `Local stylesheet (style.css)`, `Self-hosted fonts (fonts/fonts.css)`, `Project AGENTS Standard` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 47 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `deploy` connect `Jekyll Build Steps` to `steps`, `GitHub Actions Triggers`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **What connects `Browser localStorage checklist state`, `GitHub Pages live site`, `Local stylesheet (style.css)` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Why does `jobs` connect `GitHub Actions Triggers` to `Jekyll Build Steps`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Why does `Home waste management presentation page` connect `Home waste management presentation page` to `Household Waste Management System README`, `app.js`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._