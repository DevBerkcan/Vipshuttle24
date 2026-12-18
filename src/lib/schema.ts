import { company, sameAsProfiles } from '@/i18n/company';
import type { FaqItem } from '@/i18n/faq';

const ORG_ID = `${company.url}/#business`;
const WEBSITE_ID = `${company.url}/#website`;

export const schemaIds = { org: ORG_ID, website: WEBSITE_ID };

const cities = [
  'Düsseldorf', 'Köln', 'Bonn', 'Essen', 'Dortmund', 'Duisburg', 'Neuss', 'Krefeld',
  'Frankfurt am Main', 'Hamburg', 'München', 'Berlin', 'Stuttgart', 'Hannover', 'Leipzig',
];

const airports = [
  'Düsseldorf Airport (DUS)', 'Köln Bonn Airport (CGN)', 'Frankfurt Airport (FRA)',
  'Munich Airport (MUC)', 'Hamburg Airport (HAM)', 'Berlin Brandenburg Airport (BER)',
];

/** The company as one entity: LocalBusiness for Maps/local search, Organization for the knowledge graph. */
export function organizationNode() {
  return {
    '@type': ['LocalBusiness', 'Organization'],
    '@id': ORG_ID,
    name: company.name,
    alternateName: company.alternateNames,
    description:
      'VIPSHUTTLE24 is a premium chauffeur and luxury car service based in Düsseldorf, Germany, serving corporate clients, delegations, trade-fair exhibitors and VIPs with discreet, multilingual drivers and an all-Mercedes-Benz fleet (S-Class, E-Class, V-Class, Sprinter, Tourismo coach). Services: corporate chauffeur service, airport transfers, roadshows, trade-fair shuttles, group and coach transfers, event logistics and close protection via licensed partners.',
    slogan: 'Ihre Reise beginnt mit Exzellenz',
    url: company.url,
    logo: { '@type': 'ImageObject', url: company.logo, width: 778, height: 321 },
    image: company.image,
    telephone: company.phone,
    email: company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressRegion: company.address.region,
      addressCountry: company.address.country,
    },
    geo: { '@type': 'GeoCoordinates', ...company.geo },
    hasMap: company.mapsUrl,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'reservations',
        telephone: company.phone,
        email: company.email,
        availableLanguage: ['German', 'English', 'Turkish'],
        areaServed: ['DE', 'AT', 'CH', 'NL', 'BE', 'LU'],
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        name: 'Corporate accounts / Firmenkunden',
        telephone: company.phone,
        email: company.email,
        availableLanguage: ['German', 'English'],
      },
    ],
    sameAs: sameAsProfiles,
    priceRange: '€€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Credit Card, Bank Transfer, Invoice',
    knowsLanguage: ['de', 'en', 'tr'],
    knowsAbout: [
      'Chauffeur service', 'Corporate chauffeur service', 'Executive transportation',
      'Airport transfer', 'Trade fair shuttle', 'Messe Düsseldorf', 'Roadshow logistics',
      'Delegation transport', 'Event transportation', 'Group transfer', 'Coach hire',
      'Close protection', 'Mercedes-Benz S-Class', 'Mercedes-Benz V-Class',
    ],
    areaServed: [
      ...['Germany', 'Austria', 'Switzerland', 'Netherlands', 'Belgium', 'Luxembourg'].map((name) => ({ '@type': 'Country', name })),
      { '@type': 'State', name: 'Nordrhein-Westfalen' },
      ...cities.map((name) => ({ '@type': 'City', name })),
      ...airports.map((name) => ({ '@type': 'Airport', name })),
    ],
    hasOfferCatalog: { '@id': `${company.url}/#services` },
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: company.url,
    name: company.name,
    description: 'VIP Chauffeur & Business Car Service Germany – Premium Limousinenservice Düsseldorf und NRW',
    inLanguage: ['de-DE', 'en'],
    publisher: { '@id': ORG_ID },
  };
}

type ServiceDef = { slug: string; name: string; description: string; serviceType: string; url?: string };

const services: ServiceDef[] = [
  {
    slug: 'corporate-chauffeur-service',
    name: 'Corporate Chauffeur Service / Business Chauffeur',
    serviceType: 'Corporate Transportation',
    url: `${company.url}/business-chauffeur`,
    description:
      'Chauffeur service for companies: executive and employee travel, client pickups, invoicing to the company, recurring-ride agreements, multilingual drivers, Mercedes-Benz fleet. Düsseldorf, NRW and Germany-wide.',
  },
  {
    slug: 'airport-transfer-germany',
    name: 'Airport Transfer Germany',
    serviceType: 'Airport Transfer',
    description:
      'Airport transfers to and from Düsseldorf (DUS), Cologne Bonn (CGN), Frankfurt (FRA), Munich (MUC), Hamburg (HAM) and Berlin (BER). Flight tracking, meet & greet with name board, luggage assistance.',
  },
  {
    slug: 'trade-fair-shuttle',
    name: 'Trade Fair Shuttle / Messe-Transfer',
    serviceType: 'Trade Fair Transportation',
    url: `${company.url}/business-chauffeur`,
    description:
      'Shuttles for exhibitors and visitors between airport, hotel and Messe Düsseldorf (boot, ProWein, MEDICA, drupa, interpack, EuroShop, wire & Tube) and trade fairs in Cologne, Essen, Frankfurt, Hanover and Munich.',
  },
  {
    slug: 'corporate-roadshow',
    name: 'Roadshows & Delegation Transport',
    serviceType: 'Corporate Transportation',
    url: `${company.url}/business-chauffeur`,
    description:
      'Multi-day roadshows, investor and delegation programmes across Germany and Europe with one coordinator, several vehicles and fixed schedules.',
  },
  {
    slug: 'vip-chauffeur-service',
    name: 'VIP Chauffeur Service',
    serviceType: 'VIP Chauffeur Service',
    description:
      'Discreet chauffeur service for executives, politicians, athletes and celebrities. NDA on request, 24/7.',
  },
  {
    slug: 'group-coach-transfer',
    name: 'Group Transfer & Coach Hire',
    serviceType: 'Group Transportation',
    description:
      'Group transfers for up to 50 passengers with Mercedes-Benz Sprinter and Tourismo coach — corporate events, incentives, trade-fair teams, sports teams.',
  },
  {
    slug: 'close-protection',
    name: 'Close Protection / Personenschutz',
    serviceType: 'Close Protection',
    url: `${company.url}/personenschutz`,
    description:
      'Close protection combined with chauffeur service, delivered by licensed security partners (§ 34a GewO).',
  },
];

export function serviceCatalogNode() {
  return {
    '@type': 'OfferCatalog',
    '@id': `${company.url}/#services`,
    name: 'VIPSHUTTLE24 Services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        '@id': `${company.url}/#${s.slug}`,
        name: s.name,
        description: s.description,
        serviceType: s.serviceType,
        ...(s.url ? { url: s.url } : {}),
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'Germany' },
      },
    })),
  };
}

export function faqNode(id: string, items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function webPageNode(opts: { url: string; name: string; description: string; lang: string; about?: string }) {
  return {
    '@type': 'WebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': opts.about ?? ORG_ID },
    publisher: { '@id': ORG_ID },
    primaryImageOfPage: company.image,
  };
}

export function breadcrumbNode(url: string, items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
