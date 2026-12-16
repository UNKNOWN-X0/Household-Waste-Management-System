// Phase 2 (#plan): every hash opens its section, old links still work,
// Back/Forward, the phase tabs, and the onboarding checklist. Nothing here
// depends on how Phase 2 is laid out inside the panel.
import { test, expect, open, SUB_IDS, ONBOARDING_STORE, box, section, expectInView } from "./helpers.js";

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

test("Back and Forward step through the sections visited", async ({ page }) => {
  await open(page, "overview");
  for (const id of ["food", "outlets"]) {
    await page.evaluate((i) => (location.hash = i), id);
    await expect(section(page, id)).toBeVisible();
  }
  await page.goBack();
  await expect(page).toHaveURL(/#food$/);
  await expect(section(page, "food")).toBeVisible();
  await expect(section(page, "outlets")).toBeHidden();
  await page.goBack();
  await expect(page).toHaveURL(/#overview$/);
  await expect(section(page, "overview")).toBeVisible();
  await page.goForward();
  await expect(page).toHaveURL(/#food$/);
  await expect(section(page, "food")).toBeVisible();
});

test("the phase tabs switch panels and Phase 2 returns to the section you left", async ({ page }) => {
  await open(page, "food");
  await page.locator("#tab-bins").click();
  await expect(page.locator("#panel-bins")).toBeVisible();
  await expect(page.locator("#panel-plan")).toBeHidden();
  await expect(page).toHaveURL(/#bins$/);
  await page.locator("#tab-plan").click();
  await expect(page.locator("#panel-plan")).toBeVisible();
  await expect(page).toHaveURL(/#food$/);
  await page.goBack();
  await expect(page.locator("#panel-bins")).toBeVisible();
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
