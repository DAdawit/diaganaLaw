'use client';

import { sharedContent } from '@/content/shared';

import { site, emailHref } from "@/content/site";

import { useState, type FormEvent, type ReactNode } from 'react';

export default function InquiryForm({ children, className }: { children: ReactNode; className?: string }) {
  const [message, setMessage] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(sharedContent.inquiryForm.submissionUnavailable);
  }
  return <form className={className} onSubmit={submit}>
    {children}
    <p className="text-sm text-neutral-600">{sharedContent.inquiryForm.textOnlineSubmissionIsNotYetAvailable}<a className="underline" href={emailHref}>{sharedContent.inquiryForm.labelEmail}{site.email}</a>{sharedContent.inquiryForm.textToGetInTouch}</p>
    <p role="status" className="text-sm text-navy-900">{message}</p>
  </form>;
}
