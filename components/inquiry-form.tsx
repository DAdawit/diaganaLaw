'use client';

import { sharedContent } from '@/content/shared';
import { site, emailHref } from '@/content/site';
import { useT } from '@/lib/i18n';
import { useState, type FormEvent, type ReactNode } from 'react';

export default function InquiryForm({ children, className }: { children: ReactNode; className?: string }) {
  const { t } = useT();
  const [submitted, setSubmitted] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className={className} onSubmit={submit}>
      {children}
      <p className="text-sm text-neutral-600">
        {t(sharedContent.inquiryForm.textOnlineSubmissionIsNotYetAvailable)}
        <a className="underline" href={emailHref}>
          {t(sharedContent.inquiryForm.labelEmail)}{site.email}
        </a>
        {t(sharedContent.inquiryForm.textToGetInTouch)}
      </p>
      <p role="status" className="text-sm text-navy-900">
        {submitted ? t(sharedContent.inquiryForm.submissionUnavailable) : ''}
      </p>
    </form>
  );
}
