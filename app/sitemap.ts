import type { MetadataRoute } from 'next';
import { seoPages, siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(seoPages).map(page => ({ url: `${siteUrl}${page.path}` }));
}
