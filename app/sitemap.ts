import type { MetadataRoute } from 'next';
import { site } from './site';

export default function sitemap(): MetadataRoute.Sitemap {
  // Sections and project dialogs share this route; fragment URLs are not separate pages.
  return [{ url: `${site.url}/` }];
}
