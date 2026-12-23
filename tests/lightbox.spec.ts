import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const page_ = '/work/smart-share/';

test('clicking an image card opens the full-screen viewer', async ({ page }) => {
  await page.goto(page_);
  const card = page.locator('[data-lightbox]').first();
  await card.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('[data-image]')).toHaveAttribute('src', /\.webp/);
  await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused();
  const box = await dialog.boundingBox();
  const vp = page.viewportSize()!;
  expect(box!.width).toBe(vp.width);
  expect(box!.height).toBe(vp.height);
});

test('viewer works by keyboard and returns focus on Escape', async ({ page }) => {
  await page.goto(page_);
  const card = page.locator('[data-lightbox]').nth(1);
  await card.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  const count = dialog.locator('[data-count]');
  const first = await count.textContent();
  await page.keyboard.press('ArrowRight');
  await expect(count).not.toHaveText(first!);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(card).toBeFocused();
});

test('actual size toggle switches the image to natural size', async ({ page }) => {
  await page.goto(page_);
  await page.locator('[data-lightbox]').first().click();
  const dialog = page.getByRole('dialog');
  const zoom = dialog.getByRole('button', { name: 'Actual size' });
  await zoom.click();
  await expect(dialog.getByRole('button', { name: 'Fit to screen' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('arrow keys pan at actual size and change image only when fitted', async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 400 });
  await page.goto(page_);
  await page.locator('[data-lightbox]').first().click();
  const dialog = page.getByRole('dialog');
  const count = dialog.locator('[data-count]');
  const start = (await count.textContent())!;
  const stage = dialog.locator('[data-stage]');
  const scroll = () => stage.evaluate((el) => [el.scrollLeft, el.scrollTop]);

  // Wait for the image, so there is something to pan
  await expect
    .poll(() => dialog.locator('[data-image]').evaluate((i: HTMLImageElement) => i.naturalWidth))
    .toBeGreaterThan(500);
  await dialog.getByRole('button', { name: 'Actual size' }).click();
  await expect(stage).toHaveAttribute('tabindex', '0');

  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowDown');
  const [left, top] = await scroll();
  expect(left).toBeGreaterThan(0);
  expect(top).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowUp');
  expect(await scroll()).toEqual([0, 0]);
  await expect(count).toHaveText(start);

  // Works with the image area itself focused; leaving actual size keeps focus in the viewer
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  expect((await scroll())[0]).toBeGreaterThan(0);
  await dialog.getByRole('button', { name: 'Fit to screen' }).press('Enter');
  await expect(stage).not.toHaveAttribute('tabindex');
  await expect(dialog.getByRole('button', { name: 'Actual size' })).toBeFocused();

  await page.keyboard.press('ArrowRight');
  await expect(count).not.toHaveText(start);
});

test('viewer has no axe violations at actual size', async ({ page }) => {
  await page.goto(page_);
  await page.locator('[data-lightbox]').first().click();
  await page.getByRole('button', { name: 'Actual size' }).click();
  await expect(page.getByRole('button', { name: 'Fit to screen' })).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});

test('hover shows the short label tooltip; Escape hides it', async ({ page, isMobile }) => {
  test.skip(isMobile, 'hover only');
  await page.goto(page_);
  const card = page.locator('[data-lightbox]').first();
  await card.scrollIntoViewIfNeeded();
  await card.hover();
  const tip = card.locator('.tip');
  await expect(tip).toHaveCSS('opacity', '1');
  await page.keyboard.press('Escape');
  await expect(tip).toHaveCSS('opacity', '0');
});

for (const theme of ['light', 'dark']) {
  test(`viewer has no axe violations when open (${theme})`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
    await page.goto(page_);
    await page.locator('[data-lightbox]').first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test('image cards fill edge to edge', async ({ page }) => {
  await page.goto(page_);
  const card = page.locator('[data-lightbox]').first();
  const img = card.locator('img');
  const [c, i] = [await card.boundingBox(), await img.boundingBox()];
  // 1px border on each side
  expect(Math.abs(c!.width - i!.width)).toBeLessThanOrEqual(2);
  expect(Math.abs(c!.height - i!.height)).toBeLessThanOrEqual(2);
});
