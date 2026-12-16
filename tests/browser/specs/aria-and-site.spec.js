// What holds for the whole page: ARIA tabs, layout at 390 px, errors and requests.
import { test, expect, open, SUB_IDS, PART_IDS, savedLang, noSideScroll } from "./helpers.js";

test("the phase tabs follow the ARIA tabs pattern", async ({ page }) => {
  await open(page, "bins");
  const list = page.getByRole("tablist").first();
  await expect(list).toHaveAttribute("id", "navTabs");
  const tabs = list.getByRole("tab");
  await expect(tabs).toHaveCount(2);
  const check = async (selected) => {
    for (const [i, tab] of (await tabs.all()).entries()) {
      const on = i === selected;
      await expect(tab).toHaveAttribute("aria-selected", String(on));
      await expect(tab).toHaveAttribute("tabindex", on ? "0" : "-1");
      const panel = page.locator("#" + (await tab.getAttribute("aria-controls")));
      await expect(panel).toHaveAttribute("role", "tabpanel");
      await expect(panel).toHaveAttribute("aria-labelledby", (await tab.getAttribute("id")) ?? "");
      if (on) await expect(panel).toBeVisible();
      else await expect(panel).toBeHidden();
    }
  };
  await check(0);
  await tabs.nth(1).click();
  await check(1);
  await tabs.nth(0).click();
  await check(0);
});

test("arrow keys, Home and End move between the phase tabs", async ({ page }) => {
  await open(page, "bins");
  const tabs = page.locator("#navTabs").getByRole("tab");
  await tabs.nth(0).focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(tabs.nth(1)).toBeFocused();
  await page.keyboard.press("ArrowRight"); // wraps
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Home");
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#panel-bins")).toBeVisible();
});

test("the language buttons are a labelled group of toggle buttons", async ({ page }) => {
  await open(page, "bins");
  await expect(page.getByRole("group").first()).toBeVisible();
  await expect(page.locator(".lang-btn")).toHaveCount(2);
  for (const b of await page.locator(".lang-btn").all()) await expect(b).toHaveAttribute("aria-pressed", /true|false/);
});

// At 390 px nothing may scroll sideways, in either language, on either phase.
// The phone project runs only these; the desktop projects run them too.
for (const lang of ["en", "th"]) {
  for (const route of ["bins", ...SUB_IDS]) {
    test(`@layout ${route} has no sideways scroll (${lang})`, async ({ page }) => {
      await savedLang(page, lang);
      await open(page, route);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      expect(await noSideScroll(page)).toBe(true);
      // and the whole length of the page, since late content can be the wide one
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
          scrollTo(0, y);
          await new Promise((r) => requestAnimationFrame(r));
        }
      });
      expect(await noSideScroll(page)).toBe(true);
    });
  }
}

test("a tour of both phases in both languages loads only the site's own files, with no errors", async ({ page }) => {
  // the shared `watch` fixture fails the test on any page error, console error or outside request
  await open(page, "bins");
  for (const lang of ["th", "en"]) {
    await page.locator(`.lang-btn[data-lang="${lang}"]`).click();
    for (const id of SUB_IDS) {
      await page.evaluate((i) => (location.hash = i), id);
      await expect(page.locator(`#${id}, #sub-${id}`).first()).toBeVisible();
    }
    for (const id of PART_IDS) {
      await page.evaluate((i) => (location.hash = i), id);
      await expect(page.locator("#" + id)).toBeVisible();
    }
    await page.locator("#finderInput").fill("battery");
    await expect(page.locator("#finderResults .finder-hit").first()).toBeVisible();
  }
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});
