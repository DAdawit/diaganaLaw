import ConsultationCta from '@/components/consultation-cta';
import PageHero from '@/components/page-hero';
import { servicesPageContent } from '@/content/services-page';
import JsonLd from "@/components/json-ld";
import { servicesSchema } from "@/content/structured-data";
import ServiceCards from "@/components/service-cards";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("services");

export default function Page() {
 return (<>
<JsonLd data={servicesSchema} />
<main id="main-content" tabIndex={-1} className="scroll-mt-28">

<PageHero content={servicesPageContent.hero}>
    <div className="mt-8 flex flex-wrap gap-2.5 hero-in hero-in-3">
      {services.map(service => <a key={service.id} href={`#${service.id}`} className="px-3.5 py-1.5 text-xs font-medium rounded-sm bg-white/10 hover:bg-white hover:text-navy-900 text-navy-50 border border-white/20 transition-all">{service.label}</a>)}
    </div>
</PageHero>

<section className="py-24 bg-navy-50/50 reveal">
  <div className="max-w-8xl mx-auto px-6 lg:px-12">
    <div className="grid md:grid-cols-2 gap-10 reveal-stagger">
      <ServiceCards detailed />
    </div>
  </div>
</section>


<ConsultationCta content={servicesPageContent.consultation} />
</main>
</>);
}
