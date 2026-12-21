"""Restore source-checked documentation and boundary links missed by Graphify."""

import json
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
GRAPH = Path(__file__).with_name("graph.json")
# The Phase 2 rework (#27, #48) removed the outbound-routes, rules-and-penalties and four-week sections these pinned.
LINKS = []

BOUNDARY_NODES = [
    {'id': 'external_github_pages', 'label': 'GitHub Pages live site', 'norm_label': 'github pages live site', 'source_file': 'README.md', 'source_location': 'L10', 'evidence': '**[Open Household Waste Management System →](https://unknown-x0.github.io/Household-Waste-Management-System/)**', 'file_type': 'document', 'community': 0, 'community_name': 'Page Interaction and Checklist'},
    {'id': 'self_hosted_fonts', 'label': 'Self-hosted fonts (fonts/fonts.css)', 'norm_label': 'self hosted fonts fonts fonts css', 'source_file': 'index.html', 'source_location': 'L24', 'evidence': 'href="fonts/fonts.css"', 'file_type': 'document', 'community': 1, 'community_name': 'GitHub Pages Workflow'},
    {'id': 'browser_localstorage_checklist_state', 'label': 'Browser localStorage checklist state', 'norm_label': 'browser localstorage checklist state', 'source_file': 'app.js', 'source_location': 'L63', 'evidence': 'JSON.parse(localStorage.getItem(key))', 'file_type': 'document', 'community': 0, 'community_name': 'Page Interaction and Checklist'},
    {'id': 'static_stylesheet', 'label': 'Local stylesheet (style.css)', 'norm_label': 'local stylesheet style.css', 'source_file': 'style.css', 'source_location': 'L1', 'evidence': '/* ─── Reset & Base ─── */', 'file_type': 'code', 'community': 7, 'community_name': 'Site Content and External Resources'},
]



def locate(path, line, text):
    """Line holding text: the pinned line if it still matches, else the one line that does.
    Pins are hints, so inserting content above them no longer breaks the refresh;
    the text itself is still checked, and must appear exactly once if it moved."""
    lines = (ROOT / path).read_text(encoding="utf-8").splitlines()
    if 0 < line <= len(lines) and text in lines[line - 1]:
        return line
    hits = [i + 1 for i, current in enumerate(lines) if text in current]
    assert len(hits) == 1, f"{path}: expected one line containing {text!r}, found {len(hits)}"
    return hits[0]


graph = json.loads(GRAPH.read_text(encoding="utf-8"))
# Curated nodes that no longer exist in the source (fonts became self-hosted on 2026-12-02).
# Retired 2026-12-21: sections the Phase 2 rework replaced (outlets, a house agreement without fines, a plan by weeks).
RETIRED = {"external_google_fonts",
           "index_html_separate_outbound_waste_routes", "readme_saleng_recycling_routes",
           "index_html_compliance_checklist_and_rewards", "readme_household_compliance_and_rewards",
           "index_html_four_week_implementation_roadmap", "readme_four_week_rollout"}
graph["nodes"] = [n for n in graph["nodes"] if n["id"] not in RETIRED]
graph["links"] = [e for e in graph["links"] if e["source"] not in RETIRED and e["target"] not in RETIRED]
node_ids = {node["id"] for node in graph["nodes"]}
assert all(source in node_ids and target in node_ids for source, target, *_ in LINKS)

for node in BOUNDARY_NODES:
    source_lines = (ROOT / node["source_file"]).read_text(encoding="utf-8").splitlines()
    start, end = (int(part[1:]) for part in node["source_location"].split("-")) if "-" in node["source_location"] else (int(node["source_location"][1:]), int(node["source_location"][1:]))
    if node["evidence"] not in "\n".join(source_lines[start - 1 : end]):
        node["source_location"] = f"L{locate(node['source_file'], start, node['evidence'])}"
    if node["id"] in node_ids:
        # keep curated locations current when the source moves
        for existing_node in graph["nodes"]:
            if existing_node["id"] == node["id"]:
                existing_node["source_location"] = node["source_location"]
    else:
        graph["nodes"].append({
            "id": node["id"],
            "label": node["label"],
            "_origin": "curated",
            "author": None,
            "captured_at": None,
            "community": node["community"],
            "community_name": node["community_name"],
            "contributor": None,
            "file_type": node["file_type"],
            "norm_label": node["norm_label"],
            "source_file": node["source_file"],
            "source_location": node["source_location"],
            "source_url": None,
        })
        node_ids.add(node["id"])

existing = {
    (edge["source"], edge["target"]): edge for edge in graph["links"]
}
added = 0
for source, target, source_file, source_line, source_text, target_file, target_line, target_text in LINKS:
    source_line = locate(source_file, source_line, source_text)
    target_line = locate(target_file, target_line, target_text)
    pair = (source, target)
    if pair in existing:
        assert existing[pair].get("relation") == "implements"
        existing[pair]["source_location"] = f"L{source_line}"
        continue
    edge = {
        "source": source,
        "target": target,
        "relation": "implements",
        "_origin": "curated",
        "confidence": "INFERRED",
        "confidence_score": 0.95,
        "context": "matching README feature summary and HTML section",
        "source_file": source_file,
        "source_location": f"L{source_line}",
        "weight": 1.0,
    }
    graph["links"].append(edge)
    existing[pair] = edge
    added += 1

BOUNDARY_LINKS = [
    ('readme_household_waste_management_system', 'external_github_pages', 'links_to', 'README.md', 'L10', 'README.md', 10, '**[Open Household Waste Management System →](https://unknown-x0.github.io/Household-Waste-Management-System/)**', 'README links to the published GitHub Pages site'),
    ('index_html_home_waste_management_page', 'self_hosted_fonts', 'loads', 'index.html', 'L24', 'index.html', 24, 'href="fonts/fonts.css"', 'page loads Sarabun and IBM Plex Mono from the site itself'),
    ('app', 'browser_localstorage_checklist_state', 'uses', 'app.js', 'L63', 'app.js', 63, 'JSON.parse(localStorage.getItem(key))', 'restores and saves each checklist under its own namespaced localStorage key'),
    ('index_html_home_waste_management_page', 'app', 'loads', 'index.html', 'L953', 'index.html', 953, '<script src="app.js"></script>', 'loads the client interaction script when the page starts'),
    ('index_html_home_waste_management_page', 'static_stylesheet', 'loads', 'index.html', 'L25', 'index.html', 25, 'href="style.css"', 'loads the local stylesheet'),
]
for source, target, relation, graph_source, location, evidence_file, evidence_line, evidence, context in BOUNDARY_LINKS:
    assert source in node_ids and target in node_ids
    found = locate(evidence_file, evidence_line, evidence)
    if graph_source == evidence_file and location == f"L{evidence_line}":
        location = f"L{found}"
    pair = (source, target)
    if pair in existing:
        edge = existing[pair]
        assert edge.get("relation") == relation, f"boundary pair collides with {edge.get('relation')}: {source} -> {target}"
        edge["source_location"] = location
        continue
    edge = {
        "source": source,
        "target": target,
        "relation": relation,
        "_origin": "curated",
        "confidence": "EXTRACTED",
        "confidence_score": 1.0,
        "context": context,
        "source_file": graph_source,
        "source_location": location,
        "weight": 1.0,
    }
    graph["links"].append(edge)
    existing[pair] = edge
    added += 1

GRAPH.write_text(json.dumps(graph, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"Verified {len(LINKS)} documentation pairs and {len(BOUNDARY_LINKS)} source boundaries; added {added} missing links.")
