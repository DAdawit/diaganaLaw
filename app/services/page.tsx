import JsonLd from '@/components/json-ld';
import { servicesSchema } from '@/content/structured-data';
import { pageMetadata } from '@/lib/seo';
import ServicesClient from './services-client';

export const metadata = pageMetadata('services');

export default function Page() {
  return (
    <>
      <JsonLd data={servicesSchema} />
      <ServicesClient />
    </>
  );
}
