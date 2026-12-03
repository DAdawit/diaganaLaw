'use client';

import ConsultationCta from '@/components/consultation-cta';
import ServiceIcon from '@/components/service-icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { insightsContent } from '@/content/insights';
import { useT } from '@/lib/i18n';
import Link from 'next/link';

export default function InsightDetailClient({ slug }: { slug: string }) {
  const { language, t } = useT();
  const article = insightsContent.articles.items.find(item => item.slug === slug);

  if (!article) {
    return null;
  }

  const paragraphs = article.content[language];

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <section className="relative overflow-hidden pt-40 pb-20 md:pt-48 md:pb-24 border-b border-navy-700 inner-page-hero text-white">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 relative z-10">
          <Link
            href="/insights"
            className="inline-flex items-center text-sm text-navy-200 hover:text-white transition-colors mb-8 hero-in hero-in-1"
          >
            {t(insightsContent.articles.labelBackToInsights)}
          </Link>
          <p className="eyebrow text-navy-300 mb-4 text-sm font-semibold hero-in hero-in-1">
            {t(article.category)}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.12] tracking-tight max-w-4xl text-white hero-in hero-in-2">
            {t(article.title)}
          </h1>
          <p className="mt-6 text-lg text-navy-100 max-w-2xl leading-relaxed hero-in hero-in-3">
            {t(article.description)}
          </p>
        </div>
      </section>

      <section className="py-20 bg-white reveal">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 pb-8 mb-10 border-b hr-line">
            <div className="w-10 h-10 rounded-full bg-navy-50 text-navy-700 flex items-center justify-center shrink-0">
              <ServiceIcon id={article.icon} size={20} />
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
              <span className="font-medium text-navy-900">{t(insightsContent.articles.labelSubstantiveArticle)}</span>
              <span aria-hidden="true">•</span>
              <Badge className="text-xs">{t(article.category)}</Badge>
            </div>
          </div>

          <article className="prose prose-lg prose-neutral max-w-none text-neutral-700 space-y-6 leading-relaxed">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </article>

          <div className="mt-14 pt-8 border-t hr-line">
            <Button asChild variant="outline">
              <Link href="/insights">
                {t(insightsContent.articles.labelBackToInsights)}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <ConsultationCta content={insightsContent.consultation} />
    </main>
  );
}
