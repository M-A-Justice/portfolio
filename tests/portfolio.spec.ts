import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const width of [320, 1440]) {
  test(`door configurator screenshots load without cropping at ${width}px`, async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Security Door Configurator', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Security Door Configurator' });
    const screenshots = dialog.getByRole('img');
    await expect(screenshots).toHaveCount(6);
    for (const screenshot of await screenshots.all()) {
      await screenshot.scrollIntoViewIfNeeded();
      await expect(screenshot).toHaveJSProperty('complete', true);
      expect(
        await screenshot.evaluate((image) => (image as HTMLImageElement).naturalWidth),
      ).toBeGreaterThan(0);
      const dimensions = await screenshot.evaluate((image) => {
        const element = image as HTMLImageElement;
        return {
          rendered: element.clientWidth / element.clientHeight,
          intrinsic: element.naturalWidth / element.naturalHeight,
        };
      });
      expect(Math.abs(dimensions.rendered - dimensions.intrinsic)).toBeLessThan(0.02);
    }
    expect(await dialog.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(
      true,
    );
    const fullSize = await request.get('/images/door-configurator/desktop-configurator.webp');
    expect(fullSize.ok()).toBe(true);
    expect(fullSize.headers()['content-type']).toContain('image/webp');
    await page.keyboard.press('Escape');
  });
}

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`layout and accessibility at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.locator('body').evaluate((element) => getComputedStyle(element).fontFamily),
    ).not.toMatch(/Times New Roman/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Michael Justice');
    const overflowing = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflowing).toBe(false);
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(scan.violations).toEqual([]);
    if (width === 390 || width === 1440) {
      await page.screenshot({ path: testInfo.outputPath('portfolio.png'), fullPage: true });
    }
  });
}

test('keyboard users can skip navigation and operate project dialogs', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  const project = page.getByRole('button', { name: 'Security Door Configurator', exact: true });
  await project.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Security Door Configurator' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading', { level: 2 })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('button', { name: 'Close project' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('link', { name: 'Talk about a project' })).toBeFocused();
  const scan = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(scan.violations).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(project).toBeFocused();
});

test('mobile menu, filtering, and resume download work', async ({ page, request }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  const menu = page.locator('button[aria-controls="main-navigation"]');
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('navigation').getByRole('link', { name: 'Work', exact: true }).focus();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await page.getByRole('navigation').getByRole('link', { name: 'About', exact: true }).click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: 'Making', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Beyond the screen.' })).toBeVisible();
  await expect(page.locator('.project-card')).toHaveCount(0);
  await page.getByRole('button', { name: 'All work', exact: true }).click();
  await expect(page.locator('.project-card')).toHaveCount(4);
  const resume = await request.get('/resume/michael-justice-resume.pdf');
  expect(resume.ok()).toBe(true);
  expect(resume.headers()['content-type']).toContain('application/pdf');
});

test('email copying reports both success and failure', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => {} },
    }),
  );
  await page.getByRole('button', { name: 'Copy email address' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Copied!' })).toBeVisible();
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async () => {
          throw new Error('Clipboard blocked');
        },
      },
    }),
  );
  await page.getByRole('button', { name: 'Copy email address' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Copy unavailable.' })).toBeVisible();
});

test('contact link closes the dialog and focuses its destination', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Bear Hands Pro', exact: true }).click();
  await page.getByRole('link', { name: 'Talk about a project' }).click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.locator('#contact')).toBeFocused();
  await expect(page).toHaveURL(/#contact$/);
});

test('mobile dialogs remain usable with keyboard focus and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Video Interview Platform', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Video Interview Platform' });
  await expect(dialog).toBeVisible();
  const scan = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(scan.violations).toEqual([]);
  expect(await dialog.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
  await dialog.getByRole('link', { name: 'Talk about a project' }).focus();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button', { name: 'Close project' })).toBeFocused();
  await expect(dialog.getByRole('button', { name: 'Close project' })).toBeInViewport();
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe(
    'auto',
  );
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});
