// Phase 2 (#plan): one page of numbered parts with the same rail as Phase 1.
// Every hash opens its part, old links still work, the rail lists, jumps to and
// follows the parts, Back/Forward, the phase tabs, and the onboarding checklist.
import { test, expect, open, SUB_IDS, ONBOARDING_STORE, box, section, expectInView, noSideScroll } from "./helpers.js";

const OLD = { organic: "food", outbound: "outlets", rules: "household" };

test.describe("hashes", () => {
  for (const id of SUB_IDS) {
    test(`#${id} opens Phase 2 at that section`, async ({ page }) => {
      await open(page, id);
      await expect(page.locator("#tab-plan")).toHaveAttribute("aria-selected", "true");
      await expect(page.locator("#panel-plan")).toBeVisible();
      await expect(page.locator("#panel-bins")).toBeHidden();
      await expect(section(page, id)).toBeVisible();
      await expectInView(page, section(page, id));
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
    });
  }

  for (const [old, now] of Object.entries(OLD)) {
    test(`the old link #${old} lands on #${now}`, async ({ page }) => {
      await open(page, old);
      await expect(page).toHaveURL(new RegExp(`#${now}$`));
      await expect(page.locator("#panel-plan")).toBeVisible();
      await expect(section(page, now)).toBeVisible();
    });
  }

  test("an unknown hash falls back to Phase 1", async ({ page }) => {
    await open(page, "nonsense");
    await expect(page.locator("#panel-bins")).toBeVisible();
    await expect(page.locator("#tab-bins")).toHaveAttribute("aria-selected", "true");
  });
});

test("@webkit Back and Forward step through the parts visited", async ({ page }) => {
  await open(page, "overview");
  const rail = page.locator("#panel-plan .rail");
  for (const id of ["food", "outlets"]) {
    await rail.locator(`a[href="#${id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expectInView(page, section(page, id));
  }
  await page.goBack();
  await expect(page).toHaveURL(/#food$/);
  await expectInView(page, section(page, "food"));
  await expect(rail.locator('a[href="#food"]')).toHaveAttribute("aria-current", "true");
  await page.goBack();
  await expect(page).toHaveURL(/#overview$/);
  await expectInView(page, section(page, "overview"));
  await page.goForward();
  await expect(page).toHaveURL(/#food$/);
  await expectInView(page, section(page, "food"));
  // the parts are one page, so leaving one never hides the others
  for (const id of SUB_IDS) await expect(section(page, id)).toBeVisible();
});

test("@webkit the phase tabs switch panels, and Phase 2 opens at its top", async ({ page }) => {
  await open(page, "food");
  await page.locator("#tab-bins").click();
  await expect(page.locator("#panel-bins")).toBeVisible();
  await expect(page.locator("#panel-plan")).toBeHidden();
  await expect(page).toHaveURL(/#bins$/);
  await page.locator("#tab-plan").click();
  await expect(page.locator("#panel-plan")).toBeVisible();
  await expect(page.locator("#tab-plan")).toHaveAttribute("aria-selected", "true");
  await expect(page).toHaveURL(/#plan$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect(page.locator("#panel-bins")).toBeVisible();
});

// Phase 2 is one page of numbered parts with the same rail Phase 1 has.
test.describe("the Phase 2 rail", () => {
  const rail = (page) => page.locator("#panel-plan .rail");
  const link = (page, id) => rail(page).locator(`a[href="#${id}"]`);

  test("there are no sub-tabs: every part is on the page at once", async ({ page }) => {
    await open(page, "plan");
    await expect(page.locator("#panel-plan [role=tab], #panel-plan [role=tablist], #panel-plan [role=tabpanel]")).toHaveCount(0);
    for (const id of SUB_IDS) await expect(section(page, id)).toBeVisible();
  });

  test("it lists the numbered parts in page order, each linking to its part", async ({ page }) => {
    await open(page, "plan");
    await expect(page.locator("#panel-plan nav.rail")).toHaveAttribute("aria-label", /.+/);
    const links = rail(page).locator("a");
    await expect(links).toHaveCount(SUB_IDS.length);
    const hrefs = await links.evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs).toEqual(SUB_IDS.map((id) => "#" + id));
    for (const [i, id] of SUB_IDS.entries()) {
      const n = String(i + 1);
      await expect(links.nth(i).locator(".part-num")).toHaveText(n);
      // the heading of the part carries the same number as its rail entry
      await expect(section(page, id).locator("h2 .part-num")).toHaveText(n);
    }
    const tops = await Promise.all(SUB_IDS.map((id) => section(page, id).evaluate((el) => el.getBoundingClientRect().top + scrollY)));
    expect(tops).toEqual([...tops].sort((a, b) => a - b));
  });

  for (const id of SUB_IDS) {
    test(`@webkit clicking ${id} scrolls to it and marks it`, async ({ page }) => {
      await open(page, "plan");
      await link(page, id).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expectInView(page, section(page, id));
      await expect(link(page, id)).toHaveAttribute("aria-current", "true");
      await expect(rail(page).locator("a[aria-current]")).toHaveCount(1);
    });
  }

  test("@webkit scroll-spy follows the reader down the page, and the rail stays at the top", async ({ page }) => {
    await open(page, "plan");
    for (const id of SUB_IDS) {
      await page.evaluate((i) => document.getElementById(i).scrollIntoView(), id);
      await expect(link(page, id)).toHaveAttribute("aria-current", "true");
      await expect(rail(page).locator("a[aria-current]")).toHaveCount(1);
      const top = await page.locator("#panel-plan .subnav").evaluate((el) => el.getBoundingClientRect().top);
      expect(top).toBeGreaterThanOrEqual(0);
      expect(top).toBeLessThan(120);
    }
    // and back up again
    await page.evaluate(() => document.getElementById("food").scrollIntoView());
    await expect(link(page, "food")).toHaveAttribute("aria-current", "true");
  });

  test("@webkit the old #rules link lands on Household and marks it in the rail", async ({ page }) => {
    await open(page, "rules");
    await expect(page).toHaveURL(/#household$/);
    await expect(page.locator("#panel-plan")).toBeVisible();
    await expectInView(page, section(page, "household"));
    await expect(link(page, "household")).toHaveAttribute("aria-current", "true");
  });

  test("@webkit following an old #rules link in the page leaves no #rules entry to go Back to", async ({ page }) => {
    await open(page, "bins");
    await page.evaluate(() => (location.hash = "rules"));
    await expect(page).toHaveURL(/#household$/);
    await expectInView(page, section(page, "household"));
    await page.goBack();
    await expect(page).toHaveURL(/#bins$/);
    await expect(page.locator("#panel-bins")).toBeVisible();
  });

  test("@layout the rail and the page fit 390 px with no sideways scroll", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, "plan");
    const fits = await rail(page).evaluate((nav) => {
      const r = nav.getBoundingClientRect();
      return r.left >= 0 && r.right <= innerWidth;
    });
    expect(fits).toBe(true);
    expect(await noSideScroll(page)).toBe(true);
    // the rail may scroll inside itself, never the page; reaching the last part keeps it so
    await link(page, "labels").click();
    await expect(link(page, "labels")).toHaveAttribute("aria-current", "true");
    await expectInView(page, link(page, "labels"));
    expect(await noSideScroll(page)).toBe(true);
  });
});

test("the onboarding checklist keeps its ticks and progress across a reload", async ({ page }) => {
  await open(page, "household");
  const list = page.locator(`.checklist[data-store="${ONBOARDING_STORE}"]`);
  const bar = list.locator("xpath=preceding-sibling::div[1]").getByRole("progressbar");
  const total = await list.locator("input").count();
  await box(page, ONBOARDING_STORE, "family-meeting").check();
  await expect(bar).toHaveAttribute("aria-valuenow", String(Math.round(100 / total)));
  await page.reload();
  await expect(box(page, ONBOARDING_STORE, "family-meeting")).toBeChecked();
  await expect(bar).toHaveAttribute("aria-valuenow", String(Math.round(100 / total)));
  await box(page, ONBOARDING_STORE, "family-meeting").uncheck();
  await page.reload();
  await expect(box(page, ONBOARDING_STORE, "family-meeting")).not.toBeChecked();
});

test("old check_N keys are moved into the onboarding checklist and removed", async ({ page }) => {
  await open(page, "household");
  const keys = await page.locator(`.checklist[data-store="${ONBOARDING_STORE}"] input`).evaluateAll((els) => els.map((e) => e.dataset.key));
  expect(keys.length).toBeGreaterThan(2);
  // the first page's keys, written as the old version did, then loaded afresh
  await page.evaluate(() => {
    localStorage.removeItem("hwms.checklist.v1");
    localStorage.setItem("check_1", "true");
    localStorage.setItem("check_2", "false");
  });
  await page.reload();
  await expect(box(page, ONBOARDING_STORE, keys[1])).toBeChecked();
  await expect(box(page, ONBOARDING_STORE, keys[2])).not.toBeChecked();
  await expect(box(page, ONBOARDING_STORE, keys[0])).not.toBeChecked();
  const stored = await page.evaluate(() => ({
    one: localStorage.getItem("check_1"),
    two: localStorage.getItem("check_2"),
    saved: JSON.parse(localStorage.getItem("hwms.checklist.v1")),
  }));
  expect(stored.one).toBeNull();
  expect(stored.two).toBeNull();
  expect(stored.saved).toEqual({ [keys[1]]: true });
});

test("the Labels print button prints only the labels", async ({ page }) => {
  await page.addInitScript(() => (window.print = () => (window.__printed = true)));
  await open(page, "labels");
  await page.locator("#panel-plan [data-print]").click();
  expect(await page.evaluate(() => window.__printed)).toBe(true);
  await page.emulateMedia({ media: "print" });
  await expect(section(page, "labels")).toBeVisible();
  await expect(page.locator("#panel-bins")).toBeHidden();
  await expect(section(page, "streams")).toBeHidden();
});
