'use client';

import PageHero from '@/components/page-hero';
import { contactContent } from '@/content/contact';
import { sharedContent } from '@/content/shared';
import { site, emailHref, locationLabel } from '@/content/site';
import InquiryForm from '@/components/inquiry-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useT } from '@/lib/i18n';

export default function ContactClient() {
  const { t } = useT();

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <PageHero content={contactContent.hero} narrowTitle narrowDescription />

      <section className="max-w-8xl mx-auto px-6 lg:px-12 pt-14 pb-12 reveal">
        <div className="border-l-4 border-navy-700 bg-navy-50 px-6 py-5 max-w-3xl rounded-r-sm">
          <p className="text-sm text-neutral-700 leading-relaxed">{t(contactContent.confidentiality.textForMattersRequiringAConflictsCheck)}</p>
        </div>
      </section>

      <section className="max-w-8xl mx-auto px-6 lg:px-12 pb-24 grid md:grid-cols-12 gap-12 reveal">
        <div className="md:col-span-5">
          <p className="eyebrow text-navy-700 mb-4">{t(contactContent.contactForm.textScheduleDirectly)}</p>
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-lift group relative block border hr-line aspect-[4/5] overflow-hidden rounded-sm bg-navy-900 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1745015446589-7ee6f702d8c1?auto=format&fit=crop&w=1200&q=70')" }}
          >
            <div className="absolute inset-0 bg-navy-900/80 group-hover:bg-navy-900/70 transition-colors"></div>
            <div className="relative h-full flex flex-col items-center justify-center text-center p-10 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 mb-5 text-navy-100 transition-transform duration-300 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              <p className="font-serif text-xl mb-2">{t(sharedContent.actions.bookConsultation)}</p>
              <p className="text-navy-100 text-sm max-w-xs mb-5">{t(contactContent.contactForm.textPickATimeDirectlyFromThe)}</p>
              <Button asChild variant="white" className="px-6 py-2.5">
                <span>{t(contactContent.contactForm.labelOpenCalendly)}</span>
              </Button>
            </div>
          </a>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <p className="eyebrow text-navy-700 mb-4">{t(contactContent.contactForm.textOrSendAMessage)}</p>
          <InquiryForm className="space-y-6 bg-navy-50/40 p-8 border hr-line rounded-sm">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm mb-2 text-neutral-700 font-medium">{t(sharedContent.forms.fullName)}</label>
                <Input type="text" id="name" name="name" required />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm mb-2 text-neutral-700 font-medium">{t(sharedContent.forms.email)}</label>
                <Input type="email" id="email" name="email" required />
              </div>
            </div>

            <div>
              <label htmlFor="org-type" className="block text-sm mb-2 text-neutral-700 font-medium">{t(contactContent.contactForm.labelOrganizationType)}</label>
              <Select name="org-type">
                <SelectTrigger id="org-type">
                  <SelectValue placeholder={t(contactContent.contactForm.optionSelectOne)} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tech-business">{t(contactContent.contactForm.optionTechnologyGrowthCompany)}</SelectItem>
                  <SelectItem value="public-agency">{t(contactContent.contactForm.optionPublicAgencyMunicipality)}</SelectItem>
                  <SelectItem value="individual">{t(contactContent.contactForm.optionIndividual)}</SelectItem>
                  <SelectItem value="other">{t(contactContent.contactForm.optionOther)}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label htmlFor="details" className="block text-sm mb-2 text-neutral-700 font-medium">{t(contactContent.contactForm.labelBrieflyWhatDoYouNeedHelp)}</label>
              <Textarea id="details" name="details" rows={5} placeholder={t(sharedContent.forms.confidentialityPlaceholder)} />
            </div>

            <Button type="submit" size="lg" className="w-fit">{t(contactContent.contactForm.labelSendMessage)}</Button>
          </InquiryForm>

          <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2 gap-4 text-sm text-neutral-700">
            <a href={emailHref} className="card-lift card-interactive border hr-line bg-white p-4 rounded-sm flex items-center gap-3 hover:text-navy-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-navy-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              <span className="min-w-0 break-all">{site.email}</span>
            </a>
            <a href={site.phone.href} className="card-lift card-interactive border hr-line bg-white p-4 rounded-sm flex items-center gap-3 hover:text-navy-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-navy-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M3 5a2 2 0 012-2h2.28a1 1 0 01.98.804l.878 4.114a1 1 0 01-.55 1.11l-1.7.85a12.042 12.042 0 006.586 6.586l.85-1.7a1 1 0 011.11-.55l4.114.878a1 1 0 01.804.98V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z"></path>
              </svg>
              <span>{site.phone.label}</span>
            </a>
            <div className="card-lift card-interactive border hr-line bg-white p-4 rounded-sm flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-navy-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <span>{locationLabel}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y hr-line bg-navy-50/80 bg-grid-light text-navy-900 reveal">
        <div className="pointer-events-none absolute -right-24 -top-40 h-96 w-96 rounded-full border border-navy-200/80" />
        <div className="pointer-events-none absolute -right-8 -top-24 h-64 w-64 rounded-full border border-navy-200/60" />
        <div className="relative z-10 max-w-8xl mx-auto px-6 lg:px-12 py-20 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl mb-4 text-navy-900">{t(contactContent.closing.title)}</h2>
          <p className="text-neutral-600 max-w-xl mx-auto leading-relaxed">{t(contactContent.closing.description)}</p>
        </div>
      </section>
    </main>
  );
}
