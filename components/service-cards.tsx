'use client';

import { sharedContent } from '@/content/shared';
import Link from 'next/link';
import { services } from '@/content/services';
import { useT } from '@/lib/i18n';
import ServiceIcon from './service-icon';

export default function ServiceCards({ detailed = false }: { detailed?: boolean }) {
  const { t } = useT();
  return services.map(service => {
    const topics = service.topics ? t(service.topics) : undefined;
    const content = (
      <>
        <div className={`card-icon ${detailed ? 'w-11 h-11' : 'w-10 h-10'} rounded-full bg-navy-50 text-navy-700 flex items-center justify-center mb-5`}>
          <ServiceIcon id={service.id} size={detailed ? 22 : 20} />
        </div>
        <h3 className={`font-serif ${detailed ? 'text-2xl mb-4' : 'text-xl mb-3'} text-navy-900`}>{t(service.title)}</h3>
        {detailed && topics ? (
          <ul className="text-neutral-600 text-base leading-relaxed list-disc pl-5 space-y-2">
            {topics.map(topic => <li key={topic}>{topic}</li>)}
          </ul>
        ) : (
          <p className={`text-neutral-600 leading-relaxed ${detailed ? 'text-base' : 'text-sm mb-4'}`}>{t(service.description)}</p>
        )}
        {!detailed && (
          <span className="card-arrow text-sm text-navy-700 font-medium">
            {t(sharedContent.actions.learnMore)}<span className="arrow">→</span>
          </span>
        )}
      </>
    );
    return detailed ? (
      <div key={service.id} id={service.id} className="card-lift card-interactive scroll-mt-28 border hr-line bg-white p-10 rounded-sm">
        {content}
      </div>
    ) : (
      <Link key={service.id} href={`/services#${service.id}`} className="card-lift card-interactive block border hr-line bg-white p-8">
        {content}
      </Link>
    );
  });
}
