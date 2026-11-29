import JsonLd from '@/components/json-ld';
import { attorneySchema } from '@/content/structured-data';
import { pageMetadata } from '@/lib/seo';
import AttorneyClient from './attorney-client';

export const metadata = pageMetadata('attorney');

export default function Page() {
  return (
    <>
      <JsonLd data={attorneySchema} />
      <AttorneyClient />
    </>
  );
}
