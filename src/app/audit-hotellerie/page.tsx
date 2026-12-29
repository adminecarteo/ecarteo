import type { Metadata } from 'next';
import { hospitalityMetadata } from '@/components/marketing/content';
import { HospitalityPageContent } from '@/components/marketing/hospitality';
import { PublisherInformation } from '@/components/publisher-information';
import { publicPageMetadata } from '@/lib/public-site';
import { getRequestLocale } from '@/server/locale';

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...hospitalityMetadata[await getRequestLocale()],
    ...publicPageMetadata('/audit-hotellerie'),
  };
}

export default function Page() {
  return <HospitalityPageContent publisher={<PublisherInformation />} />;
}
