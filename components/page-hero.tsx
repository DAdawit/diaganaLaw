import type { ReactNode } from 'react';

export default function PageHero({ content, narrowTitle = false, narrowDescription = false, children }: {
  content: { eyebrow: string; title: string; description?: string };
  narrowTitle?: boolean;
  narrowDescription?: boolean;
  children?: ReactNode;
}) {
  return <section className="relative overflow-hidden pt-40 pb-20 md:pt-48 md:pb-24 border-b border-navy-700 inner-page-hero text-white">
    <div className="max-w-8xl mx-auto px-6 lg:px-12 relative z-10">
      <p className="eyebrow text-navy-300 mb-5 text-sm font-semibold hero-in hero-in-1">{content.eyebrow}</p>
      <h1 className={`font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] tracking-tight ${narrowTitle ? 'max-w-2xl' : 'max-w-3xl'} text-white hero-in hero-in-2`}>{content.title}</h1>
      {content.description && <p className={`mt-6 text-lg text-navy-100 ${narrowDescription ? 'max-w-xl' : 'max-w-2xl'} leading-relaxed hero-in hero-in-3`}>{content.description}</p>}
      {children}
    </div>
  </section>;
}
