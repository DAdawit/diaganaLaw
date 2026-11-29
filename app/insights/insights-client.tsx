'use client';

import ConsultationCta from '@/components/consultation-cta';
import PageHero from '@/components/page-hero';
import ServiceIcon from '@/components/service-icon';
import { insightsContent } from '@/content/insights';
import { useT } from '@/lib/i18n';
import Link from 'next/link';

export default function InsightsClient() {
  const { t } = useT();

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <PageHero content={insightsContent.hero} />

      <section className="py-24 bg-navy-50/40 reveal">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap items-center gap-3 mb-12">
            {insightsContent.articles.filters.map(filter => (
              <button
                key={filter.id}
                type="button"
                data-insight-filter={filter.id}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-sm border transition-all ${
                  filter.id === 'all'
                    ? 'border-navy-700 bg-navy-700 text-white'
                    : 'hr-line bg-white text-navy-700 hover:border-navy-700'
                }`}
              >
                {t(filter.label)}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 reveal-stagger">
            {insightsContent.articles.items.map(article => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                data-insight-category={article.id}
                className="card-lift card-interactive border hr-line bg-white p-8 rounded-sm flex flex-col justify-between block"
              >
                <div>
                  <div className="card-icon w-10 h-10 rounded-full bg-navy-50 text-navy-700 flex items-center justify-center mb-5">
                    <ServiceIcon id={article.icon} size={20} />
                  </div>
                  <p className="eyebrow text-navy-700 mb-3">{t(article.category)}</p>
                  <h2 className="font-serif text-2xl mb-4 text-navy-900 leading-snug">{t(article.title)}</h2>
                  <p className="text-neutral-600 text-sm leading-relaxed mb-6">{t(article.description)}</p>
                </div>
                <div className="pt-4 border-t hr-line flex items-center justify-between text-xs text-neutral-500">
                  <span>{t(insightsContent.articles.labelSubstantiveArticle)}</span>
                  <span className="card-arrow text-sm text-navy-700 font-medium">
                    {t(insightsContent.articles.labelReadArticle)}<span className="arrow">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta content={insightsContent.consultation} />
    </main>
  );
}
