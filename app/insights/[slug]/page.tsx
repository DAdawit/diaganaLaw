import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { insightsContent } from '@/content/insights';
import { site } from '@/content/site';
import InsightDetailClient from './insight-detail-client';

export function generateStaticParams() {
  return insightsContent.articles.items.map(article => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = insightsContent.articles.items.find(item => item.slug === slug);
  if (!article) {
    return {};
  }
  const title = `${article.title.en} | ${site.name}`;
  const description = article.description.en;
  const url = `${site.url}/insights/${article.slug}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      siteName: site.name,
      locale: 'en_US',
      title,
      description,
      url,
      images: [{ url: `${site.url}/assets/owner.jpg`, alt: site.founder.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${site.url}/assets/owner.jpg`],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = insightsContent.articles.items.find(item => item.slug === slug);
  if (!article) {
    notFound();
  }
  return <InsightDetailClient slug={slug} />;
}
