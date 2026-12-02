// Renders the share card and the PNG icons. Run from anywhere:
//   node assets/og/render.mjs
// Uses the workspace BrowserTests Playwright install.
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const assets = path.resolve(here, '..');
const require = createRequire(path.resolve(here, '../../../../BrowserTests/package.json'));
const { chromium } = require('@playwright/test');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(`file://${here}/card.html`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(assets, 'og-image.png') });

for (const [name, size] of [['apple-touch-icon.png', 180], ['favicon-32.png', 32]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0}</style><img src="file://${assets}/icon.svg" width="${size}" height="${size}">`);
  await page.screenshot({ path: path.join(assets, name), omitBackground: true });
}
await browser.close();
