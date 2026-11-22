import ConsultationCta from '@/components/consultation-cta';
import PageHero from '@/components/page-hero';
import { attorneyContent } from '@/content/attorney';
import JsonLd from "@/components/json-ld";
import { attorneySchema } from "@/content/structured-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("attorney");

export default function Page() {
 return (<>
<JsonLd data={attorneySchema} />
<main id="main-content" tabIndex={-1} className="scroll-mt-28">

<PageHero content={attorneyContent.hero} />

<section className="py-20 reveal">
  <div className="max-w-8xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-16">
    <div className="lg:col-span-4 space-y-10">
      <div className="portrait-frame">
        <div className="relative z-10 img-zoom aspect-[4/5] overflow-hidden rounded-2xl shadow-xl border border-navy-100">
          <img src="/assets/owner.jpg" alt={attorneyContent.profile.altNdiabouDiagana} className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="card-lift card-interactive border hr-line bg-navy-50/50 p-7 rounded-sm">
        <p className="eyebrow text-navy-700 mb-4">{attorneyContent.profile.textEducationCredentials}</p>
        <ul className="space-y-3 text-neutral-700 text-sm">
          <li className="flex gap-3"><span className="text-navy-700 font-bold">•</span>{attorneyContent.profile.labelJurisDoctorUniversityOfWashingtonSchool}</li>
          <li className="flex gap-3"><span className="text-navy-700 font-bold">•</span>{attorneyContent.profile.labelMasterOfBusinessAdministrationTexasA}</li>
          <li className="flex gap-3"><span className="text-navy-700 font-bold">•</span>{attorneyContent.profile.labelBachelorOfScienceManagementInformationSystems}</li>
          <li className="flex gap-3"><span className="text-navy-700 font-bold">•</span>{attorneyContent.profile.labelCertifiedInformationPrivacyProfessionalCIPPUS}</li>
          <li className="flex gap-3"><span className="text-navy-700 font-bold">•</span>{attorneyContent.profile.labelAdmittedToPracticeLawInWashington}</li>
        </ul>
      </div>

      <div className="card-lift card-interactive border hr-line bg-navy-50/50 p-7 rounded-sm">
        <p className="eyebrow text-navy-700 mb-4">{attorneyContent.profile.textAwardsRecognition}</p>
        <ul className="space-y-4 text-neutral-700 text-sm">
          <li className="border-l-2 border-navy-700 pl-4 py-1">
            <strong className="text-navy-900">{attorneyContent.profile.labelPublicServiceLeadershipAward}</strong><br />{attorneyContent.profile.labelWashingtonStateBarAssociation2024}</li>
          <li className="border-l-2 border-navy-700 pl-4 py-1">
            <strong className="text-navy-900">{attorneyContent.profile.labelGregoireFellowship}</strong><br />{attorneyContent.profile.labelUniversityOfWashingtonSchoolOfLaw}</li>
          <li className="border-l-2 border-navy-700 pl-4 py-1">
            <strong className="text-navy-900">{attorneyContent.profile.labelJackMacDonaldMeritAward}</strong><br />{attorneyContent.profile.labelUniversityOfWashingtonSchoolOfLaw2}</li>
        </ul>
      </div>
    </div>

    <div className="lg:col-span-8 prose prose-lg prose-neutral max-w-none text-neutral-700">
      <h2 className="font-serif text-3xl mb-6 text-navy-900">{attorneyContent.profile.headingNdiabouJabuDiagana}</h2>
      {attorneyContent.profile.biography.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    </div>
  </div>
</section>


<ConsultationCta content={attorneyContent.consultation} />
</main>
</>);
}
