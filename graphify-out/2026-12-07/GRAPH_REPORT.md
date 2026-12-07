# Graph Report - Household-Waste-Management-System  (2026-12-07)

## Corpus Check
- 9 files · ~17,805 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 24 file(s) not represented in the graph (top: .woff2 19, (none) 3, .css 2)
- WARNING: 24 of 42 files seen (57%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 120 nodes · 131 edges · 12 communities (10 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `da758ba0`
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
- render.mjs
- Roadmap
- steps
- app.js
- Components

## God Nodes (most connected - your core abstractions)
1. `Home waste management presentation page` - 10 edges
2. `Design System: Household Waste Management System` - 9 edges
3. `Components` - 9 edges
4. `deploy` - 8 edges
5. `steps` - 6 edges
6. `steps` - 6 edges
7. `Household Waste Management System README` - 6 edges
8. `Colors` - 5 edges
9. `Roadmap` - 5 edges
10. `Five-stream household sorting plan` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Home waste management presentation page` --loads--> `Local stylesheet (style.css)`  [EXTRACTED]
  index.html → style.css
- `Household compliance checklist, fines, and rewards` --implements--> `Household sorting penalties and rewards`  [INFERRED]
  index.html → README.md
- `Five color-coded waste streams and accepted items` --implements--> `Five-stream household sorting plan`  [EXTRACTED]
  index.html → README.md
- `Four-week implementation roadmap and maintenance schedule` --implements--> `Four-week household rollout and maintenance plan`  [INFERRED]
  index.html → README.md
- `Separate outbound routes for recyclables, organics, residual, and hazardous waste` --implements--> `Saleng and recycling-service outbound routes`  [INFERRED]
  index.html → README.md

## Import Cycles
- None detected.

## Communities (12 total, 2 thin omitted)

### Community 0 - "Design System: Household Waste Management System"
Cohesion: 0.12
Nodes (17): Colors, Design System: Household Waste Management System, Do:, Do's and Don'ts, Don't:, Elevation & Depth, Hierarchy, Layout (+9 more)

### Community 1 - "Home waste management presentation page"
Cohesion: 0.14
Nodes (18): GitHub Pages live site, Bokashi composting guide and comparison with alternatives, Household compliance checklist, fines, and rewards, Five color-coded waste streams and accepted items, Four-week implementation roadmap and maintenance schedule, German-to-Thai waste stream mapping, Home waste management presentation page, Printable Thai bin labels and collection-day bag tags (+10 more)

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
Cohesion: 0.29
Nodes (5): Direction, Later, Not planned, Now, Roadmap

### Community 9 - "steps"
Cohesion: 0.24
Nodes (11): steps, steps, ACTIONLINT, env, id, name, run, uses (+3 more)

### Community 10 - "app.js"
Cohesion: 0.26
Nodes (9): arrowKeys(), keepInView(), markPart(), readStore(), select(), setUpChecklist(), show(), spy() (+1 more)

### Community 11 - "Components"
Cohesion: 0.22
Nodes (9): Bar chart, Bin card (signature), Buttons, Cards / Containers, Components, Inputs / Fields, Navigation, Questions (+1 more)

## Knowledge Gaps
- **10 isolated node(s):** `Local stylesheet (style.css)`, `GitHub Pages live site`, `Self-hosted fonts (fonts/fonts.css)`, `Browser localStorage checklist state`, `Project AGENTS Standard` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 65 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Design System: Household Waste Management System` connect `Design System: Household Waste Management System` to `Roadmap`, `Components`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `Local stylesheet (style.css)`, `GitHub Pages live site`, `Self-hosted fonts (fonts/fonts.css)` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Design System: Household Waste Management System` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `deploy` connect `Jekyll Build Steps` to `steps`, `GitHub Actions Triggers`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `Home waste management presentation page` be split into smaller, more focused modules?**
  _Cohesion score 0.1368421052631579 - nodes in this community are weakly interconnected._
- **Why does `jobs` connect `GitHub Actions Triggers` to `Jekyll Build Steps`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._