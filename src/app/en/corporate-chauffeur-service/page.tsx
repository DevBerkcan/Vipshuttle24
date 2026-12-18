import type { Metadata } from 'next';
import BusinessPage from '@/components/BusinessPage';
import { getLegalMetadata } from '@/i18n/seo';

export const metadata: Metadata = getLegalMetadata('business', 'en');

export default function Page() {
  return <BusinessPage lang="en" />;
}
