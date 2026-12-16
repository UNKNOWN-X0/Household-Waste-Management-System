/* ─── app.js ─── */

(function () {
  "use strict";

  // ── Language: ไทย / EN ──
  // English is the markup in index.html. Elements marked data-i18n="key" get
  // their Thai text from i18n.js (loaded first, in <head>), and the English is
  // put back from a copy taken here, before anything else touches the page.
  // The choice is saved under hwms.lang.v1 and also sets <html lang>.
  const I18N = window.HWMS_I18N || { key: "hwms.lang.v1", initial: "en", th: {}, labels: {}, bins: {}, notes: {}, ui: {} };
  let lang = "en"; // the language the page is showing right now
  const isTh = () => lang === "th";
  const thMark = (el) => (isTh() ? (el.lang = "th") : el.removeAttribute("lang")); // Thai gets a little more size and leading
  const onLangChange = []; // things built by script that redraw on a switch

  const units = Array.from(document.querySelectorAll("[data-i18n]")).map((el) => ({
    el,
    key: el.dataset.i18n,
    html: el.innerHTML,
    anchors: Array.from(el.querySelectorAll("a")).map((a) => Array.from(a.attributes).map((at) => [at.name, at.value])),
  }));
  const attrUnits = [];
  document.querySelectorAll("[data-i18n-attr]").forEach((el) =>
    el.dataset.i18nAttr.split(/\s+/).filter(Boolean).forEach((pair) => {
      const [attr, key] = pair.split(":");
      attrUnits.push({ el, attr, key, en: el.getAttribute(attr) });
    }),
  );
  const cellUnits = Array.from(document.querySelectorAll("td[data-label]")).map((el) => ({ el, en: el.dataset.label }));
  const titleEn = document.title;

  function showThai(u, th) {
    // Links: an <a> without href takes the attributes of the English page's link at the same position.
    const tpl = document.createElement("template");
    tpl.innerHTML = th;
    tpl.content.querySelectorAll("a").forEach((a, i) => {
      if (!a.hasAttribute("href") && u.anchors[i]) u.anchors[i].forEach(([n, v]) => a.setAttribute(n, v));
    });
    const keep = Array.from(u.el.children).filter((c) => c.hasAttribute("data-i18n-keep"));
    u.el.replaceChildren(...keep, tpl.content);
    u.el.lang = "th";
  }

  function setLang(next, { save = true } = {}) {
    next = next === "th" ? "th" : "en";
    if (next !== lang) {
      lang = next;
      units.forEach((u) => {
        const th = isTh() && I18N.th[u.key];
        if (th) showThai(u, th);
        else {
          u.el.innerHTML = u.html;
          u.el.removeAttribute("lang");
        }
      });
      attrUnits.forEach(({ el, attr, key, en }) => el.setAttribute(attr, (isTh() && I18N.th[key]) || en));
      cellUnits.forEach(({ el, en }) => (el.dataset.label = (isTh() && I18N.labels[en]) || en));
      document.title = (isTh() && I18N.th["meta.title"]) || titleEn;
      document.documentElement.lang = lang;
      onLangChange.forEach((fn) => fn());
    }
    document.querySelectorAll(".lang-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.documentElement.classList.remove("lang-pending");
    if (save) {
      try {
        localStorage.setItem(I18N.key, lang);
      } catch {
        /* storage blocked: the choice lasts until the page closes */
      }
    }
  }

  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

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

  // Old Phase 2 links keep working: these hashes open the renamed tabs.
  const oldRoutes = { organic: "food", outbound: "outlets", rules: "household" };

  function show(route, { push = true, scroll = true } = {}) {
    if (oldRoutes[route]) {
      route = oldRoutes[route];
      history.replaceState(null, "", "#" + route);
      push = false;
    }
    // A Phase 1 part (#sort, #setup …) opens Phase 1 and scrolls to that part.
    const part = route && !subIds.includes(route) && document.getElementById(route);
    const inBins = part && part.matches("#panel-bins .part");
    if (inBins) {
      select(topTabs, topTabs.find((t) => t.dataset.panel === "bins"));
      if (push && location.hash.slice(1) !== route) history.pushState(null, "", "#" + route);
      requestAnimationFrame(() => part.scrollIntoView({ behavior: motion(), block: "start" }));
      markPart(route);
      return;
    }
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

  // Links to a Phase 1 part (the rail, "back to top", Phase 2's link to
  // #sources) route through show() so every browser lands on the part.
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const id = a.getAttribute("href").slice(1);
    const target = id && document.getElementById(id);
    if (id !== "bins" && !(target && target.matches("#panel-bins .part"))) return;
    e.preventDefault();
    show(id);
  });

  // ── Phase 1 rail: mark the part you are reading, keep its pill in view ──
  const railList = document.querySelector("#panel-bins .rail ol");
  const railLinks = Array.from(document.querySelectorAll("#panel-bins .rail a"));
  const railParts = railLinks.map((a) => document.getElementById(a.hash.slice(1)));
  const railBar = document.querySelector("#panel-bins .subnav");
  const toTop = document.querySelector(".to-top");
  const phoneWidth = window.matchMedia("(max-width: 700px)");
  let currentPart = null;

  function keepInView(scroller, el) {
    const box = scroller.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.left < box.left || r.right > box.right) {
      scroller.scrollBy({ left: r.left - box.left - 16, behavior: motion() });
    }
  }

  function markPart(id) {
    if (id === currentPart) return;
    currentPart = id;
    railLinks.forEach((a) => {
      const on = a.hash.slice(1) === id;
      if (on) {
        a.setAttribute("aria-current", "true");
        keepInView(railList, a);
      } else a.removeAttribute("aria-current");
    });
  }

  let spyQueued = false;
  function spy() {
    spyQueued = false;
    if (document.getElementById("panel-bins").hidden) return;
    const line = 52 + railBar.offsetHeight + 24;
    let id = null;
    railParts.forEach((part) => {
      if (part.getBoundingClientRect().top <= line) id = part.id;
    });
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atEnd) id = railParts[railParts.length - 1].id;
    markPart(id);
    toTop.hidden = !(phoneWidth.matches && railParts[1].getBoundingClientRect().top < window.innerHeight);
  }
  window.addEventListener("scroll", () => {
    if (!spyQueued) { spyQueued = true; requestAnimationFrame(spy); }
  }, { passive: true });
  window.addEventListener("resize", spy);

  window.addEventListener("popstate", () =>
    show(location.hash.slice(1), { push: false, scroll: false }),
  );

  // ── Checklists (localStorage) ──────────────────────────────
  // Each .checklist[data-store] saves under its own namespaced key (all of
  // unknown-x0.github.io shares one localStorage), keyed by each step's
  // data-key rather than its position, and shows its own progress bar.
  function readStore(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || {};
    } catch {
      return {};
    }
  }

  function setUpChecklist(list) {
    const key = list.dataset.store;
    const boxes = Array.from(list.querySelectorAll('input[type="checkbox"]'));
    let saved = readStore(key);

    // One-time migration from the first version's position-based keys.
    if (key === "hwms.checklist.v1") {
      boxes.forEach((cb, i) => {
        const old = localStorage.getItem("check_" + i);
        if (old !== null) {
          if (old === "true") saved[cb.dataset.key] = true;
          localStorage.removeItem("check_" + i);
        }
      });
      localStorage.setItem(key, JSON.stringify(saved));
    }

    const bar = document.createElement("div");
    bar.className = "progress-bar-wrap";
    bar.innerHTML = `
      <div class="progress-bar-inner">
        <span class="progress-label" aria-live="polite"></span>
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill"></div></div>
      </div>`;
    const label = bar.querySelector(".progress-label");
    const track = bar.querySelector(".progress-track");
    label.id = key.replace(/\W/g, "-") + "-label";
    track.setAttribute("aria-labelledby", label.id);
    list.before(bar);

    function update() {
      const done = boxes.filter((c) => c.checked).length;
      const pct = Math.round((done / boxes.length) * 100);
      bar.querySelector(".progress-fill").style.width = pct + "%";
      track.setAttribute("aria-valuenow", pct);
      const thLabel = isTh() && I18N.ui.progressLabels && I18N.ui.progressLabels[list.dataset.label];
      label.textContent = thLabel
        ? I18N.ui.progress.replace("{label}", thLabel).replace("{done}", done).replace("{total}", boxes.length)
        : `${list.dataset.label}: ${done} / ${boxes.length} steps done`;
      if (thLabel) label.lang = "th";
      else label.removeAttribute("lang");
    }
    onLangChange.push(update);

    boxes.forEach((cb) => {
      if (saved[cb.dataset.key]) cb.checked = true;
      cb.addEventListener("change", () => {
        saved = readStore(key);
        if (cb.checked) saved[cb.dataset.key] = true;
        else delete saved[cb.dataset.key];
        localStorage.setItem(key, JSON.stringify(saved));
        update();
      });
    });
    update();
  }

  document.querySelectorAll(".checklist[data-store]").forEach(setUpChecklist);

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
        ".card",
      )
      .forEach((el) => {
        el.classList.add("reveal");
        revealObserver.observe(el);
      });
  }

  observeRevealTargets();

  // ── Stream card yes/no lists: closed on phones, open on wider screens ──
  // Printing shows every card, whatever was on screen.
  window.addEventListener("beforeprint", () => {
    document
      .querySelectorAll(".reveal")
      .forEach((el) => el.classList.add("revealed"));
  });
  window.addEventListener("afterprint", () => {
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

  // ── Phase 1: "Where does it go?" finder ─────────────────────
  // Items from the four-bin guide plus common Thai household items.
  const BINS = {
    organic: ["Green · organic", "organic"],
    sell: ["Yellow · sell bag", "recycle"],
    drop: ["Yellow · drop-off bag", "recycle"],
    general: ["Blue · general", "general"],
    hazard: ["Orange · hazardous", "hazard"],
    infectious: ["Not these bins · infectious", "infectious"],
  };
  // [Thai, English, bin, note]; the Thai notes and bin labels are in i18n.js
  const ITEMS = [
    ["เศษอาหาร ข้าว กับข้าว", "food scraps, rice, leftovers", "organic", "Drain liquids first."],
    ["เปลือกผลไม้ เศษผัก", "fruit peels, vegetable scraps", "organic"],
    ["กากกาแฟ ใบชา", "coffee grounds, tea leaves", "organic"],
    ["เปลือกไข่", "eggshells", "organic"],
    ["กระดูก ก้างปลา", "bones, fish bones", "organic"],
    ["ใบไม้ กิ่งไม้เล็ก", "leaves, small twigs", "organic"],
    ["พวงมาลัย ดอกไม้ไหว้พระ", "garlands, offering flowers", "organic", "Take off string, plastic and pins first."],
    ["น้ำแกง น้ำซุป", "soup, curry liquid", "organic", "Pour the liquid off through a strainer; solids go in the green bin."],
    ["ขวดพลาสติก ขวดน้ำ", "plastic bottles, water bottles, PET", "sell", "Empty and crush."],
    ["ขวดแก้ว โหลแก้ว", "glass bottles, jars", "sell", "Empty and rinse."],
    ["กระป๋องอลูมิเนียม กระป๋องเหล็ก", "aluminium cans, tin cans, metal cans", "sell", "The best price: about 58 baht/kg at an aggregator (16 Dec 2026, Sources row 49)."],
    ["กระดาษ หนังสือพิมพ์ กระดาษเขียน", "paper, newspaper, office paper", "sell", "Keep dry."],
    ["กล่องกระดาษ ลัง", "cardboard boxes, shipping boxes", "sell", "Flatten."],
    ["น้ำมันพืชใช้แล้ว", "used cooking oil", "sell", "Cool it, pour into a sealed bottle; buyers pay for it. Never down the sink."],
    ["กล่องนม กล่องเครื่องดื่ม", "milk cartons, drink cartons, UHT", "drop", "Rinse and flatten."],
    ["ถุงพลาสติกสะอาด", "clean plastic bags, film", "drop", "Dirty bags go in general."],
    ["แก้วพลาสติก", "plastic cups", "drop", "Rinse first."],
    ["กล่องข้าวพลาสติก กล่องเดลิเวอรี่", "plastic food boxes, delivery boxes", "drop", "Rinse first; if it stays greasy, general."],
    ["ซองขนม ซองบะหมี่กึ่งสำเร็จรูป", "snack packets, instant noodle packets", "general"],
    ["กล่องโฟม", "foam boxes, styrofoam", "general"],
    ["ทิชชู่ ผ้าเปียก", "tissues, wet wipes", "general"],
    ["ถุงพลาสติกเปื้อนอาหาร", "dirty plastic bags", "general"],
    ["หลอดดูด ช้อนส้อมพลาสติก", "straws, plastic cutlery", "general"],
    ["แก้วกาแฟกระดาษเคลือบ", "coated paper cups, coffee cups", "general"],
    ["ซองซอส ซองเครื่องปรุง", "sauce sachets", "general"],
    ["ตะเกียบ ไม้เสียบ", "chopsticks, skewers", "general"],
    ["ผ้าอ้อม", "diapers, nappies", "general"],
    ["ใบเสร็จ", "receipts", "general", "Thermal paper does not recycle."],
    ["ถ่านไฟฉาย แบตเตอรี่", "batteries", "hazard", "Tape the terminals."],
    ["หลอดไฟ หลอดฟลูออเรสเซนต์", "light bulbs, fluorescent tubes, LED", "hazard", "Don't break them."],
    ["กระป๋องสเปรย์", "spray cans, aerosols", "hazard"],
    ["สี ทินเนอร์ ภาชนะสารเคมี", "paint, thinner, chemical containers, pesticide", "hazard"],
    ["ยาหมดอายุ", "expired medicine", "hazard"],
    ["สายชาร์จ โทรศัพท์เก่า อุปกรณ์ไฟฟ้าชิ้นเล็ก", "chargers, old phones, small electronics", "hazard"],
    ["หน้ากากอนามัย เข็มฉีดยา ผ้าพันแผล", "masks, syringes, wound dressings", "infectious", "Seal in its own bag, label it as infectious waste, and hand it over separately."],
  ];

  const finderInput = document.getElementById("finderInput");
  const finderResults = document.getElementById("finderResults");
  // "battery" finds "batteries", "box" finds "boxes": compare singular stems.
  const stem = (text) =>
    text
      .toLowerCase()
      .split(/[\s,/]+/)
      .map((w) => w.replace(/ies$/, "y").replace(/(xes|ses|shes|ches)$/, (m) => m.slice(0, -2)).replace(/s$/, ""))
      .join(" ");

  if (finderInput && finderResults) {
    const render = () => {
      const q = finderInput.value.trim().toLowerCase();
      const qs = stem(q);
      finderResults.replaceChildren();
      if (!q) return;
      const hits = ITEMS.filter(
        ([th, en]) =>
          th.includes(q) || en.toLowerCase().includes(q) || stem(en).includes(qs),
      ).slice(0, 8);
      if (!hits.length) {
        const li = document.createElement("li");
        li.className = "finder-none";
        li.textContent = (isTh() && I18N.ui.none) || "Not listed. Unsure? Blue general bin.";
        thMark(li);
        finderResults.append(li);
        return;
      }
      hits.forEach(([th, en, bin, note]) => {
        const li = document.createElement("li");
        li.className = "finder-hit hit-" + BINS[bin][1];
        const name = document.createElement("span");
        name.className = "finder-item";
        const thai = document.createElement("span");
        thai.lang = "th";
        thai.textContent = th;
        name.append(thai);
        if (!isTh()) name.append(" · " + en);
        const where = document.createElement("strong");
        where.className = "finder-bin";
        where.textContent = (isTh() && I18N.bins[bin]) || BINS[bin][0];
        thMark(where);
        li.append(name, where);
        if (note) {
          const small = document.createElement("small");
          small.textContent = (isTh() && I18N.notes[note]) || note;
          thMark(small);
          li.append(small);
        }
        finderResults.append(li);
      });
    };
    finderInput.addEventListener("input", render);
    onLangChange.push(render);
  }

  // ── Init ────────────────────────────────────────────────────
  // Language first, so the page has its final height before it scrolls to a part.
  setLang(I18N.initial, { save: false });
  show(location.hash.slice(1), { push: false, scroll: false });
  spy();
})();
