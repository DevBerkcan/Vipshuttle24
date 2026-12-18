import Image from 'next/image';
import Link from 'next/link';
import {
  FaArrowRight, FaBriefcase, FaBuilding, FaCheckCircle, FaGlobeEurope, FaPhone,
  FaPlane, FaRoute, FaUsers, FaEnvelope, FaChevronRight,
} from 'react-icons/fa';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { business } from '@/i18n/business';
import { company } from '@/i18n/company';
import { getAbsoluteUrl, getPath } from '@/i18n/config';
import { breadcrumbNode, faqNode, graph, schemaIds, webPageNode } from '@/lib/schema';
import type { Lang } from '@/i18n/translations';

const USE_CASE_ICONS = [FaBriefcase, FaPlane, FaBuilding, FaRoute, FaGlobeEurope, FaUsers];

function SectionHeading({ badge, title, subline }: { badge: string; title: string; subline?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-14">
      <div className="inline-block px-5 py-2 glass-card mb-5">
        <span className="text-silver text-xs sm:text-sm font-medium tracking-widest uppercase">{badge}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gradient mb-4 leading-tight">{title}</h2>
      {subline && <p className="text-silver/70 text-sm sm:text-base lg:text-lg leading-relaxed">{subline}</p>}
    </div>
  );
}

export default function BusinessPage({ lang }: { lang: Lang }) {
  const c = business[lang];
  const url = getAbsoluteUrl(getPath(lang, 'business'));
  const homeUrl = getAbsoluteUrl(getPath(lang, 'home'));
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(c.mailSubject)}&body=${encodeURIComponent(c.mailBody)}`;

  return (
    <main className="min-h-screen bg-midnight">
      <JsonLd
        data={graph(
          webPageNode({
            url,
            lang: lang === 'en' ? 'en' : 'de-DE',
            name: c.heroH1,
            description: c.summary,
            about: `${company.url}/#corporate-chauffeur-service`,
          }),
          breadcrumbNode(url, [
            { name: c.breadcrumbHome, url: homeUrl },
            { name: c.breadcrumbSelf, url },
          ]),
          {
            '@type': 'Service',
            '@id': `${company.url}/#corporate-chauffeur-service`,
            name: c.heroH1,
            serviceType: 'Corporate Chauffeur Service',
            description: c.summary,
            url,
            provider: { '@id': schemaIds.org },
            audience: { '@type': 'BusinessAudience', name: lang === 'en' ? 'Companies and corporate clients' : 'Unternehmen und Firmenkunden' },
            areaServed: [
              { '@type': 'City', name: 'Düsseldorf' },
              { '@type': 'State', name: 'Nordrhein-Westfalen' },
              { '@type': 'Country', name: 'Germany' },
            ],
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: c.useCasesH2,
              itemListElement: c.useCases.map((u) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: u.title, description: u.text },
              })),
            },
          },
          faqNode(`${url}#faq`, c.faq),
        )}
      />

      <Header />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/13.webp"
            alt={lang === 'en' ? 'VIPSHUTTLE24 Mercedes-Benz fleet in front of office buildings in Düsseldorf' : 'VIPSHUTTLE24 Mercedes-Benz Flotte vor Bürogebäuden in Düsseldorf'}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/60" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-36 lg:pt-44 pb-20">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs sm:text-sm text-silver/60">
              <li><Link href={getPath(lang, 'home')} className="hover:text-silver transition-colors">{c.breadcrumbHome}</Link></li>
              <li aria-hidden="true"><FaChevronRight className="text-[10px]" /></li>
              <li aria-current="page" className="text-silver/80">{c.breadcrumbSelf}</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass-card mb-6">
              <FaBriefcase className="text-platinum text-sm" aria-hidden="true" />
              <span className="text-silver text-xs font-medium tracking-widest uppercase">{c.heroEyebrow}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-gradient leading-tight mb-6">{c.heroH1}</h1>
            <p className="text-silver/80 text-base sm:text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl">{c.heroLead}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={mailto} className="btn-primary inline-flex items-center justify-center gap-2">
                {c.ctaPrimary}
                <FaArrowRight className="text-sm" aria-hidden="true" />
              </a>
              <a href={`tel:${company.phone}`} className="btn-secondary inline-flex items-center justify-center gap-2">
                <FaPhone className="text-sm" aria-hidden="true" />
                {c.ctaPhone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SUMMARY (answer box for search engines & AI assistants) ── */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-6 sm:p-8 lg:p-10 max-w-4xl mx-auto border-l-2 border-platinum/60">
            <h2 className="text-silver font-display font-semibold text-lg sm:text-xl mb-3">{c.summaryTitle}</h2>
            <p className="text-silver/80 text-sm sm:text-base lg:text-lg leading-relaxed">{c.summary}</p>
          </div>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-silver/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge={c.useCasesBadge} title={c.useCasesH2} subline={c.useCasesSubline} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {c.useCases.map((u, i) => {
              const Icon = USE_CASE_ICONS[i] ?? FaBriefcase;
              return (
                <article key={u.title} className="glass-card p-6 sm:p-7 group hover:shadow-glow transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-silver/20 to-platinum/20 rounded-xl flex items-center justify-center mb-5">
                    <Icon className="text-2xl text-silver" aria-hidden="true" />
                  </div>
                  <h3 className="text-silver font-display font-bold text-lg mb-2">{u.title}</h3>
                  <p className="text-silver/70 text-sm leading-relaxed">{u.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="py-16 lg:py-24" style={{ background: 'rgba(0,0,0,0.2)' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge={c.benefitsBadge} title={c.benefitsH2} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto">
            {c.benefits.map((b) => (
              <div key={b.title} className="glass-card p-6 flex gap-4">
                <FaCheckCircle className="text-platinum text-lg flex-shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="text-silver font-display font-bold text-base sm:text-lg mb-1">{b.title}</h3>
                  <p className="text-silver/70 text-sm leading-relaxed">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRADE FAIRS ── */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge={c.messeBadge} title={c.messeH2} subline={c.messeText} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-5xl mx-auto">
            {[
              { title: c.messeDusTitle, items: c.messeDus },
              { title: c.messeOtherTitle, items: c.messeOther },
            ].map((col) => (
              <div key={col.title} className="glass-card p-6 sm:p-8">
                <h3 className="text-silver font-display font-bold text-lg sm:text-xl mb-4">{col.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {col.items.map((m) => (
                    <li key={m} className="px-3 py-1.5 rounded-full border border-silver/15 text-silver/80 text-xs sm:text-sm">{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FLEET TABLE ── */}
      <section className="py-16 lg:py-24" style={{ background: 'rgba(0,0,0,0.2)' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge={c.fleetBadge} title={c.fleetH2} />
          <div className="glass-card overflow-x-auto max-w-5xl mx-auto">
            <table className="w-full text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-silver/15">
                  {c.fleetCols.map((col) => (
                    <th key={col} scope="col" className="p-4 sm:p-5 text-platinum font-semibold uppercase tracking-wider text-xs">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.fleet.map(([vehicle, pax, use]) => (
                  <tr key={vehicle} className="border-b border-silver/10 last:border-0">
                    <th scope="row" className="p-4 sm:p-5 text-silver font-medium whitespace-nowrap">{vehicle}</th>
                    <td className="p-4 sm:p-5 text-silver/80 whitespace-nowrap">{pax}</td>
                    <td className="p-4 sm:p-5 text-silver/70">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge={c.processBadge} title={c.processH2} />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {c.process.map((p) => (
              <li key={p.title} className="glass-card p-6 sm:p-7">
                <h3 className="text-silver font-display font-bold text-lg mb-2">{p.title}</h3>
                <p className="text-silver/70 text-sm leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq badge={c.faqBadge} headline={c.faqH2} items={c.faq} />

      {/* ── CTA ── */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-3xl">
          <div className="glass-card p-8 sm:p-10 lg:p-14 text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gradient mb-4 leading-tight">{c.ctaH2}</h2>
            <p className="text-silver/70 text-base sm:text-lg mb-8 leading-relaxed max-w-xl mx-auto">{c.ctaText}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`tel:${company.phone}`} className="btn-primary inline-flex items-center justify-center gap-2">
                <FaPhone className="text-sm" aria-hidden="true" />
                {company.phoneDisplay}
              </a>
              <a href={mailto} className="btn-secondary inline-flex items-center justify-center gap-2">
                <FaEnvelope className="text-sm" aria-hidden="true" />
                {c.ctaMail}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
