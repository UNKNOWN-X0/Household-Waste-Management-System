# Project instructions

This file follows the [Project AGENTS standard](../../STANDARDS.md#project-agents-standard)
and supplements the shared rules in [workspace AGENTS.md](../../AGENTS.md). It records
verified project-specific facts. See [ADD-ONS.md](../../ADD-ONS.md)
for the complete workspace add-on inventory and upkeep notes; it is a catalog,
not a separate workflow guide.

## Project data

- **Graphify:** This repository has a persistent index at `graphify-out/graph.json`. Follow the workspace [Graphify graph standard](../../STANDARDS.md#graphify-graph-standard).
- **Archify:** Diagrams for this repository belong in its `.archify/` folder. Follow the workspace [Archify diagram standard](../../STANDARDS.md#archify-diagram-standard); HTML diagrams are snapshots.

## Local workflow

- After `graphify update .`, run `python3 graphify-out/refresh_project_links.py` and `graphify cluster-only .` to restore source-checked README/HTML feature links and page links to app.js, style.css, browser storage, Google Fonts, and the published site.

## Agents

This project's specialists live in `.claude/agents/` and run on the tiers in the workspace [ROLES.md](../../ROLES.md); the department lead hands them work.

- `hwms-researcher`: Researcher for the Household Waste Management System. Use to source or recheck a figure, rule or fee (Thai and German waste rules, Bangkok fees, recycling rates) and record it in the Sources and figures appendix.
