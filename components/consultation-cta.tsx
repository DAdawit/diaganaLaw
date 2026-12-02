'use client';

import { site } from '@/content/site';
import { sharedContent } from '@/content/shared';
import { useT, type Localized } from '@/lib/i18n';

export default function ConsultationCta({ content }: { content: { title: Localized<string>; description: Localized<string> } }) {
  const { t } = useT();
  return (
    <section className="relative overflow-hidden inner-page-hero text-white reveal">
      <div className="max-w-8xl mx-auto px-6 lg:px-12 py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8 relative z-10">
        <div className="max-w-lg">
          <h2 className="font-serif text-2xl sm:text-3xl leading-snug mb-3">{t(content.title)}</h2>
          <p className="text-navy-100 leading-relaxed">{t(content.description)}</p>
        </div>
        <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-white px-8 py-4 text-base font-medium rounded-sm w-fit shrink-0">
          {t(sharedContent.actions.bookConsultation)}
        </a>
      </div>
    </section>
  );
}
