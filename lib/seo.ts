import { site } from '@/content/site';
import type { Metadata } from 'next';

import { seoPages, socialImageAlt } from '@/content/seo';

export const siteUrl = site.url;
export { seoPages } from '@/content/seo';

export function pageMetadata(page: keyof typeof seoPages): Metadata {
  const { path, title, description } = seoPages[page];
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website', siteName: site.name, locale: 'en_US',
      title, description, url,
      images: [{ url: `${siteUrl}/assets/owner.jpg`, alt: socialImageAlt }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [`${siteUrl}/assets/owner.jpg`] },
  };
}
