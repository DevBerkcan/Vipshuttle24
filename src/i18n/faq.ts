import type { Lang } from './translations';

export type FaqItem = { q: string; a: string };

/**
 * FAQ content — rendered visibly on the page AND emitted as FAQPage JSON-LD from the same data.
 * Answer-first style: the first sentence answers the question on its own, so search engines
 * and AI assistants (ChatGPT, Perplexity, Gemini, Google AI Overviews) can quote it directly.
 */
export const homeFaq: Record<Lang, FaqItem[]> = {
  de: [
    {
      q: 'Was ist VIPSHUTTLE24?',
      a: 'VIPSHUTTLE24 ist ein Premium-Chauffeur- und Limousinenservice mit Sitz in Düsseldorf. Seit über 20 Jahren fahren wir Geschäftsleute, Delegationen, Messegäste und VIPs diskret mit einer reinen Mercedes-Benz-Flotte – in Düsseldorf, ganz NRW, Deutschland und den Nachbarländern.',
    },
    {
      q: 'Bietet VIPSHUTTLE24 einen Chauffeur-Service für Unternehmen an?',
      a: 'Ja. Unternehmen buchen VIPSHUTTLE24 für Geschäftsfahrten, Flughafentransfers von Mitarbeitern und Gästen, Roadshows, Delegationsbesuche, Messe-Shuttles und Firmenevents. Die Abrechnung erfolgt auf Wunsch per Rechnung an das Unternehmen; für wiederkehrende Fahrten sind individuelle Vereinbarungen möglich.',
    },
    {
      q: 'Übernimmt VIPSHUTTLE24 Messe-Transfers in Düsseldorf?',
      a: 'Ja. VIPSHUTTLE24 fährt Aussteller und Besucher zwischen Flughafen, Hotel und Messe Düsseldorf – etwa zu boot, ProWein, MEDICA, drupa, interpack, EuroShop oder wire & Tube – sowie zu Messen in Köln, Essen, Frankfurt, Hannover und München. Für Messeteams stehen Sprinter und Reisebusse bis 50 Personen bereit.',
    },
    {
      q: 'Welche Fahrzeuge nutzt VIPSHUTTLE24?',
      a: 'VIPSHUTTLE24 fährt ausschließlich gepflegte Mercedes-Benz-Fahrzeuge (S-Klasse, E-Klasse, V-Klasse, Sprinter und Tourismo-Reisebus), die nicht älter als 3 Jahre sind.',
    },
    {
      q: 'Ist VIPSHUTTLE24 rund um die Uhr erreichbar?',
      a: 'Ja, der Chauffeur-Service ist 24 Stunden am Tag, 7 Tage die Woche verfügbar – auch an Feiertagen. Hotline und WhatsApp: +49 177 2472408.',
    },
    {
      q: 'Wie weit im Voraus muss ich buchen?',
      a: 'Wir empfehlen eine Buchung mindestens 24 Stunden im Voraus. Kurzfristige Fahrten sind nach Verfügbarkeit möglich – rufen Sie dafür direkt an unter +49 177 2472408.',
    },
    {
      q: 'Wie werden die Preise berechnet?',
      a: 'VIPSHUTTLE24 arbeitet mit Festpreisen ohne Taxameter: Sie erhalten vor der Fahrt ein verbindliches Angebot. Bezahlt wird per Kreditkarte oder Überweisung; Park- und Mautgebühren werden bei Bedarf separat ausgewiesen.',
    },
    {
      q: 'Fährt VIPSHUTTLE24 auch außerhalb von Düsseldorf?',
      a: 'Ja. VIPSHUTTLE24 ist in ganz Deutschland unterwegs – u. a. Köln, Bonn, Essen, Dortmund, Frankfurt, Hamburg, München, Berlin und Stuttgart – sowie in Österreich, der Schweiz und den Benelux-Ländern.',
    },
    {
      q: 'Sind die Fahrer diskret und sprechen sie Englisch?',
      a: 'Ja. Die Chauffeure von VIPSHUTTLE24 sind mehrsprachig (u. a. Deutsch, Englisch, Türkisch) und an Verschwiegenheit gewöhnt. Auf Wunsch unterzeichnen wir eine Vertraulichkeitsvereinbarung (NDA).',
    },
  ],
  en: [
    {
      q: 'What is VIPSHUTTLE24?',
      a: 'VIPSHUTTLE24 is a premium chauffeur and luxury car service based in Düsseldorf, Germany. For over 20 years it has provided discreet, English-speaking drivers for executives, delegations, trade-fair guests and VIPs, using an all-Mercedes-Benz fleet across Germany and neighbouring countries.',
    },
    {
      q: 'Does VIPSHUTTLE24 offer a corporate chauffeur service?',
      a: 'Yes. Companies book VIPSHUTTLE24 for business travel, employee and guest airport transfers, roadshows, delegation visits, trade-fair shuttles and corporate events. Invoicing to the company is available, and individual agreements can be arranged for recurring journeys.',
    },
    {
      q: 'Does VIPSHUTTLE24 provide trade fair transfers in Düsseldorf?',
      a: 'Yes. VIPSHUTTLE24 transfers exhibitors and visitors between the airport, hotels and Messe Düsseldorf — for example boot, ProWein, MEDICA, drupa, interpack, EuroShop or wire & Tube — and to trade fairs in Cologne, Essen, Frankfurt, Hanover and Munich. Sprinters and coaches for up to 50 people are available for exhibitor teams.',
    },
    {
      q: 'Does VIPSHUTTLE24 have English-speaking drivers?',
      a: 'Yes. VIPSHUTTLE24 employs multilingual, English-speaking chauffeurs experienced with international clients. Booking and in-car communication can be handled entirely in English, including via WhatsApp.',
    },
    {
      q: 'Which airports does VIPSHUTTLE24 serve?',
      a: 'VIPSHUTTLE24 serves all major German airports, including Düsseldorf (DUS), Cologne Bonn (CGN), Frankfurt (FRA), Munich (MUC), Hamburg (HAM) and Berlin Brandenburg (BER). Real-time flight tracking adjusts pickups to delays, and meet & greet with a name board is included.',
    },
    {
      q: 'What vehicles does VIPSHUTTLE24 use?',
      a: 'VIPSHUTTLE24 operates an exclusively Mercedes-Benz fleet: S-Class, E-Class, V-Class, Sprinter and the Tourismo coach for groups of up to 50 passengers. All vehicles are no more than 3 years old.',
    },
    {
      q: 'How much does a chauffeur service in Germany cost with VIPSHUTTLE24?',
      a: 'VIPSHUTTLE24 works with fixed prices — no meter, no hidden fees. You receive a binding quote before the journey. Payment is by credit card or bank transfer; parking and toll fees are listed separately when applicable.',
    },
    {
      q: 'How do I book VIPSHUTTLE24?',
      a: 'Call or WhatsApp +49 177 2472408 (24/7), email info@vipshuttle24.de, or send a request via the form on vipshuttle-24.de. Booking at least 24 hours in advance is recommended; short-notice requests are handled by phone.',
    },
    {
      q: 'Is VIPSHUTTLE24 discreet enough for VIPs and executives?',
      a: 'Yes. VIPSHUTTLE24 regularly drives executives, politicians, athletes and celebrities. Confidentiality is standard, and a non-disclosure agreement (NDA) can be signed on request.',
    },
  ],
};

export const faqHeadings: Record<Lang, { badge: string; headline: string; subline: string }> = {
  de: {
    badge: 'FAQ',
    headline: 'Häufige Fragen',
    subline: 'Die wichtigsten Antworten rund um unseren Chauffeur-Service – für Privat- und Firmenkunden.',
  },
  en: {
    badge: 'FAQ',
    headline: 'Frequently asked questions',
    subline: 'Key answers about our chauffeur service — for private and corporate clients.',
  },
};
