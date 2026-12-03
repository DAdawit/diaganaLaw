'use client';

import ConsultationCta from '@/components/consultation-cta';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { homeContent } from '@/content/home';
import { sharedContent } from '@/content/shared';
import { site } from '@/content/site';
import ServiceCards from '@/components/service-cards';
import { useT } from '@/lib/i18n';
import Link from 'next/link';

export default function HomeClient() {
  const { language, t } = useT();
  const promiseItems = t(homeContent.promise.items);

  const experienceLinks = [
    { label: homeContent.hero.labelTechnology, href: '/services#outside-technology-counsel' },
    { label: homeContent.hero.labelMunicipalGovernment, href: '/services#municipal-operations' },
    { label: homeContent.hero.labelPrivacy, href: '/services#privacy-data-governance' },
    { label: homeContent.hero.labelCybersecurity, href: '/services#cybersecurity-data-risk' },
    { label: homeContent.hero.labelComplexContracts, href: '/services#technology-contracts' },
  ];

  const credentialsChip = [
    t(homeContent.hero.labelJD),
    t(homeContent.hero.labelMBA),
    t(homeContent.hero.labelMIS),
    t(homeContent.hero.labelCIPPUS),
    t(homeContent.hero.labelCIPPE),
  ].join(' | ');

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <section className="border-b hr-line overflow-hidden bg-gradient-to-br from-navy-50/80 via-white to-navy-50/30 bg-grid-light">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 pt-24 pb-14 md:pt-28 md:pb-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="mb-4 hero-in hero-in-1">
              <div className="inline-flex items-center gap-2.5 bg-navy-50 border border-navy-100 px-3.5 py-1.5 rounded-sm mb-2">
                <span className="w-2 h-2 rounded-full bg-navy-700 pulse"></span>
                <p className="eyebrow text-navy-700" style={{ fontSize: '0.85rem' }}>{t(homeContent.hero.eyebrow)}</p>
              </div>
              <p className="text-sm sm:text-base text-navy-700 font-serif italic mt-1">{t(homeContent.hero.tagline)}</p>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.2rem] leading-[1.08] tracking-tight text-navy-900 hero-in hero-in-2">
              {t(homeContent.hero.title)}
            </h1>
            <p className="mt-5 text-sm sm:text-base text-neutral-600 max-w-xl leading-relaxed hero-in hero-in-3">
              {t(homeContent.hero.description)}
            </p>
            <div className="mt-5 pt-4 border-t hr-line space-y-2.5 text-sm text-neutral-700 hero-in hero-in-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-navy-900 mr-1">{t(homeContent.hero.labelExperience)}</span>
                {experienceLinks.map((item, idx) => (
                  <span key={item.href} className="inline-flex items-center gap-1.5">
                    {idx > 0 && <span className="text-navy-300">•</span>}
                    <Badge variant="gold" asChild>
                      <Link href={item.href}>
                        {t(item.label)}
                      </Link>
                    </Badge>
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-navy-900 mr-1">{t(homeContent.hero.labelCredentials)}</span>
                <Badge variant="gold" asChild className="font-mono text-xs">
                  <Link href="/attorney">
                    {credentialsChip}
                  </Link>
                </Badge>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 hero-in hero-in-4">
              <Button asChild size="lg">
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
                  {t(sharedContent.actions.bookConsultation)}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services">
                  {t(homeContent.hero.labelExploreServices)}
                </Link>
              </Button>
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
                <img src="/assets/owner.jpg" alt={t(homeContent.hero.portraitAlt)} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-900 bg-grid-navy text-white py-20 border-b border-navy-700 reveal">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow text-navy-300 mb-3">{t(homeContent.whyDiagana.textWhyDiaganaLaw)}</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">{t(homeContent.whyDiagana.headingLeadingTheWayForGrowingOrganizations)}</h2>
          </div>
          <div className="flex flex-col gap-8 reveal-stagger">
            {/* Item 1: Title & description on left, image on right */}
            <div className="navy-card rounded-sm grid md:grid-cols-12 items-stretch overflow-hidden md:min-h-[340px]">
              <div className="md:col-span-7 p-9 lg:p-12 flex flex-col justify-center">
                <span className="font-mono text-xs text-navy-300 block mb-3">{t(homeContent.whyDiagana.label01TAILOREDSTRATEGY)}</span>
                <h3 className="font-serif text-xl sm:text-2xl mb-3 leading-snug text-white">{t(homeContent.whyDiagana.headingPracticalCounselTailoredServices)}</h3>
                <p className="text-navy-100/90 leading-relaxed text-sm sm:text-base">{t(homeContent.whyDiagana.textOurLegalServicesAreTailoredFor)}</p>
              </div>
              <div className="md:col-span-5 relative h-72 md:h-auto overflow-hidden">
                <img
                  src="/img2.jpg"
                  alt={language === 'fr' ? 'Stratégie juridique et analyse technologique' : 'Tailored legal strategy and technology analysis'}
                  className="md:absolute md:inset-0 w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Item 2: Image on left, title & description on right */}
            <div className="navy-card rounded-sm grid md:grid-cols-12 items-stretch overflow-hidden md:min-h-[340px]">
              <div className="md:col-span-5 relative h-72 md:h-auto overflow-hidden order-2 md:order-1">
                <img
                  src="/community.jpg"
                  alt={language === 'fr' ? 'Collaboration et engagement communautaire' : 'Community collaboration and local organizations'}
                  className="md:absolute md:inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 p-9 lg:p-12 flex flex-col justify-center order-1 md:order-2">
                <span className="font-mono text-xs text-navy-300 block mb-3">{t(homeContent.whyDiagana.label02PUBLICCOMMITMENT)}</span>
                <h3 className="font-serif text-xl sm:text-2xl mb-3 leading-snug text-white">{t(homeContent.whyDiagana.headingCommunityFocused)}</h3>
                <p className="text-navy-100/90 leading-relaxed text-sm sm:text-base">{t(homeContent.whyDiagana.textDiaganaLawBelievesThatStrongLocal)}</p>
              </div>
            </div>

            {/* Item 3: Title & description on left, image on right */}
            <div className="navy-card rounded-sm grid md:grid-cols-12 items-stretch overflow-hidden md:min-h-[340px]">
              <div className="md:col-span-7 p-9 lg:p-12 flex flex-col justify-center">
                <span className="font-mono text-xs text-navy-300 block mb-3">{t(homeContent.whyDiagana.label03INTERDISCIPLINARYLEADERSHIP)}</span>
                <h3 className="font-serif text-xl sm:text-2xl mb-3 leading-snug text-white">{t(homeContent.whyDiagana.headingWellRoundedFounder)}</h3>
                <p className="text-navy-100/90 leading-relaxed text-sm sm:text-base mb-5">{t(homeContent.whyDiagana.textAttorneyDiaganaProvidesYouWithMore)}</p>
                <Button asChild variant="white" size="sm" className="font-semibold w-fit">
                  <Link href="/attorney" className="link-arrow">
                    {t(homeContent.whyDiagana.labelMeetTheAttorney)}<span className="arrow">→</span>
                  </Link>
                </Button>
              </div>
              <div className="md:col-span-5 relative h-72 md:h-auto overflow-hidden">
                <img
                  src="/rounded.jpg"
                  alt={language === 'fr' ? 'Leadership pluridisciplinaire en droit et affaires' : 'Interdisciplinary leadership across law and business'}
                  className="md:absolute md:inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-navy-50 border-b hr-line reveal">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="eyebrow text-navy-700 mb-4">{t(homeContent.focusAreas.textFocusAreas)}</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy-900">{t(homeContent.focusAreas.headingComprehensiveTechnologyLegalSupport)}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-stagger">
            <ServiceCards />
          </div>
        </div>
      </section>

      <section className="py-24 bg-white reveal">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="eyebrow text-navy-700 mb-4">{t(homeContent.promise.textOurStandard)}</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy-900">{t(homeContent.promise.headingMyPromiseToYou)}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-stagger">
            {promiseItems.map((item, index) => (
              <div key={item.title} className="card-lift card-interactive border hr-line bg-white p-8 rounded-sm">
                <div className="card-icon w-9 h-9 rounded-full bg-navy-50 text-navy-700 font-mono text-xs font-semibold flex items-center justify-center mb-5">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <h4 className="font-serif text-xl mb-3 text-navy-900">{item.title}</h4>
                <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta content={homeContent.consultation} />
    </main>
  );
}
