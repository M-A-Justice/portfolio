import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('astrolabe hydrates without server/client attribute mismatches', async ({ page, request }) => {
  const hydrationErrors: string[] = [];
  page.on('console', (message) => {
    if (
      message.type() === 'error' &&
      /hydrat|server rendered|server-rendered/i.test(message.text())
    ) {
      hydrationErrors.push(message.text());
    }
  });
  const html = await (await request.get('/')).text();
  const lengths = [...html.matchAll(/textLength="([^"]+)"/g)].map((match) => match[1]);
  expect(lengths).toHaveLength(3);
  for (const length of lengths) expect(length).toMatch(/^\d+\.\d{2}$/);
  await page.goto('/');
  await page.getByRole('button', { name: 'Making', exact: true }).click();
  await expect(page.locator('.project-card')).toHaveCount(5);
  expect(hydrationErrors).toEqual([]);
});

test('rings remain within their viewport and respect motion preferences', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1346, height: 698 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.clock.install();
  await page.goto('/');
  await page.clock.runFor(100);
  const paths = page.locator('.orbital-ring');
  await expect(paths).toHaveCount(3);
  const initial = await paths.first().getAttribute('d');
  for (const milliseconds of [12000, 18000, 15000]) {
    await page.clock.fastForward(milliseconds);
    const insideViewport = await page.locator('.orbital-svg').evaluate((svg) =>
      Array.from(svg.querySelectorAll<SVGPathElement>('.orbital-ring')).every((path) => {
        const bounds = path.getBBox();
        return (
          bounds.x > -250 &&
          bounds.y > -250 &&
          bounds.x + bounds.width < 250 &&
          bounds.y + bounds.height < 250
        );
      }),
    );
    expect(insideViewport).toBe(true);
  }
  expect(await paths.first().getAttribute('d')).not.toBe(initial);
  await page.screenshot({ path: testInfo.outputPath('rotating-rings.png') });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.runFor(100);
  const still = await paths.first().getAttribute('d');
  await page.clock.fastForward(12000);
  expect(await paths.first().getAttribute('d')).toBe(still);
});

test('hero introduction stays near the top in tall mobile capture viewports', async ({ page }) => {
  await page.setViewportSize({ width: 412, height: 12000 });
  await page.goto('/');
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toBeVisible();
  const bounds = await heading.boundingBox();
  expect(bounds!.y + bounds!.height).toBeLessThan(900);
  const work = await page.locator('#work').boundingBox();
  expect(work!.y).toBeLessThan(1300);
});

for (const viewport of [
  { width: 1346, height: 698 },
  { width: 1440, height: 900 },
  { width: 768, height: 1024 },
  { width: 834, height: 1112 },
  { width: 390, height: 844 },
  { width: 568, height: 320 },
  { width: 667, height: 375 },
  { width: 844, height: 390 },
  { width: 932, height: 430 },
]) {
  test(`hero is the first scroll page at ${viewport.width}x${viewport.height}`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const hero = await page.locator('#home').boundingBox();
    const work = await page.locator('#work').boundingBox();
    expect(hero).not.toBeNull();
    expect(work).not.toBeNull();
    expect(work!.y).toBeGreaterThanOrEqual(viewport.height - 1);
    if (viewport.width > 640)
      expect(hero!.y + hero!.height).toBeLessThanOrEqual(viewport.height + 1);
    const mobileLandscape =
      viewport.width > viewport.height && viewport.height <= 500 && viewport.width <= 1024;
    if (viewport.width > 640 && !mobileLandscape) {
      await expect
        .poll(() =>
          page.evaluate(() => {
            const orbit = document.querySelector('.orbital')!.getBoundingClientRect();
            const anchor = document.querySelector('.ampersand')!.getBoundingClientRect();
            return Math.hypot(
              orbit.left + orbit.width / 2 - anchor.left - anchor.width / 2,
              orbit.top + orbit.height / 2 - anchor.top - anchor.height / 2,
            );
          }),
        )
        .toBeLessThan(2);
    } else {
      expect(
        await page.locator('.orbital').evaluate((element) => {
          const bounds = element.getBoundingClientRect();
          return Math.abs(bounds.left + bounds.width / 2 - window.innerWidth / 2);
        }),
      ).toBeLessThan(2);
    }
    if (mobileLandscape) {
      const orbit = await page.locator('.orbital').boundingBox();
      expect(orbit!.width).toBeLessThanOrEqual(200);
      expect(orbit!.y).toBeGreaterThanOrEqual(52);
      const bottom = await page.locator('.hero-bottom').boundingBox();
      expect(bottom!.y + bottom!.height).toBeLessThanOrEqual(viewport.height);
      const menu = page.getByRole('button', { name: 'Open menu' });
      await expect(menu).toBeVisible();
      await menu.click();
      await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
      const expandedHero = await page.locator('#home').boundingBox();
      expect(expandedHero!.height).toBe(hero!.height);
      await page.getByRole('button', { name: 'Close menu' }).click();
    }
    expect(
      await page
        .locator('.orbital-skills textPath')
        .evaluateAll((labels) => labels.every((label) => label.textContent?.includes(' • '))),
    ).toBe(true);
    await expect(page.getByRole('link', { name: 'SCROLL TO EXPLORE' })).toBeInViewport();
    await page.screenshot({ path: testInfo.outputPath('first-page.png') });
  });
}

test('page navigation transitions, direct links, and return home work', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Page 1: Home' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  await page.getByRole('link', { name: 'SCROLL TO EXPLORE' }).click();
  await expect(
    page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Work', exact: true }),
  ).toHaveAttribute('aria-current', 'location');
  await expect
    .poll(() =>
      page
        .locator('#work')
        .evaluate((element) =>
          Math.abs(
            element.getBoundingClientRect().top -
              document.querySelector('header')!.getBoundingClientRect().bottom,
          ),
        ),
    )
    .toBeLessThan(3);
  await page.getByRole('link', { name: 'Page 3: About' }).click();
  await expect(page.getByRole('link', { name: 'Page 3: About' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  await expect(page).toHaveURL(/#about$/);
  await page.reload();
  await expect(page.getByRole('link', { name: 'Page 3: About' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  await page.getByRole('link', { name: 'Michael Justice home' }).click();
  await expect(page.getByRole('link', { name: 'Page 1: Home' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(3);
});

for (const viewport of [
  { width: 390, height: 844 },
  { width: 844, height: 390 },
]) {
  test(`mobile scrolling retains a partial section at ${viewport.width}x${viewport.height}`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport,
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'no-preference',
    });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('html')).toHaveCSS('scroll-snap-type', 'none');
    const target = await page
      .locator('#work')
      .evaluate(
        (element) => element.getBoundingClientRect().top + window.scrollY - window.innerHeight / 3,
      );
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), target);
    await page.waitForTimeout(700);
    expect(await page.evaluate(() => window.scrollY)).toBeCloseTo(Math.round(target), 0);
    await page.locator('#work').evaluate((element) => {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY + 100,
        behavior: 'instant',
      });
    });
    await expect(page.locator('#work')).toHaveClass(/is-active/);
    await expect(page.locator('#work > .section-heading')).toHaveCSS('animation-name', 'none');
    await expect(page.locator('#work > .section-heading')).toHaveCSS('transform', 'none');
    await expect(page.locator('#work > .section-heading')).toHaveCSS('opacity', '1');
    await context.close();
  });
}
test('wheel scrolling moves between pages', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.mouse.wheel(0, 850);
  await expect(page.getByRole('link', { name: 'Page 2: Work' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  await page.getByRole('link', { name: 'Page 5: Contact' }).click();
  await expect(page.getByRole('button', { name: 'Copy email address' })).toBeInViewport();
});

for (const project of [
  {
    name: 'Path Converter',
    category: 'Software',
    count: 3,
    cover: '/images/path-converter/desktop-dark.webp',
  },
  {
    name: 'Rosie / Lithophane lamp',
    category: 'Making',
    count: 7,
    cover: '/images/rosie-litho-lamp/completed-memorial-lamp.webp',
  },
  {
    name: 'Grizzly Gauge',
    category: 'Software',
    count: 16,
    cover: '/images/grizzly-gauge/desktop-dashboard-orange.webp',
  },
  {
    name: 'Luna / Moon lithophane lamp',
    category: 'Making',
    count: 22,
    cover: '/images/luna-moon-litho-lamp/completed-moon-lamp.webp',
  },
  {
    name: 'Mocha / Lithophane lamp & plant holder',
    category: 'Making',
    count: 2,
    cover: '/images/mocha-litho-lamp/completed-memorial-lamp.webp',
  },
  {
    name: 'Kolohe / Lithophane lamp',
    category: 'Making',
    count: 5,
    cover: '/images/kolohe-litho-lamp/assembled-lamp.webp',
  },
  {
    name: 'Barad-dûr / Eye of Sauron totem',
    category: 'Making',
    count: 21,
    cover: '/images/barad-dur-totem/finished-totem.webp',
  },
  {
    name: 'Bear Hands Pro',
    category: 'Software',
    count: 12,
    cover: '/images/bear-hands-pro/desktop-reports-dashboard.webp',
  },
  {
    name: 'Security Door Configurator',
    category: 'Software',
    count: 6,
    cover: '/images/door-configurator/desktop-configurator.webp',
  },
  {
    name: 'Video Interview Platform',
    category: 'Software',
    count: 12,
    cover: '/images/video-interview/desktop-video-review.webp',
  },
]) {
  for (const width of [320, 1440]) {
    test(`${project.name} screenshots load without cropping at ${width}px`, async ({
      page,
      request,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      await page.getByRole('button', { name: project.category, exact: true }).click();
      await page.getByRole('button', { name: project.name, exact: true }).click();
      const dialog = page.getByRole('dialog', { name: project.name });
      if (project.name === 'Mocha / Lithophane lamp & plant holder') {
        await expect(dialog.locator('.eyebrow')).toContainText('First lithophane lamp');
        await expect(dialog.locator('.eyebrow')).not.toContainText('commission');
      }
      if (project.name === 'Kolohe / Lithophane lamp') {
        await expect(dialog.locator('.eyebrow')).toContainText('First commission');
        await expect(dialog.locator('.sample-note')).toContainText(
          'first commissioned maker project',
        );
      }
      const screenshots = dialog.locator('img.project-screenshot, .screenshot-gallery img');
      await expect(screenshots).toHaveCount(project.count);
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
      const fullSize = await request.get(project.cover);
      expect(fullSize.ok()).toBe(true);
      expect(fullSize.headers()['content-type']).toContain('image/webp');
      await page.keyboard.press('Escape');
    });
  }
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
  await expect(page.locator('.project-card')).toHaveCount(5);
  await page.getByRole('button', { name: 'All work', exact: true }).click();
  await expect(page.locator('.project-card')).toHaveCount(10);
  const resume = await request.get('/resume/michael-justice-resume.pdf');
  expect(resume.ok()).toBe(true);
  expect(resume.headers()['content-type']).toContain('application/pdf');
});

for (const documentProject of [
  {
    name: 'Bear Hands Pro',
    directory: 'bear-hands-pro',
    documents: [
      { title: 'Inspection report', file: 'test-job-inspection-report.pdf', pages: '6 PAGES' },
      { title: 'Repair proposal', file: 'test-job-repair-proposal.pdf', pages: '1 PAGE' },
    ],
  },
  {
    name: 'Grizzly Gauge',
    directory: 'grizzly-gauge',
    documents: [
      { title: 'Internal proposal', file: 'internal-proposal.pdf', pages: '2 PAGES' },
      { title: 'Vendor proposal', file: 'vendor-proposal.pdf', pages: '1 PAGE' },
    ],
  },
]) {
  for (const width of [320, 1440]) {
    test(`${documentProject.name} test-job PDFs can be previewed and downloaded at ${width}px`, async ({
      page,
      request,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      await page.getByRole('button', { name: documentProject.name, exact: true }).click();
      const dialog = page.getByRole('dialog', { name: documentProject.name });
      await expect(
        dialog.getByRole('heading', { name: 'From inspection to deliverable.' }),
      ).toBeVisible();
      for (const document of documentProject.documents) {
        const card = dialog
          .locator('.document-card')
          .filter({ has: page.getByRole('heading', { name: document.title, exact: true }) });
        await card.scrollIntoViewIfNeeded();
        await expect(card.locator('.document-meta')).toContainText(document.pages);
        await expect(card.getByRole('img')).toHaveJSProperty('complete', true);
        expect(
          await card.getByRole('img').evaluate((image) => (image as HTMLImageElement).naturalWidth),
        ).toBeGreaterThan(0);
        await expect(
          card.getByRole('link', {
            name: `View ${document.title} PDF (opens in a new tab)`,
            exact: true,
          }),
        ).toHaveAttribute('target', '_blank');
        const response = await request.get(
          `/documents/${documentProject.directory}/${document.file}`,
        );
        expect(response.ok()).toBe(true);
        expect(response.headers()['content-type']).toContain('application/pdf');
        expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
        const download = page.waitForEvent('download');
        await card.getByRole('link', { name: `Download ${document.title} PDF` }).click();
        expect((await download).suggestedFilename()).toBe(document.file);
      }
      expect(await dialog.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(
        true,
      );
      const scan = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(scan.violations).toEqual([]);
    });
  }
}
for (const width of [320, 1440]) {
  test(`Rosie modeling video plays silently and pauses on close at ${width}px`, async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Making', exact: true }).click();
    await page.getByRole('button', { name: 'Rosie / Lithophane lamp', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Rosie / Lithophane lamp' });
    await expect(dialog).toContainText('senior dog Rosie');
    const video = dialog.locator('video');
    await expect(video).toHaveCount(1);
    await expect(video).toHaveAttribute('preload', 'none');
    expect(await video.evaluate((element) => (element as HTMLVideoElement).muted)).toBe(true);
    expect(await video.evaluate((element) => (element as HTMLVideoElement).autoplay)).toBe(false);
    expect((await request.get((await video.getAttribute('poster'))!)).ok()).toBe(true);
    await video.scrollIntoViewIfNeeded();
    const handle = await video.elementHandle();
    await video.evaluate((element) => (element as HTMLVideoElement).play());
    await expect
      .poll(() => video.evaluate((element) => (element as HTMLVideoElement).currentTime))
      .toBeGreaterThan(0);
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(scan.violations).toEqual([]);
    await dialog.getByRole('button', { name: 'Close project' }).click();
    expect(await handle!.evaluate((element) => (element as HTMLVideoElement).paused)).toBe(true);
  });
  test(`Luna lighting videos play silently and pause on close at ${width}px`, async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Making', exact: true }).click();
    await page.getByRole('button', { name: 'Luna / Moon lithophane lamp', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Luna / Moon lithophane lamp' });
    await expect(dialog).toContainText('unexpected loss of her beloved cat, Luna');
    await expect(dialog.locator('.project-build-details')).toContainText('ESP32-C3');
    await expect(dialog.locator('.project-build-details')).toContainText('capacitive touch');
    const videos = dialog.locator('video');
    await expect(videos).toHaveCount(8);
    for (const video of await videos.all()) {
      await expect(video).toHaveAttribute('preload', 'none');
      expect(await video.evaluate((element) => (element as HTMLVideoElement).muted)).toBe(true);
      expect(await video.evaluate((element) => (element as HTMLVideoElement).autoplay)).toBe(false);
      const response = await request.get((await video.locator('source').getAttribute('src'))!, {
        headers: { Range: 'bytes=0-1023' },
      });
      expect(response.ok()).toBe(true);
      expect((await request.get((await video.getAttribute('poster'))!)).ok()).toBe(true);
    }
    const first = videos.first();
    await first.scrollIntoViewIfNeeded();
    const handle = await first.elementHandle();
    await first.evaluate((element) => (element as HTMLVideoElement).play());
    await expect
      .poll(() => first.evaluate((element) => (element as HTMLVideoElement).currentTime))
      .toBeGreaterThan(0);
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(scan.violations).toEqual([]);
    await dialog.getByRole('button', { name: 'Close project' }).click();
    expect(await handle!.evaluate((element) => (element as HTMLVideoElement).paused)).toBe(true);
  });
  test(`maker project videos play on demand and pause on close at ${width}px`, async ({
    page,
    request,
  }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Making', exact: true }).click();
    await expect(page.locator('.project-card')).toHaveCount(5);
    await page
      .getByRole('button', { name: 'Barad-dûr / Eye of Sauron totem', exact: true })
      .click();
    const dialog = page.getByRole('dialog', { name: 'Barad-dûr / Eye of Sauron totem' });
    for (const detail of [
      'ESP8266',
      'power bank',
      'ESP32-C3',
      '18650',
      'ESP-NOW',
      'LED_MODE',
      'SERVO_MODE',
    ]) {
      await expect(dialog.locator('.project-build-details')).toContainText(detail);
    }
    await expect(dialog.locator('.sample-note')).toContainText('Personal project.');
    await expect(dialog.locator('.sample-note')).not.toContainText('Den Defenders');
    const videos = dialog.locator('video');
    await expect(videos).toHaveCount(6);
    for (const video of await videos.all()) {
      await expect(video).toHaveAttribute('preload', 'none');
      expect(await video.evaluate((element) => (element as HTMLVideoElement).autoplay)).toBe(false);
      const source = await video.locator('source').getAttribute('src');
      const response = await request.get(source!, { headers: { Range: 'bytes=0-1023' } });
      expect(response.ok()).toBe(true);
      expect(response.headers()['content-type']).toContain('video/mp4');
      const poster = await request.get((await video.getAttribute('poster'))!);
      expect(poster.ok()).toBe(true);
    }
    await videos.first().scrollIntoViewIfNeeded();
    const playingVideo = await videos.first().elementHandle();
    await videos.first().evaluate((element) => (element as HTMLVideoElement).play());
    await expect
      .poll(() => videos.first().evaluate((element) => (element as HTMLVideoElement).currentTime))
      .toBeGreaterThan(0);
    await page.screenshot({ path: testInfo.outputPath('maker-demo.png') });
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(scan.violations).toEqual([]);
    await dialog.getByRole('button', { name: 'Close project' }).click();
    expect(await playingVideo!.evaluate((element) => (element as HTMLVideoElement).paused)).toBe(
      true,
    );
    await expect(dialog).not.toBeVisible();
    await page.getByRole('button', { name: 'All work', exact: true }).click();
    await expect(page.locator('.project-card')).toHaveCount(10);
  });
}

test('all work is the default and work copy follows the selected category', async ({ page }) => {
  await page.goto('/#work');
  await expect(page.getByRole('button', { name: 'All work', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.locator('.project-card')).toHaveCount(10);
  await expect(
    page.getByRole('heading', { name: 'Thoughtfully Engineered. Personally Made.' }),
  ).toBeVisible();
  await expect(page.locator('.work-footnote')).toHaveCount(0);
  const software = page.getByRole('button', { name: 'Software', exact: true });
  const heading = page.getByRole('heading', {
    name: 'Built for real people. Measured by real impact.',
  });
  await software.click();
  await expect(software).toHaveAttribute('aria-pressed', 'true');
  await expect(heading).toBeVisible();
  await expect(page.locator('.work-footnote')).toBeVisible();
  await expect(page.locator('#work .section-heading > p')).toContainText(
    'Professional applications and personal tools.',
  );
  for (const category of ['All work', 'Making']) {
    await page.getByRole('button', { name: category, exact: true }).click();
    await expect(heading).toHaveCount(0);
    await expect(page.locator('.work-footnote')).toHaveCount(0);
    await expect(page.locator('#work .section-heading > p')).not.toContainText(
      'Professional applications and personal tools.',
    );
    await expect(page.locator('#work')).not.toContainText('BUILT TO SOLVE REAL PROBLEMS.');
  }
  await software.click();
  await expect(heading).toBeVisible();
  await expect(page.locator('.work-footnote')).toBeVisible();
  await expect(page.locator('.project-card')).toHaveCount(5);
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
