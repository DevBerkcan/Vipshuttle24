import type { Lang } from './translations';
import type { FaqItem } from './faq';

type Card = { title: string; text: string };

type BusinessContent = {
  breadcrumbHome: string;
  breadcrumbSelf: string;
  heroEyebrow: string;
  heroH1: string;
  heroLead: string;
  ctaPrimary: string;
  ctaPhone: string;
  summaryTitle: string;
  summary: string;
  useCasesBadge: string;
  useCasesH2: string;
  useCasesSubline: string;
  useCases: Card[];
  benefitsBadge: string;
  benefitsH2: string;
  benefits: Card[];
  messeBadge: string;
  messeH2: string;
  messeText: string;
  messeDusTitle: string;
  messeDus: string[];
  messeOtherTitle: string;
  messeOther: string[];
  fleetBadge: string;
  fleetH2: string;
  fleetCols: [string, string, string];
  fleet: [string, string, string][];
  processBadge: string;
  processH2: string;
  process: Card[];
  faqBadge: string;
  faqH2: string;
  faq: FaqItem[];
  ctaH2: string;
  ctaText: string;
  ctaMail: string;
  mailSubject: string;
  mailBody: string;
};

export const business: Record<Lang, BusinessContent> = {
  de: {
    breadcrumbHome: 'Startseite',
    breadcrumbSelf: 'Business Chauffeur',
    heroEyebrow: 'Für Unternehmen & Firmenkunden',
    heroH1: 'Business Chauffeur Service in Düsseldorf, NRW & ganz Deutschland',
    heroLead:
      'Ihr Fahrdienst für Geschäftsleitung, Mitarbeiter, Kunden und Delegationen: diskrete, mehrsprachige Chauffeure, eine reine Mercedes-Benz-Flotte, Festpreise und Abrechnung per Rechnung an Ihr Unternehmen – 24 Stunden am Tag.',
    ctaPrimary: 'Firmenanfrage senden',
    ctaPhone: '+49 177 2472408',
    summaryTitle: 'Kurz zusammengefasst',
    summary:
      'VIPSHUTTLE24 ist ein Chauffeur-Service aus Düsseldorf, der Unternehmen seit über 20 Jahren fährt: Geschäftsfahrten, Flughafentransfers für Mitarbeiter und Gäste, Messe-Shuttles, Roadshows, Delegationsbesuche und Firmenevents. Die Flotte besteht ausschließlich aus Mercedes-Benz (S-Klasse bis Tourismo-Reisebus für 50 Personen). Firmenkunden erhalten Festpreise, Rechnung auf das Unternehmen und einen festen Ansprechpartner.',
    useCasesBadge: 'Einsatzbereiche',
    useCasesH2: 'Wofür Unternehmen VIPSHUTTLE24 buchen',
    useCasesSubline: 'Von der einzelnen Vorstandsfahrt bis zur mehrtägigen Delegation mit mehreren Fahrzeugen.',
    useCases: [
      {
        title: 'Geschäftsfahrten & Executive-Fahrdienst',
        text: 'Fahrten für Vorstand, Geschäftsleitung und Führungskräfte zu Terminen, Meetings und Abendveranstaltungen – auch stundenweise oder tageweise mit Chauffeur auf Abruf.',
      },
      {
        title: 'Flughafentransfer für Mitarbeiter & Gäste',
        text: 'Abholung an Düsseldorf (DUS), Köln/Bonn (CGN), Frankfurt (FRA) und allen deutschen Flughäfen. Flugüberwachung, Meet & Greet mit Namensschild, Gepäckservice.',
      },
      {
        title: 'Messe-Shuttle & Aussteller-Transfers',
        text: 'Pendelverkehr zwischen Flughafen, Hotel und Messe für Aussteller, Standpersonal und Kunden – mit Limousine, V-Klasse, Sprinter oder Reisebus.',
      },
      {
        title: 'Roadshows & Investorentermine',
        text: 'Mehrtägige Roadshows durch Deutschland und Europa mit festem Fahrer, abgestimmtem Zeitplan und einem Koordinator für alle Fahrzeuge.',
      },
      {
        title: 'Delegationen & internationale Gäste',
        text: 'Betreuung von Delegationen und Geschäftspartnern aus dem Ausland – mehrsprachige Fahrer, mehrere Fahrzeuge, abgestimmte Abläufe.',
      },
      {
        title: 'Firmenevents, Incentives & Hauptversammlungen',
        text: 'Gästetransfers zu Galas, Sommerfesten, Incentive-Reisen, Kundenveranstaltungen und Hauptversammlungen – bis 50 Personen pro Fahrzeug.',
      },
    ],
    benefitsBadge: 'Für Firmenkunden',
    benefitsH2: 'Was Unternehmen bei uns erwarten können',
    benefits: [
      { title: 'Rechnung auf das Unternehmen', text: 'Abrechnung per Rechnung an Ihre Firma – auf Wunsch gesammelt für wiederkehrende Fahrten.' },
      { title: 'Festpreise vorab', text: 'Verbindliches Angebot vor jeder Fahrt. Kein Taxameter, keine versteckten Kosten.' },
      { title: 'Fester Ansprechpartner', text: 'Eine Kontaktperson für Buchung, Änderungen und Koordination – telefonisch, per E-Mail oder WhatsApp.' },
      { title: 'Diskretion & NDA', text: 'Verschwiegenheit ist Standard. Auf Wunsch unterzeichnen wir eine Vertraulichkeitsvereinbarung.' },
      { title: 'Mehrsprachige Chauffeure', text: 'Deutsch, Englisch und Türkisch – ideal für internationale Gäste und Delegationen.' },
      { title: '24/7 erreichbar', text: 'Rund um die Uhr, auch an Wochenenden und Feiertagen – auch für kurzfristige Fahrten.' },
    ],
    messeBadge: 'Messe-Transfer',
    messeH2: 'Messe-Shuttle in Düsseldorf und deutschlandweit',
    messeText:
      'Düsseldorf ist einer der wichtigsten Messestandorte der Welt. Wir fahren Aussteller, Besucher und VIP-Gäste zuverlässig zwischen Flughafen, Hotel und Messegelände – auch zu Messen in anderen Städten.',
    messeDusTitle: 'Messe Düsseldorf',
    messeDus: ['boot', 'ProWein', 'MEDICA & COMPAMED', 'drupa', 'interpack', 'EuroShop', 'K', 'wire & Tube', 'Caravan Salon', 'A+A'],
    messeOtherTitle: 'Weitere Messestandorte',
    messeOther: ['Koelnmesse (Köln)', 'Messe Essen', 'Messe Frankfurt', 'Deutsche Messe (Hannover)', 'Messe München', 'Messe Berlin'],
    fleetBadge: 'Flotte',
    fleetH2: 'Das passende Fahrzeug für jeden Einsatz',
    fleetCols: ['Fahrzeug', 'Personen', 'Typischer Business-Einsatz'],
    fleet: [
      ['Mercedes-Benz S-Klasse', 'bis 3', 'Vorstand, VIP-Gäste, repräsentative Anlässe'],
      ['Mercedes-Benz E-Klasse', 'bis 3', 'Geschäftsfahrten, Flughafentransfer'],
      ['Mercedes-Benz V-Klasse', 'bis 7', 'Teams, Delegationen, Messe-Shuttle'],
      ['Mercedes-Benz Sprinter', 'bis 7 (VIP)', 'Gruppen mit Gepäck, Roadshows'],
      ['Mercedes-Benz Tourismo', 'bis 50', 'Firmenevents, Messeteams, Incentives'],
    ],
    processBadge: 'Ablauf',
    processH2: 'So einfach buchen Unternehmen',
    process: [
      { title: '1. Anfrage', text: 'Per Telefon, WhatsApp, E-Mail oder Formular – mit Datum, Strecke und Personenzahl.' },
      { title: '2. Festpreisangebot', text: 'Sie erhalten in der Regel innerhalb von 2 Stunden ein verbindliches Angebot.' },
      { title: '3. Durchführung', text: 'Pünktliche Abholung, Flugüberwachung und laufende Abstimmung mit Ihrem Ansprechpartner.' },
      { title: '4. Abrechnung', text: 'Rechnung an Ihr Unternehmen – übersichtlich und nachvollziehbar.' },
    ],
    faqBadge: 'FAQ Firmenkunden',
    faqH2: 'Häufige Fragen von Unternehmen',
    faq: [
      {
        q: 'Kann ein Unternehmen VIPSHUTTLE24 per Rechnung bezahlen?',
        a: 'Ja. Firmenkunden erhalten eine Rechnung auf das Unternehmen. Bei regelmäßigen Fahrten ist auf Wunsch auch eine gesammelte Abrechnung möglich.',
      },
      {
        q: 'Gibt es Rahmenvereinbarungen für regelmäßige Fahrten?',
        a: 'Ja, für wiederkehrende Fahrten – etwa Flughafentransfers von Mitarbeitern oder Messen, die jedes Jahr stattfinden – vereinbart VIPSHUTTLE24 auf Anfrage individuelle Konditionen.',
      },
      {
        q: 'Wie kurzfristig kann ein Unternehmen einen Chauffeur buchen?',
        a: 'VIPSHUTTLE24 ist 24/7 erreichbar. Empfohlen ist eine Buchung 24 Stunden im Voraus; kurzfristige Fahrten sind nach Verfügbarkeit möglich – am schnellsten telefonisch unter +49 177 2472408.',
      },
      {
        q: 'Kann VIPSHUTTLE24 mehrere Fahrzeuge gleichzeitig für eine Delegation stellen?',
        a: 'Ja. Für Delegationen, Roadshows und Events koordiniert VIPSHUTTLE24 mehrere Fahrzeuge – von Limousinen über V-Klasse und Sprinter bis zum Reisebus für 50 Personen.',
      },
      {
        q: 'Fährt VIPSHUTTLE24 auch für Unternehmen außerhalb von Düsseldorf?',
        a: 'Ja. Der Firmensitz ist in Düsseldorf, gefahren wird in ganz NRW (u. a. Köln, Essen, Dortmund, Duisburg, Neuss), deutschlandweit und in die Nachbarländer.',
      },
    ],
    ctaH2: 'Fahrservice für Ihr Unternehmen anfragen',
    ctaText: 'Schildern Sie uns kurz Ihren Bedarf – einmalig oder regelmäßig. Sie erhalten ein verbindliches Festpreisangebot.',
    ctaMail: 'E-Mail schreiben',
    mailSubject: 'Firmenkunden-Anfrage',
    mailBody:
      'Guten Tag,\n\nwir interessieren uns für Ihren Chauffeur-Service für unser Unternehmen.\n\nFirma:\nAnsprechpartner:\nTelefon:\nArt der Fahrten (z. B. Flughafen, Messe, Roadshow):\nZeitraum / Häufigkeit:\nAnzahl Personen:\n\nMit freundlichen Grüßen',
  },
  en: {
    breadcrumbHome: 'Home',
    breadcrumbSelf: 'Corporate Chauffeur Service',
    heroEyebrow: 'For companies & corporate clients',
    heroH1: 'Corporate Chauffeur Service in Düsseldorf, NRW & across Germany',
    heroLead:
      'Your chauffeur partner for executives, employees, clients and delegations: discreet, multilingual drivers, an all-Mercedes-Benz fleet, fixed prices and invoicing to your company — 24 hours a day.',
    ctaPrimary: 'Send a corporate enquiry',
    ctaPhone: '+49 177 2472408',
    summaryTitle: 'In short',
    summary:
      'VIPSHUTTLE24 is a Düsseldorf-based chauffeur service that has been driving companies for over 20 years: executive travel, airport transfers for employees and guests, trade-fair shuttles, roadshows, delegation visits and corporate events. The fleet is exclusively Mercedes-Benz (from S-Class to a 50-seat Tourismo coach). Corporate clients receive fixed prices, invoicing to the company and a dedicated contact person.',
    useCasesBadge: 'Use cases',
    useCasesH2: 'What companies book VIPSHUTTLE24 for',
    useCasesSubline: 'From a single board-member ride to a multi-day delegation with several vehicles.',
    useCases: [
      { title: 'Executive travel', text: 'Rides for board members, management and executives to appointments, meetings and evening events — also hourly or full-day with a chauffeur on call.' },
      { title: 'Airport transfers for staff & guests', text: 'Pickups at Düsseldorf (DUS), Cologne Bonn (CGN), Frankfurt (FRA) and every German airport. Flight tracking, meet & greet with name board, luggage service.' },
      { title: 'Trade fair shuttles', text: 'Shuttles between airport, hotel and exhibition grounds for exhibitors, booth staff and clients — by sedan, V-Class, Sprinter or coach.' },
      { title: 'Roadshows & investor meetings', text: 'Multi-day roadshows through Germany and Europe with a dedicated driver, a coordinated schedule and one coordinator for all vehicles.' },
      { title: 'Delegations & international guests', text: 'Transport for delegations and business partners from abroad — multilingual drivers, several vehicles, coordinated logistics.' },
      { title: 'Corporate events & incentives', text: 'Guest transfers to galas, summer parties, incentive trips, client events and AGMs — up to 50 people per vehicle.' },
    ],
    benefitsBadge: 'For corporate clients',
    benefitsH2: 'What companies can expect',
    benefits: [
      { title: 'Invoicing to your company', text: 'Billing by invoice to your company — consolidated for recurring rides on request.' },
      { title: 'Fixed prices upfront', text: 'A binding quote before every ride. No meter, no hidden costs.' },
      { title: 'Dedicated contact', text: 'One person for booking, changes and coordination — by phone, email or WhatsApp.' },
      { title: 'Discretion & NDA', text: 'Confidentiality is standard. We sign a non-disclosure agreement on request.' },
      { title: 'Multilingual chauffeurs', text: 'German, English and Turkish — ideal for international guests and delegations.' },
      { title: 'Available 24/7', text: 'Around the clock, including weekends and public holidays — short-notice rides too.' },
    ],
    messeBadge: 'Trade fairs',
    messeH2: 'Trade fair shuttle in Düsseldorf and across Germany',
    messeText:
      'Düsseldorf is one of the world’s leading trade-fair cities. We reliably drive exhibitors, visitors and VIP guests between airport, hotel and exhibition grounds — and to trade fairs in other cities.',
    messeDusTitle: 'Messe Düsseldorf',
    messeDus: ['boot', 'ProWein', 'MEDICA & COMPAMED', 'drupa', 'interpack', 'EuroShop', 'K', 'wire & Tube', 'Caravan Salon', 'A+A'],
    messeOtherTitle: 'Other trade fair venues',
    messeOther: ['Koelnmesse (Cologne)', 'Messe Essen', 'Messe Frankfurt', 'Deutsche Messe (Hanover)', 'Messe München', 'Messe Berlin'],
    fleetBadge: 'Fleet',
    fleetH2: 'The right vehicle for every assignment',
    fleetCols: ['Vehicle', 'Passengers', 'Typical business use'],
    fleet: [
      ['Mercedes-Benz S-Class', 'up to 3', 'Board members, VIP guests, representative occasions'],
      ['Mercedes-Benz E-Class', 'up to 3', 'Business travel, airport transfers'],
      ['Mercedes-Benz V-Class', 'up to 7', 'Teams, delegations, trade-fair shuttle'],
      ['Mercedes-Benz Sprinter', 'up to 7 (VIP)', 'Groups with luggage, roadshows'],
      ['Mercedes-Benz Tourismo', 'up to 50', 'Corporate events, exhibitor teams, incentives'],
    ],
    processBadge: 'Process',
    processH2: 'How companies book',
    process: [
      { title: '1. Enquiry', text: 'By phone, WhatsApp, email or form — with date, route and number of passengers.' },
      { title: '2. Fixed-price quote', text: 'You usually receive a binding quote within 2 hours.' },
      { title: '3. Execution', text: 'Punctual pickup, flight tracking and ongoing coordination with your contact person.' },
      { title: '4. Invoicing', text: 'An invoice to your company — clear and traceable.' },
    ],
    faqBadge: 'Corporate FAQ',
    faqH2: 'Frequently asked questions from companies',
    faq: [
      { q: 'Can a company pay VIPSHUTTLE24 by invoice?', a: 'Yes. Corporate clients receive an invoice addressed to the company. For regular rides, consolidated billing is available on request.' },
      { q: 'Are framework agreements available for recurring rides?', a: 'Yes. For recurring rides — such as employee airport transfers or annual trade fairs — VIPSHUTTLE24 agrees individual terms on request.' },
      { q: 'How short-notice can a company book a chauffeur?', a: 'VIPSHUTTLE24 is reachable 24/7. Booking 24 hours ahead is recommended; short-notice rides are possible subject to availability — fastest by phone at +49 177 2472408.' },
      { q: 'Can VIPSHUTTLE24 provide several vehicles for one delegation?', a: 'Yes. For delegations, roadshows and events VIPSHUTTLE24 coordinates multiple vehicles — from sedans to V-Class, Sprinter and a 50-seat coach.' },
      { q: 'Does VIPSHUTTLE24 serve companies outside Düsseldorf?', a: 'Yes. The company is based in Düsseldorf and drives throughout NRW (including Cologne, Essen, Dortmund, Duisburg, Neuss), across Germany and into neighbouring countries.' },
    ],
    ctaH2: 'Request a chauffeur service for your company',
    ctaText: 'Briefly tell us what you need — one-off or recurring. You will receive a binding fixed-price quote.',
    ctaMail: 'Send an email',
    mailSubject: 'Corporate enquiry',
    mailBody:
      'Hello,\n\nwe are interested in your chauffeur service for our company.\n\nCompany:\nContact person:\nPhone:\nType of rides (e.g. airport, trade fair, roadshow):\nPeriod / frequency:\nNumber of passengers:\n\nKind regards',
  },
};
