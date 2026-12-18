import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Fleet from '@/components/Fleet';
import Booking from '@/components/Booking';
import Footer from '@/components/Footer';
import Gallery from '@/components/Gallery';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { homeFaq, faqHeadings } from '@/i18n/faq';
import { getAbsoluteUrl, getPath } from '@/i18n/config';
import { faqNode, graph, webPageNode } from '@/lib/schema';
import type { Lang } from '@/i18n/translations';

export default function HomePage({ lang }: { lang: Lang }) {
  const url = getAbsoluteUrl(getPath(lang, 'home'));
  const faq = homeFaq[lang];
  const headings = faqHeadings[lang];

  return (
    <main className="min-h-screen">
      <JsonLd
        data={graph(
          webPageNode({
            url,
            lang: lang === 'en' ? 'en' : 'de-DE',
            name: lang === 'en' ? 'VIPSHUTTLE24 – VIP & Corporate Chauffeur Service Germany' : 'VIPSHUTTLE24 – Chauffeur Service Düsseldorf',
            description:
              lang === 'en'
                ? 'Premium chauffeur service from Düsseldorf for companies and VIPs across Germany.'
                : 'Premium Chauffeur Service aus Düsseldorf für Unternehmen und VIPs in ganz Deutschland.',
          }),
          faqNode(`${url}#faq`, faq),
        )}
      />
      <Header />
      <Hero />
      <Services />
      <Fleet />
      <Gallery />
      <Faq badge={headings.badge} headline={headings.headline} subline={headings.subline} items={faq} />
      <Booking />
      <Footer />
    </main>
  );
}
