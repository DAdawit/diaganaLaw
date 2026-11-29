import JsonLd from '@/components/json-ld';
import { communitySchema } from '@/content/structured-data';
import { pageMetadata } from '@/lib/seo';
import CommunityClient from './community-client';

export const metadata = pageMetadata('community');

export default function Page() {
  return (
    <>
      <JsonLd data={communitySchema} />
      <CommunityClient />
    </>
  );
}
