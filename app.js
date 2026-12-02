/* ─── app.js ─── */

(function () {
  "use strict";

  // ── Phase tabs and Phase 2 sub-tabs (WAI-ARIA tabs pattern) ──
  // Every view has its own URL: #bins for Phase 1, #overview … #labels for
  // the Phase 2 sections, so links, reload, and Back/Forward all work.
  const topTabs = Array.from(document.querySelectorAll("#navTabs [role=tab]"));
  const subTabs = Array.from(document.querySelectorAll("#subTabs [role=tab]"));
  const subIds = subTabs.map((t) => t.dataset.sub);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motion = () => (reduceMotion.matches ? "auto" : "smooth");
  let lastSub = "overview";

  function select(tabs, current) {
    tabs.forEach((tab) => {
      const on = tab === current;
      tab.setAttribute("aria-selected", on);
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
    });
  }

  function show(route, { push = true, scroll = true } = {}) {
    if (route !== "bins" && !subIds.includes(route)) route = "bins";
    const top = topTabs.find(
      (t) => t.dataset.panel === (route === "bins" ? "bins" : "plan"),
    );
    select(topTabs, top);
    if (route !== "bins") {
      lastSub = route;
      const sub = subTabs.find((t) => t.dataset.sub === route);
      select(subTabs, sub);
      sub.scrollIntoView({ behavior: motion(), inline: "nearest", block: "nearest" });
    }
    if (push && location.hash.slice(1) !== route) {
      history.pushState(null, "", "#" + route);
    }
    if (scroll) window.scrollTo({ top: 0, behavior: motion() });
  }

  topTabs.forEach((tab) =>
    tab.addEventListener("click", () =>
      show(tab.dataset.panel === "bins" ? "bins" : lastSub),
    ),
  );
  subTabs.forEach((tab) =>
    tab.addEventListener("click", () => show(tab.dataset.sub)),
  );

  // Arrow keys, Home and End move between tabs in the focused tab list only,
  // and never with a modifier held (Alt/Cmd + arrows are browser Back/Forward).
  function arrowKeys(tabs, routeOf) {
    tabs.forEach((tab, i) => {
      tab.addEventListener("keydown", (e) => {
        if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const next = {
          ArrowRight: (i + 1) % tabs.length,
          ArrowLeft: (i - 1 + tabs.length) % tabs.length,
          Home: 0,
          End: tabs.length - 1,
        }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        show(routeOf(tabs[next]), { scroll: false });
        tabs[next].focus();
      });
    });
  }
  arrowKeys(topTabs, (t) => (t.dataset.panel === "bins" ? "bins" : lastSub));
  arrowKeys(subTabs, (t) => t.dataset.sub);

  window.addEventListener("popstate", () =>
    show(location.hash.slice(1), { push: false, scroll: false }),
  );

  // ── Checklist persistence (localStorage) ───────────────────
  // One namespaced key for this site (all of unknown-x0.github.io shares
  // one localStorage), keyed by each step's data-key, not its position.
  const STORE = "hwms.checklist.v1";
  const checkboxes = document.querySelectorAll(
    '.check-item input[type="checkbox"]',
  );

  function readChecklist() {
    try {
      return JSON.parse(localStorage.getItem(STORE)) || {};
    } catch {
      return {};
    }
  }

  let saved = readChecklist();
  // One-time migration from the old position-based keys check_0 … check_5.
  checkboxes.forEach((cb, i) => {
    const old = localStorage.getItem("check_" + i);
    if (old !== null) {
      if (old === "true") saved[cb.dataset.key] = true;
      localStorage.removeItem("check_" + i);
    }
  });
  localStorage.setItem(STORE, JSON.stringify(saved));

  checkboxes.forEach((cb) => {
    if (saved[cb.dataset.key]) cb.checked = true;
    cb.addEventListener("change", () => {
      saved = readChecklist();
      if (cb.checked) saved[cb.dataset.key] = true;
      else delete saved[cb.dataset.key];
      localStorage.setItem(STORE, JSON.stringify(saved));
    });
  });

  // ── Scroll-reveal animation ─────────────────────────────────
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );

  function observeRevealTargets() {
    document
      .querySelectorAll(
        ".card, .stream-card, .week-card, .maint-card, .reward-card, .app-card, .pen-row, .route-row, .mapping-row, .bstep",
      )
      .forEach((el) => {
        el.classList.add("reveal");
        revealObserver.observe(el);
      });
  }

  observeRevealTargets();

  // ── Stream card yes/no lists: closed on phones, open on wider screens ──
  const yesNoLists = document.querySelectorAll(".yn-details");
  const phone = window.matchMedia("(max-width: 600px)");
  function syncYesNo() {
    yesNoLists.forEach((d) => (d.open = !phone.matches));
  }
  phone.addEventListener("change", syncYesNo);
  syncYesNo();

  // Printing shows every list and every card, whatever was on screen.
  window.addEventListener("beforeprint", () => {
    yesNoLists.forEach((d) => (d.open = true));
    document
      .querySelectorAll(".reveal")
      .forEach((el) => el.classList.add("revealed"));
  });
  window.addEventListener("afterprint", () => {
    syncYesNo();
    document.body.classList.remove("print-only");
    document
      .querySelectorAll(".print-target")
      .forEach((p) => p.classList.remove("print-target"));
  });

  // A [data-print] button prints only the panel it sits in.
  document.querySelectorAll("[data-print]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".panel").classList.add("print-target");
      const sub = btn.closest(".subpanel");
      if (sub) sub.classList.add("print-target");
      document.body.classList.add("print-only");
      window.print();
    });
  });

  // ── Progress tracker for roadmap checklists ─────────────────
  function updateProgress() {
    const total = checkboxes.length;
    const checked = Array.from(checkboxes).filter((c) => c.checked).length;

    let bar = document.getElementById("progressBar");
    if (!bar && total > 0) {
      bar = document.createElement("div");
      bar.id = "progressBar";
      bar.className = "progress-bar-wrap";
      bar.innerHTML = `
        <div class="progress-bar-inner">
          <span class="progress-label" id="progressLabel" aria-live="polite"></span>
          <div class="progress-track" id="progressTrack" role="progressbar" aria-labelledby="progressLabel" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" id="progressFill"></div></div>
        </div>
      `;
      const penaltyPanel = document.getElementById("sub-rules");
      const checklistEl = penaltyPanel.querySelector(".checklist");
      if (checklistEl) checklistEl.before(bar);
    }

    if (bar) {
      const pct = Math.round((checked / total) * 100);
      const fill = document.getElementById("progressFill");
      const label = document.getElementById("progressLabel");
      if (fill) fill.style.width = pct + "%";
      const track = document.getElementById("progressTrack");
      if (track) track.setAttribute("aria-valuenow", pct);
      if (label)
        label.textContent = `Onboarding: ${checked} / ${total} steps done`;
    }
  }

  checkboxes.forEach((cb) => cb.addEventListener("change", updateProgress));
  updateProgress();

  // ── Init ────────────────────────────────────────────────────
  show(location.hash.slice(1), { push: false, scroll: false });
})();
