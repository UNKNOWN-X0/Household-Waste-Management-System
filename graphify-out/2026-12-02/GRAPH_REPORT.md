# Graph Report - Household-Waste-Management-System  (2026-12-02)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 63 nodes · 67 edges · 9 communities (7 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `14365fa0`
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

## God Nodes (most connected - your core abstractions)
1. `Home waste management presentation page` - 11 edges
2. `Household Waste Management System README` - 7 edges
3. `Roadmap` - 5 edges
4. `Five-stream household sorting plan` - 5 edges
5. `steps` - 4 edges
6. `Project instructions` - 4 edges
7. `updateProgress()` - 3 edges
8. `build` - 3 edges
9. `Household compliance checklist, fines, and rewards` - 3 edges
10. `Adapt German waste streams to Thai infrastructure and climate` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Home waste management presentation page` --implements--> `showPanel()`  [EXTRACTED]
  index.html → app.js
- `Household compliance checklist, fines, and rewards` --implements--> `updateProgress()`  [EXTRACTED]
  index.html → app.js
- `Household Waste Management System README` --references--> `updateProgress()`  [EXTRACTED]
  README.md → app.js
- `Home waste management presentation page` --loads--> `Local stylesheet (style.css)`  [EXTRACTED]
  index.html → style.css
- `Household compliance checklist, fines, and rewards` --implements--> `Household sorting penalties and rewards`  [INFERRED]
  index.html → README.md

## Import Cycles
- None detected.

## Communities (9 total, 2 thin omitted)

### Community 0 - "Household Waste Management System README"
Cohesion: 0.18
Nodes (11): showPanel(), updateProgress(), Browser localStorage checklist state, GitHub Pages live site, Household compliance checklist, fines, and rewards, Four-week implementation roadmap and maintenance schedule, Printable Thai bin labels and collection-day bag tags, Printable bilingual Thai waste labels and bag tags (+3 more)

### Community 1 - "Home waste management presentation page"
Cohesion: 0.23
Nodes (10): Google Fonts, Bokashi composting guide and comparison with alternatives, Five color-coded waste streams and accepted items, German-to-Thai waste stream mapping, Home waste management presentation page, Bokashi processing for household organic waste, Five-stream household sorting plan, Saleng and recycling-service outbound routes (+2 more)

### Community 2 - "GitHub Actions Triggers"
Cohesion: 0.25
Nodes (7): jobs, name, branches, branches, True, pull_request, push

### Community 3 - "Jekyll Build Steps"
Cohesion: 0.33
Nodes (6): runs-on, steps, build, name, run, uses

### Community 4 - "Project Instructions"
Cohesion: 0.40
Nodes (4): Project AGENTS Standard, Project data, Project instructions, Workspace Add-on Inventory

### Community 7 - "render.mjs"
Cohesion: 0.22
Nodes (4): assets, { chromium }, here, require

### Community 8 - "Roadmap"
Cohesion: 0.33
Nodes (5): Direction, Later, Not planned, Now, Roadmap

## Knowledge Gaps
- **10 isolated node(s):** `Browser localStorage checklist state`, `GitHub Pages live site`, `Local stylesheet (style.css)`, `Google Fonts`, `Project AGENTS Standard` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 33 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Home waste management presentation page` connect `Home waste management presentation page` to `Household Waste Management System README`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **What connects `Browser localStorage checklist state`, `GitHub Pages live site`, `Local stylesheet (style.css)` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Why does `Household Waste Management System README` connect `Household Waste Management System README` to `Home waste management presentation page`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `build` connect `Jekyll Build Steps` to `GitHub Actions Triggers`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._