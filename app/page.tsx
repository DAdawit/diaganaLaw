import ConsultationCta from '@/components/consultation-cta';
import { homeContent } from '@/content/home';
import { sharedContent } from '@/content/shared';
import { site } from "@/content/site";
import JsonLd from "@/components/json-ld";
import { homeSchema } from "@/content/structured-data";
import ServiceCards from "@/components/service-cards";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata("home");

export default function Page() {
 return (<>
<JsonLd data={homeSchema} />
<main id="main-content" tabIndex={-1} className="scroll-mt-28">

<section className="border-b hr-line overflow-hidden bg-gradient-to-br from-navy-50/80 via-white to-navy-50/30 bg-grid-light">
  <div className="max-w-8xl mx-auto px-6 lg:px-12 pt-28 pb-14 md:pt-32 md:pb-20 grid lg:grid-cols-12 gap-10 items-center">
    <div className="lg:col-span-6">
      <div className="mb-4 hero-in hero-in-1">
        <div className="inline-flex items-center gap-2.5 bg-navy-50 border border-navy-100 px-3.5 py-1.5 rounded-sm mb-2">
          <span className="w-2 h-2 rounded-full bg-navy-700 pulse"></span>
          <p className="eyebrow text-navy-700" style={{"fontSize": "0.85rem"}}>{homeContent.hero.eyebrow}</p>
        </div>
        <p className="text-sm sm:text-base text-navy-700 font-serif italic mt-1">{homeContent.hero.tagline}</p>
      </div>
      <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.2rem] leading-[1.08] tracking-tight text-navy-900 hero-in hero-in-2">{homeContent.hero.title}</h1>
      <p className="mt-5 text-lg text-neutral-600 max-w-xl leading-relaxed hero-in hero-in-3">{homeContent.hero.description}</p>
      <div className="mt-5 pt-4 border-t hr-line space-y-2.5 text-sm text-neutral-700 hero-in hero-in-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-semibold text-navy-900 mr-1">{homeContent.hero.labelExperience}</span>
          <span className="tag-pill">{homeContent.hero.labelTechnology}</span>
          <span className="text-navy-300">•</span>
          <span className="tag-pill">{homeContent.hero.labelMunicipalGovernment}</span>
          <span className="text-navy-300">•</span>
          <span className="tag-pill">{homeContent.hero.labelPrivacy}</span>
          <span className="text-navy-300">•</span>
          <span className="tag-pill">{homeContent.hero.labelCybersecurity}</span>
          <span className="text-navy-300">•</span>
          <span className="tag-pill">{homeContent.hero.labelComplexContracts}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-semibold text-navy-900 mr-1">{homeContent.hero.labelCredentials}</span>
          <span className="tag-pill font-mono text-xs">{homeContent.hero.labelJD}</span>
          <span className="text-navy-300">|</span>
          <span className="tag-pill font-mono text-xs">{homeContent.hero.labelMBA}</span>
          <span className="text-navy-300">|</span>
          <span className="tag-pill font-mono text-xs">{homeContent.hero.labelMIS}</span>
          <span className="text-navy-300">|</span>
          <span className="tag-pill font-mono text-xs">{homeContent.hero.labelCIPPUS}</span>
          <span className="text-navy-300">|</span>
          <span className="tag-pill font-mono text-xs">{homeContent.hero.labelCIPPE}</span>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-4 hero-in hero-in-4">
        <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary px-7 py-3.5 text-sm rounded-sm">{sharedContent.actions.bookConsultation}</a>
        <Link href="/services" className="btn-outline px-7 py-3.5 text-sm rounded-sm">{homeContent.hero.labelExploreServices}</Link>
      </div>
    </div>
    <div className="lg:col-span-6">
      <div className="relative max-w-md mx-auto hero-in hero-in-5 portrait-frame">

        <svg className="hero-float absolute -top-8 -right-6 w-20 h-20 text-navy-300 hidden sm:block z-10" viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="36" className="diagram-line" strokeWidth="1.5" opacity="0.5"></circle>
        </svg>
        <svg className="hero-float-slow absolute -bottom-6 -left-8 w-14 h-14 text-navy-300 hidden sm:block z-10" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r="24" className="diagram-line" strokeWidth="1.5" opacity="0.4"></circle>
        </svg>
        <svg className="hero-float absolute top-1/2 -right-10 w-4 h-4 hidden lg:block z-10" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="5" className="diagram-node-filled pulse" opacity="0.6"></circle>
        </svg>
        <div className="relative z-10 img-zoom rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] bg-navy-50 border border-navy-100">
          <img src="/assets/owner.jpg" alt={homeContent.hero.portraitAlt} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  </div>
</section>


<section className="bg-navy-900 bg-grid-navy text-white py-24 border-b border-navy-700 reveal">
  <div className="max-w-8xl mx-auto px-6 lg:px-12">
    <div className="max-w-2xl mb-16">
      <p className="eyebrow text-navy-300 mb-4">{homeContent.whyDiagana.textWhyDiaganaLaw}</p>
      <h2 className="font-serif text-3xl sm:text-4xl text-white">{homeContent.whyDiagana.headingLeadingTheWayForGrowingOrganizations}</h2>
    </div>
    <div className="grid md:grid-cols-3 gap-8 reveal-stagger">
      <div className="navy-card p-8 rounded-sm flex flex-col justify-between">
        <div>
          <span className="font-mono text-xs text-navy-300 block mb-4">{homeContent.whyDiagana.label01TAILOREDSTRATEGY}</span>
          <h3 className="font-serif text-xl mb-3 leading-snug text-white">{homeContent.whyDiagana.headingPracticalCounselTailoredServices}</h3>
          <p className="text-navy-100/90 leading-relaxed text-sm sm:text-base">{homeContent.whyDiagana.textOurLegalServicesAreTailoredFor}</p>
        </div>
      </div>
      <div className="navy-card p-8 rounded-sm flex flex-col justify-between">
        <div>
          <span className="font-mono text-xs text-navy-300 block mb-4">{homeContent.whyDiagana.label02PUBLICCOMMITMENT}</span>
          <h3 className="font-serif text-xl mb-3 leading-snug text-white">{homeContent.whyDiagana.headingCommunityFocused}</h3>
          <p className="text-navy-100/90 leading-relaxed text-sm sm:text-base">{homeContent.whyDiagana.textDiaganaLawBelievesThatStrongLocal}</p>
        </div>
      </div>
      <div className="navy-card p-8 rounded-sm flex flex-col justify-between">
        <div>
          <span className="font-mono text-xs text-navy-300 block mb-4">{homeContent.whyDiagana.label03INTERDISCIPLINARYLEADERSHIP}</span>
          <h3 className="font-serif text-xl mb-3 leading-snug text-white">{homeContent.whyDiagana.headingWellRoundedFounder}</h3>
          <p className="text-navy-100/90 leading-relaxed text-sm sm:text-base mb-6">{homeContent.whyDiagana.textAttorneyDiaganaProvidesYouWithMore}</p>
        </div>
        <Link href="/attorney" className="link-arrow btn-white px-5 py-3 text-sm font-semibold rounded-sm inline-flex items-center w-fit">{homeContent.whyDiagana.labelMeetTheAttorney}<span className="arrow">→</span></Link>
      </div>
    </div>
  </div>
</section>


<section className="py-24 bg-navy-50 border-b hr-line reveal">
  <div className="max-w-8xl mx-auto px-6 lg:px-12">
    <div className="text-center max-w-3xl mx-auto mb-16">
      <p className="eyebrow text-navy-700 mb-4">{homeContent.focusAreas.textFocusAreas}</p>
      <h2 className="font-serif text-3xl sm:text-4xl text-navy-900">{homeContent.focusAreas.headingComprehensiveTechnologyLegalSupport}</h2>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-stagger">
      <ServiceCards />
    </div>
  </div>
</section>


<section className="py-24 bg-white reveal">
  <div className="max-w-8xl mx-auto px-6 lg:px-12">
    <div className="max-w-2xl mb-14">
      <p className="eyebrow text-navy-700 mb-4">{homeContent.promise.textOurStandard}</p>
      <h2 className="font-serif text-3xl sm:text-4xl text-navy-900">{homeContent.promise.headingMyPromiseToYou}</h2>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-stagger">
      {homeContent.promise.items.map((item, index) => <div key={item.title} className="card-lift card-interactive border hr-line bg-white p-8 rounded-sm">
        <div className="card-icon w-9 h-9 rounded-full bg-navy-50 text-navy-700 font-mono text-xs font-semibold flex items-center justify-center mb-5">{String(index + 1).padStart(2, '0')}</div>
        <h4 className="font-serif text-xl mb-3 text-navy-900">{item.title}</h4>
        <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">{item.description}</p>
      </div>)}
    </div>
  </div>
</section>


<ConsultationCta content={homeContent.consultation} />
</main>
</>);
}
