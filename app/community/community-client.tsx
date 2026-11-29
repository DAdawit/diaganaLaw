'use client';

import PageHero from '@/components/page-hero';
import { communityContent } from '@/content/community';
import { sharedContent } from '@/content/shared';
import InquiryForm from '@/components/inquiry-form';
import { useT } from '@/lib/i18n';

export default function CommunityClient() {
  const { language, t } = useT();
  const estateTopics = t(communityContent.estatePlanning.topics);
  const educationTopics = t(communityContent.education.topics);

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <PageHero content={communityContent.hero} narrowTitle />

      <section className="bg-navy-50 bg-grid-light border-b hr-line reveal">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 py-20 text-center">
          <p className="font-serif text-2xl sm:text-3xl leading-relaxed max-w-3xl mx-auto text-navy-900">
            {t(communityContent.introduction.textAsPartOfTheFirmS)}
          </p>
        </div>
      </section>

      <section className="border-b hr-line reveal">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 py-24 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="eyebrow text-navy-700 mb-4">{t(communityContent.estatePlanning.textReducedFeeServices)}</p>
              <h2 className="font-serif text-3xl leading-snug text-navy-900">{t(communityContent.estatePlanning.headingEstatePlanningServicesMayInclude)}</h2>
            </div>
            <div className="img-zoom rounded-2xl overflow-hidden shadow-xl border border-navy-100 aspect-[16/10] bg-navy-50">
              <img
                src="/community.jpg"
                alt={language === 'fr' ? 'Planification successorale accessible pour les familles' : 'Accessible estate planning for individuals and families'}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <ul className="grid sm:grid-cols-2 gap-3 text-neutral-700">
              {estateTopics.map(topic => (
                <li
                  key={topic}
                  className="flex items-start gap-3 bg-navy-50/50 border hr-line rounded-sm px-4 py-3 text-sm sm:text-base"
                >
                  <span className="text-navy-700 font-bold mt-0.5">—</span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-l-4 border-navy-700 bg-navy-50/70 px-6 py-5 rounded-r-sm">
              <p className="text-neutral-700 leading-relaxed">{t(communityContent.estatePlanning.textForImmigrantAndInternationallyConnectedFamilies)}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-8xl mx-auto px-6 lg:px-12 py-24 reveal">
        <div className="grid md:grid-cols-2 gap-10 reveal-stagger">
          <div className="card-lift card-interactive border hr-line bg-white p-10 rounded-sm">
            <div className="card-icon w-10 h-10 rounded-full bg-navy-50 text-navy-700 flex items-center justify-center mb-6">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-7-4.35-7-10a4 4 0 017-2.65A4 4 0 0119 11c0 5.65-7 10-7 10z" />
              </svg>
            </div>
            <p className="eyebrow text-navy-700 mb-3">{t(communityContent.planningBenefits.textWhyPlanningMatters)}</p>
            <h3 className="font-serif text-2xl mb-4 leading-snug text-navy-900">{t(communityContent.planningBenefits.headingClarityForThePeopleYouLove)}</h3>
            <p className="text-neutral-600 leading-relaxed">{t(communityContent.planningBenefits.textEstatePlanningIsAboutMoreThan)}</p>
          </div>
          <div className="card-lift card-interactive border hr-line bg-white p-10 rounded-sm">
            <div className="card-icon w-10 h-10 rounded-full bg-navy-50 text-navy-700 flex items-center justify-center mb-6">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="12" rx="2" />
                <path d="M8 20h8M12 16v4" />
              </svg>
            </div>
            <p className="eyebrow text-navy-700 mb-3">{t(communityContent.planningBenefits.textTheModernLifeAngle)}</p>
            <h3 className="font-serif text-2xl mb-4 leading-snug text-navy-900">{t(communityContent.planningBenefits.headingPlanningForADigitalLife)}</h3>
            <p className="text-neutral-600 leading-relaxed">{t(communityContent.planningBenefits.textModernEstatesIncreasinglyIncludeDigitalAccounts)}</p>
          </div>
        </div>
      </section>

      <section className="border-t hr-line bg-navy-900 bg-grid-navy text-white reveal">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 py-24">
          <div className="max-w-2xl mb-14">
            <p className="eyebrow text-navy-300 mb-4">{t(communityContent.process.textHowItWorks)}</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">{t(communityContent.process.headingASimpleThreeStepProcess)}</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8 reveal-stagger">
            <div className="navy-card p-8 rounded-sm">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-white mb-5" style={{ background: '#4A6FA5' }}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 3h7l4 4v14H7z"></path><path d="M14 3v4h4"></path><path d="M9.5 12h6M9.5 15h6M9.5 18h3"></path>
                </svg>
              </div>
              <h4 className="font-serif text-xl mb-2 text-white">{t(communityContent.process.heading1Intake)}</h4>
              <p className="text-sm text-navy-100 leading-relaxed">{t(communityContent.process.textShareBasicInformationAboutYourFamily)}</p>
            </div>
            <div className="navy-card p-8 rounded-sm">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-white mb-5" style={{ background: '#283E62' }}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="3.4"></circle><path d="M5 20a7 7 0 0114 0"></path>
                </svg>
              </div>
              <h4 className="font-serif text-xl mb-2 text-white">{t(communityContent.process.heading2AttorneyConsultation)}</h4>
              <p className="text-sm text-navy-100 leading-relaxed">{t(communityContent.process.textDiscussYourFamilyPropertyAndPriorities)}</p>
            </div>
            <div className="navy-card p-8 rounded-sm">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-white mb-5 border border-navy-300/40" style={{ background: '#111E36' }}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 17c2-1 3-3 5-3s2 2 4 2 3-4 5-2"></path><path d="M15 5l4 4-8.5 8.5H6.5V13z"></path>
                </svg>
              </div>
              <h4 className="font-serif text-xl mb-2 text-white">{t(communityContent.process.heading3DocumentPreparationSigning)}</h4>
              <p className="text-sm text-navy-100 leading-relaxed">{t(communityContent.process.textReviewYourDocumentsAskQuestionsAnd)}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-8xl mx-auto px-6 lg:px-12 py-24 reveal">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="eyebrow text-navy-700 mb-4">{t(communityContent.education.textCommunityEducation)}</p>
              <h2 className="font-serif text-3xl leading-snug text-navy-900">{t(communityContent.education.headingAccessToLegalServicesBeginsWith)}</h2>
            </div>
            <div className="img-zoom rounded-2xl overflow-hidden shadow-xl border border-navy-100 aspect-[16/10] bg-navy-50">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=75"
                alt={language === 'fr' ? 'Atelier et présentation éducative communautaire' : 'Community education workshop and presentation'}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-neutral-600 leading-relaxed mb-6">{t(communityContent.education.textDiaganaLawIsCommittedToHelping)}</p>
            <p className="text-navy-900 mb-3 font-medium">{t(communityContent.education.textTopicsMayInclude)}</p>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-neutral-700 mb-8">
              {educationTopics.map(topic => (
                <li
                  key={topic}
                  className="flex items-start gap-2.5 bg-navy-50/50 border hr-line rounded-sm px-4 py-3"
                >
                  <span className="text-navy-700 font-bold">—</span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <p className="text-neutral-600 leading-relaxed">{t(communityContent.education.textCommunityOrganizationsInterestedInHostingAn)}</p>
          </div>
        </div>
      </section>

      <section className="border-t hr-line bg-navy-50 reveal">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 py-24">
          <div className="grid md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-5">
              <p className="eyebrow text-navy-700 mb-4">{t(communityContent.requestForm.textRequestConsideration)}</p>
              <h2 className="font-serif text-3xl mb-6 leading-snug text-navy-900">{t(communityContent.requestForm.headingSeekingEstatePlanningAssistance)}</h2>
              <p className="text-neutral-600 leading-relaxed mb-4">{t(communityContent.requestForm.textIfYouAreSeekingEstatePlanning)}</p>
              <p className="text-neutral-600 leading-relaxed">{t(communityContent.requestForm.textPleaseProvideABriefDescriptionOf)}</p>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <InquiryForm className="space-y-6 bg-white p-8 border hr-line rounded-sm shadow-sm">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="lb-name" className="block text-sm mb-2 text-neutral-700 font-medium">{t(sharedContent.forms.fullName)}</label>
                    <input type="text" id="lb-name" name="name" required className="field w-full px-4 py-3 text-base border hr-line rounded-sm" />
                  </div>
                  <div>
                    <label htmlFor="lb-email" className="block text-sm mb-2 text-neutral-700 font-medium">{t(sharedContent.forms.email)}</label>
                    <input type="email" id="lb-email" name="email" required className="field w-full px-4 py-3 text-base border hr-line rounded-sm" />
                  </div>
                </div>
                <div>
                  <label htmlFor="lb-details" className="block text-sm mb-2 text-neutral-700 font-medium">{t(communityContent.requestForm.labelBriefDescriptionOfYourSituation)}</label>
                  <textarea id="lb-details" name="details" rows={5} className="field w-full px-4 py-3 text-base border hr-line resize-none rounded-sm" placeholder={t(sharedContent.forms.confidentialityPlaceholder)}></textarea>
                </div>
                <button type="submit" className="btn-primary px-8 py-3.5 text-sm rounded-sm w-fit">{t(communityContent.requestForm.labelRequestEstatePlanningConsideration)}</button>
              </InquiryForm>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 py-10">
          <p className="text-xs text-neutral-400 leading-relaxed max-w-3xl">{t(communityContent.disclaimer.textSubmissionOfARequestDoesNot)}</p>
        </div>
      </section>
    </main>
  );
}
