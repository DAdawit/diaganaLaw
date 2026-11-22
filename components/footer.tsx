import { sharedContent } from '@/content/shared';
import { site, locationLabel, navigation } from "@/content/site";
import Link from "next/link";
export default function Footer() { return (<footer className="border-t hr-line mt-24">
  <div className="max-w-8xl mx-auto px-6 lg:px-12 py-14 grid sm:grid-cols-2 md:grid-cols-4 gap-10 text-sm">
    <div className="col-span-2 md:col-span-1">
      <img src="/assets/logo.png" alt={sharedContent.footer.altDiaganaLaw} className="h-24 w-auto mb-4 object-contain" />
      <p className="text-neutral-500 leading-relaxed">{sharedContent.footer.textTechnologyLawAIGovernanceCybersecurityTechnology}</p>
    </div>
    <div>
      <p className="eyebrow text-navy-700 mb-4">{sharedContent.footer.textSite}</p>
      <ul className="space-y-2.5 text-neutral-600 text-base">
        {navigation.map(([href, label]) => <li key={href}><Link href={href} className="hover:text-navy-700 transition-colors">{label}</Link></li>)}
      </ul>
    </div>
    <div>
      <p className="eyebrow text-navy-700 mb-4">{sharedContent.footer.textLegal}</p>
      <ul className="space-y-2.5 text-neutral-600 text-base">
        <li><a href={site.termsUrl} download={sharedContent.footer.downloadTermsAndPrivacyPolicyDocx} className="hover:text-navy-700 transition-colors">{sharedContent.footer.labelTermsAndPrivacyPolicy}</a></li>
        <li><a href="#legal-disclaimer" className="hover:text-navy-700 transition-colors">{sharedContent.footer.labelAttorneyAdvertisingDisclaimer}</a></li>
      </ul>
    </div>
    <div>
      <p className="eyebrow text-navy-700 mb-4">{sharedContent.footer.textContact}</p>
      <ul className="space-y-2.5 text-neutral-600 text-base">
        <li>{site.email}</li>
        <li>{site.phone.label}</li>
        <li>{locationLabel}</li>
      </ul>
    </div>
  </div>
  <div className="border-t hr-line">
    <div className="max-w-8xl mx-auto px-6 lg:px-12 py-6 text-xs text-neutral-500">
      <p id="legal-disclaimer" tabIndex={-1} className="scroll-mt-28">{sharedContent.footer.textInformationProvidedOnThisWebsiteIs}</p>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>{sharedContent.footer.text2026DiaganaLawPLLCAllRights}</p>
        <a href="https://www.linkedin.com/in/dawit-d/" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-navy-700 transition-colors sm:text-right">{sharedContent.footer.labelDevelopedByDawitD}</a>
      </div>
    </div>
  </div>
</footer>); }
