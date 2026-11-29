import JsonLd from '@/components/json-ld';
import { homeSchema } from '@/content/structured-data';
import { pageMetadata } from '@/lib/seo';
import HomeClient from './home-client';

export const metadata = pageMetadata('home');

export default function Page() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <HomeClient />
    </>
  );
}
