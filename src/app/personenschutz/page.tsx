import type { Metadata } from 'next';
import PersonenschutzPage from '@/components/PersonenschutzPage';
import { getLegalMetadata } from '@/i18n/seo';

export const metadata: Metadata = getLegalMetadata('personenschutzDetail', 'de');

export default function Page() {
  return <PersonenschutzPage lang="de" />;
}
