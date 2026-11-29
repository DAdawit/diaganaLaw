'use client';

import { sharedContent } from '@/content/shared';
import { site, locationLabel, navigation } from '@/content/site';
import { useT } from '@/lib/i18n';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const { t } = useT();
  const pathname = usePathname().replace(/\/$/, '') || '/';

  const handleNavClick = (href: string) => {
    if (href === '/' && pathname === '/') {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    }
  };
  return (
    <footer className="border-t hr-line mt-24">
      <div className="max-w-8xl mx-auto px-6 lg:px-12 py-14 grid sm:grid-cols-2 md:grid-cols-4 gap-10 text-sm">
        <div className="col-span-2 md:col-span-1">
          <img src="/assets/logo.png" alt={t(sharedContent.footer.altDiaganaLaw)} className="h-24 w-auto mb-4 object-contain" />
          <p className="text-neutral-500 leading-relaxed">{t(sharedContent.footer.textTechnologyLawAIGovernanceCybersecurityTechnology)}</p>
        </div>
        <div>
          <p className="eyebrow text-navy-700 mb-4">{t(sharedContent.footer.textSite)}</p>
          <ul className="space-y-2.5 text-neutral-600 text-base">
            {navigation.map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  scroll={true}
                  onClick={() => handleNavClick(href)}
                  className="hover:text-navy-700 transition-colors"
                >
                  {t(label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-navy-700 mb-4">{t(sharedContent.footer.textLegal)}</p>
          <ul className="space-y-2.5 text-neutral-600 text-base">
            <li>
              <a href={site.termsUrl} download={t(sharedContent.footer.downloadTermsAndPrivacyPolicyDocx)} className="hover:text-navy-700 transition-colors">
                {t(sharedContent.footer.labelTermsAndPrivacyPolicy)}
              </a>
            </li>
            <li>
              <a href="#legal-disclaimer" className="hover:text-navy-700 transition-colors">
                {t(sharedContent.footer.labelAttorneyAdvertisingDisclaimer)}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-navy-700 mb-4">{t(sharedContent.footer.textContact)}</p>
          <ul className="space-y-2.5 text-neutral-600 text-base">
            <li>{site.email}</li>
            <li>{site.phone.label}</li>
            <li>{locationLabel}</li>
          </ul>
        </div>
      </div>
      <div className="border-t hr-line">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 py-6 text-xs text-neutral-500">
          <p id="legal-disclaimer" tabIndex={-1} className="scroll-mt-28">{t(sharedContent.footer.textInformationProvidedOnThisWebsiteIs)}</p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>{t(sharedContent.footer.text2026DiaganaLawPLLCAllRights)}</p>
            <a href="https://www.linkedin.com/in/dawit-d/" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-navy-700 transition-colors sm:text-right">
              {t(sharedContent.footer.labelDevelopedByDawitD)}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
