import { expect, test } from '@playwright/test';

test('serves production search and sharing metadata with working assets', async ({
  page,
  request,
}) => {
  await page.goto('/');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /^https:\/\/michaeljustice\.dev\/?$/,
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    /^https:\/\/michaeljustice\.dev\/?$/,
  );
  for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    await expect(page.locator(selector)).toHaveAttribute(
      'content',
      'https://michaeljustice.dev/images/social-preview.png',
    );
  }
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image',
  );
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain('Sitemap: https://michaeljustice.dev/sitemap.xml');
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml.match(/<loc>/g)).toHaveLength(1);
  expect(xml).toContain('<loc>https://michaeljustice.dev/</loc>');
  for (const path of ['/favicon.ico', '/icon.svg', '/apple-icon.png']) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/');
  }
  const dimensions = await page.evaluate(async () => {
    const image = new Image();
    image.src = '/images/social-preview.png';
    await image.decode();
    return { width: image.naturalWidth, height: image.naturalHeight };
  });
  expect(dimensions).toEqual({ width: 1200, height: 630 });
});

test('redirects www to the canonical host and preserves paths and queries', async ({ request }) => {
  for (const path of ['/', '/resume/michael-justice-resume.pdf?source=check']) {
    const response = await request.get(path, {
      headers: { host: 'www.michaeljustice.dev' },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(308);
    expect(new URL(response.headers().location).href).toBe(`https://michaeljustice.dev${path}`);
  }
});
