// Shared steps for the browser specs.
import { test as base, expect } from "@playwright/test";

export const PART_IDS = ["sort", "setup", "routine", "faq", "why", "sources"];
export const SUB_IDS = ["overview", "streams", "food", "outlets", "household", "roadmap", "labels"];
export const LANG_KEY = "hwms.lang.v1";
export const PHASE1_STORE = "hwms.phase1.v1";
export const ONBOARDING_STORE = "hwms.checklist.v1";
export const THAI = /[฀-๿]/;
export const LATIN = /[A-Za-z]/;

// Every test also fails on a page error, a console error (a 404 for a font or
// script logs one), or a request to anything but the site's own origin: the
// README promises the page loads only its own files.
export const test = base.extend({
  watch: [
    async ({ page, baseURL }, use) => {
      const errors = [];
      const outside = [];
      page.on("pageerror", (e) => errors.push(`pageerror: ${e}`));
      page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
      page.on("request", (r) => {
        const url = r.url();
        if (!url.startsWith(baseURL) && !/^(data|blob|about):/.test(url)) outside.push(url);
      });
      await use();
      expect(outside, "requests outside the site").toEqual([]);
      expect(errors, "page and console errors").toEqual([]);
    },
    { auto: true },
  ],
});
export { expect };

// Start in a language the way a returning reader would have it saved.
export const savedLang = (page, lang) => page.addInitScript(([k, v]) => localStorage.setItem(k, v), [LANG_KEY, lang]);

// Open a route (a hash) and wait until the page has run its start-up.
export async function open(page, route = "") {
  await page.goto("/" + (route && "#" + route));
  await expect(page.locator("html")).not.toHaveClass(/lang-pending/);
}

// The checklist box for a data-key inside the list that saves under `store`.
export const box = (page, store, key) => page.locator(`.checklist[data-store="${store}"] input[data-key="${key}"]`);

// Replace window.print so a [data-print] button can be clicked in a test: the
// page's own handler still marks what to print, and the test then looks at it
// under print media.
export const stubPrint = (page) => page.addInitScript(() => (window.print = () => (window.__printed = true)));

export const noSideScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

// A Phase 2 section by its hash. Today the section is #sub-<id>; a rebuilt
// Phase 2 may put the id on the part itself, so either one counts.
export const section = (page, id) => page.locator(`#${id}, #sub-${id}`).first();

// Wait until an element's top edge is on screen (the page scrolls to it after start-up).
export const expectInView = (page, locator) =>
  expect
    .poll(() => locator.evaluate((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }))
    .toBe(true);
