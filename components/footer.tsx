"use client";

import { sharedContent } from "@/content/shared";
import { services } from "@/content/services";
import { site, locationLabel, navigation, emailHref } from "@/content/site";
import { useT } from "@/lib/i18n";
import ServiceIcon from "@/components/service-icon";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const { t } = useT();
  const pathname = usePathname().replace(/\/$/, "") || "/";

  const handleNavClick = (href: string) => {
    if (href === "/" && pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  };

  const linkClass =
    "group inline-flex items-center gap-2.5 text-neutral-600 hover:text-navy-900 transition-colors duration-200";
  const iconClass =
    "text-navy-700/75 group-hover:text-navy-900 group-hover:scale-110 transition-all duration-200 shrink-0";
  const labelClass =
    "group-hover:translate-x-1 transition-transform duration-200";

  return (
    <footer className="border-t hr-line bg-navy-50/50 bg-grid-light">
      <div className="max-w-8xl mx-auto px-6 lg:px-12 pt-10 pb-6 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4 order-2 lg:order-1">
          <Link
            href="/"
            onClick={() => handleNavClick("/")}
            aria-label={t(sharedContent.header.ariaLabelDiaganaLawHome)}
          >
            <img
              src="/assets/logo.png"
              alt={t(sharedContent.footer.altDiaganaLaw)}
              className="h-20 w-auto object-contain object-left"
            />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-600">
            {t(
              sharedContent.footer
                .textTechnologyLawAIGovernanceCybersecurityTechnology,
            )}
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-neutral-700">
            <li>
              <a
                href={emailHref}
                className="group inline-flex items-center gap-2.5 hover:text-navy-900 transition-colors duration-200"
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
                className="group inline-flex items-center gap-2.5 hover:text-navy-900 transition-colors duration-200"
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
            <li className="inline-flex items-center gap-2.5 text-neutral-700">
              <svg
                className="w-4 h-4 text-navy-700/75 shrink-0"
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
        </div>

        <div className="lg:col-span-8 grid sm:grid-cols-3 gap-10 text-sm order-1 lg:order-2">
          <div>
            <p className="eyebrow !font-bold text-navy-700 mb-4">
              {t(sharedContent.footer.textSite)}
            </p>
            <ul className="space-y-2.5">
              {navigation.map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    scroll={true}
                    onClick={() => handleNavClick(href)}
                    aria-current={pathname === href ? "page" : undefined}
                    className={`${linkClass} ${pathname === href ? "text-navy-900 font-medium" : ""}`}
                  >
                    <svg
                      className={`w-3.5 h-3.5 ${iconClass}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                    <span className={labelClass}>{t(label)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow !font-bold text-navy-700 mb-4">
              {t(sharedContent.footer.textPractice)}
            </p>
            <ul className="space-y-2.5">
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
            <p className="eyebrow !font-bold text-navy-700 mb-4">
              {t(sharedContent.footer.textLegal)}
            </p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={site.termsUrl}
                  download={t(
                    sharedContent.footer.downloadTermsAndPrivacyPolicyDocx,
                  )}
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
                  <span className={labelClass}>
                    {t(sharedContent.footer.labelTermsAndPrivacyPolicy)}
                  </span>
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
                  <span className={labelClass}>
                    {t(sharedContent.footer.labelAttorneyAdvertisingDisclaimer)}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-6 lg:px-12 lg:pr-24 pb-8 pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-block w-fit px-6 py-3 text-sm rounded-sm"
        >
          {t(sharedContent.actions.bookConsultation)}
        </a>
        <p className="text-sm text-neutral-600">
          {t(sharedContent.footer.text2026DiaganaLawPLLCAllRights)}
        </p>
      </div>
    </footer>
  );
}
