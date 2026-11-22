import { site } from '@/content/site';
import { sharedContent } from '@/content/shared';

export default function ConsultationCta({ content }: { content: { title: string; description: string } }) {
  return <section className="bg-navy-900 bg-grid-navy text-white reveal">
    <div className="max-w-8xl mx-auto px-6 lg:px-12 py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
      <div className="max-w-lg">
        <h2 className="font-serif text-2xl sm:text-3xl leading-snug mb-3">{content.title}</h2>
        <p className="text-navy-100 leading-relaxed">{content.description}</p>
      </div>
      <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-white px-8 py-4 text-base font-medium rounded-sm w-fit shrink-0">{sharedContent.actions.bookConsultation}</a>
    </div>
  </section>;
}
