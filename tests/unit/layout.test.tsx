import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import RootLayout, { metadata } from '../../app/layout';

it('renders the document language, bundled font variables, and children', () => {
  const html = renderToStaticMarkup(
    <RootLayout>
      <main>Portfolio</main>
    </RootLayout>,
  );
  expect(html).toContain('lang="en"');
  expect(html).toContain('class="test-font test-font"');
  expect(html).toContain('<body><main>Portfolio</main></body>');
});
it('provides portfolio metadata for search and social sharing', () => {
  expect(metadata.title).toContain('Michael Justice');
  expect(metadata.description).toContain('software engineer and maker');
  expect(metadata.openGraph).toMatchObject({ type: 'website', locale: 'en_US' });
  expect(metadata.twitter).toMatchObject({ card: 'summary_large_image' });
  expect(metadata.metadataBase?.toString()).toBe('https://michaeljustice.dev/');
  expect(metadata.alternates).toMatchObject({ canonical: '/' });
  expect(metadata.openGraph).toMatchObject({
    url: '/',
    images: [{ url: '/images/social-preview.png', width: 1200, height: 630 }],
  });
});
