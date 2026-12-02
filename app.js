/* ─── app.js ─── */

(function () {
  "use strict";

  // ── Tab navigation ──────────────────────────────────────────
  const navTabs = document.querySelectorAll(".nav-tab");
  const panels = document.querySelectorAll(".panel");

  function showPanel(id) {
    panels.forEach((p) => p.classList.remove("active"));
    navTabs.forEach((t) => t.classList.remove("active"));

    const target = document.getElementById("panel-" + id);
    if (target) target.classList.add("active");

    const activeTab = document.querySelector(`.nav-tab[data-panel="${id}"]`);
    if (activeTab) {
      activeTab.classList.add("active");
      activeTab.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }

    window.scrollTo({ top: 0, behavior: "smooth" });

    // Close mobile menu if open
    const navTabsEl = document.getElementById("navTabs");
    navTabsEl.classList.remove("open");
  }

  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => showPanel(tab.dataset.panel));
  });

  // ── Mobile burger menu ──────────────────────────────────────
  const burger = document.getElementById("navBurger");
  const navTabsEl = document.getElementById("navTabs");

  burger.addEventListener("click", (e) => {
    e.stopPropagation();
    navTabsEl.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (!navTabsEl.contains(e.target) && e.target !== burger) {
      navTabsEl.classList.remove("open");
    }
  });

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

  // Re-observe when panels switch (cards may not exist yet in DOM scan)
  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      requestAnimationFrame(() => observeRevealTargets());
    });
  });

  // ── Keyboard navigation ─────────────────────────────────────
  const panelOrder = [
    "overview",
    "streams",
    "organic",
    "outbound",
    "penalty",
    "roadmap",
    "labels",
  ];

  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;

    const activeTab = document.querySelector(".nav-tab.active");
    if (!activeTab) return;
    const current = panelOrder.indexOf(activeTab.dataset.panel);

    if (e.key === "ArrowRight" && current < panelOrder.length - 1) {
      showPanel(panelOrder[current + 1]);
    } else if (e.key === "ArrowLeft" && current > 0) {
      showPanel(panelOrder[current - 1]);
    }
  });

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
      const penaltyPanel = document.getElementById("panel-penalty");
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
  showPanel("overview");
})();
