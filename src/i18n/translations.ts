export type Lang = 'de' | 'en';

export const translations = {
  de: {
    nav: {
      services: 'Services',
      business: 'Firmenkunden',
      fleet: 'Fahrzeugflotte',
      gallery: 'Galerie',
      booking: 'Buchung',
    },
    header: {
      menuOpen: 'Menü öffnen',
      menuClose: 'Menü schließen',
      callLabel: 'Jetzt anrufen: +49 177 2472408',
      whatsapp: 'WhatsApp Chat',
      home: 'VIPSHUTTLE24 – Startseite',
    },
    hero: {
      badge: 'Premium Chauffeur Service Düsseldorf',
      headline1: 'Ihre Reise beginnt',
      headline2: 'mit Exzellenz',
      description:
        'Erstklassiger Chauffeur-Service in Düsseldorf und NRW. Diskretion, Pünktlichkeit und Komfort auf höchstem Niveau.',
      cta1: 'Jetzt buchen',
      cta1Label: 'Jetzt Chauffeur buchen',
      cta2: 'Services entdecken',
      cta2Label: 'Unsere Chauffeur-Services entdecken',
      stat1Value: '24/7',
      stat1Label: 'Verfügbar',
      stat2Value: '20+',
      stat2Label: 'Jahre Erfahrung',
      stat3Value: '100%',
      stat3Label: 'Diskretion',
      statsAriaLabel: 'Unsere Versprechen',
    },
    services: {
      sectionLabel: 'Unsere Services',
      badge: 'Unsere Services',
      headline: 'Exzellenz in jedem Detail',
      subline:
        'Von Flughafentransfers bis zu maßgeschneiderten Gruppenreisen – erstklassige Mobilität für jeden Anlass.',
      cta: 'Jetzt anfragen',
      ctaLearnMore: 'Mehr erfahren',
      bottomText: 'Benötigen Sie einen individuellen Service?',
      bottomCta: 'Persönliche Beratung anfragen',
      items: [
        {
          title: 'VIP & Chauffeur Service',
          subtitle: 'Diskretion auf höchstem Niveau',
          description:
            'Regelmäßige Betreuung von Geschäftsleuten, Delegationen und VIP-Gästen. Mehrsprachige, ortskundige Fahrer sorgen für 24/7 erstklassigen Service – diskret, zuverlässig und professionell.',
          features: ['VIP-Gästebetreuung', 'Mehrsprachige Fahrer', 'Diskrete Begleitung', '24/7 Premium Service'],
        },
        {
          title: 'Airport Transfer',
          subtitle: 'Pünktlich und stressfrei',
          description:
            'Professioneller Flughafentransfer zu allen deutschen und internationalen Flughäfen. Mit Flugüberwachung in Echtzeit passen wir uns flexibel an Ihre Ankunftszeit an.',
          features: ['Meet & Greet Service', 'Gepäckassistenz', 'Wartezeit inkludiert', 'Alle Flughäfen in NRW'],
        },
        {
          title: 'Business & Events',
          subtitle: 'Geschäftsreisen und Veranstaltungen',
          description:
            'Professionelle Organisation Ihrer Geschäftsreisen, Roadshows und Messe-Transfers in ganz NRW. Ortskundige Fahrer, VIP-Gästebetreuung und Koordination für Galas, Konzerte und Sportevents.',
          features: ['Geschäftsfahrten & Roadshows', 'Messe- & Eventshuttle', 'VIP- und Gästebetreuung', 'Galas, Konzerte, Sportevents'],
        },
        {
          title: 'Private Anlässe',
          subtitle: 'Jubiläen, Geburtstage & mehr',
          description:
            'Unvergessliche Fahrten für Ihre persönlichen Höhepunkte – Jubiläen, Geburtstage, Abiball, Stadttouren und Sightseeing. Stilvolle Fahrzeuge und aufmerksame Chauffeure für jeden besonderen Moment.',
          features: ['Jubiläen & Geburtstage', 'Abiball & Schulabschluss', 'Stadttouren / Sightseeing', 'Flexible Zeiteinteilung'],
        },
        {
          title: 'Hotel & Messe Transfer',
          subtitle: 'Komfortabel von A nach B',
          description:
            'Zuverlässige Transfers zwischen Hotel, Messe und Flughafen. Ob Expo Real, Bauma oder IAA – wir bringen Sie pünktlich, sicher und komfortabel ans Ziel und wieder zurück.',
          features: ['Hoteltransfer', 'Messefahrten', 'Door-to-Door-Service', 'Gepäckassistenz'],
        },
        {
          title: 'Gruppen & Bus Transfer',
          subtitle: 'Für große Gruppen und Events',
          description:
            'Komfortabler Gruppentransfer mit Mercedes-Benz Sprinter oder Tourismo-Reisebus für bis zu 50 Personen. Ideal für Firmenevents, Messefahrten und Gruppenreisen in ganz NRW.',
          features: ['Bis zu 50 Personen', 'Mercedes Sprinter & Tourismo', 'Mehrtägige Touren möglich', 'Messe- & Eventshuttle'],
        },
        {
          title: 'Personenschutz',
          subtitle: 'Diskreter Personenschutz für VIP-Gäste',
          description:
            'In Zusammenarbeit mit erfahrenen Sicherheitspartnern bieten wir diskreten Personenschutz für VIPs, Geschäftsleute und Persönlichkeiten des öffentlichen Lebens. Geschulte Personenschützer begleiten Sie im Fahrzeug, am Veranstaltungsort und an sensiblen Übergabepunkten – immer unauffällig, immer professionell.',
          features: ['Geschulte Personenschützer', 'Begleitung im & außerhalb des Fahrzeugs', 'Konvoi- & Vorausfahrer auf Anfrage', 'Absolute Diskretion & NDA möglich'],
        },
      ],
    },
    fleet: {
      sectionLabel: 'Fahrzeugflotte',
      badge: 'Fahrzeugflotte',
      headline: 'Exklusive Mercedes-Flotte für jeden Anlass',
      subline:
        'Ausschließlich gepflegte Mercedes-Fahrzeuge – Limousinen, Vans und Reisebusse für höchste Ansprüche an Komfort und Stil.',
      viewLabel: 'ansehen',
      closeLabel: 'Schließen',
      prevLabel: 'Vorheriges Fahrzeug',
      nextLabel: 'Nächstes Fahrzeug',
      stat1Value: '100%',
      stat1Label: 'Zuverlässig',
      stat2Value: '100%',
      stat2Label: 'Diskretion',
      stat3Value: '100%',
      stat3Label: 'Professionell',
      vehicles: [
        {
          name: 'Mercedes-Benz S-Klasse',
          category: 'Luxus-Limousine',
          description:
            'Unsere Flaggschiff-Limousine für höchste Ansprüche. Maximaler Komfort, modernste Technologie und überlegene Eleganz.',
        },
        {
          name: 'Mercedes-Benz E-Klasse',
          category: 'Business-Limousine',
          description: 'Eleganz und Komfort vereint. Ideal für Geschäftsreisen und repräsentative Anlässe.',
        },
        {
          name: 'Mercedes-Benz Sprinter',
          category: 'VIP-Van',
          description: 'Großzügiger Raum für bis zu 7 Personen ohne Abstriche beim Komfort.',
        },
        {
          name: 'Mercedes-Benz V-Klasse',
          category: 'Airport Flotte',
          description: 'V-Klasse – perfekte Koordination für Gruppen-Transfers am Flughafen.',
        },
        {
          name: 'Mercedes-Benz Tourismo',
          category: 'Reisebus (schwarz)',
          description: 'Unser schwarzer Tourismo für Gruppen bis zu 50 Personen. Klimatisiert, premium ausgestattet.',
        },
        {
          name: 'Mercedes-Benz Sprinter',
          category: 'Sprinter',
          description: 'Modernster Sprinter in eleganter Blau-Grau-Lackierung für unvergessliche Gruppenreisen.',
        },
      ],
    },
    gallery: {
      sectionLabel: 'Bildergalerie VipShuttle24',
      badge: 'Galerie',
      headline1: 'Erleben Sie',
      headline2: 'unseren Service',
      subline: 'Einblicke in unsere Fahrzeuge und unvergessliche Momente mit VIPSHUTTLE24 in Düsseldorf und NRW.',
      showMore: (n: number) => `Alle ${n} weiteren Fotos anzeigen`,
      showLess: 'Weniger anzeigen',
      closeLabel: 'Schließen',
      prevLabel: 'Vorheriges Bild',
      nextLabel: 'Nächstes Bild',
      openLabel: 'Bild öffnen',
      counter: (cur: number, total: number) => `${cur} / ${total}`,
      playLabel: 'Video abspielen / pausieren',
      muteLabel: 'Ton an/aus',
    },
    booking: {
      sectionLabel: 'Buchungsanfrage',
      badge: 'Buchungsanfrage',
      headline: 'Ihre Fahrt beginnt hier',
      subline: 'Stellen Sie eine unverbindliche Anfrage. Wir melden uns innerhalb von 2 Stunden bei Ihnen zurück.',
      contact: {
        title: 'Kontaktinformationen',
        phone: 'Telefon',
        phoneAvail: '24/7 verfügbar',
        whatsapp: 'WhatsApp',
        whatsappSub: 'Schnellste Antwort',
        whatsappDirect: 'Direkter Chat',
        email: 'E-Mail',
        emailSub: 'Per E-Mail erreichbar',
        address: 'Hauptsitz',
        mapLink: 'Route planen →',
        availTitle: 'Verfügbarkeit',
        availText: 'Unser Service ist rund um die Uhr verfügbar.',
        availEmphasis: '7 Tage die Woche, 24 Stunden am Tag',
      },
      why: {
        title: 'Warum VIPSHUTTLE24?',
        items: [
          { title: 'Festpreisgarantie', text: 'Kein Taxameter – Sie kennen Ihren Preis vor der Fahrt.' },
          { title: 'Diskret & pünktlich', text: 'Absolute Verschwiegenheit und minutengenaue Zuverlässigkeit.' },
          { title: 'Nur Premium-Fahrzeuge', text: 'Ausschließlich gepflegte Mercedes-Benz – vom Sedan bis zum Reisebus.' },
          { title: 'Kurzfristig buchbar', text: 'Schnelle Verfügbarkeit – rufen Sie uns direkt an.' },
        ],
      },
      form: {
        name: 'Ihr Name',
        namePlaceholder: 'Max Mustermann',
        email: 'E-Mail',
        emailPlaceholder: 'ihre@email.de',
        phone: 'Telefon',
        phonePlaceholder: '+49 ...',
        service: 'Gewünschter Service',
        servicePlaceholder: 'Bitte wählen',
        serviceOptions: {
          sprinter: 'Mercedes-Benz Sprinter',
          airport: 'Airport Transfer',
          business: 'Business & Events',
          vip: 'VIP & Chauffeur Service',
          group: 'Gruppen & Bus Transfer',
          private: 'Private Anlässe',
          hotel: 'Hotel & Messe Transfer',
          hourly: 'Stundenweise Buchung',
          personenschutz: 'Personenschutz',
          other: 'Sonstiges',
        },
        date: 'Datum',
        time: 'Uhrzeit',
        passengers: 'Anzahl Personen',
        passengerPlaceholder: 'Bitte wählen',
        person: 'Person',
        persons: 'Personen',
        pickup: 'Abholort',
        pickupPlaceholder: 'z.B. Düsseldorf Flughafen, Terminal A',
        destination: 'Zielort',
        destinationPlaceholder: 'z.B. Innenstadt Düsseldorf',
        message: 'Weitere Wünsche',
        messagePlaceholder: 'Kindersitz, Rollstuhlzugang, besondere Wünsche...',
        required:
          '* Pflichtfelder. Durch das Absenden öffnet sich Ihr E-Mail-Programm mit Ihrer vorausgefüllten Anfrage.',
        submit: 'Anfrage per E-Mail senden',
      },
      emailSubject: (service: string, date: string) => `Buchungsanfrage – ${service} – ${date || 'Datum offen'}`,
      emailBody: (d: Record<string, string>) =>
        `Sehr geehrtes VipShuttle24-Team,\n\nhiermit stelle ich eine unverbindliche Buchungsanfrage:\n\n──────────────────────────────\nPERSÖNLICHE DATEN\n──────────────────────────────\nName:         ${d.name}\nE-Mail:       ${d.email}\nTelefon:      ${d.phone}\n\n──────────────────────────────\nFAHRTDETAILS\n──────────────────────────────\nService:      ${d.service}\nDatum:        ${d.date}\nUhrzeit:      ${d.time}\nPersonen:     ${d.passengers}\nAbholort:     ${d.pickup}\nZielort:      ${d.destination}\n\n──────────────────────────────\nWEITERE INFORMATIONEN\n──────────────────────────────\n${d.message}\n──────────────────────────────\n\nBitte nehmen Sie schnellstmöglich Kontakt mit mir auf.\n\nMit freundlichen Grüßen,\n${d.name}`,
    },
    footer: {
      tagline: 'Ihr Premium Chauffeur-Service in Düsseldorf und NRW. Sicherheit, Komfort und Eleganz in jedem Detail.',
      navTitle: 'Navigation',
      servicesTitle: 'Services',
      contactTitle: 'Kontakt',
      copyright: (year: number) => `© ${year} VIPSHUTTLE24. Alle Rechte vorbehalten.`,
      impressum: 'Impressum',
      datenschutz: 'Datenschutz',
      agb: 'AGB',
      personenschutz: 'Personenschutz',
      business: 'Business Chauffeur für Firmen',
      liLabel: 'VipShuttle24 auf LinkedIn',
      whatsappLabel: 'WhatsApp Chat öffnen',
      fbLabel: 'VipShuttle24 auf Facebook',
      igLabel: 'VipShuttle24 auf Instagram',
      waLabel: 'VipShuttle24 auf WhatsApp kontaktieren',
      phoneLabel: 'Telefon: +49 177 2472408',
      emailLabel: 'E-Mail: info@vipshuttle24.de',
      addressLabel: 'Adresse: Ludwigshafener Straße 35b, 40229 Düsseldorf',
      hotline: '24/7 Hotline',
      navItems: [
        { label: 'Services', href: '#services' },
        { label: 'Fahrzeugflotte', href: '#fleet' },
        { label: 'Galerie', href: '#gallery' },
        { label: 'Buchung', href: '#booking' },
      ],
      servicesList: [
        'Airport Transfer Düsseldorf',
        'Hochzeitsfahrten NRW',
        'Corporate Roadshows',
        'Stundenweise Buchung',
        'VIP-Service',
        'Gruppen & Bus Transfer',
        'Personenschutz',
      ],
    },
    legal: {
      back: '← Zurück zur Website',
      impressum: {
        pageTitle: 'Impressum | VIPSHUTTLE24 Düsseldorf',
        h1: 'Impressum',
        s1Title: 'Angaben gemäß § 5 TMG',
        s1Name: 'Ahmet Bostanci',
        s1Company: 'Vipshuttle24',
        s1Street: 'Ludwigshafener Straße 35b',
        s1City: '40229 Düsseldorf',
        s2Title: 'Kontakt',
        s2Mobile: 'Mobil',
        s2Phone: 'Telefon',
        s2Email: 'E-Mail',
        s3Title: 'Allgemeiner Disclaimer',
        s3Text:
          'Für Vollständigkeit, Fehler redaktioneller und technischer Art, Auslassungen sowie die Richtigkeit der Eintragungen kann keine Haftung übernommen werden. Insbesondere kann keine Gewähr für die Vollständigkeit und Richtigkeit von Informationen übernommen werden, die über weiterführende Links erreicht werden. Anbieter sind für die eigenen Inhalte, die sie zur Nutzung bereithalten, nach den allgemeinen Gesetzen verantwortlich. Die Verweise durch Hyperlinks auf Inhalte fremder Webseiten dienen lediglich der Information.',
        s4Title: 'Streitschlichtung',
        s4Text: 'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:',
        s4Suffix:
          'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
      },
      datenschutz: {
        pageTitle: 'Datenschutzerklärung | VIPSHUTTLE24 Düsseldorf',
        h1: 'Datenschutzerklärung',
        s1Title: '1. Datenschutz auf einen Blick',
        s1h2: 'Allgemeine Hinweise',
        s1p1:
          'Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.',
        s1h3: 'Datenerfassung auf dieser Website',
        s1p2:
          'Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen (z. B. Kontaktformular). Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme erfasst (technische Daten wie Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).',
        s1h4: 'Ihre Rechte',
        s1p3:
          'Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten sowie ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.',
        s2Title: '2. Hosting',
        s2h2: 'RAIDBOXES',
        s2p1:
          'Wir hosten die Inhalte unserer Website bei RAIDBOXES GmbH, Hafenstr. 32, 48151 Münster. Wenn Sie unsere Website besuchen, erfasst RAIDBOXES verschiedene Logfiles inklusive Ihrer IP-Adressen. Die Verwendung von RAIDBOXES erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.',
        s2h3: 'Cloudflare',
        s2p2:
          'Wir nutzen den Service von Cloudflare Inc., 101 Townsend St., San Francisco, CA 94107, USA. Cloudflare bietet ein weltweit verteiltes Content Delivery Network. Der Einsatz erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Das Unternehmen verfügt über eine Zertifizierung nach dem EU-US Data Privacy Framework (DPF).',
        s3Title: '3. Verantwortliche Stelle',
        s3Name: 'Vipshuttle24',
        s3Person: 'Ahmet Bostanci',
        s3Street: 'Ludwigshafener Straße 35b',
        s3City: '40229 Düsseldorf',
        s3Phone: 'Telefon',
        s3Mobile: 'Mobil',
        s3Email: 'E-Mail',
        s4Title: '4. Datenerfassung auf dieser Website',
        s4h2: 'Cookies',
        s4p1:
          'Unsere Internetseiten verwenden sogenannte Cookies. Cookies sind kleine Datenpakete, die auf Ihrem Endgerät gespeichert werden. Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden.',
        s4h3: 'Kontaktformular & E-Mail',
        s4p2:
          'Wenn Sie uns per Kontaktformular oder E-Mail Anfragen zukommen lassen, werden Ihre Angaben inklusive der von Ihnen angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.',
        s4h4: 'Kommunikation via WhatsApp',
        s4p3:
          'Für die Kommunikation nutzen wir WhatsApp Business der WhatsApp Ireland Limited, 4 Grand Canal Square, Dublin 2, Irland. Die Kommunikation erfolgt über Ende-zu-Ende-Verschlüsselung. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Das Unternehmen verfügt über eine Zertifizierung nach dem EU-US Data Privacy Framework.',
        s5Title: '5. Soziale Medien',
        s5p1:
          'Auf dieser Website sind Elemente von sozialen Medien (Facebook, Instagram) eingebunden. Diese werden nur zusammen mit der Shariff-Lösung eingesetzt, die verhindert, dass beim Seitenaufruf bereits Daten übertragen werden. Erst bei aktivem Klick auf das Social-Media-Element wird eine Verbindung hergestellt (Art. 6 Abs. 1 lit. a DSGVO).',
        s6Title: '6. Analyse-Tools',
        s6h2: 'WP Statistics',
        s6p1:
          'Diese Website nutzt WP Statistics (Veronalabs, Tallinn, Estland) zur anonymisierten Auswertung der Besucherzugriffe. Die erfassten Daten werden ausschließlich auf unserem eigenen Server gespeichert. IP-Adressen werden anonymisiert. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.',
        s7Title: '7. Plugins und Tools',
        s7h2: 'YouTube (erweiterter Datenschutz)',
        s7p1:
          'Diese Website bindet Videos von YouTube ein (Google Ireland Limited, Dublin 4, Irland). Wir nutzen den erweiterten Datenschutzmodus. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Google ist nach dem EU-US Data Privacy Framework zertifiziert.',
        s7h3: 'Font Awesome',
        s7p2:
          'Diese Seite nutzt Font Awesome (Fonticons, Inc., Cambridge, Massachusetts, USA) zur Darstellung von Icons. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.',
        s7h4: 'OpenStreetMap',
        s7p3:
          'Wir binden OpenStreetMap auf unserem eigenen Server ein, sodass keine Verbindung zu Servern Dritter erfolgt. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.',
        s8Title: '8. SSL-Verschlüsselung',
        s8p1:
          'Diese Seite nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von http:// auf https:// wechselt.',
      },
      personenschutz: {
        pageTitle: 'Personenschutz | VIPSHUTTLE24 Düsseldorf',
        h1: 'Personenschutz',
        intro:
          'Diskretion, Sicherheit und Verschwiegenheit sind das Fundament unseres Services. Auf dieser Seite erfahren Sie, wie VIPSHUTTLE24 den persönlichen Schutz unserer Fahrgäste sicherstellt – im Fahrzeug, am Übergabepunkt und im Umgang mit personenbezogenen Daten.',
        s1Title: '1. Schutz unserer Fahrgäste',
        s1p1:
          'Wir betreuen regelmäßig Persönlichkeiten aus Wirtschaft, Politik, Sport und Unterhaltung. Für diese Klientel gelten erhöhte Anforderungen an Schutz und Vertraulichkeit. Unsere Chauffeure sind im sicherheitsbewussten Fahren geschult, kennen die diskretesten Routen in Düsseldorf und NRW und sind darauf trainiert, in jeder Situation ruhig und professionell zu reagieren.',
        s1Bullets: [
          'Defensives, sicherheitsorientiertes Fahrtraining unserer Chauffeure',
          'Diskrete Routenplanung – auch unter Vermeidung publikumsstarker Bereiche',
          'Koordination mit persönlichem Security-Personal des Gastes auf Wunsch',
          'Sichere Übergabepunkte an Hotels, Privatresidenzen und Veranstaltungsorten',
          'Klare Kommunikationsprotokolle vor, während und nach der Fahrt',
        ],
        s2Title: '2. Diskretion & Verschwiegenheit',
        s2p1:
          'Jeder unserer Chauffeure ist zur absoluten Verschwiegenheit verpflichtet. Wir geben keine Informationen über Identität, Aufenthaltsorte, Reiserouten oder Begleitpersonen unserer Gäste an Dritte weiter – weder an Medien, noch an Geschäftspartner oder Behörden, sofern keine gesetzliche Pflicht besteht. Auf Wunsch unterzeichnen wir individuelle Vertraulichkeitsvereinbarungen (NDA).',
        s2Bullets: [
          'Verschwiegenheitsverpflichtung aller Mitarbeiter',
          'NDA auf Anfrage – individuell oder unternehmensweit',
          'Keine Veröffentlichung von Gästenamen oder Fotos ohne Freigabe',
          'Trennung von Buchungs- und operativen Daten',
        ],
        s3Title: '3. Zusammenarbeit mit Sicherheitsdiensten',
        s3p1:
          'Bei Bedarf koordinieren wir unseren Service eng mit dem mitreisenden Sicherheitspersonal unserer Gäste oder mit externen Personenschutz-Dienstleistern. Wir stellen zusätzliche Begleitfahrzeuge, Konvoi-Lösungen und Vorausfahrer zur Verfügung. VIPSHUTTLE24 ist selbst kein zugelassener Personenschutz-Dienstleister im Sinne des § 34a GewO – wir sind ein spezialisierter Chauffeur-Service, der eng mit qualifizierten Sicherheitspartnern zusammenarbeitet.',
        s4Title: '4. Schutz Ihrer personenbezogenen Daten',
        s4p1:
          'Über den allgemeinen Datenschutz hinaus (siehe Datenschutzerklärung) gelten für Personen, die unseren VIP-Service nutzen, besondere Schutzmaßnahmen für ihre personenbezogenen Daten:',
        s4Bullets: [
          'Minimale Datenerhebung – wir speichern nur, was für die Durchführung der Fahrt zwingend erforderlich ist',
          'Pseudonymisierung sensibler Buchungen auf Wunsch (z. B. Code-Namen statt Klarnamen)',
          'Keine Speicherung von GPS-Tracks oder Bewegungsprofilen nach Abschluss der Fahrt',
          'Zugriff auf Fahrtdaten ausschließlich für autorisierte Mitarbeiter',
          'Löschung aller Fahrtdaten spätestens nach gesetzlich vorgeschriebenen Aufbewahrungsfristen',
        ],
        s5Title: '5. Ihre Rechte als geschützte Person',
        s5p1:
          'Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung sowie auf Datenübertragbarkeit hinsichtlich Ihrer bei uns gespeicherten Daten (Art. 15–21 DSGVO). Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. Zudem steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.',
        s6Title: '6. Kontakt für Personenschutz-Anfragen',
        s6p1:
          'Für sicherheitsrelevante Anfragen, NDA-Vereinbarungen oder Anliegen zu Ihren Daten erreichen Sie uns vertraulich unter folgenden Kontaktdaten. Anfragen werden ausschließlich durch die Geschäftsleitung bearbeitet.',
        s6Name: 'Ahmet Bostanci',
        s6Company: 'Vipshuttle24',
        s6Street: 'Ludwigshafener Straße 35b',
        s6City: '40229 Düsseldorf',
        s6Mobile: 'Mobil',
        s6Email: 'E-Mail',
      },
      personenschutzDetail: {
  pageTitle: 'Personenschutz Düsseldorf, Köln & NRW | VIPSHUTTLE24',
  back: '← Zurück zu den Services',

  // Hero
  heroEyebrow: 'Diskreter Personenschutz',
  heroH1: 'Ihr Personenschutz in Düsseldorf, Köln & ganz NRW',
  heroLead:
    'Schutz ist Vertrauenssache. Gemeinsam mit erfahrenen Sicherheitspartnern stellt VIPSHUTTLE24 diskrete Personenschützer, sichere Fahrzeuge und durchdachte Logistik bereit – für Persönlichkeiten aus Wirtschaft, Politik, Sport und Unterhaltung.',
  heroCtaPrimary: 'Vertrauliche Anfrage senden',
  heroCtaSecondary: '+49 177 2472408',

  // Intro / philosophy
  introH2: 'Wenn Sicherheit unsichtbar bleiben soll',
  introP1:
    'Echter Personenschutz fällt nicht auf. Er funktioniert im Hintergrund – ruhig, vorausschauend, professionell. Unsere Personenschützer arbeiten Hand in Hand mit unseren Chauffeuren: Sie planen Routen, sichern Übergabepunkte, koordinieren Ankünfte und sorgen dafür, dass Sie sich auf das konzentrieren können, was wirklich zählt.',
  introP2:
    'Wir betreuen seit über 20 Jahren Gäste, deren Sicherheit, Privatsphäre und Zeit nicht verhandelbar sind. Für uns ist das tägliche Praxis – nicht Marketing.',

  // Services list
  servicesH2: 'Unsere Personenschutz-Leistungen im Überblick',
  servicesSubline: 'Modulare Sicherheits- und Mobilitätslösungen – einzeln oder als Komplettpaket.',
  services: [
    {
      title: 'Persönlicher Begleitschutz',
      text: '24/7 verfügbarer Personenschutz im Fahrzeug, am Veranstaltungsort und an sensiblen Übergabepunkten. Diskret, unauffällig, professionell.',
    },
    {
      title: 'Geschäftsreisen & Roadshows',
      text: 'Sichere Begleitung von Vorständen, Investoren und Delegationen bei mehrtägigen Reisen, Roadshows und Messeauftritten in ganz Deutschland.',
    },
    {
      title: 'Event- & VIP-Schutz',
      text: 'Personenschutz bei Galas, Konzerten, Premieren und Sportevents – inklusive Vorab-Reconnaissance und Abstimmung mit dem Veranstalter.',
    },
    {
      title: 'Familien- & Kinderschutz',
      text: 'Diskrete Begleitung der Familie, Schul- und Freizeitwege. Empathisch geschulte Personenschützer mit Erfahrung im Umgang mit Kindern.',
    },
    {
      title: 'Konvoi- & Vorausfahrer',
      text: 'Zusätzliche Begleitfahrzeuge, Vorausfahrer und Sicherungs­fahrzeuge für besonders sensible Routen oder hochkarätige Anlässe.',
    },
    {
      title: 'Residenz- & Hotelschutz',
      text: 'Statische und mobile Absicherung von Privatresidenzen, Hotelsuiten und temporären Aufenthaltsorten in NRW und darüber hinaus.',
    },
  ],

  // Process
  processH2: 'So arbeiten wir – in vier Schritten',
  processSubline: 'Vom ersten Kontakt bis zur erfolgreichen Übergabe.',
  process: [
    { step: '01', title: 'Vertrauliche Anfrage', text: 'Sie kontaktieren uns telefonisch oder per E-Mail. Ihre Anfrage wird ausschließlich von der Geschäftsleitung bearbeitet.' },
    { step: '02', title: 'Lage- & Risikoanalyse', text: 'Gemeinsam mit unseren Sicherheitspartnern analysieren wir Routen, Übergabepunkte und mögliche Risiken.' },
    { step: '03', title: 'Maßgeschneidertes Konzept', text: 'Sie erhalten ein individuelles Schutz- und Mobilitätskonzept – inklusive Personal, Fahrzeugen und klaren Kommunikationsprotokollen.' },
    { step: '04', title: 'Durchführung & Nachbereitung', text: 'Wir setzen Ihr Konzept präzise um. Nach Abschluss werden alle Daten gemäß DSGVO sicher gelöscht.' },
  ],

  // Why us
  whyH2: 'Warum VIPSHUTTLE24',
  why: [
    { title: '20+ Jahre Erfahrung', text: 'Tägliche Praxis mit anspruchsvollen Klienten aus Wirtschaft, Politik, Sport und Unterhaltung.' },
    { title: 'Diskretion garantiert', text: 'NDA auf Anfrage. Keine Veröffentlichung, keine Weitergabe – ohne Wenn und Aber.' },
    { title: 'Geprüfte Sicherheitspartner', text: 'Zusammenarbeit ausschließlich mit nach § 34a GewO qualifizierten Personenschützern.' },
    { title: 'Mobilität & Schutz aus einer Hand', text: 'Fahrer, Fahrzeuge und Personenschutz aus derselben Hand – ohne Schnittstellenverluste.' },
  ],

  // Disclaimer
  disclaimerH2: 'Rechtlicher Hinweis',
  disclaimerText:
    'VIPSHUTTLE24 ist ein spezialisierter Chauffeur- und Mobilitätsdienstleister. Personenschutzleistungen werden über qualifizierte, nach § 34a GewO zugelassene Sicherheitspartner erbracht und koordiniert.',

  // Final CTA
  ctaH2: 'Bereit für ein vertrauliches Gespräch?',
  ctaSubline: 'Rufen Sie uns direkt an oder senden Sie eine unverbindliche Anfrage – wir melden uns innerhalb von 2 Stunden zurück.',
  ctaCall: 'Jetzt anrufen',
  ctaForm: 'Anfrage senden',
},

      agb: {
        pageTitle: 'AGB | VIPSHUTTLE24 Düsseldorf',
        h1: 'Allgemeine Geschäftsbedingungen',
        preise: { title: 'Preise', text: 'Alle Preise sind in Euro und inklusive der gesetzlichen Mehrwertsteuer in Höhe von 19 %.' },
        zahlung: { title: 'Zahlung', text: 'Zahlung für Dienstleistungen ist per Banküberweisung im Voraus oder mit Kreditkarte möglich. Wir akzeptieren keine Barzahlungen.' },
        leistung: { title: 'Leistungsumfang', text: 'Mietpreise beinhalten Fahrdienstleistungen, Treibstoffkosten und kostenloses Wasser im Fahrzeug. Park- und Mautgebühren werden extra berechnet.' },
        mindest: { title: 'Mindestmietdauer', text: 'Die Mindestmietdauer für Stundenbuchungen beträgt drei Stunden.' },
        wartezeit: { title: 'Wartezeit', text: '30 Minuten Wartezeit am Flughafen und 15 Minuten an anderen Abholorten sind im Preis enthalten. Weitere Wartezeit am Abholort wird im 30-Minuten-Takt berechnet.' },
        fahrpreis: { title: 'Fahrpreis', text: 'Der Fahrpreis ändert sich nicht während der Fahrt aufgrund von verkehrsbedingten Änderungen der Fahrstrecke oder Wartezeiten.' },
        rauchen: { title: 'Rauchverbot', text: 'Das Rauchen ist in jedem unserer Fahrzeuge verboten.' },
        haftungKunde: { title: 'Haftung des Kunden', text: 'Die Kunden übernehmen die volle finanzielle Haftung für Schäden, die durch Sie oder Mitglieder ihrer Vertragspartei während der Miet-/Fahrzeit verursacht wurden.' },
        haftungsausschluss: { title: 'Haftungsausschluss', text: 'Das Unternehmen ist nicht verantwortlich für Verzögerungen wegen Wetter, Verkehr oder unsicherer Straßenverhältnisse (Naturereignisse, Unfälle oder unvorhersehbare technische Pannen). In diesen Fällen darf vom Vertrag ohne Ersatzleistung zurückgetreten werden. Unsere Haftung ist grundsätzlich auf die gesetzlich vorgeschriebene Betriebshaftpflichtversicherung beschränkt.' },
        storno: {
          title: 'Stornierungsbedingungen',
          row1label: 'Stornierung bis 7 Tage vor Abreise',
          row1value: 'Kostenlos',
          row2label: 'Stornierung bis 2 Tage vor Abreise',
          row2value: '50 %',
          row3label: 'Stornierung bis 24 Stunden vor Abreise',
          row3value: '75 %',
          row4label: 'Stornierung ab 24 Stunden vor Abreise',
          row4value: '100 %',
        },
        gericht: { title: 'Gerichtsstand', text: 'Gerichtsstand ist ausschließlich Düsseldorf, soweit der Auftraggeber Kaufmann, juristische Person des öffentlichen Rechts oder ein öffentlich-rechtliches Sondervermögen ist. Dies gilt gleichermaßen, wenn der Auftraggeber keinen allgemeinen Gerichtsstand in Deutschland oder einem anderen Mitgliedsstaat der EU hat.' },
      },
      links: {
        impressum: 'Impressum',
        datenschutz: 'Datenschutz',
        agb: 'AGB',
        personenschutz: 'Personenschutz',
        home: 'Startseite',
      },
    },
  },

  en: {
    nav: {
      services: 'Services',
      business: 'Corporate',
      fleet: 'Fleet',
      gallery: 'Gallery',
      booking: 'Booking',
    },
    header: {
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      callLabel: 'Call us: +49 177 2472408',
      whatsapp: 'WhatsApp Chat',
      home: 'VIPSHUTTLE24 – Home',
    },
    hero: {
      badge: 'VIP Chauffeur Service Germany – English Speaking',
      headline1: "Germany's Premier",
      headline2: 'VIP Chauffeur Service',
      description:
        'Luxury chauffeur service across Germany for celebrities, executives & VIP clients. English-speaking, discreet drivers. Exclusive Mercedes fleet. 24/7 availability from Düsseldorf to all of Germany and Europe.',
      cta1: 'Book Your Ride',
      cta1Label: 'Book a VIP chauffeur in Germany',
      cta2: 'Our Services',
      cta2Label: 'Explore our VIP chauffeur services in Germany',
      stat1Value: '24/7',
      stat1Label: 'Available',
      stat2Value: '20+',
      stat2Label: 'Years Experience',
      stat3Value: '100%',
      stat3Label: 'Discreet',
      statsAriaLabel: 'Our service standards',
    },
    services: {
      sectionLabel: 'VIP Chauffeur Services in Germany',
      badge: 'Our Services',
      headline: 'VIP Chauffeur & Luxury Transport Services Across Germany',
      subline:
        'From VIP airport pickups to full-day celebrity chauffeur service — professional Mercedes-Benz transportation for international clients across Germany and Europe.',
      cta: 'Request a Quote',
      ctaLearnMore: 'Learn More',
      bottomText: 'Need a custom itinerary or multi-city tour?',
      bottomCta: 'Contact Us Directly',
      items: [
        {
          title: 'VIP & Celebrity Chauffeur Service',
          subtitle: 'Private driver for celebrities, executives & VIPs in Germany',
          description:
            'Dedicated chauffeur service for A-list celebrities, C-suite executives, athletes, politicians, and high-profile international clients. Our English-speaking drivers are trained in discretion, security awareness, and professional etiquette. Available 24/7 anywhere in Germany.',
          features: ['Celebrity & athlete transport', 'English-speaking chauffeurs', 'Full discretion guaranteed', '24/7 on-call availability'],
        },
        {
          title: 'VIP Airport Transfer Germany',
          subtitle: 'Meet & greet service at all German airports',
          description:
            'First-class airport transfers to and from Düsseldorf (DUS), Frankfurt (FRA), Munich (MUC), Hamburg (HAM), Berlin (BER) and Cologne/Bonn (CGN). Real-time flight monitoring means your driver is always there when you land — even if your flight is delayed.',
          features: ['All major German airports', 'Real-time flight tracking', 'Meet & greet with name board', 'Luggage assistance included'],
        },
        {
          title: 'Corporate Travel & Roadshow Chauffeur',
          subtitle: 'Executive transportation for business delegations in Germany',
          description:
            'End-to-end logistics for corporate roadshows, investor tours, trade fair transfers, and delegation management across Germany and Europe. We cover Messe Düsseldorf, Hannover Messe, IAA Frankfurt, and all major German trade shows with dedicated vehicles and a personal coordinator.',
          features: ['Corporate roadshow logistics', 'Trade fair shuttle (DUS, FRA, MUC)', 'Delegation management', 'Multi-vehicle fleet available'],
        },
        {
          title: 'Private Hire & Special Occasions',
          subtitle: 'Luxury car hire for personal events in Germany',
          description:
            "Make any occasion unforgettable with a private Mercedes chauffeur. Whether it's a birthday dinner in Düsseldorf, a Rhine Valley tour, city sightseeing, or a gala event — our drivers take care of every detail so you can enjoy the moment.",
          features: ['Sightseeing & city tours', 'Special event transportation', 'Flexible hourly booking', 'Complimentary water & amenities'],
        },
        {
          title: 'Hotel & Conference Transfer',
          subtitle: 'Seamless transfers between hotels, venues & airports',
          description:
            'Reliable point-to-point transfers between luxury hotels, conference centers, trade fair halls, and airports across Germany. Fixed prices, no hidden fees, and a professionally dressed chauffeur waiting when you arrive.',
          features: ['Hotel-to-airport transfers', 'Conference & expo shuttles', 'Door-to-door service', 'Fixed-price guarantee'],
        },
        {
          title: 'Group & Coach Charter Germany',
          subtitle: 'Luxury group transportation for up to 50 passengers',
          description:
            'Large-group transportation across Germany in a Mercedes-Benz Tourismo coach or Sprinter fleet. Perfect for corporate groups, sports teams, concert tours, and private travel parties. Available for single trips or multi-day Germany tours.',
          features: ['Up to 50 passengers', 'Mercedes-Benz Tourismo coach', 'Multi-day Germany tours', 'Sports teams & concert tours'],
        },
        {
          title: 'Close Protection & Personal Security',
          subtitle: 'Discreet bodyguard service for VIPs & high-profile clients',
          description:
            'In partnership with experienced security providers, we offer discreet close-protection services for celebrities, executives, and high-profile personalities. Trained personal protection officers accompany you in the vehicle, at venues, and at sensitive handover points — always low-profile, always professional.',
          features: ['Trained protection officers', 'In-vehicle & on-foot escort', 'Convoy & advance-car on request', 'Full discretion & NDA available'],
        },
      ],
    },
    fleet: {
      sectionLabel: 'Luxury Mercedes Fleet – VIP Chauffeur Germany',
      badge: 'Our Fleet',
      headline: 'Exclusive Mercedes-Benz Fleet for VIP Travel in Germany',
      subline:
        'Every vehicle in our fleet is a Mercedes-Benz — S-Class, E-Class, V-Class, Sprinter, or Tourismo coach. All cars are no more than 3 years old, fully insured, and maintained to the highest standards.',
      viewLabel: 'view',
      closeLabel: 'Close',
      prevLabel: 'Previous vehicle',
      nextLabel: 'Next vehicle',
      stat1Value: '100%',
      stat1Label: 'Reliable',
      stat2Value: '100%',
      stat2Label: 'Discreet',
      stat3Value: '100%',
      stat3Label: 'Professional',
      vehicles: [
        {
          name: 'Mercedes-Benz S-Class',
          category: 'Flagship Luxury Sedan',
          description:
            'The pinnacle of automotive luxury. Our S-Class is the vehicle of choice for celebrities, heads of state, and senior executives who demand the very best.',
        },
        {
          name: 'Mercedes-Benz E-Class',
          category: 'Executive Business Sedan',
          description:
            'The ideal business travel companion — elegant, refined, and comfortable for long-distance executive transfers across Germany.',
        },
        {
          name: 'Mercedes-Benz Sprinter',
          category: 'VIP People Carrier',
          description:
            'Premium VIP people carrier for up to 7 passengers. Ideal for team travel, delegations, and groups requiring extra luggage capacity.',
        },
        {
          name: 'Mercedes-Benz V-Class',
          category: 'Airport VIP Van',
          description:
            'The V-Class is our premier airport transfer vehicle — spacious, smooth, and perfect for coordinated group arrivals.',
        },
        {
          name: 'Mercedes-Benz Tourismo',
          category: 'Luxury Coach (Black)',
          description:
            'Our all-black Tourismo coach for groups up to 50. Fully air-conditioned, premium seating — ideal for concert tours, corporate groups, and long-distance Germany tours.',
        },
        {
          name: 'Mercedes-Benz Sprinter',
          category: 'Premium Sprinter Van',
          description:
            'Our distinctive blue-grey Sprinter for unforgettable group journeys — combining style, capacity and comfort.',
        },
      ],
    },
    gallery: {
      sectionLabel: 'VipShuttle24 Photo Gallery',
      badge: 'Gallery',
      headline1: 'Experience',
      headline2: 'our service',
      subline: 'Insights into our vehicles and unforgettable moments with VIPSHUTTLE24 in Düsseldorf and NRW.',
      showMore: (n: number) => `Show all ${n} more photos`,
      showLess: 'Show less',
      closeLabel: 'Close',
      prevLabel: 'Previous image',
      nextLabel: 'Next image',
      openLabel: 'Open image',
      counter: (cur: number, total: number) => `${cur} / ${total}`,
      playLabel: 'Play / pause video',
      muteLabel: 'Toggle mute',
    },
    booking: {
      sectionLabel: 'Booking Request',
      badge: 'Booking Request',
      headline: 'Your ride starts here',
      subline: 'Submit a non-binding request. We will get back to you within 2 hours.',
      contact: {
        title: 'Contact Information',
        phone: 'Phone',
        phoneAvail: 'Available 24/7',
        whatsapp: 'WhatsApp',
        whatsappSub: 'Fastest response',
        whatsappDirect: 'Direct chat',
        email: 'Email',
        emailSub: 'Available by email',
        address: 'Head office',
        mapLink: 'Get directions →',
        availTitle: 'Availability',
        availText: 'Our service is available around the clock.',
        availEmphasis: '7 days a week, 24 hours a day',
      },
      why: {
        title: 'Why Choose VIPSHUTTLE24?',
        items: [
          { title: 'Fixed-Price Guarantee', text: 'No meters, no surprises. Your price is agreed before we drive — full stop.' },
          { title: 'English-Speaking Drivers', text: 'All our chauffeurs communicate fluently in English. International clients are our specialty.' },
          { title: 'Exclusive Mercedes Fleet', text: 'S-Class, E-Class, V-Class, Sprinter — every vehicle is a recent-model Mercedes-Benz.' },
          { title: 'Absolute Discretion', text: 'We regularly transport celebrities, politicians, and executives. Confidentiality is part of our DNA.' },
        ],
      },
      form: {
        name: 'Your name',
        namePlaceholder: 'John Doe',
        email: 'Email',
        emailPlaceholder: 'your@email.com',
        phone: 'Phone',
        phonePlaceholder: '+49 ...',
        service: 'Requested service',
        servicePlaceholder: 'Please select',
        serviceOptions: {
          sprinter: 'Mercedes-Benz Sprinter',
          airport: 'Airport Transfer',
          business: 'Business & Events',
          vip: 'VIP & Chauffeur Service',
          group: 'Group & Bus Transfer',
          private: 'Private Occasions',
          hotel: 'Hotel & Trade Fair Transfer',
          hourly: 'Hourly Booking',
          personenschutz: 'Close Protection / Personal Security',
          other: 'Other',
        },
        date: 'Date',
        time: 'Time',
        passengers: 'Number of passengers',
        passengerPlaceholder: 'Please select',
        person: 'Person',
        persons: 'Persons',
        pickup: 'Pick-up location',
        pickupPlaceholder: 'e.g. Düsseldorf Airport, Terminal A',
        destination: 'Destination',
        destinationPlaceholder: 'e.g. Düsseldorf city centre',
        message: 'Special requests',
        messagePlaceholder: 'Child seat, wheelchair access, special wishes...',
        required: '* Required fields. Submitting will open your email client with your pre-filled request.',
        submit: 'Send request by email',
      },
      emailSubject: (service: string, date: string) => `Booking Request – ${service} – ${date || 'Date open'}`,
      emailBody: (d: Record<string, string>) =>
        `Dear VipShuttle24 Team,\n\nI would like to submit a non-binding booking request:\n\n──────────────────────────────\nPERSONAL DETAILS\n──────────────────────────────\nName:         ${d.name}\nEmail:        ${d.email}\nPhone:        ${d.phone}\n\n──────────────────────────────\nRIDE DETAILS\n──────────────────────────────\nService:      ${d.service}\nDate:         ${d.date}\nTime:         ${d.time}\nPassengers:   ${d.passengers}\nPick-up:      ${d.pickup}\nDestination:  ${d.destination}\n\n──────────────────────────────\nFURTHER INFORMATION\n──────────────────────────────\n${d.message}\n──────────────────────────────\n\nPlease contact me as soon as possible.\n\nKind regards,\n${d.name}`,
    },
    footer: {
      tagline: "Germany's trusted VIP chauffeur service for celebrities, executives & international clients. Based in Düsseldorf. Operating across Germany and Europe.",
      navTitle: 'Navigation',
      servicesTitle: 'Services',
      contactTitle: 'Contact',
      copyright: (year: number) => `© ${year} VIPSHUTTLE24. All rights reserved.`,
      impressum: 'Legal Notice',
      datenschutz: 'Privacy Policy',
      personenschutz: 'Personal Protection',
      agb: 'T&Cs',
      whatsappLabel: 'Open WhatsApp chat',
      fbLabel: 'VipShuttle24 on Facebook',
      igLabel: 'VipShuttle24 on Instagram',
      waLabel: 'Contact VipShuttle24 on WhatsApp',
      phoneLabel: 'Phone: +49 177 2472408',
      emailLabel: 'Email: info@vipshuttle24.de',
      addressLabel: 'Address: Ludwigshafener Straße 35b, 40229 Düsseldorf',
      hotline: '24/7 Hotline',
      navItems: [
        { label: 'Services', href: '#services' },
        { label: 'Fleet', href: '#fleet' },
        { label: 'Gallery', href: '#gallery' },
        { label: 'Booking', href: '#booking' },
      ],
      servicesList: [
        'VIP Airport Transfer Germany',
        'Celebrity Chauffeur Service',
        'Corporate Roadshow Germany',
        'Hourly Mercedes Hire',
        'Private VIP Driver Germany',
        'Group Coach Charter Germany',
        'Close Protection Germany',
      ],
    },
    legal: {
      back: '← Back to website',
      impressum: {
        pageTitle: 'Legal Notice | VIPSHUTTLE24 Düsseldorf',
        h1: 'Legal Notice',
        s1Title: 'Information pursuant to § 5 TMG',
        s1Name: 'Ahmet Bostanci',
        s1Company: 'Vipshuttle24',
        s1Street: 'Ludwigshafener Straße 35b',
        s1City: '40229 Düsseldorf',
        s2Title: 'Contact',
        s2Mobile: 'Mobile',
        s2Phone: 'Phone',
        s2Email: 'Email',
        s3Title: 'General Disclaimer',
        s3Text:
          'No liability is accepted for completeness, editorial or technical errors, omissions or the accuracy of entries. In particular, no guarantee can be given for the completeness and accuracy of information reached via external links. Providers are responsible for their own content under general law. References via hyperlinks to third-party website content serve purely for information purposes.',
        s4Title: 'Dispute Resolution',
        s4Text: 'The European Commission provides a platform for online dispute resolution (ODR):',
        s4Suffix:
          'We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.',
      },
      datenschutz: {
        pageTitle: 'Privacy Policy | VIPSHUTTLE24 Düsseldorf',
        h1: 'Privacy Policy',
        s1Title: '1. Privacy at a Glance',
        s1h2: 'General Information',
        s1p1:
          'The following information provides a simple overview of what happens to your personal data when you visit this website. Personal data is any data that can be used to identify you personally.',
        s1h3: 'Data Collection on this Website',
        s1p2:
          'Data processing on this website is carried out by the website operator. Your data is collected partly by you providing it to us (e.g. via a contact form). Other data is collected automatically when you visit the website by our IT systems (technical data such as internet browser, operating system or time of page access).',
        s1h4: 'Your Rights',
        s1p3:
          'You have the right at any time to receive free information about the origin, recipient and purpose of your stored personal data, as well as the right to correction, blocking or deletion of this data. You also have the right to lodge a complaint with the competent supervisory authority.',
        s2Title: '2. Hosting',
        s2h2: 'RAIDBOXES',
        s2p1:
          'We host the content of our website with RAIDBOXES GmbH, Hafenstr. 32, 48151 Münster. When you visit our website, RAIDBOXES collects various log files including your IP addresses. RAIDBOXES is used on the basis of Art. 6(1)(f) GDPR.',
        s2h3: 'Cloudflare',
        s2p2:
          'We use the service by Cloudflare Inc., 101 Townsend St., San Francisco, CA 94107, USA. Cloudflare offers a globally distributed content delivery network. Use is based on Art. 6(1)(f) GDPR. The company holds certification under the EU-US Data Privacy Framework (DPF).',
        s3Title: '3. Responsible Party',
        s3Name: 'Vipshuttle24',
        s3Person: 'Ahmet Bostanci',
        s3Street: 'Ludwigshafener Straße 35b',
        s3City: '40229 Düsseldorf',
        s3Phone: 'Phone',
        s3Mobile: 'Mobile',
        s3Email: 'Email',
        s4Title: '4. Data Collection on this Website',
        s4h2: 'Cookies',
        s4p1:
          'Our website uses so-called cookies. Cookies are small data packages stored on your device. You can set your browser to inform you when cookies are being set.',
        s4h3: 'Contact Form & Email',
        s4p2:
          'If you send us enquiries via contact form or email, your details including the contact information you provide will be stored by us for the purpose of processing the request. We do not share this data without your consent. Legal basis: Art. 6(1)(b) GDPR.',
        s4h4: 'Communication via WhatsApp',
        s4p3:
          'For communication we use WhatsApp Business by WhatsApp Ireland Limited, 4 Grand Canal Square, Dublin 2, Ireland. Communication is end-to-end encrypted. Legal basis: Art. 6(1)(f) GDPR. The company holds certification under the EU-US Data Privacy Framework.',
        s5Title: '5. Social Media',
        s5p1:
          'This website integrates social media elements (Facebook, Instagram). These are only used together with the Shariff solution, which prevents data from being transmitted when the page loads. A connection is only established when you actively click on the social media element (Art. 6(1)(a) GDPR).',
        s6Title: '6. Analytics Tools',
        s6h2: 'WP Statistics',
        s6p1:
          'This website uses WP Statistics (Veronalabs, Tallinn, Estonia) for anonymised analysis of visitor access. The collected data is stored exclusively on our own server. IP addresses are anonymised. Legal basis: Art. 6(1)(f) GDPR.',
        s7Title: '7. Plugins and Tools',
        s7h2: 'YouTube (Enhanced Privacy)',
        s7p1:
          'This website embeds videos from YouTube (Google Ireland Limited, Dublin 4, Ireland). We use enhanced privacy mode. Legal basis: Art. 6(1)(f) GDPR. Google is certified under the EU-US Data Privacy Framework.',
        s7h3: 'Font Awesome',
        s7p2:
          'This site uses Font Awesome (Fonticons, Inc., Cambridge, Massachusetts, USA) to display icons. Legal basis: Art. 6(1)(f) GDPR.',
        s7h4: 'OpenStreetMap',
        s7p3:
          'We embed OpenStreetMap on our own server, so no connection to third-party servers is established. Legal basis: Art. 6(1)(f) GDPR.',
        s8Title: '8. SSL Encryption',
        s8p1:
          'For security reasons, this site uses SSL or TLS encryption. You can recognise an encrypted connection by the browser address bar changing from http:// to https://.',
      },
      personenschutz: {
        pageTitle: 'Personal Protection | VIPSHUTTLE24 Düsseldorf',
        h1: 'Personal Protection',
        intro:
          'Discretion, safety and confidentiality are the foundation of our service. This page explains how VIPSHUTTLE24 protects our passengers — inside the vehicle, at the handover point, and in the way we handle personal data.',
        s1Title: '1. Protecting Our Passengers',
        s1p1:
          'We regularly transport personalities from business, politics, sports and entertainment. This clientele requires elevated standards of safety and confidentiality. Our chauffeurs are trained in security-aware driving, know the most discreet routes across Düsseldorf and Germany, and are prepared to respond calmly and professionally in any situation.',
        s1Bullets: [
          'Defensive, security-oriented driver training',
          'Discreet route planning — avoiding crowded or high-exposure areas',
          'Coordination with the guest’s personal security team on request',
          'Secure handover points at hotels, private residences and venues',
          'Clear communication protocols before, during and after the ride',
        ],
        s2Title: '2. Discretion & Confidentiality',
        s2p1:
          'Every one of our chauffeurs is bound to absolute confidentiality. We do not share information about the identity, whereabouts, itineraries or companions of our guests with any third party — neither with media, nor with business partners or authorities, unless legally required. On request, we sign individual non-disclosure agreements (NDAs).',
        s2Bullets: [
          'Confidentiality obligation for all staff',
          'NDAs on request — individual or corporate-wide',
          'No publication of guest names or photos without approval',
          'Separation of booking data from operational data',
        ],
        s3Title: '3. Cooperation with Security Services',
        s3p1:
          'Where required, we coordinate closely with our guests’ accompanying security personnel or with external close-protection providers. We can supply additional escort vehicles, convoy formations and lead cars. VIPSHUTTLE24 is not itself a licensed close-protection provider under § 34a of the German Trade Regulation Act — we are a specialised chauffeur service working hand-in-hand with qualified security partners.',
        s4Title: '4. Protection of Your Personal Data',
        s4p1:
          'Beyond the general data protection rules (see our Privacy Policy), specific safeguards apply to the personal data of guests using our VIP service:',
        s4Bullets: [
          'Minimal data collection — we store only what is strictly required to perform the ride',
          'Pseudonymisation of sensitive bookings on request (e.g. code names instead of real names)',
          'No retention of GPS traces or movement profiles after the ride is completed',
          'Access to ride data is restricted to authorised staff only',
          'Deletion of all ride data once statutory retention periods expire',
        ],
        s5Title: '5. Your Rights as a Protected Person',
        s5p1:
          'You have the right at any time to information, rectification, deletion, restriction of processing and data portability regarding the data we hold about you (Art. 15–21 GDPR). Any consent you have given can be revoked at any time with effect for the future. You also have the right to lodge a complaint with the competent supervisory authority.',
        s6Title: '6. Contact for Personal Protection Enquiries',
        s6p1:
          'For security-related enquiries, NDA agreements or questions about your data, please contact us confidentially using the details below. All enquiries are handled exclusively by management.',
        s6Name: 'Ahmet Bostanci',
        s6Company: 'Vipshuttle24',
        s6Street: 'Ludwigshafener Straße 35b',
        s6City: '40229 Düsseldorf',
        s6Mobile: 'Mobile',
        s6Email: 'Email',
      },
      personenschutzDetail: {
  pageTitle: 'Close Protection Düsseldorf, Cologne & NRW | VIPSHUTTLE24',
  back: '← Back to services',

  heroEyebrow: 'Discreet Personal Protection',
  heroH1: 'Close protection across Düsseldorf, Cologne and all of NRW',
  heroLead:
    'Protection is a matter of trust. Together with experienced security partners, VIPSHUTTLE24 provides discreet protection officers, secure vehicles and well-planned logistics — for personalities from business, politics, sports and entertainment.',
  heroCtaPrimary: 'Send a confidential enquiry',
  heroCtaSecondary: '+49 177 2472408',

  introH2: 'When security should stay invisible',
  introP1:
    'True close protection never draws attention. It works quietly in the background — calm, anticipating, professional. Our protection officers work hand in hand with our chauffeurs: planning routes, securing handover points, coordinating arrivals, so you can focus on what really matters.',
  introP2:
    'For over 20 years, we have served guests whose safety, privacy and time are non-negotiable. This is everyday practice for us — not marketing.',

  servicesH2: 'Our close-protection services at a glance',
  servicesSubline: 'Modular security and mobility solutions — individually or as a complete package.',
  services: [
    { title: 'Personal Escort Protection', text: '24/7 protection officers in the vehicle, at the venue and at sensitive handover points. Discreet, low-profile, professional.' },
    { title: 'Business Travel & Roadshows', text: 'Secure escort of executives, investors and delegations on multi-day trips, roadshows and trade fairs throughout Germany.' },
    { title: 'Event & VIP Protection', text: 'Close protection at galas, concerts, premieres and sports events — including advance reconnaissance and coordination with organisers.' },
    { title: 'Family & Child Protection', text: 'Discreet protection for family members, school and leisure routes. Empathetic officers experienced with children.' },
    { title: 'Convoy & Advance Cars', text: 'Additional escort vehicles, lead cars and security vehicles for particularly sensitive routes or high-profile occasions.' },
    { title: 'Residence & Hotel Security', text: 'Static and mobile protection of private residences, hotel suites and temporary accommodations across NRW and beyond.' },
  ],

  processH2: 'How we work — in four steps',
  processSubline: 'From the first contact to a successful handover.',
  process: [
    { step: '01', title: 'Confidential enquiry', text: 'You contact us by phone or email. Your enquiry is handled exclusively by management.' },
    { step: '02', title: 'Risk assessment', text: 'Together with our security partners, we analyse routes, handover points and potential risks.' },
    { step: '03', title: 'Tailored concept', text: 'You receive an individual protection and mobility concept — including personnel, vehicles and clear communication protocols.' },
    { step: '04', title: 'Execution & follow-up', text: 'We execute your concept with precision. After completion, all data is securely deleted in line with GDPR.' },
  ],

  whyH2: 'Why VIPSHUTTLE24',
  why: [
    { title: '20+ years of experience', text: 'Daily practice with demanding clients from business, politics, sports and entertainment.' },
    { title: 'Discretion guaranteed', text: 'NDAs on request. No publication, no disclosure — no exceptions.' },
    { title: 'Vetted security partners', text: 'We exclusively work with protection officers licensed under § 34a German Trade Regulation Act.' },
    { title: 'Mobility & protection in one hand', text: 'Drivers, vehicles and protection from a single source — no coordination gaps.' },
  ],

  disclaimerH2: 'Legal Notice',
  disclaimerText:
    'VIPSHUTTLE24 is a specialised chauffeur and mobility service. Close-protection services are provided and coordinated through qualified security partners licensed under § 34a of the German Trade Regulation Act.',

  ctaH2: 'Ready for a confidential conversation?',
  ctaSubline: 'Call us directly or send a non-binding enquiry — we get back to you within 2 hours.',
  ctaCall: 'Call now',
  ctaForm: 'Send enquiry',
},

      agb: {
        pageTitle: 'T&Cs | VIPSHUTTLE24 Düsseldorf',
        h1: 'Terms & Conditions',
        preise: { title: 'Prices', text: 'All prices are in euros and include statutory VAT of 19%.' },
        zahlung: { title: 'Payment', text: 'Payment for services is possible by bank transfer in advance or by credit card. We do not accept cash payments.' },
        leistung: { title: 'Scope of Services', text: 'Rental prices include driving services, fuel costs and complimentary water in the vehicle. Parking and toll fees are charged separately.' },
        mindest: { title: 'Minimum Hire Duration', text: 'The minimum hire duration for hourly bookings is three hours.' },
        wartezeit: { title: 'Waiting Time', text: '30 minutes waiting time at the airport and 15 minutes at other pick-up locations are included in the price. Additional waiting time at the pick-up location is charged in 30-minute increments.' },
        fahrpreis: { title: 'Fare', text: 'The fare does not change during the journey due to traffic-related changes in the route or waiting times.' },
        rauchen: { title: 'No Smoking', text: 'Smoking is prohibited in all of our vehicles.' },
        haftungKunde: { title: 'Customer Liability', text: 'Customers assume full financial liability for damage caused by themselves or members of their party during the hire/journey period.' },
        haftungsausschluss: { title: 'Disclaimer of Liability', text: 'The company is not responsible for delays due to weather, traffic or unsafe road conditions (natural events, accidents or unforeseeable technical breakdowns). In such cases, the contract may be cancelled without compensation. Our liability is generally limited to the legally required public liability insurance.' },
        storno: {
          title: 'Cancellation Policy',
          row1label: 'Cancellation up to 7 days before departure',
          row1value: 'Free of charge',
          row2label: 'Cancellation up to 2 days before departure',
          row2value: '50%',
          row3label: 'Cancellation up to 24 hours before departure',
          row3value: '75%',
          row4label: 'Cancellation from 24 hours before departure',
          row4value: '100%',
        },
        gericht: { title: 'Jurisdiction', text: 'The exclusive place of jurisdiction is Düsseldorf, insofar as the client is a merchant, a legal entity under public law or a special fund under public law. This also applies if the client has no general place of jurisdiction in Germany or another EU member state.' },
      },
      links: {
        impressum: 'Legal Notice',
        datenschutz: 'Privacy Policy',
        agb: 'T&Cs',
        personenschutz: 'Personal Protection',
        home: 'Home',
      },
    },
  },
} as const;

export type Translations = typeof translations.de;
