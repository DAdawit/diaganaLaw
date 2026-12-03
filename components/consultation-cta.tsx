'use client';

import { site } from '@/content/site';
import { sharedContent } from '@/content/shared';
import { Button } from '@/components/ui/button';
import { useT, type Localized } from '@/lib/i18n';

export default function ConsultationCta({ content }: { content: { title: Localized<string>; description: Localized<string> } }) {
  const { t } = useT();
  return (
    <section className="relative overflow-hidden border-y hr-line bg-navy-50/80 bg-grid-light text-navy-900 reveal">
      <div className="pointer-events-none absolute -right-24 -top-40 h-96 w-96 rounded-full border border-navy-200/80" />
      <div className="pointer-events-none absolute -right-8 -top-24 h-64 w-64 rounded-full border border-navy-200/60" />
      <div className="relative z-10 mx-auto flex max-w-8xl flex-col gap-8 px-6 py-16 lg:px-12 md:flex-row md:items-center md:justify-between md:py-20">
        <div className="max-w-lg border-l-2 border-navy-700 pl-6 sm:pl-8">
          <h2 className="mb-3 font-serif text-2xl leading-snug text-navy-900 sm:text-3xl">{t(content.title)}</h2>
          <p className="leading-relaxed text-neutral-600">{t(content.description)}</p>
        </div>
        <Button asChild size="xl" className="w-fit shrink-0">
          <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
            {t(sharedContent.actions.bookConsultation)}
          </a>
        </Button>
      </div>
    </section>
  );
}
