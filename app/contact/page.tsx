import JsonLd from '@/components/json-ld';
import { contactSchema } from '@/content/structured-data';
import { pageMetadata } from '@/lib/seo';
import ContactClient from './contact-client';

export const metadata = pageMetadata('contact');

export default function Page() {
  return (
    <>
      <JsonLd data={contactSchema} />
      <ContactClient />
    </>
  );
}
