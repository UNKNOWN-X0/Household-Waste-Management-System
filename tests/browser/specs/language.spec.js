// The ไทย / EN switch: Thai text, <html lang>, saved choice, and the finder's answers.
import { test, expect, open, LANG_KEY, THAI, LATIN, SUB_IDS, noSideScroll } from "./helpers.js";

const th = (page) => page.locator('.lang-btn[data-lang="th"]');
const en = (page) => page.locator('.lang-btn[data-lang="en"]');

test("the page opens in English the first time", async ({ page }) => {
  await open(page, "bins");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(en(page)).toHaveAttribute("aria-pressed", "true");
  await expect(th(page)).toHaveAttribute("aria-pressed", "false");
});

test("Thai replaces the English text, survives a reload, and EN puts the English back", async ({ page }) => {
  await open(page, "bins");
  const title = page.locator("#faq-title");
  const before = await title.textContent();
  const docTitle = await page.title();
  expect(before).toMatch(LATIN);

  await th(page).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "th");
  await expect(th(page)).toHaveAttribute("aria-pressed", "true");
  await expect(title).toHaveText(THAI);
  await expect(title).not.toHaveText(LATIN);
  expect(await page.title()).not.toBe(docTitle);
  expect(await page.evaluate((k) => localStorage.getItem(k), LANG_KEY)).toBe("th");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "th");
  await expect(page.locator("html")).not.toHaveClass(/lang-pending/);
  await expect(title).toHaveText(THAI);
  await expect(th(page)).toHaveAttribute("aria-pressed", "true");

  await en(page).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(title).toHaveText(before);
  expect(await page.title()).toBe(docTitle);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("the finder answers in the chosen language", async ({ page }) => {
  await open(page, "bins");
  const hit = page.locator("#finderResults .finder-hit").first();
  await page.locator("#finderInput").fill("battery");
  await expect(hit.locator(".finder-bin")).toHaveText(LATIN);
  await expect(hit.locator(".finder-item")).toHaveText(LATIN);

  await th(page).click();
  // the box keeps its text and the answers redraw in Thai
  await expect(page.locator("#finderInput")).toHaveValue("battery");
  await expect(hit.locator(".finder-bin")).toHaveText(THAI);
  await expect(hit.locator(".finder-bin")).not.toHaveText(LATIN);
  await expect(hit.locator(".finder-item")).not.toHaveText(LATIN);

  await page.locator("#finderInput").fill("ขวดน้ำ");
  await expect(page.locator("#finderResults .finder-hit.hit-recycle").first()).toBeVisible();
  await page.locator("#finderInput").fill("qzxqzxqzx");
  await expect(page.locator("#finderResults .finder-none")).toHaveText(THAI);

  await en(page).click();
  await expect(page.locator("#finderResults .finder-none")).toHaveText(LATIN);
});

// ── Phase 2 in Thai ──
// Left in English on purpose, and nothing else: the names of sources inside
// links (publishers and articles, as in Phase 1), the five label cards and the
// bag tags in part 7 (bilingual signs for printing), and that part's closing sign line.
const ENGLISH_ALLOWED = ["#panel-plan a", "#labels .bin-grid", "#labels .tag-grid", "#labels > .note"];
// Proper names written in Latin letters that run to three words.
const NAMES_ALLOWED = ["Zero Waste YOLO", "BKK Waste Pay"];

// What is left of #panel-plan's text once the allowed English is removed.
const planText = (page) =>
  page.locator("#panel-plan").evaluate(
    (panel, [skip, names]) => {
      const copy = panel.cloneNode(true);
      copy.querySelectorAll(skip.join(",").replaceAll("#panel-plan ", "")).forEach((el) => el.remove());
      // one space between text nodes, so words from neighbouring cells and items never run together
      const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
      const parts = [];
      for (let n = walker.nextNode(); n; n = walker.nextNode()) parts.push(n.textContent);
      let text = parts.join(" ");
      for (const n of names) text = text.replaceAll(n, " ");
      return text.replace(/\s+/g, " ");
    },
    [ENGLISH_ALLOWED, NAMES_ALLOWED],
  );
// Three or more Latin words in a row is a sentence nobody translated.
const ENGLISH_RUN = /[A-Za-z][A-Za-z'’.\-]*(?:\s+[A-Za-z][A-Za-z'’.\-]*){2,}/g;

test.describe("Phase 2 in Thai", () => {
  test("no English sentence is left in Phase 2, and the rail and part titles read in Thai", async ({ page }) => {
    await open(page, "plan");
    // the English page does have sentences for the check to find
    expect((await planText(page)).match(ENGLISH_RUN)?.length).toBeGreaterThan(100);

    await th(page).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "th");
    expect(await planText(page)).toMatch(THAI);
    expect((await planText(page)).match(ENGLISH_RUN) ?? []).toEqual([]);

    // the rail: the part number stays, the name is Thai
    const items = page.locator("#panel-plan .rail-item");
    await expect(items).toHaveCount(SUB_IDS.length);
    for (const [i, id] of SUB_IDS.entries()) {
      await expect(items.nth(i).locator(".part-num")).toHaveText(String(i + 1));
      await expect(items.nth(i)).toHaveText(THAI);
      await expect(items.nth(i)).not.toHaveText(LATIN);
      // and so is the title of the part itself, with its number kept
      await expect(page.locator(`#${id}-title`)).toHaveText(THAI);
      await expect(page.locator(`#${id}-title`)).not.toHaveText(LATIN);
      await expect(page.locator(`#${id}-title .part-num`)).toHaveText(String(i + 1));
    }

    // table cells, the phone-width cell labels, and the checklist progress
    await expect(page.locator("#outlets .rhythm-table th").first()).not.toHaveText(LATIN);
    const cells = page.locator("#panel-plan td[data-label]");
    for (const label of await cells.evaluateAll((els) => els.map((el) => el.dataset.label))) expect(label).toMatch(THAI);
    await expect(page.locator("#household .progress-label")).toHaveText(THAI);

    // the figures survive the translation
    await expect(page.locator("#outlets .rhythm-table").last()).toContainText("58.00");
    await expect(page.locator("#overview .compare-table")).toContainText("96–98%");
  });

  test("source links and the bilingual labels are untouched in Thai", async ({ page }) => {
    await open(page, "plan");
    const links = () => page.locator("#panel-plan a").evaluateAll((as) => as.map((a) => [a.getAttribute("href"), a.textContent]));
    const labels = () => page.locator("#labels .bin-grid, #labels .tag-grid").evaluateAll((els) => els.map((el) => el.innerHTML));
    const before = { links: await links(), labels: await labels() };
    expect(before.links.length).toBeGreaterThan(60);

    await th(page).click();
    await expect(page.locator("#overview-title")).toHaveText(THAI);
    const during = await links();
    // every link keeps its address and its position; the few that name a part or the sources are Thai
    expect(during.map(([href]) => href)).toEqual(before.links.map(([href]) => href));
    expect(await labels()).toEqual(before.labels);
  });

  test("EN puts the English back, character for character", async ({ page }) => {
    await open(page, "plan");
    const panel = page.locator("#panel-plan");
    const before = await panel.innerHTML();

    await th(page).click();
    await expect(page.locator("#overview-title")).toHaveText(THAI);
    expect(await panel.innerHTML()).not.toBe(before);

    await en(page).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    expect(await panel.innerHTML()).toBe(before);
    expect(await page.locator("#overview-title").textContent()).toMatch(/Overview/);
  });

  test("a saved Thai choice opens Phase 2 in Thai after a reload", async ({ page }) => {
    await open(page, "plan");
    await th(page).click();
    await page.reload();
    await expect(page.locator("html")).not.toHaveClass(/lang-pending/);
    await expect(page.locator("#streams-title")).toHaveText(THAI);
    expect((await planText(page)).match(ENGLISH_RUN) ?? []).toEqual([]);
  });

  test("@layout Phase 2 in Thai fits 390 px with no sideways scroll", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, "plan");
    await th(page).click();
    await expect(page.locator("#overview-title")).toHaveText(THAI);
    expect(await noSideScroll(page)).toBe(true);
    // the wide parts: the tables, the five label cards and the bag tags
    for (const id of SUB_IDS) {
      await page.locator("#" + id).scrollIntoViewIfNeeded();
      expect(await noSideScroll(page), `#${id}`).toBe(true);
    }
  });
});
