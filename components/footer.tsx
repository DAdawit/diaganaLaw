'use client';

import { sharedContent } from '@/content/shared';
import { services } from '@/content/services';
import { site, locationLabel, navigation, emailHref } from '@/content/site';
import { useT } from '@/lib/i18n';
import ServiceIcon from '@/components/service-icon';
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

  const linkClass =
    'group inline-flex items-center gap-2.5 text-neutral-200 hover:text-white transition-colors duration-200';
  const iconClass =
    'text-navy-300 group-hover:text-white group-hover:scale-110 transition-all duration-200 shrink-0';
  const labelClass =
    'group-hover:translate-x-1 transition-transform duration-200';

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-900 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,rgba(82,116,162,0.2),transparent_45%)]" />
      <div className="relative max-w-8xl mx-auto px-6 lg:px-12 pt-14 pb-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-4">
          <Link
            href="/"
            onClick={() => handleNavClick('/')}
            aria-label={t(sharedContent.header.ariaLabelDiaganaLawHome)}
            className="inline-flex rounded-sm bg-white px-4 py-2"
          >
            <img
              src="/assets/logo.png"
              alt={t(sharedContent.footer.altDiaganaLaw)}
              className="h-14 w-auto object-contain object-left"
            />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-200">
            {t(sharedContent.footer.textTechnologyLawAIGovernanceCybersecurityTechnology)}
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li>
              <a
                href={site.termsUrl}
                download={t(sharedContent.footer.downloadTermsAndPrivacyPolicyDocx)}
                className={linkClass}
              >
                <svg
                  className={`w-4 h-4 ${iconClass}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span className={labelClass}>{t(sharedContent.footer.labelTermsAndPrivacyPolicy)}</span>
              </a>
            </li>
            <li>
              <a href="#legal-disclaimer" className={linkClass}>
                <svg
                  className={`w-4 h-4 ${iconClass}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className={labelClass}>{t(sharedContent.footer.labelAttorneyAdvertisingDisclaimer)}</span>
              </a>
            </li>
          </ul>
        </div>

          <div className="order-1 grid gap-x-8 gap-y-10 text-sm sm:grid-cols-2 lg:col-span-8 lg:order-2 xl:grid-cols-3">
            <div>
            <p className="eyebrow !font-bold text-neutral-200 mb-5">
              {t(sharedContent.footer.textSite)}
            </p>
            <ul className="space-y-3">
              {navigation.map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    scroll={true}
                    onClick={() => handleNavClick(href)}
                    aria-current={pathname === href ? 'page' : undefined}
                    className={`${linkClass} ${pathname === href ? 'text-white font-medium' : ''}`}
                  >
                    <svg
                      className={`w-3.5 h-3.5 ${iconClass}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    <span className={labelClass}>{t(label)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow !font-bold text-neutral-200 mb-5">
              {t(sharedContent.footer.textPractice)}
            </p>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`} className={linkClass}>
                    <span className={iconClass} aria-hidden="true">
                      <ServiceIcon id={service.id} size={15} />
                    </span>
                    <span className={labelClass}>{t(service.label)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow !font-bold text-neutral-200 mb-5">
              {t(sharedContent.footer.textContact)}
            </p>
            <ul className="space-y-3 text-neutral-200">
              <li>
                <a
                  href={emailHref}
                  className="group inline-flex items-center gap-2.5 text-neutral-200 hover:text-white transition-colors duration-200 break-all"
                >
                  <svg
                    className={`w-4 h-4 ${iconClass}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span className={labelClass}>{site.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.phone.href}
                  className="group inline-flex items-center gap-2.5 text-neutral-200 hover:text-white transition-colors duration-200"
                >
                  <svg
                    className={`w-4 h-4 ${iconClass}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h2.28a1 1 0 01.98.804l.878 4.114a1 1 0 01-.55 1.11l-1.7.85a12.042 12.042 0 006.586 6.586l.85-1.7a1 1 0 011.11-.55l4.114.878a1 1 0 01.804.98V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z"
                    />
                  </svg>
                  <span className={labelClass}>{site.phone.label}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-neutral-200">
                <svg
                  className="w-4 h-4 text-navy-300 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>{locationLabel}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-sm border border-white/15 bg-white/5 text-white/75 hover:bg-white hover:text-navy-900 hover:border-white flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href={site.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-sm border border-white/15 bg-white/5 text-white/75 hover:bg-white hover:text-navy-900 hover:border-white flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.08c-.24.69-1.41 1.32-1.95 1.4-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.68-.62-2.95-1.27-4.88-4.24-5.03-4.44-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.08.13.08.72-.16 1.41z" />
                </svg>
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-sm border border-white/15 bg-white/5 text-white/75 hover:bg-white hover:text-navy-900 hover:border-white flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-neutral-200 sm:flex-row sm:items-center sm:justify-between">
          <p id="legal-disclaimer" className="max-w-3xl leading-relaxed">
            {t(sharedContent.footer.textInformationProvidedOnThisWebsiteIs)}
          </p>
          <p className="shrink-0">{t(sharedContent.footer.text2026DiaganaLawPLLCAllRights)}</p>
        </div>
      </div>
    </footer>
  );
}
