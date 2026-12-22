import { test, expect } from '@playwright/test';

const caseStudies = ['/work/smart-share/', '/work/cake-hello-pc/'];

for (const path of caseStudies) {
  test(`${path}: every table-of-contents link has a target`, async ({ page }) => {
    await page.goto(path);
    const ids = await page
      .locator('[data-toc] .toc-list a')
      .evaluateAll((links) => links.map((a) => a.getAttribute('href')!.slice(1)));
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) await expect(page.locator(`#${id}`)).toHaveCount(1);
  });
}

test('home spotlights link to the case study', async ({ page }) => {
  await page.goto('/');
  for (const path of caseStudies) {
    const id = path.split('/')[2];
    const spotlight = page.locator(`#project-${id}`);
    // One named link for assistive tech; the images link to the same page but stay hidden
    await expect(spotlight.getByRole('link', { name: /View case study/ })).toHaveAttribute(
      'href',
      path,
    );
    await expect(spotlight.getByRole('link')).toHaveCount(1);
    const shots = spotlight.locator('a.shot');
    await expect(shots.first()).toHaveAttribute('href', path);
    for (const shot of await shots.all()) await expect(shot).toHaveAttribute('href', path);
  }
});

test('gallery next button advances the count', async ({ page }) => {
  await page.goto('/work/smart-share/');
  // First gallery that has controls (more than one item)
  const gallery = page.locator('[data-gallery]:has([data-count])').first();
  await gallery.scrollIntoViewIfNeeded();
  const count = gallery.locator('[data-count]');
  await expect(count).toHaveText(/^1 of \d+$/);
  const total = (await count.textContent())!.split(' of ')[1];
  await gallery.getByRole('button', { name: 'Next image' }).click();
  await expect(count).toHaveText(`2 of ${total}`);
  await expect(gallery.getByRole('button', { name: 'Previous image' })).toBeEnabled();
});

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`gallery buttons keep focus at both ends (motion: ${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/work/smart-share/');
    const gallery = page.locator('[data-gallery]:has([data-count])').first();
    const count = gallery.locator('[data-count]');
    const total = Number((await count.textContent())!.split(' of ')[1]);
    const prev = gallery.getByRole('button', { name: 'Previous image' });
    const next = gallery.getByRole('button', { name: 'Next image' });
    await expect(prev).toHaveAttribute('aria-disabled', 'true');

    for (const [button, from, to] of [
      [next, 1, total],
      [prev, total, 1],
    ] as const) {
      await button.focus();
      const step = Math.sign(to - from);
      for (let n = from + step; n !== to + step; n += step) {
        await page.keyboard.press('Enter');
        await expect(count).toHaveText(`${n} of ${total}`);
      }
      await expect(button).toHaveAttribute('aria-disabled', 'true');
      await expect(button).toBeFocused();
      // One more press does nothing and focus stays put
      await page.keyboard.press('Enter');
      await expect(count).toHaveText(`${to} of ${total}`);
      await expect(button).toBeFocused();
    }
  });
}

test('gallery jumps without smooth scrolling under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/work/smart-share/');
  const gallery = page.locator('[data-gallery]:has([data-count])').first();
  const left = await gallery.evaluate((g) => {
    g.querySelector<HTMLButtonElement>('[data-next]')!.click();
    return g.querySelector('[data-scroller]')!.scrollLeft;
  });
  expect(left).toBeGreaterThan(0);
});

test('compact table of contents sticks and jumps on small screens', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto('/work/smart-share/');
  const summary = page.getByText('On this page', { exact: true });
  await expect(summary).toBeVisible();
  await page.mouse.wheel(0, 2000);
  await expect(summary).toBeInViewport();
  await summary.click();
  await page.locator('.toc-compact').getByRole('link', { name: 'Delivery' }).click();
  await expect(page.locator('#section-delivery')).toBeInViewport();
});

test('cards in a gallery are all the same size', async ({ page }) => {
  await page.goto('/work/smart-share/');
  for (const gallery of await page.locator('[data-gallery]').all()) {
    const boxes = await gallery
      .locator('[data-item] .media')
      .evaluateAll((els) =>
        els
          .map((e) => e.getBoundingClientRect())
          .map((r) => [Math.round(r.width), Math.round(r.height)]),
      );
    for (const b of boxes) expect(b).toEqual(boxes[0]);
  }
});

test('Smart Share lists its key user experiences in the process section', async ({ page }) => {
  await page.goto('/work/smart-share/');
  const block = page.getByRole('region', { name: 'Key user experiences' });
  await expect(block.getByRole('listitem')).toHaveCount(3);
  await expect(
    page.locator('#section-overview').getByRole('region', { name: 'Key user experiences' }),
  ).toHaveCount(0);
  await expect(block.getByRole('heading', { name: 'Tap to launch' })).toBeVisible();
});

test('home spotlights show one outcome figure each, matching the case study', async ({ page }) => {
  await page.goto('/');
  const figures = await page.locator('.spotlight').evaluateAll((els) =>
    els.map((el) => ({
      value: el.querySelector('.highlight .value')?.textContent?.trim() ?? '',
      path: el.querySelector<HTMLAnchorElement>('.text a')!.pathname,
    })),
  );
  expect(figures.length).toBeGreaterThan(0);
  for (const { value, path } of figures) {
    expect(value, path).not.toBe('');
    await page.goto(path);
    await expect(page.locator('main').getByText(value, { exact: true }).first()).toBeVisible();
  }
});

test('footer links are at least 44px in both directions', async ({ page }) => {
  await page.goto('/');
  for (const link of await page.locator('footer a').all()) {
    const box = (await link.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  }
});
