// Draws the default link-preview image (Open Graph / social card) to public/og/mike-demar.png.
// 1200×630, the size LinkedIn, Slack and X expect. Rerun after changing the headline or portrait:
// `npm run og`. Case studies don't use this image; they use their own cover (see BaseLayout).
// Uses Playwright's Chromium, already a dev dependency for the test suite.
import { readFile, mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const root = new URL('../', import.meta.url);
const out = new URL('public/og/mike-demar.png', root);

const dataUri = async (path, type) =>
  `data:${type};base64,${(await readFile(new URL(path, root))).toString('base64')}`;

const font = await dataUri(
  'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
  'font/woff2',
);
const portrait = await dataUri('src/assets/portrait.jpg', 'image/jpeg');

// Colours are the light theme's tokens (src/styles/tokens.css): mist-50, black, slate-600, violet-600.
const html = `<!doctype html>
<html><head><style>
  @font-face { font-family: Geist; src: url(${font}) format('woff2'); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; display: grid; grid-template-columns: 1fr auto;
    align-items: center; gap: 72px; padding: 80px 96px;
    font-family: Geist, sans-serif; background: #f4f7fe; color: #000;
    border-bottom: 12px solid #4b35c9;
  }
  .text { display: grid; gap: 28px; }
  .hello { font-size: 34px; font-weight: 500; color: #5f6470; }
  h1 { font-size: 64px; line-height: 1.08; font-weight: 600; letter-spacing: -0.02em; max-width: 16ch; }
  .role { font-size: 28px; color: #5f6470; }
  img { width: 300px; height: 300px; border-radius: 50%; object-fit: cover; border: 1px solid #e2e8f0; }
</style></head><body>
  <div class="text">
    <p class="hello">Mike DeMar</p>
    <h1>I design at the intersection of hardware, software, and AI.</h1>
    <p class="role">Lead UX Designer at Lenovo · mikedemar.com</p>
  </div>
  <img src="${portrait}" alt="">
</body></html>`;

await mkdir(new URL('public/og/', root), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => globalThis.document.fonts.ready);
await page.screenshot({ path: out.pathname });
await browser.close();
console.log(`Wrote ${out.pathname}`);
