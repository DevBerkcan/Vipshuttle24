import type { Metadata } from 'next';
import BusinessPage from '@/components/BusinessPage';
import { getLegalMetadata } from '@/i18n/seo';

export const metadata: Metadata = getLegalMetadata('business', 'de');

export default function Page() {
  return <BusinessPage lang="de" />;
}
