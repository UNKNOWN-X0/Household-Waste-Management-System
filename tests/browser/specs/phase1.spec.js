// Phase 1 (#bins): finder, contents bar, deep links, questions, checklist, print, PDF.
import { test, expect, open, PART_IDS, PHASE1_STORE, box, stubPrint, expectInView } from "./helpers.js";

test.describe("finder", () => {
  const ask = async (page, text) => {
    await open(page, "bins");
    await page.locator("#finderInput").fill(text);
    return page.locator("#finderResults");
  };

  test("finds an item by its Thai name and by its English name, in the right bin", async ({ page }) => {
    let results = await ask(page, "ขวดน้ำ");
    await expect(results.locator(".finder-hit.hit-recycle").first()).toBeVisible();
    await page.locator("#finderInput").fill("water bottle");
    await expect(results.locator(".finder-hit.hit-recycle").first()).toBeVisible();
    await page.locator("#finderInput").fill("diaper");
    await expect(results.locator(".finder-hit.hit-general").first()).toBeVisible();
    await page.locator("#finderInput").fill("battery");
    await expect(results.locator(".finder-hit.hit-hazard").first()).toBeVisible();
  });

  test("a plural finds the same item as the singular", async ({ page }) => {
    const results = await ask(page, "batteries");
    await expect(results.locator(".finder-hit.hit-hazard").first()).toBeVisible();
    await page.locator("#finderInput").fill("boxes");
    await expect(results.locator(".finder-hit").first()).toBeVisible();
    await page.locator("#finderInput").fill("box");
    await expect(results.locator(".finder-hit").first()).toBeVisible();
  });

  test("an unknown item says it is not listed, and clearing the box clears the answer", async ({ page }) => {
    const results = await ask(page, "qzxqzxqzx");
    await expect(results.locator(".finder-none")).toHaveCount(1);
    await expect(results.locator(".finder-hit")).toHaveCount(0);
    await page.locator("#finderInput").fill("");
    await expect(results.locator("li")).toHaveCount(0);
  });
});

test.describe("deep links and the contents bar", () => {
  for (const id of PART_IDS) {
    test(`#${id} opens Phase 1, lands on the part and marks it in the bar`, async ({ page }) => {
      await open(page, id);
      await expect(page.locator("#tab-bins")).toHaveAttribute("aria-selected", "true");
      await expect(page.locator("#panel-bins")).toBeVisible();
      await expect(page.locator("#panel-plan")).toBeHidden();
      await expectInView(page, page.locator("#" + id));
      await expect(page.locator(`#panel-bins .rail a[href="#${id}"]`)).toHaveAttribute("aria-current", "true");
      await expect(page.locator("#panel-bins .rail a[aria-current]")).toHaveCount(1);
    });
  }

  test("clicking a contents link moves to the part and changes the address", async ({ page }) => {
    await open(page, "bins");
    await page.locator('#panel-bins .rail a[href="#faq"]').click();
    await expect(page).toHaveURL(/#faq$/);
    await expectInView(page, page.locator("#faq"));
    await expect(page.locator('#panel-bins .rail a[href="#faq"]')).toHaveAttribute("aria-current", "true");
  });

  test("the bar follows the reader down the page and stays at the top", async ({ page }) => {
    await open(page, "bins");
    for (const id of ["setup", "faq", "why"]) {
      await page.evaluate((i) => document.getElementById(i).scrollIntoView(), id);
      await expect(page.locator(`#panel-bins .rail a[href="#${id}"]`)).toHaveAttribute("aria-current", "true");
      const top = await page.locator("#panel-bins .subnav").evaluate((el) => el.getBoundingClientRect().top);
      expect(top).toBeGreaterThanOrEqual(0);
      expect(top).toBeLessThan(120);
    }
  });
});

test("every question opens and closes", async ({ page }) => {
  await open(page, "faq");
  const questions = page.locator("#faq details.faq");
  const n = await questions.count();
  expect(n).toBeGreaterThan(3);
  for (let i = 0; i < n; i++) {
    const q = questions.nth(i);
    await q.locator("summary").click();
    await expect(q).toHaveJSProperty("open", true);
    await q.locator("summary").click();
    await expect(q).toHaveJSProperty("open", false);
  }
});

test("the starter checklist keeps its ticks and its progress across a reload", async ({ page }) => {
  await open(page, "setup");
  const bar = page.locator(`.checklist[data-store="${PHASE1_STORE}"]`).locator("xpath=preceding-sibling::div[1]").getByRole("progressbar");
  const total = await page.locator(`.checklist[data-store="${PHASE1_STORE}"] input`).count();
  await box(page, PHASE1_STORE, "four-bins").check();
  await box(page, PHASE1_STORE, "walkthrough").check();
  await expect(bar).toHaveAttribute("aria-valuenow", String(Math.round((2 / total) * 100)));
  await page.reload();
  await expect(box(page, PHASE1_STORE, "four-bins")).toBeChecked();
  await expect(box(page, PHASE1_STORE, "walkthrough")).toBeChecked();
  await expect(box(page, PHASE1_STORE, "place-bins")).not.toBeChecked();
  await expect(bar).toHaveAttribute("aria-valuenow", String(Math.round((2 / total) * 100)));
  await box(page, PHASE1_STORE, "four-bins").uncheck();
  await page.reload();
  await expect(box(page, PHASE1_STORE, "four-bins")).not.toBeChecked();
  await expect(box(page, PHASE1_STORE, "walkthrough")).toBeChecked();
});

test("Print this guide prints the bin cards, set-up and rhythm, and nothing else", async ({ page }) => {
  await stubPrint(page);
  await open(page, "bins");
  await page.locator("#panel-bins .page-intro [data-print]").click();
  expect(await page.evaluate(() => window.__printed)).toBe(true);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("#panel-bins .bin-card").first()).toBeVisible();
  await expect(page.locator("#setup")).toBeVisible();
  await expect(page.locator("#routine .rhythm-table")).toBeVisible();
  for (const hidden of [".nav", "#panel-bins .subnav", "#finderInput", "#faq", "#why", "#sources", "#panel-plan", `.checklist[data-store="${PHASE1_STORE}"]`, ".bin-more"]) {
    for (const el of await page.locator(hidden).all()) await expect(el, hidden).toBeHidden();
  }
});

test("the printable sign link answers with a PDF", async ({ page, request }) => {
  await open(page, "bins");
  const links = page.locator('#panel-bins a[href$=".pdf"][download]');
  expect(await links.count()).toBeGreaterThanOrEqual(1);
  const hrefs = new Set(await links.evaluateAll((as) => as.map((a) => a.getAttribute("href"))));
  for (const href of hrefs) {
    const res = await request.get("/" + href);
    expect(res.status(), href).toBe(200);
    expect(res.headers()["content-type"], href).toContain("application/pdf");
  }
});
