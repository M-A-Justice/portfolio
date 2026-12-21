import { expect, it } from 'vitest';
import robots from '../../app/robots';
import sitemap from '../../app/sitemap';

it('publishes only the canonical page and points crawlers to its sitemap', () => {
  expect(sitemap()).toEqual([{ url: 'https://michaeljustice.dev/' }]);
  expect(robots()).toEqual({
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://michaeljustice.dev/sitemap.xml',
  });
});
