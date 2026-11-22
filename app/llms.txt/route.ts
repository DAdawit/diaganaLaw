import { crawlerOverview } from '@/content/crawler-overview';

export const dynamic = 'force-static';

export function GET() {
  return new Response(crawlerOverview, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
