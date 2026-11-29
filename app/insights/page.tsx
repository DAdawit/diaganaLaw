import JsonLd from '@/components/json-ld';
import { insightsSchema } from '@/content/structured-data';
import { pageMetadata } from '@/lib/seo';
import InsightsClient from './insights-client';

export const metadata = pageMetadata('insights');

export default function Page() {
  return (
    <>
      <JsonLd data={insightsSchema} />
      <InsightsClient />
    </>
  );
}
