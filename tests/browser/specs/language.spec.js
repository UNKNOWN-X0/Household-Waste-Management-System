// The ไทย / EN switch: Thai text, <html lang>, saved choice, and the finder's answers.
import { test, expect, open, LANG_KEY, THAI, LATIN } from "./helpers.js";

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
